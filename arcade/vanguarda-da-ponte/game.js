/* ============================================================================
   VANGUARDA DA PONTE — v3.0.0 (DEFESA DE PONTE ESTACIONÁRIA • THREE.JS r128)
   Pedestal Congelado FIXO (Esq) • Tapete Contínuo de Horda (Centro)
   Esteira Constante de +1 (Dir) • Linha de Defesa • Colossos por Onda
   SoA Zero-Allocation • Broad-Phase 1D • DRS Automático • AlfaMTS / Kodular
   ============================================================================ */
(function () {
    'use strict';

    let booted = false;
    function boot() {
        if (booted || !window.THREE) return;
        booted = true;
        initGame();
    }

    window.__bootBridgeRunner = boot;
    window.addEventListener('DOMContentLoaded', boot);
    if (document.readyState !== 'loading') boot();

    function initGame() {
        const THREE = window.THREE;

        /* ====================================================================
           1. CONSTANTES DE LAYOUT (3 FAIXAS FIXAS) & SAVE
           ==================================================================== */
        const STORAGE_KEY = 'alfamts_bridge_vanguard_v1';
        const BRIDGE_HALF_W = 6.0;
        const PLAYER_LIMIT_X = 4.75;
        const DEFENSE_LINE_Z = -0.9;

        // 3 Faixas bem separadas para mirar sem obstrução
        const PEDESTAL_X    = -4.25;
        const PEDESTAL_Z    = -12.5;
        const HORDE_MIN_X   = -2.15;
        const HORDE_MAX_X   =  1.85;
        const GATE_LANE_X   =  4.05;

        const GATE_POOL_COUNT = 22;
        const GATE_SPACING_Z  = 2.65;
        const GATE_BELT_SPEED = 4.6;

        const MAX_VISUAL_SOLDIERS = 48;
        const MAX_CHAMPIONS = 3;
        const MAX_BULLETS = 440;
        const MAX_ENEMIES = 900;
        const MAX_PARTICLES = 260;
        const MAX_COINS = 140;
        const Z_BUCKET_SIZE = 1.6;

        const STATE_MENU = 'MENU';
        const STATE_PLAY = 'PLAY';
        const STATE_PAUSE = 'PAUSE';
        const STATE_OVER = 'OVER';
        const STATE_TIMEUP = 'TIMEUP';

        const urlParams = new URLSearchParams(window.location.search);
        const rawTime = parseInt(urlParams.get('time'), 10);
        let sessionTimeLeft = (!isNaN(rawTime) && rawTime > 0) ? rawTime : null;

        let save = {
            bestDist: 0,
            totalCoins: 0,
            muted: false,
            upg: { squad: 0, dmg: 0, rate: 0, coin: 0 }
        };

        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const p = JSON.parse(raw);
                if (p && typeof p === 'object') {
                    save.bestDist   = Math.max(0, parseInt(p.bestDist, 10) || 0);
                    save.totalCoins = Math.max(0, parseInt(p.totalCoins, 10) || 0);
                    save.muted      = !!p.muted;
                    if (p.upg) {
                        save.upg.squad = Math.max(0, parseInt(p.upg.squad, 10) || 0);
                        save.upg.dmg   = Math.max(0, parseInt(p.upg.dmg, 10) || 0);
                        save.upg.rate  = Math.max(0, parseInt(p.upg.rate, 10) || 0);
                        save.upg.coin  = Math.max(0, parseInt(p.upg.coin, 10) || 0);
                    }
                }
            }
        } catch (e) {}

        function persistSave() {
            try { localStorage.setItem(STORAGE_KEY, JSON.stringify(save)); } catch (e) {}
        }

        function exitToHost() {
            if (window.AppInventor && typeof window.AppInventor.setWebViewString === 'function') {
                window.AppInventor.setWebViewString('VOLTAR_MENU');
            }
            if (window.parent && window.parent !== window) {
                try { window.parent.postMessage({ type: 'ARCADE_EXIT' }, '*'); } catch (e) {}
            } else {
                showMenuModal();
            }
        }

        window.receberTextoDoKodular = function (txt) {
            if (String(txt || '').trim().toUpperCase() === 'PAUSAR' && gameState === STATE_PLAY) {
                pauseGame();
            }
        };

        window.handleAndroidBack = function () {
            if (gameState === STATE_PLAY) pauseGame();
            else exitToHost();
        };

        window.addEventListener('message', (e) => {
            if (e.data && e.data.type === 'ARCADE_TIME_UP') {
                gameState = STATE_TIMEUP;
                hideModals();
                elModalTimeUp.classList.add('active');
            }
        });

        /* CURVA DE DIFICULDADE POR TEMPO DE SOBREVIVÊNCIA (VÁRIOS MINUTOS DE JOGO) */
        function getDifficulty(elapsedSec) {
            const t = Math.max(0, elapsedSec);
            const wave = 1 + Math.floor(t / 30);
            return {
                wave,
                // Walkers começam leves (18 HP) e escalam junto com a tropa e as armas
                walkerHp: Math.round(18 + t * 0.52 + Math.pow(t / 55, 1.55) * 28),
                bruteHp:  Math.round(110 + t * 2.8 + Math.pow(t / 50, 1.6) * 110),
                // Velocidade de descida da horda: calma no início (2.35 m/s), intensa depois (4.5 m/s)
                hordeSpeed: 2.35 + Math.min(2.15, t * 0.0085),
                // Intervalo entre fileiras: começa 0.95s e acelera gradualmente até 0.36s
                rowInterval: Math.max(0.36, 0.95 - Math.min(0.59, t * 0.0032)),
                cols: t < 25 ? 4 : (t < 75 ? 5 : 6),
                // Colosso periódico
                colossusHp: Math.round(450 + t * 8.5 + Math.pow(t / 45, 1.65) * 260)
            };
        }

        /* ====================================================================
           2. ELEMENTOS DOM & POOL DE NÚMEROS FLUTUANTES
           ==================================================================== */
        const canvas = document.getElementById('game-canvas');
        const elHud = document.getElementById('hud');
        const elHudDist = document.getElementById('hud-dist');
        const elHudCoins = document.getElementById('hud-coins');
        const elHudTimerWrap = document.getElementById('hud-session-timer');
        const elHudTimerText = document.getElementById('hud-timer-text');
        const elHudSquad = document.getElementById('hud-squad');
        const elHudMult = document.getElementById('hud-squad-mult');
        const elHudWeapon = document.getElementById('hud-weapon');
        const elHudBiome = document.getElementById('hud-biome');
        const elBossWrap = document.getElementById('boss-bar-wrap');
        const elBossName = document.getElementById('boss-name');
        const elBossHpTxt = document.getElementById('boss-hp-text');
        const elBossFill = document.getElementById('boss-bar-fill');
        const elBuffsBar = document.getElementById('active-buffs-bar');

        const elModalMenu = document.getElementById('modal-menu');
        const elModalPause = document.getElementById('modal-pause');
        const elModalOver = document.getElementById('modal-gameover');
        const elModalTimeUp = document.getElementById('modal-timeup');

        const elBtnMute = document.getElementById('btn-mute');
        const elSvgOn = document.getElementById('svg-sound-on');
        const elSvgOff = document.getElementById('svg-sound-off');

        const elFloatLayer = document.getElementById('float-layer');
        const FLOAT_POOL_SIZE = 26;
        const floatPool = [];
        let floatCursor = 0;

        for (let i = 0; i < FLOAT_POOL_SIZE; i++) {
            const span = document.createElement('span');
            span.className = 'dmg-float';
            elFloatLayer.appendChild(span);
            floatPool.push({ el: span, active: false, x: 0, y: 0, z: 0, life: 0, maxLife: 0.65, vy: 2.3 });
        }

        function spawnFloatText(wx, wy, wz, text, styleClass = '') {
            const item = floatPool[floatCursor];
            floatCursor = (floatCursor + 1) % FLOAT_POOL_SIZE;
            item.active = true;
            item.x = wx; item.y = wy; item.z = wz;
            item.life = 0.65; item.maxLife = 0.65;
            item.el.textContent = text;
            item.el.className = 'dmg-float' + (styleClass ? ' ' + styleClass : '');
        }

        /* ====================================================================
           3. ÁUDIO PROCEDURAL (WEB AUDIO API)
           ==================================================================== */
        const SFX = (function () {
            let actx = null;
            let lastShotTime = 0;
            let lastStepGate = 0;
            let lastIceTick = 0;

            function unlock() {
                if (!actx) {
                    const AC = window.AudioContext || window.webkitAudioContext;
                    if (!AC) return null;
                    actx = new AC();
                }
                if (actx.state === 'suspended') actx.resume().catch(() => {});
                return actx;
            }

            function tone(type, f1, f2, dur, vol, delay = 0) {
                if (save.muted) return;
                const c = unlock();
                if (!c) return;
                const t0 = c.currentTime + delay;
                const osc = c.createOscillator();
                const g = c.createGain();
                osc.type = type;
                osc.frequency.setValueAtTime(f1, t0);
                if (f2 !== f1) osc.frequency.exponentialRampToValueAtTime(Math.max(24, f2), t0 + dur);
                g.gain.setValueAtTime(vol, t0);
                g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
                osc.connect(g);
                g.connect(c.destination);
                osc.start(t0);
                osc.stop(t0 + dur + 0.015);
            }

            return {
                unlock,
                shot(wIdx) {
                    const now = performance.now();
                    if (now - lastShotTime < 55) return;
                    lastShotTime = now;
                    if (wIdx === 0) tone('square', 540, 190, 0.05, 0.045);
                    else if (wIdx === 1) tone('square', 700, 280, 0.038, 0.04);
                    else if (wIdx === 2) tone('sawtooth', 260, 75, 0.085, 0.07);
                    else if (wIdx === 3) tone('sawtooth', 440, 130, 0.075, 0.065);
                    else if (wIdx === 4) tone('square', 620, 220, 0.038, 0.045);
                    else if (wIdx === 5) tone('sine', 980, 360, 0.1, 0.07);
                    else tone('sawtooth', 190, 62, 0.13, 0.085);
                },
                iceHit() {
                    const now = performance.now();
                    if (now - lastIceTick < 65) return;
                    lastIceTick = now;
                    tone('triangle', 1180, 820, 0.035, 0.045);
                },
                iceBreak() {
                    tone('triangle', 880, 1480, 0.09, 0.12, 0);
                    tone('sine', 1320, 1760, 0.15, 0.12, 0.06);
                },
                gateStep() {
                    const now = performance.now();
                    if (now - lastStepGate < 45) return;
                    lastStepGate = now;
                    tone('sine', 740, 1020, 0.055, 0.075);
                },
                gateGood() {
                    tone('sine', 660, 880, 0.08, 0.11, 0);
                    tone('sine', 880, 1320, 0.12, 0.11, 0.06);
                },
                breach() { tone('sawtooth', 180, 95, 0.1, 0.085); },
                explode() {
                    tone('sawtooth', 140, 38, 0.24, 0.13);
                    tone('triangle', 92, 30, 0.28, 0.13, 0.03);
                },
                coin() { tone('sine', 1046, 1318, 0.07, 0.065); },
                buy() {
                    tone('triangle', 523, 784, 0.08, 0.11, 0);
                    tone('triangle', 784, 1046, 0.12, 0.11, 0.07);
                }
            };
        })();

        function syncMuteUI() {
            elSvgOn.style.display = save.muted ? 'none' : 'block';
            elSvgOff.style.display = save.muted ? 'block' : 'none';
            elBtnMute.classList.toggle('muted', save.muted);
        }

        /* ====================================================================
           4. ARMAS, BIOMAS E LOJA DE UPGRADES
           ==================================================================== */
        const WEAPONS = [
            { name: 'Pistola Tática',   dmg: 14, rate: 4.2, spd: 64, spread: 0.02,  pellets: 1, pierce: false, splash: 0,   knock: 0.10, color: 0xFEF08A, scale: [0.16, 0.16, 0.95] },
            { name: 'SMG Dupla',        dmg: 12, rate: 7.8, spd: 68, spread: 0.065, pellets: 1, pierce: false, splash: 0,   knock: 0.08, color: 0xFDE047, scale: [0.15, 0.15, 0.85] },
            { name: 'Escopeta Tática',  dmg: 14, rate: 2.6, spd: 60, spread: 0.21,  pellets: 4, pierce: false, splash: 0,   knock: 0.90, color: 0xFB923C, scale: [0.18, 0.18, 0.72] },
            { name: 'Fuzil Pesado',     dmg: 32, rate: 3.6, spd: 82, spread: 0.012, pellets: 1, pierce: false, splash: 0,   knock: 0.35, color: 0xFACC15, scale: [0.19, 0.19, 1.25] },
            { name: 'Minigun Giratória',dmg: 16, rate: 10.8,spd: 74, spread: 0.095, pellets: 1, pierce: false, splash: 0,   knock: 0.12, color: 0xFDE047, scale: [0.16, 0.16, 1.00] },
            { name: 'Canhão de Plasma', dmg: 42, rate: 3.3, spd: 72, spread: 0.012, pellets: 1, pierce: true,  splash: 0,   knock: 0.20, color: 0x22D3EE, scale: [0.34, 0.22, 1.75] },
            { name: 'Lança-Mísseis',    dmg: 60, rate: 2.1, spd: 56, spread: 0.018, pellets: 1, pierce: false, splash: 3.5, knock: 1.30, color: 0xF43F5E, scale: [0.36, 0.36, 1.45] }
        ];

        const BIOMES = [
            { name: 'Ponte das Geleiras', sky: 0x6B8CAE, fog: 0x7E9DBB, light: 0xFFF3DC, hemiSky: 0xE2F0FF, hemiGnd: 0x273449, accent: 0x38BDF8 },
            { name: 'Pôr do Sol Urbano',  sky: 0x3B1D3E, fog: 0x4A2545, light: 0xFFAE70, hemiSky: 0xFFD4A3, hemiGnd: 0x1E1B4B, accent: 0xF59E0B },
            { name: 'Refinaria em Chamas',sky: 0x2A100D, fog: 0x3D1610, light: 0xFF7B3B, hemiSky: 0xFCA5A5, hemiGnd: 0x1C1917, accent: 0xF97316 },
            { name: 'Noite Cyberpunk',    sky: 0x090D24, fog: 0x0F173A, light: 0x7DD3FC, hemiSky: 0xC084FC, hemiGnd: 0x090D24, accent: 0xE879F9 }
        ];

        const UPGRADE_META = [
            { key: 'squad', title: 'Tropa Inicial', desc: '+2 soldados iniciais', baseCost: 40, mult: 1.65, max: 10 },
            { key: 'dmg',   title: 'Dano Base',     desc: '+15% dano por nível', baseCost: 50, mult: 1.62, max: 12 },
            { key: 'rate',  title: 'Cadência',      desc: '+10% tiro por nível', baseCost: 55, mult: 1.65, max: 10 },
            { key: 'coin',  title: 'Moedas',        desc: '+20% valor de moedas',baseCost: 45, mult: 1.60, max: 10 }
        ];

        function getUpgradeCost(u) {
            return Math.round(u.baseCost * Math.pow(u.mult, save.upg[u.key]));
        }

        function renderShop(containerId) {
            const box = document.getElementById(containerId);
            if (!box) return;
            box.innerHTML = '';
            UPGRADE_META.forEach(u => {
                const lvl = save.upg[u.key];
                const maxed = lvl >= u.max;
                const cost = getUpgradeCost(u);
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'shop-item';
                btn.disabled = maxed || save.totalCoins < cost;
                btn.innerHTML = `
                    <div class="shop-item-top">
                        <span>${u.title}</span>
                        <span class="shop-lvl">Nv.${lvl}</span>
                    </div>
                    <div class="shop-desc">${u.desc}</div>
                    <div class="shop-cost">${maxed ? 'MÁXIMO' : cost + ' moedas'}</div>
                `;
                btn.onclick = () => {
                    if (maxed || save.totalCoins < cost) return;
                    SFX.unlock();
                    save.totalCoins -= cost;
                    save.upg[u.key]++;
                    persistSave();
                    SFX.buy();
                    refreshAllMenus();
                };
                box.appendChild(btn);
            });
        }

        function refreshAllMenus() {
            document.getElementById('menu-best-dist').textContent = `${save.bestDist} pts`;
            document.getElementById('menu-total-coins').textContent = String(save.totalCoins);
            document.getElementById('go-balance').textContent = String(save.totalCoins);
            renderShop('menu-shop-grid');
            renderShop('go-shop-grid');
        }

        /* ====================================================================
           5. CENA THREE.JS, PONTE ESTACIONÁRIA E LINHA DE DEFESA
           ==================================================================== */
        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.12;

        let currentPixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
        renderer.setPixelRatio(currentPixelRatio);
        renderer.setSize(window.innerWidth, window.innerHeight, false);

        const scene = new THREE.Scene();
        const skyColor = new THREE.Color(BIOMES[0].sky);
        const fogColor = new THREE.Color(BIOMES[0].fog);
        scene.background = skyColor;
        scene.fog = new THREE.FogExp2(fogColor.getHex(), 0.0075);

        const camera = new THREE.PerspectiveCamera(54, window.innerWidth / window.innerHeight, 0.5, 200);
        camera.position.set(0, 16.5, 13.8);
        camera.lookAt(0, 1.0, -14);

        const hemiLight = new THREE.HemisphereLight(BIOMES[0].hemiSky, BIOMES[0].hemiGnd, 0.96);
        scene.add(hemiLight);

        const dirLight = new THREE.DirectionalLight(BIOMES[0].light, 1.32);
        dirLight.position.set(16, 32, 16);
        dirLight.castShadow = true;
        dirLight.shadow.mapSize.width = 1024;
        dirLight.shadow.mapSize.height = 1024;
        dirLight.shadow.camera.near = 2;
        dirLight.shadow.camera.far = 100;
        dirLight.shadow.camera.left = -16;
        dirLight.shadow.camera.right = 16;
        dirLight.shadow.camera.top = 42;
        dirLight.shadow.camera.bottom = -16;
        scene.add(dirLight);
        scene.add(dirLight.target);

        const fxLight = new THREE.PointLight(0xFACC15, 0, 18);
        scene.add(fxLight);
        let fxLightLife = 0;

        function makeStoneBridgeTexture() {
            const c = document.createElement('canvas');
            c.width = 256; c.height = 256;
            const g = c.getContext('2d');
            g.fillStyle = '#CBD5E1';
            g.fillRect(0, 0, 256, 256);
            g.fillStyle = '#B8C4D4';
            for (let y = 0; y < 256; y += 32) g.fillRect(0, y, 256, 3);
            // Demarcação clara das 3 pistas (Gelo Esq | Horda Centro | Esteira +1 Dir)
            g.fillStyle = '#94A3B8';
            g.fillRect(68, 0, 4, 256);
            g.fillRect(178, 0, 4, 256);
            const tex = new THREE.CanvasTexture(c);
            tex.wrapS = THREE.RepeatWrapping;
            tex.wrapT = THREE.RepeatWrapping;
            tex.repeat.set(1, 10);
            return tex;
        }

        const bridgeTex = makeStoneBridgeTexture();
        const deckMat = new THREE.MeshStandardMaterial({ map: bridgeTex, roughness: 0.78, metalness: 0.12 });
        const wallMat = new THREE.MeshStandardMaterial({ color: 0x64748B, roughness: 0.65, metalness: 0.25 });
        const accentMat = new THREE.MeshStandardMaterial({ color: 0x38BDF8, emissive: 0x38BDF8, emissiveIntensity: 0.9, roughness: 0.3 });

        // Ponte longa estacionária
        const BRIDGE_LEN = 120;
        const bridgeGrp = new THREE.Group();
        const deck = new THREE.Mesh(new THREE.BoxGeometry(BRIDGE_HALF_W * 2, 1.0, BRIDGE_LEN), deckMat);
        deck.position.set(0, -0.5, -46);
        deck.receiveShadow = true;
        bridgeGrp.add(deck);

        const parapetGeo = new THREE.BoxGeometry(0.68, 1.2, BRIDGE_LEN);
        const pL = new THREE.Mesh(parapetGeo, wallMat); pL.position.set(-BRIDGE_HALF_W - 0.32, 0.45, -46);
        const pR = new THREE.Mesh(parapetGeo, wallMat); pR.position.set(BRIDGE_HALF_W + 0.32, 0.45, -46);
        bridgeGrp.add(pL, pR);

        const merlonGeo = new THREE.BoxGeometry(0.78, 0.55, 1.5);
        for (let z = 10; z >= -98; z -= 4.4) {
            const mL = new THREE.Mesh(merlonGeo, wallMat); mL.position.set(-BRIDGE_HALF_W - 0.32, 1.28, z);
            const mR = new THREE.Mesh(merlonGeo, wallMat); mR.position.set(BRIDGE_HALF_W + 0.32, 1.28, z);
            bridgeGrp.add(mL, mR);
        }

        const stripGeo = new THREE.BoxGeometry(0.14, 0.14, BRIDGE_LEN);
        const sL = new THREE.Mesh(stripGeo, accentMat); sL.position.set(-BRIDGE_HALF_W + 0.08, 0.12, -46);
        const sR = new THREE.Mesh(stripGeo, accentMat); sR.position.set(BRIDGE_HALF_W - 0.08, 0.12, -46);
        bridgeGrp.add(sL, sR);

        // Linha de Defesa visual no chão (Z = DEFENSE_LINE_Z)
        const defLineMat = new THREE.MeshBasicMaterial({ color: 0xEF4444, transparent: true, opacity: 0.65 });
        const defLine = new THREE.Mesh(new THREE.PlaneGeometry(BRIDGE_HALF_W * 1.96, 0.34), defLineMat);
        defLine.rotation.x = -Math.PI / 2;
        defLine.position.set(0, 0.03, DEFENSE_LINE_Z);
        bridgeGrp.add(defLine);

        scene.add(bridgeGrp);

        /* ====================================================================
           6. INSTANCED MESHES (FIX instanceColor r128) & SoA ZERO-ALLOCATION
           ==================================================================== */
        const dummy = new THREE.Object3D();
        const tmpColor = new THREE.Color();
        const projVec = new THREE.Vector3();

        function primeInstanceColors(mesh, capacity, baseColor) {
            for (let i = 0; i < capacity; i++) mesh.setColorAt(i, baseColor);
            if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
        }

        // Tropa Azul
        const soldierBodyMat = new THREE.MeshStandardMaterial({ color: 0x2563EB, roughness: 0.4, metalness: 0.45 });
        const soldierHeadMat = new THREE.MeshStandardMaterial({ color: 0xE2E8F0, emissive: 0x38BDF8, emissiveIntensity: 0.25, roughness: 0.3, metalness: 0.55 });
        const soldierBodyMesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.28, 0.36, 0.96, 8), soldierBodyMat, MAX_VISUAL_SOLDIERS);
        const soldierHeadMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.25, 8, 8), soldierHeadMat, MAX_VISUAL_SOLDIERS);
        soldierBodyMesh.castShadow = true;
        soldierBodyMesh.frustumCulled = false;
        soldierHeadMesh.frustumCulled = false;
        scene.add(soldierBodyMesh, soldierHeadMesh);

        const weaponGeos = [
            new THREE.BoxGeometry(0.14, 0.14, 0.50),
            new THREE.BoxGeometry(0.26, 0.16, 0.56),
            new THREE.BoxGeometry(0.18, 0.20, 0.72),
            new THREE.BoxGeometry(0.16, 0.18, 0.92),
            new THREE.CylinderGeometry(0.14, 0.14, 0.95, 6),
            new THREE.BoxGeometry(0.24, 0.24, 0.95),
            new THREE.CylinderGeometry(0.18, 0.22, 1.05, 8)
        ];
        weaponGeos[4].rotateX(Math.PI / 2);
        weaponGeos[6].rotateX(Math.PI / 2);
        const weaponMat = new THREE.MeshStandardMaterial({ color: 0xCBD5E1, roughness: 0.25, metalness: 0.85 });
        const soldierWeaponMesh = new THREE.InstancedMesh(weaponGeos[0], weaponMat, MAX_VISUAL_SOLDIERS);
        soldierWeaponMesh.frustumCulled = false;
        scene.add(soldierWeaponMesh);

        // Campeões Dourados descongelados
        const championMeshes = [];
        for (let i = 0; i < MAX_CHAMPIONS; i++) {
            const grp = new THREE.Group();
            const armorMat = new THREE.MeshStandardMaterial({ color: 0xFACC15, metalness: 0.78, roughness: 0.22, emissive: 0xB45309, emissiveIntensity: 0.3 });
            const capeMat = new THREE.MeshStandardMaterial({ color: 0x1D4ED8, roughness: 0.6 });
            const torso = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.55, 0.8), armorMat);
            torso.position.y = 1.15; torso.castShadow = true;
            const head = new THREE.Mesh(new THREE.SphereGeometry(0.38, 10, 10), new THREE.MeshStandardMaterial({ color: 0xFDE68A, roughness: 0.4 }));
            head.position.y = 2.15;
            const sword = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 1.8), new THREE.MeshStandardMaterial({ color: 0xE0F2FE, emissive: 0x38BDF8, emissiveIntensity: 0.9 }));
            sword.position.set(0.65, 1.2, -0.7);
            const cape = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.35, 0.14), capeMat);
            cape.position.set(0, 1.05, 0.46);
            grp.add(torso, head, sword, cape);
            grp.visible = false;
            scene.add(grp);
            championMeshes.push(grp);
        }

        const shieldMesh = new THREE.Mesh(
            new THREE.SphereGeometry(2.5, 18, 14),
            new THREE.MeshStandardMaterial({ color: 0x38BDF8, emissive: 0x0EA5E9, emissiveIntensity: 0.65, transparent: true, opacity: 0.22, roughness: 0.1 })
        );
        shieldMesh.visible = false;
        scene.add(shieldMesh);

        const droneMesh = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.48, 0),
            new THREE.MeshStandardMaterial({ color: 0x22D3EE, emissive: 0x06B6D4, emissiveIntensity: 1.2, metalness: 0.7, roughness: 0.2 })
        );
        droneMesh.visible = false;
        scene.add(droneMesh);

        // Horda Vermelha (fica cinza/branco quando ferida) + Brutos
        const COL_WALKER_FULL = new THREE.Color(0xDC2626);
        const COL_WALKER_HURT = new THREE.Color(0xE2E8F0);
        const COL_BRUTE       = new THREE.Color(0x9A3412);
        const FLASH_WHITE     = new THREE.Color(0xFFFFFF);

        const walkerMesh = new THREE.InstancedMesh(
            new THREE.BoxGeometry(0.66, 0.95, 0.66),
            new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.6, metalness: 0.12 }),
            MAX_ENEMIES
        );
        primeInstanceColors(walkerMesh, MAX_ENEMIES, COL_WALKER_FULL);
        walkerMesh.frustumCulled = false;
        walkerMesh.count = 0;

        const bruteMesh = new THREE.InstancedMesh(
            new THREE.BoxGeometry(1.28, 1.68, 1.28),
            new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.4, metalness: 0.45 }),
            90
        );
        primeInstanceColors(bruteMesh, 90, COL_BRUTE);
        bruteMesh.frustumCulled = false;
        bruteMesh.count = 0;

        scene.add(walkerMesh, bruteMesh);

        const eAlive = new Uint8Array(MAX_ENEMIES);
        const eType  = new Uint8Array(MAX_ENEMIES); // 0 walker, 1 brute
        const eX     = new Float32Array(MAX_ENEMIES);
        const eZ     = new Float32Array(MAX_ENEMIES);
        const eHp    = new Float32Array(MAX_ENEMIES);
        const eMaxHp = new Float32Array(MAX_ENEMIES);
        const eSpd   = new Float32Array(MAX_ENEMIES);
        const eFlash = new Float32Array(MAX_ENEMIES);
        let enemySearchCursor = 0;

        const bucketMap = new Map();

        // Projéteis do Jogador
        const bulletMesh = new THREE.InstancedMesh(
            new THREE.BoxGeometry(1, 1, 1),
            new THREE.MeshBasicMaterial({ color: 0xFFFFFF }),
            MAX_BULLETS
        );
        primeInstanceColors(bulletMesh, MAX_BULLETS, new THREE.Color(0xFEF08A));
        bulletMesh.frustumCulled = false;
        bulletMesh.count = 0;
        scene.add(bulletMesh);

        const bAlive = new Uint8Array(MAX_BULLETS);
        const bX     = new Float32Array(MAX_BULLETS);
        const bZ     = new Float32Array(MAX_BULLETS);
        const bVx    = new Float32Array(MAX_BULLETS);
        const bVz    = new Float32Array(MAX_BULLETS);
        const bDmg   = new Float32Array(MAX_BULLETS);
        const bLife  = new Float32Array(MAX_BULLETS);
        const bWep   = new Uint8Array(MAX_BULLETS);
        const bCrit  = new Uint8Array(MAX_BULLETS);

        // Partículas
        const partMesh = new THREE.InstancedMesh(
            new THREE.BoxGeometry(0.28, 0.28, 0.28),
            new THREE.MeshBasicMaterial({ color: 0xFFFFFF }),
            MAX_PARTICLES
        );
        primeInstanceColors(partMesh, MAX_PARTICLES, FLASH_WHITE);
        partMesh.frustumCulled = false;
        partMesh.count = 0;
        scene.add(partMesh);

        const pAlive = new Uint8Array(MAX_PARTICLES);
        const pX     = new Float32Array(MAX_PARTICLES);
        const pY     = new Float32Array(MAX_PARTICLES);
        const pZ     = new Float32Array(MAX_PARTICLES);
        const pVx    = new Float32Array(MAX_PARTICLES);
        const pVy    = new Float32Array(MAX_PARTICLES);
        const pVz    = new Float32Array(MAX_PARTICLES);
        const pLife  = new Float32Array(MAX_PARTICLES);
        const pCol   = new Uint32Array(MAX_PARTICLES);

        // Moedas
        const coinGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.1, 10);
        coinGeo.rotateX(Math.PI / 2);
        const coinMesh = new THREE.InstancedMesh(
            coinGeo,
            new THREE.MeshStandardMaterial({ color: 0xFACC15, emissive: 0xD97706, emissiveIntensity: 0.45, metalness: 0.8, roughness: 0.2 }),
            MAX_COINS
        );
        coinMesh.frustumCulled = false;
        coinMesh.count = 0;
        scene.add(coinMesh);

        const cAlive = new Uint8Array(MAX_COINS);
        const cX     = new Float32Array(MAX_COINS);
        const cZ     = new Float32Array(MAX_COINS);

        /* ====================================================================
           7. PEDESTAL CONGELADO 100% FIXO (ESQUERDA) + ESTEIRA CONSTANTE +1 (DIREITA)
           ==================================================================== */
        function makeSignTexture(bgHex, titleText, subText, borderHex = '#FFFFFF') {
            const c = document.createElement('canvas');
            c.width = 256; c.height = 128;
            const g = c.getContext('2d');
            g.fillStyle = bgHex;
            g.fillRect(0, 0, 256, 128);
            g.strokeStyle = borderHex;
            g.lineWidth = 10;
            g.strokeRect(5, 5, 246, 118);
            g.fillStyle = '#FFFFFF';
            g.font = '900 58px sans-serif';
            g.textAlign = 'center';
            g.textBaseline = 'middle';
            g.fillText(titleText, 128, subText ? 48 : 66);
            if (subText) {
                g.font = 'bold 24px sans-serif';
                g.fillStyle = '#E0F2FE';
                g.fillText(subText, 128, 100);
            }
            const tex = new THREE.CanvasTexture(c);
            tex.needsUpdate = true;
            return tex;
        }

        // --- PEDESTAL CONGELADO FIXO NA ESQUERDA (NUNCA SE MOVE!) ---
        const pedestalGrp = new THREE.Group();
        pedestalGrp.position.set(PEDESTAL_X, 0, PEDESTAL_Z);

        const pedBase = new THREE.Mesh(
            new THREE.BoxGeometry(2.9, 1.0, 2.7),
            new THREE.MeshStandardMaterial({ color: 0x94A3B8, roughness: 0.65, metalness: 0.25 })
        );
        pedBase.position.y = 0.5;
        pedBase.castShadow = true;
        pedBase.receiveShadow = true;
        pedestalGrp.add(pedBase);

        // Estátua interna (Campeão Dourado)
        const statueGrp = new THREE.Group();
        const stMat = new THREE.MeshStandardMaterial({ color: 0xFACC15, metalness: 0.78, roughness: 0.22 });
        const stBody = new THREE.Mesh(new THREE.BoxGeometry(1.3, 2.1, 0.95), stMat); stBody.position.y = 2.05;
        const stHead = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 10), new THREE.MeshStandardMaterial({ color: 0xFDE68A })); stHead.position.y = 3.4;
        const stSword = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.9, 0.24), new THREE.MeshStandardMaterial({ color: 0xE2E8F0, metalness: 0.85 })); stSword.position.set(0, 1.9, 0.62);
        statueGrp.add(stBody, stHead, stSword);
        pedestalGrp.add(statueGrp);

        // Núcleo alternativo (para Arma / Power-Up)
        const coreMat = new THREE.MeshStandardMaterial({ color: 0xF59E0B, emissive: 0xF59E0B, emissiveIntensity: 0.8, metalness: 0.6, roughness: 0.2 });
        const coreMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), coreMat);
        coreMesh.position.y = 2.35;
        pedestalGrp.add(coreMesh);

        // Bloco de gelo translúcido que vai derretendo conforme toma tiros
        const pedIceMat = new THREE.MeshStandardMaterial({
            color: 0xBAE6FD, emissive: 0x38BDF8, emissiveIntensity: 0.35,
            transparent: true, opacity: 0.62, roughness: 0.12, metalness: 0.1
        });
        const pedIceMesh = new THREE.Mesh(new THREE.BoxGeometry(2.5, 3.2, 2.3), pedIceMat);
        pedIceMesh.position.y = 2.4;
        pedestalGrp.add(pedIceMesh);

        // Placa frontal grande com o número de HP (como o "999" / "437" do print)
        const pedLabelMat = new THREE.MeshBasicMaterial({ transparent: true });
        const pedLabelMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.65, 1.25), pedLabelMat);
        pedLabelMesh.position.set(0, 0.62, 1.38);
        pedestalGrp.add(pedLabelMesh);

        scene.add(pedestalGrp);

        const pedestal = {
            active: true,
            respawnTimer: 0,
            tier: 0,
            hp: 100,
            maxHp: 100,
            rewardType: 'WEAPON',
            rewardVal: 1,
            subLabel: 'SMG',
            tex: null,
            flash: 0
        };

        function setupNextFrozenReward() {
            pedestal.tier++;
            pedestal.active = true;
            pedestal.flash = 0;

            // Sequência divertida e previsível de recompensas para os primeiros minutos
            let rType, rVal;
            if (pedestal.tier === 1) {
                rType = 'WEAPON'; rVal = 1; // SMG Dupla
            } else if (pedestal.tier === 2) {
                rType = 'CHAMPION'; rVal = 1; // 1º Campeão Dourado
            } else if (pedestal.tier % 2 === 1 && weaponIdx < WEAPONS.length - 1) {
                rType = 'WEAPON'; rVal = Math.min(WEAPONS.length - 1, weaponIdx + 1);
            } else if (championsCount < MAX_CHAMPIONS && Math.random() < 0.55) {
                rType = 'CHAMPION'; rVal = 1;
            } else {
                const roll = Math.random();
                if (roll < 0.35) { rType = 'DMG_BOOST'; rVal = 1; }
                else {
                    rType = 'POWERUP';
                    const pUps = ['DRONE', 'ESCUDO', 'ORBITAL', 'TRIPLO'];
                    rVal = pUps[Math.floor(Math.random() * pUps.length)];
                }
            }

            // HP escalonado: 110 -> 210 -> 340 -> 500 -> 700 -> 999+
            const baseHp = Math.round(110 * Math.pow(1.42, pedestal.tier - 1));
            pedestal.hp = baseHp;
            pedestal.maxHp = baseHp;
            pedestal.rewardType = rType;
            pedestal.rewardVal = rVal;
            pedestal.subLabel = rType === 'CHAMPION'
                ? 'CAMPEÃO'
                : (rType === 'WEAPON'
                    ? WEAPONS[rVal].name.split(' ')[0].toUpperCase()
                    : (rType === 'DMG_BOOST' ? '+25% DANO' : rVal));

            statueGrp.visible = (rType === 'CHAMPION');
            coreMesh.visible = (rType !== 'CHAMPION');
            if (rType === 'WEAPON') { coreMat.color.setHex(0xF59E0B); coreMat.emissive.setHex(0xF59E0B); }
            else if (rType === 'DMG_BOOST') { coreMat.color.setHex(0xEF4444); coreMat.emissive.setHex(0xEF4444); }
            else { coreMat.color.setHex(0x22D3EE); coreMat.emissive.setHex(0x22D3EE); }

            pedIceMesh.visible = true;
            pedIceMesh.scale.set(1, 1, 1);
            updatePedestalVisual();
        }

        function updatePedestalVisual() {
            if (pedestal.tex) pedestal.tex.dispose();
            if (!pedestal.active) {
                pedestal.tex = makeSignTexture('rgba(15, 23, 42, 0.85)', `${Math.ceil(pedestal.respawnTimer)}s`, 'RECARGA', '#64748B');
            } else {
                pedestal.tex = makeSignTexture('rgba(15, 23, 42, 0.94)', String(Math.ceil(pedestal.hp)), pedestal.subLabel, '#38BDF8');
                const r = Math.max(0.18, pedestal.hp / pedestal.maxHp);
                pedIceMat.opacity = 0.18 + r * 0.48;
                pedIceMesh.scale.set(0.86 + r * 0.14, 0.45 + r * 0.55, 0.86 + r * 0.14);
                pedIceMesh.position.y = 1.0 + (3.2 * pedIceMesh.scale.y) * 0.5;
            }
            pedLabelMat.map = pedestal.tex;
            pedLabelMat.needsUpdate = true;
        }

        // --- ESTEIRA INFINITA E CONSTANTE DE "+1" NA DIREITA ---
        const PLUS_ONE_TEX = makeSignTexture('rgba(14, 165, 233, 0.92)', '+1', '', '#BAE6FD');
        const BONUS_GATE_TEX = makeSignTexture('rgba(234, 179, 8, 0.94)', '+3', 'BÔNUS', '#FEF08A');
        const PLUS_ONE_MAT = new THREE.MeshBasicMaterial({ map: PLUS_ONE_TEX, transparent: true, opacity: 0.94, side: THREE.DoubleSide });
        const BONUS_GATE_MAT = new THREE.MeshBasicMaterial({ map: BONUS_GATE_TEX, transparent: true, opacity: 0.95, side: THREE.DoubleSide });
        const FRAME_BLUE_MAT = new THREE.MeshStandardMaterial({ color: 0x0EA5E9, emissive: 0x0284C7, emissiveIntensity: 0.85, roughness: 0.25 });
        const FRAME_GOLD_MAT = new THREE.MeshStandardMaterial({ color: 0xFACC15, emissive: 0xD97706, emissiveIntensity: 0.9, roughness: 0.25 });

        const STEP_POST_GEO = new THREE.BoxGeometry(0.18, 2.0, 0.18);
        const STEP_TOP_GEO = new THREE.BoxGeometry(2.65, 0.18, 0.18);
        const STEP_PANEL_GEO = new THREE.PlaneGeometry(2.4, 1.55);

        const beltGates = [];
        let gateCycleCounter = 0;

        for (let i = 0; i < GATE_POOL_COUNT; i++) {
            const grp = new THREE.Group();
            const pL = new THREE.Mesh(STEP_POST_GEO, FRAME_BLUE_MAT); pL.position.set(-1.28, 1.0, 0);
            const pR = new THREE.Mesh(STEP_POST_GEO, FRAME_BLUE_MAT); pR.position.set(1.28, 1.0, 0);
            const top = new THREE.Mesh(STEP_TOP_GEO, FRAME_BLUE_MAT); top.position.set(0, 2.0, 0);
            const pan = new THREE.Mesh(STEP_PANEL_GEO, PLUS_ONE_MAT); pan.position.set(0, 1.15, 0);
            grp.add(pL, pR, top, pan);
            scene.add(grp);

            beltGates.push({
                z: -4 - i * GATE_SPACING_Z,
                val: 1,
                used: false,
                mesh: grp,
                pL, pR, top, pan
            });
        }

        function configureBeltGate(g, isBonus) {
            g.val = isBonus ? 3 : 1;
            g.used = false;
            g.mesh.visible = true;
            const fm = isBonus ? FRAME_GOLD_MAT : FRAME_BLUE_MAT;
            g.pL.material = fm; g.pR.material = fm; g.top.material = fm;
            g.pan.material = isBonus ? BONUS_GATE_MAT : PLUS_ONE_MAT;
        }

        // --- COLOSSO PERIÓDICO NA HORDA ---
        let activeColossus = null;

        function spawnColossus(elapsedSec) {
            const diff = getDifficulty(elapsedSec);
            const maxHp = diff.colossusHp;
            const grp = new THREE.Group();
            const bodyMat = new THREE.MeshStandardMaterial({
                color: 0xB91C1C, metalness: 0.65, roughness: 0.3,
                emissive: 0x7F1D1D, emissiveIntensity: 0.45
            });
            const torso = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.2, 2.0), bodyMat);
            torso.position.y = 1.85; torso.castShadow = true;
            const horns = new THREE.Mesh(new THREE.ConeGeometry(0.48, 1.15, 6), new THREE.MeshStandardMaterial({ color: 0xFACC15 }));
            horns.position.set(0, 3.8, 0.2);
            const armGeo = new THREE.BoxGeometry(0.75, 2.2, 0.85);
            const aL = new THREE.Mesh(armGeo, bodyMat); aL.position.set(-1.7, 1.7, 0.3);
            const aR = new THREE.Mesh(armGeo, bodyMat); aR.position.set(1.7, 1.7, 0.3);

            const hpMat = new THREE.MeshBasicMaterial({ transparent: true });
            const hpPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 1.15), hpMat);
            hpPlane.position.set(0, 4.7, 0);

            grp.add(torso, horns, aL, aR, hpPlane);
            grp.position.set(-0.15, 0, -64);
            scene.add(grp);

            activeColossus = {
                wave: diff.wave,
                name: `COLOSSO DA ONDA ${diff.wave}`,
                x: -0.15, z: -64, hp: maxHp, maxHp,
                spd: Math.min(3.4, diff.hordeSpeed * 0.78),
                mesh: grp, mat: bodyMat, hpMat, tex: null, flash: 0
            };

            updateColossusLabel();
            elBossName.textContent = activeColossus.name;
            elBossWrap.classList.remove('hidden');
            updateBossHUD();
        }

        function updateColossusLabel() {
            if (!activeColossus) return;
            if (activeColossus.tex) activeColossus.tex.dispose();
            activeColossus.tex = makeSignTexture('rgba(153, 27, 27, 0.94)', String(Math.ceil(activeColossus.hp)), '', '#FACC15');
            activeColossus.hpMat.map = activeColossus.tex;
            activeColossus.hpMat.needsUpdate = true;
        }

        function updateBossHUD() {
            if (!activeColossus) { elBossWrap.classList.add('hidden'); return; }
            const pct = Math.max(0, Math.min(100, (activeColossus.hp / activeColossus.maxHp) * 100));
            elBossFill.style.width = `${pct.toFixed(1)}%`;
            elBossHpTxt.textContent = `${Math.ceil(activeColossus.hp)} HP`;
        }

        function cleanupColossus() {
            if (!activeColossus) return;
            scene.remove(activeColossus.mesh);
            if (activeColossus.tex) activeColossus.tex.dispose();
            activeColossus.mat.dispose();
            activeColossus.hpMat.dispose();
            activeColossus = null;
            elBossWrap.classList.add('hidden');
        }

        /* ====================================================================
           8. ESTADO DA PARTIDA, CONTROLES E SPAWNERS
           ==================================================================== */
        let gameState = STATE_MENU;
        let squadX = 0.0;
        let targetSquadX = 0.0;
        let elapsedRunSec = 0;
        let scorePoints = 0;
        let runCoins = 0;
        let squadCount = 6;
        let championsCount = 0;
        let weaponIdx = 0;
        let runDmgBonus = 1.0;
        let fireTimer = 0;
        let champFireTimer = 0;
        let droneFireTimer = 0;
        let hordeRowTimer = 0;
        let nextColossusSec = 32;
        let currentBiomeIdx = 0;
        let screenShake = 0;
        let rateBonusMult = 1.0;
        let critChance = 0.08;

        const buffs = { triple: 0, drone: 0, shield: 0, magnet: 0 };

        const keys = {};
        let dragging = false;
        let lastPtrX = 0;

        window.addEventListener('keydown', (e) => {
            const k = e.key.toLowerCase();
            keys[k] = true;
            if (k === 'escape' || k === 'p') {
                if (gameState === STATE_PLAY) pauseGame();
                else if (gameState === STATE_PAUSE) resumeGame();
            }
        });
        window.addEventListener('keyup', (e) => { keys[e.key.toLowerCase()] = false; });

        canvas.addEventListener('pointerdown', (e) => {
            if (gameState !== STATE_PLAY) return;
            SFX.unlock();
            dragging = true;
            lastPtrX = e.clientX;
        });

        window.addEventListener('pointermove', (e) => {
            if (!dragging || gameState !== STATE_PLAY) return;
            const dx = e.clientX - lastPtrX;
            lastPtrX = e.clientX;
            const sens = (PLAYER_LIMIT_X * 2.25) / Math.min(window.innerWidth, 620);
            targetSquadX = Math.max(-PLAYER_LIMIT_X, Math.min(PLAYER_LIMIT_X, targetSquadX + dx * sens));
        });

        window.addEventListener('pointerup', () => { dragging = false; });
        window.addEventListener('pointercancel', () => { dragging = false; });

        function setWeapon(idx) {
            weaponIdx = Math.max(0, Math.min(WEAPONS.length - 1, idx));
            soldierWeaponMesh.geometry = weaponGeos[weaponIdx];
            elHudWeapon.textContent = WEAPONS[weaponIdx].name;
        }

        function spawnEnemy(type, x, z, diff) {
            for (let n = 0; n < MAX_ENEMIES; n++) {
                const i = (enemySearchCursor + n) % MAX_ENEMIES;
                if (eAlive[i]) continue;
                enemySearchCursor = (i + 1) % MAX_ENEMIES;
                eAlive[i] = 1;
                eType[i] = type;
                eX[i] = x;
                eZ[i] = z;
                eFlash[i] = 0;
                const hp = type === 0 ? diff.walkerHp : diff.bruteHp;
                eHp[i] = hp;
                eMaxHp[i] = hp;
                eSpd[i] = type === 0
                    ? diff.hordeSpeed + (Math.random() - 0.5) * 0.25
                    : diff.hordeSpeed * 0.78;
                return;
            }
        }

        function spawnHordeRowAt(zPos, elapsedSec) {
            const diff = getDifficulty(elapsedSec);
            const step = (HORDE_MAX_X - HORDE_MIN_X) / Math.max(1, diff.cols - 1);
            for (let c = 0; c < diff.cols; c++) {
                const jx = (Math.random() - 0.5) * 0.32;
                const jz = (Math.random() - 0.5) * 0.4;
                const isBrute = (elapsedSec > 28 && Math.random() > 0.96);
                spawnEnemy(isBrute ? 1 : 0, HORDE_MIN_X + c * step + jx, zPos + jz, diff);
            }
        }

        function spawnParticleBurst(x, y, z, colorHex, count = 10) {
            let n = 0;
            for (let i = 0; i < MAX_PARTICLES && n < count; i++) {
                if (pAlive[i]) continue;
                pAlive[i] = 1;
                pX[i] = x; pY[i] = y; pZ[i] = z;
                const a = Math.random() * Math.PI * 2;
                const s = 3 + Math.random() * 8;
                pVx[i] = Math.cos(a) * s;
                pVy[i] = 3 + Math.random() * 6;
                pVz[i] = Math.sin(a) * s;
                pLife[i] = 0.34 + Math.random() * 0.22;
                pCol[i] = colorHex;
                n++;
            }
        }

        function spawnCoin(x, z) {
            for (let i = 0; i < MAX_COINS; i++) {
                if (cAlive[i]) continue;
                cAlive[i] = 1;
                cX[i] = x; cZ[i] = z;
                return;
            }
        }

        function fireBullet(x, z, vx, vz, dmg, wep, isCrit) {
            for (let i = 0; i < MAX_BULLETS; i++) {
                if (bAlive[i]) continue;
                bAlive[i] = 1;
                bX[i] = x; bZ[i] = z;
                bVx[i] = vx; bVz[i] = vz;
                bDmg[i] = dmg;
                bWep[i] = wep;
                bCrit[i] = isCrit ? 1 : 0;
                bLife[i] = 1.25;
                return;
            }
        }

        function triggerOrbitalStrike() {
            SFX.explode();
            screenShake = 0.45;
            fxLight.color.setHex(0x38BDF8);
            fxLight.intensity = 4.5;
            fxLight.position.set(0, 4, -20);
            fxLightLife = 0.45;
            spawnFloatText(0, 3.2, -6, 'ATAQUE ORBITAL!', 'good');

            for (let i = 0; i < MAX_ENEMIES; i++) {
                if (!eAlive[i]) continue;
                if (eZ[i] > -46) {
                    spawnParticleBurst(eX[i], 0.9, eZ[i], 0x38BDF8, 2);
                    eAlive[i] = 0;
                    scorePoints += 2;
                }
            }
            if (activeColossus) {
                activeColossus.hp -= Math.round(activeColossus.maxHp * 0.3);
                activeColossus.flash = 0.15;
                updateColossusLabel();
                updateBossHUD();
                if (activeColossus.hp <= 0) defeatColossus();
            }
        }

        function defeatColossus() {
            if (!activeColossus) return;
            SFX.explode();
            screenShake = 0.55;
            spawnParticleBurst(activeColossus.x, 2.2, activeColossus.z, 0xFACC15, 34);
            const bonus = 35 + activeColossus.wave * 15;
            runCoins += bonus;
            scorePoints += 120;
            spawnFloatText(activeColossus.x, 3.8, activeColossus.z, `+${bonus} MOEDAS!`, 'crit');
            cleanupColossus();
        }

        function resetRun() {
            eAlive.fill(0);
            bAlive.fill(0);
            pAlive.fill(0);
            cAlive.fill(0);
            enemySearchCursor = 0;
            cleanupColossus();

            squadX = 0.4;
            targetSquadX = 0.4;
            elapsedRunSec = 0;
            scorePoints = 0;
            runCoins = 0;
            squadCount = 6 + save.upg.squad * 2;
            championsCount = 0;
            runDmgBonus = 1.0;
            rateBonusMult = 1.0 + save.upg.rate * 0.10;
            critChance = 0.08;
            buffs.triple = 0; buffs.drone = 0; buffs.shield = 0; buffs.magnet = 0;
            hordeRowTimer = 0;
            nextColossusSec = 32;
            currentBiomeIdx = 0;
            screenShake = 0;
            gateCycleCounter = 0;
            setWeapon(0);

            // Reinicia esteira contínua de +1 na direita
            for (let i = 0; i < GATE_POOL_COUNT; i++) {
                const g = beltGates[i];
                g.z = -3.5 - i * GATE_SPACING_Z;
                g.mesh.position.set(GATE_LANE_X, 0, g.z);
                configureBeltGate(g, (i > 0 && i % 10 === 0));
            }

            // Reinicia pedestal congelado fixo na esquerda
            pedestal.tier = 0;
            pedestal.respawnTimer = 0;
            setupNextFrozenReward();

            // Pré-popula o tapete de horda começando em Z = -28 até -68
            for (let z = -28; z >= -68; z -= 2.2) {
                spawnHordeRowAt(z, 0);
            }

            elHudBiome.textContent = BIOMES[0].name;
            updateRunHUD();
        }

        function updateRunHUD() {
            const wave = 1 + Math.floor(elapsedRunSec / 30);
            elHudDist.textContent = `Onda ${wave} • ${scorePoints}`;
            elHudCoins.textContent = String(runCoins);
            elHudSquad.textContent = String(squadCount);
            if (squadCount > MAX_VISUAL_SOLDIERS) {
                const mult = (squadCount / MAX_VISUAL_SOLDIERS).toFixed(1);
                elHudMult.textContent = `x${mult}`;
                elHudMult.classList.remove('hidden');
            } else {
                elHudMult.classList.add('hidden');
            }

            let bHtml = '';
            if (championsCount > 0) bHtml += `<span class="buff-chip">CAMPEÃO x${championsCount}</span>`;
            if (buffs.shield > 0) bHtml += `<span class="buff-chip">ESCUDO ${Math.ceil(buffs.shield)}s</span>`;
            if (buffs.drone > 0)  bHtml += `<span class="buff-chip">DRONE ${Math.ceil(buffs.drone)}s</span>`;
            if (buffs.triple > 0) bHtml += `<span class="buff-chip">TRIPLO ${Math.ceil(buffs.triple)}s</span>`;
            if (buffs.magnet > 0) bHtml += `<span class="buff-chip">ÍMÃ ${Math.ceil(buffs.magnet)}s</span>`;
            elBuffsBar.innerHTML = bHtml;
        }

        /* ====================================================================
           9. MODAIS E FLUXO DE ESTADOS
           ==================================================================== */
        function hideModals() {
            elModalMenu.classList.remove('active');
            elModalPause.classList.remove('active');
            elModalOver.classList.remove('active');
            elModalTimeUp.classList.remove('active');
        }

        function showMenuModal() {
            gameState = STATE_MENU;
            elHud.classList.add('hidden');
            refreshAllMenus();
            hideModals();
            elModalMenu.classList.add('active');
        }

        function startMission() {
            SFX.unlock();
            resetRun();
            hideModals();
            elHud.classList.remove('hidden');
            gameState = STATE_PLAY;
        }

        function pauseGame() {
            if (gameState !== STATE_PLAY) return;
            gameState = STATE_PAUSE;
            hideModals();
            elModalPause.classList.add('active');
        }

        function resumeGame() {
            if (gameState !== STATE_PAUSE) return;
            hideModals();
            gameState = STATE_PLAY;
            lastTs = performance.now();
        }

        function triggerGameOver() {
            if (gameState !== STATE_PLAY) return;
            gameState = STATE_OVER;
            SFX.explode();
            if (scorePoints > save.bestDist) save.bestDist = scorePoints;
            save.totalCoins += runCoins;
            persistSave();

            document.getElementById('go-dist').textContent = `${scorePoints} pts`;
            document.getElementById('go-best').textContent = `${save.bestDist} pts`;
            document.getElementById('go-coins').textContent = `+${runCoins}`;
            refreshAllMenus();
            hideModals();
            elModalOver.classList.add('active');
        }

        document.getElementById('btn-play').onclick = startMission;
        document.getElementById('btn-menu-exit').onclick = exitToHost;
        document.getElementById('btn-pause').onclick = pauseGame;
        document.getElementById('btn-resume').onclick = resumeGame;
        document.getElementById('btn-pause-restart').onclick = startMission;
        document.getElementById('btn-pause-exit').onclick = exitToHost;
        document.getElementById('btn-go-retry').onclick = startMission;
        document.getElementById('btn-go-exit').onclick = exitToHost;
        document.getElementById('btn-exit-hud').onclick = exitToHost;
        document.getElementById('btn-timeup-exit').onclick = exitToHost;
        elBtnMute.onclick = () => {
            SFX.unlock();
            save.muted = !save.muted;
            persistSave();
            syncMuteUI();
        };
        elModalPause.addEventListener('click', (e) => { if (e.target === elModalPause) resumeGame(); });

        /* ====================================================================
           10. DRS AUTOMÁTICO & LOOP DE DEFESA ESTACIONÁRIA
           ==================================================================== */
        let drsAccum = 0;
        let drsFrames = 0;
        let lastTs = performance.now();

        function updateDRS(rawMs) {
            drsAccum += rawMs;
            drsFrames++;
            if (drsFrames >= 45) {
                const avg = drsAccum / drsFrames;
                drsAccum = 0; drsFrames = 0;
                const maxPr = Math.min(window.devicePixelRatio || 1, 1.65);
                if (avg > 19.5 && currentPixelRatio > 0.85) {
                    currentPixelRatio = Math.max(0.85, currentPixelRatio - 0.15);
                    renderer.setPixelRatio(currentPixelRatio);
                } else if (avg < 13.5 && currentPixelRatio < maxPr) {
                    currentPixelRatio = Math.min(maxPr, currentPixelRatio + 0.1);
                    renderer.setPixelRatio(currentPixelRatio);
                }
            }
        }

        function update(dt) {
            if (sessionTimeLeft !== null && gameState === STATE_PLAY) {
                sessionTimeLeft -= dt;
                elHudTimerWrap.classList.remove('hidden');
                const m = Math.floor(Math.max(0, sessionTimeLeft) / 60);
                const s = Math.floor(Math.max(0, sessionTimeLeft) % 60);
                elHudTimerText.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
                if (sessionTimeLeft <= 0) {
                    gameState = STATE_TIMEUP;
                    hideModals();
                    elModalTimeUp.classList.add('active');
                    return;
                }
            }

            if (gameState !== STATE_PLAY) return;

            elapsedRunSec += dt;
            const diff = getDifficulty(elapsedRunSec);

            // 1. Movimento Lateral da Tropa (Z = 0 fixo!)
            const keyDir = (keys['d'] || keys['arrowright'] ? 1 : 0) - (keys['a'] || keys['arrowleft'] ? 1 : 0);
            if (keyDir !== 0) {
                targetSquadX = Math.max(-PLAYER_LIMIT_X, Math.min(PLAYER_LIMIT_X, targetSquadX + keyDir * 12.8 * dt));
            }
            squadX += (targetSquadX - squadX) * Math.min(1, dt * 16);

            // 2. Transição de Bioma a cada 45s
            const targetBiome = Math.floor(elapsedRunSec / 45) % BIOMES.length;
            if (targetBiome !== currentBiomeIdx) {
                currentBiomeIdx = targetBiome;
                elHudBiome.textContent = BIOMES[currentBiomeIdx].name;
            }
            const bm = BIOMES[currentBiomeIdx];
            skyColor.lerp(tmpColor.setHex(bm.sky), dt * 1.4);
            fogColor.lerp(tmpColor.setHex(bm.fog), dt * 1.4);
            scene.fog.color.copy(fogColor);
            dirLight.color.lerp(tmpColor.setHex(bm.light), dt * 1.4);
            hemiLight.color.lerp(tmpColor.setHex(bm.hemiSky), dt * 1.4);
            accentMat.color.lerp(tmpColor.setHex(bm.accent), dt * 1.4);
            accentMat.emissive.copy(accentMat.color);

            // 3. Spawner Contínuo da Horda + Colosso Periódico
            hordeRowTimer -= dt;
            if (hordeRowTimer <= 0) {
                hordeRowTimer = diff.rowInterval;
                spawnHordeRowAt(-68, elapsedRunSec);
            }
            if (!activeColossus && elapsedRunSec >= nextColossusSec) {
                spawnColossus(elapsedRunSec);
                nextColossusSec += 34;
            }

            // 4. Recarga e Animação do Pedestal Congelado Fixo
            if (!pedestal.active) {
                pedestal.respawnTimer -= dt;
                updatePedestalVisual();
                if (pedestal.respawnTimer <= 0) {
                    setupNextFrozenReward();
                    SFX.gateGood();
                }
            } else {
                if (pedestal.flash > 0) {
                    pedestal.flash = Math.max(0, pedestal.flash - dt);
                    pedIceMat.emissiveIntensity = pedestal.flash > 0 ? 1.8 : 0.35;
                }
                if (coreMesh.visible) coreMesh.rotation.y += dt * 1.8;
            }

            // 5. Esteira Infinita e Constante de Portões +1 (Direita)
            const beltLoopLen = GATE_POOL_COUNT * GATE_SPACING_Z;
            for (let i = 0; i < GATE_POOL_COUNT; i++) {
                const g = beltGates[i];
                g.z += GATE_BELT_SPEED * dt;
                g.mesh.position.z = g.z;

                // Coleta contínua quando a tropa encosta na faixa direita
                if (!g.used && g.z >= -1.4 && g.z <= 1.2 && Math.abs(squadX - GATE_LANE_X) < 1.85) {
                    g.used = true;
                    g.mesh.visible = false;
                    squadCount = Math.min(999, squadCount + g.val);
                    if (g.val > 1) {
                        SFX.gateGood();
                        spawnFloatText(GATE_LANE_X, 2.3, 0, `+${g.val}!`, 'crit');
                    } else {
                        SFX.gateStep();
                        spawnFloatText(GATE_LANE_X, 2.1, 0, '+1', 'good');
                    }
                }

                // Recicla lá para o fundo sem nunca deixar buraco
                if (g.z > 2.2) {
                    g.z -= beltLoopLen;
                    g.mesh.position.z = g.z;
                    gateCycleCounter++;
                    configureBeltGate(g, (gateCycleCounter % 12 === 0));
                }
            }

            // 6. Buffs & FX
            if (buffs.triple > 0) buffs.triple = Math.max(0, buffs.triple - dt);
            if (buffs.drone > 0)  buffs.drone = Math.max(0, buffs.drone - dt);
            if (buffs.shield > 0) buffs.shield = Math.max(0, buffs.shield - dt);
            if (buffs.magnet > 0) buffs.magnet = Math.max(0, buffs.magnet - dt);
            if (screenShake > 0) screenShake = Math.max(0, screenShake - dt);
            if (fxLightLife > 0) {
                fxLightLife -= dt;
                fxLight.intensity = Math.max(0, fxLightLife * 10);
            }

            // 7. Disparo Automático da Tropa (Z = 0)
            const wep = WEAPONS[weaponIdx];
            const visSoldiers = Math.min(MAX_VISUAL_SOLDIERS, squadCount);
            const powerCurve = Math.pow(Math.max(1, squadCount), 0.82);
            const dmgMult = (1 + save.upg.dmg * 0.15) * runDmgBonus;

            fireTimer -= dt;
            if (fireTimer <= 0) {
                fireTimer = 1 / (wep.rate * rateBonusMult);
                const emitters = Math.min(7, Math.max(1, Math.ceil(visSoldiers / 5)));
                const perShotDmg = (wep.dmg * dmgMult * powerCurve) / (emitters * 1.45);
                const tripleExtra = buffs.triple > 0 ? [-0.15, 0, 0.15] : [0];

                for (let e = 0; e < emitters; e++) {
                    const ox = emitters === 1 ? 0 : ((e / (emitters - 1)) - 0.5) * Math.min(2.3, 0.35 + visSoldiers * 0.045);
                    for (let p = 0; p < wep.pellets; p++) {
                        for (let tr = 0; tr < tripleExtra.length; tr++) {
                            const ang = tripleExtra[tr] + (Math.random() - 0.5) * wep.spread;
                            const isCrit = Math.random() < critChance;
                            fireBullet(
                                squadX + ox, -0.9,
                                Math.sin(ang) * wep.spd, -Math.cos(ang) * wep.spd,
                                isCrit ? perShotDmg * 1.75 : perShotDmg,
                                weaponIdx, isCrit
                            );
                        }
                    }
                }
                SFX.shot(weaponIdx);
            }

            // Disparo dos Campeões Dourados (miram sempre à frente da tropa)
            if (championsCount > 0) {
                champFireTimer -= dt;
                if (champFireTimer <= 0) {
                    champFireTimer = 0.38;
                    for (let c = 0; c < championsCount; c++) {
                        const cx = squadX + (c - (championsCount - 1) * 0.5) * 1.35;
                        fireBullet(cx, -1.6, 0, -72, 52 * dmgMult, 5, true);
                    }
                }
            }

            // Drone Orbital
            droneMesh.visible = buffs.drone > 0;
            if (buffs.drone > 0) {
                const tAng = performance.now() * 0.004;
                droneMesh.position.set(squadX + Math.cos(tAng) * 2.2, 2.5, Math.sin(tAng) * 1.2);
                droneMesh.rotation.y += dt * 4;
                droneFireTimer -= dt;
                if (droneFireTimer <= 0) {
                    droneFireTimer = 0.18;
                    fireBullet(droneMesh.position.x, droneMesh.position.z - 0.6, 0, -72, 28 * dmgMult, 5, false);
                }
            }

            shieldMesh.visible = buffs.shield > 0;
            if (buffs.shield > 0) {
                shieldMesh.position.set(squadX, 1.1, 0);
                shieldMesh.rotation.y += dt * 1.5;
            }

            // 8. Avanço da Horda & Invasão da Linha de Defesa (Z >= DEFENSE_LINE_Z)
            bucketMap.clear();
            for (let i = 0; i < MAX_ENEMIES; i++) {
                if (!eAlive[i]) continue;
                if (eFlash[i] > 0) eFlash[i] = Math.max(0, eFlash[i] - dt);

                eZ[i] += eSpd[i] * dt;

                // Se cruzar a linha de defesa vermelha, causa perda na tropa mesmo se você estiver farmando +1 na direita!
                if (eZ[i] >= DEFENSE_LINE_Z) {
                    eAlive[i] = 0;
                    if (buffs.shield <= 0) {
                        const loss = eType[i] === 1 ? 3 : 1;
                        squadCount = Math.max(0, squadCount - loss);
                        SFX.breach();
                        spawnParticleBurst(eX[i], 0.9, DEFENSE_LINE_Z, 0xEF4444, 5);
                        if (squadCount <= 0) { triggerGameOver(); return; }
                    }
                    continue;
                }

                const bk = Math.floor(eZ[i] / Z_BUCKET_SIZE);
                let arr = bucketMap.get(bk);
                if (!arr) { arr = []; bucketMap.set(bk, arr); }
                arr.push(i);
            }

            // 9. Colosso da Horda
            if (activeColossus) {
                if (activeColossus.flash > 0) {
                    activeColossus.flash = Math.max(0, activeColossus.flash - dt);
                    activeColossus.mat.emissiveIntensity = activeColossus.flash > 0 ? 2.2 : 0.45;
                }
                activeColossus.z += activeColossus.spd * dt;
                activeColossus.mesh.position.set(activeColossus.x, 0, activeColossus.z);

                if (activeColossus.z >= DEFENSE_LINE_Z - 0.4) {
                    screenShake = 0.6;
                    SFX.explode();
                    spawnParticleBurst(activeColossus.x, 1.8, DEFENSE_LINE_Z, 0xEF4444, 24);
                    cleanupColossus();

                    if (buffs.shield > 0) {
                        buffs.shield = 0;
                        spawnFloatText(squadX, 2.8, 0, 'ESCUDO QUEBROU!', 'bad');
                    } else if (championsCount > 0) {
                        championsCount--;
                        spawnFloatText(squadX, 2.8, 0, 'CAMPEÃO CAIU!', 'bad');
                    } else {
                        const heavyLoss = Math.max(10, Math.ceil(squadCount * 0.48));
                        squadCount = Math.max(0, squadCount - heavyLoss);
                        spawnFloatText(squadX, 3.0, 0, `-${heavyLoss}!`, 'bad');
                        if (squadCount <= 0) { triggerGameOver(); return; }
                    }
                }
            }

            // 10. Projéteis do Jogador (Pedestal Congelado Fixo, Colosso e Horda)
            for (let i = 0; i < MAX_BULLETS; i++) {
                if (!bAlive[i]) continue;
                bX[i] += bVx[i] * dt;
                bZ[i] += bVz[i] * dt;
                bLife[i] -= dt;
                if (bLife[i] <= 0 || bZ[i] < -74 || Math.abs(bX[i]) > BRIDGE_HALF_W + 1) {
                    bAlive[i] = 0; continue;
                }

                const wSpec = WEAPONS[bWep[i]];
                let consumed = false;

                // 10a. Tiro no Pedestal Congelado Fixo (Esquerda — 100% desobstruído!)
                if (pedestal.active && Math.abs(bZ[i] - PEDESTAL_Z) < 1.5 && Math.abs(bX[i] - PEDESTAL_X) < 1.65) {
                    pedestal.hp -= bDmg[i];
                    pedestal.flash = 0.06;
                    SFX.iceHit();
                    if (pedestal.hp <= 0) {
                        SFX.iceBreak();
                        screenShake = 0.25;
                        fxLight.color.setHex(0x38BDF8);
                        fxLight.intensity = 4.0;
                        fxLight.position.set(PEDESTAL_X, 2.5, PEDESTAL_Z);
                        fxLightLife = 0.32;
                        spawnParticleBurst(PEDESTAL_X, 2.0, PEDESTAL_Z, 0xBAE6FD, 24);
                        scorePoints += 50;

                        if (pedestal.rewardType === 'CHAMPION') {
                            championsCount = Math.min(MAX_CHAMPIONS, championsCount + 1);
                            spawnFloatText(PEDESTAL_X, 3.4, PEDESTAL_Z, 'CAMPEÃO LIBERTADO!', 'crit');
                        } else if (pedestal.rewardType === 'WEAPON') {
                            setWeapon(pedestal.rewardVal);
                            spawnFloatText(PEDESTAL_X, 3.4, PEDESTAL_Z, WEAPONS[pedestal.rewardVal].name, 'good');
                        } else if (pedestal.rewardType === 'DMG_BOOST') {
                            runDmgBonus += 0.25;
                            spawnFloatText(PEDESTAL_X, 3.4, PEDESTAL_Z, '+25% DANO!', 'crit');
                        } else {
                            if (pedestal.rewardVal === 'DRONE') buffs.drone = 16;
                            else if (pedestal.rewardVal === 'ESCUDO') buffs.shield = 12;
                            else if (pedestal.rewardVal === 'TRIPLO') buffs.triple = 12;
                            else if (pedestal.rewardVal === 'ORBITAL') triggerOrbitalStrike();
                            spawnFloatText(PEDESTAL_X, 3.4, PEDESTAL_Z, pedestal.rewardVal + '!', 'good');
                        }

                        // Entra em recarga de 4s para gerar novo prêmio congelado
                        pedestal.active = false;
                        pedestal.respawnTimer = 4.0;
                        pedIceMesh.visible = false;
                        statueGrp.visible = false;
                        coreMesh.visible = false;
                        updatePedestalVisual();
                    } else {
                        updatePedestalVisual();
                    }
                    if (!wSpec.pierce) { bAlive[i] = 0; continue; }
                }

                // 10b. Tiro no Colosso
                if (activeColossus && Math.abs(bZ[i] - activeColossus.z) < 2.0 && Math.abs(bX[i] - activeColossus.x) < 2.0) {
                    activeColossus.hp -= bDmg[i];
                    activeColossus.flash = 0.05;
                    updateColossusLabel();
                    updateBossHUD();
                    if (!wSpec.pierce) bAlive[i] = 0;
                    if (activeColossus.hp <= 0) defeatColossus();
                    continue;
                }

                // 10c. Tiro no Tapete de Horda (Broad-Phase 1D)
                const bk = Math.floor(bZ[i] / Z_BUCKET_SIZE);
                for (let off = -1; off <= 1 && !consumed; off++) {
                    const list = bucketMap.get(bk + off);
                    if (!list) continue;
                    for (let j = 0; j < list.length; j++) {
                        const ei = list[j];
                        if (!eAlive[ei]) continue;
                        const hitR = eType[ei] === 1 ? 1.05 : 0.72;
                        if (Math.abs(bZ[i] - eZ[ei]) < hitR && Math.abs(bX[i] - eX[ei]) < hitR) {
                            eHp[ei] -= bDmg[i];
                            eFlash[ei] = 0.06;
                            if (wSpec.knock > 0) eZ[ei] -= wSpec.knock;

                            if (wSpec.splash > 0) {
                                SFX.explode();
                                spawnParticleBurst(bX[i], 0.9, bZ[i], 0xF43F5E, 8);
                                for (let sOff = -2; sOff <= 2; sOff++) {
                                    const sList = bucketMap.get(bk + sOff);
                                    if (!sList) continue;
                                    for (let k = 0; k < sList.length; k++) {
                                        const si = sList[k];
                                        if (eAlive[si] && Math.hypot(eX[si] - bX[i], eZ[si] - bZ[i]) < wSpec.splash) {
                                            eHp[si] -= bDmg[i] * 0.6;
                                            eFlash[si] = 0.06;
                                            if (eHp[si] <= 0) {
                                                eAlive[si] = 0;
                                                scorePoints += 2;
                                                if (Math.random() < 0.16) spawnCoin(eX[si], eZ[si]);
                                            }
                                        }
                                    }
                                }
                            }

                            if (eHp[ei] <= 0) {
                                eAlive[ei] = 0;
                                scorePoints += (eType[ei] === 1 ? 8 : 2);
                                if (Math.random() < 0.32) spawnParticleBurst(eX[ei], 0.8, eZ[ei], 0xE5E7EB, 3);
                                if (Math.random() < 0.16) spawnCoin(eX[ei], eZ[ei]);
                            }
                            if (!wSpec.pierce) { bAlive[i] = 0; consumed = true; break; }
                        }
                    }
                }
            }

            // 11. Moedas deslizam suavemente para a linha de defesa para serem coletadas
            const coinVal = Math.round(1 * (1 + save.upg.coin * 0.20));
            for (let i = 0; i < MAX_COINS; i++) {
                if (!cAlive[i]) continue;
                cZ[i] += 5.5 * dt;
                const d = Math.hypot(cX[i] - squadX, cZ[i]);
                if (d < 6.0 || buffs.magnet > 0) {
                    cX[i] += ((squadX - cX[i]) / (d || 1)) * 18 * dt;
                    cZ[i] += ((0 - cZ[i]) / (d || 1)) * 18 * dt;
                }
                if (d < 2.2 || cZ[i] > 1.5) {
                    cAlive[i] = 0;
                    if (d < 3.5) { runCoins += coinVal; SFX.coin(); }
                }
            }

            // 12. Partículas
            for (let i = 0; i < MAX_PARTICLES; i++) {
                if (!pAlive[i]) continue;
                pX[i] += pVx[i] * dt; pY[i] += pVy[i] * dt; pZ[i] += pVz[i] * dt;
                pVy[i] -= 18 * dt; pLife[i] -= dt;
                if (pLife[i] <= 0 || pY[i] < 0) pAlive[i] = 0;
            }

            // 13. Câmera fixa com leve acompanhamento lateral + shake
            const shakeX = screenShake > 0 ? (Math.random() - 0.5) * screenShake * 1.4 : 0;
            const shakeY = screenShake > 0 ? (Math.random() - 0.5) * screenShake * 1.0 : 0;
            camera.position.set(squadX * 0.22 + shakeX, 16.5 + shakeY, 13.8);
            camera.lookAt(squadX * 0.12, 1.0, -14);

            updateRunHUD();
        }

        function syncInstancedMeshes(dt) {
            const nowSec = performance.now() * 0.001;

            // Tropa Azul (Z = 0)
            const visCount = Math.min(MAX_VISUAL_SOLDIERS, Math.max(0, squadCount));
            soldierBodyMesh.count = visCount;
            soldierHeadMesh.count = visCount;
            soldierWeaponMesh.count = visCount;

            const bob = Math.abs(Math.sin(nowSec * 11)) * 0.1;
            for (let i = 0; i < visCount; i++) {
                const rad = i === 0 ? 0 : Math.sqrt(i) * 0.34;
                const ang = i * 2.39996;
                const sx = Math.max(-BRIDGE_HALF_W + 0.5, Math.min(BRIDGE_HALF_W - 0.5, squadX + Math.cos(ang) * rad));
                const sz = Math.sin(ang) * rad * 0.72;
                const yOff = (i & 1) ? bob : (0.1 - bob);

                dummy.position.set(sx, 0.48 + yOff, sz);
                dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1);
                dummy.updateMatrix();
                soldierBodyMesh.setMatrixAt(i, dummy.matrix);

                dummy.position.set(sx, 1.12 + yOff, sz);
                dummy.updateMatrix();
                soldierHeadMesh.setMatrixAt(i, dummy.matrix);

                dummy.position.set(sx + 0.25, 0.72 + yOff, sz - 0.36);
                dummy.updateMatrix();
                soldierWeaponMesh.setMatrixAt(i, dummy.matrix);
            }
            soldierBodyMesh.instanceMatrix.needsUpdate = true;
            soldierHeadMesh.instanceMatrix.needsUpdate = true;
            soldierWeaponMesh.instanceMatrix.needsUpdate = true;

            // Campeões Dourados à frente da tropa
            for (let c = 0; c < MAX_CHAMPIONS; c++) {
                const cm = championMeshes[c];
                cm.visible = c < championsCount;
                if (cm.visible) {
                    const cx = Math.max(-BRIDGE_HALF_W + 0.8, Math.min(BRIDGE_HALF_W - 0.8, squadX + (c - (championsCount - 1) * 0.5) * 1.4));
                    cm.position.set(cx, Math.abs(Math.sin(nowSec * 8 + c)) * 0.14, -1.4);
                }
            }

            // Horda Vermelha -> Cinza/Branco quando ferida
            let wCnt = 0, brCnt = 0;
            for (let i = 0; i < MAX_ENEMIES; i++) {
                if (!eAlive[i]) continue;
                const t = eType[i];
                const yBase = t === 1 ? 0.85 : 0.48;
                dummy.position.set(eX[i], yBase + Math.abs(Math.sin(nowSec * 10 + i)) * 0.1, eZ[i]);
                dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1);
                dummy.updateMatrix();

                if (t === 0) {
                    walkerMesh.setMatrixAt(wCnt, dummy.matrix);
                    if (eFlash[i] > 0) {
                        walkerMesh.setColorAt(wCnt, FLASH_WHITE);
                    } else {
                        const dmgRatio = 1 - Math.max(0, eHp[i] / eMaxHp[i]);
                        tmpColor.copy(COL_WALKER_FULL).lerp(COL_WALKER_HURT, dmgRatio > 0.25 ? 0.88 : 0);
                        walkerMesh.setColorAt(wCnt, tmpColor);
                    }
                    wCnt++;
                } else if (t === 1 && brCnt < 90) {
                    bruteMesh.setMatrixAt(brCnt, dummy.matrix);
                    bruteMesh.setColorAt(brCnt, eFlash[i] > 0 ? FLASH_WHITE : COL_BRUTE);
                    brCnt++;
                }
            }
            walkerMesh.count = wCnt;
            walkerMesh.instanceMatrix.needsUpdate = true;
            if (walkerMesh.instanceColor) walkerMesh.instanceColor.needsUpdate = true;

            bruteMesh.count = brCnt;
            bruteMesh.instanceMatrix.needsUpdate = true;
            if (bruteMesh.instanceColor) bruteMesh.instanceColor.needsUpdate = true;

            // Projéteis
            let bCount = 0;
            for (let i = 0; i < MAX_BULLETS; i++) {
                if (!bAlive[i]) continue;
                const ws = WEAPONS[bWep[i]];
                dummy.position.set(bX[i], 0.9, bZ[i]);
                dummy.rotation.set(0, 0, 0);
                dummy.scale.set(ws.scale[0], ws.scale[1], ws.scale[2]);
                dummy.updateMatrix();
                bulletMesh.setMatrixAt(bCount, dummy.matrix);
                bulletMesh.setColorAt(bCount, tmpColor.setHex(bCrit[i] ? 0xFFFFFF : ws.color));
                bCount++;
            }
            bulletMesh.count = bCount;
            bulletMesh.instanceMatrix.needsUpdate = true;
            if (bulletMesh.instanceColor) bulletMesh.instanceColor.needsUpdate = true;

            // Partículas
            let pCount = 0;
            for (let i = 0; i < MAX_PARTICLES; i++) {
                if (!pAlive[i]) continue;
                const sc = Math.max(0.1, pLife[i] * 2.4);
                dummy.position.set(pX[i], pY[i], pZ[i]);
                dummy.rotation.set(nowSec * 5, nowSec * 4, 0);
                dummy.scale.set(sc, sc, sc);
                dummy.updateMatrix();
                partMesh.setMatrixAt(pCount, dummy.matrix);
                partMesh.setColorAt(pCount, tmpColor.setHex(pCol[i]));
                pCount++;
            }
            partMesh.count = pCount;
            partMesh.instanceMatrix.needsUpdate = true;
            if (partMesh.instanceColor) partMesh.instanceColor.needsUpdate = true;

            // Moedas
            let cCount = 0;
            for (let i = 0; i < MAX_COINS; i++) {
                if (!cAlive[i]) continue;
                dummy.position.set(cX[i], 0.65 + Math.sin(nowSec * 5 + i) * 0.14, cZ[i]);
                dummy.rotation.set(0, nowSec * 4 + i, 0); dummy.scale.set(1, 1, 1);
                dummy.updateMatrix();
                coinMesh.setMatrixAt(cCount++, dummy.matrix);
            }
            coinMesh.count = cCount;
            coinMesh.instanceMatrix.needsUpdate = true;

            // Números flutuantes (3D -> 2D)
            const hw = window.innerWidth * 0.5;
            const hh = window.innerHeight * 0.5;
            for (let i = 0; i < FLOAT_POOL_SIZE; i++) {
                const f = floatPool[i];
                if (!f.active) continue;
                f.life -= dt;
                f.y += f.vy * dt;
                if (f.life <= 0) { f.active = false; f.el.style.opacity = '0'; continue; }
                projVec.set(f.x, f.y, f.z).project(camera);
                const sx = (projVec.x * hw) + hw;
                const sy = (-projVec.y * hh) + hh;
                f.el.style.transform = `translate3d(${sx.toFixed(0)}px, ${sy.toFixed(0)}px, 0) translate(-50%, -50%)`;
                f.el.style.opacity = String(Math.min(1, f.life / f.maxLife * 1.4));
            }
        }

        function onResize() {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight, false);
        }
        window.addEventListener('resize', onResize);

        function animate(now) {
            const rawMs = now - lastTs;
            lastTs = now;
            const dt = Math.min(0.05, Math.max(0.001, rawMs / 1000));

            if (gameState === STATE_PLAY) updateDRS(rawMs);
            update(dt);
            syncInstancedMeshes(dt);
            renderer.render(scene, camera);
            requestAnimationFrame(animate);
        }

        syncMuteUI();
        resetRun();
        showMenuModal();
        requestAnimationFrame(animate);
    }
})();
