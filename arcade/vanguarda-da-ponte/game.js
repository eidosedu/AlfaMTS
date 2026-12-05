/* ============================================================================
   VANGUARDA DA PONTE — v2.1.0 (HORDE TUG-OF-WAR • THREE.JS r128)
   3 Faixas Limpas (Gelo Esq • Horda Centro • Esteira +1 Dir)
   Curva Parametrizada para Partidas Longas • Fix instanceColor Three.js r128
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
           1. CONSTANTES, PARAMETRIZAÇÃO DE BALANCEAMENTO E SAVE
           ==================================================================== */
        const STORAGE_KEY = 'alfamts_bridge_vanguard_v1';
        const BRIDGE_HALF_W = 5.8;
        const PLAYER_LIMIT_X = 4.65;

        // 3 Faixas dedicadas para leitura imediata e combate justo
        const LANE_ICE_X   = -4.15; // Estátuas e Power-ups congelados (fora da horda)
        const LANE_HORDE_L = -2.05; // Borda esquerda do tapete de horda
        const LANE_HORDE_R =  1.45; // Borda direita do tapete de horda
        const LANE_GATE_X  =  3.65; // Esteira de +1 e portões táticos

        const MAX_VISUAL_SOLDIERS = 48;
        const MAX_CHAMPIONS = 3;
        const MAX_BULLETS = 420;
        const MAX_ENEMY_BULLETS = 70;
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
                    save.bestDist = Math.max(0, parseInt(p.bestDist, 10) || 0);
                    save.totalCoins = Math.max(0, parseInt(p.totalCoins, 10) || 0);
                    save.muted = !!p.muted;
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

        /* CURVA DE DIFICULDADE ESCALÁVEL (VÁRIOS MINUTOS DE PROGRESSÃO EQUILIBRADA) */
        function getDifficulty(distM) {
            const d = Math.max(0, distM);
            return {
                // Início suave (18 HP), cresce de forma constante e acompanha a evolução das armas
                walkerHp: Math.round(16 + d * 0.14 + Math.pow(d / 280, 1.45) * 26),
                bruteHp:  Math.round(95 + d * 0.65 + Math.pow(d / 250, 1.5) * 90),
                shooterHp:Math.round(38 + d * 0.28),
                // Velocidade começa tranquila (2.1 m/s) e sobe gradualmente até 4.4 m/s
                hordeSpeed: 2.1 + Math.min(2.3, d * 0.0028),
                // Densidade do tapete: começa mais espaçado nos primeiros 100m e adensa depois
                rowSpacing: Math.max(1.32, 2.15 - Math.min(0.83, d * 0.0022)),
                cols: d < 90 ? 4 : (d < 260 ? 5 : 6),
                // Gelo inicial fácil de quebrar (65 HP) para recompensar o jogador cedo
                iceHpBase: Math.round(65 + d * 0.62 + Math.pow(d / 300, 1.35) * 85),
                // Colosso escalável
                colossusHp: Math.round(380 + d * 1.9 + Math.pow(d / 260, 1.55) * 240)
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
                    if (wIdx === 0) tone('square', 540, 190, 0.05, 0.05);
                    else if (wIdx === 1) tone('square', 700, 280, 0.038, 0.045);
                    else if (wIdx === 2) tone('sawtooth', 260, 75, 0.085, 0.075);
                    else if (wIdx === 3) tone('sawtooth', 440, 130, 0.075, 0.07);
                    else if (wIdx === 4) tone('square', 620, 220, 0.038, 0.05);
                    else if (wIdx === 5) tone('sine', 980, 360, 0.1, 0.075);
                    else tone('sawtooth', 190, 62, 0.13, 0.09);
                },
                iceHit() { tone('triangle', 1150, 780, 0.04, 0.05); },
                iceBreak() {
                    tone('triangle', 880, 1480, 0.09, 0.12, 0);
                    tone('sine', 1320, 1760, 0.14, 0.12, 0.05);
                },
                gateStep() {
                    const now = performance.now();
                    if (now - lastStepGate < 45) return;
                    lastStepGate = now;
                    tone('sine', 740, 1020, 0.055, 0.08);
                },
                gateGood() {
                    tone('sine', 660, 880, 0.08, 0.11, 0);
                    tone('sine', 880, 1320, 0.12, 0.11, 0.06);
                },
                gateBad() { tone('sawtooth', 210, 105, 0.18, 0.12); },
                explode() {
                    tone('sawtooth', 140, 38, 0.24, 0.13);
                    tone('triangle', 92, 30, 0.28, 0.13, 0.03);
                },
                coin() { tone('sine', 1046, 1318, 0.07, 0.07); },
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
           4. ARMAS, BIOMAS E UPGRADES
           ==================================================================== */
        const WEAPONS = [
            { name: 'Pistola Tática',   dmg: 13, rate: 4.0, spd: 62, spread: 0.025, pellets: 1, pierce: false, splash: 0,   knock: 0.08, color: 0xFEF08A, scale: [0.16, 0.16, 0.90] },
            { name: 'SMG Dupla',        dmg: 11, rate: 7.5, spd: 66, spread: 0.07,  pellets: 1, pierce: false, splash: 0,   knock: 0.06, color: 0xFDE047, scale: [0.15, 0.15, 0.82] },
            { name: 'Escopeta Tática',  dmg: 13, rate: 2.5, spd: 58, spread: 0.22,  pellets: 4, pierce: false, splash: 0,   knock: 0.85, color: 0xFB923C, scale: [0.18, 0.18, 0.68] },
            { name: 'Fuzil Pesado',     dmg: 30, rate: 3.5, spd: 80, spread: 0.012, pellets: 1, pierce: false, splash: 0,   knock: 0.30, color: 0xFACC15, scale: [0.19, 0.19, 1.20] },
            { name: 'Minigun Giratória',dmg: 15, rate: 10.5,spd: 72, spread: 0.10,  pellets: 1, pierce: false, splash: 0,   knock: 0.10, color: 0xFDE047, scale: [0.16, 0.16, 0.98] },
            { name: 'Canhão de Plasma', dmg: 38, rate: 3.2, spd: 70, spread: 0.012, pellets: 1, pierce: true,  splash: 0,   knock: 0.18, color: 0x22D3EE, scale: [0.34, 0.22, 1.70] },
            { name: 'Lança-Mísseis',    dmg: 56, rate: 2.0, spd: 54, spread: 0.018, pellets: 1, pierce: false, splash: 3.4, knock: 1.25, color: 0xF43F5E, scale: [0.36, 0.36, 1.40] }
        ];

        const BIOMES = [
            { name: 'Ponte das Geleiras', sky: 0x6B8CAE, fog: 0x7E9DBB, light: 0xFFF3DC, hemiSky: 0xE2F0FF, hemiGnd: 0x273449, accent: 0x38BDF8 },
            { name: 'Pôr do Sol Urbano',  sky: 0x3B1D3E, fog: 0x4A2545, light: 0xFFAE70, hemiSky: 0xFFD4A3, hemiGnd: 0x1E1B4B, accent: 0xF59E0B },
            { name: 'Refinaria em Chamas',sky: 0x2A100D, fog: 0x3D1610, light: 0xFF7B3B, hemiSky: 0xFCA5A5, hemiGnd: 0x1C1917, accent: 0xF97316 },
            { name: 'Noite Cyberpunk',    sky: 0x090D24, fog: 0x0F173A, light: 0x7DD3FC, hemiSky: 0xC084FC, hemiGnd: 0x090D24, accent: 0xE879F9 }
        ];

        const UPGRADE_META = [
            { key: 'squad', title: 'Tropa Inicial', desc: '+2 soldados iniciais', baseCost: 40, mult: 1.65, max: 10 },
            { key: 'dmg',   title: 'Dano Base',     desc: '+14% dano por nível', baseCost: 50, mult: 1.62, max: 12 },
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
            document.getElementById('menu-best-dist').textContent = `${save.bestDist}m`;
            document.getElementById('menu-total-coins').textContent = String(save.totalCoins);
            document.getElementById('go-balance').textContent = String(save.totalCoins);
            renderShop('menu-shop-grid');
            renderShop('go-shop-grid');
        }

        /* ====================================================================
           5. CENA THREE.JS, ILUMINAÇÃO E PONTE DE 3 FAIXAS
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
        scene.fog = new THREE.FogExp2(fogColor.getHex(), 0.008);

        const camera = new THREE.PerspectiveCamera(54, window.innerWidth / window.innerHeight, 0.5, 195);
        camera.position.set(0, 15.2, 14.2);
        camera.lookAt(0, 0.8, -14);

        const hemiLight = new THREE.HemisphereLight(BIOMES[0].hemiSky, BIOMES[0].hemiGnd, 0.95);
        scene.add(hemiLight);

        const dirLight = new THREE.DirectionalLight(BIOMES[0].light, 1.3);
        dirLight.position.set(16, 30, 14);
        dirLight.castShadow = true;
        dirLight.shadow.mapSize.width = 1024;
        dirLight.shadow.mapSize.height = 1024;
        dirLight.shadow.camera.near = 2;
        dirLight.shadow.camera.far = 95;
        dirLight.shadow.camera.left = -16;
        dirLight.shadow.camera.right = 16;
        dirLight.shadow.camera.top = 38;
        dirLight.shadow.camera.bottom = -16;
        scene.add(dirLight);
        scene.add(dirLight.target);

        const fxLight = new THREE.PointLight(0xFACC15, 0, 18);
        scene.add(fxLight);
        let fxLightLife = 0;

        const gateLight = new THREE.PointLight(0x38BDF8, 0, 14);
        scene.add(gateLight);

        function makeStoneBridgeTexture() {
            const c = document.createElement('canvas');
            c.width = 256; c.height = 256;
            const g = c.getContext('2d');
            g.fillStyle = '#CBD5E1';
            g.fillRect(0, 0, 256, 256);
            // Linhas de pedra
            g.fillStyle = '#B8C4D4';
            for (let y = 0; y < 256; y += 32) {
                g.fillRect(0, y, 256, 3);
            }
            // Demarcação sutil das 3 faixas (Gelo | Horda | Esteira +1)
            g.fillStyle = '#94A3B8';
            g.fillRect(70, 0, 4, 256);
            g.fillRect(172, 0, 4, 256);
            const tex = new THREE.CanvasTexture(c);
            tex.wrapS = THREE.RepeatWrapping;
            tex.wrapT = THREE.RepeatWrapping;
            tex.repeat.set(1, 2);
            return tex;
        }

        const bridgeTex = makeStoneBridgeTexture();
        const deckMat = new THREE.MeshStandardMaterial({ map: bridgeTex, roughness: 0.78, metalness: 0.12 });
        const wallMat = new THREE.MeshStandardMaterial({ color: 0x64748B, roughness: 0.65, metalness: 0.25 });
        const accentMat = new THREE.MeshStandardMaterial({ color: 0x38BDF8, emissive: 0x38BDF8, emissiveIntensity: 0.9, roughness: 0.3 });

        const BRIDGE_SEG_LEN = 22;
        const BRIDGE_SEG_COUNT = 8;
        const bridgeSegments = [];

        function buildBridgeSegment(zPos) {
            const grp = new THREE.Group();
            const deck = new THREE.Mesh(new THREE.BoxGeometry(BRIDGE_HALF_W * 2, 0.9, BRIDGE_SEG_LEN), deckMat);
            deck.position.y = -0.45;
            deck.receiveShadow = true;
            grp.add(deck);

            const parapetGeo = new THREE.BoxGeometry(0.65, 1.15, BRIDGE_SEG_LEN);
            const pL = new THREE.Mesh(parapetGeo, wallMat); pL.position.set(-BRIDGE_HALF_W - 0.3, 0.45, 0);
            const pR = new THREE.Mesh(parapetGeo, wallMat); pR.position.set(BRIDGE_HALF_W + 0.3, 0.45, 0);
            grp.add(pL, pR);

            const merlonGeo = new THREE.BoxGeometry(0.75, 0.55, 1.5);
            for (let z = -BRIDGE_SEG_LEN * 0.4; z <= BRIDGE_SEG_LEN * 0.4; z += 4.4) {
                const mL = new THREE.Mesh(merlonGeo, wallMat); mL.position.set(-BRIDGE_HALF_W - 0.3, 1.25, z);
                const mR = new THREE.Mesh(merlonGeo, wallMat); mR.position.set(BRIDGE_HALF_W + 0.3, 1.25, z);
                grp.add(mL, mR);
            }

            const stripGeo = new THREE.BoxGeometry(0.14, 0.14, BRIDGE_SEG_LEN);
            const sL = new THREE.Mesh(stripGeo, accentMat); sL.position.set(-BRIDGE_HALF_W + 0.08, 0.15, 0);
            const sR = new THREE.Mesh(stripGeo, accentMat); sR.position.set(BRIDGE_HALF_W - 0.08, 0.15, 0);
            grp.add(sL, sR);

            grp.position.z = zPos;
            scene.add(grp);
            return grp;
        }

        for (let i = 0; i < BRIDGE_SEG_COUNT; i++) {
            bridgeSegments.push(buildBridgeSegment(12 - i * BRIDGE_SEG_LEN));
        }

        /* ====================================================================
           6. INSTANCED MESHES (FIX instanceColor r128) & SoA ZERO-ALLOCATION
           ==================================================================== */
        const dummy = new THREE.Object3D();
        const tmpColor = new THREE.Color();
        const projVec = new THREE.Vector3();

        // Garante que instanceColor exista ANTES do primeiro render (evita bug de malha preta no r128)
        function primeInstanceColors(mesh, capacity, baseColor) {
            for (let i = 0; i < capacity; i++) {
                mesh.setColorAt(i, baseColor);
            }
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

        // Inimigos com cores pré-inicializadas (Vermelho vivo -> Cinza/Branco quando feridos)
        const COL_WALKER_FULL = new THREE.Color(0xDC2626);
        const COL_WALKER_HURT = new THREE.Color(0xE2E8F0);
        const COL_BRUTE       = new THREE.Color(0x9A3412);
        const COL_SHOOTER     = new THREE.Color(0xDB2777);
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
            80
        );
        primeInstanceColors(bruteMesh, 80, COL_BRUTE);
        bruteMesh.frustumCulled = false;
        bruteMesh.count = 0;

        const shooterMesh = new THREE.InstancedMesh(
            new THREE.ConeGeometry(0.48, 1.25, 6),
            new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.5, metalness: 0.25 }),
            80
        );
        primeInstanceColors(shooterMesh, 80, COL_SHOOTER);
        shooterMesh.frustumCulled = false;
        shooterMesh.count = 0;

        scene.add(walkerMesh, bruteMesh, shooterMesh);

        // SoA de Inimigos
        const eAlive = new Uint8Array(MAX_ENEMIES);
        const eType  = new Uint8Array(MAX_ENEMIES); // 0 walker, 1 brute, 2 shooter
        const eX     = new Float32Array(MAX_ENEMIES);
        const eZ     = new Float32Array(MAX_ENEMIES);
        const eHp    = new Float32Array(MAX_ENEMIES);
        const eMaxHp = new Float32Array(MAX_ENEMIES);
        const eSpd   = new Float32Array(MAX_ENEMIES);
        const eFlash = new Float32Array(MAX_ENEMIES);
        const eFireT = new Float32Array(MAX_ENEMIES);
        let enemySearchCursor = 0;

        const bucketMap = new Map();

        // Projéteis do Jogador (pré-inicializados com amarelo luminoso)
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

        // Projéteis Inimigos
        const ebMesh = new THREE.InstancedMesh(
            new THREE.SphereGeometry(0.28, 8, 8),
            new THREE.MeshBasicMaterial({ color: 0xFB7185 }),
            MAX_ENEMY_BULLETS
        );
        ebMesh.frustumCulled = false;
        ebMesh.count = 0;
        scene.add(ebMesh);

        const ebAlive = new Uint8Array(MAX_ENEMY_BULLETS);
        const ebX     = new Float32Array(MAX_ENEMY_BULLETS);
        const ebZ     = new Float32Array(MAX_ENEMY_BULLETS);
        const ebVx    = new Float32Array(MAX_ENEMY_BULLETS);
        const ebVz    = new Float32Array(MAX_ENEMY_BULLETS);

        // Partículas (pré-inicializadas)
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
           7. ESTEIRA +1, ESTÁTUAS CONGELADAS E COLOSSOS DA HORDA
           ==================================================================== */
        const gates = [];
        const frozenBlocks = [];
        let activeColossus = null;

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
            g.fillText(titleText, 128, subText ? 50 : 66);
            if (subText) {
                g.font = 'bold 24px sans-serif';
                g.fillStyle = '#E0F2FE';
                g.fillText(subText, 128, 100);
            }
            const tex = new THREE.CanvasTexture(c);
            tex.needsUpdate = true;
            return tex;
        }

        const PLUS_ONE_TEX = makeSignTexture('rgba(14, 165, 233, 0.92)', '+1', '', '#BAE6FD');
        const PLUS_ONE_PANEL_MAT = new THREE.MeshBasicMaterial({ map: PLUS_ONE_TEX, transparent: true, opacity: 0.94, side: THREE.DoubleSide });
        const PLUS_ONE_FRAME_MAT = new THREE.MeshStandardMaterial({ color: 0x0EA5E9, emissive: 0x0284C7, emissiveIntensity: 0.85, roughness: 0.25 });
        const STEP_POST_GEO = new THREE.BoxGeometry(0.18, 2.0, 0.18);
        const STEP_TOP_GEO = new THREE.BoxGeometry(2.6, 0.18, 0.18);
        const STEP_PANEL_GEO = new THREE.PlaneGeometry(2.35, 1.55);

        function spawnPlusOneStrip(sideX, startZ, count) {
            for (let i = 0; i < count; i++) {
                const zPos = startZ - i * 2.4;
                const grp = new THREE.Group();
                const pL = new THREE.Mesh(STEP_POST_GEO, PLUS_ONE_FRAME_MAT); pL.position.set(-1.25, 1.0, 0);
                const pR = new THREE.Mesh(STEP_POST_GEO, PLUS_ONE_FRAME_MAT); pR.position.set(1.25, 1.0, 0);
                const top = new THREE.Mesh(STEP_TOP_GEO, PLUS_ONE_FRAME_MAT); top.position.set(0, 2.0, 0);
                const pan = new THREE.Mesh(STEP_PANEL_GEO, PLUS_ONE_PANEL_MAT); pan.position.set(0, 1.15, 0);
                grp.add(pL, pR, top, pan);
                grp.position.set(sideX, 0, zPos);
                scene.add(grp);

                gates.push({
                    isStrip: true, sharedMat: true, used: false,
                    x: sideX, z: zPos, w: 2.75,
                    kind: 'ADD', val: 1, shootable: false, hits: 0,
                    mesh: grp, frameMat: PLUS_ONE_FRAME_MAT, panelMat: PLUS_ONE_PANEL_MAT, tex: null
                });
            }
        }

        function updateGateLabel(gate) {
            let txt = '';
            let sub = gate.shootable ? 'ATIRE!' : '';
            if (gate.kind === 'ADD') txt = (gate.val >= 0 ? '+' : '') + gate.val;
            else if (gate.kind === 'RATE') { txt = '+CADÊNCIA'; sub = '+15%'; }
            else if (gate.kind === 'CRIT') { txt = '+CRÍTICO'; sub = '+12%'; }
            else if (gate.kind === 'TRIPLE') { txt = 'TIRO TRIPLO'; sub = '10s'; }

            const isPositive = (gate.kind === 'ADD' && gate.val >= 0) || gate.kind !== 'ADD';
            const hex = isPositive ? 'rgba(14, 165, 233, 0.88)' : 'rgba(220, 38, 38, 0.9)';
            const colInt = isPositive ? 0x0EA5E9 : 0xEF4444;

            if (gate.tex) gate.tex.dispose();
            gate.tex = makeSignTexture(hex, txt, sub);
            gate.panelMat.map = gate.tex;
            gate.panelMat.needsUpdate = true;
            gate.frameMat.color.setHex(colInt);
            gate.frameMat.emissive.setHex(colInt);
        }

        function spawnSpecialGate(xPos, zPos, spec) {
            const grp = new THREE.Group();
            const frameMat = new THREE.MeshStandardMaterial({ color: 0x0EA5E9, emissive: 0x0EA5E9, emissiveIntensity: 0.9, metalness: 0.5, roughness: 0.2 });
            const pGeo = new THREE.BoxGeometry(0.22, 2.7, 0.22);
            const pL = new THREE.Mesh(pGeo, frameMat); pL.position.set(-1.45, 1.35, 0);
            const pR = new THREE.Mesh(pGeo, frameMat); pR.position.set(1.45, 1.35, 0);
            const top = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.22, 0.22), frameMat); top.position.set(0, 2.7, 0);
            const panelMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.92, side: THREE.DoubleSide });
            const pan = new THREE.Mesh(new THREE.PlaneGeometry(2.75, 1.9), panelMat); pan.position.set(0, 1.55, 0);
            grp.add(pL, pR, top, pan);
            grp.position.set(xPos, 0, zPos);
            scene.add(grp);

            const gObj = {
                isStrip: false, sharedMat: false, used: false,
                x: xPos, z: zPos, w: 3.1,
                kind: spec.kind, val: spec.val, shootable: !!spec.shootable, hits: 0,
                mesh: grp, frameMat, panelMat, tex: null
            };
            updateGateLabel(gObj);
            gates.push(gObj);
        }

        function spawnFrozenBlock(xPos, zPos, hp, rewardType, rewardVal) {
            const grp = new THREE.Group();

            const ped = new THREE.Mesh(
                new THREE.BoxGeometry(2.6, 0.85, 2.4),
                new THREE.MeshStandardMaterial({ color: 0x94A3B8, roughness: 0.7, metalness: 0.2 })
            );
            ped.position.y = 0.42;
            ped.castShadow = true;
            grp.add(ped);

            if (rewardType === 'CHAMPION') {
                const statMat = new THREE.MeshStandardMaterial({ color: 0xFACC15, metalness: 0.75, roughness: 0.25 });
                const body = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.85, 0.85), statMat);
                body.position.y = 1.8;
                const head = new THREE.Mesh(new THREE.SphereGeometry(0.4, 10, 10), new THREE.MeshStandardMaterial({ color: 0xFDE68A }));
                head.position.y = 3.0;
                grp.add(body, head);
            } else {
                const coreCol = rewardType === 'WEAPON' ? 0xF59E0B : (rewardType === 'DMG_BOOST' ? 0xEF4444 : 0x22D3EE);
                const core = new THREE.Mesh(
                    new THREE.OctahedronGeometry(0.82, 0),
                    new THREE.MeshStandardMaterial({ color: coreCol, emissive: coreCol, emissiveIntensity: 0.85, metalness: 0.6, roughness: 0.2 })
                );
                core.position.y = 1.95;
                grp.add(core);
            }

            const iceMat = new THREE.MeshStandardMaterial({
                color: 0xBAE6FD, emissive: 0x38BDF8, emissiveIntensity: 0.35,
                transparent: true, opacity: 0.54, roughness: 0.12, metalness: 0.1
            });
            const ice = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.85, 2.0), iceMat);
            ice.position.y = 2.05;
            grp.add(ice);

            const labelMat = new THREE.MeshBasicMaterial({ transparent: true });
            const labelPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.35, 1.1), labelMat);
            labelPlane.position.set(0, 0.52, 1.24);
            grp.add(labelPlane);

            grp.position.set(xPos, 0, zPos);
            scene.add(grp);

            const titleSub = rewardType === 'CHAMPION'
                ? 'CAMPEÃO'
                : (rewardType === 'WEAPON'
                    ? WEAPONS[rewardVal].name.split(' ')[0].toUpperCase()
                    : (rewardType === 'DMG_BOOST' ? '+20% DANO' : rewardVal));

            const fObj = {
                x: xPos, z: zPos, w: 2.6, hp, maxHp: hp,
                rewardType, rewardVal, subLabel: titleSub,
                mesh: grp, ice, iceMat, labelMat, tex: null, flash: 0
            };
            updateFrozenLabel(fObj);
            frozenBlocks.push(fObj);
        }

        function updateFrozenLabel(fb) {
            if (fb.tex) fb.tex.dispose();
            fb.tex = makeSignTexture('rgba(15, 23, 42, 0.92)', String(Math.ceil(fb.hp)), fb.subLabel, '#38BDF8');
            fb.labelMat.map = fb.tex;
            fb.labelMat.needsUpdate = true;
            const ratio = Math.max(0.25, fb.hp / fb.maxHp);
            fb.iceMat.opacity = 0.22 + ratio * 0.4;
        }

        function spawnColossus(zPos, distMeters) {
            const diff = getDifficulty(distMeters);
            const tier = Math.max(1, Math.floor(distMeters / 220));
            const maxHp = diff.colossusHp;

            const grp = new THREE.Group();
            const bodyMat = new THREE.MeshStandardMaterial({
                color: 0xB91C1C, metalness: 0.65, roughness: 0.3,
                emissive: 0x7F1D1D, emissiveIntensity: 0.4
            });
            const torso = new THREE.Mesh(new THREE.BoxGeometry(2.5, 3.1, 1.9), bodyMat);
            torso.position.y = 1.8; torso.castShadow = true;
            const horns = new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.1, 6), new THREE.MeshStandardMaterial({ color: 0xFACC15 }));
            horns.position.set(0, 3.7, 0.2);
            const armGeo = new THREE.BoxGeometry(0.7, 2.1, 0.8);
            const aL = new THREE.Mesh(armGeo, bodyMat); aL.position.set(-1.65, 1.65, 0.3);
            const aR = new THREE.Mesh(armGeo, bodyMat); aR.position.set(1.65, 1.65, 0.3);

            const hpMat = new THREE.MeshBasicMaterial({ transparent: true });
            const hpPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.1), hpMat);
            hpPlane.position.set(0, 4.6, 0);

            grp.add(torso, horns, aL, aR, hpPlane);
            grp.position.set(-0.3, 0, zPos);
            scene.add(grp);

            activeColossus = {
                tier,
                name: `COLOSSO DA HORDA MK-${tier}`,
                x: -0.3, z: zPos, hp: maxHp, maxHp,
                spd: Math.min(3.8, diff.hordeSpeed * 0.92),
                mesh: grp, mat: bodyMat, hpMat, tex: null,
                flash: 0, hitCd: 0
            };

            updateColossusLabel();
            elBossName.textContent = activeColossus.name;
            elBossWrap.classList.remove('hidden');
            updateBossHUD();
        }

        function updateColossusLabel() {
            if (!activeColossus) return;
            if (activeColossus.tex) activeColossus.tex.dispose();
            activeColossus.tex = makeSignTexture('rgba(153, 27, 27, 0.92)', String(Math.ceil(activeColossus.hp)), '', '#FACC15');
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
           8. ESTADO DA PARTIDA, CONTROLES E GERADOR EQUILIBRADO
           ==================================================================== */
        let gameState = STATE_MENU;
        let squadX = 3.2;
        let targetSquadX = 3.2;
        let squadZ = 0;
        let distanceM = 0;
        let runCoins = 0;
        let squadCount = 5;
        let championsCount = 0;
        let weaponIdx = 0;
        let runDmgBonus = 1.0;
        let fireTimer = 0;
        let champFireTimer = 0;
        let droneFireTimer = 0;
        let nextHordeRowZ = -44;
        let nextGateFeatureZ = -8;
        let nextIceFeatureZ = -24;
        let nextColossusDist = 220;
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
            const sens = (PLAYER_LIMIT_X * 2.2) / Math.min(window.innerWidth, 620);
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
                eFireT[i] = 1.8 + Math.random() * 1.4;

                const hp = type === 0 ? diff.walkerHp : (type === 1 ? diff.bruteHp : diff.shooterHp);
                eHp[i] = hp;
                eMaxHp[i] = hp;
                eSpd[i] = type === 0
                    ? diff.hordeSpeed + (Math.random() - 0.5) * 0.35
                    : (type === 1 ? diff.hordeSpeed * 0.78 : diff.hordeSpeed * 0.85);
                return;
            }
        }

        function spawnHordeCarpetRow(zPos) {
            const distAtZ = Math.max(0, Math.round(-zPos));
            const diff = getDifficulty(distAtZ);
            const step = (LANE_HORDE_R - LANE_HORDE_L) / Math.max(1, diff.cols - 1);

            for (let c = 0; c < diff.cols; c++) {
                const jitterX = (Math.random() - 0.5) * 0.34;
                const jitterZ = (Math.random() - 0.5) * 0.42;
                const roll = Math.random();
                let t = 0;
                if (distAtZ > 120 && roll > 0.965) t = 1;
                else if (distAtZ > 180 && roll > 0.945) t = 2;
                spawnEnemy(t, LANE_HORDE_L + c * step + jitterX, zPos + jitterZ, diff);
            }
            return diff.rowSpacing;
        }

        function spawnRightLaneFeature(zPos, isOpening) {
            if (isOpening || Math.random() < 0.65) {
                const count = isOpening ? 6 : (6 + Math.floor(Math.random() * 5));
                spawnPlusOneStrip(LANE_GATE_X, zPos, count);
                return count * 2.4 + 10;
            }
            const r = Math.random();
            let spec;
            if (r < 0.32) spec = { kind: 'ADD', val: -(4 + Math.floor(Math.random() * 6)), shootable: true };
            else if (r < 0.56) spec = { kind: 'RATE', val: 1 };
            else if (r < 0.78) spec = { kind: 'CRIT', val: 1 };
            else spec = { kind: 'TRIPLE', val: 1 };
            spawnSpecialGate(LANE_GATE_X, zPos, spec);
            return 18;
        }

        function spawnLeftLaneIce(zPos) {
            const distAtZ = Math.max(0, Math.round(-zPos));
            const diff = getDifficulty(distAtZ);
            const r = Math.random();
            let rType, rVal, hpMult = 1.0;

            if (r < 0.42 && weaponIdx < WEAPONS.length - 1) {
                rType = 'WEAPON';
                rVal = Math.min(WEAPONS.length - 1, weaponIdx + 1);
                hpMult = 0.95;
            } else if (r < 0.72 && championsCount < MAX_CHAMPIONS) {
                rType = 'CHAMPION';
                rVal = 1;
                hpMult = 1.25;
            } else if (r < 0.88) {
                rType = 'POWERUP';
                const pUps = ['DRONE', 'ESCUDO', 'ORBITAL', 'ÍMÃ'];
                rVal = pUps[Math.floor(Math.random() * pUps.length)];
                hpMult = 0.85;
            } else {
                rType = 'DMG_BOOST';
                rVal = 1;
                hpMult = 1.05;
            }

            spawnFrozenBlock(LANE_ICE_X, zPos, Math.round(diff.iceHpBase * hpMult), rType, rVal);
            return 30;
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

        function fireEnemyBullet(x, z, vx, vz) {
            for (let i = 0; i < MAX_ENEMY_BULLETS; i++) {
                if (ebAlive[i]) continue;
                ebAlive[i] = 1;
                ebX[i] = x; ebZ[i] = z;
                ebVx[i] = vx; ebVz[i] = vz;
                return;
            }
        }

        function triggerOrbitalStrike() {
            SFX.explode();
            screenShake = 0.45;
            fxLight.color.setHex(0x38BDF8);
            fxLight.intensity = 4.5;
            fxLight.position.set(0, 4, squadZ - 16);
            fxLightLife = 0.45;
            spawnFloatText(squadX, 3.2, squadZ - 4, 'ATAQUE ORBITAL!', 'good');

            for (let i = 0; i < MAX_ENEMIES; i++) {
                if (!eAlive[i]) continue;
                if (eZ[i] > squadZ - 44 && eZ[i] < squadZ + 3) {
                    spawnParticleBurst(eX[i], 0.9, eZ[i], 0x38BDF8, 2);
                    eAlive[i] = 0;
                }
            }
            if (activeColossus) {
                activeColossus.hp -= Math.round(activeColossus.maxHp * 0.25);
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
            const bonus = 35 + activeColossus.tier * 20;
            runCoins += bonus;
            spawnFloatText(activeColossus.x, 3.8, activeColossus.z, `+${bonus} MOEDAS!`, 'crit');
            cleanupColossus();
            nextColossusDist += 220;
        }

        function resetRun() {
            eAlive.fill(0);
            bAlive.fill(0);
            ebAlive.fill(0);
            pAlive.fill(0);
            cAlive.fill(0);
            enemySearchCursor = 0;

            gates.forEach(g => {
                scene.remove(g.mesh);
                if (!g.sharedMat) {
                    if (g.tex) g.tex.dispose();
                    g.frameMat.dispose();
                    g.panelMat.dispose();
                }
            });
            gates.length = 0;

            frozenBlocks.forEach(fb => {
                scene.remove(fb.mesh);
                if (fb.tex) fb.tex.dispose();
                fb.iceMat.dispose();
                fb.labelMat.dispose();
            });
            frozenBlocks.length = 0;
            cleanupColossus();

            // Começa alinhado à esteira +1 da direita, com 5 soldados iniciais
            squadX = 3.2;
            targetSquadX = 3.2;
            squadZ = 0;
            distanceM = 0;
            runCoins = 0;
            squadCount = 5 + save.upg.squad * 2;
            championsCount = 0;
            runDmgBonus = 1.0;
            rateBonusMult = 1.0 + save.upg.rate * 0.10;
            critChance = 0.08;
            buffs.triple = 0; buffs.drone = 0; buffs.shield = 0; buffs.magnet = 0;
            nextHordeRowZ = -44;   // Horda bem recuada no início!
            nextGateFeatureZ = -8; // Esteira +1 imediata na frente do jogador
            nextIceFeatureZ = -24; // Primeiro bloco de gelo fácil na esquerda
            nextColossusDist = 220;
            currentBiomeIdx = 0;
            screenShake = 0;
            setWeapon(0);

            for (let i = 0; i < BRIDGE_SEG_COUNT; i++) {
                bridgeSegments[i].position.z = 12 - i * BRIDGE_SEG_LEN;
            }

            // Pré-popula a abertura limpa
            nextGateFeatureZ -= spawnRightLaneFeature(nextGateFeatureZ, true);
            nextIceFeatureZ -= spawnLeftLaneIce(nextIceFeatureZ);
            while (nextHordeRowZ > -76) {
                nextHordeRowZ -= spawnHordeCarpetRow(nextHordeRowZ);
            }

            elHudBiome.textContent = BIOMES[0].name;
            updateRunHUD();
        }

        function updateRunHUD() {
            elHudDist.textContent = `${distanceM}m`;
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
            if (distanceM > save.bestDist) save.bestDist = distanceM;
            save.totalCoins += runCoins;
            persistSave();

            document.getElementById('go-dist').textContent = `${distanceM}m`;
            document.getElementById('go-best').textContent = `${save.bestDist}m`;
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
           10. DRS AUTOMÁTICO & LOOP DE SIMULAÇÃO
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

            // 1. Movimento lateral + avanço constante
            const keyDir = (keys['d'] || keys['arrowright'] ? 1 : 0) - (keys['a'] || keys['arrowleft'] ? 1 : 0);
            if (keyDir !== 0) {
                targetSquadX = Math.max(-PLAYER_LIMIT_X, Math.min(PLAYER_LIMIT_X, targetSquadX + keyDir * 12.2 * dt));
            }
            squadX += (targetSquadX - squadX) * Math.min(1, dt * 16);

            const forwardSpd = 7.4 + Math.min(4.8, distanceM * 0.0025);
            squadZ -= forwardSpd * dt;
            distanceM = Math.max(distanceM, Math.floor(-squadZ));

            // 2. Transição de Bioma a cada 450m
            const targetBiome = Math.floor(distanceM / 450) % BIOMES.length;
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

            // 3. Reciclagem dos segmentos da ponte
            for (let i = 0; i < BRIDGE_SEG_COUNT; i++) {
                const seg = bridgeSegments[i];
                if (seg.position.z > squadZ + BRIDGE_SEG_LEN * 1.4) {
                    seg.position.z -= BRIDGE_SEG_LEN * BRIDGE_SEG_COUNT;
                }
            }

            // 4. Spawners Independentes das 3 Faixas (Zero sobreposição!)
            while (nextHordeRowZ > squadZ - 80) {
                nextHordeRowZ -= spawnHordeCarpetRow(nextHordeRowZ);
            }
            while (nextGateFeatureZ > squadZ - 76) {
                nextGateFeatureZ -= spawnRightLaneFeature(nextGateFeatureZ, false);
            }
            while (nextIceFeatureZ > squadZ - 76) {
                nextIceFeatureZ -= spawnLeftLaneIce(nextIceFeatureZ);
            }
            if (!activeColossus && distanceM >= nextColossusDist) {
                spawnColossus(squadZ - 64, distanceM);
            }

            // 5. Buffs & FX
            if (buffs.triple > 0) buffs.triple = Math.max(0, buffs.triple - dt);
            if (buffs.drone > 0)  buffs.drone = Math.max(0, buffs.drone - dt);
            if (buffs.shield > 0) buffs.shield = Math.max(0, buffs.shield - dt);
            if (buffs.magnet > 0) buffs.magnet = Math.max(0, buffs.magnet - dt);
            if (screenShake > 0) screenShake = Math.max(0, screenShake - dt);
            if (fxLightLife > 0) {
                fxLightLife -= dt;
                fxLight.intensity = Math.max(0, fxLightLife * 10);
            }

            // 6. Disparo da Tropa (Curva escalável com retorno suave)
            const wep = WEAPONS[weaponIdx];
            const visSoldiers = Math.min(MAX_VISUAL_SOLDIERS, squadCount);
            const powerCurve = Math.pow(Math.max(1, squadCount), 0.84);
            const dmgMult = (1 + save.upg.dmg * 0.14) * runDmgBonus;

            fireTimer -= dt;
            if (fireTimer <= 0) {
                fireTimer = 1 / (wep.rate * rateBonusMult);
                const emitters = Math.min(7, Math.max(1, Math.ceil(visSoldiers / 5)));
                const perShotDmg = (wep.dmg * dmgMult * powerCurve) / (emitters * 1.45);
                const tripleExtra = buffs.triple > 0 ? [-0.15, 0, 0.15] : [0];

                for (let e = 0; e < emitters; e++) {
                    const ox = emitters === 1 ? 0 : ((e / (emitters - 1)) - 0.5) * Math.min(2.4, 0.35 + visSoldiers * 0.05);
                    for (let p = 0; p < wep.pellets; p++) {
                        for (let tr = 0; tr < tripleExtra.length; tr++) {
                            const ang = tripleExtra[tr] + (Math.random() - 0.5) * wep.spread;
                            const isCrit = Math.random() < critChance;
                            fireBullet(
                                squadX + ox, squadZ - 0.9,
                                Math.sin(ang) * wep.spd, -Math.cos(ang) * wep.spd,
                                isCrit ? perShotDmg * 1.75 : perShotDmg,
                                weaponIdx, isCrit
                            );
                        }
                    }
                }
                SFX.shot(weaponIdx);
            }

            // Disparo dos Campeões Dourados
            if (championsCount > 0) {
                champFireTimer -= dt;
                if (champFireTimer <= 0) {
                    champFireTimer = 0.4;
                    for (let c = 0; c < championsCount; c++) {
                        const cx = squadX + (c - (championsCount - 1) * 0.5) * 1.4;
                        fireBullet(cx, squadZ - 1.6, 0, -70, 48 * dmgMult, 5, true);
                    }
                }
            }

            // Drone Orbital
            droneMesh.visible = buffs.drone > 0;
            if (buffs.drone > 0) {
                const tAng = performance.now() * 0.004;
                droneMesh.position.set(squadX + Math.cos(tAng) * 2.2, 2.5, squadZ + Math.sin(tAng) * 1.2);
                droneMesh.rotation.y += dt * 4;
                droneFireTimer -= dt;
                if (droneFireTimer <= 0) {
                    droneFireTimer = 0.2;
                    fireBullet(droneMesh.position.x, droneMesh.position.z - 0.6, 0, -70, 26 * dmgMult, 5, false);
                }
            }

            shieldMesh.visible = buffs.shield > 0;
            if (buffs.shield > 0) {
                shieldMesh.position.set(squadX, 1.1, squadZ);
                shieldMesh.rotation.y += dt * 1.5;
            }

            // 7. Avanço da Horda no Corredor Central (só fecha para os lados bem perto < 7m!)
            bucketMap.clear();
            const squadHitRad = Math.min(2.0, 0.7 + Math.sqrt(visSoldiers) * 0.18);

            for (let i = 0; i < MAX_ENEMIES; i++) {
                if (!eAlive[i]) continue;
                if (eFlash[i] > 0) eFlash[i] = Math.max(0, eFlash[i] - dt);

                const dz = squadZ - eZ[i];
                const dx = squadX - eX[i];
                if (eZ[i] > squadZ - 76) {
                    eZ[i] += eSpd[i] * dt;
                    // Mantém o corredor limpo lá na frente; só cerca a tropa na reta final (< 7m)
                    if (dz < 7.0 && dz > -1.5) {
                        const pull = Math.sign(dx) * Math.min(Math.abs(dx), 2.4 * dt);
                        eX[i] = Math.max(-BRIDGE_HALF_W + 0.4, Math.min(BRIDGE_HALF_W - 0.4, eX[i] + pull));
                    }
                }

                if (eType[i] === 2 && dz < 30 && dz > 6) {
                    eFireT[i] -= dt;
                    if (eFireT[i] <= 0) {
                        eFireT[i] = 2.8;
                        const d = Math.hypot(dx, dz) || 1;
                        fireEnemyBullet(eX[i], eZ[i] + 0.7, (dx / d) * 5.5, 14);
                    }
                }

                if (Math.abs(eZ[i] - squadZ) < squadHitRad && Math.abs(eX[i] - squadX) < squadHitRad) {
                    eAlive[i] = 0;
                    if (buffs.shield <= 0) {
                        const loss = eType[i] === 1 ? 3 : 1;
                        squadCount = Math.max(0, squadCount - loss);
                        if (squadCount <= 0) { triggerGameOver(); return; }
                    }
                    continue;
                }

                if (eZ[i] > squadZ + 10) { eAlive[i] = 0; continue; }

                const bk = Math.floor(eZ[i] / Z_BUCKET_SIZE);
                let arr = bucketMap.get(bk);
                if (!arr) { arr = []; bucketMap.set(bk, arr); }
                arr.push(i);
            }

            // 8. Colosso da Horda
            if (activeColossus) {
                if (activeColossus.flash > 0) {
                    activeColossus.flash = Math.max(0, activeColossus.flash - dt);
                    activeColossus.mat.emissiveIntensity = activeColossus.flash > 0 ? 2.2 : 0.4;
                }
                if (activeColossus.hitCd > 0) activeColossus.hitCd -= dt;

                const cdx = squadX - activeColossus.x;
                activeColossus.z += activeColossus.spd * dt;
                if (squadZ - activeColossus.z < 20) {
                    activeColossus.x += Math.sign(cdx) * Math.min(Math.abs(cdx), 1.5 * dt);
                }
                activeColossus.mesh.position.set(activeColossus.x, 0, activeColossus.z);

                if (Math.abs(activeColossus.z - squadZ) < 2.0 && Math.abs(activeColossus.x - squadX) < 2.1 && activeColossus.hitCd <= 0) {
                    activeColossus.hitCd = 1.1;
                    screenShake = 0.5;
                    SFX.explode();
                    if (buffs.shield > 0) {
                        buffs.shield = 0;
                        spawnFloatText(squadX, 2.8, squadZ, 'ESCUDO QUEBROU!', 'bad');
                    } else if (championsCount > 0) {
                        championsCount--;
                        spawnFloatText(squadX, 2.8, squadZ, 'CAMPEÃO CAIU!', 'bad');
                    } else {
                        const heavyLoss = Math.max(8, Math.ceil(squadCount * 0.48));
                        squadCount = Math.max(0, squadCount - heavyLoss);
                        spawnFloatText(squadX, 3.0, squadZ, `-${heavyLoss}!`, 'bad');
                        if (squadCount <= 0) { triggerGameOver(); return; }
                    }
                }

                if (activeColossus && activeColossus.z > squadZ + 12) {
                    cleanupColossus();
                    nextColossusDist += 220;
                }
            }

            // 9. Projéteis do Jogador
            for (let i = 0; i < MAX_BULLETS; i++) {
                if (!bAlive[i]) continue;
                bX[i] += bVx[i] * dt;
                bZ[i] += bVz[i] * dt;
                bLife[i] -= dt;
                if (bLife[i] <= 0 || Math.abs(bX[i]) > BRIDGE_HALF_W + 1) {
                    bAlive[i] = 0; continue;
                }

                const wSpec = WEAPONS[bWep[i]];
                let consumed = false;

                // 9a. Estátuas / Power-ups Congelados (Faixa Esquerda)
                for (let f = frozenBlocks.length - 1; f >= 0; f--) {
                    const fb = frozenBlocks[f];
                    if (Math.abs(bZ[i] - fb.z) < 1.35 && Math.abs(bX[i] - fb.x) < fb.w * 0.56) {
                        fb.hp -= bDmg[i];
                        fb.flash = 0.06;
                        SFX.iceHit();
                        if (fb.hp <= 0) {
                            SFX.iceBreak();
                            screenShake = 0.24;
                            fxLight.color.setHex(0x38BDF8);
                            fxLight.intensity = 3.8;
                            fxLight.position.set(fb.x, 2.4, fb.z);
                            fxLightLife = 0.3;
                            spawnParticleBurst(fb.x, 1.8, fb.z, 0xBAE6FD, 20);

                            if (fb.rewardType === 'CHAMPION') {
                                championsCount = Math.min(MAX_CHAMPIONS, championsCount + 1);
                                spawnFloatText(fb.x, 3.0, fb.z, 'CAMPEÃO LIBERTADO!', 'crit');
                            } else if (fb.rewardType === 'WEAPON') {
                                setWeapon(fb.rewardVal);
                                spawnFloatText(fb.x, 3.0, fb.z, WEAPONS[fb.rewardVal].name, 'good');
                            } else if (fb.rewardType === 'DMG_BOOST') {
                                runDmgBonus += 0.20;
                                spawnFloatText(fb.x, 3.0, fb.z, '+20% DANO!', 'crit');
                            } else {
                                if (fb.rewardVal === 'DRONE') buffs.drone = 16;
                                else if (fb.rewardVal === 'ESCUDO') buffs.shield = 12;
                                else if (fb.rewardVal === 'ÍMÃ') buffs.magnet = 18;
                                else if (fb.rewardVal === 'ORBITAL') triggerOrbitalStrike();
                                spawnFloatText(fb.x, 3.0, fb.z, fb.rewardVal + '!', 'good');
                            }
                            scene.remove(fb.mesh);
                            if (fb.tex) fb.tex.dispose();
                            fb.iceMat.dispose();
                            fb.labelMat.dispose();
                            frozenBlocks.splice(f, 1);
                        } else {
                            updateFrozenLabel(fb);
                        }
                        if (!wSpec.pierce) { bAlive[i] = 0; consumed = true; }
                        break;
                    }
                }
                if (consumed) continue;

                // 9b. Portões negativos atiráveis (Faixa Direita)
                for (let g = 0; g < gates.length; g++) {
                    const gt = gates[g];
                    if (gt.used || !gt.shootable) continue;
                    if (Math.abs(bZ[i] - gt.z) < 0.9 && Math.abs(bX[i] - gt.x) < gt.w * 0.52) {
                        gt.hits++;
                        if (gt.hits >= 2) {
                            gt.hits = 0;
                            gt.val += 1;
                            updateGateLabel(gt);
                            SFX.iceHit();
                        }
                        bAlive[i] = 0; consumed = true; break;
                    }
                }
                if (consumed) continue;

                // 9c. Colosso
                if (activeColossus && Math.abs(bZ[i] - activeColossus.z) < 1.9 && Math.abs(bX[i] - activeColossus.x) < 2.0) {
                    activeColossus.hp -= bDmg[i];
                    activeColossus.flash = 0.05;
                    updateColossusLabel();
                    updateBossHUD();
                    if (!wSpec.pierce) bAlive[i] = 0;
                    if (activeColossus.hp <= 0) defeatColossus();
                    continue;
                }

                // 9d. Tapete de Horda (Broad-phase 1D)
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
                                            if (eHp[si] <= 0) { eAlive[si] = 0; if (Math.random() < 0.2) spawnCoin(eX[si], eZ[si]); }
                                        }
                                    }
                                }
                            }

                            if (eHp[ei] <= 0) {
                                eAlive[ei] = 0;
                                if (Math.random() < 0.35) spawnParticleBurst(eX[ei], 0.8, eZ[ei], 0xE5E7EB, 3);
                                if (Math.random() < 0.16) spawnCoin(eX[ei], eZ[ei]);
                            }
                            if (!wSpec.pierce) { bAlive[i] = 0; consumed = true; break; }
                        }
                    }
                }
            }

            // 10. Projéteis Inimigos
            for (let i = 0; i < MAX_ENEMY_BULLETS; i++) {
                if (!ebAlive[i]) continue;
                ebX[i] += ebVx[i] * dt;
                ebZ[i] += ebVz[i] * dt;
                if (ebZ[i] > squadZ + 6 || Math.abs(ebX[i]) > BRIDGE_HALF_W + 1) { ebAlive[i] = 0; continue; }
                if (Math.abs(ebZ[i] - squadZ) < 1.1 && Math.abs(ebX[i] - squadX) < 1.3) {
                    ebAlive[i] = 0;
                    if (buffs.shield <= 0) {
                        squadCount = Math.max(0, squadCount - 1);
                        if (squadCount <= 0) { triggerGameOver(); return; }
                    }
                }
            }

            // 11. Passagem por Portões (Faixa Direita)
            let nearestGate = null;
            for (let g = gates.length - 1; g >= 0; g--) {
                const gt = gates[g];
                if (!gt.used && gt.z < squadZ && (!nearestGate || gt.z > nearestGate.z)) nearestGate = gt;

                if (!gt.used && Math.abs(gt.z - squadZ) < 1.0 && Math.abs(gt.x - squadX) < gt.w * 0.62) {
                    gt.used = true;
                    gt.mesh.visible = false;
                    if (gt.kind === 'ADD') {
                        squadCount = Math.max(0, Math.min(999, squadCount + gt.val));
                        if (gt.isStrip) {
                            SFX.gateStep();
                            spawnFloatText(gt.x, 2.2, gt.z, '+1', 'good');
                        } else {
                            if (gt.val >= 0) SFX.gateGood(); else SFX.gateBad();
                            spawnFloatText(squadX, 2.5, squadZ, (gt.val >= 0 ? '+' : '') + gt.val, gt.val >= 0 ? 'good' : 'bad');
                        }
                    } else if (gt.kind === 'RATE') {
                        rateBonusMult += 0.15;
                        SFX.gateGood();
                        spawnFloatText(squadX, 2.5, squadZ, '+CADÊNCIA!', 'good');
                    } else if (gt.kind === 'CRIT') {
                        critChance = Math.min(0.65, critChance + 0.12);
                        SFX.gateGood();
                        spawnFloatText(squadX, 2.5, squadZ, '+CRÍTICO!', 'good');
                    } else if (gt.kind === 'TRIPLE') {
                        buffs.triple = 10;
                        SFX.gateGood();
                        spawnFloatText(squadX, 2.5, squadZ, 'TIRO TRIPLO!', 'good');
                    }
                    if (squadCount <= 0) { triggerGameOver(); return; }
                }

                if (gt.z > squadZ + 10) {
                    scene.remove(gt.mesh);
                    if (!gt.sharedMat) {
                        if (gt.tex) gt.tex.dispose();
                        gt.frameMat.dispose();
                        gt.panelMat.dispose();
                    }
                    gates.splice(g, 1);
                }
            }

            if (nearestGate) {
                gateLight.position.set(nearestGate.x, 2.8, nearestGate.z);
                gateLight.intensity = 1.6;
            } else {
                gateLight.intensity = 0;
            }

            // Limpa blocos congelados que passaram
            for (let f = frozenBlocks.length - 1; f >= 0; f--) {
                const fb = frozenBlocks[f];
                if (fb.flash > 0) {
                    fb.flash = Math.max(0, fb.flash - dt);
                    fb.iceMat.emissiveIntensity = fb.flash > 0 ? 1.8 : 0.35;
                }
                if (fb.z > squadZ + 10) {
                    scene.remove(fb.mesh);
                    if (fb.tex) fb.tex.dispose();
                    fb.iceMat.dispose();
                    fb.labelMat.dispose();
                    frozenBlocks.splice(f, 1);
                }
            }

            // 12. Moedas & Partículas
            const coinVal = Math.round(1 * (1 + save.upg.coin * 0.20));
            for (let i = 0; i < MAX_COINS; i++) {
                if (!cAlive[i]) continue;
                const d = Math.hypot(cX[i] - squadX, cZ[i] - squadZ);
                if (buffs.magnet > 0 && d < 13) {
                    cX[i] += ((squadX - cX[i]) / (d || 1)) * 22 * dt;
                    cZ[i] += ((squadZ - cZ[i]) / (d || 1)) * 22 * dt;
                }
                if (d < 2.2) { cAlive[i] = 0; runCoins += coinVal; SFX.coin(); }
                else if (cZ[i] > squadZ + 10) cAlive[i] = 0;
            }

            for (let i = 0; i < MAX_PARTICLES; i++) {
                if (!pAlive[i]) continue;
                pX[i] += pVx[i] * dt; pY[i] += pVy[i] * dt; pZ[i] += pVz[i] * dt;
                pVy[i] -= 18 * dt; pLife[i] -= dt;
                if (pLife[i] <= 0 || pY[i] < 0) pAlive[i] = 0;
            }

            // 13. Câmera & Luz Direcional
            const shakeX = screenShake > 0 ? (Math.random() - 0.5) * screenShake * 1.4 : 0;
            const shakeY = screenShake > 0 ? (Math.random() - 0.5) * screenShake * 1.0 : 0;
            camera.position.set(squadX * 0.26 + shakeX, 15.2 + shakeY, squadZ + 14.2);
            camera.lookAt(squadX * 0.14, 0.8, squadZ - 14);

            dirLight.position.set(squadX + 16, 30, squadZ + 14);
            dirLight.target.position.set(squadX, 0, squadZ - 16);
            dirLight.target.updateMatrixWorld();

            updateRunHUD();
        }

        function syncInstancedMeshes(dt) {
            const nowSec = performance.now() * 0.001;

            // Tropa Azul
            const visCount = Math.min(MAX_VISUAL_SOLDIERS, Math.max(0, squadCount));
            soldierBodyMesh.count = visCount;
            soldierHeadMesh.count = visCount;
            soldierWeaponMesh.count = visCount;

            const bob = Math.abs(Math.sin(nowSec * 13)) * 0.12;
            for (let i = 0; i < visCount; i++) {
                const rad = i === 0 ? 0 : Math.sqrt(i) * 0.34;
                const ang = i * 2.39996;
                const sx = Math.max(-BRIDGE_HALF_W + 0.5, Math.min(BRIDGE_HALF_W - 0.5, squadX + Math.cos(ang) * rad));
                const sz = squadZ + Math.sin(ang) * rad * 0.78;
                const yOff = (i & 1) ? bob : (0.12 - bob);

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

            // Campeões Dourados
            for (let c = 0; c < MAX_CHAMPIONS; c++) {
                const cm = championMeshes[c];
                cm.visible = c < championsCount;
                if (cm.visible) {
                    const cx = Math.max(-BRIDGE_HALF_W + 0.8, Math.min(BRIDGE_HALF_W - 0.8, squadX + (c - (championsCount - 1) * 0.5) * 1.4));
                    cm.position.set(cx, Math.abs(Math.sin(nowSec * 9 + c)) * 0.18, squadZ - 1.35);
                }
            }

            // Inimigos (Vermelho vivo -> Cinza/Branco quando feridos)
            let wCnt = 0, brCnt = 0, shCnt = 0;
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
                        tmpColor.copy(COL_WALKER_FULL).lerp(COL_WALKER_HURT, dmgRatio > 0.25 ? 0.85 : 0);
                        walkerMesh.setColorAt(wCnt, tmpColor);
                    }
                    wCnt++;
                } else if (t === 1 && brCnt < 80) {
                    bruteMesh.setMatrixAt(brCnt, dummy.matrix);
                    bruteMesh.setColorAt(brCnt, eFlash[i] > 0 ? FLASH_WHITE : COL_BRUTE);
                    brCnt++;
                } else if (t === 2 && shCnt < 80) {
                    shooterMesh.setMatrixAt(shCnt, dummy.matrix);
                    shooterMesh.setColorAt(shCnt, eFlash[i] > 0 ? FLASH_WHITE : COL_SHOOTER);
                    shCnt++;
                }
            }
            walkerMesh.count = wCnt;
            walkerMesh.instanceMatrix.needsUpdate = true;
            if (walkerMesh.instanceColor) walkerMesh.instanceColor.needsUpdate = true;

            bruteMesh.count = brCnt;
            bruteMesh.instanceMatrix.needsUpdate = true;
            if (bruteMesh.instanceColor) bruteMesh.instanceColor.needsUpdate = true;

            shooterMesh.count = shCnt;
            shooterMesh.instanceMatrix.needsUpdate = true;
            if (shooterMesh.instanceColor) shooterMesh.instanceColor.needsUpdate = true;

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

            // Projéteis Inimigos
            let ebCount = 0;
            for (let i = 0; i < MAX_ENEMY_BULLETS; i++) {
                if (!ebAlive[i]) continue;
                dummy.position.set(ebX[i], 0.95, ebZ[i]);
                dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1);
                dummy.updateMatrix();
                ebMesh.setMatrixAt(ebCount++, dummy.matrix);
            }
            ebMesh.count = ebCount;
            ebMesh.instanceMatrix.needsUpdate = true;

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
