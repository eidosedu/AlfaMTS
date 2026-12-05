/* ============================================================================
   CIDADE PIXEL — MOTOR 3/4 TOP-DOWN PIXEL ART (100% OFFLINE • ALFAMTS ARCADE)
   Quadrantes 8x8 • Auto-Bevel Orgânico • Expansão 75% Infinita • Simulação Viva
   ============================================================================ */
(function () {
    'use strict';

    const STORAGE_KEY = 'alfamts_arcade_cidadepixel_v1';
    const CHUNK_SIZE = 8;
    const BASE_TILE = 40;
    const EXPAND_THRESHOLD = 0.75;
    const MAX_UNDO = 30;

    const canvas = document.getElementById('city-canvas');
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    /* DOM */
    const elPctText = document.getElementById('hud-pct-text');
    const elPctFill = document.getElementById('hud-pct-fill');
    const elBtnExpand = document.getElementById('btn-expand');
    const elTimerWrap = document.getElementById('hud-timer');
    const elTimerText = document.getElementById('hud-timer-text');
    const elBtnUndo = document.getElementById('btn-undo');
    const elBtnZoomIn = document.getElementById('btn-zoom-in');
    const elBtnZoomOut = document.getElementById('btn-zoom-out');
    const elBtnMute = document.getElementById('btn-mute');
    const elIconOn = document.getElementById('icon-sound-on');
    const elIconOff = document.getElementById('icon-sound-off');
    const elBtnExit = document.getElementById('btn-exit');
    const elCatTabs = document.getElementById('category-tabs');
    const elItemsTray = document.getElementById('items-tray');
    const elModalClear = document.getElementById('modal-clear');
    const elModalTimeUp = document.getElementById('modal-timeup');

    /* ========================================================================
       1. CATÁLOGO DESACOPLADO (LIDO DE window.CidadePixelCatalog)
       ======================================================================== */
    const catalog = window.CidadePixelCatalog || { CATEGORIES: [], ITEMS: [] };
    const itemById = new Map();
    const spriteCache = new Map();

    catalog.ITEMS.forEach(item => {
        itemById.set(item.id, item);
        if (item.matrix && item.palette) {
            spriteCache.set(item.id, bakeSpriteCanvas(item.matrix, item.palette));
        }
    });

    function bakeSpriteCanvas(matrix, palette) {
        const rows = matrix.length;
        const cols = matrix[0] ? matrix[0].length : 1;
        const c = document.createElement('canvas');
        c.width = cols;
        c.height = rows;
        const g = c.getContext('2d');
        for (let r = 0; r < rows; r++) {
            const line = matrix[r];
            for (let x = 0; x < cols; x++) {
                const ch = line[x];
                if (ch === '.' || ch === ' ') continue;
                const col = palette[ch];
                if (!col) continue;
                g.fillStyle = col;
                g.fillRect(x, r, 1, 1);
            }
        }
        return c;
    }

    /* ========================================================================
       2. INTEGRAÇÃO SANDBOX ALFAMTS / KODULAR
       ======================================================================== */
    const urlParams = new URLSearchParams(window.location.search);
    const rawSessionSec = parseInt(urlParams.get('time'), 10);
    let sessionTimeLeft = (!isNaN(rawSessionSec) && rawSessionSec > 0) ? rawSessionSec : null;
    let lockedTimeUp = false;

    function exitToArcade() {
        saveCityState();
        if (window.AppInventor && typeof window.AppInventor.setWebViewString === 'function') {
            window.AppInventor.setWebViewString('VOLTAR_MENU');
        }
        if (window.parent && window.parent !== window) {
            try { window.parent.postMessage({ type: 'ARCADE_EXIT' }, '*'); } catch (e) {}
        }
    }

    window.receberTextoDoKodular = function () {};

    window.handleAndroidBack = function () {
        if (elModalClear.classList.contains('active')) {
            elModalClear.classList.remove('active');
            return;
        }
        exitToArcade();
    };

    window.addEventListener('message', (e) => {
        if (e.data && e.data.type === 'ARCADE_TIME_UP') {
            triggerTimeUp();
        }
    });

    function triggerTimeUp() {
        lockedTimeUp = true;
        saveCityState();
        elModalClear.classList.remove('active');
        elModalTimeUp.classList.add('active');
    }

    /* ========================================================================
       3. ÁUDIO PROCEDURAL (WEB AUDIO API)
       ======================================================================== */
    let muted = false;
    const SFX = (function () {
        let actx = null;
        function ensure() {
            if (!actx) {
                const AC = window.AudioContext || window.webkitAudioContext;
                if (!AC) return null;
                actx = new AC();
            }
            if (actx.state === 'suspended') actx.resume().catch(() => {});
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
            if (f2 !== f1) osc.frequency.exponentialRampToValueAtTime(Math.max(30, f2), t0 + dur);
            g.gain.setValueAtTime(vol, t0);
            g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
            osc.connect(g);
            g.connect(c.destination);
            osc.start(t0);
            osc.stop(t0 + dur + 0.01);
        }
        return {
            unlock: ensure,
            place()  { tone('triangle', 340, 520, 0.07, 0.11); },
            water()  { tone('sine', 420, 680, 0.08, 0.09); },
            build()  { tone('square', 260, 420, 0.07, 0.08); tone('triangle', 520, 660, 0.09, 0.09, 0.05); },
            erase()  { tone('sine', 280, 150, 0.07, 0.09); },
            expand() { [523, 659, 784, 1046].forEach((f, i) => tone('triangle', f, f, 0.11, 0.1, i * 0.06)); },
            click()  { tone('sine', 600, 720, 0.04, 0.06); }
        };
    })();

    function syncMuteUI() {
        elIconOn.style.display = muted ? 'none' : 'block';
        elIconOff.style.display = muted ? 'block' : 'none';
        elBtnMute.classList.toggle('muted', muted);
    }

    /* ========================================================================
       4. ESTADO DO MUNDO (QUADRANTES 8x8, CÂMERA, UNDO E AUTO-SAVE)
       ======================================================================== */
    let chunks = new Set();        // "qx,qy"
    let tiles = new Map();         // "tx,ty" -> { id, root: true, w, h } | { id, root: false, rx, ry }
    let undoStack = [];
    let fillStats = { filled: 0, total: 256, ratio: 0 };
    let canExpand = false;
    let highlightExpand = false;

    const cam = { x: 8 * BASE_TILE, y: 8 * BASE_TILE, zoom: 1.0, minZoom: 0.48, maxZoom: 2.0 };
    let activeCategoryId = catalog.CATEGORIES[0] ? catalog.CATEGORIES[0].id : null;
    let activeItemId = catalog.ITEMS[0] ? catalog.ITEMS[0].id : null;

    function initDefaultChunks() {
        chunks = new Set(['0,0', '1,0', '0,1', '1,1']);
        tiles = new Map();
        cam.x = CHUNK_SIZE * BASE_TILE;
        cam.y = CHUNK_SIZE * BASE_TILE;
        cam.zoom = 1.0;
    }

    function tileKey(tx, ty) { return `${tx},${ty}`; }
    function chunkKey(qx, qy) { return `${qx},${qy}`; }
    function tileToChunk(tx, ty) {
        return { qx: Math.floor(tx / CHUNK_SIZE), qy: Math.floor(ty / CHUNK_SIZE) };
    }
    function isTileInActiveChunk(tx, ty) {
        const c = tileToChunk(tx, ty);
        return chunks.has(chunkKey(c.qx, c.qy));
    }

    function snapshotState() {
        return {
            chunks: Array.from(chunks),
            tiles: Array.from(tiles.entries())
        };
    }

    function pushUndo() {
        undoStack.push(snapshotState());
        if (undoStack.length > MAX_UNDO) undoStack.shift();
        elBtnUndo.disabled = undoStack.length === 0;
    }

    function applyUndo() {
        if (lockedTimeUp || undoStack.length === 0) return;
        const snap = undoStack.pop();
        chunks = new Set(snap.chunks);
        tiles = new Map(snap.tiles);
        elBtnUndo.disabled = undoStack.length === 0;
        recalcFillStats();
        rebuildLivingAgents();
        saveCityState();
        SFX.erase();
    }

    function saveCityState() {
        try {
            const payload = {
                chunks: Array.from(chunks),
                tiles: Array.from(tiles.entries()),
                cam: { x: cam.x, y: cam.y, zoom: cam.zoom },
                muted,
                undo: undoStack.slice(-10)
            };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
        } catch (e) {}
    }

    function loadCityState() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) { initDefaultChunks(); return; }
            const p = JSON.parse(raw);
            if (!p || !Array.isArray(p.chunks) || p.chunks.length === 0) {
                initDefaultChunks();
                return;
            }
            chunks = new Set(p.chunks);
            tiles = new Map(Array.isArray(p.tiles) ? p.tiles : []);
            if (p.cam) {
                cam.x = Number(p.cam.x) || CHUNK_SIZE * BASE_TILE;
                cam.y = Number(p.cam.y) || CHUNK_SIZE * BASE_TILE;
                cam.zoom = Math.max(cam.minZoom, Math.min(cam.maxZoom, Number(p.cam.zoom) || 1.0));
            }
            muted = !!p.muted;
            if (Array.isArray(p.undo)) undoStack = p.undo;
            elBtnUndo.disabled = undoStack.length === 0;
        } catch (e) {
            initDefaultChunks();
        }
    }

    function recalcFillStats() {
        const total = chunks.size * CHUNK_SIZE * CHUNK_SIZE;
        let filled = 0;
        tiles.forEach((cell) => {
            const def = itemById.get(cell.id);
            if (!def || def.countsAsFilled !== false) {
                filled++;
            }
        });
        const ratio = total > 0 ? filled / total : 0;
        fillStats = { filled, total, ratio };
        canExpand = ratio >= EXPAND_THRESHOLD;

        const pctInt = Math.min(100, Math.floor(ratio * 100));
        elPctText.textContent = `${pctInt}% / 75%`;
        elPctFill.style.width = `${Math.min(100, ratio * 100)}%`;
        elBtnExpand.classList.toggle('hidden', !canExpand);
        if (!canExpand) highlightExpand = false;
    }

    function getExpandableGhostChunks() {
        if (!canExpand) return [];
        const adj = new Map();
        const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        chunks.forEach(k => {
            const [qx, qy] = k.split(',').map(Number);
            for (let i = 0; i < 4; i++) {
                const nx = qx + dirs[i][0];
                const ny = qy + dirs[i][1];
                const nk = chunkKey(nx, ny);
                if (!chunks.has(nk) && !adj.has(nk)) {
                    adj.set(nk, { qx: nx, qy: ny, key: nk });
                }
            }
        });
        return Array.from(adj.values());
    }

    /* ========================================================================
       5. EDIÇÃO DO MAPA (MULTI-TILE, ARRASTE CONTÍNUO E BORRACHA)
       ======================================================================== */
    function eraseFootprintAt(tx, ty) {
        const k = tileKey(tx, ty);
        const cell = tiles.get(k);
        if (!cell) return false;
        const rx = cell.root ? tx : cell.rx;
        const ry = cell.root ? ty : cell.ry;
        const rootCell = tiles.get(tileKey(rx, ry));
        const w = rootCell ? (rootCell.w || 1) : 1;
        const h = rootCell ? (rootCell.h || 1) : 1;

        for (let dy = 0; dy < h; dy++) {
            for (let dx = 0; dx < w; dx++) {
                tiles.delete(tileKey(rx + dx, ry + dy));
            }
        }
        return true;
    }

    function canPlaceItemAt(item, tx, ty) {
        const w = item.w || 1;
        const h = item.h || 1;
        for (let dy = 0; dy < h; dy++) {
            for (let dx = 0; dx < w; dx++) {
                if (!isTileInActiveChunk(tx + dx, ty + dy)) return false;
            }
        }
        return true;
    }

    function placeItemAt(item, tx, ty) {
        if (!canPlaceItemAt(item, tx, ty)) return false;
        const w = item.w || 1;
        const h = item.h || 1;

        // Evita retrabalho se já for exatamente o mesmo 1x1
        if (w === 1 && h === 1) {
            const cur = tiles.get(tileKey(tx, ty));
            if (cur && cur.id === item.id && cur.root) return false;
        }

        // Remove qualquer objeto anterior sob a área ocupada
        for (let dy = 0; dy < h; dy++) {
            for (let dx = 0; dx < w; dx++) {
                eraseFootprintAt(tx + dx, ty + dy);
            }
        }

        // Grava âncora + células auxiliares
        for (let dy = 0; dy < h; dy++) {
            for (let dx = 0; dx < w; dx++) {
                const isRoot = (dx === 0 && dy === 0);
                tiles.set(tileKey(tx + dx, ty + dy), isRoot
                    ? { id: item.id, root: true, w, h }
                    : { id: item.id, root: false, rx: tx, ry: ty }
                );
            }
        }
        return true;
    }

    /* ========================================================================
       6. SIMULAÇÃO VIVA (PATINHOS, BARQUINHOS, MORADORES, FUMAÇA E NUVENS)
       ======================================================================== */
    const waterAgents = [];    // { kind: 'duck'|'boat', x, y, vx, vy, timer }
    const pedestrians = [];    // { x, y, vx, vy, color, timer }
    const smokePuffs = [];     // { x, y, vy, life, maxLife }
    const clouds = [
        { x: 120, y: 90, w: 190, h: 74, spd: 12 },
        { x: 520, y: 260, w: 230, h: 86, spd: 9 },
        { x: 860, y: 460, w: 170, h: 68, spd: 14 }
    ];
    let animTime = 0;
    let smokeTimer = 0;

    function rebuildLivingAgents() {
        waterAgents.length = 0;
        pedestrians.length = 0;

        const waterCells = [];
        const walkCells = [];

        tiles.forEach((cell, key) => {
            const def = itemById.get(cell.id);
            if (!def) return;
            const [tx, ty] = key.split(',').map(Number);
            if (def.behavior === 'water' || def.spawns === 'duck' || def.spawns === 'boat') {
                waterCells.push({ tx, ty, spawn: def.spawns || 'duck' });
            } else if (def.behavior === 'path' || def.behavior === 'plaza' || def.spawns === 'pedestrian') {
                walkCells.push({ tx, ty });
            }
        });

        const maxWater = Math.min(10, Math.ceil(waterCells.length / 8));
        for (let i = 0; i < maxWater && waterCells.length > 0; i++) {
            const pick = waterCells[Math.floor(Math.random() * waterCells.length)];
            waterAgents.push({
                kind: (i % 3 === 0) ? 'boat' : 'duck',
                x: pick.tx + 0.5,
                y: pick.ty + 0.5,
                vx: 0, vy: 0,
                timer: Math.random() * 2
            });
        }

        const pedColors = ['#EF4444', '#3B82F6', '#F59E0B', '#A855F7', '#EC4899'];
        const maxPed = Math.min(14, Math.ceil(walkCells.length / 6));
        for (let i = 0; i < maxPed && walkCells.length > 0; i++) {
            const pick = walkCells[Math.floor(Math.random() * walkCells.length)];
            pedestrians.push({
                x: pick.tx + 0.5,
                y: pick.ty + 0.5,
                vx: 0, vy: 0,
                color: pedColors[i % pedColors.length],
                timer: Math.random() * 1.5
            });
        }
    }

    function updateLivingAgents(dt) {
        animTime += dt;

        // Nuvens
        for (let i = 0; i < clouds.length; i++) {
            clouds[i].x += clouds[i].spd * dt;
            if (clouds[i].x > 1600) clouds[i].x = -320;
        }

        // Patinhos e barquinhos
        for (let i = 0; i < waterAgents.length; i++) {
            const a = waterAgents[i];
            a.timer -= dt;
            if (a.timer <= 0) {
                a.timer = 1.6 + Math.random() * 2.2;
                const ang = Math.random() * Math.PI * 2;
                const spd = a.kind === 'boat' ? 0.35 : 0.5;
                a.vx = Math.cos(ang) * spd;
                a.vy = Math.sin(ang) * spd;
            }
            const nx = a.x + a.vx * dt;
            const ny = a.y + a.vy * dt;
            const cell = tiles.get(tileKey(Math.floor(nx), Math.floor(ny)));
            const def = cell ? itemById.get(cell.id) : null;
            if (def && def.behavior === 'water') {
                a.x = nx; a.y = ny;
            } else {
                a.vx = -a.vx; a.vy = -a.vy;
            }
        }

        // Moradores nos caminhos/praças
        for (let i = 0; i < pedestrians.length; i++) {
            const p = pedestrians[i];
            p.timer -= dt;
            if (p.timer <= 0) {
                p.timer = 1.2 + Math.random() * 2.0;
                const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1], [0, 0]];
                const d = dirs[Math.floor(Math.random() * dirs.length)];
                p.vx = d[0] * 0.75;
                p.vy = d[1] * 0.75;
            }
            const nx = p.x + p.vx * dt;
            const ny = p.y + p.vy * dt;
            const cell = tiles.get(tileKey(Math.floor(nx), Math.floor(ny)));
            const def = cell ? itemById.get(cell.id) : null;
            if (def && (def.behavior === 'path' || def.behavior === 'plaza')) {
                p.x = nx; p.y = ny;
            } else {
                p.vx = -p.vx; p.vy = -p.vy;
            }
        }

        // Fumaça nas chaminés das construções
        smokeTimer -= dt;
        if (smokeTimer <= 0) {
            smokeTimer = 0.65;
            tiles.forEach((cell, key) => {
                if (!cell.root) return;
                const def = itemById.get(cell.id);
                if (!def || def.behavior !== 'building' || Math.random() > 0.35) return;
                const [tx, ty] = key.split(',').map(Number);
                smokePuffs.push({
                    x: (tx + (cell.w || 1) * 0.7) * BASE_TILE,
                    y: (ty + 0.15) * BASE_TILE,
                    vy: -14 - Math.random() * 8,
                    life: 1.4,
                    maxLife: 1.4
                });
            });
        }

        for (let i = smokePuffs.length - 1; i >= 0; i--) {
            const s = smokePuffs[i];
            s.y += s.vy * dt;
            s.x += Math.sin(animTime * 3 + i) * 5 * dt;
            s.life -= dt;
            if (s.life <= 0) smokePuffs.splice(i, 1);
        }
    }

    /* ========================================================================
       7. RENDERIZAÇÃO 3/4 TOP-DOWN + AUTO-BEVEL ORGÂNICO
       ======================================================================== */
    function getBehaviorAt(tx, ty) {
        const c = tiles.get(tileKey(tx, ty));
        if (!c) return null;
        const d = itemById.get(c.id);
        return d ? d.behavior : null;
    }

    function drawAutoBevelTerrain(tx, ty, behavior, px, py, sz) {
        const sameN = getBehaviorAt(tx, ty - 1) === behavior;
        const sameS = getBehaviorAt(tx, ty + 1) === behavior;
        const sameW = getBehaviorAt(tx - 1, ty) === behavior;
        const sameE = getBehaviorAt(tx + 1, ty) === behavior;

        const bev = Math.max(4, Math.floor(sz * 0.22));
        const shore = Math.max(3, Math.floor(sz * 0.14));

        // Base de grama sob bordas arredondadas
        ctx.fillStyle = ((tx + ty) & 1) === 0 ? '#58C432' : '#4FB82B';
        ctx.fillRect(px, py, sz, sz);

        if (behavior === 'water') {
            // Margem orgânica de areia nas bordas que tocam não-água
            ctx.fillStyle = '#E0C28C';
            ctx.fillRect(px, py, sz, sz);

            // Recorte pixelado nos cantos externos da areia
            ctx.fillStyle = ((tx + ty) & 1) === 0 ? '#58C432' : '#4FB82B';
            if (!sameN && !sameW) ctx.fillRect(px, py, bev, bev);
            if (!sameN && !sameE) ctx.fillRect(px + sz - bev, py, bev, bev);
            if (!sameS && !sameW) ctx.fillRect(px, py + sz - bev, bev, bev);
            if (!sameS && !sameE) ctx.fillRect(px + sz - bev, py + sz - bev, bev, bev);

            // Água azul cristalina recuada nas bordas externas
            const ix = px + (sameW ? 0 : shore);
            const iy = py + (sameN ? 0 : shore);
            const iw = sz - (sameW ? 0 : shore) - (sameE ? 0 : shore);
            const ih = sz - (sameN ? 0 : shore) - (sameS ? 0 : shore);
            ctx.fillStyle = '#3B9EFF';
            ctx.fillRect(ix, iy, iw, ih);

            // Auto-bevel nos cantos externos da água
            ctx.fillStyle = '#E0C28C';
            const wb = Math.max(3, Math.floor(bev * 0.7));
            if (!sameN && !sameW) ctx.fillRect(ix, iy, wb, wb);
            if (!sameN && !sameE) ctx.fillRect(ix + iw - wb, iy, wb, wb);
            if (!sameS && !sameW) ctx.fillRect(ix, iy + ih - wb, wb, wb);
            if (!sameS && !sameE) ctx.fillRect(ix + iw - wb, iy + ih - wb, wb, wb);

            // Reflexo animado de onda
            const waveX = ix + ((Math.floor(animTime * 8 + tx * 7 + ty * 3)) % Math.max(6, iw - 8));
            ctx.fillStyle = 'rgba(224, 242, 254, 0.72)';
            ctx.fillRect(waveX, iy + Math.floor(ih * 0.35), Math.min(10, iw * 0.35), 3);
            return;
        }

        if (behavior === 'path') {
            ctx.fillStyle = '#B88454';
            ctx.fillRect(px, py, sz, sz);
            ctx.fillStyle = '#C99665';
            ctx.fillRect(px + 6, py + 6, sz - 12, sz - 12);

            // Cantos arredondados em pixel art
            ctx.fillStyle = ((tx + ty) & 1) === 0 ? '#58C432' : '#4FB82B';
            if (!sameN && !sameW) ctx.fillRect(px, py, bev, bev);
            if (!sameN && !sameE) ctx.fillRect(px + sz - bev, py, bev, bev);
            if (!sameS && !sameW) ctx.fillRect(px, py + sz - bev, bev, bev);
            if (!sameS && !sameE) ctx.fillRect(px + sz - bev, py + sz - bev, bev, bev);
            return;
        }

        if (behavior === 'plaza') {
            ctx.fillStyle = '#CBD5E1';
            ctx.fillRect(px, py, sz, sz);
            ctx.fillStyle = '#E2E8F0';
            ctx.fillRect(px + 2, py + 2, sz - 4, sz - 4);
            ctx.fillStyle = '#94A3B8';
            ctx.fillRect(px + Math.floor(sz * 0.5), py + 2, 2, sz - 4);
            ctx.fillRect(px + 2, py + Math.floor(sz * 0.5), sz - 4, 2);

            ctx.fillStyle = ((tx + ty) & 1) === 0 ? '#58C432' : '#4FB82B';
            if (!sameN && !sameW) ctx.fillRect(px, py, bev, bev);
            if (!sameN && !sameE) ctx.fillRect(px + sz - bev, py, bev, bev);
            if (!sameS && !sameW) ctx.fillRect(px, py + sz - bev, bev, bev);
            if (!sameS && !sameE) ctx.fillRect(px + sz - bev, py + sz - bev, bev, bev);
            return;
        }

        if (behavior === 'farmland') {
            ctx.fillStyle = '#8C5A32';
            ctx.fillRect(px, py, sz, sz);
            ctx.fillStyle = '#6D4221';
            for (let y = 5; y < sz - 4; y += 8) {
                ctx.fillRect(px + 3, py + y, sz - 6, 3);
            }
        }
    }

    function screenToWorld(sx, sy) {
        return {
            wx: (sx - canvas.width * 0.5) / cam.zoom + cam.x,
            wy: (sy - canvas.height * 0.5) / cam.zoom + cam.y
        };
    }

    function worldToTile(wx, wy) {
        return {
            tx: Math.floor(wx / BASE_TILE),
            ty: Math.floor(wy / BASE_TILE)
        };
    }

    let hoverTile = null;

    function render() {
        ctx.imageSmoothingEnabled = false;
        ctx.fillStyle = '#87CEEB';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.save();
        ctx.translate(Math.round(canvas.width * 0.5), Math.round(canvas.height * 0.5));
        ctx.scale(cam.zoom, cam.zoom);
        ctx.translate(Math.round(-cam.x), Math.round(-cam.y));

        // 1. Chão dos quadrantes ativos (terra virgem demarcada)
        chunks.forEach(k => {
            const [qx, qy] = k.split(',').map(Number);
            const ox = qx * CHUNK_SIZE * BASE_TILE;
            const oy = qy * CHUNK_SIZE * BASE_TILE;
            const cw = CHUNK_SIZE * BASE_TILE;

            // Sombra da ilha no céu
            ctx.fillStyle = 'rgba(40, 30, 26, 0.22)';
            ctx.fillRect(ox + 6, oy + 10, cw, cw);

            for (let ly = 0; ly < CHUNK_SIZE; ly++) {
                for (let lx = 0; lx < CHUNK_SIZE; lx++) {
                    const tx = qx * CHUNK_SIZE + lx;
                    const ty = qy * CHUNK_SIZE + ly;
                    ctx.fillStyle = ((tx + ty) & 1) === 0 ? '#E8D5B5' : '#DFCA9F';
                    ctx.fillRect(tx * BASE_TILE, ty * BASE_TILE, BASE_TILE, BASE_TILE);
                }
            }

            // Borda sutil do quadrante 8x8
            ctx.strokeStyle = 'rgba(40, 30, 26, 0.16)';
            ctx.lineWidth = 2;
            ctx.strokeRect(ox + 1, oy + 1, cw - 2, cw - 2);
        });

        // 2. Quadrantes fantasmas '+' para expansão quando >= 75%
        if (canExpand) {
            const ghosts = getExpandableGhostChunks();
            const pulse = 0.28 + Math.sin(animTime * 4) * 0.1;
            ghosts.forEach(g => {
                const ox = g.qx * CHUNK_SIZE * BASE_TILE;
                const oy = g.qy * CHUNK_SIZE * BASE_TILE;
                const cw = CHUNK_SIZE * BASE_TILE;
                ctx.fillStyle = highlightExpand
                    ? `rgba(88, 196, 50, ${pulse + 0.18})`
                    : `rgba(255, 255, 255, ${pulse})`;
                ctx.fillRect(ox + 4, oy + 4, cw - 8, cw - 8);
                ctx.strokeStyle = '#58C432';
                ctx.lineWidth = 4;
                ctx.strokeRect(ox + 6, oy + 6, cw - 12, cw - 12);

                // Ícone '+' centralizado
                const cx = ox + cw * 0.5;
                const cy = oy + cw * 0.5;
                ctx.fillStyle = '#281E1A';
                ctx.fillRect(cx - 22, cy - 5, 44, 10);
                ctx.fillRect(cx - 5, cy - 22, 10, 44);
                ctx.fillStyle = '#FFFFFF';
                ctx.fillRect(cx - 19, cy - 3, 38, 6);
                ctx.fillRect(cx - 3, cy - 19, 6, 38);
            });
        }

        // 3. Camada de Terrenos (grama, água, caminhos, praças, plantações)
        const structures = [];
        tiles.forEach((cell, key) => {
            const [tx, ty] = key.split(',').map(Number);
            const def = itemById.get(cell.id);
            const px = tx * BASE_TILE;
            const py = ty * BASE_TILE;

            if (!def) {
                // Fallback seguro para ID removido do catálogo
                ctx.fillStyle = '#CBD5E1';
                ctx.fillRect(px + 2, py + 2, BASE_TILE - 4, BASE_TILE - 4);
                return;
            }

            if (def.behavior === 'grass') {
                ctx.fillStyle = ((tx + ty) & 1) === 0 ? '#58C432' : '#4FB82B';
                ctx.fillRect(px, py, BASE_TILE, BASE_TILE);
            } else if (def.behavior === 'water' || def.behavior === 'path' || def.behavior === 'plaza' || def.behavior === 'farmland') {
                drawAutoBevelTerrain(tx, ty, def.behavior, px, py, BASE_TILE);
                if (def.behavior === 'farmland' && cell.root) {
                    structures.push({ tx, ty, cell, def });
                }
            } else if (cell.root) {
                // Base verde sob árvores, cercas e construções
                const w = cell.w || 1;
                const h = cell.h || 1;
                if (def.behavior !== 'bridge') {
                    for (let dy = 0; dy < h; dy++) {
                        for (let dx = 0; dx < w; dx++) {
                            ctx.fillStyle = ((tx + dx + ty + dy) & 1) === 0 ? '#58C432' : '#4FB82B';
                            ctx.fillRect((tx + dx) * BASE_TILE, (ty + dy) * BASE_TILE, BASE_TILE, BASE_TILE);
                        }
                    }
                } else {
                    drawAutoBevelTerrain(tx, ty, 'water', px, py, BASE_TILE);
                }
                structures.push({ tx, ty, cell, def });
            }
        });

        // 4. Agentes vivos na água (patinhos e barquinhos)
        for (let i = 0; i < waterAgents.length; i++) {
            const a = waterAgents[i];
            const ax = a.x * BASE_TILE;
            const ay = a.y * BASE_TILE + Math.sin(animTime * 4 + i) * 1.5;
            if (a.kind === 'duck') {
                ctx.fillStyle = '#FACC15';
                ctx.fillRect(ax - 5, ay - 3, 10, 7);
                ctx.fillStyle = '#F97316';
                ctx.fillRect(ax + 4, ay - 2, 4, 3);
                ctx.fillStyle = '#281E1A';
                ctx.fillRect(ax + 2, ay - 2, 2, 2);
            } else {
                ctx.fillStyle = '#92400E';
                ctx.fillRect(ax - 8, ay - 3, 16, 7);
                ctx.fillStyle = '#FFFFFF';
                ctx.fillRect(ax - 2, ay - 10, 7, 7);
                ctx.fillStyle = '#281E1A';
                ctx.fillRect(ax - 3, ay - 11, 2, 9);
            }
        }

        // 5. Ordenação Y (depth sort 3/4) e desenho de construções/objetos + moradores
        structures.sort((a, b) => (a.ty + (a.cell.h || 1)) - (b.ty + (b.cell.h || 1)));
        for (let i = 0; i < structures.length; i++) {
            const st = structures[i];
            const spr = spriteCache.get(st.def.id);
            const px = st.tx * BASE_TILE;
            const py = st.ty * BASE_TILE;
            const sw = (st.cell.w || 1) * BASE_TILE;
            const sh = (st.cell.h || 1) * BASE_TILE;

            // Sombra projetada suave no solo
            if (st.def.behavior === 'building' || st.def.behavior === 'prop') {
                ctx.fillStyle = 'rgba(40, 30, 26, 0.22)';
                ctx.fillRect(px + 4, py + sh - 8, sw - 2, 10);
            }

            if (spr) {
                // Projeção 3/4: permite leve elevação vertical para telhados/copas
                const lift = st.def.behavior === 'building' ? Math.floor(BASE_TILE * 0.22) : 0;
                ctx.drawImage(spr, px, py - lift, sw, sh + lift);
            }
        }

        // Moradores pixelados
        for (let i = 0; i < pedestrians.length; i++) {
            const p = pedestrians[i];
            const px = p.x * BASE_TILE;
            const py = p.y * BASE_TILE - Math.abs(Math.sin(animTime * 8 + i)) * 2.5;
            ctx.fillStyle = 'rgba(40, 30, 26, 0.25)';
            ctx.fillRect(px - 4, py + 4, 8, 3);
            ctx.fillStyle = p.color;
            ctx.fillRect(px - 4, py - 3, 8, 7);
            ctx.fillStyle = '#F6C79B';
            ctx.fillRect(px - 3, py - 8, 6, 5);
            ctx.fillStyle = '#281E1A';
            ctx.fillRect(px - 3, py - 9, 6, 2);
        }

        // Fumaça das chaminés
        for (let i = 0; i < smokePuffs.length; i++) {
            const s = smokePuffs[i];
            ctx.fillStyle = `rgba(255, 255, 255, ${(s.life / s.maxLife) * 0.65})`;
            const r = 4 + (1 - s.life / s.maxLife) * 5;
            ctx.fillRect(s.x - r * 0.5, s.y - r * 0.5, r, r);
        }

        // 6. Pré-visualização fantasma (verde/vermelha) para itens multi-tile
        const selItem = itemById.get(activeItemId);
        if (hoverTile && selItem && selItem.behavior !== 'tool' && !lockedTimeUp) {
            const ok = canPlaceItemAt(selItem, hoverTile.tx, hoverTile.ty);
            const w = (selItem.w || 1) * BASE_TILE;
            const h = (selItem.h || 1) * BASE_TILE;
            const px = hoverTile.tx * BASE_TILE;
            const py = hoverTile.ty * BASE_TILE;
            ctx.fillStyle = ok ? 'rgba(88, 196, 50, 0.36)' : 'rgba(239, 68, 68, 0.42)';
            ctx.fillRect(px, py, w, h);
            ctx.strokeStyle = ok ? '#58C432' : '#EF4444';
            ctx.lineWidth = 3;
            ctx.strokeRect(px + 1, py + 1, w - 2, h - 2);
        }

        // 7. Sombra suave de nuvens passando
        ctx.fillStyle = 'rgba(40, 30, 26, 0.06)';
        for (let i = 0; i < clouds.length; i++) {
            const cl = clouds[i];
            ctx.fillRect(cl.x, cl.y, cl.w, cl.h);
        }

        ctx.restore();
    }

    /* ========================================================================
       8. INTERFACE DINÂMICA (ABAS E MINIATURAS RENDERIZADAS EM CANVAS)
       ======================================================================== */
    function renderCategories() {
        elCatTabs.innerHTML = '';
        catalog.CATEGORIES.forEach(cat => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `cat-tab ${cat.id === activeCategoryId ? 'active' : ''}`;
            btn.innerHTML = `${cat.iconSvg || ''}<span>${cat.label}</span>`;
            btn.onclick = () => {
                SFX.unlock();
                SFX.click();
                activeCategoryId = cat.id;
                const first = catalog.ITEMS.find(i => i.category === cat.id);
                if (first && first.id !== 'tool_clear') activeItemId = first.id;
                renderCategories();
                renderItemsTray();
            };
            elCatTabs.appendChild(btn);
        });
    }

    function renderItemsTray() {
        elItemsTray.innerHTML = '';
        const list = catalog.ITEMS.filter(i => i.category === activeCategoryId);
        list.forEach(item => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `item-btn ${item.id === activeItemId ? 'active' : ''}`;

            const thumb = document.createElement('canvas');
            thumb.width = 40;
            thumb.height = 40;
            thumb.className = 'item-thumb';
            const tg = thumb.getContext('2d');
            tg.imageSmoothingEnabled = false;
            const spr = spriteCache.get(item.id);
            if (spr) {
                const scale = Math.min(36 / spr.width, 36 / spr.height);
                const dw = Math.round(spr.width * scale);
                const dh = Math.round(spr.height * scale);
                tg.drawImage(spr, Math.floor((40 - dw) / 2), Math.floor((40 - dh) / 2), dw, dh);
            }
            btn.appendChild(thumb);

            const lbl = document.createElement('span');
            lbl.className = 'item-name';
            lbl.textContent = item.name;
            btn.appendChild(lbl);

            if ((item.w || 1) > 1 || (item.h || 1) > 1) {
                const sz = document.createElement('span');
                sz.className = 'item-size-badge';
                sz.textContent = `${item.w}x${item.h}`;
                btn.appendChild(sz);
            }

            btn.onclick = () => {
                SFX.unlock();
                SFX.click();
                if (item.id === 'tool_clear') {
                    if (!lockedTimeUp) elModalClear.classList.add('active');
                    return;
                }
                activeItemId = item.id;
                renderItemsTray();
            };
            elItemsTray.appendChild(btn);
        });
    }

    /* ========================================================================
       9. CONTROLES DE PONTEIRO (PINTURA CONTÍNUA, MULTI-TILE, PAN E EXPANSÃO)
       ======================================================================== */
    let ptrDown = false;
    let isPanning = false;
    let lastPtr = { x: 0, y: 0 };
    let strokePushedUndo = false;

    function tryExpandGhostAt(tx, ty) {
        if (!canExpand) return false;
        const c = tileToChunk(tx, ty);
        const ghosts = getExpandableGhostChunks();
        const found = ghosts.find(g => g.qx === c.qx && g.qy === c.qy);
        if (!found) return false;
        pushUndo();
        chunks.add(found.key);
        highlightExpand = false;
        recalcFillStats();
        saveCityState();
        SFX.expand();
        return true;
    }

    function applyToolAt(tx, ty) {
        if (lockedTimeUp) return;
        const item = itemById.get(activeItemId);
        if (!item) return;

        if (item.id === 'tool_erase') {
            if (!strokePushedUndo) { pushUndo(); strokePushedUndo = true; }
            if (eraseFootprintAt(tx, ty)) {
                SFX.erase();
                recalcFillStats();
                rebuildLivingAgents();
            }
            return;
        }

        if (item.behavior === 'tool') return;
        if (!strokePushedUndo) { pushUndo(); strokePushedUndo = true; }

        if (placeItemAt(item, tx, ty)) {
            if (item.behavior === 'water') SFX.water();
            else if (item.behavior === 'building') SFX.build();
            else SFX.place();
            recalcFillStats();
            rebuildLivingAgents();
        }
    }

    canvas.addEventListener('pointerdown', (e) => {
        if (lockedTimeUp) return;
        e.preventDefault();
        SFX.unlock();
        ptrDown = true;
        strokePushedUndo = false;
        lastPtr = { x: e.clientX, y: e.clientY };

        const w = screenToWorld(e.clientX, e.clientY);
        const t = worldToTile(w.wx, w.wy);
        hoverTile = t;

        // Verifica toque em quadrante fantasma '+'
        if (tryExpandGhostAt(t.tx, t.ty)) {
            ptrDown = false;
            return;
        }

        const sel = itemById.get(activeItemId);
        isPanning = (e.button === 1 || e.button === 2 || (sel && sel.id === 'tool_pan'));

        if (!isPanning && sel && ((sel.w || 1) === 1 && (sel.h || 1) === 1)) {
            applyToolAt(t.tx, t.ty);
        }
        try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    });

    canvas.addEventListener('pointermove', (e) => {
        const w = screenToWorld(e.clientX, e.clientY);
        const t = worldToTile(w.wx, w.wy);
        hoverTile = t;

        if (!ptrDown || lockedTimeUp) return;
        if (isPanning) {
            const dx = e.clientX - lastPtr.x;
            const dy = e.clientY - lastPtr.y;
            lastPtr = { x: e.clientX, y: e.clientY };
            cam.x -= dx / cam.zoom;
            cam.y -= dy / cam.zoom;
            return;
        }

        const sel = itemById.get(activeItemId);
        if (sel && ((sel.w || 1) === 1 && (sel.h || 1) === 1)) {
            applyToolAt(t.tx, t.ty);
        }
    });

    function endPointer() {
        if (!ptrDown) return;
        const sel = itemById.get(activeItemId);
        if (!isPanning && hoverTile && sel && ((sel.w || 1) > 1 || (sel.h || 1) > 1)) {
            applyToolAt(hoverTile.tx, hoverTile.ty);
        }
        ptrDown = false;
        isPanning = false;
        if (strokePushedUndo) saveCityState();
    }

    canvas.addEventListener('pointerup', endPointer);
    canvas.addEventListener('pointercancel', endPointer);
    canvas.addEventListener('contextmenu', e => e.preventDefault());

    /* BOTÕES DO HUD E MODAIS */
    elBtnUndo.onclick = applyUndo;
    elBtnZoomIn.onclick = () => {
        SFX.click();
        cam.zoom = Math.min(cam.maxZoom, cam.zoom + 0.18);
        saveCityState();
    };
    elBtnZoomOut.onclick = () => {
        SFX.click();
        cam.zoom = Math.max(cam.minZoom, cam.zoom - 0.18);
        saveCityState();
    };
    elBtnMute.onclick = () => {
        SFX.unlock();
        muted = !muted;
        syncMuteUI();
        saveCityState();
    };
    elBtnExit.onclick = exitToArcade;
    elBtnExpand.onclick = () => {
        SFX.click();
        highlightExpand = true;
        cam.zoom = Math.max(cam.minZoom, Math.min(cam.zoom, 0.72));
    };

    document.getElementById('btn-clear-cancel').onclick = () => elModalClear.classList.remove('active');
    document.getElementById('btn-clear-confirm').onclick = () => {
        pushUndo();
        initDefaultChunks();
        recalcFillStats();
        rebuildLivingAgents();
        saveCityState();
        elModalClear.classList.remove('active');
        SFX.erase();
    };
    document.getElementById('btn-timeup-exit').onclick = exitToArcade;

    /* ========================================================================
       10. RESIZE & LOOP PRINCIPAL
       ======================================================================== */
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        ctx.imageSmoothingEnabled = false;
    }
    window.addEventListener('resize', resize);
    resize();

    loadCityState();
    syncMuteUI();
    recalcFillStats();
    rebuildLivingAgents();
    renderCategories();
    renderItemsTray();

    if (sessionTimeLeft !== null) {
        elTimerWrap.classList.remove('hidden');
    }

    let lastTs = performance.now();
    function loop(now) {
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
        lastTs = now;

        if (sessionTimeLeft !== null && !lockedTimeUp) {
            sessionTimeLeft -= dt;
            const m = Math.floor(Math.max(0, sessionTimeLeft) / 60);
            const s = Math.floor(Math.max(0, sessionTimeLeft) % 60);
            elTimerText.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
            if (sessionTimeLeft <= 0) triggerTimeUp();
        }

        updateLivingAgents(dt);
        render();
        requestAnimationFrame(loop);
    }

    requestAnimationFrame(loop);
})();
