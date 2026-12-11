/* ============================================================================
   ALFAMTS - QUEBRA-CABEÇA ALFABÉTICO GIRAFA A–Z (arcade/girafa/game.js)
   MALHA COMPARTILHADA 26 PEÇAS • POINTER EVENTS • SNAP • 100% OFFLINE
   ============================================================================ */
(function () {
    'use strict';

    const SVG_NS = 'http://www.w3.org/2000/svg';

    /* SILHUETA VETORIAL DA GIRAFA (VIEWBOX 0 0 360 560) */
    const GIRAFFE_SILHOUETTE = [
        'M 110 46',
        'C 106 32, 118 28, 121 44',
        'C 125 43, 129 44, 132 45',
        'C 136 31, 148 35, 142 52',
        'C 150 58, 152 68, 145 78',
        'C 152 140, 158 210, 174 252',
        'C 188 272, 224 274, 250 282',
        'C 268 288, 272 308, 271 344',
        'C 270 378, 267 408, 262 430',
        'C 266 462, 268 494, 275 534',
        'L 233 534',
        'C 235 496, 236 462, 232 426',
        'C 228 424, 224 424, 222 426',
        'C 220 462, 221 496, 225 534',
        'L 186 534',
        'C 189 494, 190 460, 184 424',
        'C 179 406, 173 406, 168 424',
        'C 162 460, 164 494, 172 534',
        'L 128 534',
        'C 132 496, 134 462, 128 426',
        'C 124 422, 120 422, 118 426',
        'C 113 464, 110 498, 112 534',
        'L 68 534',
        'C 80 496, 86 462, 92 426',
        'C 88 400, 86 368, 90 338',
        'C 84 316, 88 286, 94 258',
        'C 102 212, 105 156, 101 108',
        'C 84 109, 68 118, 56 116',
        'C 46 114, 46 102, 58 92',
        'C 72 80, 88 64, 102 52',
        'C 105 49, 108 47, 110 46 Z'
    ].join(' ');

    /* GERADOR DE ARESTA JIGSAW COM PINO/ENCAIXE EXATAMENTE INVERTÍVEL */
    function buildJigsawSegment(x1, y1, x2, y2, tabDir) {
        if (!tabDir) return `L ${x2.toFixed(1)} ${y2.toFixed(1)}`;
        const dx = x2 - x1;
        const dy = y2 - y1;
        const len = Math.hypot(dx, dy);
        if (len < 12) return `L ${x2.toFixed(1)} ${y2.toFixed(1)}`;

        const ux = dx / len;
        const uy = dy / len;
        // Normal à esquerda da direção (x1,y1)->(x2,y2)
        const nx = -uy * tabDir;
        const ny = ux * tabDir;

        const neck = Math.min(len * 0.14, 6.2);
        const bulge = Math.min(len * 0.24, 11.5);
        const shoulder = len * 0.37;
        const mid = len * 0.50;
        const shoulder2 = len * 0.63;

        const p = (t, off) => `${(x1 + ux * t + nx * off).toFixed(1)} ${(y1 + uy * t + ny * off).toFixed(1)}`;

        return [
            `L ${p(shoulder, 0)}`,
            `C ${p(shoulder + neck * 0.4, -bulge * 0.18)}, ${p(mid - neck * 1.45, bulge * 0.92)}, ${p(mid, bulge)}`,
            `C ${p(mid + neck * 1.45, bulge * 0.92)}, ${p(shoulder2 - neck * 0.4, -bulge * 0.18)}, ${p(shoulder2, 0)}`,
            `L ${x2.toFixed(1)} ${y2.toFixed(1)}`
        ].join(' ');
    }

    function buildPieceRectPath(x1, y1, x2, y2, tabs) {
        // tabs: { top, right, bottom, left } -> +1 para fora da peça, -1 para dentro, 0 reto
        const t = tabs.top || 0;
        const r = tabs.right || 0;
        const b = tabs.bottom || 0;
        const l = tabs.left || 0;

        // Nota: normal à esquerda no sentido horário (top: L->R -> normal é UP = fora)
        return [
            `M ${x1.toFixed(1)} ${y1.toFixed(1)}`,
            buildJigsawSegment(x1, y1, x2, y1, t),
            buildJigsawSegment(x2, y1, x2, y2, r),
            buildJigsawSegment(x2, y2, x1, y2, b),
            buildJigsawSegment(x1, y2, x1, y1, l),
            'Z'
        ].join(' ');
    }

    /* MALHA EXATA DAS 26 PEÇAS (A–Z) COM CORES E ENCAIXES DA REFERÊNCIA */
    const Y = {
        top: 24,
        ab: 108,
        bc: 150,
        cd: 192,
        de: 234,
        ef: 270,
        fg: 306,
        gk: 348,
        ko: 392,
        os: 440,
        sw: 488,
        bot: 544
    };

    const X = {
        left: 40,
        c12: 130,
        c23: 178,
        c34: 226,
        right: 290
    };

    // Peça F conecta no fundo com G (esquerda de x=130, G entra em F) e H (direita de x=130, F entra em H)
    function buildPieceFPath() {
        const xL = 70, xM = X.c12, xR = X.c23;
        return [
            `M ${xL} ${Y.ef}`,
            buildJigsawSegment(xL, Y.ef, xR, Y.ef, 1),       // pino UP em E
            `L ${xR} ${Y.fg}`,
            buildJigsawSegment(xR, Y.fg, xM, Y.fg, 1),       // pino DOWN em H
            buildJigsawSegment(xM, Y.fg, xL, Y.fg, -1),      // encaixe recebendo G
            `L ${xL} ${Y.ef} Z`
        ].join(' ');
    }

    const PIECES_DEF = [
        // CABEÇA E PESCOÇO (A–F)
        { id: 'A', color: '#EDE472', cx: 112, cy: 76,  box: [40, Y.top, 165, Y.ab],  path: buildPieceRectPath(40, Y.top, 165, Y.ab, { bottom: -1 }) },
        { id: 'B', color: '#D83A52', cx: 124, cy: 130, box: [85, Y.ab, 165, Y.bc],   path: buildPieceRectPath(85, Y.ab, 165, Y.bc, { top: 1, bottom: -1 }) },
        { id: 'C', color: '#14B3D6', cx: 125, cy: 172, box: [85, Y.bc, 168, Y.cd],   path: buildPieceRectPath(85, Y.bc, 168, Y.cd, { top: 1, bottom: -1 }) },
        { id: 'D', color: '#139B68', cx: 126, cy: 214, box: [85, Y.cd, 174, Y.de],   path: buildPieceRectPath(85, Y.cd, 174, Y.de, { top: 1, bottom: -1 }) },
        { id: 'E', color: '#34477B', cx: 129, cy: 252, box: [82, Y.de, 180, Y.ef],   path: buildPieceRectPath(82, Y.de, 180, Y.ef, { top: 1, bottom: -1 }) },
        { id: 'F', color: '#EBC46B', cx: 134, cy: 288, box: [70, Y.ef, X.c23, Y.fg], path: buildPieceFPath() },

        // TRONCO LINHA 1 (G–J)
        { id: 'G', color: '#924497', cx: 109, cy: 328, box: [70, Y.fg, X.c12, Y.gk],    path: buildPieceRectPath(70, Y.fg, X.c12, Y.gk, { top: 1, right: 1, bottom: -1 }) },
        { id: 'H', color: '#DF9EC3', cx: 154, cy: 328, box: [X.c12, Y.fg, X.c23, Y.gk], path: buildPieceRectPath(X.c12, Y.fg, X.c23, Y.gk, { top: -1, right: -1, left: -1 }) },
        { id: 'I', color: '#D93B52', cx: 202, cy: 324, box: [X.c23, Y.ef, X.c34, Y.gk], path: buildPieceRectPath(X.c23, Y.ef, X.c34, Y.gk, { right: 1, bottom: -1, left: 1 }) },
        { id: 'J', color: '#EBE49B', cx: 248, cy: 326, box: [X.c34, Y.ef, X.right, Y.gk], path: buildPieceRectPath(X.c34, Y.ef, X.right, Y.gk, { bottom: -1, left: -1 }) },

        // TRONCO LINHA 2 (K–N)
        { id: 'K', color: '#E6DC63', cx: 109, cy: 372, box: [70, Y.gk, X.c12, Y.ko],    path: buildPieceRectPath(70, Y.gk, X.c12, Y.ko, { top: 1, right: -1, bottom: -1 }) },
        { id: 'L', color: '#7DC368', cx: 154, cy: 370, box: [X.c12, Y.gk, X.c23, Y.ko], path: buildPieceRectPath(X.c12, Y.gk, X.c23, Y.ko, { right: -1, bottom: -1, left: 1 }) },
        { id: 'M', color: '#12B2D6', cx: 202, cy: 370, box: [X.c23, Y.gk, X.c34, Y.ko], path: buildPieceRectPath(X.c23, Y.gk, X.c34, Y.ko, { top: 1, right: 1, bottom: -1, left: 1 }) },
        { id: 'N', color: '#325BA8', cx: 248, cy: 370, box: [X.c34, Y.gk, X.right, Y.ko], path: buildPieceRectPath(X.c34, Y.gk, X.right, Y.ko, { top: 1, bottom: -1, left: -1 }) },

        // PATAS LINHA 1 (O–R)
        { id: 'O', color: '#1C3E8B', cx: 108, cy: 416, box: [70, Y.ko, X.c12, Y.os],    path: buildPieceRectPath(70, Y.ko, X.c12, Y.os, { top: 1, right: 1, bottom: -1 }) },
        { id: 'P', color: '#DF9EC3', cx: 151, cy: 414, box: [X.c12, Y.ko, X.c23, Y.os], path: buildPieceRectPath(X.c12, Y.ko, X.c23, Y.os, { top: 1, bottom: -1, left: -1 }) },
        { id: 'Q', color: '#E6CE6A', cx: 204, cy: 416, box: [X.c23, Y.ko, X.c34, Y.os], path: buildPieceRectPath(X.c23, Y.ko, X.c34, Y.os, { top: 1, right: -1, bottom: -1 }) },
        { id: 'R', color: '#D27C67', cx: 248, cy: 416, box: [X.c34, Y.ko, X.right, Y.os], path: buildPieceRectPath(X.c34, Y.ko, X.right, Y.os, { top: 1, bottom: -1, left: 1 }) },

        // PATAS LINHA 2 (S–V)
        { id: 'S', color: '#E8E190', cx: 102, cy: 465, box: [70, Y.os, X.c12, Y.sw],    path: buildPieceRectPath(70, Y.os, X.c12, Y.sw, { top: 1, bottom: -1 }) },
        { id: 'T', color: '#74BD64', cx: 147, cy: 465, box: [X.c12, Y.os, X.c23, Y.sw], path: buildPieceRectPath(X.c12, Y.os, X.c23, Y.sw, { top: 1, bottom: -1 }) },
        { id: 'U', color: '#8F4296', cx: 205, cy: 465, box: [X.c23, Y.os, X.c34, Y.sw], path: buildPieceRectPath(X.c23, Y.os, X.c34, Y.sw, { top: 1, bottom: -1 }) },
        { id: 'V', color: '#129A67', cx: 251, cy: 465, box: [X.c34, Y.os, X.right, Y.sw], path: buildPieceRectPath(X.c34, Y.os, X.right, Y.sw, { top: 1, bottom: -1 }) },

        // CASCOS (W–Z)
        { id: 'W', color: '#5D4B4B', cx: 94,  cy: 514, box: [60, Y.sw, X.c12, Y.bot],   path: buildPieceRectPath(60, Y.sw, X.c12, Y.bot, { top: 1 }) },
        { id: 'X', color: '#D97042', cx: 150, cy: 514, box: [X.c12, Y.sw, X.c23, Y.bot], path: buildPieceRectPath(X.c12, Y.sw, X.c23, Y.bot, { top: 1 }) },
        { id: 'Y', color: '#24346B', cx: 206, cy: 514, box: [X.c23, Y.sw, X.c34, Y.bot], path: buildPieceRectPath(X.c23, Y.sw, X.c34, Y.bot, { top: 1 }) },
        { id: 'Z', color: '#5B4B4B', cx: 254, cy: 514, box: [X.c34, Y.sw, X.right, Y.bot], path: buildPieceRectPath(X.c34, Y.sw, X.right, Y.bot, { top: 1 }) }
    ];

    /* ESTADO DO JOGO */
    const state = {
        placedIds: new Set(),
        showHints: true,
        soundEnabled: true,
        drag: null,
        timeUp: false
    };

    /* ÁUDIO PROCEDURAL (WEB AUDIO API) + PRONÚNCIA OPCIONAL */
    let audioCtx = null;

    function playTone(type) {
        if (!state.soundEnabled) return;
        try {
            if (!audioCtx) {
                const AC = window.AudioContext || window.webkitAudioContext;
                if (!AC) return;
                audioCtx = new AC();
            }
            if (audioCtx.state === 'suspended') audioCtx.resume();
            const now = audioCtx.currentTime;
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.connect(gain);
            gain.connect(audioCtx.destination);

            if (type === 'pick') {
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(340, now);
                gain.gain.setValueAtTime(0.16, now);
                gain.gain.exponentialRampToValueAtTime(0.01, now + 0.07);
                osc.start(now);
                osc.stop(now + 0.07);
            } else if (type === 'snap') {
                osc.type = 'sine';
                osc.frequency.setValueAtTime(523.25, now);
                osc.frequency.setValueAtTime(659.25, now + 0.08);
                gain.gain.setValueAtTime(0.28, now);
                gain.gain.exponentialRampToValueAtTime(0.01, now + 0.24);
                osc.start(now);
                osc.stop(now + 0.24);
            } else if (type === 'wrong') {
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(190, now);
                osc.frequency.linearRampToValueAtTime(140, now + 0.14);
                gain.gain.setValueAtTime(0.14, now);
                gain.gain.exponentialRampToValueAtTime(0.01, now + 0.16);
                osc.start(now);
                osc.stop(now + 0.16);
            } else if (type === 'win') {
                [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
                    const o = audioCtx.createOscillator();
                    const g = audioCtx.createGain();
                    o.type = 'sine';
                    o.frequency.setValueAtTime(freq, now + idx * 0.1);
                    g.gain.setValueAtTime(0.24, now + idx * 0.1);
                    g.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.1 + 0.28);
                    o.connect(g);
                    g.connect(audioCtx.destination);
                    o.start(now + idx * 0.1);
                    o.stop(now + idx * 0.1 + 0.28);
                });
            }
        } catch (e) {}
    }

    function speakLetter(letter) {
        if (!state.soundEnabled) return;
        if (window.AppInventor && typeof window.AppInventor.setWebViewString === 'function') {
            window.AppInventor.setWebViewString('FALAR:' + letter);
            return;
        }
        if (window.speechSynthesis) {
            try {
                window.speechSynthesis.cancel();
                const u = new SpeechSynthesisUtterance(letter.toLowerCase());
                u.lang = 'pt-BR';
                u.rate = 0.92;
                window.speechSynthesis.speak(u);
            } catch (e) {}
        }
    }

    function shuffle(arr) {
        const a = [...arr];
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    function elSVG(tag, attrs = {}) {
        const el = document.createElementNS(SVG_NS, tag);
        Object.keys(attrs).forEach(k => el.setAttribute(k, attrs[k]));
        return el;
    }

    /* CONSTRUÇÃO DO TABULEIRO */
    function initBoardGeometry() {
        ['giraffe-clip-path', 'giraffe-outer-shadow', 'giraffe-outer-border', 'giraffe-base-fill'].forEach(id => {
            const node = document.getElementById(id);
            if (node) node.setAttribute('d', GIRAFFE_SILHOUETTE);
        });

        const layerGuides = document.getElementById('layer-guides');
        const layerGuideLabels = document.getElementById('layer-guide-labels');
        layerGuides.innerHTML = '';
        layerGuideLabels.innerHTML = '';

        PIECES_DEF.forEach(p => {
            const slot = elSVG('path', {
                d: p.path,
                class: 'guide-slot',
                'data-slot-id': p.id
            });
            layerGuides.appendChild(slot);

            const txt = elSVG('text', {
                x: p.cx,
                y: p.cy,
                class: 'guide-label' + (state.showHints ? '' : ' hidden'),
                'data-guide-label': p.id
            });
            txt.textContent = p.id;
            layerGuideLabels.appendChild(txt);
        });
    }

    function buildSinglePieceSVG(piece, customWidthPx = null, customHeightPx = null) {
        const [bx1, by1, bx2, by2] = piece.box;
        const pad = 14;
        const vx = Math.max(0, bx1 - pad);
        const vy = Math.max(0, by1 - pad);
        const vw = Math.min(360 - vx, (bx2 - bx1) + pad * 2);
        const vh = Math.min(560 - vy, (by2 - by1) + pad * 2);

        const clipId = `clip-${piece.id}-${Math.floor(Math.random() * 100000)}`;
        const svg = elSVG('svg', { viewBox: `${vx} ${vy} ${vw} ${vh}` });
        if (customWidthPx && customHeightPx) {
            svg.style.width = `${customWidthPx}px`;
            svg.style.height = `${customHeightPx}px`;
        }

        const defs = elSVG('defs');
        const cp = elSVG('clipPath', { id: clipId });
        cp.appendChild(elSVG('path', { d: GIRAFFE_SILHOUETTE }));
        defs.appendChild(cp);
        svg.appendChild(defs);

        const g = elSVG('g', { 'clip-path': `url(#${clipId})` });
        g.appendChild(elSVG('path', {
            d: piece.path,
            fill: piece.color,
            class: 'piece-path'
        }));
        svg.appendChild(g);

        const txt = elSVG('text', {
            x: piece.cx,
            y: piece.cy,
            class: 'piece-letter'
        });
        txt.textContent = piece.id;
        svg.appendChild(txt);

        return { svg, vx, vy, vw, vh };
    }

    function renderTray() {
        const trayScroll = document.getElementById('tray-scroll');
        trayScroll.innerHTML = '';

        const remaining = shuffle(PIECES_DEF.filter(p => !state.placedIds.has(p.id)));
        remaining.forEach(piece => {
            const item = document.createElement('div');
            item.className = 'tray-item';
            item.dataset.pieceId = piece.id;
            const { svg } = buildSinglePieceSVG(piece);
            item.appendChild(svg);
            attachTrayDrag(item, piece);
            trayScroll.appendChild(item);
        });
    }

    function renderPlacedPieces() {
        const layerPlaced = document.getElementById('layer-placed');
        const layerLabels = document.getElementById('layer-placed-labels');
        layerPlaced.innerHTML = '';
        layerLabels.innerHTML = '';

        PIECES_DEF.forEach(p => {
            if (!state.placedIds.has(p.id)) return;
            layerPlaced.appendChild(elSVG('path', {
                d: p.path,
                fill: p.color,
                class: 'piece-path placed-pop'
            }));
            const txt = elSVG('text', {
                x: p.cx,
                y: p.cy,
                class: 'piece-letter'
            });
            txt.textContent = p.id;
            layerLabels.appendChild(txt);
        });

        document.getElementById('progress-text').textContent = `${state.placedIds.size} / ${PIECES_DEF.length}`;
    }

    /* CONVERSÃO DE COORDENADAS TELA <-> SVG */
    function getBoardScale() {
        const board = document.getElementById('puzzle-board');
        const rect = board.getBoundingClientRect();
        return {
            rect,
            scaleX: rect.width / 360,
            scaleY: rect.height / 560
        };
    }

    function clientToSvgCoords(clientX, clientY) {
        const { rect, scaleX, scaleY } = getBoardScale();
        return {
            x: (clientX - rect.left) / scaleX,
            y: (clientY - rect.top) / scaleY
        };
    }

    /* MOTOR DE ARRASTE COM POINTER EVENTS (DISCRIMINA SWIPE HORIZONTAL VS ARRASTE VERTICAL) */
    function attachTrayDrag(trayEl, piece) {
        let startX = 0;
        let startY = 0;
        let pointerId = null;
        let mode = 'idle'; // 'idle' | 'scroll' | 'drag'

        trayEl.addEventListener('pointerdown', (e) => {
            if (state.timeUp || state.drag) return;
            pointerId = e.pointerId;
            startX = e.clientX;
            startY = e.clientY;
            mode = 'idle';
        });

        const onMove = (e) => {
            if (pointerId === null || e.pointerId !== pointerId) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;

            if (mode === 'idle') {
                if (Math.hypot(dx, dy) < 8) return;
                // Se arrastou predominantemente para cima (ou mouse desktop), inicia o drag da peça
                if (dy < -5 || e.pointerType === 'mouse') {
                    mode = 'drag';
                    startDraggingPiece(e, trayEl, piece);
                } else {
                    mode = 'scroll';
                    return;
                }
            }

            if (mode === 'drag') {
                e.preventDefault();
                moveDraggingPiece(e.clientX, e.clientY, e.pointerType);
            }
        };

        const onUp = (e) => {
            if (pointerId === null || e.pointerId !== pointerId) return;
            if (mode === 'drag') {
                finishDraggingPiece(e.clientX, e.clientY, e.pointerType);
            }
            pointerId = null;
            mode = 'idle';
        };

        window.addEventListener('pointermove', onMove, { passive: false });
        window.addEventListener('pointerup', onUp);
        window.addEventListener('pointercancel', onUp);
    }

    function startDraggingPiece(e, trayEl, piece) {
        playTone('pick');
        trayEl.classList.add('dragging-source');

        const { scaleX, scaleY } = getBoardScale();
        const [bx1, by1, bx2, by2] = piece.box;
        const pad = 14;
        const vx = Math.max(0, bx1 - pad);
        const vy = Math.max(0, by1 - pad);
        const vw = Math.min(360 - vx, (bx2 - bx1) + pad * 2);
        const vh = Math.min(560 - vy, (by2 - by1) + pad * 2);

        const ghostW = vw * scaleX;
        const ghostH = vh * scaleY;
        const built = buildSinglePieceSVG(piece, ghostW, ghostH);

        const ghost = document.createElement('div');
        ghost.className = 'drag-ghost';
        ghost.appendChild(built.svg);
        document.getElementById('drag-layer').appendChild(ghost);

        const anchorX = (piece.cx - vx) * scaleX;
        const anchorY = (piece.cy - vy) * scaleY;

        state.drag = {
            piece,
            trayEl,
            ghost,
            anchorX,
            anchorY
        };

        moveDraggingPiece(e.clientX, e.clientY, e.pointerType);
    }

    function moveDraggingPiece(clientX, clientY, pointerType) {
        if (!state.drag) return;
        const touchOffsetY = (pointerType === 'touch') ? 38 : 0;
        const targetX = clientX;
        const targetY = clientY - touchOffsetY;

        state.drag.ghost.style.transform = `translate3d(${targetX - state.drag.anchorX}px, ${targetY - state.drag.anchorY}px, 0)`;

        // Destaque magnético sutil quando se aproxima do encaixe correto
        const svgPt = clientToSvgCoords(targetX, targetY);
        const dist = Math.hypot(svgPt.x - state.drag.piece.cx, svgPt.y - state.drag.piece.cy);
        const slotEl = document.querySelector(`.guide-slot[data-slot-id="${state.drag.piece.id}"]`);
        document.querySelectorAll('.guide-slot.snap-hover').forEach(el => el.classList.remove('snap-hover'));
        if (slotEl && dist <= 34) {
            slotEl.classList.add('snap-hover');
        }
    }

    function finishDraggingPiece(clientX, clientY, pointerType) {
        if (!state.drag) return;
        const { piece, trayEl, ghost } = state.drag;
        const touchOffsetY = (pointerType === 'touch') ? 38 : 0;
        const svgPt = clientToSvgCoords(clientX, clientY - touchOffsetY);
        const dist = Math.hypot(svgPt.x - piece.cx, svgPt.y - piece.cy);

        document.querySelectorAll('.guide-slot.snap-hover').forEach(el => el.classList.remove('snap-hover'));
        ghost.remove();
        state.drag = null;

        if (dist <= 34) {
            state.placedIds.add(piece.id);
            trayEl.remove();
            renderPlacedPieces();
            playTone('snap');
            speakLetter(piece.id);

            if (state.placedIds.size === PIECES_DEF.length) {
                setTimeout(() => {
                    playTone('win');
                    document.getElementById('modal-victory').style.display = 'flex';
                }, 380);
            }
        } else {
            trayEl.classList.remove('dragging-source');
            // Se soltou dentro da área do tabuleiro mas no lugar errado, dá feedback de rejeição
            const boardRect = document.getElementById('puzzle-board').getBoundingClientRect();
            const insideBoard = clientX >= boardRect.left && clientX <= boardRect.right && clientY >= boardRect.top && clientY <= boardRect.bottom;
            if (insideBoard) {
                playTone('wrong');
                trayEl.classList.add('reject-shake');
                setTimeout(() => trayEl.classList.remove('reject-shake'), 340);
            }
        }
    }

    /* CONTROLES E MODAIS */
    function closeModals() {
        document.querySelectorAll('.modal-overlay').forEach(m => { m.style.display = 'none'; });
    }

    function resetGame() {
        closeModals();
        state.placedIds.clear();
        state.timeUp = false;
        renderPlacedPieces();
        renderTray();
    }

    function toggleHints() {
        playTone('pick');
        state.showHints = !state.showHints;
        document.getElementById('btn-hint').classList.toggle('active', state.showHints);
        document.querySelectorAll('.guide-label').forEach(el => {
            el.classList.toggle('hidden', !state.showHints);
        });
    }

    function toggleSound() {
        state.soundEnabled = !state.soundEnabled;
        document.getElementById('btn-sound').classList.toggle('active', state.soundEnabled);
        if (state.soundEnabled) playTone('pick');
    }

    function exitGame() {
        if (window.parent && window.parent !== window) {
            window.parent.postMessage({ type: 'ARCADE_EXIT' }, '*');
            return;
        }
        if (window.AppInventor && typeof window.AppInventor.setWebViewString === 'function') {
            window.AppInventor.setWebViewString('VOLTAR_MENU');
        }
    }

    /* INTEGRAÇÃO ALFAMTS ARCADE + KODULAR */
    window.addEventListener('message', (ev) => {
        if (ev.data && ev.data.type === 'ARCADE_TIME_UP') {
            state.timeUp = true;
            if (state.drag) {
                state.drag.ghost.remove();
                state.drag.trayEl.classList.remove('dragging-source');
                state.drag = null;
            }
        }
    });

    window.receberTextoDoKodular = function () {};

    window.handleAndroidBack = function () {
        let hasOpenModal = false;
        document.querySelectorAll('.modal-overlay').forEach(m => {
            if (m.style.display === 'flex') hasOpenModal = true;
        });
        if (hasOpenModal) {
            closeModals();
            return;
        }
        exitGame();
    };

    /* BOOTSTRAP */
    document.addEventListener('DOMContentLoaded', () => {
        initBoardGeometry();
        renderPlacedPieces();
        renderTray();

        document.getElementById('btn-back').onclick = exitGame;
        document.getElementById('btn-hint').onclick = toggleHints;
        document.getElementById('btn-sound').onclick = toggleSound;
        document.getElementById('btn-restart').onclick = () => {
            if (state.placedIds.size === 0) {
                playTone('pick');
                renderTray();
            } else {
                document.getElementById('modal-confirm-restart').style.display = 'flex';
            }
        };

        document.getElementById('btn-confirm-no').onclick = closeModals;
        document.getElementById('btn-confirm-yes').onclick = () => {
            playTone('pick');
            resetGame();
        };
        document.getElementById('btn-victory-close').onclick = closeModals;
        document.getElementById('btn-victory-replay').onclick = () => {
            playTone('pick');
            resetGame();
        };

        // Fechamento por clique fora apenas em modais simples (Vitória)
        document.querySelectorAll('.modal-overlay[data-backdrop-close="true"]').forEach(ov => {
            ov.addEventListener('click', (e) => {
                if (e.target === ov) closeModals();
            });
        });
    });
})();
