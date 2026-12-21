/* ============================================================================
   ALFAMTS - MOTOR E ESTÚDIO VOXEL ART DESACOPLADO (avatar/avatar-studio.js)
   API PÚBLICA: window.AlfaAvatar.openEditor() | window.AlfaAvatar.renderBadge()
   ============================================================================ */
(function () {
    'use strict';

    let svgInstanceCounter = 0;
    let activeOverlayEl = null;
    let draftAvatar = null;
    let activeMainTab = 'AVATAR';   // 'FANTASIAS' | 'AVATAR'
    let activeCategory = 'skin';    // 'skin'|'hair'|'eyes'|'mouth'|'glasses'|'headgear'|'outfit'|'bg'
    let escKeyListener = null;

    /* ÍCONES SVG INLINE (ZERO EMOJIS) */
    const CAT_ICONS = {
        close: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
        none: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="5.6" y1="5.6" x2="18.4" y2="18.4"/></svg>`,
        skin: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor" opacity="0.25"/></svg>`,
        hair: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15c0-6 3.5-10 8-10s8 4 8 10"/><path d="M6 12c2-2 5-3 9-2 2 .5 3.5 1.5 4.5 3"/></svg>`,
        eyes: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.8"/></svg>`,
        mouth: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2.5 4 2.5 4-2.5 4-2.5"/></svg>`,
        glasses: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="13" r="4"/><circle cx="17" cy="13" r="4"/><path d="M11 13h2"/><path d="M2 12l1 .5"/><path d="M22 12l-1 .5"/></svg>`,
        headgear: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15h16"/><path d="M6 15a6 6 0 0 1 12 0"/><path d="M12 6v3"/></svg>`,
        outfit: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>`,
        bg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`
    };

    const AVATAR_CATEGORIES = [
        { id: 'skin',     label: 'Pele' },
        { id: 'hair',     label: 'Cabelo' },
        { id: 'eyes',     label: 'Olhos' },
        { id: 'mouth',    label: 'Rosto' },
        { id: 'glasses',  label: 'Óculos' },
        { id: 'headgear', label: 'Chapéus' },
        { id: 'outfit',   label: 'Roupas' },
        { id: 'bg',       label: 'Fundo' }
    ];

    function getParts() {
        return window.AlfaAvatarParts || null;
    }

    function isHexColor(v) {
        return typeof v === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(v.trim());
    }

    function normalizeAvatar(rawObj) {
        const parts = getParts();
        const def = parts ? parts.DEFAULT_AVATAR : {
            skin: '#eab890',
            hairColor: '#533629',
            hatColor: '#4a6fa5',
            shirtColor: '#228be6',
            jacketColor: '#3b5b8c',
            pantsColor: '#2f4160',
            shoesColor: '#343a40',
            bg: '#b6e3f4',
            eyes: 'open',
            eyebrows: 'flat',
            mouth: 'smile',
            cheeks: 'blush',
            nose: 'small',
            glasses: 'none',
            outfit: 'hoodie',
            hair: 'short',
            headgear: 'none'
        };
        if (!rawObj || typeof rawObj !== 'object') {
            return { ...def };
        }
        return {
            skin:        isHexColor(rawObj.skin) ? rawObj.skin : def.skin,
            hairColor:   isHexColor(rawObj.hairColor) ? rawObj.hairColor : def.hairColor,
            hatColor:    isHexColor(rawObj.hatColor) ? rawObj.hatColor : def.hatColor,
            shirtColor:  isHexColor(rawObj.shirtColor) ? rawObj.shirtColor : def.shirtColor,
            jacketColor: isHexColor(rawObj.jacketColor) ? rawObj.jacketColor : def.jacketColor,
            pantsColor:  isHexColor(rawObj.pantsColor) ? rawObj.pantsColor : def.pantsColor,
            shoesColor:  isHexColor(rawObj.shoesColor) ? rawObj.shoesColor : def.shoesColor,
            bg:          isHexColor(rawObj.bg) ? rawObj.bg : def.bg,
            eyes:        rawObj.eyes || def.eyes,
            eyebrows:    rawObj.eyebrows || def.eyebrows,
            mouth:       rawObj.mouth || def.mouth,
            cheeks:      rawObj.cheeks || def.cheeks,
            nose:        rawObj.nose || def.nose,
            glasses:     rawObj.glasses || def.glasses,
            outfit:      rawObj.outfit || def.outfit,
            hair:        rawObj.hair || def.hair,
            headgear:    rawObj.headgear || def.headgear
        };
    }

    function findVariant(list, id) {
        if (!Array.isArray(list) || list.length === 0) return null;
        return list.find(item => item.id === id) || list[0];
    }

    function resolveFillToken(token, cfg) {
        if (!token || token.charAt(0) !== '@') return token || 'none';
        switch (token) {
            case '@skin':   return cfg.skin;
            case '@hair':   return cfg.hairColor;
            case '@hat':    return cfg.hatColor;
            case '@shirt':  return cfg.shirtColor;
            case '@jacket': return cfg.jacketColor;
            case '@pants':  return cfg.pantsColor;
            case '@shoes':  return cfg.shoesColor;
            default:        return '#cbd5e1';
        }
    }

    function renderPaths(pathTuples, cfg) {
        if (!Array.isArray(pathTuples) || pathTuples.length === 0) return '';
        let out = '';
        for (let i = 0; i < pathTuples.length; i++) {
            const p = pathTuples[i];
            const fill = resolveFillToken(p[1], cfg);
            const op = p[2] ? ` fill-opacity="${p[2]}"` : '';
            const stroke = p[3] ? ` stroke="${resolveFillToken(p[3], cfg)}"` : '';
            const sw = p[4] ? ` stroke-width="${p[4]}"` : '';
            out += `<path d="${p[0]}" fill="${fill}"${op}${stroke}${sw}/>`;
        }
        return out;
    }

    /* MOTOR VETORIAL VOXEL ART (<svg viewBox="0 0 128 128">) + OCLUSÃO hidesHair + CELEBRATE */
    function buildAvatarSVG(avatarObj, viewBoxStr = '0 0 128 128', animate = false, celebrate = false) {
        const parts = getParts();
        if (!parts) return '';

        const cfg = normalizeAvatar(avatarObj);
        if (celebrate) {
            cfg.eyes = 'happy';
            cfg.mouth = 'laugh';
        }
        const uid = `av_${++svgInstanceCounter}`;

        const eyesItem = findVariant(parts.EYES, cfg.eyes);
        const eyebrowsItem = findVariant(parts.EYEBROWS, cfg.eyebrows);
        const mouthItem = findVariant(parts.MOUTH, cfg.mouth);
        const cheeksItem = findVariant(parts.CHEEKS, cfg.cheeks);
        const noseItem = findVariant(parts.NOSE, cfg.nose);
        const glassesItem = findVariant(parts.GLASSES, cfg.glasses);
        const outfitItem = findVariant(parts.OUTFIT, cfg.outfit);
        const hairItem = findVariant(parts.HAIR, cfg.hair);
        const headgearItem = findVariant(parts.HEADGEAR, cfg.headgear);

        const useHeadgear = !!(headgearItem && headgearItem.id !== 'none' && headgearItem.hidesHair);
        const topPaths = useHeadgear ? headgearItem.paths : (hairItem ? hairItem.paths : []);

        const lowerSVG = renderPaths(parts.CANVAS_LOWER, cfg);
        const outfitSVG = outfitItem ? renderPaths(outfitItem.paths, cfg) : '';
        const headSVG = renderPaths(parts.CANVAS_HEAD, cfg);
        const mouthSVG = mouthItem ? renderPaths(mouthItem.paths, cfg) : '';
        const cheeksSVG = cheeksItem ? renderPaths(cheeksItem.paths, cfg) : '';
        const blinkSVG = renderPaths(parts.BLINK_BASE, cfg);
        const eyesSVG = eyesItem ? renderPaths(eyesItem.paths, cfg) : '';
        const eyebrowsSVG = eyebrowsItem ? renderPaths(eyebrowsItem.paths, cfg) : '';
        const noseSVG = noseItem ? renderPaths(noseItem.paths, cfg) : '';
        const glassesSVG = glassesItem ? renderPaths(glassesItem.paths, cfg) : '';
        const topSVG = renderPaths(topPaths, cfg);

        const svgClasses = [animate ? 'av-animated' : '', celebrate ? 'av-celebrate' : ''].filter(Boolean).join(' ');

        return `
            <svg data-avatar-uid="${uid}" class="${svgClasses}" viewBox="${viewBoxStr}" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
                <g class="layer-bg">
                    <rect x="-24" y="-24" width="176" height="176" fill="${cfg.bg}"/>
                </g>
                <g class="layer-lower">${lowerSVG}</g>
                <g class="av-vox-upper">
                    <g class="layer-outfit">${outfitSVG}</g>
                    <g class="layer-head">${headSVG}</g>
                    <g class="layer-mouth" transform="translate(29 74)">${mouthSVG}</g>
                    <g class="layer-cheeks" transform="translate(29 64)">${cheeksSVG}</g>
                    <g class="layer-blink-base">${blinkSVG}</g>
                    <g class="layer-eyes av-vox-eyes" transform="translate(29 49)">${eyesSVG}</g>
                    <g class="layer-eyebrows" transform="translate(29 44)">${eyebrowsSVG}</g>
                    <g class="layer-nose">${noseSVG}</g>
                    <g class="layer-glasses" transform="translate(29 49)">${glassesSVG}</g>
                    <g class="layer-top">${topSVG}</g>
                </g>
            </svg>
        `;
    }

    function playUISound(type) {
        if (typeof window.playSound === 'function') {
            window.playSound(type);
        }
    }

    /* PALCO PRINCIPAL DO ESTÚDIO */
    function updateStagePreview(animatePop = false) {
        if (!activeOverlayEl || !draftAvatar) return;
        const frame = activeOverlayEl.querySelector('#av-stage-frame');
        if (!frame) return;
        frame.innerHTML = buildAvatarSVG(draftAvatar, '0 0 128 128', true);
        if (animatePop) {
            frame.classList.remove('av-pop');
            void frame.offsetWidth;
            frame.classList.add('av-pop');
            setTimeout(() => {
                if (frame) frame.classList.remove('av-pop');
            }, 170);
        }
    }

    /* HELPERS DE UI DO PAINEL ESCURO */
    function appendSectionLabel(container, text) {
        const lbl = document.createElement('div');
        lbl.className = 'av-section-label';
        lbl.innerText = text;
        container.appendChild(lbl);
    }

    function appendSwatchGrid(container, colorsList, fieldName, compact = false) {
        const grid = document.createElement('div');
        grid.className = `av-swatch-grid ${compact ? 'compact' : ''}`;
        colorsList.forEach(hex => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `av-swatch-btn ${String(draftAvatar[fieldName]).toLowerCase() === String(hex).toLowerCase() ? 'active' : ''}`;
            btn.style.backgroundColor = hex;
            btn.onclick = () => {
                playUISound('click');
                draftAvatar[fieldName] = hex;
                updateStagePreview(true);
                renderOptionsGrid();
            };
            grid.appendChild(btn);
        });
        container.appendChild(grid);
    }

    function appendPartsGrid(container, list, fieldName, viewBoxStr, options = {}) {
        const grid = document.createElement('div');
        grid.className = 'av-parts-grid';

        list.forEach(item => {
            const isSelected = (draftAvatar[fieldName] === item.id);
            const isNone = (item.id === 'none');
            const card = document.createElement('button');
            card.type = 'button';
            card.className = `av-part-card ${isSelected ? 'active' : ''}`;

            const previewObj = { ...draftAvatar, [fieldName]: item.id };
            if (options.clearHatInPreview) previewObj.headgear = 'none';
            if (options.clearGlassesInPreview) previewObj.glasses = 'none';

            card.innerHTML = `
                <div class="av-part-thumb ${isNone ? 'is-none' : ''}">
                    ${isNone ? CAT_ICONS.none : buildAvatarSVG(previewObj, viewBoxStr, false)}
                </div>
                <span class="av-part-name">${item.name}</span>
            `;
            card.onclick = () => {
                playUISound('click');
                draftAvatar[fieldName] = item.id;
                if (typeof options.onPick === 'function') options.onPick(item);
                updateStagePreview(true);
                renderOptionsGrid();
            };
            grid.appendChild(card);
        });

        container.appendChild(grid);
    }

    /* BARRA DE CATEGORIAS */
    function renderCategoryBar() {
        if (!activeOverlayEl) return;
        const catBar = activeOverlayEl.querySelector('#av-cat-bar');
        if (!catBar) return;

        if (activeMainTab === 'FANTASIAS') {
            catBar.style.display = 'none';
            return;
        }

        catBar.style.display = 'flex';
        catBar.innerHTML = '';

        AVATAR_CATEGORIES.forEach(cat => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `av-cat-btn ${activeCategory === cat.id ? 'active' : ''}`;
            btn.innerHTML = `${CAT_ICONS[cat.id] || ''}<span>${cat.label}</span>`;
            btn.onclick = () => {
                playUISound('click');
                activeCategory = cat.id;
                renderCategoryBar();
                renderOptionsGrid();
            };
            catBar.appendChild(btn);
        });
    }

    /* GRADE DE OPÇÕES POR ABA / CATEGORIA */
    function renderOptionsGrid() {
        if (!activeOverlayEl || !draftAvatar) return;
        const container = activeOverlayEl.querySelector('#av-options-scroll');
        const parts = getParts();
        if (!container || !parts) return;

        container.innerHTML = '';

        if (activeMainTab === 'FANTASIAS') {
            const grid = document.createElement('div');
            grid.className = 'av-parts-grid';

            parts.COSTUMES.forEach(costume => {
                const isSelected = (
                    draftAvatar.outfit === costume.outfit &&
                    draftAvatar.headgear === costume.headgear &&
                    draftAvatar.glasses === (costume.glasses || 'none')
                );
                const card = document.createElement('button');
                card.type = 'button';
                card.className = `av-part-card ${isSelected ? 'active' : ''}`;

                const previewObj = {
                    ...draftAvatar,
                    headgear: costume.headgear,
                    hatColor: costume.hatColor || draftAvatar.hatColor,
                    outfit: costume.outfit,
                    shirtColor: costume.shirtColor || draftAvatar.shirtColor,
                    jacketColor: costume.jacketColor || draftAvatar.jacketColor,
                    pantsColor: costume.pantsColor || draftAvatar.pantsColor,
                    shoesColor: costume.shoesColor || draftAvatar.shoesColor,
                    glasses: costume.glasses || 'none',
                    bg: costume.previewBg || draftAvatar.bg
                };

                card.innerHTML = `
                    <div class="av-part-thumb">${buildAvatarSVG(previewObj, '0 0 128 128', false)}</div>
                    <span class="av-part-name">${costume.name}</span>
                `;
                card.onclick = () => {
                    playUISound('click');
                    draftAvatar.headgear = costume.headgear;
                    if (costume.hatColor) draftAvatar.hatColor = costume.hatColor;
                    draftAvatar.outfit = costume.outfit;
                    if (costume.shirtColor) draftAvatar.shirtColor = costume.shirtColor;
                    if (costume.jacketColor) draftAvatar.jacketColor = costume.jacketColor;
                    if (costume.pantsColor) draftAvatar.pantsColor = costume.pantsColor;
                    if (costume.shoesColor) draftAvatar.shoesColor = costume.shoesColor;
                    draftAvatar.glasses = costume.glasses || 'none';
                    updateStagePreview(true);
                    renderOptionsGrid();
                };
                grid.appendChild(card);
            });

            container.appendChild(grid);
            return;
        }

        if (activeCategory === 'skin') {
            appendSectionLabel(container, 'Tom de Pele');
            appendSwatchGrid(container, parts.PALETTES.skin, 'skin');
            return;
        }

        if (activeCategory === 'hair') {
            appendSectionLabel(container, 'Cor do Cabelo');
            appendSwatchGrid(container, parts.PALETTES.hair, 'hairColor', true);
            appendSectionLabel(container, 'Estilo');
            appendPartsGrid(container, parts.HAIR, 'hair', '10 0 108 108', {
                clearHatInPreview: true,
                onPick: () => { draftAvatar.headgear = 'none'; }
            });
            return;
        }

        if (activeCategory === 'eyes') {
            appendSectionLabel(container, 'Olhos');
            appendPartsGrid(container, parts.EYES, 'eyes', '24 34 70 46', { clearGlassesInPreview: true });
            appendSectionLabel(container, 'Sobrancelhas');
            appendPartsGrid(container, parts.EYEBROWS, 'eyebrows', '24 32 70 42', { clearGlassesInPreview: true });
            return;
        }

        if (activeCategory === 'mouth') {
            appendSectionLabel(container, 'Boca');
            appendPartsGrid(container, parts.MOUTH, 'mouth', '24 54 70 44');
            appendSectionLabel(container, 'Bochechas');
            appendPartsGrid(container, parts.CHEEKS, 'cheeks', '24 46 70 44');
            appendSectionLabel(container, 'Nariz');
            appendPartsGrid(container, parts.NOSE, 'nose', '26 44 66 44');
            return;
        }

        if (activeCategory === 'glasses') {
            appendSectionLabel(container, 'Óculos e Visores');
            appendPartsGrid(container, parts.GLASSES, 'glasses', '22 34 74 48');
            return;
        }

        if (activeCategory === 'headgear') {
            appendSectionLabel(container, 'Cor do Chapéu');
            appendSwatchGrid(container, parts.PALETTES.hat, 'hatColor', true);
            appendSectionLabel(container, 'Modelo');
            appendPartsGrid(container, parts.HEADGEAR, 'headgear', '10 -2 108 108');
            return;
        }

        if (activeCategory === 'outfit') {
            appendSectionLabel(container, 'Estilo da Roupa');
            appendPartsGrid(container, parts.OUTFIT, 'outfit', '14 70 100 60');
            appendSectionLabel(container, 'Cor da Camisa');
            appendSwatchGrid(container, parts.PALETTES.shirt, 'shirtColor', true);
            appendSectionLabel(container, 'Cor da Jaqueta / Detalhe');
            appendSwatchGrid(container, parts.PALETTES.jacket, 'jacketColor', true);
            appendSectionLabel(container, 'Cor da Calça');
            appendSwatchGrid(container, parts.PALETTES.pants, 'pantsColor', true);
            appendSectionLabel(container, 'Cor do Tênis');
            appendSwatchGrid(container, parts.PALETTES.shoes, 'shoesColor', true);
            return;
        }

        if (activeCategory === 'bg') {
            appendSectionLabel(container, 'Cor de Fundo');
            appendSwatchGrid(container, parts.PALETTES.background, 'bg');
        }
    }

    /* FECHAMENTO E LIMPEZA DO DOM (LAZY DOM) */
    function closeEditor() {
        if (escKeyListener) {
            window.removeEventListener('keydown', escKeyListener);
            escKeyListener = null;
        }
        if (!activeOverlayEl) return;
        const elToRemove = activeOverlayEl;
        activeOverlayEl = null;
        draftAvatar = null;

        elToRemove.classList.remove('av-open');
        setTimeout(() => {
            if (elToRemove && elToRemove.parentNode) {
                elToRemove.parentNode.removeChild(elToRemove);
            }
        }, 210);
    }

    function commitAndClose() {
        if (!draftAvatar) {
            closeEditor();
            return;
        }
        const savedCopy = normalizeAvatar(draftAvatar);

        if (typeof window.setActiveStudentAvatar === 'function') {
            window.setActiveStudentAvatar(savedCopy);
        } else if (typeof window.state === 'object' && window.state !== null) {
            window.state.avatar = savedCopy;
            if (typeof window.saveState === 'function') {
                window.saveState();
            }
        }

        playUISound('win');
        closeEditor();

        document.querySelectorAll('[data-alfa-avatar-active="true"]').forEach(el => {
            const mode = el.getAttribute('data-alfa-avatar-mode') || 'badge';
            renderBadge(el, savedCopy, mode);
        });
        if (typeof window.applyTheme === 'function') {
            window.applyTheme();
        }
    }

    /* API PÚBLICA 1: ABRIR EDITOR EM TELA CHEIA */
    function openEditor() {
        const parts = getParts();
        if (!parts || activeOverlayEl) return;

        playUISound('click');
        const currentAvatar = (typeof window.getActiveStudentAvatar === 'function')
            ? window.getActiveStudentAvatar()
            : ((typeof window.state === 'object' && window.state && window.state.avatar)
                ? window.state.avatar
                : parts.DEFAULT_AVATAR);

        draftAvatar = normalizeAvatar(currentAvatar);
        activeMainTab = 'AVATAR';
        activeCategory = 'skin';

        const overlay = document.createElement('div');
        overlay.id = 'alfa-avatar-studio-overlay';
        overlay.className = 'av-studio-overlay';
        overlay.innerHTML = `
            <div class="av-studio-header">
                <button type="button" class="av-studio-close-btn" id="av-btn-cancel" title="Cancelar">
                    ${CAT_ICONS.close}
                </button>
                <h2 class="av-studio-title">Crie o seu avatar</h2>
                <button type="button" class="av-studio-done-btn" id="av-btn-done">FEITO</button>
            </div>

            <div class="av-studio-stage">
                <div class="av-stage-frame" id="av-stage-frame"></div>
            </div>

            <div class="av-studio-panel">
                <div class="av-main-tabs">
                    <button type="button" class="av-main-tab" id="av-tab-fantasias">FANTASIAS</button>
                    <button type="button" class="av-main-tab active" id="av-tab-avatar">AVATAR</button>
                </div>
                <div class="av-cat-bar" id="av-cat-bar"></div>
                <div class="av-options-scroll" id="av-options-scroll"></div>
            </div>
        `;

        document.body.appendChild(overlay);
        activeOverlayEl = overlay;

        overlay.querySelector('#av-btn-cancel').onclick = () => {
            playUISound('click');
            closeEditor();
        };
        overlay.querySelector('#av-btn-done').onclick = commitAndClose;

        const tabFant = overlay.querySelector('#av-tab-fantasias');
        const tabAv = overlay.querySelector('#av-tab-avatar');

        tabFant.onclick = () => {
            if (activeMainTab === 'FANTASIAS') return;
            playUISound('click');
            activeMainTab = 'FANTASIAS';
            tabFant.classList.add('active');
            tabAv.classList.remove('active');
            renderCategoryBar();
            renderOptionsGrid();
        };

        tabAv.onclick = () => {
            if (activeMainTab === 'AVATAR') return;
            playUISound('click');
            activeMainTab = 'AVATAR';
            tabAv.classList.add('active');
            tabFant.classList.remove('active');
            renderCategoryBar();
            renderOptionsGrid();
        };

        escKeyListener = (e) => {
            if (e.key === 'Escape') {
                e.preventDefault();
                closeEditor();
            }
        };
        window.addEventListener('keydown', escKeyListener);

        updateStagePreview(false);
        renderCategoryBar();
        renderOptionsGrid();

        requestAnimationFrame(() => {
            overlay.classList.add('av-open');
        });
    }

    /* API PÚBLICA 2: RENDERIZAR MINIATURA ('badge' = ROSTO | 'full' = CORPO | 'celebrate' = DANCINHA) */
    function renderBadge(targetEl, avatarObj, mode = 'badge') {
        if (!targetEl) return;
        const isCelebrate = (mode === 'celebrate');
        const isFull = (mode === 'full' || isCelebrate);
        const vb = isFull ? '0 0 128 128' : '16 4 96 96';
        const svgMarkup = buildAvatarSVG(avatarObj, vb, isFull, isCelebrate);
        targetEl.innerHTML = `<div class="alfa-avatar-badge ${isCelebrate ? 'is-celebrating' : ''}">${svgMarkup}</div>`;
    }

    window.AlfaAvatar = {
        openEditor,
        renderBadge
    };
})();
