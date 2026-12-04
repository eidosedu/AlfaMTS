/* ============================================================================
   TRAVESSIA DA CAPIVARA — ARCADE ALFAMTS (100% OFFLINE • ZERO DEPENDÊNCIAS)
   Motor 2D Procedural • Object Pooling (Zero GC Stutter) • Web Audio API
   ============================================================================ */
(function () {
    'use strict';

    /* ========================================================================
       1. CONSTANTES, DOM E PERSISTÊNCIA (localStorage)
       ======================================================================== */
    const COLS = 9;
    const HOP_DURATION = 0.105; // ~105ms tween
    const SWIPE_THRESHOLD = 25;
    const STORAGE_KEY = 'alfamts_capivara_crossing_v1';

    const LANE_GRASS = 0;
    const LANE_ROAD  = 1;
    const LANE_RIVER = 2;

    const STATE_MENU     = 'MENU';
    const STATE_PLAYING  = 'PLAYING';
    const STATE_PAUSED   = 'PAUSED';
    const STATE_GAMEOVER = 'GAMEOVER';
    const STATE_TIMEUP   = 'TIMEUP';

    const canvas = document.getElementById('game-canvas');
    const ctx = canvas.getContext('2d', { alpha: false });

    const elHudScore       = document.getElementById('hud-score');
    const elHudCoins       = document.getElementById('hud-coins');
    const elHintBanner     = document.getElementById('hint-banner');
    const elBtnSound       = document.getElementById('btn-sound');
    const elIconSoundOn    = document.getElementById('icon-sound-on');
    const elIconSoundOff   = document.getElementById('icon-sound-off');
    const elBtnPause       = document.getElementById('btn-pause');

    const modalStart       = document.getElementById('modal-start');
    const modalPause       = document.getElementById('modal-pause');
    const modalGameOver    = document.getElementById('modal-gameover');
    const modalTimeUp      = document.getElementById('modal-timeup');

    const elStartBest      = document.getElementById('start-best-score');
    const elStartTotal     = document.getElementById('start-total-coins');
    const elGoReason       = document.getElementById('go-reason');
    const elGoSubtitle     = document.getElementById('go-subtitle');
    const elGoScore        = document.getElementById('go-score');
    const elGoBest         = document.getElementById('go-best');
    const elGoCoins        = document.getElementById('go-coins');

    let savedData = { bestScore: 0, totalCoins: 0, muted: false };
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object') {
                savedData.bestScore  = Math.max(0, parseInt(parsed.bestScore, 10) || 0);
                savedData.totalCoins = Math.max(0, parseInt(parsed.totalCoins, 10) || 0);
                savedData.muted      = !!parsed.muted;
            }
        }
    } catch (e) {}

    function persistData() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(savedData));
        } catch (e) {}
    }

    /* ========================================================================
       2. INTEGRAÇÃO KODULAR / ANDROID / ALFAMTS ARCADE
       ======================================================================== */
    function exitGameToHost() {
        if (window.AppInventor && typeof window.AppInventor.setWebViewString === 'function') {
            window.AppInventor.setWebViewString('VOLTAR_MENU');
        }
        if (window.parent && window.parent !== window) {
            try {
                window.parent.postMessage({ type: 'ARCADE_EXIT' }, '*');
            } catch (e) {}
        }
        // Fallback visual seguro em navegador standalone
        if (!window.AppInventor && (!window.parent || window.parent === window)) {
            showMenu();
        }
    }

    window.receberTextoDoKodular = function (texto) {
        if (String(texto || '').trim().toUpperCase() === 'PAUSAR' && gameState === STATE_PLAYING) {
            openPause();
        }
    };

    window.handleAndroidBack = function () {
        if (gameState === STATE_PLAYING) {
            openPause();
        } else {
            exitGameToHost();
        }
    };

    window.addEventListener('message', (e) => {
        if (e.data && e.data.type === 'ARCADE_TIME_UP') {
            gameState = STATE_TIMEUP;
            hideAllModals();
            modalTimeUp.classList.add('active');
        }
    });

    /* ========================================================================
       3. SINTETIZADOR PROCEDURAL WEB AUDIO API (ZERO ARQUIVOS EXTERNOS)
       ======================================================================== */
    const SoundFX = (function () {
        let actx = null;

        function unlock() {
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
            if (savedData.muted) return;
            const c = unlock();
            if (!c) return;
            const t0 = c.currentTime + delay;
            const osc = c.createOscillator();
            const gain = c.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(f1, t0);
            if (f2 !== f1) {
                osc.frequency.exponentialRampToValueAtTime(Math.max(25, f2), t0 + dur);
            }
            gain.gain.setValueAtTime(vol, t0);
            gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
            osc.connect(gain);
            gain.connect(c.destination);
            osc.start(t0);
            osc.stop(t0 + dur + 0.015);
        }

        function noiseBurst(dur, vol, filterFreq) {
            if (savedData.muted) return;
            const c = unlock();
            if (!c) return;
            const sampleCount = Math.floor(c.sampleRate * dur);
            const buf = c.createBuffer(1, sampleCount, c.sampleRate);
            const data = buf.getChannelData(0);
            for (let i = 0; i < sampleCount; i++) {
                data[i] = (Math.random() * 2 - 1) * (1 - i / sampleCount);
            }
            const src = c.createBufferSource();
            src.buffer = buf;
            const filter = c.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.value = filterFreq;
            const gain = c.createGain();
            gain.gain.setValueAtTime(vol, c.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);
            src.connect(filter);
            filter.connect(gain);
            gain.connect(c.destination);
            src.start();
        }

        return {
            unlock,
            jump() {
                tone('triangle', 240, 520, 0.09, 0.16);
            },
            bump() {
                tone('sine', 160, 95, 0.06, 0.12);
            },
            coin() {
                tone('sine', 988, 988, 0.06, 0.14, 0);
                tone('sine', 1318, 1318, 0.13, 0.14, 0.06);
            },
            hitCar() {
                // Buzina dupla + impacto
                tone('sawtooth', 392, 370, 0.14, 0.11, 0);
                tone('sawtooth', 311, 295, 0.16, 0.11, 0.02);
                noiseBurst(0.18, 0.22, 650);
            },
            splash() {
                noiseBurst(0.28, 0.24, 900);
                tone('sine', 340, 110, 0.22, 0.14, 0.02);
            },
            lagOut() {
                tone('triangle', 320, 140, 0.18, 0.14, 0);
                tone('triangle', 220, 95, 0.24, 0.14, 0.15);
            }
        };
    })();

    function syncSoundUI() {
        elIconSoundOn.style.display  = savedData.muted ? 'none' : 'block';
        elIconSoundOff.style.display = savedData.muted ? 'block' : 'none';
        elBtnSound.classList.toggle('muted', savedData.muted);
    }

    /* ========================================================================
       4. VIEWPORT & LAYOUT RESPONSIVO (9 COLUNAS JOGÁVEIS EM QUALQUER TELA)
       ======================================================================== */
    let viewW = window.innerWidth;
    let viewH = window.innerHeight;
    let dpr = 1;
    let cellSize = 48;
    let boardW = 432;
    let boardX = 0;
    let visibleRows = 12;

    function resizeCanvas() {
        viewW = window.innerWidth;
        viewH = window.innerHeight;
        dpr = Math.min(2, window.devicePixelRatio || 1);

        canvas.width  = Math.round(viewW * dpr);
        canvas.height = Math.round(viewH * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // Garante 9 colunas visíveis e pelo menos ~11.5 linhas na vertical (mobile portrait e tablet landscape)
        cellSize = Math.min(viewW / COLS, viewH / 11.5);
        boardW = cellSize * COLS;
        boardX = (viewW - boardW) * 0.5;
        visibleRows = viewH / cellSize;
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    function worldToScreenX(colFloat) {
        return boardX + (colFloat + 0.5) * cellSize;
    }

    function worldToScreenY(rowFloat) {
        return viewH - (rowFloat - camRow + 0.5) * cellSize;
    }

    /* ========================================================================
       5. OBJECT POOLING (ZERO GC STUTTER EM 60 FPS)
       ======================================================================== */
    const MAX_LANES_POOL = 42;
    const MAX_ENTS_PER_LANE = 6;
    const MAX_PARTICLES = 48;

    const CAR_COLORS = ['#EF4444', '#3B82F6', '#F59E0B', '#A855F7', '#EC4899', '#10B981', '#F97316'];

    function createLaneObject() {
        const entities = [];
        for (let i = 0; i < MAX_ENTS_PER_LANE; i++) {
            entities.push({
                active: false,
                x: 0,      // em unidades de coluna (borda esquerda)
                w: 1.5,    // largura em colunas
                kind: 0,   // 0: compacto, 1: caminhonete, 2: caminhão | ou tronco
                color: '#EF4444'
            });
        }
        return {
            row: 0,
            type: LANE_GRASS,
            variant: 0,        // alternância visual / linha tracejada
            hasDashedTop: false,
            speed: 0,          // colunas por segundo (com sinal)
            dir: 1,
            entCount: 0,
            entities,
            bushes: new Uint8Array(COLS), // 0 = livre, 1 = arbusto, 2 = pedra
            coinActive: false,
            coinCol: 0,        // coluna fixa ou offset dentro do tronco
            coinLogIdx: -1     // >= 0 quando a moeda flutua sobre um tronco
        };
    }

    const lanePool = [];
    for (let i = 0; i < MAX_LANES_POOL; i++) {
        lanePool.push(createLaneObject());
    }

    const activeLanes = [];

    function acquireLane() {
        return lanePool.length > 0 ? lanePool.pop() : createLaneObject();
    }

    function releaseLane(lane) {
        for (let i = 0; i < MAX_ENTS_PER_LANE; i++) {
            lane.entities[i].active = false;
        }
        lane.entCount = 0;
        lane.coinActive = false;
        lane.coinLogIdx = -1;
        lane.bushes.fill(0);
        lanePool.push(lane);
    }

    // Pool de partículas (sem alocações no loop)
    const particlePool = [];
    for (let i = 0; i < MAX_PARTICLES; i++) {
        particlePool.push({ active: false, x: 0, y: 0, vx: 0, vy: 0, size: 4, color: '#FFF', life: 0, maxLife: 0.35 });
    }

    function spawnParticles(sx, sy, color, count) {
        let spawned = 0;
        for (let i = 0; i < MAX_PARTICLES && spawned < count; i++) {
            const p = particlePool[i];
            if (!p.active) {
                const ang = Math.random() * Math.PI * 2;
                const spd = 40 + Math.random() * 140;
                p.active = true;
                p.x = sx;
                p.y = sy;
                p.vx = Math.cos(ang) * spd;
                p.vy = Math.sin(ang) * spd - 30;
                p.size = 3 + Math.random() * 4;
                p.color = color;
                p.maxLife = 0.28 + Math.random() * 0.22;
                p.life = p.maxLife;
                spawned++;
            }
        }
    }

    /* ========================================================================
       6. ESTADO DO JOGO E GERADOR PROCEDURAL DE BIOMAS
       ======================================================================== */
    let gameState = STATE_MENU;
    let score = 0;
    let runCoins = 0;
    let camRow = 0;
    let hasMoved = false;
    let highestGeneratedRow = -1;
    let waterAnimTime = 0;
    let coinAnimTime = 0;
    let screenShake = 0;

    // Controle do gerador de blocos de bioma
    let genBiomeQueue = [];
    let lastRiverDir = 1;
    let lastGrassOpenMask = new Uint8Array(COLS);

    const player = {
        col: 4,
        row: 1,
        startCol: 4,
        startRow: 1,
        targetCol: 4,
        targetRow: 1,
        hopping: false,
        hopT: 0,
        facing: 0,      // 0: cima, 1: direita, 2: baixo, 3: esquerda
        squash: 0,      // efeito elástico ao pousar
        alive: true,
        deadMode: ''    // 'car' | 'water' | 'lag'
    };

    function findLaneByRow(row) {
        for (let i = 0; i < activeLanes.length; i++) {
            if (activeLanes[i].row === row) return activeLanes[i];
        }
        return null;
    }

    function enqueueNextBiomeBlock(rowIndex) {
        const diff = Math.min(1, rowIndex / 90);
        const r = Math.random();

        if (r < 0.34) {
            // Estrada simples ou avenida (1 a 3 faixas)
            const count = rowIndex < 8 ? 1 : (Math.random() < (0.35 + diff * 0.4) ? (Math.random() < 0.45 ? 3 : 2) : 1);
            for (let i = 0; i < count; i++) {
                genBiomeQueue.push({ type: LANE_ROAD, groupIndex: i, groupSize: count });
            }
            // Sempre coloca 1 a 2 faixas de grama depois para respiro
            const rest = Math.random() < 0.55 ? 1 : 2;
            for (let i = 0; i < rest; i++) genBiomeQueue.push({ type: LANE_GRASS, groupIndex: i, groupSize: rest });
        } else if (r < 0.68 && rowIndex >= 5) {
            // Rio com troncos (1 a 3 faixas)
            const count = rowIndex < 14 ? 1 : (Math.random() < (0.4 + diff * 0.35) ? (Math.random() < 0.4 ? 3 : 2) : 1);
            for (let i = 0; i < count; i++) {
                genBiomeQueue.push({ type: LANE_RIVER, groupIndex: i, groupSize: count });
            }
            genBiomeQueue.push({ type: LANE_GRASS, groupIndex: 0, groupSize: 1 });
        } else {
            // Zona de grama segura (1 a 2 faixas)
            const count = Math.random() < 0.6 ? 1 : 2;
            for (let i = 0; i < count; i++) {
                genBiomeQueue.push({ type: LANE_GRASS, groupIndex: i, groupSize: count });
            }
        }
    }

    function generateLane(rowIndex) {
        const lane = acquireLane();
        lane.row = rowIndex;
        lane.variant = rowIndex & 1;
        lane.hasDashedTop = false;
        lane.bushes.fill(0);
        lane.coinActive = false;
        lane.coinLogIdx = -1;
        lane.entCount = 0;

        // Primeiras 4 linhas sempre seguras e abertas no centro
        if (rowIndex <= 3) {
            lane.type = LANE_GRASS;
            if (rowIndex <= 0) {
                // Borda traseira decorada
                for (let c = 0; c < COLS; c++) {
                    if (c === 0 || c === COLS - 1) lane.bushes[c] = 1;
                }
            } else if (rowIndex === 3) {
                lane.bushes[0] = 1;
                lane.bushes[COLS - 1] = 2;
            }
            lastGrassOpenMask.fill(1);
            for (let c = 0; c < COLS; c++) {
                if (lane.bushes[c] !== 0) lastGrassOpenMask[c] = 0;
            }
            activeLanes.push(lane);
            return lane;
        }

        if (genBiomeQueue.length === 0) {
            enqueueNextBiomeBlock(rowIndex);
        }
        const spec = genBiomeQueue.shift();
        lane.type = spec.type;

        const diff = Math.min(1, rowIndex / 100);

        if (lane.type === LANE_GRASS) {
            // Gera arbustos/pedras garantindo passagem aberta e conectada com a linha anterior
            const obstacleChance = 0.16 + diff * 0.14;
            let openCount = 0;
            const prevLane = findLaneByRow(rowIndex - 1);
            const prevIsGrass = prevLane && prevLane.type === LANE_GRASS;

            for (let c = 0; c < COLS; c++) {
                const isEdge = (c === 0 || c === COLS - 1);
                if (Math.random() < (isEdge ? obstacleChance + 0.18 : obstacleChance)) {
                    lane.bushes[c] = Math.random() < 0.72 ? 1 : 2;
                } else {
                    openCount++;
                }
            }

            // Garante pelo menos 4 células livres
            while (openCount < 4) {
                const c = 1 + Math.floor(Math.random() * (COLS - 2));
                if (lane.bushes[c] !== 0) {
                    lane.bushes[c] = 0;
                    openCount++;
                }
            }

            // Se a faixa anterior também for grama, garante ao menos 2 colunas alinhadas abertas
            if (prevIsGrass) {
                let aligned = 0;
                for (let c = 0; c < COLS; c++) {
                    if (lane.bushes[c] === 0 && lastGrassOpenMask[c] === 1) aligned++;
                }
                let guard = 0;
                while (aligned < 2 && guard < 20) {
                    const c = 1 + Math.floor(Math.random() * (COLS - 2));
                    if (lastGrassOpenMask[c] === 1 && lane.bushes[c] !== 0) {
                        lane.bushes[c] = 0;
                        aligned++;
                    }
                    guard++;
                }
            }

            for (let c = 0; c < COLS; c++) {
                lastGrassOpenMask[c] = lane.bushes[c] === 0 ? 1 : 0;
            }

            // Moeda ocasional em célula livre de grama
            if (Math.random() < 0.24) {
                const freeCols = [];
                for (let c = 1; c < COLS - 1; c++) {
                    if (lane.bushes[c] === 0) freeCols.push(c);
                }
                if (freeCols.length > 0) {
                    lane.coinActive = true;
                    lane.coinCol = freeCols[Math.floor(Math.random() * freeCols.length)];
                    lane.coinLogIdx = -1;
                }
            }
        } else if (lane.type === LANE_ROAD) {
            lane.hasDashedTop = (spec.groupIndex < spec.groupSize - 1);
            const dir = Math.random() < 0.5 ? 1 : -1;
            const kindRoll = Math.random();
            const vehicleKind = kindRoll < 0.45 ? 0 : (kindRoll < 0.78 ? 1 : 2); // compacto, caminhonete, caminhão
            const vehW = vehicleKind === 0 ? 1.15 : (vehicleKind === 1 ? 1.65 : 2.45);
            const baseSpd = vehicleKind === 0 ? (2.1 + diff * 1.9) : (vehicleKind === 1 ? (1.7 + diff * 1.6) : (1.35 + diff * 1.25));
            lane.dir = dir;
            lane.speed = dir * (baseSpd + (Math.random() * 0.45));

            const span = COLS + 5; // largura do loop horizontal
            const count = vehicleKind === 2 ? 2 : (Math.random() < 0.45 ? 3 : 2);
            const gap = span / count;
            const startOffset = Math.random() * gap;

            lane.entCount = count;
            for (let i = 0; i < count; i++) {
                const ent = lane.entities[i];
                ent.active = true;
                ent.kind = vehicleKind;
                ent.w = vehW;
                ent.x = -2.5 + ((startOffset + i * gap) % span);
                ent.color = CAR_COLORS[Math.floor(Math.random() * CAR_COLORS.length)];
            }

            // Moeda arriscada na estrada
            if (Math.random() < 0.30) {
                lane.coinActive = true;
                lane.coinCol = 1 + Math.floor(Math.random() * (COLS - 2));
                lane.coinLogIdx = -1;
            }
        } else if (lane.type === LANE_RIVER) {
            // Direção sempre alternada entre faixas de rio adjacentes
            lastRiverDir = -lastRiverDir;
            const dir = lastRiverDir;
            const logW = Math.random() < 0.45 ? 2.4 : (Math.random() < 0.7 ? 3.0 : 1.9);
            const spd = 1.15 + diff * 1.15 + Math.random() * 0.45;
            lane.dir = dir;
            lane.speed = dir * spd;

            const span = COLS + 5;
            const count = logW >= 2.8 ? 2 : 3;
            const gap = span / count;
            const startOffset = Math.random() * gap;

            lane.entCount = count;
            for (let i = 0; i < count; i++) {
                const ent = lane.entities[i];
                ent.active = true;
                ent.kind = 0;
                ent.w = logW;
                ent.x = -2.5 + ((startOffset + i * gap) % span);
                ent.color = '#8B5A2B';
            }

            // Moeda sobre um tronco
            if (Math.random() < 0.36) {
                lane.coinActive = true;
                lane.coinLogIdx = Math.floor(Math.random() * count);
                lane.coinCol = logW * 0.5; // offset dentro do tronco
            }
        }

        activeLanes.push(lane);
        return lane;
    }

    function resetWorld() {
        while (activeLanes.length > 0) {
            releaseLane(activeLanes.pop());
        }
        for (let i = 0; i < MAX_PARTICLES; i++) {
            particlePool[i].active = false;
        }
        genBiomeQueue.length = 0;
        lastGrassOpenMask.fill(1);
        highestGeneratedRow = -1;

        score = 0;
        runCoins = 0;
        camRow = -0.3;
        hasMoved = false;
        screenShake = 0;

        player.col = 4;
        player.row = 1;
        player.startCol = 4;
        player.startRow = 1;
        player.targetCol = 4;
        player.targetRow = 1;
        player.hopping = false;
        player.hopT = 0;
        player.facing = 0;
        player.squash = 0;
        player.alive = true;
        player.deadMode = '';

        const initialCount = Math.ceil(visibleRows) + 8;
        for (let r = -2; r <= initialCount; r++) {
            generateLane(r);
            highestGeneratedRow = r;
        }

        updateHUD();
        elHintBanner.classList.add('visible');
    }

    function updateHUD() {
        elHudScore.textContent = String(score);
        elHudCoins.textContent = String(runCoins);
    }

    /* ========================================================================
       7. CONTROLES HÍBRIDOS (TOQUE, SWIPE 25px E TECLADO WASD/SETAS)
       ======================================================================== */
    let queuedMove = null; // buffer de 1 comando durante o tween de 100ms

    function requestMove(dCol, dRow) {
        if (gameState !== STATE_PLAYING || !player.alive) return;
        SoundFX.unlock();

        if (player.hopping) {
            queuedMove = { dCol, dRow };
            return;
        }

        const nextRow = player.row + dRow;
        if (nextRow < Math.floor(camRow) - 1) return;

        const targetLane = findLaneByRow(nextRow);
        if (!targetLane) return;

        // Define coluna alvo: mantém float ao se mover sobre/entre rios; alinha na grade ao entrar em grama/estrada
        let nextCol;
        if (targetLane.type === LANE_RIVER) {
            nextCol = player.col + dCol;
        } else {
            nextCol = Math.round(player.col) + dCol;
        }

        // Limites laterais das 9 colunas visíveis
        if (nextCol < 0 || nextCol > COLS - 1) {
            SoundFX.bump();
            return;
        }

        // Bloqueio por arbusto/pedra na grama
        if (targetLane.type === LANE_GRASS) {
            const cIdx = Math.max(0, Math.min(COLS - 1, Math.round(nextCol)));
            if (targetLane.bushes[cIdx] !== 0) {
                SoundFX.bump();
                return;
            }
            nextCol = cIdx;
        }

        if (dRow > 0) player.facing = 0;
        else if (dCol > 0) player.facing = 1;
        else if (dRow < 0) player.facing = 2;
        else if (dCol < 0) player.facing = 3;

        player.startCol = player.col;
        player.startRow = player.row;
        player.targetCol = nextCol;
        player.targetRow = nextRow;
        player.hopping = true;
        player.hopT = 0;

        if (!hasMoved) {
            hasMoved = true;
            elHintBanner.classList.remove('visible');
        }

        SoundFX.jump();
    }

    // Teclado (Setas + WASD + P/Esc)
    window.addEventListener('keydown', (e) => {
        const k = e.key.toLowerCase();
        if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) {
            e.preventDefault();
        }
        if (k === 'escape' || k === 'p') {
            if (gameState === STATE_PLAYING) openPause();
            else if (gameState === STATE_PAUSED) resumeGame();
            return;
        }
        if (gameState === STATE_MENU && (k === 'enter' || k === ' ')) {
            startGame();
            return;
        }
        if (gameState === STATE_GAMEOVER && (k === 'enter' || k === ' ')) {
            startGame();
            return;
        }
        if (gameState !== STATE_PLAYING) return;

        if (k === 'arrowup' || k === 'w') requestMove(0, 1);
        else if (k === 'arrowdown' || k === 's') requestMove(0, -1);
        else if (k === 'arrowleft' || k === 'a') requestMove(-1, 0);
        else if (k === 'arrowright' || k === 'd') requestMove(1, 0);
    });

    // Touch / Pointer (Toque rápido = avançar | Swipe >= 25px = direção)
    let pointerActive = false;
    let pointerStartX = 0;
    let pointerStartY = 0;

    canvas.addEventListener('pointerdown', (e) => {
        if (gameState !== STATE_PLAYING) return;
        e.preventDefault();
        SoundFX.unlock();
        pointerActive = true;
        pointerStartX = e.clientX;
        pointerStartY = e.clientY;
    });

    canvas.addEventListener('pointerup', (e) => {
        if (!pointerActive || gameState !== STATE_PLAYING) return;
        pointerActive = false;
        const dx = e.clientX - pointerStartX;
        const dy = e.clientY - pointerStartY;
        const absX = Math.abs(dx);
        const absY = Math.abs(dy);

        if (absX < SWIPE_THRESHOLD && absY < SWIPE_THRESHOLD) {
            // Toque rápido -> pula 1 linha para frente
            requestMove(0, 1);
        } else if (absX > absY) {
            requestMove(dx > 0 ? 1 : -1, 0);
        } else {
            // Deslizar para cima avança; para baixo recua
            requestMove(0, dy < 0 ? 1 : -1);
        }
    });

    canvas.addEventListener('pointercancel', () => {
        pointerActive = false;
    });

    /* ========================================================================
       8. TELAS, MODAIS E GAME OVER
       ======================================================================== */
    function hideAllModals() {
        modalStart.classList.remove('active');
        modalPause.classList.remove('active');
        modalGameOver.classList.remove('active');
        modalTimeUp.classList.remove('active');
    }

    function showMenu() {
        gameState = STATE_MENU;
        elStartBest.textContent  = String(savedData.bestScore);
        elStartTotal.textContent = String(savedData.totalCoins);
        resetWorld();
        elHintBanner.classList.remove('visible');
        hideAllModals();
        modalStart.classList.add('active');
    }

    function startGame() {
        SoundFX.unlock();
        hideAllModals();
        resetWorld();
        gameState = STATE_PLAYING;
    }

    function openPause() {
        if (gameState !== STATE_PLAYING) return;
        gameState = STATE_PAUSED;
        hideAllModals();
        modalPause.classList.add('active');
    }

    function resumeGame() {
        if (gameState !== STATE_PAUSED) return;
        hideAllModals();
        gameState = STATE_PLAYING;
        lastFrameTs = performance.now();
    }

    function triggerGameOver(reason, mode) {
        if (!player.alive || gameState !== STATE_PLAYING) return;
        player.alive = false;
        player.deadMode = mode;
        gameState = STATE_GAMEOVER;
        queuedMove = null;
        elHintBanner.classList.remove('visible');

        const px = worldToScreenX(player.col);
        const py = worldToScreenY(player.row);
        if (mode === 'car') {
            screenShake = 0.3;
            SoundFX.hitCar();
            spawnParticles(px, py, '#FACC15', 16);
        } else if (mode === 'water') {
            SoundFX.splash();
            spawnParticles(px, py, '#BAE6FD', 20);
        } else {
            SoundFX.lagOut();
        }

        let isNewBest = false;
        if (score > savedData.bestScore) {
            savedData.bestScore = score;
            isNewBest = true;
        }
        savedData.totalCoins += runCoins;
        persistData();

        elGoReason.textContent = reason;
        elGoSubtitle.textContent = isNewBest && score > 0
            ? 'Novo recorde de distância alcançado!'
            : 'Tente novamente para ir ainda mais longe!';
        elGoScore.textContent = String(score);
        elGoBest.textContent  = String(savedData.bestScore);
        elGoCoins.textContent = String(runCoins);

        setTimeout(() => {
            if (gameState === STATE_GAMEOVER) {
                hideAllModals();
                modalGameOver.classList.add('active');
            }
        }, 320);
    }

    // Bind de botões da interface
    elBtnSound.addEventListener('click', () => {
        SoundFX.unlock();
        savedData.muted = !savedData.muted;
        persistData();
        syncSoundUI();
    });

    elBtnPause.addEventListener('click', () => {
        if (gameState === STATE_PLAYING) openPause();
        else if (gameState === STATE_PAUSED) resumeGame();
    });

    document.getElementById('btn-start-play').addEventListener('click', startGame);
    document.getElementById('btn-start-exit').addEventListener('click', exitGameToHost);
    document.getElementById('btn-pause-resume').addEventListener('click', resumeGame);
    document.getElementById('btn-pause-restart').addEventListener('click', startGame);
    document.getElementById('btn-pause-exit').addEventListener('click', exitGameToHost);
    document.getElementById('btn-go-retry').addEventListener('click', startGame);
    document.getElementById('btn-go-exit').addEventListener('click', exitGameToHost);
    document.getElementById('btn-timeup-exit').addEventListener('click', exitGameToHost);

    // Fechar pausa clicando fora do cartão
    modalPause.addEventListener('click', (e) => {
        if (e.target === modalPause) resumeGame();
    });

    /* ========================================================================
       9. ATUALIZAÇÃO DE FÍSICA, CÂMERA E COLISÕES (60 FPS)
       ======================================================================== */
    function checkSupportingLog(lane, colFloat) {
        const playerCenter = colFloat + 0.5;
        for (let i = 0; i < lane.entCount; i++) {
            const log = lane.entities[i];
            if (!log.active) continue;
            // Margem gentil de 0.14 coluna para não frustrar nas pontas do tronco
            if (playerCenter >= log.x - 0.14 && playerCenter <= log.x + log.w + 0.14) {
                return log;
            }
        }
        return null;
    }

    function update(dt) {
        waterAnimTime += dt;
        coinAnimTime += dt * 4.5;
        if (screenShake > 0) screenShake = Math.max(0, screenShake - dt);

        // Partículas continuam animando mesmo logo após Game Over
        for (let i = 0; i < MAX_PARTICLES; i++) {
            const p = particlePool[i];
            if (!p.active) continue;
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.vy += 260 * dt;
            p.life -= dt;
            if (p.life <= 0) p.active = false;
        }

        // Atualiza veículos e troncos no menu e durante o jogo
        if (gameState === STATE_PLAYING || gameState === STATE_MENU) {
            const span = COLS + 5;
            for (let i = 0; i < activeLanes.length; i++) {
                const lane = activeLanes[i];
                if (lane.type === LANE_ROAD || lane.type === LANE_RIVER) {
                    const deltaX = lane.speed * dt;
                    for (let j = 0; j < lane.entCount; j++) {
                        const ent = lane.entities[j];
                        if (!ent.active) continue;
                        ent.x += deltaX;
                        if (lane.speed > 0 && ent.x > COLS + 2.5) {
                            ent.x -= span;
                        } else if (lane.speed < 0 && ent.x + ent.w < -2.5) {
                            ent.x += span;
                        }
                    }
                }
            }
        }

        if (gameState !== STATE_PLAYING || !player.alive) return;

        // 1. Interpolação do salto (tween ~105ms)
        if (player.squash > 0) player.squash = Math.max(0, player.squash - dt * 5);

        if (player.hopping) {
            player.hopT += dt / HOP_DURATION;
            if (player.hopT >= 1) {
                player.hopT = 1;
                player.hopping = false;
                player.col = player.targetCol;
                player.row = player.targetRow;
                player.squash = 1;

                // Atualiza distância (pontuação máxima alcançada)
                const dist = Math.max(0, player.row - 1);
                if (dist > score) {
                    score = dist;
                    updateHUD();
                }

                // Pó sutil ao pousar na grama ou estrada
                const landedLane = findLaneByRow(player.row);
                if (landedLane && landedLane.type !== LANE_RIVER) {
                    spawnParticles(worldToScreenX(player.col), worldToScreenY(player.row) + cellSize * 0.25, '#E2E8F0', 4);
                }

                // Consome próximo movimento em fila (responsividade)
                if (queuedMove) {
                    const next = queuedMove;
                    queuedMove = null;
                    requestMove(next.dCol, next.dRow);
                }
            } else {
                const t = player.hopT;
                const eased = 1 - (1 - t) * (1 - t);
                player.col = player.startCol + (player.targetCol - player.startCol) * eased;
                player.row = player.startRow + (player.targetRow - player.startRow) * eased;
            }
        }

        // 2. Câmera contínua + aceleração suave quando a capivara avança perto do topo
        if (hasMoved) {
            const baseCamSpeed = 0.55 + Math.min(1.45, score * 0.012);
            camRow += baseCamSpeed * dt;

            const upperAnchor = camRow + visibleRows * 0.55;
            if (player.row > upperAnchor) {
                camRow += (player.row - upperAnchor) * Math.min(1, dt * 6.5);
            }
        }

        // 3. Reciclagem de faixas (Object Pool) e geração infinita acima da câmera
        while (activeLanes.length > 0 && activeLanes[0].row < camRow - 3) {
            releaseLane(activeLanes.shift());
        }
        const neededTopRow = Math.ceil(camRow + visibleRows + 5);
        while (highestGeneratedRow < neededTopRow) {
            highestGeneratedRow++;
            generateLane(highestGeneratedRow);
        }

        // 4. Derrota por ficar para trás (saiu da borda inferior)
        if (player.row < camRow - 0.35) {
            triggerGameOver('Ficou para trás!', 'lag');
            return;
        }

        // 5. Colisões na faixa atual (Estrada, Rio e Moedas)
        const curRowInt = Math.round(player.row);
        const curLane = findLaneByRow(curRowInt);
        if (!curLane) return;

        // Moeda coletável
        if (curLane.coinActive) {
            let coinCenterX = curLane.coinCol + 0.5;
            if (curLane.type === LANE_RIVER && curLane.coinLogIdx >= 0) {
                const log = curLane.entities[curLane.coinLogIdx];
                if (log && log.active) {
                    coinCenterX = log.x + curLane.coinCol;
                }
            }
            const playerCenterX = player.col + 0.5;
            if (Math.abs(playerCenterX - coinCenterX) < 0.58 && Math.abs(player.row - curLane.row) < 0.45) {
                curLane.coinActive = false;
                runCoins++;
                updateHUD();
                SoundFX.coin();
                spawnParticles(worldToScreenX(coinCenterX - 0.5), worldToScreenY(curLane.row), '#FFC800', 9);
            }
        }

        // Colisão com veículos (hitbox justa um pouco menor que o visual)
        if (curLane.type === LANE_ROAD && Math.abs(player.row - curLane.row) < 0.42) {
            const pLeft  = player.col + 0.24;
            const pRight = player.col + 0.76;
            for (let i = 0; i < curLane.entCount; i++) {
                const v = curLane.entities[i];
                if (!v.active) continue;
                if (pRight > v.x + 0.08 && pLeft < v.x + v.w - 0.08) {
                    triggerGameOver('Atropelado!', 'car');
                    return;
                }
            }
        }

        // Rio com troncos (avaliado quando não está no meio do salto)
        if (curLane.type === LANE_RIVER && !player.hopping) {
            const log = checkSupportingLog(curLane, player.col);
            if (!log) {
                triggerGameOver('Caiu na água!', 'water');
                return;
            }
            // Desloca junto com o tronco
            player.col += curLane.speed * dt;
            if (player.col < -0.35 || player.col > COLS - 0.65) {
                triggerGameOver('Levada pela correnteza!', 'water');
                return;
            }
        }
    }

    /* ========================================================================
       10. RENDERIZAÇÃO PROCEDURAL NO CANVAS 2D
       ======================================================================== */
    function drawRoundedRect(x, y, w, h, r) {
        const rad = Math.min(r, w * 0.5, h * 0.5);
        ctx.beginPath();
        ctx.moveTo(x + rad, y);
        ctx.arcTo(x + w, y, x + w, y + h, rad);
        ctx.arcTo(x + w, y + h, x, y + h, rad);
        ctx.arcTo(x, y + h, x, y, rad);
        ctx.arcTo(x, y, x + w, y, rad);
        ctx.closePath();
    }

    function drawLaneBackground(lane, syTop) {
        const h = Math.ceil(cellSize) + 1;
        if (lane.type === LANE_GRASS) {
            ctx.fillStyle = lane.variant === 0 ? '#78C850' : '#6BBF44';
            ctx.fillRect(0, syTop, viewW, h);
            // Textura sutil de grama nas bordas laterais fora das 9 colunas
            if (boardX > 2) {
                ctx.fillStyle = 'rgba(15, 23, 42, 0.14)';
                ctx.fillRect(0, syTop, boardX, h);
                ctx.fillRect(boardX + boardW, syTop, viewW - (boardX + boardW), h);
            }
        } else if (lane.type === LANE_ROAD) {
            ctx.fillStyle = '#334155';
            ctx.fillRect(0, syTop, viewW, h);
            // Borda sutil do asfalto
            ctx.fillStyle = '#1E293B';
            ctx.fillRect(0, syTop + h - 3, viewW, 3);
            // Linha tracejada entre faixas consecutivas de avenida
            if (lane.hasDashedTop) {
                ctx.fillStyle = 'rgba(248, 250, 252, 0.55)';
                const dashW = cellSize * 0.48;
                const step = cellSize;
                for (let x = boardX % step; x < viewW; x += step) {
                    ctx.fillRect(x, syTop - 1.5, dashW, 3);
                }
            }
        } else if (lane.type === LANE_RIVER) {
            ctx.fillStyle = lane.variant === 0 ? '#2596E8' : '#1E88E5';
            ctx.fillRect(0, syTop, viewW, h);
            // Pequenas ondas animadas
            ctx.fillStyle = 'rgba(224, 242, 254, 0.35)';
            const waveShift = (waterAnimTime * 22 * lane.dir) % cellSize;
            for (let c = -1; c <= COLS + 1; c++) {
                const wx = boardX + c * cellSize + waveShift;
                const wy = syTop + cellSize * (0.28 + ((c + lane.row) & 1) * 0.38);
                ctx.fillRect(wx, wy, cellSize * 0.34, 3);
            }
        }
    }

    function drawBushOrRock(kind, col, syTop) {
        const cx = boardX + (col + 0.5) * cellSize;
        const cy = syTop + cellSize * 0.5;
        const r = cellSize * 0.36;

        // Sombra no chão
        ctx.fillStyle = 'rgba(15, 23, 42, 0.18)';
        ctx.beginPath();
        ctx.ellipse(cx, cy + r * 0.65, r * 0.95, r * 0.4, 0, 0, Math.PI * 2);
        ctx.fill();

        if (kind === 1) {
            // Arbusto estilizado
            ctx.fillStyle = '#2E7D32';
            ctx.beginPath();
            ctx.arc(cx - r * 0.35, cy + r * 0.08, r * 0.68, 0, Math.PI * 2);
            ctx.arc(cx + r * 0.35, cy + r * 0.08, r * 0.68, 0, Math.PI * 2);
            ctx.arc(cx, cy - r * 0.22, r * 0.78, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#4CAF50';
            ctx.beginPath();
            ctx.arc(cx - r * 0.18, cy - r * 0.28, r * 0.45, 0, Math.PI * 2);
            ctx.arc(cx + r * 0.24, cy - r * 0.1, r * 0.36, 0, Math.PI * 2);
            ctx.fill();
        } else {
            // Pedra estilizada
            ctx.fillStyle = '#64748B';
            drawRoundedRect(cx - r * 0.9, cy - r * 0.55, r * 1.8, r * 1.2, r * 0.45);
            ctx.fill();
            ctx.fillStyle = '#94A3B8';
            drawRoundedRect(cx - r * 0.72, cy - r * 0.45, r * 1.25, r * 0.65, r * 0.3);
            ctx.fill();
        }
    }

    function drawVehicle(v, dir, syTop) {
        const vx = boardX + v.x * cellSize;
        const vw = v.w * cellSize;
        const vh = cellSize * 0.72;
        const vy = syTop + (cellSize - vh) * 0.5;

        // Sombra sob o veículo
        ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
        drawRoundedRect(vx + 3, vy + 5, vw, vh, 8);
        ctx.fill();

        // Carroceria
        ctx.fillStyle = v.color;
        drawRoundedRect(vx, vy, vw, vh, 8);
        ctx.fill();

        // Faixa superior (teto / cabine)
        const isRight = dir > 0;
        if (v.kind === 2) {
            // Caminhão longo: baú claro + cabine colorida na frente
            const cabW = cellSize * 0.58;
            const cargoW = vw - cabW - 6;
            ctx.fillStyle = '#F1F5F9';
            drawRoundedRect(isRight ? vx + 3 : vx + cabW + 3, vy + 3, cargoW, vh - 6, 5);
            ctx.fill();
            ctx.fillStyle = 'rgba(15, 23, 42, 0.12)';
            ctx.fillRect(isRight ? vx + 8 : vx + cabW + 8, vy + vh * 0.48, cargoW - 10, 2);

            // Para-brisa da cabine
            ctx.fillStyle = '#BAE6FD';
            const glassX = isRight ? (vx + vw - cabW * 0.52) : (vx + cabW * 0.16);
            drawRoundedRect(glassX, vy + 5, cabW * 0.34, vh - 10, 3);
            ctx.fill();
        } else {
            // Carro compacto ou caminhonete
            const roofW = v.kind === 1 ? vw * 0.42 : vw * 0.52;
            const roofX = isRight ? (vx + vw * 0.22) : (vx + vw * 0.26);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
            drawRoundedRect(roofX, vy + 5, roofW, vh - 10, 5);
            ctx.fill();

            // Para-brisa dianteiro
            ctx.fillStyle = '#BAE6FD';
            const windX = isRight ? (roofX + roofW - 2) : (roofX - cellSize * 0.16);
            drawRoundedRect(windX, vy + 6, cellSize * 0.18, vh - 12, 3);
            ctx.fill();
        }

        // Faróis dianteiros
        ctx.fillStyle = '#FEF08A';
        const lightX = isRight ? (vx + vw - 4) : vx;
        ctx.fillRect(lightX, vy + 5, 4, 6);
        ctx.fillRect(lightX, vy + vh - 11, 4, 6);
    }

    function drawLog(log, syTop) {
        const lx = boardX + log.x * cellSize;
        const lw = log.w * cellSize;
        const lh = cellSize * 0.72;
        const ly = syTop + (cellSize - lh) * 0.5;

        // Sombra na água
        ctx.fillStyle = 'rgba(15, 23, 42, 0.24)';
        drawRoundedRect(lx + 2, ly + 5, lw, lh, lh * 0.42);
        ctx.fill();

        // Corpo do tronco
        ctx.fillStyle = '#8B5A2B';
        drawRoundedRect(lx, ly, lw, lh, lh * 0.42);
        ctx.fill();

        // Veios claros da madeira
        ctx.fillStyle = '#A67242';
        drawRoundedRect(lx + 6, ly + 4, lw - 12, lh * 0.34, 4);
        ctx.fill();

        // Pontas cortadas
        ctx.fillStyle = '#D7A97C';
        ctx.beginPath();
        ctx.ellipse(lx + 5, ly + lh * 0.5, 4, lh * 0.36, 0, 0, Math.PI * 2);
        ctx.ellipse(lx + lw - 5, ly + lh * 0.5, 4, lh * 0.36, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    function drawCoin(lane, syTop) {
        if (!lane.coinActive) return;
        let cx;
        if (lane.type === LANE_RIVER && lane.coinLogIdx >= 0) {
            const log = lane.entities[lane.coinLogIdx];
            if (!log || !log.active) return;
            cx = boardX + (log.x + lane.coinCol) * cellSize;
        } else {
            cx = boardX + (lane.coinCol + 0.5) * cellSize;
        }
        const cy = syTop + cellSize * 0.5 + Math.sin(coinAnimTime + lane.row) * 2.5;
        const spinScale = Math.max(0.22, Math.abs(Math.cos(coinAnimTime + lane.row * 0.7)));
        const r = cellSize * 0.24;

        // Sombra
        ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
        ctx.beginPath();
        ctx.ellipse(cx, syTop + cellSize * 0.78, r * spinScale * 0.9, r * 0.32, 0, 0, Math.PI * 2);
        ctx.fill();

        // Moeda dourada
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(spinScale, 1);
        ctx.fillStyle = '#FFC800';
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = '#D97706';
        ctx.stroke();

        ctx.fillStyle = '#FEF08A';
        ctx.beginPath();
        ctx.arc(-r * 0.2, -r * 0.2, r * 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    function drawCapybara() {
        if (!player.alive && player.deadMode === 'water') return;

        const px = worldToScreenX(player.col);
        const baseY = worldToScreenY(player.row);
        const hopArc = player.hopping ? Math.sin(player.hopT * Math.PI) * (cellSize * 0.38) : 0;

        // Animação de achatamento (squash & stretch)
        let scaleX = 1;
        let scaleY = 1;
        if (player.hopping) {
            scaleX = 0.88;
            scaleY = 1.14;
        } else if (player.squash > 0) {
            scaleX = 1 + player.squash * 0.16;
            scaleY = 1 - player.squash * 0.14;
        }
        if (!player.alive && player.deadMode === 'car') {
            scaleX = 1.35;
            scaleY = 0.45;
        }

        const sz = cellSize * 0.42;

        // Sombra no chão (diminui conforme altura do salto)
        const shadowScale = 1 - (hopArc / (cellSize * 1.1));
        ctx.fillStyle = 'rgba(15, 23, 42, 0.26)';
        ctx.beginPath();
        ctx.ellipse(px, baseY + sz * 0.55, sz * 0.95 * shadowScale, sz * 0.42 * shadowScale, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.translate(px, baseY - hopArc);
        ctx.scale(scaleX, scaleY);

        // Corpo fofinho marrom da capivara
        ctx.fillStyle = '#9C6644';
        drawRoundedRect(-sz * 0.85, -sz * 0.62, sz * 1.7, sz * 1.28, sz * 0.52);
        ctx.fill();

        // Topo iluminado
        ctx.fillStyle = '#B07D56';
        drawRoundedRect(-sz * 0.68, -sz * 0.52, sz * 1.36, sz * 0.68, sz * 0.36);
        ctx.fill();

        // Orelhinhas redondas
        ctx.fillStyle = '#7F4F24';
        ctx.beginPath();
        ctx.arc(-sz * 0.56, -sz * 0.52, sz * 0.24, 0, Math.PI * 2);
        ctx.arc(sz * 0.56, -sz * 0.52, sz * 0.24, 0, Math.PI * 2);
        ctx.fill();

        // Direção do focinho e olhinhos
        let headOffX = 0;
        let headOffY = 0;
        if (player.facing === 0) headOffY = -sz * 0.18;
        else if (player.facing === 1) headOffX = sz * 0.26;
        else if (player.facing === 2) headOffY = sz * 0.22;
        else if (player.facing === 3) headOffX = -sz * 0.26;

        // Focinho característico retangular-arredondado
        ctx.fillStyle = '#6F4518';
        drawRoundedRect(headOffX - sz * 0.42, headOffY - sz * 0.12, sz * 0.84, sz * 0.5, sz * 0.22);
        ctx.fill();

        // Narinas
        ctx.fillStyle = '#2B190B';
        ctx.beginPath();
        ctx.arc(headOffX - sz * 0.16, headOffY + sz * 0.12, sz * 0.06, 0, Math.PI * 2);
        ctx.arc(headOffX + sz * 0.16, headOffY + sz * 0.12, sz * 0.06, 0, Math.PI * 2);
        ctx.fill();

        // Olhinhos serenos (só quando não está virada totalmente de costas)
        if (player.facing !== 0) {
            ctx.fillStyle = '#1E1B18';
            ctx.beginPath();
            ctx.arc(headOffX - sz * 0.34, headOffY - sz * 0.22, sz * 0.09, 0, Math.PI * 2);
            ctx.arc(headOffX + sz * 0.34, headOffY - sz * 0.22, sz * 0.09, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.restore();
    }

    function render() {
        ctx.save();
        if (screenShake > 0) {
            const mag = screenShake * 18;
            ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
        }

        ctx.fillStyle = '#2C5E2E';
        ctx.fillRect(0, 0, viewW, viewH);

        // 1. Renderiza todas as faixas visíveis (de cima para baixo)
        for (let i = activeLanes.length - 1; i >= 0; i--) {
            const lane = activeLanes[i];
            const syCenter = worldToScreenY(lane.row);
            const syTop = syCenter - cellSize * 0.5;
            if (syTop > viewH + cellSize || syTop + cellSize < -cellSize) continue;

            drawLaneBackground(lane, syTop);

            if (lane.type === LANE_RIVER) {
                for (let j = 0; j < lane.entCount; j++) {
                    if (lane.entities[j].active) drawLog(lane.entities[j], syTop);
                }
            } else if (lane.type === LANE_GRASS) {
                for (let c = 0; c < COLS; c++) {
                    if (lane.bushes[c] !== 0) drawBushOrRock(lane.bushes[c], c, syTop);
                }
            }

            drawCoin(lane, syTop);
        }

        // 2. Capivara
        drawCapybara();

        // 3. Veículos desenhados após a capivara para profundidade de impacto
        for (let i = activeLanes.length - 1; i >= 0; i--) {
            const lane = activeLanes[i];
            if (lane.type !== LANE_ROAD) continue;
            const syTop = worldToScreenY(lane.row) - cellSize * 0.5;
            if (syTop > viewH + cellSize || syTop + cellSize < -cellSize) continue;
            for (let j = 0; j < lane.entCount; j++) {
                if (lane.entities[j].active) drawVehicle(lane.entities[j], lane.dir, syTop);
            }
        }

        // 4. Partículas
        for (let i = 0; i < MAX_PARTICLES; i++) {
            const p = particlePool[i];
            if (!p.active) continue;
            ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x - p.size * 0.5, p.y - p.size * 0.5, p.size, p.size);
        }
        ctx.globalAlpha = 1;

        ctx.restore();
    }

    /* ========================================================================
       11. LOOP PRINCIPAL (60 FPS COM deltaTime LIMITADO)
       ======================================================================== */
    let lastFrameTs = performance.now();

    function frame(now) {
        const dt = Math.min(0.05, Math.max(0, (now - lastFrameTs) / 1000));
        lastFrameTs = now;
        update(dt);
        render();
        requestAnimationFrame(frame);
    }

    syncSoundUI();
    showMenu();
    requestAnimationFrame(frame);
})();