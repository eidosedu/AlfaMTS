/* ============================================================================
   VANGUARDA DA PONTE — 3D BRIDGE RUNNER / HORDE SHOOTER (THREE.JS)
   InstancedMesh • SoA Zero-Allocation • DRS Automático • Broad-Phase 1D
   7 Armas • 5 Inimigos • Mega-Bosses • 4 Biomas • Web Audio • AlfaMTS/Kodular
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
           1. CONSTANTES, SALVAMENTO E INTEGRAÇÃO ALFAMTS / KODULAR
           ==================================================================== */
        const STORAGE_KEY = 'alfamts_bridge_vanguard_v1';
        const BRIDGE_HALF_W = 5.4;
        const PLAYER_LIMIT_X = 4.35;
        const MAX_VISUAL_SOLDIERS = 45;
        const MAX_BULLETS = 360;
        const MAX_ENEMY_BULLETS = 90;
        const MAX_ENEMIES = 260;
        const MAX_PARTICLES = 240;
        const MAX_COINS = 140;
        const Z_BUCKET_SIZE = 2.0;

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

        /* ====================================================================
           2. ELEMENTOS DOM & POOL DE NÚMEROS FLUTUANTES (24 SPANS)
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
        const FLOAT_POOL_SIZE = 24;
        const floatPool = [];
        let floatCursor = 0;

        for (let i = 0; i < FLOAT_POOL_SIZE; i++) {
            const span = document.createElement('span');
            span.className = 'dmg-float';
            elFloatLayer.appendChild(span);
            floatPool.push({ el: span, active: false, x: 0, y: 0, z: 0, life: 0, maxLife: 0.65, vy: 2.2 });
        }

        function spawnFloatText(wx, wy, wz, text, styleClass = '') {
            const item = floatPool[floatCursor];
            floatCursor = (floatCursor + 1) % FLOAT_POOL_SIZE;
            item.active = true;
            item.x = wx;
            item.y = wy;
            item.z = wz;
            item.life = 0.65;
            item.maxLife = 0.65;
            item.el.textContent = text;
            item.el.className = 'dmg-float' + (styleClass ? ' ' + styleClass : '');
        }

        /* ====================================================================
           3. ÁUDIO PROCEDURAL (WEB AUDIO API — ZERO ARQUIVOS EXTERNOS)
           ==================================================================== */
        const SFX = (function () {
            let actx = null;
            let lastShotTime = 0;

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
                    if (wIdx === 0) tone('square', 520, 180, 0.055, 0.06);
                    else if (wIdx === 1) tone('square', 680, 260, 0.04, 0.05);
                    else if (wIdx === 2) tone('sawtooth', 260, 75, 0.09, 0.09);
                    else if (wIdx === 3) tone('sawtooth', 420, 120, 0.08, 0.08);
                    else if (wIdx === 4) tone('square', 600, 210, 0.04, 0.055);
                    else if (wIdx === 5) tone('sine', 960, 340, 0.11, 0.08);
                    else tone('sawtooth', 190, 65, 0.14, 0.1);
                },
                metal() { tone('triangle', 740, 510, 0.045, 0.06); },
                gateGood() {
                    tone('sine', 660, 880, 0.08, 0.11, 0);
                    tone('sine', 880, 1320, 0.12, 0.11, 0.06);
                },
                gateBad() {
                    tone('sawtooth', 210, 110, 0.18, 0.12, 0);
                },
                explode() {
                    tone('sawtooth', 140, 38, 0.24, 0.14);
                    tone('triangle', 95, 32, 0.28, 0.14, 0.03);
                },
                coin() {
                    tone('sine', 1046, 1318, 0.08, 0.08);
                },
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
           4. DADOS DE ARMAS, BIOMAS E UPGRADES PERMANENTES
           ==================================================================== */
        const WEAPONS = [
            { name: 'Pistola Tática',   dmg: 14, rate: 3.4, spd: 58, spread: 0.02, pellets: 1, pierce: false, splash: 0,   knock: 0.0,  color: 0xFEF08A, scale: [0.16, 0.16, 0.55] },
            { name: 'SMG Dupla',        dmg: 11, rate: 7.2, spd: 62, spread: 0.07, pellets: 1, pierce: false, splash: 0,   knock: 0.0,  color: 0x38BDF8, scale: [0.14, 0.14, 0.50] },
            { name: 'Escopeta Tática',  dmg: 13, rate: 2.2, spd: 54, spread: 0.22, pellets: 4, pierce: false, splash: 0,   knock: 1.4,  color: 0xFB923C, scale: [0.18, 0.18, 0.45] },
            { name: 'Fuzil Pesado',     dmg: 34, rate: 3.2, spd: 76, spread: 0.01, pellets: 1, pierce: false, splash: 0,   knock: 0.4,  color: 0xFACC15, scale: [0.18, 0.18, 0.85] },
            { name: 'Minigun Giratória',dmg: 16, rate: 10.5,spd: 68, spread: 0.11, pellets: 1, pierce: false, splash: 0,   knock: 0.1,  color: 0xFDE047, scale: [0.15, 0.15, 0.65] },
            { name: 'Canhão de Plasma', dmg: 44, rate: 3.0, spd: 66, spread: 0.01, pellets: 1, pierce: true,  splash: 0,   knock: 0.2,  color: 0x22D3EE, scale: [0.34, 0.22, 1.35] },
            { name: 'Lança-Mísseis',    dmg: 68, rate: 1.8, spd: 48, spread: 0.02, pellets: 1, pierce: false, splash: 3.6, knock: 1.8,  color: 0xF43F5E, scale: [0.36, 0.36, 1.15] }
        ];

        const BIOMES = [
            { name: 'Pôr do Sol Urbano',  sky: 0x3B1D3E, fog: 0x4A2545, light: 0xFFAE70, hemiSky: 0xFFD4A3, hemiGnd: 0x1E1B4B, accent: 0x38BDF8 },
            { name: 'Refinaria em Chamas',sky: 0x2A100D, fog: 0x3D1610, light: 0xFF7B3B, hemiSky: 0xFCA5A5, hemiGnd: 0x1C1917, accent: 0xF97316 },
            { name: 'Noite Cyberpunk',    sky: 0x090D24, fog: 0x0F173A, light: 0x7DD3FC, hemiSky: 0xC084FC, hemiGnd: 0x090D24, accent: 0xE879F9 },
            { name: 'Vazio Quântico',     sky: 0x051821, fog: 0x082834, light: 0x5EEAD4, hemiSky: 0x99F6E4, hemiGnd: 0x020617, accent: 0x2DD4BF }
        ];

        const UPGRADE_META = [
            { key: 'squad', title: 'Tropa Inicial', desc: '+2 soldados iniciais', baseCost: 40, mult: 1.65, max: 10 },
            { key: 'dmg',   title: 'Dano Base',     desc: '+15% dano por nível', baseCost: 50, mult: 1.6,  max: 12 },
            { key: 'rate',  title: 'Cadência',      desc: '+10% tiro por nível', baseCost: 55, mult: 1.65, max: 10 },
            { key: 'coin',  title: 'Moedas',        desc: '+20% valor de moedas',baseCost: 45, mult: 1.6,  max: 10 }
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
           5. CENA THREE.JS, ILUMINAÇÃO, DRS E PONTE INFINITA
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
        scene.fog = new THREE.FogExp2(fogColor.getHex(), 0.0115);

        const camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.5, 160);
        camera.position.set(0, 12.2, 13.5);
        camera.lookAt(0, 1.0, -10);

        const hemiLight = new THREE.HemisphereLight(BIOMES[0].hemiSky, BIOMES[0].hemiGnd, 0.85);
        scene.add(hemiLight);

        const dirLight = new THREE.DirectionalLight(BIOMES[0].light, 1.35);
        dirLight.position.set(14, 28, 16);
        dirLight.castShadow = true;
        dirLight.shadow.mapSize.width = 1024;
        dirLight.shadow.mapSize.height = 1024;
        dirLight.shadow.camera.near = 2;
        dirLight.shadow.camera.far = 90;
        dirLight.shadow.camera.left = -16;
        dirLight.shadow.camera.right = 16;
        dirLight.shadow.camera.top = 34;
        dirLight.shadow.camera.bottom = -16;
        scene.add(dirLight);
        scene.add(dirLight.target);

        // Pool de no máximo 2 PointLights reutilizáveis (explosão + portão próximo)
        const fxLight = new THREE.PointLight(0xFF9933, 0, 16);
        fxLight.position.set(0, 3, 0);
        scene.add(fxLight);
        let fxLightLife = 0;

        const gateLight = new THREE.PointLight(0x38BDF8, 0, 14);
        gateLight.position.set(0, 3, -20);
        scene.add(gateLight);

        // Textura procedural para asfalto tático da ponte
        function makeRoadTexture() {
            const c = document.createElement('canvas');
            c.width = 256; c.height = 256;
            const g = c.getContext('2d');
            g.fillStyle = '#1E293B';
            g.fillRect(0, 0, 256, 256);
            g.fillStyle = '#334155';
            for (let y = 0; y < 256; y += 32) g.fillRect(10, y, 236, 2);
            g.fillStyle = 'rgba(248, 250, 252, 0.35)';
            for (let y = 8; y < 256; y += 48) g.fillRect(125, y, 6, 26);
            g.fillStyle = '#38BDF8';
            g.fillRect(0, 0, 6, 256);
            g.fillRect(250, 0, 6, 256);
            const tex = new THREE.CanvasTexture(c);
            tex.wrapS = THREE.RepeatWrapping;
            tex.wrapT = THREE.RepeatWrapping;
            tex.repeat.set(1, 2);
            return tex;
        }

        const roadTex = makeRoadTexture();
        const bridgeSegMat = new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.72, metalness: 0.25 });
        const railMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.35, metalness: 0.75 });
        const accentMat = new THREE.MeshStandardMaterial({ color: 0x38BDF8, emissive: 0x38BDF8, emissiveIntensity: 1.3, roughness: 0.2, metalness: 0.5 });

        const BRIDGE_SEG_LEN = 20;
        const BRIDGE_SEG_COUNT = 8;
        const bridgeSegments = [];

        function buildBridgeSegment(zPos) {
            const grp = new THREE.Group();
            const deck = new THREE.Mesh(new THREE.BoxGeometry(BRIDGE_HALF_W * 2, 0.8, BRIDGE_SEG_LEN), bridgeSegMat);
            deck.position.y = -0.4;
            deck.receiveShadow = true;
            grp.add(deck);

            const railGeo = new THREE.BoxGeometry(0.45, 0.9, BRIDGE_SEG_LEN);
            const rL = new THREE.Mesh(railGeo, railMat);
            rL.position.set(-BRIDGE_HALF_W - 0.2, 0.35, 0);
            const rR = new THREE.Mesh(railGeo, railMat);
            rR.position.set(BRIDGE_HALF_W + 0.2, 0.35, 0);
            grp.add(rL, rR);

            const stripGeo = new THREE.BoxGeometry(0.16, 0.16, BRIDGE_SEG_LEN);
            const sL = new THREE.Mesh(stripGeo, accentMat);
            sL.position.set(-BRIDGE_HALF_W + 0.05, 0.65, 0);
            const sR = new THREE.Mesh(stripGeo, accentMat);
            sR.position.set(BRIDGE_HALF_W - 0.05, 0.65, 0);
            grp.add(sL, sR);

            // Pilares decorativos
            const pGeo = new THREE.BoxGeometry(0.7, 4.2, 0.7);
            const pL = new THREE.Mesh(pGeo, railMat);
            pL.position.set(-BRIDGE_HALF_W - 0.4, 1.4, 0);
            const pR = new THREE.Mesh(pGeo, railMat);
            pR.position.set(BRIDGE_HALF_W + 0.4, 1.4, 0);
            grp.add(pL, pR);

            grp.position.z = zPos;
            scene.add(grp);
            return grp;
        }

        for (let i = 0; i < BRIDGE_SEG_COUNT; i++) {
            bridgeSegments.push(buildBridgeSegment(10 - i * BRIDGE_SEG_LEN));
        }

        /* ====================================================================
           6. INSTANCED MESHES & OBJECT POOLING (TROPA, INIMIGOS, BALAS, FX)
           ==================================================================== */
        const dummy = new THREE.Object3D();
        const tmpColor = new THREE.Color();
        const projVec = new THREE.Vector3();

        // Soldados da Tropa (45 instâncias visuais)
        const soldierBodyMat = new THREE.MeshStandardMaterial({ color: 0x38BDF8, roughness: 0.35, metalness: 0.45 });
        const soldierHeadMat = new THREE.MeshStandardMaterial({ color: 0xE2E8F0, emissive: 0x0EA5E9, emissiveIntensity: 0.35, roughness: 0.3, metalness: 0.5 });
        const soldierBodyMesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.28, 0.34, 0.95, 8), soldierBodyMat, MAX_VISUAL_SOLDIERS);
        const soldierHeadMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.24, 8, 8), soldierHeadMat, MAX_VISUAL_SOLDIERS);
        soldierBodyMesh.castShadow = true;
        soldierBodyMesh.frustumCulled = false;
        soldierHeadMesh.frustumCulled = false;
        scene.add(soldierBodyMesh, soldierHeadMesh);

        // Arma ativa da tropa (geometria trocada quando evolui)
        const weaponGeos = [
            new THREE.BoxGeometry(0.14, 0.14, 0.48), // 0 Pistola
            new THREE.BoxGeometry(0.26, 0.16, 0.55), // 1 SMG Dupla
            new THREE.BoxGeometry(0.18, 0.20, 0.72), // 2 Escopeta
            new THREE.BoxGeometry(0.16, 0.18, 0.92), // 3 Fuzil Pesado
            new THREE.CylinderGeometry(0.14, 0.14, 0.95, 6), // 4 Minigun
            new THREE.BoxGeometry(0.24, 0.24, 0.95), // 5 Plasma
            new THREE.CylinderGeometry(0.18, 0.22, 1.05, 8)  // 6 Lança-Mísseis
        ];
        weaponGeos[4].rotateX(Math.PI / 2);
        weaponGeos[6].rotateX(Math.PI / 2);
        const weaponMat = new THREE.MeshStandardMaterial({ color: 0x94A3B8, roughness: 0.25, metalness: 0.85 });
        const soldierWeaponMesh = new THREE.InstancedMesh(weaponGeos[0], weaponMat, MAX_VISUAL_SOLDIERS);
        soldierWeaponMesh.frustumCulled = false;
        scene.add(soldierWeaponMesh);

        // Escudo de energia + Drone Orbital
        const shieldMesh = new THREE.Mesh(
            new THREE.SphereGeometry(2.3, 18, 14),
            new THREE.MeshStandardMaterial({ color: 0x38BDF8, emissive: 0x0EA5E9, emissiveIntensity: 0.7, transparent: true, opacity: 0.24, roughness: 0.1 })
        );
        shieldMesh.visible = false;
        scene.add(shieldMesh);

        const droneMesh = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.45, 0),
            new THREE.MeshStandardMaterial({ color: 0x22D3EE, emissive: 0x06B6D4, emissiveIntensity: 1.2, metalness: 0.7, roughness: 0.2 })
        );
        droneMesh.visible = false;
        scene.add(droneMesh);

        // 5 Tipos de Inimigos via InstancedMesh (material branco neutro + setColorAt individual)
        // 0: Enxame, 1: Tanque, 2: Escudeiro, 3: Volátil/Kamikaze, 4: Atirador
        const ENEMY_BASE_COLORS = [
            new THREE.Color(0xEF4444), // Enxame vermelho
            new THREE.Color(0x7C3AED), // Tanque roxo
            new THREE.Color(0x3B82F6), // Escudeiro azul
            new THREE.Color(0xF97316), // Volátil laranja
            new THREE.Color(0xEC4899)  // Atirador magenta
        ];
        const FLASH_WHITE = new THREE.Color(0xFFFFFF);

        const enemyGeos = [
            new THREE.BoxGeometry(0.62, 0.88, 0.62),
            new THREE.BoxGeometry(1.35, 1.65, 1.35),
            new THREE.BoxGeometry(1.15, 1.25, 0.85),
            new THREE.SphereGeometry(0.55, 10, 10),
            new THREE.ConeGeometry(0.48, 1.25, 6)
        ];

        const enemyMeshes = enemyGeos.map((geo, idx) => {
            const mat = new THREE.MeshStandardMaterial({
                color: 0xFFFFFF,
                roughness: idx === 1 || idx === 2 ? 0.35 : 0.6,
                metalness: idx === 1 || idx === 2 ? 0.65 : 0.2,
                emissive: idx === 3 ? 0xEA580C : 0x000000,
                emissiveIntensity: idx === 3 ? 0.45 : 0
            });
            const m = new THREE.InstancedMesh(geo, mat, MAX_ENEMIES);
            m.frustumCulled = false;
            m.count = 0;
            scene.add(m);
            return m;
        });

        // SoA de Inimigos
        const eAlive = new Uint8Array(MAX_ENEMIES);
        const eType  = new Uint8Array(MAX_ENEMIES);
        const eX     = new Float32Array(MAX_ENEMIES);
        const eZ     = new Float32Array(MAX_ENEMIES);
        const eHp    = new Float32Array(MAX_ENEMIES);
        const eMaxHp = new Float32Array(MAX_ENEMIES);
        const eSpd   = new Float32Array(MAX_ENEMIES);
        const eFlash = new Float32Array(MAX_ENEMIES);
        const eFireT = new Float32Array(MAX_ENEMIES);

        // Broad-phase 1D buckets (reutilizados)
        const bucketMap = new Map();

        // Projéteis do Jogador (SoA + InstancedMesh)
        const bulletMat = new THREE.MeshBasicMaterial({ color: 0xFFFFFF });
        const bulletMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), bulletMat, MAX_BULLETS);
        bulletMesh.frustumCulled = false;
        bulletMesh.count = 0;
        scene.add(bulletMesh);

        const bAlive  = new Uint8Array(MAX_BULLETS);
        const bX      = new Float32Array(MAX_BULLETS);
        const bZ      = new Float32Array(MAX_BULLETS);
        const bVx     = new Float32Array(MAX_BULLETS);
        const bVz     = new Float32Array(MAX_BULLETS);
        const bDmg    = new Float32Array(MAX_BULLETS);
        const bLife   = new Float32Array(MAX_BULLETS);
        const bWep    = new Uint8Array(MAX_BULLETS);
        const bCrit   = new Uint8Array(MAX_BULLETS);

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

        // Partículas de Explosão (SoA + InstancedMesh)
        const partMesh = new THREE.InstancedMesh(
            new THREE.BoxGeometry(0.26, 0.26, 0.26),
            new THREE.MeshBasicMaterial({ color: 0xFFFFFF }),
            MAX_PARTICLES
        );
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

        // Moedas Coletáveis (SoA + InstancedMesh)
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
           7. PORTÕES HOLOGRÁFICOS, BARRIS COM HP E MEGA-BOSS
           ==================================================================== */
        const gates = [];
        const barrels = [];
        let activeBoss = null;

        function makeSignTexture(bgHex, titleText, subText) {
            const c = document.createElement('canvas');
            c.width = 256; c.height = 128;
            const g = c.getContext('2d');
            g.fillStyle = bgHex;
            g.fillRect(0, 0, 256, 128);
            g.strokeStyle = '#FFFFFF';
            g.lineWidth = 8;
            g.strokeRect(4, 4, 248, 120);
            g.fillStyle = '#FFFFFF';
            g.font = 'bold 48px sans-serif';
            g.textAlign = 'center';
            g.textBaseline = 'middle';
            g.fillText(titleText, 128, subText ? 52 : 66);
            if (subText) {
                g.font = 'bold 24px sans-serif';
                g.fillStyle = '#E2E8F0';
                g.fillText(subText, 128, 98);
            }
            const tex = new THREE.CanvasTexture(c);
            tex.needsUpdate = true;
            return tex;
        }

        function updateGateLabel(gate) {
            let txt = '';
            let sub = gate.shootable ? 'ATIRE PARA SUBIR' : '';
            if (gate.kind === 'ADD') txt = (gate.val >= 0 ? '+' : '') + gate.val;
            else if (gate.kind === 'MUL') txt = 'x' + gate.val;
            else if (gate.kind === 'DIV') txt = '÷' + gate.val;
            else if (gate.kind === 'RATE') { txt = '+CADÊNCIA'; sub = '+18%'; }
            else if (gate.kind === 'CRIT') { txt = '+CRÍTICO'; sub = '+15%'; }
            else if (gate.kind === 'TRIPLE') { txt = 'TIRO TRIPLO'; sub = '12s'; }

            const isPositive = (gate.kind === 'ADD' && gate.val >= 0) || gate.kind === 'MUL' || gate.kind === 'RATE' || gate.kind === 'CRIT' || gate.kind === 'TRIPLE';
            const hex = isPositive ? 'rgba(14, 165, 233, 0.85)' : 'rgba(220, 38, 38, 0.88)';
            const colInt = isPositive ? 0x0EA5E9 : 0xEF4444;

            if (gate.tex) gate.tex.dispose();
            gate.tex = makeSignTexture(hex, txt, sub);
            gate.panelMat.map = gate.tex;
            gate.panelMat.needsUpdate = true;
            gate.frameMat.color.setHex(colInt);
            gate.frameMat.emissive.setHex(colInt);
        }

        function spawnGatePair(zPos) {
            const pairId = Math.random();
            const sides = [-2.55, 2.55];
            const makeSpec = (forceGood) => {
                const r = Math.random();
                if (!forceGood && r < 0.34) {
                    // Portão negativo atirável que sobe com tiros
                    return { kind: 'ADD', val: -(4 + Math.floor(Math.random() * 8)), shootable: true, hits: 0 };
                }
                if (r < 0.54) return { kind: 'ADD', val: 4 + Math.floor(Math.random() * 12), shootable: false, hits: 0 };
                if (r < 0.70) return { kind: 'MUL', val: 2, shootable: false, hits: 0 };
                if (r < 0.80) return { kind: 'RATE', val: 1, shootable: false, hits: 0 };
                if (r < 0.90) return { kind: 'CRIT', val: 1, shootable: false, hits: 0 };
                return { kind: 'TRIPLE', val: 1, shootable: false, hits: 0 };
            };

            const s0 = makeSpec(false);
            const s1 = makeSpec(s0.val < 0); // garante ao menos 1 opção boa ou recuperável
            const specs = Math.random() < 0.5 ? [s0, s1] : [s1, s0];

            sides.forEach((xPos, idx) => {
                const sp = specs[idx];
                const grp = new THREE.Group();
                const frameMat = new THREE.MeshStandardMaterial({ color: 0x0EA5E9, emissive: 0x0EA5E9, emissiveIntensity: 0.9, metalness: 0.6, roughness: 0.2 });
                const postGeo = new THREE.BoxGeometry(0.24, 3.2, 0.24);
                const pL = new THREE.Mesh(postGeo, frameMat); pL.position.set(-2.1, 1.6, 0);
                const pR = new THREE.Mesh(postGeo, frameMat); pR.position.set(2.1, 1.6, 0);
                const topBar = new THREE.Mesh(new THREE.BoxGeometry(4.44, 0.26, 0.26), frameMat); topBar.position.set(0, 3.2, 0);
                grp.add(pL, pR, topBar);

                const panelMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.9, side: THREE.DoubleSide });
                const panel = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 2.3), panelMat);
                panel.position.set(0, 1.85, 0);
                grp.add(panel);

                grp.position.set(xPos, 0, zPos);
                scene.add(grp);

                const gObj = {
                    pairId, used: false, x: xPos, z: zPos, w: 4.2,
                    kind: sp.kind, val: sp.val, shootable: sp.shootable, hits: 0,
                    mesh: grp, frameMat, panelMat, tex: null
                };
                updateGateLabel(gObj);
                gates.push(gObj);
            });
        }

        function spawnBarrel(xPos, zPos, hp, rewardType, rewardVal) {
            const grp = new THREE.Group();
            const isWeapon = rewardType === 'WEAPON';
            const baseCol = isWeapon ? 0xF59E0B : 0x06B6D4;
            const bMat = new THREE.MeshStandardMaterial({ color: baseCol, metalness: 0.6, roughness: 0.3, emissive: baseCol, emissiveIntensity: 0.25 });
            const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 1.55, 12), bMat);
            cyl.position.y = 0.78;
            cyl.castShadow = true;
            grp.add(cyl);

            const labelMat = new THREE.MeshBasicMaterial({ transparent: true });
            const labelPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.95), labelMat);
            labelPlane.position.set(0, 2.25, 0);
            grp.add(labelPlane);

            grp.position.set(xPos, 0, zPos);
            scene.add(grp);

            const bObj = {
                x: xPos, z: zPos, r: 1.0, hp, maxHp: hp,
                rewardType, rewardVal,
                label: isWeapon ? WEAPONS[rewardVal].name.split(' ')[0] : rewardVal,
                mesh: grp, mat: bMat, labelMat, tex: null, flash: 0
            };
            updateBarrelLabel(bObj);
            barrels.push(bObj);
        }

        function updateBarrelLabel(b) {
            if (b.tex) b.tex.dispose();
            b.tex = makeSignTexture('rgba(15, 23, 42, 0.88)', String(Math.ceil(b.hp)), b.label);
            b.labelMat.map = b.tex;
            b.labelMat.needsUpdate = true;
        }

        function spawnMegaBoss(zPos, distMeters) {
            const tier = Math.max(1, Math.floor(distMeters / 500));
            const maxHp = Math.round(950 * Math.pow(1.65, tier - 1));
            const grp = new THREE.Group();
            const bodyMat = new THREE.MeshStandardMaterial({ color: 0xDC2626, metalness: 0.7, roughness: 0.28, emissive: 0x7F1D1D, emissiveIntensity: 0.45 });
            const torso = new THREE.Mesh(new THREE.BoxGeometry(3.4, 3.6, 2.6), bodyMat);
            torso.position.y = 2.0;
            torso.castShadow = true;
            grp.add(torso);

            const coreMat = new THREE.MeshStandardMaterial({ color: 0xFACC15, emissive: 0xFACC15, emissiveIntensity: 1.5 });
            const core = new THREE.Mesh(new THREE.SphereGeometry(0.85, 12, 12), coreMat);
            core.position.set(0, 2.2, 1.35);
            grp.add(core);

            const armGeo = new THREE.BoxGeometry(0.95, 2.6, 1.1);
            const armL = new THREE.Mesh(armGeo, bodyMat); armL.position.set(-2.2, 1.9, 0.3);
            const armR = new THREE.Mesh(armGeo, bodyMat); armR.position.set(2.2, 1.9, 0.3);
            grp.add(armL, armR);

            // Zona vermelha telegrafada de golpe em área no chão
            const hazardMat = new THREE.MeshBasicMaterial({ color: 0xEF4444, transparent: true, opacity: 0.0, side: THREE.DoubleSide });
            const hazard = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 14), hazardMat);
            hazard.rotation.x = -Math.PI / 2;
            hazard.position.set(0, 0.08, 0);
            scene.add(hazard);

            grp.position.set(0, 0, zPos);
            scene.add(grp);

            activeBoss = {
                tier, name: `MEGA-TITÃ MK-${tier}`,
                x: 0, z: zPos, hp: maxHp, maxHp,
                mesh: grp, mat: bodyMat, hazard, hazardMat,
                hazardX: 0, hazardTimer: 0, attackCd: 2.2, flash: 0
            };

            elBossName.textContent = activeBoss.name;
            elBossWrap.classList.remove('hidden');
            updateBossHUD();
        }

        function updateBossHUD() {
            if (!activeBoss) { elBossWrap.classList.add('hidden'); return; }
            const pct = Math.max(0, Math.min(100, (activeBoss.hp / activeBoss.maxHp) * 100));
            elBossFill.style.width = `${pct.toFixed(1)}%`;
            elBossHpTxt.textContent = `${Math.ceil(activeBoss.hp)} HP`;
        }

        function cleanupBoss() {
            if (!activeBoss) return;
            scene.remove(activeBoss.mesh);
            scene.remove(activeBoss.hazard);
            activeBoss.mat.dispose();
            activeBoss.hazardMat.dispose();
            activeBoss = null;
            elBossWrap.classList.add('hidden');
        }

        /* ====================================================================
           8. ESTADO DA PARTIDA, CONTROLES E SPAWNERS
           ==================================================================== */
        let gameState = STATE_MENU;
        let squadX = 0;
        let targetSquadX = 0;
        let squadZ = 0;
        let distanceM = 0;
        let runCoins = 0;
        let squadCount = 1;
        let weaponIdx = 0;
        let fireTimer = 0;
        let droneFireTimer = 0;
        let nextWaveZ = -26;
        let nextBossDist = 500;
        let currentBiomeIdx = 0;
        let screenShake = 0;
        let rateBonusMult = 1.0;
        let critChance = 0.08;

        const buffs = { triple: 0, drone: 0, shield: 0, magnet: 0 };

        // Controles (Touch / Mouse drag + Teclado A/D / Setas)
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

        function spawnEnemy(type, x, z, distScale) {
            for (let i = 0; i < MAX_ENEMIES; i++) {
                if (eAlive[i]) continue;
                eAlive[i] = 1;
                eType[i] = type;
                eX[i] = x;
                eZ[i] = z;
                eFlash[i] = 0;
                eFireT[i] = 1.4 + Math.random() * 1.5;

                const baseHp = type === 0 ? 18 : (type === 1 ? 115 : (type === 2 ? 75 : (type === 3 ? 28 : 42)));
                const hp = Math.round(baseHp * distScale);
                eHp[i] = hp;
                eMaxHp[i] = hp;
                eSpd[i] = type === 0 ? 4.8 : (type === 1 ? 2.1 : (type === 2 ? 2.8 : (type === 3 ? 5.6 : 2.5)));
                return;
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
                pLife[i] = 0.35 + Math.random() * 0.25;
                pCol[i] = colorHex;
                n++;
            }
        }

        function spawnCoin(x, z) {
            for (let i = 0; i < MAX_COINS; i++) {
                if (cAlive[i]) continue;
                cAlive[i] = 1;
                cX[i] = x;
                cZ[i] = z;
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
                if (eZ[i] > squadZ - 48 && eZ[i] < squadZ + 4) {
                    spawnParticleBurst(eX[i], 1.0, eZ[i], 0x38BDF8, 6);
                    spawnCoin(eX[i], eZ[i]);
                    eAlive[i] = 0;
                }
            }
            if (activeBoss) {
                activeBoss.hp -= Math.round(activeBoss.maxHp * 0.22);
                activeBoss.flash = 0.16;
                updateBossHUD();
                if (activeBoss.hp <= 0) defeatBoss();
            }
        }

        function defeatBoss() {
            if (!activeBoss) return;
            SFX.explode();
            screenShake = 0.6;
            spawnParticleBurst(activeBoss.x, 2.2, activeBoss.z, 0xFACC15, 36);
            const bonus = 40 + activeBoss.tier * 25;
            runCoins += bonus;
            spawnFloatText(activeBoss.x, 3.6, activeBoss.z, `+${bonus} MOEDAS!`, 'crit');
            cleanupBoss();
            nextBossDist += 500;
            nextWaveZ = squadZ - 26;
        }

        function generateEncounter(zPos) {
            const distAtZ = Math.max(0, Math.round(-zPos));
            const distScale = 1 + (distAtZ / 260) * 0.85;

            const roll = Math.random();
            if (roll < 0.38) {
                spawnGatePair(zPos);
            } else if (roll < 0.62) {
                // Barril + pequena escolta de inimigos
                const side = Math.random() < 0.5 ? -2.4 : 2.4;
                const isWep = Math.random() < 0.52 && weaponIdx < WEAPONS.length - 1;
                const pUps = ['DRONE', 'ESCUDO', 'ÍMÃ', 'ORBITAL'];
                const rVal = isWep ? Math.min(WEAPONS.length - 1, weaponIdx + 1) : pUps[Math.floor(Math.random() * pUps.length)];
                const bHp = Math.round((55 + distAtZ * 0.25) * (isWep ? 1.25 : 0.9));
                spawnBarrel(side, zPos, bHp, isWep ? 'WEAPON' : 'POWERUP', rVal);

                const swarmCount = 5 + Math.min(10, Math.floor(distAtZ / 80));
                for (let k = 0; k < swarmCount; k++) {
                    spawnEnemy(0, -side + (Math.random() - 0.5) * 3.0, zPos - 2 - Math.random() * 5, distScale);
                }
            } else {
                // Horda mista na ponte
                const count = 8 + Math.min(18, Math.floor(distAtZ / 55));
                for (let k = 0; k < count; k++) {
                    const r = Math.random();
                    let t = 0;
                    if (distAtZ > 80 && r > 0.84) t = 1;      // Tanque
                    else if (distAtZ > 120 && r > 0.72) t = 2; // Escudeiro
                    else if (distAtZ > 160 && r > 0.60) t = 3; // Volátil
                    else if (distAtZ > 220 && r > 0.48) t = 4; // Atirador
                    spawnEnemy(t, (Math.random() - 0.5) * 8.2, zPos - Math.random() * 9, distScale);
                }
            }
        }

        function resetRun() {
            // Limpa entidades anteriores
            eAlive.fill(0);
            bAlive.fill(0);
            ebAlive.fill(0);
            pAlive.fill(0);
            cAlive.fill(0);

            gates.forEach(g => { scene.remove(g.mesh); if (g.tex) g.tex.dispose(); });
            gates.length = 0;
            barrels.forEach(b => { scene.remove(b.mesh); if (b.tex) b.tex.dispose(); });
            barrels.length = 0;
            cleanupBoss();

            squadX = 0;
            targetSquadX = 0;
            squadZ = 0;
            distanceM = 0;
            runCoins = 0;
            squadCount = 1 + save.upg.squad * 2;
            rateBonusMult = 1.0 + save.upg.rate * 0.10;
            critChance = 0.08;
            buffs.triple = 0; buffs.drone = 0; buffs.shield = 0; buffs.magnet = 0;
            nextWaveZ = -24;
            nextBossDist = 500;
            currentBiomeIdx = 0;
            screenShake = 0;
            setWeapon(0);

            for (let i = 0; i < BRIDGE_SEG_COUNT; i++) {
                bridgeSegments[i].position.z = 10 - i * BRIDGE_SEG_LEN;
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

        // Binds de UI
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
           10. RESOLUÇÃO DINÂMICA (DRS) + LOOP PRINCIPAL (60 FPS)
           ==================================================================== */
        let drsAccum = 0;
        let drsFrames = 0;
        let lastTs = performance.now();

        function updateDRS(rawMs) {
            drsAccum += rawMs;
            drsFrames++;
            if (drsFrames >= 45) {
                const avg = drsAccum / drsFrames;
                drsAccum = 0;
                drsFrames = 0;
                const maxPr = Math.min(window.devicePixelRatio || 1, 1.75);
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

            // 1. Movimento lateral (Teclado + Lerp) e avanço contínuo
            const keyDir = (keys['d'] || keys['arrowright'] ? 1 : 0) - (keys['a'] || keys['arrowleft'] ? 1 : 0);
            if (keyDir !== 0) {
                targetSquadX = Math.max(-PLAYER_LIMIT_X, Math.min(PLAYER_LIMIT_X, targetSquadX + keyDir * 11.5 * dt));
            }
            squadX += (targetSquadX - squadX) * Math.min(1, dt * 16);

            const forwardSpd = activeBoss ? 0 : (10.5 + Math.min(7.5, distanceM * 0.004));
            squadZ -= forwardSpd * dt;
            distanceM = Math.max(distanceM, Math.floor(-squadZ));

            // 2. Transição de Bioma a cada 500m
            const targetBiome = Math.floor(distanceM / 500) % BIOMES.length;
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

            // 4. Spawner de ondas e Mega-Boss a cada 500m
            if (!activeBoss) {
                if (distanceM >= nextBossDist) {
                    spawnMegaBoss(squadZ - 26, distanceM);
                } else {
                    while (nextWaveZ > squadZ - 68) {
                        generateEncounter(nextWaveZ);
                        nextWaveZ -= 18;
                    }
                }
            }

            // 5. Decaimento de buffs + FX light
            if (buffs.triple > 0) buffs.triple = Math.max(0, buffs.triple - dt);
            if (buffs.drone > 0)  buffs.drone = Math.max(0, buffs.drone - dt);
            if (buffs.shield > 0) buffs.shield = Math.max(0, buffs.shield - dt);
            if (buffs.magnet > 0) buffs.magnet = Math.max(0, buffs.magnet - dt);
            if (screenShake > 0) screenShake = Math.max(0, screenShake - dt);
            if (fxLightLife > 0) {
                fxLightLife -= dt;
                fxLight.intensity = Math.max(0, fxLightLife * 10);
            }

            // 6. Disparo automático da tropa (com multiplicador de excedente > 45 soldados)
            const wep = WEAPONS[weaponIdx];
            const visSoldiers = Math.min(MAX_VISUAL_SOLDIERS, squadCount);
            const overflowMult = squadCount > MAX_VISUAL_SOLDIERS ? (squadCount / MAX_VISUAL_SOLDIERS) : 1.0;
            const dmgMult = (1 + save.upg.dmg * 0.15) * overflowMult;

            fireTimer -= dt;
            if (fireTimer <= 0) {
                const effRate = wep.rate * rateBonusMult;
                fireTimer = 1 / effRate;
                const emitters = Math.min(6, Math.max(1, Math.ceil(visSoldiers / 6)));
                const perShotDmg = wep.dmg * dmgMult * (visSoldiers / emitters) * 0.42;
                const tripleExtra = buffs.triple > 0 ? [-0.14, 0, 0.14] : [0];

                for (let e = 0; e < emitters; e++) {
                    const ox = emitters === 1 ? 0 : ((e / (emitters - 1)) - 0.5) * Math.min(2.8, 0.5 + visSoldiers * 0.06);
                    for (let p = 0; p < wep.pellets; p++) {
                        for (let tr = 0; tr < tripleExtra.length; tr++) {
                            const ang = tripleExtra[tr] + (Math.random() - 0.5) * wep.spread;
                            const isCrit = Math.random() < critChance;
                            const finalDmg = isCrit ? perShotDmg * 1.85 : perShotDmg;
                            fireBullet(squadX + ox, squadZ - 0.8, Math.sin(ang) * wep.spd, -Math.cos(ang) * wep.spd, finalDmg, weaponIdx, isCrit);
                        }
                    }
                }
                SFX.shot(weaponIdx);
            }

            // Drone Orbital
            droneMesh.visible = buffs.drone > 0;
            if (buffs.drone > 0) {
                const tAng = performance.now() * 0.004;
                droneMesh.position.set(squadX + Math.cos(tAng) * 2.2, 2.3 + Math.sin(tAng * 2) * 0.25, squadZ + Math.sin(tAng) * 1.2);
                droneMesh.rotation.y += dt * 4;
                droneFireTimer -= dt;
                if (droneFireTimer <= 0) {
                    droneFireTimer = 0.22;
                    fireBullet(droneMesh.position.x, droneMesh.position.z - 0.6, 0, -68, 22 * dmgMult, 5, false);
                }
            }

            shieldMesh.visible = buffs.shield > 0;
            if (buffs.shield > 0) {
                shieldMesh.position.set(squadX, 1.0, squadZ);
                shieldMesh.rotation.y += dt * 1.5;
            }

            // 7. Atualiza Broad-Phase 1D para Inimigos
            bucketMap.clear();
            for (let i = 0; i < MAX_ENEMIES; i++) {
                if (!eAlive[i]) continue;
                if (eFlash[i] > 0) eFlash[i] = Math.max(0, eFlash[i] - dt);

                // Move em direção à tropa
                const dz = squadZ - eZ[i];
                const dx = squadX - eX[i];
                const dist = Math.hypot(dx, dz) || 1;
                if (eZ[i] > squadZ - 46) {
                    eZ[i] += (dz / dist) * eSpd[i] * dt;
                    eX[i] += (dx / dist) * eSpd[i] * 0.55 * dt;
                }

                // Atiradores disparam projéteis desviáveis
                if (eType[i] === 4 && eZ[i] > squadZ - 34 && eZ[i] < squadZ - 6) {
                    eFireT[i] -= dt;
                    if (eFireT[i] <= 0) {
                        eFireT[i] = 2.4;
                        fireEnemyBullet(eX[i], eZ[i] + 0.8, (dx / dist) * 6, 16);
                    }
                }

                // Colisão com a tropa
                const hitRad = Math.min(2.1, 0.75 + Math.sqrt(visSoldiers) * 0.22);
                if (Math.abs(eZ[i] - squadZ) < hitRad && Math.abs(eX[i] - squadX) < hitRad) {
                    const isVolatile = (eType[i] === 3);
                    const loss = buffs.shield > 0 ? 0 : (isVolatile ? Math.max(2, Math.round(squadCount * 0.14)) : (eType[i] === 1 ? 3 : 1));
                    if (isVolatile) {
                        SFX.explode();
                        screenShake = 0.25;
                        spawnParticleBurst(eX[i], 1.0, eZ[i], 0xF97316, 14);
                    }
                    eAlive[i] = 0;
                    if (loss > 0) {
                        squadCount = Math.max(0, squadCount - loss);
                        spawnFloatText(squadX, 2.2, squadZ, `-${loss}`, 'bad');
                        if (squadCount <= 0) { triggerGameOver(); return; }
                    }
                    continue;
                }

                // Descarta se ficou muito para trás
                if (eZ[i] > squadZ + 12) {
                    eAlive[i] = 0;
                    continue;
                }

                const bKey = Math.floor(eZ[i] / Z_BUCKET_SIZE);
                let arr = bucketMap.get(bKey);
                if (!arr) { arr = []; bucketMap.set(bKey, arr); }
                arr.push(i);
            }

            // 8. Projéteis do Jogador (Broad-phase contra Inimigos, Barris, Portões e Boss)
            for (let i = 0; i < MAX_BULLETS; i++) {
                if (!bAlive[i]) continue;
                bX[i] += bVx[i] * dt;
                bZ[i] += bVz[i] * dt;
                bLife[i] -= dt;
                if (bLife[i] <= 0 || Math.abs(bX[i]) > BRIDGE_HALF_W + 1) {
                    bAlive[i] = 0;
                    continue;
                }

                const wSpec = WEAPONS[bWep[i]];
                let consumed = false;

                // 8a. Tiro em portões negativos atiráveis
                for (let g = 0; g < gates.length; g++) {
                    const gt = gates[g];
                    if (gt.used || !gt.shootable) continue;
                    if (Math.abs(bZ[i] - gt.z) < 0.9 && Math.abs(bX[i] - gt.x) < gt.w * 0.5) {
                        gt.hits++;
                        if (gt.hits >= 2) {
                            gt.hits = 0;
                            gt.val += 1;
                            updateGateLabel(gt);
                            SFX.metal();
                        }
                        bAlive[i] = 0;
                        consumed = true;
                        break;
                    }
                }
                if (consumed) continue;

                // 8b. Tiro em barris
                for (let br = barrels.length - 1; br >= 0; br--) {
                    const bar = barrels[br];
                    if (Math.abs(bZ[i] - bar.z) < 1.1 && Math.abs(bX[i] - bar.x) < 1.1) {
                        bar.hp -= bDmg[i];
                        bar.flash = 0.08;
                        SFX.metal();
                        updateBarrelLabel(bar);
                        if (bar.hp <= 0) {
                            SFX.explode();
                            screenShake = 0.22;
                            fxLight.color.setHex(0xF59E0B);
                            fxLight.intensity = 3.5;
                            fxLight.position.set(bar.x, 2, bar.z);
                            fxLightLife = 0.25;
                            spawnParticleBurst(bar.x, 1.0, bar.z, 0xF59E0B, 16);

                            if (bar.rewardType === 'WEAPON') {
                                setWeapon(bar.rewardVal);
                                spawnFloatText(bar.x, 2.5, bar.z, WEAPONS[bar.rewardVal].name, 'good');
                            } else {
                                if (bar.rewardVal === 'DRONE') buffs.drone = 16;
                                else if (bar.rewardVal === 'ESCUDO') buffs.shield = 12;
                                else if (bar.rewardVal === 'ÍMÃ') buffs.magnet = 18;
                                else if (bar.rewardVal === 'ORBITAL') triggerOrbitalStrike();
                                spawnFloatText(bar.x, 2.5, bar.z, bar.rewardVal + '!', 'good');
                            }
                            scene.remove(bar.mesh);
                            if (bar.tex) bar.tex.dispose();
                            barrels.splice(br, 1);
                        }
                        if (!wSpec.pierce) { bAlive[i] = 0; consumed = true; }
                        break;
                    }
                }
                if (consumed) continue;

                // 8c. Tiro no Mega-Boss
                if (activeBoss && Math.abs(bZ[i] - activeBoss.z) < 2.2 && Math.abs(bX[i] - activeBoss.x) < 2.4) {
                    activeBoss.hp -= bDmg[i];
                    activeBoss.flash = 0.06;
                    if (bCrit[i]) spawnFloatText(bX[i], 2.5, activeBoss.z, `-${Math.round(bDmg[i])}`, 'crit');
                    updateBossHUD();
                    if (!wSpec.pierce) bAlive[i] = 0;
                    if (activeBoss.hp <= 0) defeatBoss();
                    continue;
                }

                // 8d. Tiro em Inimigos (Broad-phase bucket Z e vizinhos)
                const bk = Math.floor(bZ[i] / Z_BUCKET_SIZE);
                for (let off = -1; off <= 1 && !consumed; off++) {
                    const list = bucketMap.get(bk + off);
                    if (!list) continue;
                    for (let j = 0; j < list.length; j++) {
                        const ei = list[j];
                        if (!eAlive[ei]) continue;
                        const hitR = eType[ei] === 1 ? 1.15 : 0.78;
                        if (Math.abs(bZ[i] - eZ[ei]) < hitR && Math.abs(bX[i] - eX[ei]) < hitR) {
                            let dealt = bDmg[i];
                            // Escudeiro reduz dano comum em 50%, mas é vulnerável a plasma/míssil
                            if (eType[ei] === 2 && bWep[i] < 5) dealt *= 0.5;
                            eHp[ei] -= dealt;
                            eFlash[ei] = 0.07;
                            if (wSpec.knock > 0) eZ[ei] -= wSpec.knock;

                            if (wSpec.splash > 0) {
                                // Dano em área (Lança-Mísseis)
                                SFX.explode();
                                spawnParticleBurst(bX[i], 1.0, bZ[i], 0xF43F5E, 10);
                                for (let s = 0; s < MAX_ENEMIES; s++) {
                                    if (eAlive[s] && Math.hypot(eX[s] - bX[i], eZ[s] - bZ[i]) < wSpec.splash) {
                                        eHp[s] -= dealt * 0.65;
                                        eFlash[s] = 0.07;
                                        if (eHp[s] <= 0) { eAlive[s] = 0; spawnCoin(eX[s], eZ[s]); }
                                    }
                                }
                            }

                            if (eHp[ei] <= 0) {
                                eAlive[ei] = 0;
                                spawnParticleBurst(eX[ei], 0.9, eZ[ei], ENEMY_BASE_COLORS[eType[ei]].getHex(), 6);
                                if (Math.random() < 0.45) spawnCoin(eX[ei], eZ[ei]);
                            } else if (bCrit[i]) {
                                spawnFloatText(eX[ei], 1.8, eZ[ei], `${Math.round(dealt)}!`, 'crit');
                            }

                            if (!wSpec.pierce) {
                                bAlive[i] = 0;
                                consumed = true;
                                break;
                            }
                        }
                    }
                }
            }

            // 9. Projéteis Inimigos
            for (let i = 0; i < MAX_ENEMY_BULLETS; i++) {
                if (!ebAlive[i]) continue;
                ebX[i] += ebVx[i] * dt;
                ebZ[i] += ebVz[i] * dt;
                if (ebZ[i] > squadZ + 6 || Math.abs(ebX[i]) > BRIDGE_HALF_W + 1) {
                    ebAlive[i] = 0;
                    continue;
                }
                if (Math.abs(ebZ[i] - squadZ) < 1.1 && Math.abs(ebX[i] - squadX) < 1.3) {
                    ebAlive[i] = 0;
                    if (buffs.shield <= 0) {
                        squadCount = Math.max(0, squadCount - 1);
                        spawnFloatText(squadX, 2.0, squadZ, '-1', 'bad');
                        if (squadCount <= 0) { triggerGameOver(); return; }
                    }
                }
            }

            // 10. Passagem por Portões Holográficos
            let nearestGate = null;
            for (let g = gates.length - 1; g >= 0; g--) {
                const gt = gates[g];
                if (!gt.used && gt.z < squadZ && (!nearestGate || gt.z > nearestGate.z)) nearestGate = gt;

                if (!gt.used && Math.abs(gt.z - squadZ) < 1.0 && Math.abs(gt.x - squadX) < gt.w * 0.55) {
                    // Marca o par inteiro como usado
                    gates.forEach(o => { if (o.pairId === gt.pairId) o.used = true; });
                    let positive = true;
                    if (gt.kind === 'ADD') {
                        squadCount = Math.max(0, squadCount + gt.val);
                        positive = gt.val >= 0;
                        spawnFloatText(squadX, 2.6, squadZ, (gt.val >= 0 ? '+' : '') + gt.val, positive ? 'good' : 'bad');
                    } else if (gt.kind === 'MUL') {
                        squadCount = Math.min(999, squadCount * gt.val);
                        spawnFloatText(squadX, 2.6, squadZ, `x${gt.val}!`, 'good');
                    } else if (gt.kind === 'DIV') {
                        squadCount = Math.max(1, Math.floor(squadCount / gt.val));
                        positive = false;
                        spawnFloatText(squadX, 2.6, squadZ, `÷${gt.val}`, 'bad');
                    } else if (gt.kind === 'RATE') {
                        rateBonusMult += 0.18;
                        spawnFloatText(squadX, 2.6, squadZ, '+CADÊNCIA!', 'good');
                    } else if (gt.kind === 'CRIT') {
                        critChance = Math.min(0.65, critChance + 0.15);
                        spawnFloatText(squadX, 2.6, squadZ, '+CRÍTICO!', 'good');
                    } else if (gt.kind === 'TRIPLE') {
                        buffs.triple = 12;
                        spawnFloatText(squadX, 2.6, squadZ, 'TIRO TRIPLO!', 'good');
                    }
                    if (positive) SFX.gateGood(); else SFX.gateBad();
                    if (squadCount <= 0) { triggerGameOver(); return; }
                }

                if (gt.z > squadZ + 10 || gt.used) {
                    if (gt.used) gt.mesh.visible = false;
                    if (gt.z > squadZ + 10) {
                        scene.remove(gt.mesh);
                        if (gt.tex) gt.tex.dispose();
                        gates.splice(g, 1);
                    }
                }
            }

            if (nearestGate) {
                gateLight.position.set(nearestGate.x, 3.0, nearestGate.z);
                gateLight.color.copy(nearestGate.frameMat.color);
                gateLight.intensity = 2.0;
            } else {
                gateLight.intensity = 0;
            }

            // Limpa barris que ficaram atrás
            for (let br = barrels.length - 1; br >= 0; br--) {
                const bar = barrels[br];
                if (bar.flash > 0) {
                    bar.flash = Math.max(0, bar.flash - dt);
                    bar.mat.emissiveIntensity = bar.flash > 0 ? 1.8 : 0.25;
                }
                if (bar.z > squadZ + 8) {
                    scene.remove(bar.mesh);
                    if (bar.tex) bar.tex.dispose();
                    barrels.splice(br, 1);
                }
            }

            // 11. Mega-Boss (Ataques telegrafados com zona vermelha no chão)
            if (activeBoss) {
                if (activeBoss.flash > 0) {
                    activeBoss.flash = Math.max(0, activeBoss.flash - dt);
                    activeBoss.mat.emissiveIntensity = activeBoss.flash > 0 ? 2.2 : 0.45;
                }
                activeBoss.x = Math.sin(performance.now() * 0.0014) * 3.1;
                activeBoss.mesh.position.x = activeBoss.x;

                if (activeBoss.hazardTimer > 0) {
                    activeBoss.hazardTimer -= dt;
                    activeBoss.hazardMat.opacity = 0.25 + Math.abs(Math.sin(performance.now() * 0.015)) * 0.35;
                    if (activeBoss.hazardTimer <= 0) {
                        activeBoss.hazardMat.opacity = 0;
                        SFX.explode();
                        screenShake = 0.35;
                        spawnParticleBurst(activeBoss.hazardX, 1.0, squadZ, 0xEF4444, 18);
                        if (Math.abs(squadX - activeBoss.hazardX) < 2.2 && buffs.shield <= 0) {
                            const dmgSquad = Math.max(2, Math.round(squadCount * 0.28));
                            squadCount = Math.max(0, squadCount - dmgSquad);
                            spawnFloatText(squadX, 2.5, squadZ, `-${dmgSquad}`, 'bad');
                            if (squadCount <= 0) { triggerGameOver(); return; }
                        }
                    }
                } else {
                    activeBoss.attackCd -= dt;
                    if (activeBoss.attackCd <= 0) {
                        activeBoss.attackCd = Math.max(1.4, 2.8 - activeBoss.tier * 0.25);
                        activeBoss.hazardX = squadX;
                        activeBoss.hazard.position.set(activeBoss.hazardX, 0.08, squadZ - 5);
                        activeBoss.hazardTimer = 1.15;
                    }
                }
            }

            // 12. Moedas + Ímã
            const coinVal = Math.round(1 * (1 + save.upg.coin * 0.20));
            for (let i = 0; i < MAX_COINS; i++) {
                if (!cAlive[i]) continue;
                const d = Math.hypot(cX[i] - squadX, cZ[i] - squadZ);
                if (buffs.magnet > 0 && d < 12) {
                    cX[i] += ((squadX - cX[i]) / (d || 1)) * 22 * dt;
                    cZ[i] += ((squadZ - cZ[i]) / (d || 1)) * 22 * dt;
                }
                if (d < 2.1) {
                    cAlive[i] = 0;
                    runCoins += coinVal;
                    SFX.coin();
                } else if (cZ[i] > squadZ + 10) {
                    cAlive[i] = 0;
                }
            }

            // 13. Partículas
            for (let i = 0; i < MAX_PARTICLES; i++) {
                if (!pAlive[i]) continue;
                pX[i] += pVx[i] * dt;
                pY[i] += pVy[i] * dt;
                pZ[i] += pVz[i] * dt;
                pVy[i] -= 18 * dt;
                pLife[i] -= dt;
                if (pLife[i] <= 0 || pY[i] < 0) pAlive[i] = 0;
            }

            // 14. Câmera + Luz Direcional acompanhando a tropa
            const shakeX = screenShake > 0 ? (Math.random() - 0.5) * screenShake * 1.4 : 0;
            const shakeY = screenShake > 0 ? (Math.random() - 0.5) * screenShake * 1.0 : 0;
            camera.position.set(squadX * 0.35 + shakeX, 12.2 + shakeY, squadZ + 13.5);
            camera.lookAt(squadX * 0.2, 1.0, squadZ - 10);

            dirLight.position.set(squadX + 14, 28, squadZ + 16);
            dirLight.target.position.set(squadX, 0, squadZ - 12);
            dirLight.target.updateMatrixWorld();

            updateRunHUD();
        }

        function syncInstancedMeshes(dt) {
            const nowSec = performance.now() * 0.001;

            // Tropa em formação espiral/circular compacta (Filotaxia)
            const visCount = Math.min(MAX_VISUAL_SOLDIERS, Math.max(0, squadCount));
            soldierBodyMesh.count = visCount;
            soldierHeadMesh.count = visCount;
            soldierWeaponMesh.count = visCount;

            const bob = Math.abs(Math.sin(nowSec * 12)) * 0.12;
            for (let i = 0; i < visCount; i++) {
                const rad = i === 0 ? 0 : Math.sqrt(i) * 0.42;
                const ang = i * 2.39996; // ângulo áureo
                const sx = Math.max(-BRIDGE_HALF_W + 0.5, Math.min(BRIDGE_HALF_W - 0.5, squadX + Math.cos(ang) * rad));
                const sz = squadZ + Math.sin(ang) * rad * 0.85;
                const yOff = (i & 1) ? bob : (0.12 - bob);

                dummy.position.set(sx, 0.48 + yOff, sz);
                dummy.rotation.set(0, 0, 0);
                dummy.scale.set(1, 1, 1);
                dummy.updateMatrix();
                soldierBodyMesh.setMatrixAt(i, dummy.matrix);

                dummy.position.set(sx, 1.12 + yOff, sz);
                dummy.updateMatrix();
                soldierHeadMesh.setMatrixAt(i, dummy.matrix);

                dummy.position.set(sx + 0.28, 0.72 + yOff, sz - 0.38);
                dummy.updateMatrix();
                soldierWeaponMesh.setMatrixAt(i, dummy.matrix);
            }
            soldierBodyMesh.instanceMatrix.needsUpdate = true;
            soldierHeadMesh.instanceMatrix.needsUpdate = true;
            soldierWeaponMesh.instanceMatrix.needsUpdate = true;

            // Inimigos por tipo (com flash branco via setColorAt)
            const typeCounts = [0, 0, 0, 0, 0];
            for (let i = 0; i < MAX_ENEMIES; i++) {
                if (!eAlive[i]) continue;
                const t = eType[i];
                const idx = typeCounts[t]++;
                const yBase = t === 1 ? 0.85 : (t === 3 ? 0.6 : 0.55);
                dummy.position.set(eX[i], yBase + Math.abs(Math.sin(nowSec * 9 + i)) * 0.14, eZ[i]);
                dummy.rotation.set(0, 0, 0);
                dummy.scale.set(1, 1, 1);
                dummy.updateMatrix();
                enemyMeshes[t].setMatrixAt(idx, dummy.matrix);
                enemyMeshes[t].setColorAt(idx, eFlash[i] > 0 ? FLASH_WHITE : ENEMY_BASE_COLORS[t]);
            }
            for (let t = 0; t < 5; t++) {
                enemyMeshes[t].count = typeCounts[t];
                enemyMeshes[t].instanceMatrix.needsUpdate = true;
                if (enemyMeshes[t].instanceColor) enemyMeshes[t].instanceColor.needsUpdate = true;
            }

            // Projéteis do jogador
            let bCount = 0;
            for (let i = 0; i < MAX_BULLETS; i++) {
                if (!bAlive[i]) continue;
                const ws = WEAPONS[bWep[i]];
                dummy.position.set(bX[i], 0.85, bZ[i]);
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

            // Projéteis inimigos
            let ebCount = 0;
            for (let i = 0; i < MAX_ENEMY_BULLETS; i++) {
                if (!ebAlive[i]) continue;
                dummy.position.set(ebX[i], 0.9, ebZ[i]);
                dummy.rotation.set(0, 0, 0);
                dummy.scale.set(1, 1, 1);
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

            // Moedas giratórias
            let cCount = 0;
            for (let i = 0; i < MAX_COINS; i++) {
                if (!cAlive[i]) continue;
                dummy.position.set(cX[i], 0.65 + Math.sin(nowSec * 5 + i) * 0.14, cZ[i]);
                dummy.rotation.set(0, nowSec * 4 + i, 0);
                dummy.scale.set(1, 1, 1);
                dummy.updateMatrix();
                coinMesh.setMatrixAt(cCount++, dummy.matrix);
            }
            coinMesh.count = cCount;
            coinMesh.instanceMatrix.needsUpdate = true;

            // Atualiza números de dano flutuantes (Projeção 3D -> 2D)
            const hw = window.innerWidth * 0.5;
            const hh = window.innerHeight * 0.5;
            for (let i = 0; i < FLOAT_POOL_SIZE; i++) {
                const f = floatPool[i];
                if (!f.active) continue;
                f.life -= dt;
                f.y += f.vy * dt;
                if (f.life <= 0) {
                    f.active = false;
                    f.el.style.opacity = '0';
                    continue;
                }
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