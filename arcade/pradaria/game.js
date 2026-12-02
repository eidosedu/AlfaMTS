/* ============================================================================
   REI DA PRADARIA — ARCADE ALFAMTS (100% OFFLINE • CANVAS 2D • WEB AUDIO)
   v1.0.1 • Fix de Spawn nos Portões • Desvio de Obstáculos • Drops Calibrados
   ============================================================================ */
(function () {
    'use strict';

    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    const W = 960;
    const H = 540;

    /* GRID DA ARENA (21x13 tiles de 36px = 756x468, centralizado em 960x540) */
    const TILE = 36;
    const COLS = 21;
    const ROWS = 13;
    const ARENA_X = Math.floor((W - COLS * TILE) / 2); // 102
    const ARENA_Y = 64;
    const ARENA_W = COLS * TILE;
    const ARENA_H = ROWS * TILE;

    window.addEventListener('contextmenu', e => e.preventDefault(), { capture: true });
    window.addEventListener('dragstart', e => e.preventDefault(), { capture: true });

    /* ========================================================================
       1. PONTE ALFAMTS (URL ?time= • ARCADE_TIME_UP • ARCADE_EXIT)
       ======================================================================== */
    const urlParams = new URLSearchParams(window.location.search);
    const rawSessionTime = parseInt(urlParams.get('time'), 10);
    let sessionTimeLeft = (!isNaN(rawSessionTime) && rawSessionTime > 0) ? rawSessionTime : null;
    let sessionTimeEnded = false;

    function exitToArcade() {
        AudioEngine.stopMusic();
        try {
            window.parent.postMessage({ type: 'ARCADE_EXIT' }, '*');
        } catch (e) {}
    }

    window.addEventListener('message', (e) => {
        if (e.data && e.data.type === 'ARCADE_TIME_UP') {
            triggerSessionTimeUp();
        }
    });

    function triggerSessionTimeUp() {
        sessionTimeEnded = true;
        gameState = 'TIME_UP';
        AudioEngine.stopMusic();
    }

    /* ========================================================================
       2. LUTHIERIA PROCEDURAL 8-BIT (WEB AUDIO API • SEM ARQUIVOS EXTERNOS)
       ======================================================================== */
    const AudioEngine = (function () {
        let actx = null;
        let muted = false;
        let musicTimer = null;
        let stepIdx = 0;

        const BASS_SEQ = [146.83, 220.00, 146.83, 220.00, 164.81, 246.94, 196.00, 220.00,
                          146.83, 220.00, 174.61, 220.00, 196.00, 164.81, 146.83, 110.00];
        const MEL_SEQ  = [587.33, 0, 659.25, 587.33, 493.88, 0, 440.00, 0,
                          587.33, 659.25, 698.46, 0, 659.25, 587.33, 440.00, 0];

        function ensure() {
            if (!actx) {
                const AC = window.AudioContext || window.webkitAudioContext;
                if (!AC) return null;
                actx = new AC();
            }
            if (actx.state === 'suspended') {
                actx.resume().catch(() => {});
            }
            return actx;
        }

        function tone(type, f1, f2, dur, vol, delay = 0) {
            if (muted) return;
            const c = ensure();
            if (!c) return;
            const t0 = c.currentTime + delay;
            const osc = c.createOscillator();
            const g = c.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(f1, t0);
            if (f2 !== f1) osc.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t0 + dur);
            g.gain.setValueAtTime(vol, t0);
            g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
            osc.connect(g);
            g.connect(c.destination);
            osc.start(t0);
            osc.stop(t0 + dur + 0.01);
        }

        function sfx(name) {
            if (muted) return;
            switch (name) {
                case 'shoot':
                    tone('square', 680, 190, 0.075, 0.09);
                    break;
                case 'hit':
                    tone('triangle', 260, 130, 0.06, 0.11);
                    break;
                case 'kill':
                    tone('sawtooth', 300, 90, 0.12, 0.1);
                    tone('square', 460, 620, 0.06, 0.06, 0.04);
                    break;
                case 'coin':
                    tone('square', 988, 988, 0.06, 0.09, 0);
                    tone('square', 1318, 1318, 0.12, 0.09, 0.06);
                    break;
                case 'powerup':
                    tone('square', 440, 440, 0.06, 0.09, 0);
                    tone('square', 554, 554, 0.06, 0.09, 0.06);
                    tone('square', 659, 659, 0.06, 0.09, 0.12);
                    tone('square', 880, 880, 0.14, 0.1, 0.18);
                    break;
                case 'buy':
                    tone('triangle', 523, 523, 0.07, 0.12, 0);
                    tone('triangle', 659, 659, 0.07, 0.12, 0.07);
                    tone('triangle', 1046, 1046, 0.15, 0.12, 0.14);
                    break;
                case 'hurt':
                    tone('sawtooth', 220, 75, 0.22, 0.15);
                    tone('square', 140, 60, 0.18, 0.1, 0.05);
                    break;
                case 'win':
                    [523, 659, 784, 1046].forEach((f, i) => tone('square', f, f, 0.13, 0.09, i * 0.09));
                    break;
                case 'boss':
                    [392, 493, 587, 784, 988].forEach((f, i) => tone('square', f, f, 0.15, 0.1, i * 0.09));
                    break;
            }
        }

        function startMusic() {
            if (musicTimer || muted) return;
            ensure();
            musicTimer = setInterval(() => {
                if (muted || gameState !== 'PLAYING') return;
                const b = BASS_SEQ[stepIdx % BASS_SEQ.length];
                const m = MEL_SEQ[stepIdx % MEL_SEQ.length];
                if (b > 0) tone('triangle', b, b * 0.98, 0.15, 0.045);
                if (m > 0) tone('square', m, m, 0.11, 0.022);
                stepIdx++;
            }, 190);
        }

        function stopMusic() {
            if (musicTimer) {
                clearInterval(musicTimer);
                musicTimer = null;
            }
        }

        function toggleMute() {
            muted = !muted;
            if (muted) stopMusic();
            else if (gameState === 'PLAYING') startMusic();
        }

        return {
            unlock: ensure,
            sfx,
            startMusic,
            stopMusic,
            toggleMute,
            isMuted: () => muted
        };
    })();

    /* ========================================================================
       3. SPRITES PIXEL ART PROCEDURAIS
       ======================================================================== */
    const SPRITES = {
        hero: [
            '..HHHHHH..',
            '.HHHHHHHH.',
            '..SSSSSS..',
            '..SEESES..',
            '..SSSSSS..',
            '.BBBBBBBB.',
            '.BCCCCCCB.',
            '..CCCCCC..',
            '..DD..DD..',
            '..KK..KK..'
        ],
        heroZombie: [
            '..GGGGGG..',
            '.GGGGGGGG.',
            '..GGGGGG..',
            '..GRRGRG..',
            '..GGGGGG..',
            '.DDDDDDDD.',
            '.DGGGGGGD.',
            '..GGGGGG..',
            '..DD..DD..',
            '..KK..KK..'
        ],
        orc: [
            '..GGGGGG..',
            '.GGGGGGGG.',
            '.GWWGGWWG.',
            '.GKKGGKKG.',
            '.GGGGGGGG.',
            '..GWWWWG..',
            '.BBBBBBBB.',
            '..BBBBBB..',
            '..GG..GG..'
        ],
        spikeWalk: [
            '...KKKK...',
            '.K.PPPP.K.',
            '..PPPPPP..',
            'KPPWPPWPPK',
            '.PPPPPPPP.',
            '..PPPPPP..',
            '.K.P..P.K.'
        ],
        spikeBall: [
            '...K..K...',
            '.K.PPPP.K.',
            '..PPKKPP..',
            'KPPKPPKPPK',
            '..PPKKPP..',
            '.K.PPPP.K.',
            '...K..K...'
        ],
        ogre: [
            '..OOOOOO..',
            '.OOOOOOOO.',
            'OOWWOOWWOO',
            'OOKKOOKKOO',
            'OOOOOOOOOO',
            '.OOWWWWOO.',
            'BBBBBBBBBB',
            '.BBBBBBBB.',
            '.OO....OO.',
            '.KK....KK.'
        ],
        mushroom: [
            '..RRRRRR..',
            '.RWRRRRWR.',
            'RRRRWWRRRR',
            'RRRRRRRRRR',
            '..SSSSSS..',
            '..SKSSKS..',
            '..SSSSSS..',
            '...S..S...'
        ],
        butterfly: [
            'PP......PP',
            'PPP.KK.PPP',
            'PPPPKKPPPP',
            '.PPYKKYPP.',
            '..P.KK.P..',
            '.PP.KK.PP.',
            'PP......PP'
        ],
        mummy: [
            '..WWWWWW..',
            '.WWGGGGWW.',
            '.WKWWWWKW.',
            '.WWWWWWWW.',
            '..WGGGGW..',
            '.WWWWWWWW.',
            '.WGGGGGGW.',
            '..WW..WW..',
            '..WW..WW..'
        ],
        gargoyle: [
            'DD..DD..DD',
            'DDD.DD.DDD',
            '.DDDRRDDD.',
            '..DDDDDD..',
            '.DDDDDDDD.',
            'DD.DDDD.DD',
            '...D..D...'
        ],
        bossOutlaw: [
            '.KKKKKKKK.',
            'KKKKKKKKKK',
            '..SSSSSS..',
            '.SRRSSRR..',
            '..SMMMMS..',
            '.RRRRRRRR.',
            'RRYYYYYYRR',
            '.RRRRRRRR.',
            '..KK..KK..',
            '..KK..KK..'
        ],
        bossFector: [
            '..PPPPPP..',
            '.PPPPPPPP.',
            '.PPRRRRPP.',
            '.PPYPPYPP.',
            '.PPPPPPPP.',
            'PPKKKKKKPP',
            'PPKPPPPKPP',
            '.PPPPPPPP.',
            '..PP..PP..'
        ],
        merchant: [
            '..BBBBBB..',
            '.BBBBBBBB.',
            '..SSSSSS..',
            '..SKSSKS..',
            '..SWWWWS..',
            '.YYYYYYYY.',
            '.YBBBBBBY.',
            '..BBBBBB..'
        ]
    };

    const PAL = {
        H: '#8B4513', S: '#F6C79B', E: '#111827', B: '#92400E', C: '#2563EB',
        D: '#334155', K: '#0F172A', G: '#4ADE80', W: '#FFFFFF', P: '#A855F7',
        O: '#EA580C', R: '#EF4444', Y: '#FACC15', M: '#1E293B'
    };

    function drawPixelSprite(grid, cx, cy, scale, palOverride = null) {
        const rows = grid.length;
        const cols = grid[0].length;
        const ox = Math.round(cx - (cols * scale) / 2);
        const oy = Math.round(cy - (rows * scale) / 2);
        for (let r = 0; r < rows; r++) {
            const line = grid[r];
            for (let c = 0; c < cols; c++) {
                const ch = line[c];
                if (ch === '.') continue;
                ctx.fillStyle = (palOverride && palOverride[ch]) ? palOverride[ch] : (PAL[ch] || '#FFFFFF');
                ctx.fillRect(ox + c * scale, oy + r * scale, scale, scale);
            }
        }
    }

    /* ========================================================================
       4. CONFIGURAÇÃO DOS 3 ESTÁGIOS, 10 ÁREAS E OBSTÁCULOS
       ======================================================================== */
    const AREAS = [
        { code: '1-1', stage: 1, name: 'Pradaria', waveTime: 36, boss: null, shopAfter: false },
        { code: '1-2', stage: 1, name: 'Pradaria', waveTime: 42, boss: null, shopAfter: true  },
        { code: '1-3', stage: 1, name: 'Pradaria', waveTime: 46, boss: null, shopAfter: false },
        { code: '1-4', stage: 1, name: 'Bandido do Rio', waveTime: 0, boss: 'OUTLAW', shopAfter: false },

        { code: '2-1', stage: 2, name: 'Floresta', waveTime: 44, boss: null, shopAfter: true  },
        { code: '2-2', stage: 2, name: 'Floresta', waveTime: 48, boss: null, shopAfter: false },
        { code: '2-3', stage: 2, name: 'Xerife Renegado', waveTime: 0, boss: 'SHERIFF', shopAfter: false },

        { code: '3-1', stage: 3, name: 'Cemitério', waveTime: 48, boss: null, shopAfter: true  },
        { code: '3-2', stage: 3, name: 'Cemitério', waveTime: 52, boss: null, shopAfter: false },
        { code: '3-3', stage: 3, name: 'Fector', waveTime: 0, boss: 'FECTOR', shopAfter: false }
    ];

    const STAGE_THEMES = {
        1: { ground: '#E6B86A', groundAlt: '#DCA95A', wall: '#8C5225', wallTop: '#B37039', obs: '#7C431C', obsHi: '#A8622E' },
        2: { ground: '#639C52', groundAlt: '#578F47', wall: '#2E5B27', wallTop: '#457E3B', obs: '#3F6E34', obsHi: '#5A8D4C' },
        3: { ground: '#5B556B', groundAlt: '#504A5F', wall: '#2B2738', wallTop: '#3E3950', obs: '#8D95A5', obsHi: '#B4BCCB' }
    };

    const POWERUP_META = {
        coffee:  { label: 'Café',         color: '#92400E', short: 'CAF' },
        mgun:    { label: 'Metralhadora', color: '#475569', short: 'MET' },
        shotgun: { label: 'Escopeta',     color: '#B45309', short: 'ESC' },
        wheel:   { label: 'Roda 8-Dir',   color: '#D97706', short: 'ROD' },
        badge:   { label: 'Xerife',       color: '#F59E0B', short: 'XER' },
        smoke:   { label: 'Fumaça',       color: '#64748B', short: 'FUM' },
        tomb:    { label: 'Lápide',       color: '#4F46E5', short: 'ZUM' },
        nuke:    { label: 'Bomba',        color: '#DC2626', short: 'BOM' }
    };

    /* ========================================================================
       5. ESTADO DO JOGO, ENTIDADES E CONTROLES HÍBRIDOS
       ======================================================================== */
    let gameState = 'TITLE'; // TITLE | PLAYING | SHOP | PAUSED | VICTORY | GAMEOVER | TIME_UP
    let areaIdx = 0;
    let obstacles = [];
    let enemies = [];
    let bullets = [];
    let enemyBullets = [];
    let drops = [];
    let particles = [];
    let floatTexts = [];
    let boss = null;
    let exitPortal = null;

    let waveTimer = 0;
    let waveDuration = 40;
    let spawnTimer = 0;
    let areaBannerTimer = 0;
    let areaClearDelay = 0;
    let screenShake = 0;
    let flashOverlay = 0;

    const player = {
        x: W / 2,
        y: ARENA_Y + ARENA_H / 2,
        r: 11,
        lives: 5,
        coins: 0,
        score: 0,
        invuln: 0,
        fireCd: 0,
        facingX: 0,
        facingY: 1,
        slotItem: null,
        upgrades: { boots: 0, gun: 0, ammo: 0 },
        buffs: { coffee: 0, mgun: 0, shotgun: 0, wheel: 0, zombie: 0 }
    };

    /* CONTROLES TECLADO */
    const keys = {};
    window.addEventListener('keydown', (e) => {
        AudioEngine.unlock();
        const k = e.key.toLowerCase();
        keys[k] = true;

        if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) {
            e.preventDefault();
        }
        if (k === 'p') {
            if (gameState === 'PLAYING') { gameState = 'PAUSED'; AudioEngine.stopMusic(); }
            else if (gameState === 'PAUSED') { gameState = 'PLAYING'; AudioEngine.startMusic(); }
        }
        if (gameState === 'TITLE' && (k === 'enter' || k === ' ')) {
            startNewRun();
        } else if ((gameState === 'GAMEOVER' || gameState === 'VICTORY') && (k === 'enter' || k === ' ')) {
            startNewRun();
        } else if (gameState === 'PLAYING' && k === ' ') {
            activateStoredPowerUp();
        } else if (gameState === 'SHOP') {
            if (k === '1') buyShopItem(0);
            else if (k === '2') buyShopItem(1);
            else if (k === '3') buyShopItem(2);
            else if (k === 'enter' || k === ' ') leaveShop();
        }
    });

    window.addEventListener('keyup', (e) => {
        keys[e.key.toLowerCase()] = false;
    });

    /* CONTROLES TOUCH: JOYSTICKS FLUTUANTES + TIRO ASSISTIDO */
    const moveStick = { id: null, ox: 0, oy: 0, cx: 0, cy: 0, dx: 0, dy: 0 };
    const aimStick  = { id: null, ox: 0, oy: 0, cx: 0, cy: 0, dx: 0, dy: 0, held: false, autoTarget: null };

    const UI_RECTS = {
        exitBtn:    { x: W - 46, y: 10, w: 36, h: 36 },
        muteBtn:    { x: W - 90, y: 10, w: 36, h: 36 },
        pauseBtn:   { x: W - 134, y: 10, w: 36, h: 36 },
        slotBtn:    { x: 14, y: 8, w: 46, h: 42 },
        bigItemBtn: { x: W - 96, y: H - 186, w: 78, h: 78 },
        titleStart: { x: W / 2 - 130, y: 360, w: 260, h: 62 },
        endRetry:   { x: W / 2 - 140, y: 360, w: 280, h: 60 },
        timeExit:   { x: W / 2 - 140, y: 350, w: 280, h: 60 },
        pauseResume:{ x: W / 2 - 120, y: 265, w: 240, h: 54 },
        pauseExit:  { x: W / 2 - 120, y: 335, w: 240, h: 50 },
        shopStalls: [
            { x: 165, y: 215, w: 190, h: 175 },
            { x: 385, y: 215, w: 190, h: 175 },
            { x: 605, y: 215, w: 190, h: 175 }
        ],
        shopNext:   { x: W / 2 - 120, y: 425, w: 240, h: 56 }
    };

    function ptInRect(px, py, r) {
        return px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h;
    }

    function toCanvasCoords(e) {
        const rect = canvas.getBoundingClientRect();
        return {
            x: (e.clientX - rect.left) * (W / rect.width),
            y: (e.clientY - rect.top) * (H / rect.height)
        };
    }

    canvas.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        AudioEngine.unlock();
        const pt = toCanvasCoords(e);

        if (ptInRect(pt.x, pt.y, UI_RECTS.exitBtn)) {
            exitToArcade();
            return;
        }
        if (ptInRect(pt.x, pt.y, UI_RECTS.muteBtn)) {
            AudioEngine.toggleMute();
            return;
        }
        if (gameState === 'PLAYING' && ptInRect(pt.x, pt.y, UI_RECTS.pauseBtn)) {
            gameState = 'PAUSED';
            AudioEngine.stopMusic();
            return;
        }

        if (gameState === 'TITLE') {
            if (ptInRect(pt.x, pt.y, UI_RECTS.titleStart)) startNewRun();
            return;
        }
        if (gameState === 'TIME_UP') {
            if (ptInRect(pt.x, pt.y, UI_RECTS.timeExit)) exitToArcade();
            return;
        }
        if (gameState === 'PAUSED') {
            if (ptInRect(pt.x, pt.y, UI_RECTS.pauseResume)) {
                gameState = 'PLAYING';
                AudioEngine.startMusic();
            } else if (ptInRect(pt.x, pt.y, UI_RECTS.pauseExit)) {
                exitToArcade();
            }
            return;
        }
        if (gameState === 'GAMEOVER' || gameState === 'VICTORY') {
            if (ptInRect(pt.x, pt.y, UI_RECTS.endRetry)) startNewRun();
            return;
        }
        if (gameState === 'SHOP') {
            for (let i = 0; i < 3; i++) {
                if (ptInRect(pt.x, pt.y, UI_RECTS.shopStalls[i])) {
                    buyShopItem(i);
                    return;
                }
            }
            if (ptInRect(pt.x, pt.y, UI_RECTS.shopNext)) leaveShop();
            return;
        }

        if (gameState === 'PLAYING') {
            if (ptInRect(pt.x, pt.y, UI_RECTS.slotBtn) || (player.slotItem && ptInRect(pt.x, pt.y, UI_RECTS.bigItemBtn))) {
                activateStoredPowerUp();
                return;
            }
            if (pt.x < W * 0.5 && moveStick.id === null) {
                moveStick.id = e.pointerId;
                moveStick.ox = pt.x;
                moveStick.oy = pt.y;
                moveStick.cx = pt.x;
                moveStick.cy = pt.y;
                moveStick.dx = 0;
                moveStick.dy = 0;
                try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
            } else if (pt.x >= W * 0.5 && aimStick.id === null) {
                aimStick.id = e.pointerId;
                aimStick.ox = pt.x;
                aimStick.oy = pt.y;
                aimStick.cx = pt.x;
                aimStick.cy = pt.y;
                aimStick.dx = 0;
                aimStick.dy = 0;
                aimStick.held = true;
                try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
            }
        }
    });

    canvas.addEventListener('pointermove', (e) => {
        if (moveStick.id !== e.pointerId && aimStick.id !== e.pointerId) return;
        const pt = toCanvasCoords(e);
        const maxR = 54;

        if (moveStick.id === e.pointerId) {
            const vx = pt.x - moveStick.ox;
            const vy = pt.y - moveStick.oy;
            const dist = Math.hypot(vx, vy);
            if (dist > 8) {
                const clamped = Math.min(dist, maxR);
                moveStick.cx = moveStick.ox + (vx / dist) * clamped;
                moveStick.cy = moveStick.oy + (vy / dist) * clamped;
                const ang = Math.round(Math.atan2(vy, vx) / (Math.PI / 4)) * (Math.PI / 4);
                moveStick.dx = Math.cos(ang);
                moveStick.dy = Math.sin(ang);
            } else {
                moveStick.cx = pt.x;
                moveStick.cy = pt.y;
                moveStick.dx = 0;
                moveStick.dy = 0;
            }
        }

        if (aimStick.id === e.pointerId) {
            const vx = pt.x - aimStick.ox;
            const vy = pt.y - aimStick.oy;
            const dist = Math.hypot(vx, vy);
            if (dist > 14) {
                const clamped = Math.min(dist, maxR);
                aimStick.cx = aimStick.ox + (vx / dist) * clamped;
                aimStick.cy = aimStick.oy + (vy / dist) * clamped;
                const ang = Math.round(Math.atan2(vy, vx) / (Math.PI / 4)) * (Math.PI / 4);
                aimStick.dx = Math.cos(ang);
                aimStick.dy = Math.sin(ang);
            } else {
                aimStick.cx = pt.x;
                aimStick.cy = pt.y;
                aimStick.dx = 0;
                aimStick.dy = 0;
            }
        }
    });

    function releasePointer(e) {
        if (moveStick.id === e.pointerId) {
            moveStick.id = null;
            moveStick.dx = 0;
            moveStick.dy = 0;
        }
        if (aimStick.id === e.pointerId) {
            aimStick.id = null;
            aimStick.dx = 0;
            aimStick.dy = 0;
            aimStick.held = false;
            aimStick.autoTarget = null;
        }
    }
    canvas.addEventListener('pointerup', releasePointer);
    canvas.addEventListener('pointercancel', releasePointer);

    /* ========================================================================
       6. GERAÇÃO DE ARENAS, OBSTÁCULOS E CHEFES
       ======================================================================== */
    function isSpawnCorridor(gx, gy) {
        if (gx >= 8 && gx <= 12 && (gy <= 2 || gy >= ROWS - 3)) return true;
        if (gy >= 4 && gy <= 8 && (gx <= 2 || gx >= COLS - 3)) return true;
        if (gx >= 9 && gx <= 11 && gy >= 5 && gy <= 7) return true;
        return false;
    }

    function addObstacle(gx, gy, kind) {
        obstacles.push({
            gx, gy,
            x: ARENA_X + gx * TILE,
            y: ARENA_Y + gy * TILE,
            w: TILE,
            h: TILE,
            kind
        });
    }

    function buildAreaLayout(area) {
        obstacles = [];
        enemies = [];
        bullets = [];
        enemyBullets = [];
        drops = [];
        particles = [];
        boss = null;
        exitPortal = null;
        areaClearDelay = 0;

        player.x = ARENA_X + Math.floor(COLS / 2) * TILE + TILE / 2;
        player.y = ARENA_Y + Math.floor(ROWS / 2) * TILE + TILE / 2;
        if (area.boss) {
            player.y = ARENA_Y + (ROWS - 3) * TILE + TILE / 2;
        }

        if (area.boss === 'OUTLAW' || area.boss === 'SHERIFF') {
            for (let gx = 4; gx <= 16; gx++) {
                if (gx === 10 || gx === 9 || gx === 11) continue;
                addObstacle(gx, 4, 'barricade');
            }
            addObstacle(5, 8, 'fence');
            addObstacle(6, 8, 'fence');
            addObstacle(14, 8, 'fence');
            addObstacle(15, 8, 'fence');

            const isSheriff = area.boss === 'SHERIFF';
            boss = {
                type: area.boss,
                name: isSheriff ? 'XERIFE RENEGADO' : 'BANDIDO DO RIO',
                x: ARENA_X + 10.5 * TILE,
                y: ARENA_Y + 2.4 * TILE,
                r: 20,
                hp: isSheriff ? 65 : 42,
                maxHp: isSheriff ? 65 : 42,
                vx: isSheriff ? 135 : 95,
                state: 'PATROL',
                stateTimer: 1.5,
                fireTimer: 0.6,
                hitFlash: 0
            };
        } else if (area.boss === 'FECTOR') {
            [[5, 4], [15, 4], [5, 8], [15, 8]].forEach(([gx, gy]) => addObstacle(gx, gy, 'tomb'));
            boss = {
                type: 'FECTOR',
                name: 'FECTOR — REI SOMBRIO',
                x: ARENA_X + 10.5 * TILE,
                y: ARENA_Y + 2.5 * TILE,
                r: 22,
                hp: 95,
                maxHp: 95,
                vx: 0,
                state: 'CAST',
                stateTimer: 2.2,
                fireTimer: 0.7,
                summonTimer: 4.5,
                hitFlash: 0
            };
        } else if (area.stage === 1) {
            const layout = area.code === '1-1'
                ? [[5, 4], [6, 4], [14, 4], [15, 4], [5, 8], [6, 8], [14, 8], [15, 8]]
                : (area.code === '1-2'
                    ? [[4, 3], [4, 4], [16, 3], [16, 4], [4, 8], [4, 9], [16, 8], [16, 9], [7, 6], [13, 6]]
                    : [[6, 3], [7, 3], [13, 3], [14, 3], [6, 9], [7, 9], [13, 9], [14, 9], [4, 6], [16, 6]]);
            layout.forEach(([gx, gy]) => addObstacle(gx, gy, 'fence'));
        } else if (area.stage === 2) {
            for (let gx = 1; gx < COLS - 1; gx++) {
                if ((gx >= 5 && gx <= 6) || (gx >= 14 && gx <= 15)) continue;
                if (area.code === '2-1' && gx >= 9 && gx <= 11) continue;
                addObstacle(gx, 6, 'water');
            }
            [[4, 3], [16, 3], [4, 9], [16, 9]].forEach(([gx, gy]) => addObstacle(gx, gy, 'tree'));
            player.y = ARENA_Y + 9.5 * TILE;
        } else if (area.stage === 3) {
            const tombs = area.code === '3-1'
                ? [[4, 3], [7, 3], [13, 3], [16, 3], [4, 9], [7, 9], [13, 9], [16, 9], [6, 6], [14, 6]]
                : [[3, 3], [6, 4], [14, 4], [17, 3], [3, 9], [6, 8], [14, 8], [17, 9], [8, 6], [12, 6]];
            tombs.forEach(([gx, gy]) => addObstacle(gx, gy, 'tomb'));
        }

        waveDuration = area.waveTime;
        waveTimer = area.waveTime;
        spawnTimer = 0.5;
        areaBannerTimer = 2.0;
    }

    function startNewRun() {
        areaIdx = 0;
        player.lives = 5;
        player.coins = 0;
        player.score = 0;
        player.invuln = 0;
        player.slotItem = null;
        player.upgrades = { boots: 0, gun: 0, ammo: 0 };
        player.buffs = { coffee: 0, mgun: 0, shotgun: 0, wheel: 0, zombie: 0 };
        gameState = 'PLAYING';
        buildAreaLayout(AREAS[areaIdx]);
        AudioEngine.startMusic();
    }

    /* ========================================================================
       7. LOJA DO MERCADOR (BOTAS, REVÓLVER, MUNIÇÃO / VIDA EXTRA)
       ======================================================================== */
    function getShopOffers() {
        const bLvl = player.upgrades.boots;
        const gLvl = player.upgrades.gun;
        const aLvl = player.upgrades.ammo;

        const bootsCosts = [8, 18];
        const gunCosts   = [10, 20, 30];
        const ammoCosts  = [15, 30, 45];

        const o1 = bLvl < 2
            ? { id: 'boots', title: 'BOTAS VELOZES', desc: '+Velocidade', level: bLvl + 1, cost: bootsCosts[bLvl], maxed: false, color: '#D97706' }
            : { id: 'boots', title: 'BOTAS MÁX.', desc: 'Nível Máximo', level: 2, cost: 0, maxed: true, color: '#64748B' };

        const o2 = gLvl < 3
            ? { id: 'gun', title: 'REVÓLVER ÁGIL', desc: '+Cadência de Tiro', level: gLvl + 1, cost: gunCosts[gLvl], maxed: false, color: '#2563EB' }
            : { id: 'gun', title: 'REVÓLVER MÁX.', desc: 'Nível Máximo', level: 3, cost: 0, maxed: true, color: '#64748B' };

        const o3 = aLvl < 3
            ? { id: 'ammo', title: 'MUNIÇÃO FORTE', desc: `Dano ${aLvl + 2} + Perfura`, level: aLvl + 1, cost: ammoCosts[aLvl], maxed: false, color: '#DC2626' }
            : { id: 'life', title: 'VIDA EXTRA', desc: '+1 Coração', level: 1, cost: 10, maxed: false, color: '#16A34A' };

        return [o1, o2, o3];
    }

    function buyShopItem(idx) {
        const offers = getShopOffers();
        const item = offers[idx];
        if (!item || item.maxed || player.coins < item.cost) return;

        player.coins -= item.cost;
        if (item.id === 'boots') player.upgrades.boots++;
        else if (item.id === 'gun') player.upgrades.gun++;
        else if (item.id === 'ammo') player.upgrades.ammo++;
        else if (item.id === 'life') player.lives = Math.min(9, player.lives + 1);

        AudioEngine.sfx('buy');
        addFloatText(W / 2, 170, `COMPROU: ${item.title}!`, '#FACC15');
    }

    function leaveShop() {
        areaIdx++;
        if (areaIdx >= AREAS.length) {
            gameState = 'VICTORY';
            AudioEngine.sfx('boss');
            return;
        }
        gameState = 'PLAYING';
        buildAreaLayout(AREAS[areaIdx]);
        AudioEngine.startMusic();
    }

    /* ========================================================================
       8. POWER-UPS, DROPS E PARTÍCULAS
       ======================================================================== */
    function addFloatText(x, y, text, color = '#FFFFFF') {
        floatTexts.push({ x, y, text, color, life: 1.1 });
    }

    function spawnParticles(x, y, color, count = 8) {
        for (let i = 0; i < count; i++) {
            const ang = Math.random() * Math.PI * 2;
            const spd = 40 + Math.random() * 120;
            particles.push({
                x, y,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd,
                size: 3 + Math.random() * 4,
                color,
                life: 0.3 + Math.random() * 0.25
            });
        }
    }

    function activatePowerUpEffect(type) {
        AudioEngine.sfx('powerup');
        const meta = POWERUP_META[type];
        if (meta) addFloatText(player.x, player.y - 24, meta.label.toUpperCase() + '!', '#FACC15');

        switch (type) {
            case 'coffee':
                player.buffs.coffee = Math.max(player.buffs.coffee, 14);
                break;
            case 'mgun':
                player.buffs.mgun = Math.max(player.buffs.mgun, 12);
                break;
            case 'shotgun':
                player.buffs.shotgun = Math.max(player.buffs.shotgun, 12);
                break;
            case 'wheel':
                player.buffs.wheel = Math.max(player.buffs.wheel, 12);
                break;
            case 'badge':
                player.buffs.coffee  = Math.max(player.buffs.coffee, 14);
                player.buffs.mgun    = Math.max(player.buffs.mgun, 14);
                player.buffs.shotgun = Math.max(player.buffs.shotgun, 14);
                break;
            case 'smoke':
                player.x = ARENA_X + Math.floor(COLS / 2) * TILE + TILE / 2;
                player.y = ARENA_Y + Math.floor(ROWS / 2) * TILE + TILE / 2;
                player.invuln = Math.max(player.invuln, 1.2);
                spawnParticles(player.x, player.y, '#CBD5E1', 18);
                enemies.forEach(en => { en.stun = Math.max(en.stun || 0, 4.0); });
                break;
            case 'tomb':
                player.buffs.zombie = Math.max(player.buffs.zombie, 8);
                spawnParticles(player.x, player.y, '#4ADE80', 16);
                break;
            case 'nuke':
                flashOverlay = 0.7;
                screenShake = 0.35;
                for (let i = enemies.length - 1; i >= 0; i--) {
                    const en = enemies[i];
                    spawnParticles(en.x, en.y, '#F97316', 10);
                    player.score += 20;
                    maybeSpawnDrop(en.x, en.y, 0.35);
                    enemies.splice(i, 1);
                }
                break;
        }
    }

    function activateStoredPowerUp() {
        if (!player.slotItem) return;
        const item = player.slotItem;
        player.slotItem = null;
        activatePowerUpEffect(item);
    }

    function maybeSpawnDrop(x, y, forceChance = null) {
        const roll = Math.random();
        const chance = forceChance !== null ? forceChance : 0.42;
        if (roll > chance) return;

        // Mantém o drop sempre dentro da área acessível da arena
        const safeX = Math.max(ARENA_X + TILE + 18, Math.min(ARENA_X + ARENA_W - TILE - 18, x));
        const safeY = Math.max(ARENA_Y + TILE + 18, Math.min(ARENA_Y + ARENA_H - TILE - 18, y));

        const r2 = Math.random();
        let kind = 'coin1';
        if (r2 < 0.46) kind = 'coin1';
        else if (r2 < 0.62) kind = 'coin5';
        else if (r2 < 0.69) kind = 'life';
        else {
            const pList = ['coffee', 'mgun', 'shotgun', 'wheel', 'badge', 'smoke', 'tomb', 'nuke'];
            kind = pList[Math.floor(Math.random() * pList.length)];
        }
        drops.push({ x: safeX, y: safeY, kind, life: 12.0, bob: Math.random() * 6 });
    }

    /* ========================================================================
       9. COLISÕES E MOVIMENTO (COM PASSAGEM PELOS PORTÕES E DESVIO LATERAL)
       ======================================================================== */
    function circleRectOverlap(cx, cy, cr, rx, ry, rw, rh) {
        const nx = Math.max(rx, Math.min(cx, rx + rw));
        const ny = Math.max(ry, Math.min(cy, ry + rh));
        const dx = cx - nx;
        const dy = cy - ny;
        return (dx * dx + dy * dy) < (cr * cr);
    }

    function isInsideInnerArena(x, y, r) {
        return (
            x >= ARENA_X + TILE + r &&
            x <= ARENA_X + (COLS - 1) * TILE - r &&
            y >= ARENA_Y + TILE + r &&
            y <= ARENA_Y + (ROWS - 1) * TILE - r
        );
    }

    function collidesSolid(x, y, r, isFlying = false, isBullet = false, ignoreOuterWalls = false) {
        if (!ignoreOuterWalls) {
            const minX = ARENA_X + TILE + r;
            const maxX = ARENA_X + (COLS - 1) * TILE - r;
            const minY = ARENA_Y + TILE + r;
            const maxY = ARENA_Y + (ROWS - 1) * TILE - r;
            if (x < minX || x > maxX || y < minY || y > maxY) return true;
        }

        if (isFlying) return false;
        for (let i = 0; i < obstacles.length; i++) {
            const ob = obstacles[i];
            if (isBullet && ob.kind === 'water') continue;
            if (circleRectOverlap(x, y, r, ob.x, ob.y, ob.w, ob.h)) return true;
        }
        return false;
    }

    function moveWithSlide(ent, dx, dy, isFlying = false, ignoreOuterWalls = false) {
        let movedX = false;
        let movedY = false;
        if (dx !== 0 && !collidesSolid(ent.x + dx, ent.y, ent.r, isFlying, false, ignoreOuterWalls)) {
            ent.x += dx;
            movedX = true;
        }
        if (dy !== 0 && !collidesSolid(ent.x, ent.y + dy, ent.r, isFlying, false, ignoreOuterWalls)) {
            ent.y += dy;
            movedY = true;
        }
        return { movedX, movedY };
    }

    /* ========================================================================
       10. SPAWN DE INIMIGOS E COMPORTAMENTO
       ======================================================================== */
    function getSpawnPosition(flying = false) {
        if (flying) {
            const side = Math.floor(Math.random() * 4);
            if (side === 0) return { x: ARENA_X + TILE + 18 + Math.random() * (ARENA_W - 2 * TILE - 36), y: ARENA_Y + 14, dirX: 0, dirY: 1 };
            if (side === 1) return { x: ARENA_X + TILE + 18 + Math.random() * (ARENA_W - 2 * TILE - 36), y: ARENA_Y + ARENA_H - 14, dirX: 0, dirY: -1 };
            if (side === 2) return { x: ARENA_X + 14, y: ARENA_Y + TILE + 18 + Math.random() * (ARENA_H - 2 * TILE - 36), dirX: 1, dirY: 0 };
            return { x: ARENA_X + ARENA_W - 14, y: ARENA_Y + TILE + 18 + Math.random() * (ARENA_H - 2 * TILE - 36), dirX: -1, dirY: 0 };
        }
        const gate = Math.floor(Math.random() * 4);
        const offset = (Math.random() - 0.5) * (TILE * 1.1);
        if (gate === 0) return { x: ARENA_X + 10.5 * TILE + offset, y: ARENA_Y + TILE * 0.55, dirX: 0, dirY: 1 };
        if (gate === 1) return { x: ARENA_X + 10.5 * TILE + offset, y: ARENA_Y + ARENA_H - TILE * 0.55, dirX: 0, dirY: -1 };
        if (gate === 2) return { x: ARENA_X + TILE * 0.55, y: ARENA_Y + 6.5 * TILE + offset, dirX: 1, dirY: 0 };
        return { x: ARENA_X + ARENA_W - TILE * 0.55, y: ARENA_Y + 6.5 * TILE + offset, dirX: -1, dirY: 0 };
    }

    function spawnEnemy(stage, forcedType = null) {
        let type = forcedType;
        if (!type) {
            const r = Math.random();
            if (stage === 1) {
                if (r < 0.56) type = 'orc';
                else if (r < 0.80) type = 'spike';
                else type = 'ogre';
            } else if (stage === 2) {
                if (r < 0.30) type = 'orc';
                else if (r < 0.58) type = 'mushroom';
                else if (r < 0.82) type = 'butterfly';
                else type = 'ogre';
            } else {
                if (r < 0.34) type = 'mummy';
                else if (r < 0.66) type = 'gargoyle';
                else if (r < 0.84) type = 'mushroom';
                else type = 'spike';
            }
        }

        const flying = (type === 'butterfly' || type === 'gargoyle');
        const pos = getSpawnPosition(flying);

        const stats = {
            orc:       { hp: 1, spd: 68,  r: 13 },
            spike:     { hp: 2, spd: 76,  r: 13 },
            ogre:      { hp: 3, spd: 54,  r: 16 },
            mushroom:  { hp: 2, spd: 122, r: 12 },
            butterfly: { hp: 1, spd: 96,  r: 11 },
            mummy:     { hp: 6, spd: 52,  r: 14 },
            gargoyle:  { hp: 3, spd: 112, r: 13 }
        }[type];

        enemies.push({
            type,
            x: pos.x,
            y: pos.y,
            r: stats.r,
            hp: stats.hp,
            maxHp: stats.hp,
            spd: stats.spd,
            flying,
            entering: true,
            enterDirX: pos.dirX,
            enterDirY: pos.dirY,
            steerDir: Math.random() < 0.5 ? 1 : -1,
            fortified: false,
            fortifyTimer: 2.5 + Math.random() * 4.5,
            stun: 0,
            hitFlash: 0
        });
    }

    function firePlayerWeapon(dirX, dirY) {
        const baseCd = [0.32, 0.25, 0.20, 0.16][player.upgrades.gun] || 0.32;
        const cd = player.buffs.mgun > 0 ? baseCd * 0.5 : baseCd;
        player.fireCd = cd;

        const dmg = 1 + player.upgrades.ammo;
        const spd = 470;
        const baseAng = Math.atan2(dirY, dirX);
        const angles = [];

        if (player.buffs.wheel > 0) {
            for (let i = 0; i < 8; i++) angles.push(i * (Math.PI / 4));
        } else if (player.buffs.shotgun > 0) {
            angles.push(baseAng - 0.24, baseAng, baseAng + 0.24);
        } else {
            angles.push(baseAng);
        }

        angles.forEach(ang => {
            bullets.push({
                x: player.x + Math.cos(ang) * 12,
                y: player.y + Math.sin(ang) * 12,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd,
                r: dmg >= 3 ? 6 : 5,
                dmg,
                pierce: dmg >= 2,
                hitSet: new Set()
            });
        });

        player.facingX = dirX;
        player.facingY = dirY;
        AudioEngine.sfx('shoot');
    }

    function hurtPlayer() {
        if (player.invuln > 0 || player.buffs.zombie > 0) return;
        player.lives--;
        player.invuln = 1.8;
        screenShake = 0.28;
        flashOverlay = 0.4;
        AudioEngine.sfx('hurt');
        spawnParticles(player.x, player.y, '#EF4444', 14);

        enemies.forEach(en => {
            const dx = en.x - player.x;
            const dy = en.y - player.y;
            const dist = Math.hypot(dx, dy) || 1;
            if (dist < 160 && !en.fortified && !en.entering) {
                const push = (160 - dist) * 0.9;
                moveWithSlide(en, (dx / dist) * push, (dy / dist) * push, en.flying, false);
            }
        });

        if (player.lives <= 0) {
            gameState = 'GAMEOVER';
            AudioEngine.stopMusic();
        }
    }

    function findNearestEnemyForAutoAim() {
        let best = null;
        let bestD = Infinity;

        if (boss && boss.hp > 0) {
            best = boss;
            bestD = Math.hypot(boss.x - player.x, boss.y - player.y);
        }
        for (let i = 0; i < enemies.length; i++) {
            const en = enemies[i];
            const d = Math.hypot(en.x - player.x, en.y - player.y);
            if (d < bestD) {
                bestD = d;
                best = en;
            }
        }
        return best;
    }

    /* ========================================================================
       11. LOOP PRINCIPAL DE ATUALIZAÇÃO (UPDATE)
       ======================================================================== */
    function update(dt) {
        if (sessionTimeLeft !== null && !sessionTimeEnded && (gameState === 'PLAYING' || gameState === 'SHOP')) {
            sessionTimeLeft -= dt;
            if (sessionTimeLeft <= 0) {
                sessionTimeLeft = 0;
                triggerSessionTimeUp();
                return;
            }
        }

        if (gameState !== 'PLAYING') return;

        const area = AREAS[areaIdx];
        if (areaBannerTimer > 0) areaBannerTimer -= dt;
        if (screenShake > 0) screenShake = Math.max(0, screenShake - dt);
        if (flashOverlay > 0) flashOverlay = Math.max(0, flashOverlay - dt * 2.2);
        if (player.invuln > 0) player.invuln = Math.max(0, player.invuln - dt);
        if (player.fireCd > 0) player.fireCd = Math.max(0, player.fireCd - dt);

        Object.keys(player.buffs).forEach(k => {
            if (player.buffs[k] > 0) player.buffs[k] = Math.max(0, player.buffs[k] - dt);
        });

        // 1. Movimento do jogador
        let mx = 0, my = 0;
        if (keys['w']) my -= 1;
        if (keys['s']) my += 1;
        if (keys['a']) mx -= 1;
        if (keys['d']) mx += 1;
        if (mx === 0 && my === 0 && moveStick.id !== null) {
            mx = moveStick.dx;
            my = moveStick.dy;
        }
        if (mx !== 0 || my !== 0) {
            const len = Math.hypot(mx, my) || 1;
            const bootMult = [1.0, 1.18, 1.36][player.upgrades.boots] || 1.0;
            const coffeeMult = player.buffs.coffee > 0 ? 1.4 : 1.0;
            const zombMult = player.buffs.zombie > 0 ? 1.35 : 1.0;
            const speed = 175 * bootMult * coffeeMult * zombMult;
            moveWithSlide(player, (mx / len) * speed * dt, (my / len) * speed * dt, false, false);
            if (!aimStick.held) {
                player.facingX = mx / len;
                player.facingY = my / len;
            }
        }

        // 2. Mira e Tiro
        let ax = 0, ay = 0;
        if (keys['arrowup']) ay -= 1;
        if (keys['arrowdown']) ay += 1;
        if (keys['arrowleft']) ax -= 1;
        if (keys['arrowright']) ax += 1;

        aimStick.autoTarget = null;
        if (ax === 0 && ay === 0 && aimStick.held) {
            if (aimStick.dx !== 0 || aimStick.dy !== 0) {
                ax = aimStick.dx;
                ay = aimStick.dy;
            } else {
                const tgt = findNearestEnemyForAutoAim();
                if (tgt) {
                    aimStick.autoTarget = tgt;
                    const dx = tgt.x - player.x;
                    const dy = tgt.y - player.y;
                    const d = Math.hypot(dx, dy) || 1;
                    ax = dx / d;
                    ay = dy / d;
                } else {
                    ax = player.facingX || 0;
                    ay = player.facingY || 1;
                }
            }
        }

        if ((ax !== 0 || ay !== 0) && player.fireCd <= 0 && player.buffs.zombie <= 0) {
            const alen = Math.hypot(ax, ay) || 1;
            firePlayerWeapon(ax / alen, ay / alen);
        }

        // 3. Cronômetro de onda e Spawns
        if (!area.boss) {
            if (waveTimer > 0) {
                waveTimer -= dt;
                spawnTimer -= dt;
                if (spawnTimer <= 0) {
                    const maxEn = 12 + areaIdx * 2;
                    if (enemies.length < maxEn) {
                        spawnEnemy(area.stage);
                        if (Math.random() < 0.28 + areaIdx * 0.04) spawnEnemy(area.stage);
                    }
                    spawnTimer = Math.max(0.75, 1.65 - areaIdx * 0.09);
                }
                if (waveTimer <= 0) {
                    waveTimer = 0;
                    enemies.forEach(en => {
                        if (en.type === 'spike' && en.fortified && en.hp > 1) en.hp = 1;
                    });
                }
            } else if (enemies.length === 0) {
                areaClearDelay += dt;
                if (areaClearDelay >= 1.0) {
                    AudioEngine.sfx('win');
                    if (area.shopAfter) {
                        gameState = 'SHOP';
                    } else {
                        areaIdx++;
                        buildAreaLayout(AREAS[areaIdx]);
                    }
                    return;
                }
            }
        }

        // 4. Atualização do Chefe
        if (boss) {
            if (boss.hitFlash > 0) boss.hitFlash -= dt;
            updateBoss(dt);
        }

        if (exitPortal) {
            exitPortal.pulse += dt * 4;
            if (Math.hypot(player.x - exitPortal.x, player.y - exitPortal.y) < 32) {
                areaIdx++;
                if (areaIdx >= AREAS.length) {
                    gameState = 'VICTORY';
                    AudioEngine.sfx('boss');
                } else {
                    buildAreaLayout(AREAS[areaIdx]);
                }
                return;
            }
        }

        // 5. Atualização de Inimigos (com entrada livre nos portões + desvio de obstáculos)
        for (let i = enemies.length - 1; i >= 0; i--) {
            const en = enemies[i];
            if (en.hitFlash > 0) en.hitFlash -= dt;
            if (en.stun > 0) {
                en.stun -= dt;
                continue;
            }

            if (en.entering) {
                en.x += en.enterDirX * en.spd * dt;
                en.y += en.enterDirY * en.spd * dt;
                if (isInsideInnerArena(en.x, en.y, en.r + 2)) {
                    en.entering = false;
                }
            } else {
                if (en.type === 'spike' && !en.fortified) {
                    en.fortifyTimer -= dt;
                    if (en.fortifyTimer <= 0) {
                        const gx = Math.floor((en.x - ARENA_X) / TILE);
                        const gy = Math.floor((en.y - ARENA_Y) / TILE);
                        if (!isSpawnCorridor(gx, gy) && gx >= 2 && gx <= COLS - 3 && gy >= 2 && gy <= ROWS - 3) {
                            en.fortified = true;
                            en.hp = waveTimer > 0 ? 6 : 1;
                            en.maxHp = 6;
                            spawnParticles(en.x, en.y, '#A855F7', 6);
                        } else {
                            en.fortifyTimer = 1.5;
                        }
                    }
                }

                if (!en.fortified) {
                    const dx = player.x - en.x;
                    const dy = player.y - en.y;
                    const dist = Math.hypot(dx, dy) || 1;
                    const stepX = (dx / dist) * en.spd * dt;
                    const stepY = (dy / dist) * en.spd * dt;
                    const res = moveWithSlide(en, stepX, stepY, en.flying, false);

                    // Desvio lateral se estiver bloqueado por cerca, lápide ou rio
                    if (!en.flying && !res.movedX && Math.abs(dx) > 6) {
                        const altY = moveWithSlide(en, 0, en.steerDir * en.spd * dt, false, false);
                        if (!altY.movedY) en.steerDir *= -1;
                    } else if (!en.flying && !res.movedY && Math.abs(dy) > 6) {
                        const altX = moveWithSlide(en, en.steerDir * en.spd * dt, 0, false, false);
                        if (!altX.movedX) en.steerDir *= -1;
                    }
                }
            }

            // Ogro destrói Bolas de Espinhos ao encostar
            if (en.type === 'ogre') {
                for (let j = enemies.length - 1; j >= 0; j--) {
                    if (i === j) continue;
                    const other = enemies[j];
                    if (other && other.type === 'spike' && Math.hypot(en.x - other.x, en.y - other.y) < en.r + other.r) {
                        spawnParticles(other.x, other.y, '#A855F7', 8);
                        enemies.splice(j, 1);
                        if (j < i) i--;
                    }
                }
            }

            // Colisão com o Jogador
            if (Math.hypot(player.x - en.x, player.y - en.y) < player.r + en.r) {
                if (player.buffs.zombie > 0) {
                    spawnParticles(en.x, en.y, '#4ADE80', 10);
                    AudioEngine.sfx('kill');
                    player.score += 25;
                    maybeSpawnDrop(en.x, en.y);
                    enemies.splice(i, 1);
                } else {
                    hurtPlayer();
                }
            }
        }

        // 6. Projéteis do Jogador
        for (let i = bullets.length - 1; i >= 0; i--) {
            const b = bullets[i];
            b.x += b.vx * dt;
            b.y += b.vy * dt;

            if (collidesSolid(b.x, b.y, b.r, false, true, false)) {
                spawnParticles(b.x, b.y, '#FDE047', 4);
                bullets.splice(i, 1);
                continue;
            }

            let removeBullet = false;

            if (boss && boss.hp > 0 && Math.hypot(b.x - boss.x, b.y - boss.y) < b.r + boss.r) {
                boss.hp -= b.dmg;
                boss.hitFlash = 0.1;
                spawnParticles(b.x, b.y, '#FACC15', 6);
                AudioEngine.sfx('hit');
                removeBullet = true;
                if (boss.hp <= 0) handleBossDefeated();
            }

            if (!removeBullet) {
                for (let j = enemies.length - 1; j >= 0; j--) {
                    const en = enemies[j];
                    if (b.hitSet.has(en)) continue;
                    if (Math.hypot(b.x - en.x, b.y - en.y) < b.r + en.r + 2) {
                        b.hitSet.add(en);
                        const prevHp = en.hp;
                        en.hp -= b.dmg;
                        en.hitFlash = 0.1;
                        spawnParticles(en.x, en.y, '#FDE047', 5);

                        if (en.hp <= 0) {
                            AudioEngine.sfx('kill');
                            spawnParticles(en.x, en.y, '#F97316', 10);
                            player.score += en.type === 'mummy' ? 40 : (en.type === 'ogre' ? 30 : 15);
                            maybeSpawnDrop(en.x, en.y);
                            enemies.splice(j, 1);
                            if (b.pierce && b.dmg > prevHp) {
                                b.dmg -= prevHp;
                            } else {
                                removeBullet = true;
                                break;
                            }
                        } else {
                            AudioEngine.sfx('hit');
                            removeBullet = true;
                            break;
                        }
                    }
                }
            }

            if (removeBullet) bullets.splice(i, 1);
        }

        // 7. Projéteis Inimigos
        for (let i = enemyBullets.length - 1; i >= 0; i--) {
            const eb = enemyBullets[i];
            eb.x += eb.vx * dt;
            eb.y += eb.vy * dt;
            const hitWall = !eb.ignoreBarricade && collidesSolid(eb.x, eb.y, eb.r, false, true, false);
            const outOfArena = eb.x < ARENA_X + TILE || eb.x > ARENA_X + ARENA_W - TILE || eb.y < ARENA_Y + TILE || eb.y > ARENA_Y + ARENA_H - TILE;
            if (hitWall || outOfArena) {
                enemyBullets.splice(i, 1);
                continue;
            }
            if (Math.hypot(eb.x - player.x, eb.y - player.y) < eb.r + player.r) {
                enemyBullets.splice(i, 1);
                hurtPlayer();
            }
        }

        // 8. Coleta de Drops
        for (let i = drops.length - 1; i >= 0; i--) {
            const d = drops[i];
            d.life -= dt;
            d.bob += dt * 5;
            if (d.life <= 0) {
                drops.splice(i, 1);
                continue;
            }
            if (Math.hypot(player.x - d.x, player.y - d.y) < player.r + 18) {
                if (d.kind === 'coin1') {
                    player.coins += 1;
                    AudioEngine.sfx('coin');
                    addFloatText(d.x, d.y - 10, '+1', '#FACC15');
                } else if (d.kind === 'coin5') {
                    player.coins += 5;
                    AudioEngine.sfx('coin');
                    addFloatText(d.x, d.y - 10, '+5', '#FDE047');
                } else if (d.kind === 'life') {
                    player.lives = Math.min(9, player.lives + 1);
                    AudioEngine.sfx('powerup');
                    addFloatText(d.x, d.y - 10, '+1 VIDA', '#4ADE80');
                } else {
                    if (!player.slotItem) {
                        player.slotItem = d.kind;
                        AudioEngine.sfx('coin');
                        addFloatText(d.x, d.y - 10, 'GUARDADO!', '#38BDF8');
                    } else {
                        activatePowerUpEffect(d.kind);
                    }
                }
                drops.splice(i, 1);
            }
        }

        // 9. Partículas e Textos Flutuantes
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.life -= dt;
            if (p.life <= 0) particles.splice(i, 1);
        }
        for (let i = floatTexts.length - 1; i >= 0; i--) {
            const ft = floatTexts[i];
            ft.y -= 28 * dt;
            ft.life -= dt;
            if (ft.life <= 0) floatTexts.splice(i, 1);
        }
    }

    function updateBoss(dt) {
        if (!boss || boss.hp <= 0) return;

        if (boss.type === 'OUTLAW' || boss.type === 'SHERIFF') {
            const isSheriff = boss.type === 'SHERIFF';
            boss.stateTimer -= dt;
            if (boss.state === 'PATROL') {
                boss.x += boss.vx * dt;
                if (boss.x < ARENA_X + 3.5 * TILE || boss.x > ARENA_X + (COLS - 3.5) * TILE) {
                    boss.vx *= -1;
                }
                boss.fireTimer -= dt;
                if (boss.fireTimer <= 0) {
                    const ang = Math.atan2(player.y - boss.y, player.x - boss.x);
                    const spread = isSheriff ? [-0.28, 0, 0.28] : [0];
                    spread.forEach(off => {
                        enemyBullets.push({
                            x: boss.x, y: boss.y + 14,
                            vx: Math.cos(ang + off) * (isSheriff ? 245 : 210),
                            vy: Math.sin(ang + off) * (isSheriff ? 245 : 210),
                            r: 6, color: '#FB7185', ignoreBarricade: true
                        });
                    });
                    boss.fireTimer = isSheriff ? 0.85 : 1.05;
                }
                if (boss.stateTimer <= 0) {
                    boss.state = 'EXPOSED';
                    boss.stateTimer = 2.0;
                    boss.x = ARENA_X + 10.5 * TILE;
                }
            } else {
                if (boss.stateTimer <= 0) {
                    boss.state = 'PATROL';
                    boss.stateTimer = isSheriff ? 2.8 : 3.2;
                }
            }
        } else if (boss.type === 'FECTOR') {
            boss.stateTimer -= dt;
            boss.fireTimer -= dt;
            boss.summonTimer -= dt;

            if (boss.fireTimer <= 0) {
                for (let k = 0; k < 8; k++) {
                    const ang = k * (Math.PI / 4) + (boss.stateTimer * 0.4);
                    enemyBullets.push({
                        x: boss.x, y: boss.y,
                        vx: Math.cos(ang) * 195,
                        vy: Math.sin(ang) * 195,
                        r: 6, color: '#C084FC', ignoreBarricade: false
                    });
                }
                boss.fireTimer = 1.6;
            }
            if (boss.summonTimer <= 0) {
                if (enemies.length < 7) {
                    spawnEnemy(3, Math.random() < 0.5 ? 'gargoyle' : 'mummy');
                }
                boss.summonTimer = 5.0;
            }
            if (boss.stateTimer <= 0) {
                const spots = [
                    [ARENA_X + 10.5 * TILE, ARENA_Y + 2.5 * TILE],
                    [ARENA_X + 4.5 * TILE,  ARENA_Y + 6.5 * TILE],
                    [ARENA_X + 16.5 * TILE, ARENA_Y + 6.5 * TILE],
                    [ARENA_X + 10.5 * TILE, ARENA_Y + 10.2 * TILE]
                ];
                const pick = spots[Math.floor(Math.random() * spots.length)];
                spawnParticles(boss.x, boss.y, '#A855F7', 16);
                boss.x = pick[0];
                boss.y = pick[1];
                spawnParticles(boss.x, boss.y, '#A855F7', 16);
                boss.stateTimer = 3.2;
            }
        }
    }

    function handleBossDefeated() {
        AudioEngine.sfx('boss');
        spawnParticles(boss.x, boss.y, '#FACC15', 30);
        screenShake = 0.4;
        player.score += 300;
        enemyBullets = [];
        enemies = [];

        if (boss.type === 'FECTOR') {
            boss = null;
            gameState = 'VICTORY';
            AudioEngine.stopMusic();
            return;
        }

        const safeX = Math.max(ARENA_X + TILE + 18, Math.min(ARENA_X + ARENA_W - TILE - 18, boss.x));
        const safeY = Math.max(ARENA_Y + TILE + 18, Math.min(ARENA_Y + ARENA_H - TILE - 18, boss.y));
        drops.push({ x: safeX, y: safeY, kind: 'life', life: 25, bob: 0 });
        exitPortal = { x: ARENA_X + 10.5 * TILE, y: ARENA_Y + 1.5 * TILE, pulse: 0 };
        addFloatText(W / 2, ARENA_Y + 80, 'PASSAGEM ABERTA!', '#4ADE80');
        boss = null;
    }

    /* ========================================================================
       12. RENDERIZAÇÃO (ARENA, ENTIDADES, HUD, JOYSTICKS E TELAS)
       ======================================================================== */
    function drawRoundRect(x, y, w, h, r, fill, stroke = null, lw = 2) {
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, r);
        if (fill) { ctx.fillStyle = fill; ctx.fill(); }
        if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
    }

    function drawArena(stage) {
        const th = STAGE_THEMES[stage] || STAGE_THEMES[1];
        ctx.fillStyle = '#18141A';
        ctx.fillRect(0, 0, W, H);

        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                const tx = ARENA_X + c * TILE;
                const ty = ARENA_Y + r * TILE;
                const isWall = (r === 0 || r === ROWS - 1 || c === 0 || c === COLS - 1);
                const isGate =
                    ((r === 0 || r === ROWS - 1) && c >= 9 && c <= 11) ||
                    ((c === 0 || c === COLS - 1) && r >= 5 && r <= 7);

                if (isWall && !isGate) {
                    ctx.fillStyle = th.wall;
                    ctx.fillRect(tx, ty, TILE, TILE);
                    ctx.fillStyle = th.wallTop;
                    ctx.fillRect(tx + 3, ty + 3, TILE - 6, TILE - 10);
                } else {
                    ctx.fillStyle = ((r + c) % 2 === 0) ? th.ground : th.groundAlt;
                    ctx.fillRect(tx, ty, TILE, TILE);
                }
            }
        }

        obstacles.forEach(ob => {
            if (ob.kind === 'water') {
                ctx.fillStyle = '#2563EB';
                ctx.fillRect(ob.x, ob.y, ob.w, ob.h);
                ctx.fillStyle = '#60A5FA';
                ctx.fillRect(ob.x + 5, ob.y + 8, 12, 4);
                ctx.fillRect(ob.x + 18, ob.y + 22, 12, 4);
            } else if (ob.kind === 'fence' || ob.kind === 'barricade') {
                ctx.fillStyle = '#5C2F10';
                ctx.fillRect(ob.x + 2, ob.y + 4, ob.w - 4, ob.h - 6);
                ctx.fillStyle = ob.kind === 'barricade' ? '#B45309' : th.obsHi;
                ctx.fillRect(ob.x + 4, ob.y + 6, ob.w - 8, 8);
                ctx.fillRect(ob.x + 4, ob.y + 20, ob.w - 8, 8);
            } else if (ob.kind === 'tree') {
                ctx.fillStyle = '#5C3A21';
                ctx.fillRect(ob.x + 11, ob.y + 18, 14, 16);
                ctx.fillStyle = '#166534';
                ctx.fillRect(ob.x + 3, ob.y + 3, ob.w - 6, 20);
                ctx.fillStyle = '#22C55E';
                ctx.fillRect(ob.x + 7, ob.y + 6, ob.w - 14, 10);
            } else if (ob.kind === 'tomb') {
                ctx.fillStyle = '#475569';
                ctx.fillRect(ob.x + 5, ob.y + 6, ob.w - 10, ob.h - 8);
                ctx.fillStyle = '#94A3B8';
                ctx.fillRect(ob.x + 8, ob.y + 4, ob.w - 16, ob.h - 10);
                ctx.fillStyle = '#334155';
                ctx.fillRect(ob.x + 16, ob.y + 10, 4, 12);
                ctx.fillRect(ob.x + 12, ob.y + 13, 12, 4);
            }
        });

        if (exitPortal) {
            const rad = 22 + Math.sin(exitPortal.pulse) * 4;
            ctx.save();
            ctx.beginPath();
            ctx.arc(exitPortal.x, exitPortal.y, rad, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(74, 222, 128, 0.35)';
            ctx.fill();
            ctx.lineWidth = 4;
            ctx.strokeStyle = '#4ADE80';
            ctx.stroke();
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 13px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('AVANÇAR', exitPortal.x, exitPortal.y + 5);
            ctx.restore();
        }
    }

    function drawDrops() {
        drops.forEach(d => {
            if (d.life < 2.2 && Math.floor(d.life * 10) % 2 === 0) return;
            const by = d.y + Math.sin(d.bob) * 3;
            if (d.kind === 'coin1' || d.kind === 'coin5') {
                ctx.beginPath();
                ctx.arc(d.x, by, d.kind === 'coin5' ? 11 : 8, 0, Math.PI * 2);
                ctx.fillStyle = d.kind === 'coin5' ? '#FDE047' : '#F59E0B';
                ctx.fill();
                ctx.lineWidth = 2;
                ctx.strokeStyle = '#92400E';
                ctx.stroke();
                ctx.fillStyle = '#78350F';
                ctx.font = 'bold 11px sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText(d.kind === 'coin5' ? '5' : '1', d.x, by + 4);
            } else if (d.kind === 'life') {
                drawRoundRect(d.x - 11, by - 10, 22, 20, 6, '#EF4444', '#FFFFFF', 2);
                ctx.fillStyle = '#FFFFFF';
                ctx.fillRect(d.x - 2, by - 5, 4, 10);
                ctx.fillRect(d.x - 5, by - 2, 10, 4);
            } else {
                const meta = POWERUP_META[d.kind] || { color: '#3B82F6', short: 'PWR' };
                drawRoundRect(d.x - 14, by - 12, 28, 24, 6, meta.color, '#FFFFFF', 2);
                ctx.fillStyle = '#FFFFFF';
                ctx.font = 'bold 9px sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText(meta.short, d.x, by + 3);
            }
        });
    }

    function drawEntities() {
        if (aimStick.autoTarget && aimStick.held) {
            const t = aimStick.autoTarget;
            ctx.save();
            ctx.strokeStyle = '#FACC15';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(t.x, t.y, t.r + 7, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
        }

        enemies.forEach(en => {
            const map = en.type === 'orc' ? SPRITES.orc
                : (en.type === 'spike' ? (en.fortified ? SPRITES.spikeBall : SPRITES.spikeWalk)
                : (en.type === 'ogre' ? SPRITES.ogre
                : (en.type === 'mushroom' ? SPRITES.mushroom
                : (en.type === 'butterfly' ? SPRITES.butterfly
                : (en.type === 'mummy' ? SPRITES.mummy : SPRITES.gargoyle)))));
            const scale = en.type === 'ogre' ? 3.2 : 3;
            const flashPal = en.hitFlash > 0 ? { G:'#FFF', B:'#FFF', P:'#FFF', O:'#FFF', R:'#FFF', W:'#FFF', D:'#FFF' } : null;
            drawPixelSprite(map, en.x, en.y, scale, flashPal);

            if (en.stun > 0) {
                ctx.fillStyle = '#FACC15';
                ctx.font = 'bold 16px sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText('?', en.x, en.y - en.r - 6);
            }
            if (en.maxHp > 2 && en.hp < en.maxHp) {
                const bw = 26;
                ctx.fillStyle = '#0F172A';
                ctx.fillRect(en.x - bw / 2, en.y - en.r - 8, bw, 4);
                ctx.fillStyle = '#EF4444';
                ctx.fillRect(en.x - bw / 2, en.y - en.r - 8, bw * (en.hp / en.maxHp), 4);
            }
        });

        if (boss && boss.hp > 0) {
            const bMap = boss.type === 'FECTOR' ? SPRITES.bossFector : SPRITES.bossOutlaw;
            const flashPal = boss.hitFlash > 0 ? { K:'#FFF', R:'#FFF', P:'#FFF', S:'#FFF', Y:'#FFF' } : null;
            drawPixelSprite(bMap, boss.x, boss.y, 4.2, flashPal);

            const barW = 360;
            const bx = W / 2 - barW / 2;
            const by = ARENA_Y + ARENA_H - 22;
            drawRoundRect(bx, by, barW, 14, 6, '#0F172A', '#FFFFFF', 2);
            drawRoundRect(bx + 2, by + 2, Math.max(0, (barW - 4) * (boss.hp / boss.maxHp)), 10, 4, '#EF4444');
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 11px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(boss.name, W / 2, by - 4);
        }

        if (player.invuln <= 0 || Math.floor(player.invuln * 14) % 2 === 0) {
            const pMap = player.buffs.zombie > 0 ? SPRITES.heroZombie : SPRITES.hero;
            drawPixelSprite(pMap, player.x, player.y, 3);
        }

        bullets.forEach(b => {
            ctx.beginPath();
            ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
            ctx.fillStyle = b.pierce ? '#38BDF8' : '#FEF08A';
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = '#0F172A';
            ctx.stroke();
        });

        enemyBullets.forEach(eb => {
            ctx.beginPath();
            ctx.arc(eb.x, eb.y, eb.r, 0, Math.PI * 2);
            ctx.fillStyle = eb.color || '#FB7185';
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = '#FFFFFF';
            ctx.stroke();
        });

        particles.forEach(p => {
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
        });
        floatTexts.forEach(ft => {
            ctx.fillStyle = ft.color;
            ctx.font = 'bold 14px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(ft.text, ft.x, ft.y);
        });
    }

    function drawHUD() {
        ctx.fillStyle = '#1E1B24';
        ctx.fillRect(0, 0, W, 56);
        ctx.fillStyle = '#334155';
        ctx.fillRect(0, 55, W, 2);

        const s = UI_RECTS.slotBtn;
        drawRoundRect(s.x, s.y, s.w, s.h, 10, '#0F172A', player.slotItem ? '#FACC15' : '#475569', 2.5);
        if (player.slotItem) {
            const m = POWERUP_META[player.slotItem];
            drawRoundRect(s.x + 5, s.y + 5, s.w - 10, s.h - 10, 6, m.color);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 11px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(m.short, s.x + s.w / 2, s.y + 25);
        }

        ctx.fillStyle = '#EF4444';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`VIDAS: ${player.lives}`, 74, 34);

        ctx.fillStyle = '#FACC15';
        ctx.fillText(`MOEDAS: ${player.coins}`, 182, 34);

        const area = AREAS[areaIdx] || AREAS[0];
        const barX = 335, barW = 280;
        ctx.fillStyle = '#CBD5E1';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`ÁREA ${area.code} — ${area.name.toUpperCase()}`, barX + barW / 2, 18);

        if (!area.boss) {
            drawRoundRect(barX, 25, barW, 18, 8, '#0F172A', '#475569', 2);
            const pct = waveDuration > 0 ? Math.max(0, waveTimer / waveDuration) : 0;
            if (pct > 0) {
                drawRoundRect(barX + 2, 27, (barW - 4) * pct, 14, 6, '#58CC02');
            }
        } else {
            drawRoundRect(barX, 25, barW, 18, 8, '#450A0A', '#EF4444', 2);
            ctx.fillStyle = '#FCA5A5';
            ctx.font = 'bold 11px sans-serif';
            ctx.fillText('BATALHA DE CHEFE', barX + barW / 2, 38);
        }

        if (sessionTimeLeft !== null) {
            const mins = Math.floor(sessionTimeLeft / 60);
            const secs = Math.floor(sessionTimeLeft % 60);
            const tStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
            drawRoundRect(640, 13, 76, 30, 12, '#0F172A', '#38BDF8', 2);
            ctx.fillStyle = '#38BDF8';
            ctx.font = 'bold 14px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(tStr, 678, 33);
        }

        if (gameState === 'PLAYING') {
            const pb = UI_RECTS.pauseBtn;
            drawRoundRect(pb.x, pb.y, pb.w, pb.h, 10, '#334155', '#64748B', 2);
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(pb.x + 12, pb.y + 10, 4, 16);
            ctx.fillRect(pb.x + 20, pb.y + 10, 4, 16);
        }

        const mb = UI_RECTS.muteBtn;
        drawRoundRect(mb.x, mb.y, mb.w, mb.h, 10, AudioEngine.isMuted() ? '#7F1D1D' : '#334155', '#64748B', 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(AudioEngine.isMuted() ? 'OFF' : 'SOM', mb.x + mb.w / 2, mb.y + 22);

        const eb = UI_RECTS.exitBtn;
        drawRoundRect(eb.x, eb.y, eb.w, eb.h, 10, '#DC2626', '#FCA5A5', 2);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(eb.x + 11, eb.y + 11); ctx.lineTo(eb.x + 25, eb.y + 25);
        ctx.moveTo(eb.x + 25, eb.y + 11); ctx.lineTo(eb.x + 11, eb.y + 25);
        ctx.stroke();

        if (gameState === 'PLAYING' && player.slotItem) {
            const b = UI_RECTS.bigItemBtn;
            const m = POWERUP_META[player.slotItem];
            drawRoundRect(b.x, b.y, b.w, b.h, 20, m.color, '#FACC15', 4);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 12px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('USAR', b.x + b.w / 2, b.y + 32);
            ctx.font = 'bold 14px sans-serif';
            ctx.fillText(m.short, b.x + b.w / 2, b.y + 54);
        }

        if (moveStick.id !== null) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(moveStick.ox, moveStick.oy, 52, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
            ctx.fill();
            ctx.lineWidth = 3;
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(moveStick.cx, moveStick.cy, 22, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(56, 189, 248, 0.78)';
            ctx.fill();
            ctx.restore();
        }

        if (aimStick.id !== null) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(aimStick.ox, aimStick.oy, 52, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
            ctx.fill();
            ctx.lineWidth = 3;
            ctx.strokeStyle = 'rgba(250, 204, 21, 0.55)';
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(aimStick.cx, aimStick.cy, 22, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(250, 204, 21, 0.82)';
            ctx.fill();
            ctx.restore();
        }
    }

    function drawOverlayScreens() {
        if (gameState === 'TITLE') {
            ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
            ctx.fillRect(0, 56, W, H - 56);
            drawPixelSprite(SPRITES.hero, W / 2, 165, 6);
            ctx.fillStyle = '#FACC15';
            ctx.font = 'bold 46px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('REI DA PRADARIA', W / 2, 265);
            ctx.fillStyle = '#E2E8F0';
            ctx.font = 'bold 16px sans-serif';
            ctx.fillText('Toque na esquerda para andar • Direita para atirar (ou WASD + Setas)', W / 2, 315);

            const b = UI_RECTS.titleStart;
            drawRoundRect(b.x, b.y, b.w, b.h, 16, '#58CC02', '#FFFFFF', 3);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 24px sans-serif';
            ctx.fillText('JOGAR AGORA', W / 2, b.y + 39);
        } else if (gameState === 'SHOP') {
            ctx.fillStyle = 'rgba(15, 23, 42, 0.90)';
            ctx.fillRect(0, 56, W, H - 56);
            drawPixelSprite(SPRITES.merchant, W / 2, 118, 4.5);
            ctx.fillStyle = '#FACC15';
            ctx.font = 'bold 26px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(`LOJA DO MERCADOR — SUAS MOEDAS: ${player.coins}`, W / 2, 185);

            const offers = getShopOffers();
            offers.forEach((of, i) => {
                const r = UI_RECTS.shopStalls[i];
                const canBuy = !of.maxed && player.coins >= of.cost;
                drawRoundRect(r.x, r.y, r.w, r.h, 16, canBuy ? '#1E293B' : '#0F172A', canBuy ? '#FACC15' : '#475569', 3);
                drawRoundRect(r.x + 14, r.y + 14, 30, 26, 8, of.color);
                ctx.fillStyle = '#FFFFFF';
                ctx.font = 'bold 14px sans-serif';
                ctx.fillText(String(i + 1), r.x + 29, r.y + 32);

                ctx.fillStyle = '#FFFFFF';
                ctx.font = 'bold 17px sans-serif';
                ctx.fillText(of.title, r.x + r.w / 2, r.y + 78);
                ctx.fillStyle = '#CBD5E1';
                ctx.font = 'bold 13px sans-serif';
                ctx.fillText(of.desc, r.x + r.w / 2, r.y + 104);

                drawRoundRect(r.x + 20, r.y + 126, r.w - 40, 34, 10, canBuy ? '#58CC02' : '#334155');
                ctx.fillStyle = '#FFFFFF';
                ctx.font = 'bold 14px sans-serif';
                ctx.fillText(of.maxed ? 'MÁXIMO' : `${of.cost} MOEDAS`, r.x + r.w / 2, r.y + 148);
            });

            const nx = UI_RECTS.shopNext;
            drawRoundRect(nx.x, nx.y, nx.w, nx.h, 14, '#1CB0F6', '#FFFFFF', 3);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 20px sans-serif';
            ctx.fillText('CONTINUAR', W / 2, nx.y + 35);
        } else if (gameState === 'PAUSED') {
            ctx.fillStyle = 'rgba(15, 23, 42, 0.84)';
            ctx.fillRect(0, 56, W, H - 56);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 38px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('JOGO PAUSADO', W / 2, 225);

            const r1 = UI_RECTS.pauseResume;
            drawRoundRect(r1.x, r1.y, r1.w, r1.h, 14, '#58CC02', '#FFFFFF', 2);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 20px sans-serif';
            ctx.fillText('CONTINUAR', W / 2, r1.y + 34);

            const r2 = UI_RECTS.pauseExit;
            drawRoundRect(r2.x, r2.y, r2.w, r2.h, 14, '#DC2626', '#FCA5A5', 2);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 18px sans-serif';
            ctx.fillText('SAIR DO JOGO', W / 2, r2.y + 32);
        } else if (gameState === 'GAMEOVER' || gameState === 'VICTORY') {
            const win = gameState === 'VICTORY';
            ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
            ctx.fillRect(0, 56, W, H - 56);
            ctx.fillStyle = win ? '#4ADE80' : '#F87171';
            ctx.font = 'bold 44px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(win ? 'VITÓRIA NA PRADARIA!' : 'FIM DE JOGO', W / 2, 230);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 20px sans-serif';
            ctx.fillText(`PONTUAÇÃO: ${player.score}  •  MOEDAS: ${player.coins}`, W / 2, 290);

            const rb = UI_RECTS.endRetry;
            drawRoundRect(rb.x, rb.y, rb.w, rb.h, 16, '#1CB0F6', '#FFFFFF', 3);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 22px sans-serif';
            ctx.fillText('JOGAR NOVAMENTE', W / 2, rb.y + 38);
        } else if (gameState === 'TIME_UP') {
            ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
            ctx.fillRect(0, 56, W, H - 56);
            ctx.fillStyle = '#FACC15';
            ctx.font = 'bold 40px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('TEMPO ENCERRADO!', W / 2, 230);
            ctx.fillStyle = '#E2E8F0';
            ctx.font = 'bold 18px sans-serif';
            ctx.fillText(`Excelente partida! Pontuação: ${player.score}`, W / 2, 285);

            const tb = UI_RECTS.timeExit;
            drawRoundRect(tb.x, tb.y, tb.w, tb.h, 16, '#58CC02', '#FFFFFF', 3);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 20px sans-serif';
            ctx.fillText('VOLTAR ÀS ATIVIDADES', W / 2, tb.y + 37);
        }
    }

    function render() {
        const area = AREAS[areaIdx] || AREAS[0];
        ctx.save();
        if (screenShake > 0) {
            const mag = screenShake * 14;
            ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
        }
        drawArena(area.stage);
        drawDrops();
        drawEntities();
        ctx.restore();

        if (flashOverlay > 0) {
            ctx.fillStyle = `rgba(255, 255, 255, ${flashOverlay * 0.45})`;
            ctx.fillRect(0, 56, W, H - 56);
        }

        if (gameState === 'PLAYING' && areaBannerTimer > 0) {
            drawRoundRect(W / 2 - 170, ARENA_Y + 24, 340, 44, 12, 'rgba(15, 23, 42, 0.82)', '#FACC15', 2);
            ctx.fillStyle = '#FACC15';
            ctx.font = 'bold 18px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(`ÁREA ${area.code} — ${area.name.toUpperCase()}`, W / 2, ARENA_Y + 52);
        }

        drawHUD();
        drawOverlayScreens();
    }

    let lastTs = performance.now();
    function loop(now) {
        const dt = Math.min(0.05, Math.max(0, (now - lastTs) / 1000));
        lastTs = now;
        update(dt);
        render();
        requestAnimationFrame(loop);
    }

    buildAreaLayout(AREAS[0]);
    requestAnimationFrame(loop);
})();