/* ============================================================================
   ENGENHOCA — MÁQUINAS DE REAÇÃO EM CADEIA (game.js — v1.0.0)
   Canvas 2.5D + Matter.js Fixed Timestep • Menu Vivo • Multi-Perfil Sandbox
   Smart Snap 15° • Dica Fantasma • Procedural Infinito • Web Audio • Kodular
   ============================================================================ */
(function () {
    'use strict';

    /* ========================================================================
       1. COORDENADAS VIRTUAIS (1000 x 600), PERFIL MULTI-ALUNO E PERSISTÊNCIA
       ======================================================================== */
    const WORLD_W = 1000;
    const WORLD_H = 600;
    const FIXED_DT = 1000 / 60;
    const COLLECTOR_HOLD_SEC = 2.0;

    const urlParams = new URLSearchParams(window.location.search);
    const rawStudentId = (urlParams.get('student') || urlParams.get('profile') || '').trim();
    const safeStudentId = rawStudentId ? rawStudentId.replace(/[^a-zA-Z0-9_-]/g, '') : 'default';
    const STORAGE_KEY = `alfamts_engenhoca_v1_${safeStudentId}`;

    const rawSessionSec = parseInt(urlParams.get('time'), 10);
    let sessionTimeLeft = (!isNaN(rawSessionSec) && rawSessionSec > 0) ? rawSessionSec : null;
    let lockedTimeUp = false;

    const DEFAULT_SAVE = {
        muted: false,
        snapEnabled: true,
        highestLevel: 0,
        endlessCleared: 0,
        levels: {},          // { [levelId]: { stars: 1..3, bestTime: sec } }
        sandboxSlots: [null, null, null]
    };

    let save = JSON.parse(JSON.stringify(DEFAULT_SAVE));

    function loadSave() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return;
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object') {
                save.muted = !!parsed.muted;
                save.snapEnabled = parsed.snapEnabled !== false;
                save.highestLevel = Math.max(0, parseInt(parsed.highestLevel, 10) || 0);
                save.endlessCleared = Math.max(0, parseInt(parsed.endlessCleared, 10) || 0);
                save.levels = (parsed.levels && typeof parsed.levels === 'object') ? parsed.levels : {};
                if (Array.isArray(parsed.sandboxSlots) && parsed.sandboxSlots.length === 3) {
                    save.sandboxSlots = parsed.sandboxSlots;
                }
            }
        } catch (e) {}
    }

    function persistSave() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
        } catch (e) {}
    }

    /* ========================================================================
       2. INTEGRAÇÃO KODULAR / ANDROID / ALFAMTS ARCADE & PWA
       ======================================================================== */
    function exitToHost() {
        persistSave();
        if (window.AppInventor && typeof window.AppInventor.setWebViewString === 'function') {
            window.AppInventor.setWebViewString('VOLTAR_MENU');
        }
        if (window.parent && window.parent !== window) {
            try { window.parent.postMessage({ type: 'ARCADE_EXIT' }, '*'); } catch (e) {}
        }
    }

    window.receberTextoDoKodular = function (texto) {
        const cmd = String(texto || '').trim().toUpperCase();
        if (cmd === 'PAUSAR' && isRunning) stopSimulation();
    };

    window.handleAndroidBack = function () {
        const openModals = ['modal-clear', 'modal-sandbox', 'modal-levels', 'modal-victory'];
        for (let i = 0; i < openModals.length; i++) {
            const el = document.getElementById(openModals[i]);
            if (el && el.classList.contains('active')) {
                el.classList.remove('active');
                return;
            }
        }
        if (appMode !== 'MENU') {
            openMainMenu();
            return;
        }
        exitToHost();
    };

    window.addEventListener('message', (e) => {
        if (e.data && e.data.type === 'ARCADE_TIME_UP') {
            triggerTimeUp();
        }
    });

    if ('serviceWorker' in navigator && window.parent === window) {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    /* ========================================================================
       3. FALLBACK SEGURO PARA CATÁLOGO (CASO database.js AINDA NÃO ESTEJA PRESENTE)
       ======================================================================== */
    const FALLBACK_PARTS = {
        ramp:        { id: 'ramp',        name: 'Rampa',     w: 150, h: 18, color: '#C68B59', flippable: false },
        seesaw:      { id: 'seesaw',      name: 'Gangorra',  w: 160, h: 16, color: '#D97706', flippable: false },
        spring:      { id: 'spring',      name: 'Mola',      w: 76,  h: 24, color: '#22A768', flippable: false },
        conveyor:    { id: 'conveyor',    name: 'Esteira',   w: 165, h: 24, color: '#475569', flippable: true  },
        domino:      { id: 'domino',      name: 'Dominós',   w: 110, h: 48, color: '#E2E8F0', flippable: false },
        pendulum:    { id: 'pendulum',    name: 'Pêndulo',   w: 44,  h: 110,color: '#B45309', flippable: false },
        fan:         { id: 'fan',         name: 'Soprador',  w: 72,  h: 36, color: '#2B8AE2', flippable: true  },
        button_gate: { id: 'button_gate', name: 'Botão',     w: 64,  h: 16, color: '#DC3E3E', flippable: false },
        tube:        { id: 'tube',        name: 'Tubo',      w: 110, h: 44, color: '#7C3AED', flippable: true  }
    };

    const DB = window.EngenhocaDB || {
        PARTS: FALLBACK_PARTS,
        MODULES: [{ id: 1, title: 'Gravidade e Rampas' }],
        LEVELS: [
            {
                id: 1, module: 1, title: 'Primeira Rampa',
                emitter: { x: 180, y: 110, radius: 16, color: '#2B8AE2' },
                collector: { x: 760, y: 470, w: 92, h: 58 },
                staticEnv: [{ x: 240, y: 210, w: 210, h: 18, angle: 0.28, kind: 'ramp' }],
                inventory: { ramp: 2, spring: 1 },
                parPieces: 1,
                hint: { type: 'ramp', x: 520, y: 360, angle: 0.32 }
            }
        ]
    };

    const PARTS = Object.assign({}, FALLBACK_PARTS, DB.PARTS || {});

    /* ========================================================================
       4. ÁUDIO PROCEDURAL (WEB AUDIO API — PROPORCIONAL À VELOCIDADE)
       ======================================================================== */
    const SFX = (function () {
        let actx = null;
        let lastImpactTs = 0;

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
            if (f2 !== f1) osc.frequency.exponentialRampToValueAtTime(Math.max(30, f2), t0 + dur);
            g.gain.setValueAtTime(Math.min(0.22, vol), t0);
            g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
            osc.connect(g);
            g.connect(c.destination);
            osc.start(t0);
            osc.stop(t0 + dur + 0.015);
        }

        const CHIME_SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

        return {
            unlock,
            wood(speed) {
                const now = performance.now();
                if (now - lastImpactTs < 32) return;
                lastImpactTs = now;
                const v = Math.min(1, speed / 14);
                tone('triangle', 190 + v * 90, 95, 0.065, 0.04 + v * 0.09);
            },
            chime(idx) {
                const f = CHIME_SCALE[Math.abs(idx) % CHIME_SCALE.length];
                tone('sine', f, f, 0.34, 0.11);
                tone('triangle', f * 2, f * 2, 0.16, 0.04);
            },
            spring() {
                tone('sine', 240, 640, 0.16, 0.14);
            },
            button() {
                tone('square', 460, 720, 0.08, 0.09);
            },
            tube() {
                tone('sine', 380, 760, 0.12, 0.1);
            },
            click() {
                tone('sine', 560, 680, 0.04, 0.06);
            },
            victory() {
                [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
                    tone('triangle', f, f, 0.18, 0.12, i * 0.09);
                });
            }
        };
    })();

    /* ========================================================================
       5. DOM & HELPERS DE INTERFACE
       ======================================================================== */
    const canvas = document.getElementById('workshop-canvas');
    const ctx = canvas.getContext('2d');

    const elMenuOverlay = document.getElementById('menu-overlay');
    const elGameHud = document.getElementById('game-hud');
    const elPartsDock = document.getElementById('parts-dock');
    const elPartsList = document.getElementById('parts-list');
    const elPieceToolbar = document.getElementById('piece-toolbar');
    const elPieceTbName = document.getElementById('piece-toolbar-name');
    const elBtnPieceFlip = document.getElementById('btn-piece-flip');
    const elToast = document.getElementById('toast-bar');

    const elModeTag = document.getElementById('hud-mode-tag');
    const elStageTitle = document.getElementById('hud-stage-title');
    const elTimerWrap = document.getElementById('hud-session-timer');
    const elTimerText = document.getElementById('hud-timer-text');
    const elBtnRun = document.getElementById('btn-run-toggle');
    const elSvgPlay = document.getElementById('svg-run-play');
    const elSvgStop = document.getElementById('svg-run-stop');
    const elLblRun = document.getElementById('lbl-run-toggle');
    const elBtnSnap = document.getElementById('btn-snap-toggle');
    const elBtnHint = document.getElementById('btn-hint');
    const elBtnSandboxProj = document.getElementById('btn-sandbox-projects');

    const elModalLevels = document.getElementById('modal-levels');
    const elModalSandbox = document.getElementById('modal-sandbox');
    const elModalClear = document.getElementById('modal-clear');
    const elModalVictory = document.getElementById('modal-victory');
    const elModalTimeUp = document.getElementById('modal-timeup');

    if (rawStudentId) {
        const badge = document.getElementById('menu-profile-badge');
        document.getElementById('menu-profile-label').textContent = rawStudentId.slice(0, 14);
        badge.classList.remove('hidden');
    }

    let toastTimer = null;
    function showToast(msg) {
        elToast.textContent = msg;
        elToast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => elToast.classList.remove('show'), 2200);
    }

    function syncSoundUI() {
        document.querySelectorAll('.svg-sound-on').forEach(el => el.classList.toggle('hidden', save.muted));
        document.querySelectorAll('.svg-sound-off').forEach(el => el.classList.toggle('hidden', !save.muted));
        document.getElementById('btn-menu-sound').classList.toggle('muted', save.muted);
        document.getElementById('btn-hud-sound').classList.toggle('muted', save.muted);
    }

    /* ========================================================================
       6. VIEWPORT ESCALÁVEL (1000x600 CENTRALIZADO EM QUALQUER TELA)
       ======================================================================== */
    let viewScale = 1;
    let viewOffX = 0;
    let viewOffY = 0;
    let dpr = 1;

    function resize() {
        dpr = Math.min(2, window.devicePixelRatio || 1);
        canvas.width = Math.round(window.innerWidth * dpr);
        canvas.height = Math.round(window.innerHeight * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const padTop = appMode === 'MENU' ? 10 : 62;
        const padBot = appMode === 'MENU' ? 10 : 96;
        const availW = Math.max(320, window.innerWidth - 20);
        const availH = Math.max(220, window.innerHeight - padTop - padBot);

        viewScale = Math.min(availW / WORLD_W, availH / WORLD_H);
        viewOffX = (window.innerWidth - WORLD_W * viewScale) * 0.5;
        viewOffY = padTop + (availH - WORLD_H * viewScale) * 0.5;
    }

    window.addEventListener('resize', resize);

    function screenToWorld(sx, sy) {
        return {
            x: (sx - viewOffX) / viewScale,
            y: (sy - viewOffY) / viewScale
        };
    }

    /* ========================================================================
       7. MOTOR MATTER.JS (FIXED TIMESTEP 60Hz) & ESTADO DA BANCADA
       ======================================================================== */
    const M = window.Matter;
    let engine = null;
    let world = null;

    let appMode = 'MENU'; // 'MENU' | 'LEVEL' | 'ENDLESS' | 'SANDBOX'
    let isRunning = false;
    let currentLevel = null;
    let currentLevelIdx = 0;
    let placedPieces = [];     // { uid, type, x, y, angle, dir, locked }
    let selectedUid = null;
    let attemptsCount = 0;
    let showHintGhost = false;
    let runElapsedSec = 0;
    let collectorHoldSec = 0;
    let simBodies = [];        // objetos dinâmicos ativos na simulação
    let activeBalls = [];
    let activeButtons = [];
    let activeGates = [];
    let activeTubes = [];
    let activeSprings = [];
    let activeConveyors = [];
    let activeFans = [];
    let activeChimes = [];
    let confetti = [];
    let menuDominoes = [];
    let menuPinwheels = [];
    let menuSpawnTimer = 0;
    let menuDominoResetTimer = 0;
    let uidSeq = 1;

    function resetPhysicsWorld() {
        if (engine && M) {
            M.World.clear(engine.world, false);
            M.Engine.clear(engine);
        }
        if (!M) return;
        engine = M.Engine.create({
            gravity: { x: 0, y: 1.15 },
            positionIterations: 8,
            velocityIterations: 6
        });
        world = engine.world;
        simBodies = [];
        activeBalls = [];
        activeButtons = [];
        activeGates = [];
        activeTubes = [];
        activeSprings = [];
        activeConveyors = [];
        activeFans = [];
        activeChimes = [];

        M.Events.on(engine, 'collisionStart', onMatterCollision);
    }

    function onMatterCollision(event) {
        const pairs = event.pairs;
        for (let i = 0; i < pairs.length; i++) {
            const a = pairs[i].bodyA;
            const b = pairs[i].bodyB;
            const relV = Math.hypot(a.velocity.x - b.velocity.x, a.velocity.y - b.velocity.y);

            // Chimes musicais (Menu Vivo ou obstáculos musicais)
            if (a.label === 'chime' || b.label === 'chime') {
                const ch = a.label === 'chime' ? a : b;
                ch.ringFlash = 1.0;
                SFX.chime(ch.chimeIdx || 0);
                continue;
            }

            // Mola / Trampolim
            if (a.label === 'spring' || b.label === 'spring') {
                const sp = a.label === 'spring' ? a : b;
                const ball = a.label === 'spring' ? b : a;
                if (!ball.isStatic) {
                    const nx = Math.sin(sp.angle);
                    const ny = -Math.cos(sp.angle);
                    M.Body.setVelocity(ball, { x: nx * 13.5, y: ny * 13.5 });
                    sp.bounceAnim = 1.0;
                    SFX.spring();
                }
                continue;
            }

            // Botão de Pressão -> abre portões
            if (a.label === 'button' || b.label === 'button') {
                const btn = a.label === 'button' ? a : b;
                if (!btn.pressed) {
                    btn.pressed = true;
                    SFX.button();
                    activeGates.forEach(g => {
                        if (!g.opened) {
                            g.opened = true;
                            M.World.remove(world, g.body);
                        }
                    });
                }
                continue;
            }

            // Cano de Teleporte / Entrada
            if (a.label === 'tube_in' || b.label === 'tube_in') {
                const tin = a.label === 'tube_in' ? a : b;
                const ball = a.label === 'tube_in' ? b : a;
                if (!ball.isStatic && (!ball.tubeCd || ball.tubeCd <= 0)) {
                    const pair = activeTubes.find(t => t.inBody === tin);
                    if (pair) {
                        M.Body.setPosition(ball, { x: pair.outX, y: pair.outY });
                        M.Body.setVelocity(ball, { x: pair.outVx, y: pair.outVy });
                        ball.tubeCd = 0.45;
                        SFX.tube();
                    }
                }
                continue;
            }

            if (relV > 2.2) {
                SFX.wood(relV);
            }
        }
    }

    /* ========================================================================
       8. CONSTRUÇÃO DE GERINGONÇAS NO MOTOR DE FÍSICA
       ======================================================================== */
    function addContraptionToPhysics(p) {
        if (!M || !world) return;
        const spec = PARTS[p.type] || FALLBACK_PARTS.ramp;
        const dir = p.dir || 1;

        if (p.type === 'ramp') {
            const body = M.Bodies.rectangle(p.x, p.y, spec.w, spec.h, {
                isStatic: true, angle: p.angle, friction: 0.02, restitution: 0.15, label: 'ramp'
            });
            M.World.add(world, body);
            simBodies.push({ type: 'ramp', body, w: spec.w, h: spec.h });
        } else if (p.type === 'seesaw') {
            const plank = M.Bodies.rectangle(p.x, p.y, spec.w, spec.h, {
                angle: p.angle, density: 0.002, friction: 0.04, restitution: 0.1, label: 'seesaw'
            });
            const pivot = M.Constraint.create({
                pointA: { x: p.x, y: p.y }, bodyB: plank, length: 0, stiffness: 1
            });
            M.World.add(world, [plank, pivot]);
            simBodies.push({ type: 'seesaw', body: plank, w: spec.w, h: spec.h, px: p.x, py: p.y });
        } else if (p.type === 'spring') {
            const body = M.Bodies.rectangle(p.x, p.y, spec.w, spec.h, {
                isStatic: true, angle: p.angle, restitution: 1.2, label: 'spring'
            });
            body.bounceAnim = 0;
            M.World.add(world, body);
            activeSprings.push(body);
            simBodies.push({ type: 'spring', body, w: spec.w, h: spec.h });
        } else if (p.type === 'conveyor') {
            const body = M.Bodies.rectangle(p.x, p.y, spec.w, spec.h, {
                isStatic: true, angle: p.angle, friction: 0.6, label: 'conveyor'
            });
            M.World.add(world, body);
            activeConveyors.push({ body, dir, angle: p.angle, w: spec.w, h: spec.h });
            simBodies.push({ type: 'conveyor', body, w: spec.w, h: spec.h, dir });
        } else if (p.type === 'domino') {
            const base = M.Bodies.rectangle(p.x, p.y + 24, spec.w + 18, 12, {
                isStatic: true, angle: p.angle, friction: 0.6, label: 'ramp'
            });
            M.World.add(world, base);
            simBodies.push({ type: 'ramp', body: base, w: spec.w + 18, h: 12 });
            const cos = Math.cos(p.angle), sin = Math.sin(p.angle);
            for (let k = -2; k <= 2; k++) {
                const lx = k * 21;
                const ly = -4;
                const wx = p.x + lx * cos - ly * sin;
                const wy = p.y + lx * sin + ly * cos;
                const dom = M.Bodies.rectangle(wx, wy, 10, 42, {
                    angle: p.angle, density: 0.0014, friction: 0.35, restitution: 0.15, label: 'domino'
                });
                M.World.add(world, dom);
                simBodies.push({ type: 'domino_piece', body: dom, w: 10, h: 42 });
            }
        } else if (p.type === 'pendulum') {
            const bob = M.Bodies.circle(p.x + 28, p.y + 72, 18, {
                density: 0.005, restitution: 0.85, frictionAir: 0.002, label: 'pendulum'
            });
            const rod = M.Constraint.create({
                pointA: { x: p.x, y: p.y - 30 }, bodyB: bob, length: 102, stiffness: 1
            });
            M.World.add(world, [bob, rod]);
            simBodies.push({ type: 'pendulum', body: bob, ax: p.x, ay: p.y - 30, r: 18 });
        } else if (p.type === 'fan') {
            const body = M.Bodies.rectangle(p.x, p.y, spec.w, spec.h, {
                isStatic: true, angle: p.angle, label: 'fan'
            });
            M.World.add(world, body);
            activeFans.push({ x: p.x, y: p.y, angle: p.angle, dir, range: 210, width: spec.w });
            simBodies.push({ type: 'fan', body, w: spec.w, h: spec.h, dir });
        } else if (p.type === 'button_gate') {
            const btn = M.Bodies.rectangle(p.x, p.y, spec.w, spec.h, {
                isStatic: true, isSensor: true, angle: p.angle, label: 'button'
            });
            btn.pressed = false;
            M.World.add(world, btn);
            activeButtons.push(btn);
            simBodies.push({ type: 'button', body: btn, w: spec.w, h: spec.h });
        } else if (p.type === 'tube') {
            const cos = Math.cos(p.angle), sin = Math.sin(p.angle);
            const inX = p.x - 42 * cos * dir;
            const inY = p.y - 42 * sin * dir;
            const outX = p.x + 48 * cos * dir;
            const outY = p.y + 48 * sin * dir;
            const inBody = M.Bodies.circle(inX, inY, 20, { isStatic: true, isSensor: true, label: 'tube_in' });
            M.World.add(world, inBody);
            activeTubes.push({
                inBody, inX, inY, outX, outY,
                outVx: cos * 11 * dir, outVy: sin * 11 * dir - 2.2
            });
            simBodies.push({ type: 'tube', x: p.x, y: p.y, angle: p.angle, dir, w: spec.w, h: spec.h });
        }
    }

    function buildCollectorPhysics(col) {
        if (!col || !M) return;
        const wallT = 10;
        const left = M.Bodies.rectangle(col.x - col.w * 0.5, col.y, wallT, col.h, { isStatic: true, label: 'collector' });
        const right = M.Bodies.rectangle(col.x + col.w * 0.5, col.y, wallT, col.h, { isStatic: true, label: 'collector' });
        const bottom = M.Bodies.rectangle(col.x, col.y + col.h * 0.5, col.w + wallT, wallT, { isStatic: true, friction: 0.7, label: 'collector' });
        M.World.add(world, [left, right, bottom]);
    }

    /* ========================================================================
       9. MENU VIVO: GERINGONÇA AUTÔNOMA PERPÉTUA + TOQUE INTERATIVO
       ======================================================================== */
    function initLiveMenuMachine() {
        resetPhysicsWorld();
        menuDominoes = [];
        menuPinwheels = [];
        menuSpawnTimer = 0.2;
        menuDominoResetTimer = 0;

        if (!M || !world) return;

        // Rampas alternadas + sinos + trampolim + esteira + catavento + dominós
        const staticRamps = [
            { x: 190, y: 155, w: 260, h: 16, angle: 0.24 },
            { x: 470, y: 245, w: 250, h: 16, angle: -0.22 },
            { x: 240, y: 370, w: 250, h: 16, angle: 0.20 },
            { x: 760, y: 345, w: 240, h: 16, angle: -0.25 },
            { x: 520, y: 505, w: 340, h: 16, angle: 0.08 }
        ];
        staticRamps.forEach(r => {
            const b = M.Bodies.rectangle(r.x, r.y, r.w, r.h, { isStatic: true, angle: r.angle, friction: 0.02, restitution: 0.2, label: 'ramp' });
            M.World.add(world, b);
            simBodies.push({ type: 'ramp', body: b, w: r.w, h: r.h });
        });

        // Trampolim inferior esquerdo
        addContraptionToPhysics({ type: 'spring', x: 375, y: 468, angle: 0.26, dir: 1 });
        // Esteira inferior direita
        addContraptionToPhysics({ type: 'conveyor', x: 800, y: 520, angle: -0.14, dir: -1 });

        // Catavento giratório central
        const wheel = M.Bodies.rectangle(640, 210, 120, 14, { density: 0.002, frictionAir: 0.01 });
        const pin = M.Constraint.create({ pointA: { x: 640, y: 210 }, bodyB: wheel, length: 0, stiffness: 1 });
        M.World.add(world, [wheel, pin]);
        menuPinwheels.push(wheel);
        simBodies.push({ type: 'seesaw', body: wheel, w: 120, h: 14, px: 640, py: 210 });

        // Sinos musicais afinados
        const chimesPos = [
            { x: 325, y: 175 }, { x: 560, y: 140 }, { x: 865, y: 210 },
            { x: 145, y: 295 }, { x: 685, y: 435 }
        ];
        chimesPos.forEach((c, idx) => {
            const ch = M.Bodies.circle(c.x, c.y, 16, { isStatic: true, restitution: 0.9, label: 'chime' });
            ch.chimeIdx = idx;
            ch.ringFlash = 0;
            M.World.add(world, ch);
            activeChimes.push(ch);
        });

        // Fileira de dominós que se reerguem mecanicamente
        spawnMenuDominoes();
        spawnMenuBall(110, 50);
    }

    function spawnMenuDominoes() {
        menuDominoes.forEach(d => M.World.remove(world, d));
        menuDominoes = [];
        for (let i = 0; i < 6; i++) {
            const d = M.Bodies.rectangle(415 + i * 24, 468, 10, 40, { density: 0.0014, friction: 0.4, restitution: 0.15 });
            M.World.add(world, d);
            menuDominoes.push(d);
        }
    }

    function spawnMenuBall(x, y) {
        if (!M || !world) return;
        const colors = ['#2B8AE2', '#E68A1E', '#22A768', '#DC3E3E', '#7C3AED'];
        const ball = M.Bodies.circle(x, y, 14, {
            restitution: 0.55, friction: 0.015, density: 0.003, label: 'ball'
        });
        ball.fillColor = colors[Math.floor(Math.random() * colors.length)];
        M.World.add(world, ball);
        activeBalls.push(ball);
        if (activeBalls.length > 14) {
            const old = activeBalls.shift();
            M.World.remove(world, old);
        }
    }

    /* ========================================================================
       10. CARREGAMENTO DE FASES, GERADOR PROCEDURAL INFINITO E SANDBOX
       ======================================================================== */
    function generateEndlessStage(seedNum) {
        // Geração de trás para frente: Coletor -> Rampa/Mola -> Emissor (solução garantida)
        const colX = 720 + ((seedNum * 73) % 150);
        const colY = 445 + ((seedNum * 41) % 75);
        const emX  = 140 + ((seedNum * 53) % 130);
        const emY  = 85 + ((seedNum * 29) % 55);
        const midX = Math.round((emX + colX) * 0.5);
        const midY = Math.round((emY + colY) * 0.5 + 35);
        const useSpring = (seedNum % 2 === 0);

        return {
            id: `endless_${seedNum}`,
            module: 0,
            title: `Desafio #${seedNum}`,
            emitter: { x: emX, y: emY, radius: 16, color: '#2B8AE2' },
            collector: { x: colX, y: colY, w: 94, h: 58 },
            staticEnv: [
                { x: emX + 75, y: emY + 95, w: 170, h: 18, angle: 0.30, kind: 'ramp' },
                { x: midX, y: midY + 95, w: 90, h: 16, angle: 0, kind: 'block' }
            ],
            inventory: useSpring
                ? { ramp: 2, spring: 1, conveyor: 1 }
                : { ramp: 2, seesaw: 1, fan: 1 },
            parPieces: 2,
            hint: {
                type: useSpring ? 'spring' : 'ramp',
                x: midX - 20,
                y: midY + 25,
                angle: useSpring ? 0.32 : 0.28
            }
        };
    }

    function createSandboxStage(savedData) {
        return {
            id: 'sandbox',
            module: 0,
            title: 'Oficina Livre',
            emitter: (savedData && savedData.emitter) ? savedData.emitter : { x: 160, y: 100, radius: 16, color: '#2B8AE2' },
            collector: (savedData && savedData.collector) ? savedData.collector : { x: 820, y: 470, w: 96, h: 58 },
            staticEnv: [],
            inventory: {
                ramp: 99, seesaw: 99, spring: 99, conveyor: 99,
                domino: 99, pendulum: 99, fan: 99, button_gate: 99, tube: 99
            },
            parPieces: 99,
            hint: null
        };
    }

    function startStage(mode, levelObj, preloadedPieces = []) {
        appMode = mode;
        currentLevel = levelObj;
        isRunning = false;
        selectedUid = null;
        attemptsCount = 0;
        showHintGhost = false;
        collectorHoldSec = 0;
        confetti = [];
        placedPieces = preloadedPieces.map(p => ({ ...p, uid: uidSeq++ }));

        elMenuOverlay.classList.remove('active');
        elGameHud.classList.remove('hidden');
        elPartsDock.classList.remove('hidden');
        elPieceToolbar.classList.add('hidden');

        elModeTag.textContent = mode === 'SANDBOX' ? 'OFICINA' : (mode === 'ENDLESS' ? 'DESAFIO' : `FASE ${levelObj.id}`);
        elStageTitle.textContent = levelObj.title;
        elBtnHint.classList.toggle('hidden', mode === 'SANDBOX');
        elBtnSandboxProj.classList.toggle('hidden', mode !== 'SANDBOX');

        syncRunButtonUI();
        renderPartsDock();
        resize();
        resetPhysicsWorld();
    }

    function openMainMenu() {
        stopSimulation();
        appMode = 'MENU';
        elGameHud.classList.add('hidden');
        elPartsDock.classList.add('hidden');
        elPieceToolbar.classList.add('hidden');
        elMenuOverlay.classList.add('active');
        resize();
        initLiveMenuMachine();
    }

    function startSimulation() {
        if (!currentLevel || !M || lockedTimeUp) return;
        SFX.unlock();
        isRunning = true;
        selectedUid = null;
        elPieceToolbar.classList.add('hidden');
        runElapsedSec = 0;
        collectorHoldSec = 0;
        syncRunButtonUI();

        resetPhysicsWorld();
        buildCollectorPhysics(currentLevel.collector);

        // Ambiente estático da fase (rampas fixas, blocos, portões)
        (currentLevel.staticEnv || []).forEach(st => {
            if (st.kind === 'gate') {
                const gb = M.Bodies.rectangle(st.x, st.y, st.w, st.h, { isStatic: true, angle: st.angle || 0, label: 'gate' });
                M.World.add(world, gb);
                activeGates.push({ body: gb, w: st.w, h: st.h, opened: false });
            } else {
                const sb = M.Bodies.rectangle(st.x, st.y, st.w, st.h, {
                    isStatic: true, angle: st.angle || 0, friction: 0.025, restitution: 0.15, label: 'static'
                });
                M.World.add(world, sb);
                simBodies.push({ type: st.kind === 'block' ? 'block' : 'ramp', body: sb, w: st.w, h: st.h, fixed: true });
            }
        });

        // Peças colocadas pelo jogador
        placedPieces.forEach(p => addContraptionToPhysics(p));

        // Emite a esfera principal
        const em = currentLevel.emitter;
        const ball = M.Bodies.circle(em.x, em.y, em.radius || 16, {
            restitution: 0.45, friction: 0.012, frictionAir: 0.002, density: 0.0032, label: 'ball'
        });
        ball.fillColor = em.color || '#2B8AE2';
        M.World.add(world, ball);
        activeBalls.push(ball);
        SFX.click();
    }

    function stopSimulation(failedAttempt = false) {
        if (!isRunning) return;
        isRunning = false;
        collectorHoldSec = 0;
        syncRunButtonUI();
        resetPhysicsWorld();

        if (failedAttempt && appMode !== 'SANDBOX') {
            attemptsCount++;
            if (attemptsCount >= 3 && !showHintGhost && currentLevel && currentLevel.hint) {
                showHintGhost = true;
                showToast('Dica fantasma ativada na bancada!');
            }
        }
    }

    function syncRunButtonUI() {
        elBtnRun.classList.toggle('running', isRunning);
        elSvgPlay.classList.toggle('hidden', isRunning);
        elSvgStop.classList.toggle('hidden', !isRunning);
        elLblRun.textContent = isRunning ? 'Editar' : 'Testar';
    }

    function triggerVictory() {
        isRunning = false;
        syncRunButtonUI();
        SFX.victory();
        spawnConfetti(currentLevel.collector.x, currentLevel.collector.y - 20);

        const usedCount = placedPieces.length;
        const par = currentLevel.parPieces || 2;
        const stars = usedCount <= par ? 3 : (usedCount <= par + 1 ? 2 : 1);

        if (appMode === 'LEVEL') {
            const prev = save.levels[currentLevel.id];
            const bestStars = Math.max(stars, prev ? prev.stars : 0);
            const bestTime = prev ? Math.min(runElapsedSec, prev.bestTime) : runElapsedSec;
            save.levels[currentLevel.id] = { stars: bestStars, bestTime: Number(bestTime.toFixed(1)) };
            if (currentLevelIdx + 1 > save.highestLevel) save.highestLevel = currentLevelIdx + 1;
            persistSave();
        } else if (appMode === 'ENDLESS') {
            save.endlessCleared++;
            persistSave();
        }

        const starsEl = document.getElementById('victory-stars');
        starsEl.innerHTML = '';
        for (let i = 1; i <= 3; i++) {
            const fill = i <= stars ? '#F59E0B' : '#E2E8F0';
            starsEl.innerHTML += `<svg width="34" height="34" viewBox="0 0 24 24" fill="${fill}" stroke="#B45309" stroke-width="1.6"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
        }
        document.getElementById('victory-stats').textContent = `Peças usadas: ${usedCount} • Tempo: ${runElapsedSec.toFixed(1)}s`;
        elModalVictory.classList.add('active');
    }

    function spawnConfetti(wx, wy) {
        const cols = ['#22A768', '#2B8AE2', '#E68A1E', '#DC3E3E', '#F59E0B'];
        for (let i = 0; i < 42; i++) {
            const a = Math.random() * Math.PI * 2;
            const s = 120 + Math.random() * 240;
            confetti.push({
                x: wx, y: wy,
                vx: Math.cos(a) * s, vy: Math.sin(a) * s - 140,
                size: 5 + Math.random() * 6,
                color: cols[i % cols.length],
                rot: Math.random() * 6, life: 1.5
            });
        }
    }

    /* ========================================================================
       11. DOCK DE PEÇAS, SELETOR DE BANCADAS E SLOTS DO SANDBOX
       ======================================================================== */
    function getPartIconSvg(type) {
        const map = {
            ramp:        `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#B45309" stroke-width="2.6" stroke-linecap="round"><line x1="3" y1="18" x2="21" y2="8"/></svg>`,
            seesaw:      `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#D97706" stroke-width="2.4" stroke-linecap="round"><line x1="3" y1="14" x2="21" y2="10"/><polygon points="12 13 9 20 15 20" fill="#D97706"/></svg>`,
            spring:      `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#22A768" stroke-width="2.4" stroke-linecap="round"><rect x="4" y="6" width="16" height="4" rx="1" fill="#22A768"/><path d="M6 10l12 3-12 3 12 3"/></svg>`,
            conveyor:    `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#475569" stroke-width="2.3"><rect x="2" y="9" width="20" height="7" rx="3.5"/><circle cx="6.5" cy="12.5" r="1.5" fill="#475569"/><circle cx="17.5" cy="12.5" r="1.5" fill="#475569"/></svg>`,
            domino:      `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#334155" stroke-width="2.2"><rect x="4" y="6" width="4" height="12" rx="1"/><rect x="10" y="6" width="4" height="12" rx="1"/><rect x="16" y="6" width="4" height="12" rx="1"/></svg>`,
            pendulum:    `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#B45309" stroke-width="2.2"><line x1="12" y1="3" x2="17" y2="15"/><circle cx="17" cy="17" r="4" fill="#D97706"/></svg>`,
            fan:         `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2B8AE2" stroke-width="2.3" stroke-linecap="round"><rect x="5" y="15" width="14" height="5" rx="2"/><path d="M8 11V5M12 11V3M16 11V5"/></svg>`,
            button_gate: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#DC3E3E" stroke-width="2.4"><rect x="4" y="15" width="16" height="4" rx="1" fill="#64748B"/><rect x="7" y="10" width="10" height="5" rx="2" fill="#DC3E3E"/></svg>`,
            tube:        `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" stroke-width="2.6" stroke-linecap="round"><path d="M4 16h10a4 4 0 0 0 0-8H9"/><polyline points="12 5 9 8 12 11"/></svg>`
        };
        return map[type] || map.ramp;
    }

    function renderPartsDock() {
        elPartsList.innerHTML = '';
        if (!currentLevel) return;
        const inv = currentLevel.inventory || {};
        Object.keys(inv).forEach(type => {
            const total = inv[type];
            const used = placedPieces.filter(p => p.type === type).length;
            const rem = appMode === 'SANDBOX' ? 99 : Math.max(0, total - used);
            const spec = PARTS[type] || FALLBACK_PARTS.ramp;

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'part-card';
            btn.disabled = (rem <= 0 && appMode !== 'SANDBOX') || isRunning;
            btn.innerHTML = `
                <span class="part-badge">${appMode === 'SANDBOX' ? '∞' : rem}</span>
                ${getPartIconSvg(type)}
                <span class="part-name">${spec.name}</span>
            `;
            btn.onclick = () => {
                if (isRunning || lockedTimeUp) return;
                SFX.unlock();
                SFX.click();
                const np = {
                    uid: uidSeq++,
                    type,
                    x: Math.round(WORLD_W * 0.5 + (Math.random() - 0.5) * 80),
                    y: Math.round(WORLD_H * 0.48 + (Math.random() - 0.5) * 60),
                    angle: type === 'ramp' ? 0.26 : 0,
                    dir: 1
                };
                placedPieces.push(np);
                selectPiece(np.uid);
                renderPartsDock();
            };
            elPartsList.appendChild(btn);
        });
    }

    function selectPiece(uid) {
        selectedUid = uid;
        const p = placedPieces.find(item => item.uid === uid);
        if (!p || isRunning) {
            elPieceToolbar.classList.add('hidden');
            return;
        }
        const spec = PARTS[p.type] || FALLBACK_PARTS.ramp;
        elPieceTbName.textContent = spec.name;
        elBtnPieceFlip.classList.toggle('hidden', !spec.flippable);
        elPieceToolbar.classList.remove('hidden');
    }

    let activeModuleTab = 1;
    function renderLevelsModal() {
        const tabs = document.getElementById('levels-modules-tabs');
        const grid = document.getElementById('levels-grid');
        tabs.innerHTML = '';
        grid.innerHTML = '';

        (DB.MODULES || []).forEach(mod => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `mod-tab ${mod.id === activeModuleTab ? 'active' : ''}`;
            b.textContent = mod.title;
            b.onclick = () => { activeModuleTab = mod.id; renderLevelsModal(); };
            tabs.appendChild(b);
        });

        const list = (DB.LEVELS || []).filter(l => l.module === activeModuleTab);
        list.forEach(lvl => {
            const rec = save.levels[lvl.id];
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `lvl-btn ${rec ? 'done' : ''}`;
            let starsHtml = '';
            for (let s = 1; s <= 3; s++) {
                const col = (rec && s <= rec.stars) ? '#F59E0B' : '#CBD5E1';
                starsHtml += `<svg width="11" height="11" viewBox="0 0 24 24" fill="${col}"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
            }
            btn.innerHTML = `<span>${lvl.id}</span><div class="lvl-stars">${starsHtml}</div>`;
            btn.onclick = () => {
                elModalLevels.classList.remove('active');
                currentLevelIdx = (DB.LEVELS || []).findIndex(x => x.id === lvl.id);
                startStage('LEVEL', lvl);
            };
            grid.appendChild(btn);
        });
    }

    function renderSandboxSlots() {
        const wrap = document.getElementById('sandbox-slots');
        wrap.innerHTML = '';
        for (let i = 0; i < 3; i++) {
            const slot = save.sandboxSlots[i];
            const row = document.createElement('div');
            row.className = 'slot-row';
            row.innerHTML = `
                <div class="slot-info">
                    <strong>Projeto ${i + 1}</strong>
                    <span>${slot ? `${slot.pieces.length} peças salvas` : 'Slot vazio'}</span>
                </div>
                <div class="slot-actions">
                    <button type="button" class="slot-btn save">Salvar</button>
                    ${slot ? '<button type="button" class="slot-btn load">Abrir</button>' : ''}
                    ${slot ? '<button type="button" class="slot-btn del">Apagar</button>' : ''}
                </div>
            `;
            row.querySelector('.save').onclick = () => {
                save.sandboxSlots[i] = {
                    emitter: currentLevel.emitter,
                    collector: currentLevel.collector,
                    pieces: placedPieces.map(({ type, x, y, angle, dir }) => ({ type, x, y, angle, dir }))
                };
                persistSave();
                SFX.click();
                showToast(`Projeto ${i + 1} salvo neste perfil!`);
                renderSandboxSlots();
            };
            const btnLoad = row.querySelector('.load');
            if (btnLoad) {
                btnLoad.onclick = () => {
                    elModalSandbox.classList.remove('active');
                    startStage('SANDBOX', createSandboxStage(slot), slot.pieces || []);
                    showToast(`Projeto ${i + 1} carregado!`);
                };
            }
            const btnDel = row.querySelector('.del');
            if (btnDel) {
                btnDel.onclick = () => {
                    save.sandboxSlots[i] = null;
                    persistSave();
                    renderSandboxSlots();
                };
            }
            wrap.appendChild(row);
        }
    }

    /* ========================================================================
       12. INTERAÇÃO TOUCH / MOUSE (ARRASTE + ANEL DE ROTAÇÃO SMART SNAP 15°)
       ======================================================================== */
    let dragMode = null; // 'MOVE' | 'ROTATE'
    let dragOff = { x: 0, y: 0 };

    function getRotateHandlePos(p) {
        const r = 74;
        return { x: p.x + Math.cos(p.angle) * r, y: p.y + Math.sin(p.angle) * r };
    }

    canvas.addEventListener('pointerdown', (e) => {
        if (lockedTimeUp) return;
        SFX.unlock();
        const pt = screenToWorld(e.clientX, e.clientY);

        if (appMode === 'MENU') {
            spawnMenuBall(Math.max(40, Math.min(WORLD_W - 40, pt.x)), Math.max(20, Math.min(WORLD_H - 60, pt.y)));
            SFX.click();
            return;
        }

        if (isRunning) return;

        // 1. Verifica se tocou na alça de rotação da peça selecionada
        const sel = placedPieces.find(p => p.uid === selectedUid);
        if (sel) {
            const h = getRotateHandlePos(sel);
            if (Math.hypot(pt.x - h.x, pt.y - h.y) <= 26) {
                dragMode = 'ROTATE';
                try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
                return;
            }
        }

        // 2. Verifica toque em alguma peça colocada (de cima para baixo)
        for (let i = placedPieces.length - 1; i >= 0; i--) {
            const p = placedPieces[i];
            const spec = PARTS[p.type] || FALLBACK_PARTS.ramp;
            const hitR = Math.max(spec.w, spec.h) * 0.52;
            if (Math.hypot(pt.x - p.x, pt.y - p.y) <= Math.max(36, hitR)) {
                selectPiece(p.uid);
                dragMode = 'MOVE';
                dragOff.x = p.x - pt.x;
                dragOff.y = p.y - pt.y;
                try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
                return;
            }
        }

        selectPiece(null);
    });

    canvas.addEventListener('pointermove', (e) => {
        if (!dragMode || isRunning || lockedTimeUp) return;
        const p = placedPieces.find(item => item.uid === selectedUid);
        if (!p) return;
        const pt = screenToWorld(e.clientX, e.clientY);

        if (dragMode === 'MOVE') {
            let nx = pt.x + dragOff.x;
            let ny = pt.y + dragOff.y;
            if (save.snapEnabled) {
                nx = Math.round(nx / 10) * 10;
                ny = Math.round(ny / 10) * 10;
            }
            p.x = Math.max(40, Math.min(WORLD_W - 40, nx));
            p.y = Math.max(40, Math.min(WORLD_H - 40, ny));
        } else if (dragMode === 'ROTATE') {
            let ang = Math.atan2(pt.y - p.y, pt.x - p.x);
            if (save.snapEnabled) {
                const step = Math.PI / 12; // 15°
                ang = Math.round(ang / step) * step;
            }
            p.angle = ang;
        }
    });

    canvas.addEventListener('pointerup', () => { dragMode = null; });
    canvas.addEventListener('pointercancel', () => { dragMode = null; });

    /* ========================================================================
       13. RENDERIZAÇÃO 2.5D (OFICINA, SOMBRAS, PEÇAS E ANEL DE ROTAÇÃO)
       ======================================================================== */
    function drawWorkshopBackground() {
        // Bancada de madeira clara + painel perfurado (pegboard)
        ctx.fillStyle = '#EFE7DA';
        ctx.fillRect(0, 0, WORLD_W, WORLD_H);

        ctx.fillStyle = '#F7F1E6';
        ctx.fillRect(14, 14, WORLD_W - 28, WORLD_H - 28);

        // Furos sutis do painel perfurado
        ctx.fillStyle = 'rgba(130, 110, 88, 0.16)';
        for (let y = 40; y < WORLD_H - 24; y += 32) {
            for (let x = 40; x < WORLD_W - 24; x += 32) {
                ctx.beginPath();
                ctx.arc(x, y, 2.2, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        // Moldura 2.5D de madeira
        ctx.strokeStyle = '#C9B79C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, WORLD_W - 20, WORLD_H - 20);
    }

    function drawPieceVisual(p, ghost = false) {
        const spec = PARTS[p.type] || FALLBACK_PARTS.ramp;
        const dir = p.dir || 1;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle || 0);

        if (ghost) {
            ctx.globalAlpha = 0.45;
            ctx.setLineDash([7, 5]);
            ctx.strokeStyle = '#2B8AE2';
            ctx.lineWidth = 3;
            ctx.strokeRect(-spec.w * 0.5, -spec.h * 0.5, spec.w, spec.h);
            ctx.restore();
            return;
        }

        // Sombra 2.5D projetada
        ctx.fillStyle = 'rgba(36, 41, 47, 0.16)';
        ctx.fillRect(-spec.w * 0.5 + 4, -spec.h * 0.5 + 6, spec.w, spec.h);

        if (p.type === 'ramp' || p.type === 'block') {
            ctx.fillStyle = p.type === 'block' ? '#64748B' : '#C68B59';
            ctx.fillRect(-spec.w * 0.5, -spec.h * 0.5, spec.w, spec.h);
            ctx.fillStyle = p.type === 'block' ? '#94A3B8' : '#E2B07E';
            ctx.fillRect(-spec.w * 0.5, -spec.h * 0.5, spec.w, 5);
            ctx.strokeStyle = '#24292F';
            ctx.lineWidth = 2;
            ctx.strokeRect(-spec.w * 0.5, -spec.h * 0.5, spec.w, spec.h);
        } else if (p.type === 'seesaw') {
            ctx.fillStyle = '#D97706';
            ctx.fillRect(-spec.w * 0.5, -spec.h * 0.5, spec.w, spec.h);
            ctx.strokeStyle = '#24292F';
            ctx.lineWidth = 2;
            ctx.strokeRect(-spec.w * 0.5, -spec.h * 0.5, spec.w, spec.h);
            ctx.fillStyle = '#E2E8F0';
            ctx.beginPath();
            ctx.arc(0, 0, 7, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        } else if (p.type === 'spring') {
            ctx.fillStyle = '#22A768';
            ctx.fillRect(-spec.w * 0.5, -spec.h * 0.5, spec.w, 10);
            ctx.strokeStyle = '#24292F';
            ctx.lineWidth = 2;
            ctx.strokeRect(-spec.w * 0.5, -spec.h * 0.5, spec.w, 10);
            ctx.beginPath();
            ctx.moveTo(-22, -2); ctx.lineTo(22, 4); ctx.lineTo(-22, 10); ctx.lineTo(22, 12);
            ctx.stroke();
        } else if (p.type === 'conveyor') {
            ctx.fillStyle = '#334155';
            ctx.fillRect(-spec.w * 0.5, -spec.h * 0.5, spec.w, spec.h);
            ctx.strokeStyle = '#F59E0B';
            ctx.lineWidth = 2;
            const shift = ((performance.now() * 0.05 * dir) % 24 + 24) % 24;
            for (let x = -spec.w * 0.5 + shift; x < spec.w * 0.5 - 4; x += 24) {
                ctx.beginPath();
                ctx.moveTo(x, -6); ctx.lineTo(x + 6 * dir, 0); ctx.lineTo(x, 6);
                ctx.stroke();
            }
            ctx.strokeStyle = '#24292F';
            ctx.strokeRect(-spec.w * 0.5, -spec.h * 0.5, spec.w, spec.h);
        } else if (p.type === 'domino') {
            ctx.fillStyle = '#94A3B8';
            ctx.fillRect(-spec.w * 0.5 - 9, 18, spec.w + 18, 10);
            for (let k = -2; k <= 2; k++) {
                ctx.fillStyle = '#F8FAFC';
                ctx.fillRect(k * 21 - 5, -24, 10, 42);
                ctx.strokeStyle = '#24292F';
                ctx.lineWidth = 1.8;
                ctx.strokeRect(k * 21 - 5, -24, 10, 42);
            }
        } else if (p.type === 'pendulum') {
            ctx.strokeStyle = '#475569';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(0, -30); ctx.lineTo(28, 72);
            ctx.stroke();
            ctx.fillStyle = '#D97706';
            ctx.beginPath();
            ctx.arc(28, 72, 18, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#24292F';
            ctx.stroke();
        } else if (p.type === 'fan') {
            // Fluxo visual de vento
            ctx.fillStyle = 'rgba(43, 138, 226, 0.12)';
            ctx.fillRect(-spec.w * 0.45, -200, spec.w * 0.9, 185);
            ctx.fillStyle = '#2B8AE2';
            ctx.fillRect(-spec.w * 0.5, -spec.h * 0.5, spec.w, spec.h);
            ctx.strokeStyle = '#24292F';
            ctx.lineWidth = 2;
            ctx.strokeRect(-spec.w * 0.5, -spec.h * 0.5, spec.w, spec.h);
        } else if (p.type === 'button_gate') {
            ctx.fillStyle = '#64748B';
            ctx.fillRect(-spec.w * 0.5, 0, spec.w, 8);
            ctx.fillStyle = '#DC3E3E';
            ctx.fillRect(-spec.w * 0.36, -8, spec.w * 0.72, 9);
            ctx.strokeStyle = '#24292F';
            ctx.lineWidth = 2;
            ctx.strokeRect(-spec.w * 0.36, -8, spec.w * 0.72, 9);
        } else if (p.type === 'tube') {
            ctx.fillStyle = '#7C3AED';
            ctx.fillRect(-spec.w * 0.5, -14, spec.w, 28);
            ctx.strokeStyle = '#24292F';
            ctx.lineWidth = 2;
            ctx.strokeRect(-spec.w * 0.5, -14, spec.w, 28);
            ctx.fillStyle = '#C4B5FD';
            ctx.fillRect(dir > 0 ? spec.w * 0.5 - 10 : -spec.w * 0.5, -17, 10, 34);
        }

        ctx.restore();
    }

    function drawEmitterAndCollector() {
        if (!currentLevel) return;
        const em = currentLevel.emitter;
        const col = currentLevel.collector;

        // Emissor superior
        ctx.save();
        ctx.translate(em.x, em.y - 26);
        ctx.fillStyle = '#475569';
        ctx.fillRect(-24, -18, 48, 28);
        ctx.fillStyle = '#64748B';
        ctx.fillRect(-16, 10, 32, 10);
        ctx.strokeStyle = '#24292F';
        ctx.lineWidth = 2;
        ctx.strokeRect(-24, -18, 48, 28);
        if (!isRunning) {
            ctx.fillStyle = em.color || '#2B8AE2';
            ctx.beginPath();
            ctx.arc(0, 26, em.radius || 16, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        }
        ctx.restore();

        // Coletor (balde com barra de estabilidade 2.0s)
        ctx.save();
        ctx.translate(col.x, col.y);
        const pct = Math.min(1, collectorHoldSec / COLLECTOR_HOLD_SEC);
        ctx.fillStyle = pct > 0 ? 'rgba(34, 167, 104, 0.28)' : 'rgba(34, 167, 104, 0.12)';
        ctx.fillRect(-col.w * 0.5, -col.h * 0.5, col.w, col.h);
        if (pct > 0) {
            ctx.fillStyle = '#22A768';
            ctx.fillRect(-col.w * 0.5 + 4, col.h * 0.5 - (col.h - 8) * pct, col.w - 8, (col.h - 8) * pct);
        }
        ctx.strokeStyle = '#18824F';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(-col.w * 0.5, -col.h * 0.5);
        ctx.lineTo(-col.w * 0.5, col.h * 0.5);
        ctx.lineTo(col.w * 0.5, col.h * 0.5);
        ctx.lineTo(col.w * 0.5, -col.h * 0.5);
        ctx.stroke();
        ctx.restore();
    }

    function drawSelectionRing(p) {
        const h = getRotateHandlePos(p);
        ctx.save();
        ctx.strokeStyle = 'rgba(43, 138, 226, 0.72)';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 74, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(h.x, h.y);
        ctx.stroke();

        ctx.fillStyle = '#2B8AE2';
        ctx.beginPath();
        ctx.arc(h.x, h.y, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.restore();
    }

    function render() {
        ctx.fillStyle = '#E5DAC8';
        ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

        ctx.save();
        ctx.translate(viewOffX, viewOffY);
        ctx.scale(viewScale, viewScale);

        drawWorkshopBackground();

        if (appMode !== 'MENU') {
            drawEmitterAndCollector();

            // Ambiente estático da fase no modo edição
            if (!isRunning && currentLevel) {
                (currentLevel.staticEnv || []).forEach(st => {
                    drawPieceVisual({ type: st.kind === 'gate' ? 'block' : (st.kind || 'ramp'), x: st.x, y: st.y, angle: st.angle || 0, dir: 1 });
                });
                if (showHintGhost && currentLevel.hint) {
                    drawPieceVisual(currentLevel.hint, true);
                }
                placedPieces.forEach(p => drawPieceVisual(p, false));
                const sel = placedPieces.find(p => p.uid === selectedUid);
                if (sel) drawSelectionRing(sel);
            }
        }

        // Corpos físicos ativos (Menu Vivo OU Simulação Rodando)
        if (appMode === 'MENU' || isRunning) {
            simBodies.forEach(sb => {
                if (sb.type === 'pendulum') {
                    ctx.strokeStyle = '#475569';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.moveTo(sb.ax, sb.ay);
                    ctx.lineTo(sb.body.position.x, sb.body.position.y);
                    ctx.stroke();
                    ctx.fillStyle = '#D97706';
                    ctx.beginPath();
                    ctx.arc(sb.body.position.x, sb.body.position.y, sb.r, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.strokeStyle = '#24292F';
                    ctx.lineWidth = 2;
                    ctx.stroke();
                } else if (sb.type === 'tube') {
                    drawPieceVisual({ type: 'tube', x: sb.x, y: sb.y, angle: sb.angle, dir: sb.dir });
                } else if (sb.type === 'domino_piece') {
                    ctx.save();
                    ctx.translate(sb.body.position.x, sb.body.position.y);
                    ctx.rotate(sb.body.angle);
                    ctx.fillStyle = '#F8FAFC';
                    ctx.fillRect(-sb.w * 0.5, -sb.h * 0.5, sb.w, sb.h);
                    ctx.strokeStyle = '#24292F';
                    ctx.lineWidth = 1.6;
                    ctx.strokeRect(-sb.w * 0.5, -sb.h * 0.5, sb.w, sb.h);
                    ctx.restore();
                } else {
                    drawPieceVisual({
                        type: sb.type === 'button' ? 'button_gate' : sb.type,
                        x: sb.body.position.x,
                        y: sb.body.position.y,
                        angle: sb.body.angle,
                        dir: sb.dir || 1
                    });
                }
            });

            // Portões fechados
            activeGates.forEach(g => {
                if (g.opened) return;
                ctx.save();
                ctx.translate(g.body.position.x, g.body.position.y);
                ctx.rotate(g.body.angle);
                ctx.fillStyle = '#DC3E3E';
                ctx.fillRect(-g.w * 0.5, -g.h * 0.5, g.w, g.h);
                ctx.strokeStyle = '#24292F';
                ctx.lineWidth = 2;
                ctx.strokeRect(-g.w * 0.5, -g.h * 0.5, g.w, g.h);
                ctx.restore();
            });

            // Dominós do menu vivo
            menuDominoes.forEach(d => {
                ctx.save();
                ctx.translate(d.position.x, d.position.y);
                ctx.rotate(d.angle);
                ctx.fillStyle = '#FFFDF7';
                ctx.fillRect(-5, -20, 10, 40);
                ctx.strokeStyle = '#24292F';
                ctx.lineWidth = 1.6;
                ctx.strokeRect(-5, -20, 10, 40);
                ctx.restore();
            });

            // Sinos musicais
            activeChimes.forEach(ch => {
                ctx.save();
                ctx.translate(ch.position.x, ch.position.y);
                if (ch.ringFlash > 0) {
                    ctx.strokeStyle = `rgba(245, 158, 11, ${ch.ringFlash})`;
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.arc(0, 0, 18 + (1 - ch.ringFlash) * 18, 0, Math.PI * 2);
                    ctx.stroke();
                }
                ctx.fillStyle = '#F59E0B';
                ctx.beginPath();
                ctx.arc(0, 0, 16, 0, Math.PI * 2);
                ctx.fill();
                ctx.strokeStyle = '#24292F';
                ctx.lineWidth = 2;
                ctx.stroke();
                ctx.restore();
            });

            // Esferas dinâmicas
            activeBalls.forEach(b => {
                ctx.save();
                ctx.translate(b.position.x, b.position.y);
                ctx.fillStyle = 'rgba(36, 41, 47, 0.18)';
                ctx.beginPath();
                ctx.arc(3, 5, b.circleRadius, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = b.fillColor || '#2B8AE2';
                ctx.beginPath();
                ctx.arc(0, 0, b.circleRadius, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
                ctx.beginPath();
                ctx.arc(-4, -5, b.circleRadius * 0.34, 0, Math.PI * 2);
                ctx.fill();
                ctx.strokeStyle = '#24292F';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(0, 0, b.circleRadius, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();
            });
        }

        // Confetes geométricos
        confetti.forEach(c => {
            ctx.save();
            ctx.translate(c.x, c.y);
            ctx.rotate(c.rot);
            ctx.fillStyle = c.color;
            ctx.globalAlpha = Math.max(0, c.life / 1.5);
            ctx.fillRect(-c.size * 0.5, -c.size * 0.5, c.size, c.size);
            ctx.restore();
        });

        ctx.restore();
    }

    /* ========================================================================
       14. LOOP DETERMINÍSTICO (FIXED TIMESTEP 1000/60ms)
       ======================================================================== */
    let accumulator = 0;
    let lastTs = performance.now();

    function stepPhysics(dtSec) {
        if (!M || !engine) return;

        // Esteiras motorizadas
        activeConveyors.forEach(cv => {
            activeBalls.forEach(ball => {
                const dx = ball.position.x - cv.body.position.x;
                const dy = ball.position.y - cv.body.position.y;
                if (Math.hypot(dx, dy) < cv.w * 0.56) {
                    const tx = Math.cos(cv.angle) * cv.dir;
                    const ty = Math.sin(cv.angle) * cv.dir;
                    M.Body.applyForce(ball, ball.position, { x: tx * 0.0018, y: ty * 0.0018 });
                }
            });
        });

        // Sopradores (Ventiladores)
        activeFans.forEach(f => {
            const nx = Math.sin(f.angle);
            const ny = -Math.cos(f.angle);
            activeBalls.forEach(ball => {
                const dx = ball.position.x - f.x;
                const dy = ball.position.y - f.y;
                const proj = dx * nx + dy * ny;
                const perp = Math.abs(dx * -ny + dy * nx);
                if (proj > 0 && proj < f.range && perp < f.width * 0.75) {
                    M.Body.applyForce(ball, ball.position, { x: nx * 0.0042, y: ny * 0.0042 });
                }
            });
        });

        activeChimes.forEach(ch => { if (ch.ringFlash > 0) ch.ringFlash = Math.max(0, ch.ringFlash - dtSec * 2.6); });
        activeBalls.forEach(b => { if (b.tubeCd > 0) b.tubeCd = Math.max(0, b.tubeCd - dtSec); });

        M.Engine.update(engine, FIXED_DT);

        if (appMode === 'MENU') {
            menuSpawnTimer -= dtSec;
            if (menuSpawnTimer <= 0) {
                menuSpawnTimer = 2.6;
                spawnMenuBall(100 + Math.random() * 50, 40);
            }
            menuDominoResetTimer += dtSec;
            if (menuDominoResetTimer >= 7.5) {
                menuDominoResetTimer = 0;
                spawnMenuDominoes();
            }
            for (let i = activeBalls.length - 1; i >= 0; i--) {
                if (activeBalls[i].position.y > WORLD_H + 60) {
                    M.World.remove(world, activeBalls[i]);
                    activeBalls.splice(i, 1);
                }
            }
        } else if (isRunning && currentLevel) {
            runElapsedSec += dtSec;
            const col = currentLevel.collector;
            const mainBall = activeBalls[0];
            if (mainBall) {
                const inside = Math.abs(mainBall.position.x - col.x) < col.w * 0.45 &&
                               Math.abs(mainBall.position.y - col.y) < col.h * 0.55;
                if (inside) {
                    collectorHoldSec += dtSec;
                    if (collectorHoldSec >= COLLECTOR_HOLD_SEC) {
                        triggerVictory();
                    }
                } else {
                    collectorHoldSec = Math.max(0, collectorHoldSec - dtSec * 2);
                }

                // Zero punição: se cair fora da bancada, devolve suavemente ao modo edição
                if (mainBall.position.y > WORLD_H + 55 || mainBall.position.x < -60 || mainBall.position.x > WORLD_W + 60) {
                    stopSimulation(true);
                }
            }
        }
    }

    function triggerTimeUp() {
        lockedTimeUp = true;
        stopSimulation(false);
        persistSave();
        elModalTimeUp.classList.add('active');
    }

    function frame(now) {
        const rawDt = Math.min(0.05, Math.max(0, (now - lastTs) / 1000));
        lastTs = now;

        if (sessionTimeLeft !== null && !lockedTimeUp) {
            elTimerWrap.classList.remove('hidden');
            sessionTimeLeft -= rawDt;
            const m = Math.floor(Math.max(0, sessionTimeLeft) / 60);
            const s = Math.floor(Math.max(0, sessionTimeLeft) % 60);
            elTimerText.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
            if (sessionTimeLeft <= 0) triggerTimeUp();
        }

        if (appMode === 'MENU' || isRunning) {
            accumulator += rawDt * 1000;
            while (accumulator >= FIXED_DT) {
                stepPhysics(FIXED_DT / 1000);
                accumulator -= FIXED_DT;
            }
        }

        for (let i = confetti.length - 1; i >= 0; i--) {
            const c = confetti[i];
            c.x += c.vx * rawDt; c.y += c.vy * rawDt; c.vy += 380 * rawDt;
            c.rot += 5 * rawDt; c.life -= rawDt;
            if (c.life <= 0) confetti.splice(i, 1);
        }

        render();
        requestAnimationFrame(frame);
    }

    /* ========================================================================
       15. EVENTOS DE BOTÕES E MODAIS
       ======================================================================== */
    document.getElementById('btn-play-continue').onclick = () => {
        SFX.unlock(); SFX.click();
        const lvls = DB.LEVELS || [];
        currentLevelIdx = Math.min(Math.max(0, save.highestLevel), Math.max(0, lvls.length - 1));
        startStage('LEVEL', lvls[currentLevelIdx]);
    };
    document.getElementById('btn-open-levels').onclick = () => {
        SFX.unlock(); SFX.click();
        renderLevelsModal();
        elModalLevels.classList.add('active');
    };
    document.getElementById('btn-open-endless').onclick = () => {
        SFX.unlock(); SFX.click();
        startStage('ENDLESS', generateEndlessStage(save.endlessCleared + 1));
    };
    document.getElementById('btn-open-sandbox').onclick = () => {
        SFX.unlock(); SFX.click();
        startStage('SANDBOX', createSandboxStage(null), []);
    };
    document.getElementById('btn-menu-exit').onclick = exitToHost;
    document.getElementById('btn-hud-back').onclick = openMainMenu;

    const toggleSound = () => {
        SFX.unlock();
        save.muted = !save.muted;
        persistSave();
        syncSoundUI();
    };
    document.getElementById('btn-menu-sound').onclick = toggleSound;
    document.getElementById('btn-hud-sound').onclick = toggleSound;

    elBtnRun.onclick = () => {
        if (isRunning) stopSimulation(false);
        else startSimulation();
    };

    elBtnSnap.onclick = () => {
        save.snapEnabled = !save.snapEnabled;
        elBtnSnap.classList.toggle('active', save.snapEnabled);
        persistSave();
        showToast(save.snapEnabled ? 'Trava 15° ativada' : 'Rotação livre');
    };

    elBtnHint.onclick = () => {
        if (!currentLevel || !currentLevel.hint) {
            showToast('Nenhuma dica disponível nesta bancada.');
            return;
        }
        showHintGhost = !showHintGhost;
        SFX.click();
    };

    elBtnSandboxProj.onclick = () => {
        stopSimulation(false);
        renderSandboxSlots();
        elModalSandbox.classList.add('active');
    };
    document.getElementById('btn-sandbox-cancel').onclick = () => elModalSandbox.classList.remove('active');

    document.getElementById('btn-clear-board').onclick = () => {
        stopSimulation(false);
        elModalClear.classList.add('active');
    };
    document.getElementById('btn-clear-cancel').onclick = () => elModalClear.classList.remove('active');
    document.getElementById('btn-clear-confirm').onclick = () => {
        placedPieces = [];
        selectedUid = null;
        elPieceToolbar.classList.add('hidden');
        renderPartsDock();
        elModalClear.classList.remove('active');
        SFX.click();
    };

    // Barra contextual da peça
    elBtnPieceFlip.onclick = () => {
        const p = placedPieces.find(x => x.uid === selectedUid);
        if (p) { p.dir = -(p.dir || 1); SFX.click(); }
    };
    document.getElementById('btn-piece-rot-l').onclick = () => {
        const p = placedPieces.find(x => x.uid === selectedUid);
        if (p) { p.angle -= Math.PI / 12; SFX.click(); }
    };
    document.getElementById('btn-piece-rot-r').onclick = () => {
        const p = placedPieces.find(x => x.uid === selectedUid);
        if (p) { p.angle += Math.PI / 12; SFX.click(); }
    };
    document.getElementById('btn-piece-delete').onclick = () => {
        placedPieces = placedPieces.filter(x => x.uid !== selectedUid);
        selectPiece(null);
        renderPartsDock();
        SFX.click();
    };

    // Vitória & Tempo
    document.getElementById('btn-victory-next').onclick = () => {
        elModalVictory.classList.remove('active');
        if (appMode === 'ENDLESS') {
            startStage('ENDLESS', generateEndlessStage(save.endlessCleared + 1));
        } else {
            const lvls = DB.LEVELS || [];
            currentLevelIdx = (currentLevelIdx + 1) % Math.max(1, lvls.length);
            startStage('LEVEL', lvls[currentLevelIdx]);
        }
    };
    document.getElementById('btn-victory-replay').onclick = () => {
        elModalVictory.classList.remove('active');
        stopSimulation(false);
    };
    document.getElementById('btn-victory-menu').onclick = () => {
        elModalVictory.classList.remove('active');
        openMainMenu();
    };
    document.getElementById('btn-timeup-exit').onclick = exitToHost;

    // Fechamento de modais informativos ao clicar fora (excluindo edição/confirmação)
    document.querySelectorAll('.modal-overlay').forEach(ov => {
        ov.addEventListener('click', (e) => {
            if (e.target === ov && ov.dataset.backdropClose === 'true') {
                ov.classList.remove('active');
            }
        });
    });
    document.querySelectorAll('[data-close-modal]').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-close-modal');
            const m = document.getElementById(id);
            if (m) m.classList.remove('active');
        });
    });

    /* BOOT */
    loadSave();
    syncSoundUI();
    elBtnSnap.classList.toggle('active', save.snapEnabled);
    resize();
    initLiveMenuMachine();
    requestAnimationFrame(frame);
})();