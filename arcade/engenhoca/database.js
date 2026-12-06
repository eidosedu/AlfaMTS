/* ============================================================================
   ENGENHOCA — BANCO DE DADOS DE PEÇAS E BANCADAS (database.js — v1.0.0)
   9 Geringonças • 3 Módulos Temáticos • 30 Bancadas Curadas (1000 x 600)
   ============================================================================ */
(function () {
    'use strict';

    const PARTS = {
        ramp:        { id: 'ramp',        name: 'Rampa',    w: 150, h: 18, color: '#C68B59', flippable: false },
        seesaw:      { id: 'seesaw',      name: 'Gangorra', w: 160, h: 16, color: '#D97706', flippable: false },
        spring:      { id: 'spring',      name: 'Mola',     w: 76,  h: 24, color: '#22A768', flippable: false },
        conveyor:    { id: 'conveyor',    name: 'Esteira',  w: 165, h: 24, color: '#475569', flippable: true  },
        domino:      { id: 'domino',      name: 'Dominós',  w: 110, h: 48, color: '#E2E8F0', flippable: false },
        pendulum:    { id: 'pendulum',    name: 'Pêndulo',  w: 44,  h: 110,color: '#B45309', flippable: false },
        fan:         { id: 'fan',         name: 'Soprador', w: 72,  h: 36, color: '#2B8AE2', flippable: true  },
        button_gate: { id: 'button_gate', name: 'Botão',    w: 64,  h: 16, color: '#DC3E3E', flippable: false },
        tube:        { id: 'tube',        name: 'Tubo',     w: 110, h: 44, color: '#7C3AED', flippable: true  },
        block:       { id: 'block',       name: 'Bloco',    w: 120, h: 22, color: '#64748B', flippable: false }
    };

    const MODULES = [
        { id: 1, title: 'Gravidade e Rampas' },
        { id: 2, title: 'Impulso e Alavancas' },
        { id: 3, title: 'Reações em Cadeia' }
    ];

    /* ========================================================================
       30 BANCADAS CURADAS (MICRO-SESSÕES DE 1 A 4 PEÇAS • MUNDO 1000 x 600)
       ======================================================================== */
    const LEVELS = [
        /* --------------------------------------------------------------------
           MÓDULO 1 — GRAVIDADE E RAMPAS (BANCADAS 1 A 10)
           -------------------------------------------------------------------- */
        {
            id: 1, module: 1, title: 'Primeira Rampa',
            emitter: { x: 200, y: 110, radius: 16, color: '#2B8AE2' },
            collector: { x: 740, y: 470, w: 96, h: 58 },
            staticEnv: [
                { x: 250, y: 210, w: 150, h: 18, angle: 0.30, kind: 'ramp' },
                { x: 420, y: 295, w: 150, h: 18, angle: 0.28, kind: 'ramp' }
            ],
            inventory: { ramp: 2 },
            parPieces: 1,
            hint: { type: 'ramp', x: 590, y: 380, angle: 0.28 }
        },
        {
            id: 2, module: 1, title: 'Descida em Zigue-Zague',
            emitter: { x: 220, y: 95, radius: 16, color: '#2B8AE2' },
            collector: { x: 250, y: 485, w: 96, h: 58 },
            staticEnv: [
                { x: 280, y: 195, w: 150, h: 18, angle: 0.32, kind: 'ramp' },
                { x: 455, y: 270, w: 150, h: 18, angle: 0.26, kind: 'ramp' }
            ],
            inventory: { ramp: 2 },
            parPieces: 2,
            hint: { type: 'ramp', x: 560, y: 365, angle: -0.34 }
        },
        {
            id: 3, module: 1, title: 'Ponte sobre o Vão',
            emitter: { x: 160, y: 120, radius: 16, color: '#2B8AE2' },
            collector: { x: 830, y: 455, w: 94, h: 58 },
            staticEnv: [
                { x: 220, y: 220, w: 150, h: 18, angle: 0.28, kind: 'ramp' },
                { x: 670, y: 375, w: 150, h: 18, angle: 0.26, kind: 'ramp' }
            ],
            inventory: { ramp: 2 },
            parPieces: 2,
            hint: { type: 'ramp', x: 445, y: 300, angle: 0.26 }
        },
        {
            id: 4, module: 1, title: 'Desvio do Pilar',
            emitter: { x: 500, y: 90, radius: 16, color: '#E68A1E' },
            collector: { x: 780, y: 475, w: 94, h: 58 },
            staticEnv: [
                { x: 500, y: 290, w: 120, h: 22, angle: 0, kind: 'block' },
                { x: 660, y: 400, w: 150, h: 18, angle: 0.24, kind: 'ramp' }
            ],
            inventory: { ramp: 2 },
            parPieces: 1,
            hint: { type: 'ramp', x: 525, y: 190, angle: 0.35 }
        },
        {
            id: 5, module: 1, title: 'Esteira Rolante',
            emitter: { x: 170, y: 140, radius: 16, color: '#22A768' },
            collector: { x: 800, y: 440, w: 94, h: 58 },
            staticEnv: [
                { x: 220, y: 260, w: 150, h: 18, angle: 0.24, kind: 'ramp' },
                { x: 650, y: 360, w: 150, h: 18, angle: 0.22, kind: 'ramp' }
            ],
            inventory: { conveyor: 1, ramp: 1 },
            parPieces: 1,
            hint: { type: 'conveyor', x: 455, y: 315, angle: 0, dir: 1 }
        },
        {
            id: 6, module: 1, title: 'Contra a Corrente',
            emitter: { x: 820, y: 115, radius: 16, color: '#2B8AE2' },
            collector: { x: 200, y: 470, w: 94, h: 58 },
            staticEnv: [
                { x: 770, y: 225, w: 150, h: 18, angle: -0.26, kind: 'ramp' },
                { x: 350, y: 390, w: 150, h: 18, angle: -0.25, kind: 'ramp' }
            ],
            inventory: { conveyor: 1, ramp: 2 },
            parPieces: 2,
            hint: { type: 'conveyor', x: 560, y: 305, angle: 0, dir: -1 }
        },
        {
            id: 7, module: 1, title: 'Escada Mecânica',
            emitter: { x: 160, y: 100, radius: 16, color: '#E68A1E' },
            collector: { x: 820, y: 330, w: 94, h: 58 },
            staticEnv: [
                { x: 230, y: 250, w: 150, h: 18, angle: 0.26, kind: 'ramp' },
                { x: 410, y: 325, w: 150, h: 18, angle: 0.10, kind: 'ramp' }
            ],
            inventory: { conveyor: 2, ramp: 1 },
            parPieces: 2,
            hint: { type: 'conveyor', x: 600, y: 310, angle: -0.22, dir: 1 }
        },
        {
            id: 8, module: 1, title: 'Primeira Gangorra',
            emitter: { x: 300, y: 100, radius: 16, color: '#2B8AE2' },
            collector: { x: 720, y: 470, w: 94, h: 58 },
            staticEnv: [
                { x: 560, y: 390, w: 150, h: 18, angle: 0.26, kind: 'ramp' }
            ],
            inventory: { seesaw: 1, ramp: 1 },
            parPieces: 1,
            hint: { type: 'seesaw', x: 360, y: 265, angle: 0.24 }
        },
        {
            id: 9, module: 1, title: 'Corredor Estreito',
            emitter: { x: 180, y: 95, radius: 16, color: '#7C3AED' },
            collector: { x: 820, y: 485, w: 92, h: 58 },
            staticEnv: [
                { x: 240, y: 195, w: 150, h: 18, angle: 0.28, kind: 'ramp' },
                { x: 500, y: 230, w: 120, h: 22, angle: 1.57, kind: 'block' },
                { x: 500, y: 465, w: 120, h: 22, angle: 1.57, kind: 'block' }
            ],
            inventory: { ramp: 2, conveyor: 1 },
            parPieces: 2,
            hint: { type: 'conveyor', x: 495, y: 350, angle: 0.08, dir: 1 }
        },
        {
            id: 10, module: 1, title: 'Oficina em Cascata',
            emitter: { x: 165, y: 90, radius: 16, color: '#22A768' },
            collector: { x: 820, y: 485, w: 94, h: 58 },
            staticEnv: [
                { x: 230, y: 185, w: 150, h: 18, angle: 0.30, kind: 'ramp' },
                { x: 640, y: 280, w: 150, h: 18, angle: -0.26, kind: 'ramp' },
                { x: 340, y: 390, w: 150, h: 18, angle: 0.24, kind: 'ramp' }
            ],
            inventory: { ramp: 2, conveyor: 1, seesaw: 1 },
            parPieces: 2,
            hint: { type: 'conveyor', x: 600, y: 445, angle: 0.10, dir: 1 }
        },

        /* --------------------------------------------------------------------
           MÓDULO 2 — IMPULSO E ALAVANCAS (BANCADAS 11 A 20)
           -------------------------------------------------------------------- */
        {
            id: 11, module: 2, title: 'Salto de Mola',
            emitter: { x: 180, y: 120, radius: 16, color: '#22A768' },
            collector: { x: 760, y: 455, w: 96, h: 58 },
            staticEnv: [
                { x: 240, y: 255, w: 150, h: 18, angle: 0.26, kind: 'ramp' },
                { x: 520, y: 410, w: 120, h: 22, angle: 1.57, kind: 'block' }
            ],
            inventory: { spring: 1, ramp: 1 },
            parPieces: 1,
            hint: { type: 'spring', x: 390, y: 385, angle: 0.36 }
        },
        {
            id: 12, module: 2, title: 'Quique Duplo',
            emitter: { x: 160, y: 110, radius: 16, color: '#2B8AE2' },
            collector: { x: 830, y: 440, w: 94, h: 58 },
            staticEnv: [
                { x: 360, y: 430, w: 120, h: 22, angle: 1.57, kind: 'block' },
                { x: 620, y: 430, w: 120, h: 22, angle: 1.57, kind: 'block' }
            ],
            inventory: { spring: 2, ramp: 1 },
            parPieces: 2,
            hint: { type: 'spring', x: 195, y: 420, angle: 0.34 }
        },
        {
            id: 13, module: 2, title: 'Muro Alto',
            emitter: { x: 200, y: 130, radius: 16, color: '#E68A1E' },
            collector: { x: 770, y: 470, w: 96, h: 58 },
            staticEnv: [
                { x: 480, y: 460, w: 120, h: 22, angle: 1.57, kind: 'block' },
                { x: 480, y: 340, w: 120, h: 22, angle: 1.57, kind: 'block' }
            ],
            inventory: { spring: 1, ramp: 2 },
            parPieces: 2,
            hint: { type: 'spring', x: 295, y: 435, angle: 0.28 }
        },
        {
            id: 14, module: 2, title: 'Brisa Ascendente',
            emitter: { x: 180, y: 140, radius: 16, color: '#2B8AE2' },
            collector: { x: 790, y: 245, w: 94, h: 58 },
            staticEnv: [
                { x: 245, y: 270, w: 150, h: 18, angle: 0.28, kind: 'ramp' },
                { x: 640, y: 230, w: 150, h: 18, angle: 0.08, kind: 'ramp' }
            ],
            inventory: { fan: 1, ramp: 1 },
            parPieces: 1,
            hint: { type: 'fan', x: 455, y: 440, angle: 0.14 }
        },
        {
            id: 15, module: 2, title: 'Túnel de Vento',
            emitter: { x: 155, y: 180, radius: 16, color: '#2B8AE2' },
            collector: { x: 830, y: 310, w: 94, h: 58 },
            staticEnv: [
                { x: 230, y: 325, w: 150, h: 18, angle: 0.22, kind: 'ramp' },
                { x: 510, y: 440, w: 120, h: 22, angle: 0, kind: 'block' }
            ],
            inventory: { fan: 2, ramp: 1 },
            parPieces: 2,
            hint: { type: 'fan', x: 470, y: 410, angle: 0.28 }
        },
        {
            id: 16, module: 2, title: 'Toque do Pêndulo',
            emitter: { x: 260, y: 130, radius: 16, color: '#E68A1E' },
            collector: { x: 780, y: 465, w: 94, h: 58 },
            staticEnv: [
                { x: 350, y: 315, w: 150, h: 18, angle: 0.04, kind: 'ramp' },
                { x: 625, y: 395, w: 150, h: 18, angle: 0.22, kind: 'ramp' }
            ],
            inventory: { pendulum: 1, ramp: 1 },
            parPieces: 1,
            hint: { type: 'pendulum', x: 295, y: 225, angle: 0 }
        },
        {
            id: 17, module: 2, title: 'Alavanca e Trampolim',
            emitter: { x: 200, y: 100, radius: 16, color: '#22A768' },
            collector: { x: 810, y: 330, w: 94, h: 58 },
            staticEnv: [
                { x: 560, y: 440, w: 120, h: 22, angle: 1.57, kind: 'block' }
            ],
            inventory: { seesaw: 1, spring: 1, ramp: 1 },
            parPieces: 2,
            hint: { type: 'spring', x: 430, y: 425, angle: 0.34 }
        },
        {
            id: 18, module: 2, title: 'Escalada Aérea',
            emitter: { x: 160, y: 280, radius: 16, color: '#7C3AED' },
            collector: { x: 815, y: 190, w: 94, h: 58 },
            staticEnv: [
                { x: 230, y: 400, w: 150, h: 18, angle: 0.22, kind: 'ramp' },
                { x: 660, y: 220, w: 150, h: 18, angle: -0.05, kind: 'ramp' }
            ],
            inventory: { spring: 1, fan: 1, conveyor: 1 },
            parPieces: 2,
            hint: { type: 'spring', x: 375, y: 465, angle: 0.25 }
        },
        {
            id: 19, module: 2, title: 'Balanço Sincronizado',
            emitter: { x: 780, y: 100, radius: 16, color: '#E68A1E' },
            collector: { x: 200, y: 465, w: 94, h: 58 },
            staticEnv: [
                { x: 720, y: 215, w: 150, h: 18, angle: -0.26, kind: 'ramp' },
                { x: 455, y: 370, w: 120, h: 22, angle: 1.57, kind: 'block' }
            ],
            inventory: { spring: 1, seesaw: 1, ramp: 1 },
            parPieces: 2,
            hint: { type: 'spring', x: 575, y: 410, angle: -0.36 }
        },
        {
            id: 20, module: 2, title: 'Grande Salto da Bancada',
            emitter: { x: 155, y: 110, radius: 16, color: '#2B8AE2' },
            collector: { x: 835, y: 465, w: 94, h: 58 },
            staticEnv: [
                { x: 220, y: 225, w: 150, h: 18, angle: 0.28, kind: 'ramp' },
                { x: 460, y: 430, w: 120, h: 22, angle: 1.57, kind: 'block' },
                { x: 660, y: 250, w: 120, h: 22, angle: 1.57, kind: 'block' }
            ],
            inventory: { spring: 1, fan: 1, ramp: 2 },
            parPieces: 3,
            hint: { type: 'spring', x: 365, y: 390, angle: 0.32 }
        },

        /* --------------------------------------------------------------------
           MÓDULO 3 — REAÇÕES EM CADEIA (BANCADAS 21 A 30)
           -------------------------------------------------------------------- */
        {
            id: 21, module: 3, title: 'Efeito Dominó',
            emitter: { x: 170, y: 120, radius: 16, color: '#2B8AE2' },
            collector: { x: 800, y: 470, w: 94, h: 58 },
            staticEnv: [
                { x: 230, y: 235, w: 150, h: 18, angle: 0.26, kind: 'ramp' },
                { x: 640, y: 385, w: 150, h: 18, angle: 0.24, kind: 'ramp' }
            ],
            inventory: { domino: 1, ramp: 2 },
            parPieces: 2,
            hint: { type: 'domino', x: 430, y: 315, angle: 0 }
        },
        {
            id: 22, module: 3, title: 'Abra o Portão',
            emitter: { x: 180, y: 110, radius: 16, color: '#DC3E3E' },
            collector: { x: 800, y: 470, w: 94, h: 58 },
            staticEnv: [
                { x: 255, y: 220, w: 150, h: 18, angle: 0.26, kind: 'ramp' },
                { x: 455, y: 305, w: 150, h: 18, angle: 0.24, kind: 'ramp' },
                { x: 650, y: 390, w: 150, h: 18, angle: 0.24, kind: 'ramp' },
                { x: 720, y: 395, w: 120, h: 22, angle: 1.57, kind: 'gate' }
            ],
            inventory: { button_gate: 1, ramp: 1 },
            parPieces: 1,
            hint: { type: 'button_gate', x: 455, y: 288, angle: 0.24 }
        },
        {
            id: 23, module: 3, title: 'Tubo Pneumático',
            emitter: { x: 180, y: 120, radius: 16, color: '#7C3AED' },
            collector: { x: 800, y: 450, w: 94, h: 58 },
            staticEnv: [
                { x: 250, y: 245, w: 150, h: 18, angle: 0.28, kind: 'ramp' },
                { x: 520, y: 350, w: 120, h: 22, angle: 1.57, kind: 'block' },
                { x: 520, y: 470, w: 120, h: 22, angle: 1.57, kind: 'block' }
            ],
            inventory: { tube: 1, ramp: 1 },
            parPieces: 1,
            hint: { type: 'tube', x: 485, y: 335, angle: 0, dir: 1 }
        },
        {
            id: 24, module: 3, title: 'Atalho Reverso',
            emitter: { x: 820, y: 110, radius: 16, color: '#7C3AED' },
            collector: { x: 200, y: 465, w: 94, h: 58 },
            staticEnv: [
                { x: 750, y: 225, w: 150, h: 18, angle: -0.28, kind: 'ramp' },
                { x: 490, y: 360, w: 120, h: 22, angle: 1.57, kind: 'block' },
                { x: 340, y: 395, w: 150, h: 18, angle: -0.24, kind: 'ramp' }
            ],
            inventory: { tube: 1, ramp: 2 },
            parPieces: 2,
            hint: { type: 'tube', x: 535, y: 325, angle: 0, dir: -1 }
        },
        {
            id: 25, module: 3, title: 'Botão na Descida',
            emitter: { x: 170, y: 95, radius: 16, color: '#22A768' },
            collector: { x: 815, y: 465, w: 94, h: 58 },
            staticEnv: [
                { x: 240, y: 200, w: 150, h: 18, angle: 0.28, kind: 'ramp' },
                { x: 640, y: 365, w: 150, h: 18, angle: 0.24, kind: 'ramp' },
                { x: 735, y: 375, w: 120, h: 22, angle: 1.57, kind: 'gate' }
            ],
            inventory: { button_gate: 1, conveyor: 1, ramp: 1 },
            parPieces: 2,
            hint: { type: 'conveyor', x: 455, y: 295, angle: 0.14, dir: 1 }
        },
        {
            id: 26, module: 3, title: 'Salto no Tubo',
            emitter: { x: 165, y: 125, radius: 16, color: '#2B8AE2' },
            collector: { x: 825, y: 350, w: 94, h: 58 },
            staticEnv: [
                { x: 230, y: 255, w: 150, h: 18, angle: 0.28, kind: 'ramp' },
                { x: 560, y: 390, w: 120, h: 22, angle: 1.57, kind: 'block' }
            ],
            inventory: { spring: 1, tube: 1, ramp: 1 },
            parPieces: 2,
            hint: { type: 'spring', x: 370, y: 405, angle: 0.30 }
        },
        {
            id: 27, module: 3, title: 'Dominó Interruptor',
            emitter: { x: 170, y: 105, radius: 16, color: '#E68A1E' },
            collector: { x: 820, y: 475, w: 94, h: 58 },
            staticEnv: [
                { x: 235, y: 215, w: 150, h: 18, angle: 0.28, kind: 'ramp' },
                { x: 645, y: 385, w: 150, h: 18, angle: 0.24, kind: 'ramp' },
                { x: 740, y: 395, w: 120, h: 22, angle: 1.57, kind: 'gate' }
            ],
            inventory: { domino: 1, button_gate: 1, ramp: 2 },
            parPieces: 3,
            hint: { type: 'button_gate', x: 550, y: 335, angle: 0.20 }
        },
        {
            id: 28, module: 3, title: 'Vento e Propulsão',
            emitter: { x: 160, y: 220, radius: 16, color: '#2B8AE2' },
            collector: { x: 830, y: 255, w: 94, h: 58 },
            staticEnv: [
                { x: 235, y: 350, w: 150, h: 18, angle: 0.24, kind: 'ramp' },
                { x: 520, y: 430, w: 120, h: 22, angle: 1.57, kind: 'block' },
                { x: 690, y: 270, w: 150, h: 18, angle: -0.04, kind: 'ramp' }
            ],
            inventory: { fan: 1, tube: 1, spring: 1, ramp: 1 },
            parPieces: 2,
            hint: { type: 'fan', x: 425, y: 465, angle: 0.22 }
        },
        {
            id: 29, module: 3, title: 'Fábrica Completa',
            emitter: { x: 160, y: 95, radius: 16, color: '#22A768' },
            collector: { x: 830, y: 475, w: 94, h: 58 },
            staticEnv: [
                { x: 225, y: 195, w: 150, h: 18, angle: 0.28, kind: 'ramp' },
                { x: 470, y: 355, w: 120, h: 22, angle: 1.57, kind: 'block' },
                { x: 745, y: 390, w: 120, h: 22, angle: 1.57, kind: 'gate' }
            ],
            inventory: { spring: 1, conveyor: 1, button_gate: 1, ramp: 2 },
            parPieces: 3,
            hint: { type: 'button_gate', x: 590, y: 365, angle: 0.22 }
        },
        {
            id: 30, module: 3, title: 'A Grande Engenhoca',
            emitter: { x: 150, y: 90, radius: 16, color: '#7C3AED' },
            collector: { x: 840, y: 475, w: 96, h: 58 },
            staticEnv: [
                { x: 215, y: 190, w: 150, h: 18, angle: 0.28, kind: 'ramp' },
                { x: 430, y: 445, w: 120, h: 22, angle: 1.57, kind: 'block' },
                { x: 635, y: 245, w: 120, h: 22, angle: 1.57, kind: 'block' },
                { x: 755, y: 395, w: 120, h: 22, angle: 1.57, kind: 'gate' }
            ],
            inventory: { ramp: 2, spring: 1, tube: 1, conveyor: 1, button_gate: 1 },
            parPieces: 4,
            hint: { type: 'spring', x: 345, y: 385, angle: 0.34 }
        }
    ];

    window.EngenhocaDB = { PARTS, MODULES, LEVELS };
})();