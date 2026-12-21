/* ============================================================================
   ALFAMTS - MOTOR ISOLADO DE ANIMAÇÕES E FÍSICA (animations.js — v3.1.0)
   BARRA CONTÍNUA COM CORTE SECO DE COR (I/D/N) • MOEDA 3D • TRILHA VIVA
   API: window.AlfaAnimations
   ============================================================================ */
(function () {
    'use strict';

    const prefersReducedMotion = () =>
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let audioWaveTimer = null;
    let holdSlideRaf = null;
    let holdSlideState = { active: false, dir: 1, lastTs: 0 };

    function getCoinLayer() {
        let layer = document.getElementById('alfa-coin-layer');
        if (!layer) {
            layer = document.createElement('div');
            layer.id = 'alfa-coin-layer';
            layer.className = 'alfa-coin-layer';
            document.body.appendChild(layer);
        }
        return layer;
    }

    function findVisibleTokenTarget() {
        const resultModal = document.getElementById('modal-result');
        if (resultModal && resultModal.style.display === 'flex') {
            const cornerPill = document.getElementById('result-corner-token-pill');
            if (cornerPill) {
                const r = cornerPill.getBoundingClientRect();
                if (r.width > 0 && r.height > 0) return cornerPill;
            }
        }

        const gameScreen = document.getElementById('screen-game');
        if (gameScreen && gameScreen.classList.contains('active')) {
            const gamePill = document.getElementById('game-token-pill');
            if (gamePill) {
                const r = gamePill.getBoundingClientRect();
                if (r.width > 0 && r.height > 0) return gamePill;
            }
        }

        const candidates = Array.from(document.querySelectorAll('.token-balance-pill'));
        for (const el of candidates) {
            const rect = el.getBoundingClientRect();
            if (rect.width > 0 && rect.height > 0 && el.offsetParent !== null) {
                return el;
            }
        }
        return null;
    }

    /* 1. CONTAGEM DINÂMICA PROGRESSIVA DAS MOEDAS */
    function animateTokenCountUp(fromVal, toVal, durationMs = 440) {
        const startVal = parseInt(fromVal, 10) || 0;
        const endVal = parseInt(toVal, 10) || 0;
        const nodes = document.querySelectorAll('.token-balance-count');
        if (nodes.length === 0) return;

        if (prefersReducedMotion() || startVal === endVal) {
            nodes.forEach(el => { el.innerText = String(endVal); });
            return;
        }

        const startTime = performance.now();
        const step = (now) => {
            const t = Math.min(1, (now - startTime) / durationMs);
            const eased = 1 - Math.pow(1 - t, 3);
            const current = Math.round(startVal + (endVal - startVal) * eased);
            nodes.forEach(el => { el.innerText = String(current); });

            if (t < 1) {
                requestAnimationFrame(step);
            } else {
                nodes.forEach(el => { el.innerText = String(endVal); });
            }
        };
        requestAnimationFrame(step);
    }

    /* 2. MOEDA 3D + TRAJETÓRIA EM CURVA ATÉ O CANTO SUPERIOR DIREITO + SUBIDA DINÂMICA */
    function playCoinReward(amount, onArrive = null, options = null) {
        const val = parseInt(amount, 10) || 0;
        const hasRange = options && typeof options.fromBalance === 'number' && typeof options.toBalance === 'number';

        if (val <= 0) {
            if (typeof onArrive === 'function') onArrive();
            return;
        }

        const finishImpact = () => {
            if (typeof onArrive === 'function') onArrive();
            if (hasRange) {
                animateTokenCountUp(options.fromBalance, options.toBalance, 440);
            }
            const arriveTarget = findVisibleTokenTarget();
            if (arriveTarget) {
                pulseTarget(arriveTarget, 'token-impact-pulse');
            }
        };

        if (prefersReducedMotion()) {
            finishImpact();
            return;
        }

        const layer = getCoinLayer();
        const flyer = document.createElement('div');
        flyer.className = 'alfa-coin-flyer';
        flyer.innerHTML = `
            <div class="alfa-coin-body">
                <div class="alfa-coin-face front">
                    <span class="alfa-coin-val">+${val}</span>
                </div>
                <div class="alfa-coin-face back">
                    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M14.8 9A2 2 0 0 0 13 8h-2a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4h-2a2 2 0 0 1-1.8-1"/><path d="M12 6v2m0 8v2"/></svg>
                </div>
            </div>
        `;
        layer.appendChild(flyer);

        setTimeout(() => {
            const targetEl = findVisibleTokenTarget();
            const startX = window.innerWidth / 2;
            const startY = window.innerHeight / 2;

            let endX = window.innerWidth - 64;
            let endY = 40;
            if (targetEl) {
                const rect = targetEl.getBoundingClientRect();
                if (rect.width > 0 && rect.height > 0) {
                    endX = rect.left + rect.width / 2;
                    endY = rect.top + rect.height / 2;
                }
            }

            const ctrlX = (startX + endX) / 2 + (endX >= startX ? -35 : 35);
            const ctrlY = Math.min(startY, endY) - 85;
            const duration = 560;
            const startTime = performance.now();

            function step(now) {
                const rawT = Math.min(1, (now - startTime) / duration);
                const t = rawT < 0.5
                    ? 4 * rawT * rawT * rawT
                    : 1 - Math.pow(-2 * rawT + 2, 3) / 2;

                const inv = 1 - t;
                const x = inv * inv * startX + 2 * inv * t * ctrlX + t * t * endX;
                const y = inv * inv * startY + 2 * inv * t * ctrlY + t * t * endY;
                const scale = 1 - 0.72 * t;
                const opacity = rawT > 0.84 ? Math.max(0, 1 - (rawT - 0.84) / 0.16) : 1;

                flyer.style.transform = `translate3d(${x - startX}px, ${y - startY}px, 0) scale(${scale})`;
                flyer.style.opacity = String(opacity);

                if (rawT < 1) {
                    requestAnimationFrame(step);
                } else {
                    flyer.remove();
                    finishImpact();
                }
            }

            requestAnimationFrame(step);
        }, 720);
    }

    /* 3. BARRA CONTÍNUA COM CORTE SECO DE COR (I/D/N) + ESTRELA 44px */
    function buildHardStopGradient(segments) {
        const colorMap = {
            I: '#58CC02',
            D: '#FFC800',
            N: '#FF4B4B'
        };
        const len = segments.length;
        if (len === 1) {
            const c = colorMap[segments[0]] || '#58CC02';
            return c;
        }
        const stops = [];
        for (let i = 0; i < len; i++) {
            const c = colorMap[segments[i]] || '#58CC02';
            const startPct = ((i / len) * 100).toFixed(2);
            const endPct = (((i + 1) / len) * 100).toFixed(2);
            stops.push(`${c} ${startPct}%`, `${c} ${endPct}%`);
        }
        return `linear-gradient(to right, ${stops.join(', ')})`;
    }

    function updateProgressBar(percent, pulseStar = false, segments = null, isNeutral = false) {
        const clamped = Math.max(0, Math.min(100, Number(percent) || 0));
        const fillEl = document.getElementById('game-progress-fill');
        const starEl = document.getElementById('game-progress-star');

        if (fillEl) {
            fillEl.style.width = `${clamped}%`;

            if (isNeutral) {
                fillEl.style.background = 'linear-gradient(180deg, #38BDF8 0%, #1CB0F6 100%)';
            } else if (Array.isArray(segments) && segments.length > 0) {
                fillEl.style.background = buildHardStopGradient(segments);
            } else {
                fillEl.style.background = 'linear-gradient(180deg, #89E219 0%, #58CC02 100%)';
            }

            if (!prefersReducedMotion() && clamped > 0) {
                fillEl.classList.remove('bar-shimmer');
                void fillEl.offsetWidth;
                fillEl.classList.add('bar-shimmer');
            }
        }

        if (starEl && pulseStar && !prefersReducedMotion()) {
            starEl.classList.remove('star-pop');
            void starEl.offsetWidth;
            starEl.classList.add('star-pop');
            setTimeout(() => {
                if (starEl) starEl.classList.remove('star-pop');
            }, 480);
        }
    }

    /* 4. COREOGRAFIA DE AVANÇO NA TRILHA (BOLINHA -> MAESTRIA -> DESBLOQUEIO) */
    function playTrailProgression(delta, onFinish = null) {
        if (!delta || !delta.modId) {
            if (typeof onFinish === 'function') onFinish();
            return;
        }

        const safeModId = String(delta.modId).replace(/"/g, '\\"');
        const targetCard = document.querySelector(`.phase-card[data-mod-id="${safeModId}"]`);

        if (prefersReducedMotion()) {
            if (typeof onFinish === 'function') onFinish();
            return;
        }

        if (targetCard && typeof targetCard.scrollIntoView === 'function') {
            try {
                targetCard.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
            } catch (e) {}
        }

        setTimeout(() => {
            if (targetCard) {
                const dots = targetCard.querySelectorAll('.day-dot');
                const newIdx = Math.max(0, (delta.newStreak || 1) - 1);
                if (dots[newIdx]) {
                    dots[newIdx].classList.add('filled', 'trail-dot-pop');
                }
                const labelEl = targetCard.querySelector('.day-label-count');
                if (labelEl && delta.targetDays) {
                    labelEl.innerText = `${Math.min(delta.newStreak || 0, delta.targetDays)}/${delta.targetDays}`;
                }

                if (delta.becameMastered) {
                    targetCard.classList.remove('is-current-card');
                    targetCard.classList.add('mastered', 'trail-mastered-burst');
                    dots.forEach(d => d.classList.add('filled'));
                    if (typeof window.playSound === 'function') window.playSound('win');
                } else {
                    pulseTarget(targetCard, 'alfa-pulse-generic');
                    if (typeof window.playSound === 'function') window.playSound('click');
                }
            }

            const unlockedList = Array.isArray(delta.newlyUnlockedIds) ? delta.newlyUnlockedIds : [];
            if (unlockedList.length > 0) {
                setTimeout(() => {
                    unlockedList.forEach((uid, idx) => {
                        const safeUid = String(uid).replace(/"/g, '\\"');
                        const nextCard = document.querySelector(`.phase-card[data-mod-id="${safeUid}"]`);
                        if (!nextCard) return;

                        nextCard.classList.add('trail-unlock-shake');
                        setTimeout(() => {
                            nextCard.classList.remove('trail-unlock-shake', 'locked');
                            nextCard.classList.add('trail-unlock-reveal');
                            if (idx === 0) {
                                nextCard.classList.add('is-current-card');
                            }
                            const lockIcon = nextCard.querySelector('.card-lock-badge');
                            if (lockIcon) lockIcon.style.display = 'none';
                            const playBtn = nextCard.querySelector('.card-play-btn');
                            if (playBtn) playBtn.style.display = 'flex';
                        }, 360);
                    });

                    if (typeof window.playSound === 'function') {
                        setTimeout(() => window.playSound('win'), 360);
                    }
                    setTimeout(() => {
                        if (typeof onFinish === 'function') onFinish();
                    }, 1050);
                }, 460);
            } else {
                setTimeout(() => {
                    if (typeof onFinish === 'function') onFinish();
                }, 620);
            }
        }, 280);
    }

    /* 5. FÍSICA REAL NA BOTTOM SHEET (ENTRADA, SAÍDA E ARRASTE COM DEDO/MOUSE) */
    function openBottomSheet(modalEl) {
        if (!modalEl) return;
        const sheet = modalEl.querySelector('.bottom-sheet-content');
        if (sheet) {
            sheet.classList.remove('sheet-dragging');
            sheet.style.transform = '';
        }
        modalEl.style.display = 'flex';
        void modalEl.offsetHeight;
        requestAnimationFrame(() => {
            modalEl.classList.add('sheet-open');
        });
    }

    function closeBottomSheet(modalEl, onClosed = null) {
        if (!modalEl) return;
        const sheet = modalEl.querySelector('.bottom-sheet-content');
        if (sheet) {
            sheet.classList.remove('sheet-dragging');
            sheet.style.transform = '';
        }
        modalEl.classList.remove('sheet-open');

        const waitMs = prefersReducedMotion() ? 10 : 270;
        setTimeout(() => {
            if (!modalEl.classList.contains('sheet-open')) {
                modalEl.style.display = 'none';
                if (typeof onClosed === 'function') onClosed();
            }
        }, waitMs);
    }

    function bindDraggableSheet(modalEl, closeFn) {
        if (!modalEl || modalEl.dataset.dragBound === 'true') return;
        const sheet = modalEl.querySelector('.bottom-sheet-content');
        const dragZone = modalEl.querySelector('.bottom-sheet-drag-zone') || modalEl.querySelector('.bottom-sheet-handle');
        if (!sheet || !dragZone) return;

        modalEl.dataset.dragBound = 'true';

        let dragging = false;
        let startY = 0;
        let lastY = 0;
        let lastTime = 0;
        let velocityY = 0;

        const finishDrag = () => {
            if (!dragging) return;
            dragging = false;
            sheet.classList.remove('sheet-dragging');
            const totalDy = Math.max(0, lastY - startY);

            if (totalDy > 85 || velocityY > 0.55) {
                sheet.style.transform = '';
                if (typeof closeFn === 'function') {
                    closeFn();
                } else {
                    closeBottomSheet(modalEl);
                }
            } else {
                sheet.style.transform = 'translateY(0)';
                setTimeout(() => {
                    if (!dragging) sheet.style.transform = '';
                }, 280);
            }
        };

        dragZone.addEventListener('pointerdown', (e) => {
            if (e.target.closest('button')) return;
            dragging = true;
            startY = e.clientY;
            lastY = e.clientY;
            lastTime = performance.now();
            velocityY = 0;
            sheet.classList.add('sheet-dragging');
            if (dragZone.setPointerCapture) {
                try { dragZone.setPointerCapture(e.pointerId); } catch (err) {}
            }
        });

        dragZone.addEventListener('pointermove', (e) => {
            if (!dragging) return;
            const now = performance.now();
            const dt = Math.max(1, now - lastTime);
            velocityY = (e.clientY - lastY) / dt;
            lastY = e.clientY;
            lastTime = now;

            const dy = e.clientY - startY;
            if (dy >= 0) {
                sheet.style.transform = `translateY(${dy}px)`;
            } else {
                sheet.style.transform = `translateY(${dy * 0.16}px)`;
            }
        });

        dragZone.addEventListener('pointerup', finishDrag);
        dragZone.addEventListener('pointercancel', finishDrag);
    }

    /* 6. SLIDE CONTÍNUO POR TECLADO (SEGURAR SETA = DESLIZE SUAVE ~900ms) */
    function startHoldSlide(dir, getMetricsFn, onUpdateFn, onCompleteFn) {
        const direction = dir >= 0 ? 1 : -1;

        if (prefersReducedMotion()) {
            const m = typeof getMetricsFn === 'function' ? getMetricsFn() : { maxSlide: 200 };
            if (direction > 0) {
                if (typeof onUpdateFn === 'function') onUpdateFn(m.maxSlide);
                if (typeof onCompleteFn === 'function') onCompleteFn(m.maxSlide);
            } else if (typeof onUpdateFn === 'function') {
                onUpdateFn(0);
            }
            return;
        }

        holdSlideState.active = true;
        holdSlideState.dir = direction;
        holdSlideState.lastTs = performance.now();

        if (holdSlideRaf) cancelAnimationFrame(holdSlideRaf);

        const tick = (now) => {
            if (!holdSlideState.active) return;
            const dt = Math.min(40, Math.max(0, now - holdSlideState.lastTs));
            holdSlideState.lastTs = now;

            const metrics = typeof getMetricsFn === 'function'
                ? getMetricsFn()
                : { currentX: 0, maxSlide: 200, durationMs: 900, threshold: 0.95 };

            const maxSlide = Math.max(1, metrics.maxSlide || 200);
            const durationMs = Math.max(150, metrics.durationMs || 900);
            const threshold = typeof metrics.threshold === 'number' ? metrics.threshold : 0.95;

            const speedPxPerMs = maxSlide / durationMs;
            const nextX = Math.max(0, Math.min(maxSlide, (metrics.currentX || 0) + holdSlideState.dir * speedPxPerMs * dt));

            if (typeof onUpdateFn === 'function') onUpdateFn(nextX);

            if (holdSlideState.dir > 0 && nextX >= maxSlide * threshold) {
                stopHoldSlide();
                if (typeof onCompleteFn === 'function') onCompleteFn(maxSlide);
                return;
            }
            if (holdSlideState.dir < 0 && nextX <= 0) {
                stopHoldSlide();
                return;
            }

            holdSlideRaf = requestAnimationFrame(tick);
        };

        holdSlideRaf = requestAnimationFrame(tick);
    }

    function stopHoldSlide() {
        holdSlideState.active = false;
        if (holdSlideRaf) {
            cancelAnimationFrame(holdSlideRaf);
            holdSlideRaf = null;
        }
    }

    window.addEventListener('blur', stopHoldSlide);
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) stopHoldSlide();
    });

    /* 7. MICRO-INTERAÇÕES DA ARENA */
    function animateTrialEnter(modelAreaEl, compAreaEl) {
        if (prefersReducedMotion()) return;
        [modelAreaEl, compAreaEl].forEach(el => {
            if (!el) return;
            el.classList.remove('arena-trial-enter');
            void el.offsetWidth;
            el.classList.add('arena-trial-enter');
        });
    }

    function animateSlotFill(slotEl) {
        if (!slotEl || prefersReducedMotion()) return;
        slotEl.classList.remove('slot-magnetic-fill');
        void slotEl.offsetWidth;
        slotEl.classList.add('slot-magnetic-fill');
    }

    function shakeElement(el) {
        if (!el || prefersReducedMotion()) return;
        el.classList.remove('alfa-shake-subtle');
        void el.offsetWidth;
        el.classList.add('alfa-shake-subtle');
        setTimeout(() => el.classList.remove('alfa-shake-subtle'), 340);
    }

    function pulseTarget(el, customClass = 'alfa-pulse-generic') {
        if (!el) return;
        el.classList.remove(customClass);
        void el.offsetWidth;
        el.classList.add(customClass);
        setTimeout(() => el.classList.remove(customClass), 460);
    }

    function triggerAudioWave(btnEl = null, durationMs = 1150) {
        if (prefersReducedMotion()) return;
        const target = btnEl || document.querySelector('#screen-game .model-audio-btn');
        if (!target) return;

        if (audioWaveTimer) {
            clearTimeout(audioWaveTimer);
            audioWaveTimer = null;
        }
        target.classList.add('audio-wave-active');
        audioWaveTimer = setTimeout(() => {
            target.classList.remove('audio-wave-active');
            audioWaveTimer = null;
        }, durationMs);
    }

    function animateTitleSwap(titleEl) {
        if (!titleEl || prefersReducedMotion()) return;
        titleEl.classList.remove('title-swap-anim');
        void titleEl.offsetWidth;
        titleEl.classList.add('title-swap-anim');
    }

    window.AlfaAnimations = {
        playCoinReward,
        animateTokenCountUp,
        updateProgressBar,
        playTrailProgression,
        openBottomSheet,
        closeBottomSheet,
        bindDraggableSheet,
        startHoldSlide,
        stopHoldSlide,
        animateTrialEnter,
        animateSlotFill,
        shakeElement,
        pulseTarget,
        triggerAudioWave,
        animateTitleSwap
    };
})();
/* ============================================================================
   HOOKS DE ANIMAÇÃO DO PRÉ-CACHE OFFLINE NA SPLASH SCREEN (v4.0.0)
   ============================================================================ */
(function attachPrecacheSplashAnimations() {
    if (!window.AlfaAnimations) window.AlfaAnimations = {};

    if (typeof window.AlfaAnimations.updatePrecacheProgress !== 'function') {
        window.AlfaAnimations.updatePrecacheProgress = function (percent, statusLabel) {
            const pct = Math.max(0, Math.min(100, Math.round(Number(percent) || 0)));
            const fillEl = document.getElementById('splash-precache-fill');
            const pctEl = document.getElementById('splash-precache-pct');
            const lblEl = document.getElementById('splash-precache-label');

            if (fillEl) {
                fillEl.style.transition = 'width 220ms cubic-bezier(0.22, 1, 0.36, 1)';
                fillEl.style.width = `${pct}%`;
            }
            if (pctEl) pctEl.innerText = `${pct}%`;
            if (lblEl && statusLabel) lblEl.innerText = statusLabel;
        };
    }

    if (typeof window.AlfaAnimations.completePrecacheSplash !== 'function') {
        window.AlfaAnimations.completePrecacheSplash = function (onFinishCallback) {
            window.AlfaAnimations.updatePrecacheProgress(100, 'Recursos offline prontos!');
            const box = document.getElementById('splash-precache-box');
            if (box) {
                box.classList.add('precache-complete');
            }
            setTimeout(() => {
                if (typeof onFinishCallback === 'function') onFinishCallback();
            }, 350);
        };
    }
})();

/* ============================================================================
   8. CONFETE DE VITÓRIA E TRANSIÇÃO DE META DO PEI (v4.4.0)
   ============================================================================ */
(function attachCelebrationAnimationsV44() {
    if (!window.AlfaAnimations) window.AlfaAnimations = {};

    const prefersReducedMotion = () =>
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function playConfettiBurst(durationMs = 2100, pieceCount = 54) {
        if (prefersReducedMotion()) return;

        let layer = document.getElementById('alfa-confetti-layer');
        if (layer) layer.remove();

        layer = document.createElement('div');
        layer.id = 'alfa-confetti-layer';
        layer.className = 'alfa-confetti-layer';

        const palette = ['#1CB0F6', '#58CC02', '#FFC800', '#FF4B4B', '#A855F7', '#EC4899', '#14B8A6'];
        const frag = document.createDocumentFragment();

        for (let i = 0; i < pieceCount; i++) {
            const p = document.createElement('span');
            p.className = 'alfa-confetti-piece';
            const leftPct = (Math.random() * 100).toFixed(2);
            const delayMs = Math.round(Math.random() * 380);
            const fallMs = Math.round(durationMs * (0.72 + Math.random() * 0.48));
            const driftPx = Math.round((Math.random() - 0.5) * 180);
            const rotDeg = Math.round((Math.random() < 0.5 ? -1 : 1) * (360 + Math.random() * 540));
            const w = Math.round(7 + Math.random() * 7);
            const h = Math.round(w * (0.55 + Math.random() * 0.9));

            p.style.left = `${leftPct}%`;
            p.style.width = `${w}px`;
            p.style.height = `${h}px`;
            p.style.backgroundColor = palette[i % palette.length];
            p.style.setProperty('--cf-drift', `${driftPx}px`);
            p.style.setProperty('--cf-rot', `${rotDeg}deg`);
            p.style.animationDuration = `${fallMs}ms`;
            p.style.animationDelay = `${delayMs}ms`;
            frag.appendChild(p);
        }

        layer.appendChild(frag);
        document.body.appendChild(layer);

        setTimeout(() => {
            if (layer && layer.parentNode) layer.remove();
        }, durationMs + 750);
    }

    function animatePeiGoalSwitch(pageEl) {
        if (!pageEl || prefersReducedMotion()) return;
        pageEl.classList.remove('pei-goal-switch-anim');
        void pageEl.offsetWidth;
        pageEl.classList.add('pei-goal-switch-anim');
        setTimeout(() => {
            if (pageEl) pageEl.classList.remove('pei-goal-switch-anim');
        }, 560);
    }

    window.AlfaAnimations.playConfettiBurst = playConfettiBurst;
    window.AlfaAnimations.animatePeiGoalSwitch = animatePeiGoalSwitch;
})();
