/* ============================================================================
   ALFAMTS - BANCO DE DADOS CURRICULAR E LEXICAL (database.js — v3.6.0)
   6 EIXOS FUNCIONAIS • DUAS ROTAS • 5 MECÂNICAS FONÊMICAS • ELKONIN & OMISSÃO
   WORD_BANK MULTIDIMENSIONAL • PSEUDOPALAVRAS • MOTOR SINTÁTICO COMBINATÓRIO
   ============================================================================ */

const vowels = ['A', 'E', 'I', 'O', 'U'];
const encounters = ['AI', 'EI', 'OI', 'UI', 'AU', 'EU', 'OU', 'ÃO'];
const extraModules = ['PSEUDOPALAVRAS', 'PALAVRAS'];

/* ============================================================================
   1. ARQUITETURA CURRICULAR: 6 EIXOS FUNCIONAIS & 2 ROTAS DE ENTRADA
   ============================================================================ */
const FUNCTIONAL_AXES = [
    {
        id: 'EIXO_BASE',
        num: 1,
        shortTitle: 'Base',
        title: 'Base & Requisitos',
        desc: 'Requisitos visuais, rastreio direcional e discriminação condicional elementar.',
        color: '#0EA5E9'
    },
    {
        id: 'EIXO_FONEMAS',
        num: 2,
        shortTitle: 'Sons',
        title: 'Sons & Fonemas',
        desc: 'Consciência fonológica, manipulação fonêmica e correspondência grafema-fonema.',
        color: '#8B5CF6'
    },
    {
        id: 'EIXO_SILABAS',
        num: 3,
        shortTitle: 'Sílabas',
        title: 'Sílabas • 4 Gears',
        desc: 'Fusão silábica, Silabário Cumulativo em 4 Gears com pivôs e decodificação recombinativa.',
        color: '#F59E0B'
    },
    {
        id: 'EIXO_PALAVRAS',
        num: 4,
        shortTitle: 'Palavras',
        title: 'Palavras & Equivalência',
        desc: 'Classes de equivalência, Palavrário, escrita construída e ortografia.',
        color: '#10B981'
    },
    {
        id: 'EIXO_FRASES',
        num: 5,
        shortTitle: 'Frases',
        title: 'Frases, Fluência & Sentido',
        desc: 'Fluência em texto conectado, segmentação, composição e compreensão leitora.',
        color: '#EC4899'
    },
    {
        id: 'EIXO_OFICINA',
        num: 6,
        shortTitle: 'Oficina',
        title: 'Oficina & Livres',
        desc: 'Metas individualizadas do PEI, Palavras Livres e Unidades Temáticas escolares.',
        color: '#64748B'
    }
];

const ENTRY_ROUTES = {
    EQUIVALENCIA: {
        id: 'EQUIVALENCIA',
        title: 'Rota Equivalência',
        shortTitle: 'Equivalência',
        desc: 'Inicia por Base & Requisitos + Palavras & Equivalência com figuras antes de decodificação abstrata.',
        primaryAxes: ['EIXO_BASE', 'EIXO_PALAVRAS'],
        defaultQueue: ['E1_1', 'E1_5', 'E1_6']
    },
    FONICA: {
        id: 'FONICA',
        title: 'Rota Fônica Sistemática',
        shortTitle: 'Fônica',
        desc: 'Inicia por Sons & Fonemas + Sílabas Gear 1, mantendo Palavras & Equivalência como suporte paralelo.',
        primaryAxes: ['EIXO_FONEMAS', 'EIXO_SILABAS'],
        defaultQueue: ['FA_A_1', 'E2_2', 'T']
    }
};

function getInitialUnlockedByRoute(entryRoute = 'FONICA') {
    const baseCommon = [
        'E1_1', 'E1_2', 'E1_4',
        'EX_SYL_COUNT', 'EX_RHYME',
        'VOGAIS', 'ENCONTROS',
        'PALAVRAS'
    ];
    if (entryRoute === 'EQUIVALENCIA') {
        return [...new Set([
            ...baseCommon,
            'E1_5', 'E1_6', 'EX_FIG_WORD', 'PAL_1'
        ])];
    }
    return [...new Set([
        ...baseCommon,
        'FA_A_1', 'FA_I_1', 'FA_O_1', 'FA_E_1', 'FA_U_1', 'FA_CHK_1',
        'E2_PHON_ID', 'E2_1', 'E2_2', 'T', 'PAL_1'
    ])];
}

/* ============================================================================
   2. ÁUDIOS FONÊMICOS, PONTE PHONEME_TO_AUDIO_KEY E RESOLVEDOR SILÁBICO
   ============================================================================ */
const FONEMAS_AUDIO_MAP = {
    'A': { '1': 'v-a-1.ogg', '2': 'v-a-2.ogg' },
    'E': { '1': 'v-e-1.ogg', '2': 'v-e-2.ogg' },
    'I': { '1': 'v-i-1.ogg' },
    'O': { '1': 'v-o-1.ogg', '2': 'v-o-2.ogg' },
    'U': { '1': 'v-u-1.ogg' },
    'B': { '1': 'c-b-1.ogg' },
    'C': { '1': 'c-c-1.ogg', '2': 'c-c-2.ogg' },
    'D': { '1': 'c-d-1.ogg' },
    'F': { '1': 'c-f-1.ogg' },
    'G': { '1': 'c-g-1.ogg', '2': 'c-g-2.ogg' },
    'J': { '1': 'c-j-1.ogg' },
    'K': { '1': 'c-k-1.ogg' },
    'L': { '1': 'c-l-1.ogg', '2': 'c-l-2.ogg' },
    'M': { '1': 'c-m-1.ogg' },
    'N': { '1': 'c-n-1.ogg' },
    'P': { '1': 'c-p-1.ogg' },
    'Q': { '1': 'c-q-1.ogg' },
    'R': { '1': 'c-r-1.ogg', '2': 'c-r-2.ogg' },
    'S': { '1': 'c-s-1.ogg', '2': 'c-s-2.ogg' },
    'T': { '1': 'c-t-1.ogg' },
    'V': { '1': 'c-v-1.ogg' },
    'W': { '1': 'c-w-1.ogg' },
    'X': { '1': 'c-x-1.ogg' },
    'Z': { '1': 'c-z-1.ogg' }
};

const PHONEME_TO_AUDIO_KEY = {
    'a':  { key: 'A', varIdx: '1' },
    'ã':  { key: 'A', varIdx: '2' },
    'ɛ':  { key: 'E', varIdx: '1' },
    'e':  { key: 'E', varIdx: '2' },
    'ẽ':  { key: 'E', varIdx: '2' },
    'i':  { key: 'I', varIdx: '1' },
    'ĩ':  { key: 'I', varIdx: '1' },
    'ɔ':  { key: 'O', varIdx: '1' },
    'o':  { key: 'O', varIdx: '2' },
    'õ':  { key: 'O', varIdx: '2' },
    'u':  { key: 'U', varIdx: '1' },
    'ũ':  { key: 'U', varIdx: '1' },
    'j':  { key: 'I', varIdx: '1' },
    'w':  { key: 'W', varIdx: '1' },
    'p':  { key: 'P', varIdx: '1' },
    'b':  { key: 'B', varIdx: '1' },
    't':  { key: 'T', varIdx: '1' },
    'd':  { key: 'D', varIdx: '1' },
    'k':  { key: 'C', varIdx: '1' },
    'g':  { key: 'G', varIdx: '1' },
    'f':  { key: 'F', varIdx: '1' },
    'v':  { key: 'V', varIdx: '1' },
    's':  { key: 'S', varIdx: '1' },
    'z':  { key: 'Z', varIdx: '1' },
    'ʃ':  { key: 'X', varIdx: '1' },
    'ʒ':  { key: 'J', varIdx: '1' },
    'm':  { key: 'M', varIdx: '1' },
    'n':  { key: 'N', varIdx: '1' },
    'ɲ':  { key: 'N', varIdx: '1' },
    'l':  { key: 'L', varIdx: '1' },
    'ʎ':  { key: 'L', varIdx: '1' },
    'x':  { key: 'R', varIdx: '1' },
    'ɾ':  { key: 'R', varIdx: '2' }
};

const SILABAS_AUDIO_EXCEPTIONS = {
    'quo': 'quo.ogg',
    'ao': 'ao.ogg',
    'ai': 'ai.ogg',
    'ui': 'ui.ogg',
    'au': 'au.ogg',
    'ou': 'ou.ogg'
};

function resolveSyllableAudioPath(rawSyllable, timbreHint = '1') {
    const raw = String(rawSyllable || '').trim();
    if (!raw) return null;

    const hint = String(timbreHint || '1').trim();
    const hasTilde = /[ãõÃÕ]/.test(raw);
    const hasCircumflex = /[êôÊÔ]/.test(raw);
    const effHint = hasTilde ? '3' : (hasCircumflex ? '2' : (hint === '2' || hint === '3' ? hint : '1'));

    let slug = raw
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z]/g, '');

    if (!slug) return null;

    if (SILABAS_AUDIO_EXCEPTIONS[slug]) {
        return `assets/audio/silabas/${SILABAS_AUDIO_EXCEPTIONS[slug]}`;
    }

    if (/^[aeiou]$/.test(slug)) {
        if (slug === 'e' || slug === 'o') {
            return `assets/audio/silabas/${slug}-${effHint}.ogg`;
        }
        return `assets/audio/silabas/${slug}-${effHint === '3' ? '3' : '1'}.ogg`;
    }

    if (slug === 'ei' || slug === 'oi' || slug === 'eu') {
        return `assets/audio/silabas/${slug}-${effHint === '2' ? '2' : '1'}.ogg`;
    }

    if (/[aeiou][mn]$/.test(slug)) {
        const nasalSlug = slug.replace(/m$/, 'n');
        return `assets/audio/silabas/${nasalSlug}.ogg`;
    }

    if (/[eo][rls]?$/.test(slug)) {
        return `assets/audio/silabas/${slug}-${effHint === '2' ? '2' : '1'}.ogg`;
    }

    return `assets/audio/silabas/${slug}.ogg`;
}

const phoneticsMap = {
    'A': ['A', 'AH', 'HA'],
    'E': ['E', 'EH', 'HE'],
    'I': ['I', 'IH', 'HI', 'Y'],
    'O': ['O', 'OH', 'HO'],
    'U': ['U', 'UH', 'HU'],
    'BA': ['BA', 'BAH'], 'BE': ['BE', 'BEH'], 'BI': ['BI'], 'BO': ['BO', 'BOH'], 'BU': ['BU'],
    'CA': ['CA', 'KA'], 'CO': ['CO', 'KO'], 'CU': ['CU', 'KU'],
    'DA': ['DA'], 'DE': ['DE'], 'DI': ['DI'], 'DO': ['DO'], 'DU': ['DU'],
    'FA': ['FA'], 'FE': ['FE'], 'FI': ['FI'], 'FO': ['FO'], 'FU': ['FU'],
    'GA': ['GA'], 'GO': ['GO'], 'GU': ['GU'],
    'LA': ['LA'], 'LE': ['LE'], 'LI': ['LI'], 'LO': ['LO'], 'LU': ['LU'],
    'MA': ['MA'], 'ME': ['ME'], 'MI': ['MI'], 'MO': ['MO'], 'MU': ['MU'],
    'NA': ['NA'], 'NE': ['NE'], 'NI': ['NI'], 'NO': ['NO'], 'NU': ['NU'],
    'PA': ['PA'], 'PE': ['PE'], 'PI': ['PI'], 'PO': ['PO'], 'PU': ['PU'],
    'RA': ['RA'], 'RE': ['RE'], 'RI': ['RI'], 'RO': ['RO'], 'RU': ['RU'],
    'SA': ['SA'], 'SE': ['SE'], 'SI': ['SI'], 'SO': ['SO'], 'SU': ['SU'],
    'TA': ['TA'], 'TE': ['TE'], 'TI': ['TI'], 'TO': ['TO'], 'TU': ['TU'],
    'VA': ['VA'], 'VE': ['VE'], 'VI': ['VI'], 'VO': ['VO'], 'VU': ['VU']
};

const preReqTerms = {
    'VOGAL': ['VOGAL', 'VOGAIS'],
    'CONSOANTE': ['CONSOANTE', 'CONSOANTES'],
    'SILABA': ['SILABA', 'SILABAS'],
    'PALAVRA': ['PALAVRA', 'PALAVRAS']
};

/* ============================================================================
   3. CLASSIFICADOR, TRANSCRITOR FONÊMICO E EXTRATOR DE GRAFEMAS (ELKONIN)
   ============================================================================ */
const PHONEME_OVERRIDES_PB = {
    'TÁXI':     { phonemes: ['t', 'a', 'k', 's', 'i'], orthoFeatures: ['CONTEXTUAL_X'], regularity: 'IRREGULAR' },
    'EXAME':    { phonemes: ['e', 'z', 'ã', 'm', 'i'], orthoFeatures: ['CONTEXTUAL_X'], regularity: 'IRREGULAR' },
    'PINGUIM':  { phonemes: ['p', 'ĩ', 'g', 'w', 'ĩ'], orthoFeatures: ['NASAL', 'DITONGO'], regularity: 'CONTEXTUAL' },
    'QUATRO':   { phonemes: ['k', 'w', 'a', 't', 'ɾ', 'o'], orthoFeatures: ['DITONGO'], regularity: 'CONTEXTUAL' },
    'AQUÁRIO':  { phonemes: ['a', 'k', 'w', 'a', 'ɾ', 'j', 'o'], orthoFeatures: ['DITONGO', 'R_BRANDO'], regularity: 'CONTEXTUAL' },
    'GUARDA':   { phonemes: ['g', 'w', 'a', 'ɾ', 'd', 'a'], orthoFeatures: ['DITONGO'], regularity: 'CONTEXTUAL' },
    'PISCINA':  { phonemes: ['p', 'i', 's', 'i', 'n', 'a'], orthoFeatures: ['DIGRAFO_SEP', 'CONTEXTUAL_CG'], regularity: 'IRREGULAR' },
    'FLORESCER':{ phonemes: ['f', 'l', 'o', 'ɾ', 'e', 's', 'e', 'ɾ'], orthoFeatures: ['DIGRAFO_SEP', 'CONTEXTUAL_CG', 'R_BRANDO'], regularity: 'IRREGULAR' }
};

function toCleanWordSlug(str) {
    return String(str || '')
        .trim()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '');
}

/* Extrai grafemas/dígrafos alinhados 1:1 aos fonemas (para Caixas de Elkonin) */
function extractGraphemeUnits(rawWord) {
    const w = String(rawWord || '').trim().toUpperCase().replace(/[^A-ZÁÉÍÓÚÂÊÔÃÕÇ]/g, '');
    const isVowel = (ch) => /[AEIOUÁÉÍÓÚÂÊÔÃÕ]/.test(ch || '');
    const units = [];

    for (let i = 0; i < w.length; i++) {
        const ch = w[i];
        const next = i + 1 < w.length ? w[i + 1] : '';
        const next2 = i + 2 < w.length ? w[i + 2] : '';

        if (ch === 'C' && next === 'H') { units.push('CH'); i++; continue; }
        if (ch === 'L' && next === 'H') { units.push('LH'); i++; continue; }
        if (ch === 'N' && next === 'H') { units.push('NH'); i++; continue; }
        if (ch === 'R' && next === 'R') { units.push('RR'); i++; continue; }
        if (ch === 'S' && next === 'S') { units.push('SS'); i++; continue; }
        if (ch === 'Q' && next === 'U' && /[EIÉÊÍ]/.test(next2)) { units.push('QU'); i++; continue; }
        if (ch === 'G' && next === 'U' && /[EIÉÊÍ]/.test(next2)) { units.push('GU'); i++; continue; }

        if (isVowel(ch) && (next === 'M' || next === 'N') && (!next2 || !isVowel(next2))) {
            units.push(ch + next);
            i++;
            continue;
        }
        units.push(ch);
    }
    return units;
}

function classifySingleSyllablePattern(syl) {
    let s = String(syl || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toUpperCase()
        .replace(/[^A-Z]/g, '');

    s = s.replace(/^(CH|LH|NH)/, 'C')
         .replace(/^(QU|GU)(?=[EI])/, 'C');

    const m = s.match(/^([^AEIOU]*)([AEIOU]+)([^AEIOU]*)$/);
    if (!m) return 'CV';
    const onset = m[1];
    const nucleus = m[2];
    const coda = m[3];

    if (onset.length >= 2) return coda.length > 0 ? 'CCVC' : 'CCV';
    if (nucleus.length >= 2) return coda.length > 0 ? 'CVVC' : 'CVV';
    if (coda.length > 0) return 'CVC';
    return 'CV';
}

const STRUCTURE_RANK = { 'CV': 1, 'CVV': 2, 'CVC': 3, 'CVVC': 4, 'CCV': 5, 'CCVC': 6 };

function computeWordStructure(syllables) {
    let best = 'CV';
    for (let i = 0; i < syllables.length; i++) {
        const pat = classifySingleSyllablePattern(syllables[i]);
        if ((STRUCTURE_RANK[pat] || 1) > (STRUCTURE_RANK[best] || 1)) {
            best = pat;
        }
    }
    return best;
}

function transcribePBWordPhonemes(word) {
    if (PHONEME_OVERRIDES_PB[word] && PHONEME_OVERRIDES_PB[word].phonemes) {
        return [...PHONEME_OVERRIDES_PB[word].phonemes];
    }

    const w = String(word || '').toUpperCase();
    const out = [];
    const isVowel = (ch) => /[AEIOUÁÉÍÓÚÂÊÔÃÕ]/.test(ch || '');
    const mapVowel = (ch, nasal = false) => {
        if (ch === 'Ã' || (ch === 'A' && nasal)) return 'ã';
        if (ch === 'Á' || ch === 'A' || ch === 'Â') return ch === 'Â' ? 'ã' : 'a';
        if (ch === 'É') return 'ɛ';
        if (ch === 'Ê') return 'e';
        if (ch === 'E') return nasal ? 'ẽ' : 'e';
        if (ch === 'Í' || ch === 'I') return nasal ? 'ĩ' : 'i';
        if (ch === 'Ó') return 'ɔ';
        if (ch === 'Ô') return 'o';
        if (ch === 'Õ') return 'õ';
        if (ch === 'O') return nasal ? 'õ' : 'o';
        if (ch === 'Ú' || ch === 'U') return nasal ? 'ũ' : 'u';
        return 'a';
    };

    for (let i = 0; i < w.length; i++) {
        const ch = w[i];
        const prev = i > 0 ? w[i - 1] : '';
        const next = i + 1 < w.length ? w[i + 1] : '';
        const next2 = i + 2 < w.length ? w[i + 2] : '';

        if (ch === 'C' && next === 'H') { out.push('ʃ'); i++; continue; }
        if (ch === 'L' && next === 'H') { out.push('ʎ'); i++; continue; }
        if (ch === 'N' && next === 'H') { out.push('ɲ'); i++; continue; }
        if (ch === 'R' && next === 'R') { out.push('x'); i++; continue; }
        if (ch === 'S' && next === 'S') { out.push('s'); i++; continue; }
        if (ch === 'Q' && next === 'U' && /[EIÉÊÍ]/.test(next2)) { out.push('k'); i++; continue; }
        if (ch === 'G' && next === 'U' && /[EIÉÊÍ]/.test(next2)) { out.push('g'); i++; continue; }
        if (ch === 'Q' && next === 'U') { out.push('k', 'w'); i++; continue; }

        if (isVowel(ch)) {
            const isNasalCoda = (next === 'M' || next === 'N') && (!next2 || !isVowel(next2));
            if (isNasalCoda) {
                out.push(mapVowel(ch, true));
                i++;
                continue;
            }
            const isGlide = (ch === 'I' || ch === 'U' || ch === 'O') &&
                            isVowel(prev) &&
                            ((ch === 'I' && /[AÁEÉÊOÓÔUÃÕ]/.test(prev)) ||
                             (ch === 'U' && /[AÁEÉÊOÓÔ]/.test(prev)) ||
                             (ch === 'O' && prev === 'Ã'));
            out.push(isGlide ? (ch === 'I' ? 'j' : 'w') : mapVowel(ch, false));
            continue;
        }

        if (ch === 'C') { out.push(/[EIÉÊÍ]/.test(next) ? 's' : 'k'); continue; }
        if (ch === 'Ç') { out.push('s'); continue; }
        if (ch === 'G') { out.push(/[EIÉÊÍ]/.test(next) ? 'ʒ' : 'g'); continue; }
        if (ch === 'S') { out.push((isVowel(prev) && isVowel(next)) ? 'z' : 's'); continue; }
        if (ch === 'R') {
            if (i === 0 || (!isVowel(prev) && !isVowel(next))) out.push('x');
            else out.push('ɾ');
            continue;
        }
        if (ch === 'L') { out.push((!next || !isVowel(next)) ? 'w' : 'l'); continue; }
        if (ch === 'Z') { out.push((!next) ? 's' : 'z'); continue; }
        if (ch === 'X') { out.push('ʃ'); continue; }
        if (ch === 'J') { out.push('ʒ'); continue; }
        if (ch === 'P') { out.push('p'); continue; }
        if (ch === 'B') { out.push('b'); continue; }
        if (ch === 'T') { out.push('t'); continue; }
        if (ch === 'D') { out.push('d'); continue; }
        if (ch === 'F') { out.push('f'); continue; }
        if (ch === 'V') { out.push('v'); continue; }
        if (ch === 'M') { out.push('m'); continue; }
        if (ch === 'N') { out.push('n'); continue; }
        if (ch === 'K') { out.push('k'); continue; }
        if (ch === 'W') { out.push('w'); continue; }
    }
    return out;
}

function analyzeWordOrthoAndRegularity(word, syllables) {
    const w = String(word || '').toUpperCase();
    const features = new Set();

    const hasDiphthong = syllables.some(syl => {
        const clean = syl.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/^(QU|GU)(?=[EI])/, 'C');
        return /[AEIOU]{2}/.test(clean);
    });
    if (hasDiphthong) features.add('DITONGO');

    const hasNasalCoda = syllables.some(syl => /[AEIOUÁÉÍÓÚÂÊÔ][MN]$/i.test(syl));
    if (/[ÃÕ]/.test(w) || hasNasalCoda) features.add('NASAL');
    if (/(CH|LH|NH|QU[EIÉÊÍ]|GU[EIÉÊÍ])/.test(w)) features.add('DIGRAFO_INSEP');
    if (/(RR|SS|SC[EIÉÊÍ])/.test(w)) features.add('DIGRAFO_SEP');
    if (/(C[EIÉÊÍ]|G[EIÉÊÍ])/.test(w)) features.add('CONTEXTUAL_CG');
    if (w.includes('Ç')) features.add('CEDILHA');
    if (w.includes('X')) features.add('CONTEXTUAL_X');
    if (/[AEIOUÁÉÍÓÚÂÊÔÃÕ]S[AEIOUÁÉÍÓÚÂÊÔÃÕ]/.test(w)) features.add('S_SONORO');
    if (/[AEIOUÁÉÍÓÚÂÊÔÃÕ]R[AEIOUÁÉÍÓÚÂÊÔÃÕ]/.test(w)) features.add('R_BRANDO');

    if (PHONEME_OVERRIDES_PB[w] && Array.isArray(PHONEME_OVERRIDES_PB[w].orthoFeatures)) {
        PHONEME_OVERRIDES_PB[w].orthoFeatures.forEach(f => features.add(f));
    }

    const orthoFeatures = features.size > 0 ? Array.from(features) : ['REGULAR'];

    let regularity = 'REGULAR';
    if (PHONEME_OVERRIDES_PB[w] && PHONEME_OVERRIDES_PB[w].regularity) {
        regularity = PHONEME_OVERRIDES_PB[w].regularity;
    } else if (
        features.has('CONTEXTUAL_X') ||
        features.has('CEDILHA') ||
        (features.has('DIGRAFO_SEP') && /SC[EIÉÊÍ]/.test(w))
    ) {
        regularity = 'IRREGULAR';
    } else if (
        features.has('CONTEXTUAL_CG') ||
        features.has('S_SONORO') ||
        features.has('R_BRANDO') ||
        features.has('DIGRAFO_INSEP') ||
        features.has('DIGRAFO_SEP') ||
        features.has('NASAL') ||
        features.has('DITONGO') ||
        /Z$/.test(w)
    ) {
        regularity = 'CONTEXTUAL';
    }

    return { orthoFeatures, regularity };
}

function buildAuditedWordEntry(rawHyphenated, cat = 'OBJETO', familiarity = 1, subCat = null) {
    const syllables = String(rawHyphenated || '').trim().toUpperCase().split('-').filter(Boolean);
    const word = syllables.join('');
    if (!word) return null;

    const syllableStructure = computeWordStructure(syllables);
    const { orthoFeatures, regularity } = analyzeWordOrthoAndRegularity(word, syllables);
    const phonemes = transcribePBWordPhonemes(word);

    let compatStruct = syllableStructure;
    if (regularity === 'IRREGULAR' || orthoFeatures.includes('S_SONORO') || orthoFeatures.includes('CEDILHA') || orthoFeatures.includes('CONTEXTUAL_X')) {
        compatStruct = 'IRREG';
    } else if (orthoFeatures.includes('DIGRAFO_INSEP') || orthoFeatures.includes('DIGRAFO_SEP')) {
        compatStruct = 'DIGR';
    } else if (syllableStructure === 'CCV' || syllableStructure === 'CCVC') {
        compatStruct = 'CCV';
    } else if (syllableStructure === 'CVC' || syllableStructure === 'CVVC') {
        compatStruct = 'CVC';
    } else {
        compatStruct = 'CV';
    }

    return {
        word,
        syllables,
        count: syllables.length,
        syllableStructure,
        orthoFeatures,
        regularity,
        phonemes,
        familiarity,
        cat,
        subCat: subCat || null,
        img: `assets/img/palavras/${toCleanWordSlug(word)}.webp`,
        struct: compatStruct
    };
}

/* ============================================================================
   4. WORD_BANK MULTIDIMENSIONAL (~390 PALAVRAS AUDITADAS) + queryWordBank()
   ============================================================================ */
const WORD_BANK = {};

function registerBankWords(entries, defaultFamiliarity = 1, defaultCat = 'OBJETO') {
    entries.forEach(item => {
        const raw = typeof item === 'string' ? item : item[0];
        const cat = (typeof item === 'object' && item[1]) ? item[1] : defaultCat;
        const fam = (typeof item === 'object' && typeof item[2] === 'number') ? item[2] : defaultFamiliarity;
        const subCat = (typeof item === 'object' && item[3]) ? item[3] : null;
        const entry = buildAuditedWordEntry(raw, cat, fam, subCat);
        if (entry) WORD_BANK[entry.word] = entry;
    });
}

// 4.1 Base Infantil Alta Familiaridade
registerBankWords([
    ['BO-LA', 'OBJETO', 1], ['GA-TO', 'ANIMAL', 1], ['BO-LO', 'COMIDA', 1],
    ['SA-PO', 'ANIMAL', 1], ['FA-CA', 'OBJETO', 1], ['MA-LA', 'OBJETO', 1],
    ['PA-TO', 'ANIMAL', 1], ['VA-CA', 'ANIMAL', 1], ['DA-DO', 'OBJETO', 1],
    ['CA-SA', 'LUGAR', 1], ['CA-MA', 'OBJETO', 1], ['CO-PO', 'OBJETO', 1],
    ['RA-TO', 'ANIMAL', 1], ['RO-DA', 'OBJETO', 1], ['RE-DE', 'OBJETO', 1],
    ['RU-A', 'LUGAR', 1], ['REI', 'PESSOA', 1], ['ROU-PA', 'OBJETO', 1],
    ['TA-TU', 'ANIMAL', 1], ['TE-TO', 'LUGAR', 1], ['TI-A', 'PESSOA', 1],
    ['TI-O', 'PESSOA', 1], ['TEI-A', 'NATUREZA', 1], ['TU-DO', 'OBJETO', 2],
    ['LA-TA', 'OBJETO', 1], ['LU-TA', 'AÇÃO', 2], ['TE-LA', 'OBJETO', 1],
    ['LU-A', 'NATUREZA', 1], ['LEI-TE', 'COMIDA', 1], ['LO-TE', 'LUGAR', 2],
    ['MA-TO', 'NATUREZA', 1], ['MO-LA', 'OBJETO', 1], ['TO-MA-TE', 'COMIDA', 1],
    ['MU-LE-TA', 'OBJETO', 2], ['LA-MA', 'NATUREZA', 1], ['FI-TA', 'OBJETO', 1],
    ['FO-GO', 'NATUREZA', 1], ['FA-MÍ-LIA', 'PESSOA', 1], ['FA-LA', 'AÇÃO', 1],
    ['FO-FO', 'OBJETO', 1], ['FO-CA', 'ANIMAL', 1], ['BO-TA', 'OBJETO', 1],
    ['BU-LE', 'OBJETO', 2], ['LO-BO', 'ANIMAL', 1], ['BE-BÊ', 'PESSOA', 1],
    ['PI-PA', 'OBJETO', 1], ['PA-NE-LA', 'OBJETO', 1], ['PE-TE-CA', 'OBJETO', 1],
    ['PO-TE', 'OBJETO', 1], ['PÉ', 'CORPO', 1], ['NA-VI-O', 'OBJETO', 1],
    ['BO-NE-CA', 'OBJETO', 1], ['CA-NE-CA', 'OBJETO', 1], ['ME-NI-NO', 'PESSOA', 1],
    ['ME-NI-NA', 'PESSOA', 1], ['VE-LA', 'OBJETO', 1], ['LU-VA', 'OBJETO', 1],
    ['VI-O-LÃO', 'OBJETO', 1], ['O-VO', 'COMIDA', 1], ['A-VI-ÃO', 'OBJETO', 1],
    ['SU-CO', 'COMIDA', 1], ['SO-FÁ', 'OBJETO', 1], ['SA-LA-DA', 'COMIDA', 1],
    ['SA-PA-TO', 'OBJETO', 1], ['SI-NO', 'OBJETO', 1], ['DE-DO', 'CORPO', 1],
    ['CA-BI-DE', 'OBJETO', 1], ['DO-CE', 'COMIDA', 1], ['DI-A', 'NATUREZA', 1],
    ['JA-CA-RÉ', 'ANIMAL', 1], ['JA-NE-LA', 'OBJETO', 1], ['TI-JO-LO', 'OBJETO', 1],
    ['CA-JU', 'COMIDA', 1], ['JO-GO', 'OBJETO', 1], ['JI-BOI-A', 'ANIMAL', 2],
    ['LI-XO', 'OBJETO', 1], ['XÍ-CA-RA', 'OBJETO', 1], ['XA-LE', 'OBJETO', 2],
    ['A-BA-CA-XI', 'COMIDA', 1], ['CAI-XA', 'OBJETO', 1], ['PEI-XE', 'ANIMAL', 1],
    ['ZE-RO', 'OBJETO', 1], ['BU-ZI-NA', 'OBJETO', 1], ['A-ZEI-TE', 'COMIDA', 2],
    ['DEZ', 'OBJETO', 1], ['PAZ', 'NATUREZA', 2], ['CA-VA-LO', 'ANIMAL', 1],
    ['MA-CA-CO', 'ANIMAL', 1], ['TU-CA-NO', 'ANIMAL', 1], ['GA-LO', 'ANIMAL', 1],
    ['GO-TA', 'NATUREZA', 1], ['LA-GO', 'NATUREZA', 1], ['FI-GO', 'COMIDA', 2],
    ['CA-QUI', 'COMIDA', 2], ['TA-PE-TE', 'OBJETO', 1], ['BA-TA-TA', 'COMIDA', 1],
    ['MÃO', 'CORPO', 1], ['PÃO', 'COMIDA', 1], ['LE-ÃO', 'ANIMAL', 1],
    ['LI-MÃO', 'COMIDA', 1], ['MEI-A', 'OBJETO', 1], ['ME-LÃO', 'COMIDA', 1],
    ['MA-ÇÃ', 'COMIDA', 1], ['LA-ÇO', 'OBJETO', 1], ['GE-LO', 'NATUREZA', 1],
    ['GI-RA-FA', 'ANIMAL', 1], ['CE-BO-LA', 'COMIDA', 1], ['RE-LÓ-GIO', 'OBJETO', 1],
    ['TÁ-XI', 'OBJETO', 2], ['RO-SA', 'NATUREZA', 1], ['BA-NA-NA', 'COMIDA', 1],
    ['ME-SA', 'OBJETO', 1], ['BO-CA', 'CORPO', 1], ['BI-CO', 'CORPO', 1],
    ['FA-DA', 'PESSOA', 1], ['FI-LA', 'OBJETO', 1], ['VI-LA', 'LUGAR', 2],
    ['U-VA', 'COMIDA', 1], ['PI-A', 'OBJETO', 1], ['CE-NOU-RA', 'COMIDA', 1],
    ['GE-MA', 'COMIDA', 2], ['PA-LHA-ÇO', 'PESSOA', 1], ['E-XA-ME', 'OBJETO', 2],
    ['NA-VE', 'OBJETO', 1], ['NO-VE', 'OBJETO', 1], ['DO-MI-NÓ', 'OBJETO', 1],
    ['ZU-NI-DO', 'NATUREZA', 3], ['A-ZUL', 'OBJETO', 1], ['BO-TE', 'OBJETO', 2],
    ['VA-SO', 'OBJETO', 1], ['PI-A-NO', 'OBJETO', 1], ['NE-VE', 'NATUREZA', 1]
], 1, 'OBJETO');

// 4.2 Gear 2 — Fechadas em R e L (CVC / CVVC)
registerBankWords([
    ['TAR-TA-RU-GA', 'ANIMAL', 1], ['TOR-TA', 'COMIDA', 1], ['TOR-NEI-RA', 'OBJETO', 1],
    ['TAR-DE', 'NATUREZA', 1], ['TAL-CO', 'OBJETO', 2], ['TUR-BI-NA', 'OBJETO', 3],
    ['TA-LHER', 'OBJETO', 1], ['TOR-PE-DO', 'OBJETO', 3], ['MAR-TE-LO', 'OBJETO', 1],
    ['MAR-CA-DOR', 'OBJETO', 2], ['MAR', 'NATUREZA', 1], ['MEL', 'COMIDA', 1],
    ['MOR-CE-GO', 'ANIMAL', 1], ['MU-RA-LHA', 'LUGAR', 2], ['MOL-DU-RA', 'OBJETO', 2],
    ['MER-GU-LHO', 'AÇÃO', 2], ['BAR-CO', 'OBJETO', 1], ['BAL-DE', 'OBJETO', 1],
    ['BOL-SA', 'OBJETO', 1], ['BOR-BO-LE-TA', 'ANIMAL', 1], ['BAL-CÃO', 'OBJETO', 2],
    ['BAR-BA', 'CORPO', 1], ['BER-ÇO', 'OBJETO', 1], ['BUL-BO', 'NATUREZA', 3],
    ['BOR-DA-DO', 'OBJETO', 3], ['POR-TA', 'OBJETO', 1], ['POL-VO', 'ANIMAL', 1],
    ['PAR-DAL', 'ANIMAL', 2], ['PER-NA', 'CORPO', 1], ['POR-CO', 'ANIMAL', 1],
    ['PAL-CO', 'LUGAR', 2], ['PAR-QUE', 'LUGAR', 1], ['POR-TO', 'LUGAR', 2],
    ['PUL-GA', 'ANIMAL', 2], ['UR-SO', 'ANIMAL', 1], ['ÁR-VO-RE', 'NATUREZA', 1],
    ['GAR-FO', 'OBJETO', 1], ['CAR-TA', 'OBJETO', 1], ['COR-VO', 'ANIMAL', 2],
    ['FOR-MI-GA', 'ANIMAL', 1], ['FA-ROL', 'OBJETO', 2], ['FIL-ME', 'OBJETO', 1],
    ['FU-RA-CÃO', 'NATUREZA', 2], ['FAL-CÃO', 'ANIMAL', 2], ['FOR-NO', 'OBJETO', 1],
    ['FOL-GA', 'AÇÃO', 3], ['FUR-GÃO', 'OBJETO', 3], ['CAR-NE', 'COMIDA', 1],
    ['CO-LHER', 'OBJETO', 1], ['CE-LU-LAR', 'OBJETO', 1], ['COR-DA', 'OBJETO', 1],
    ['CAL-ÇA', 'OBJETO', 1], ['CA-RA-COL', 'ANIMAL', 1], ['CO-BER-TOR', 'OBJETO', 1],
    ['CAR-TEI-RA', 'OBJETO', 1], ['GOL-FI-NHO', 'ANIMAL', 1], ['GAL-PÃO', 'LUGAR', 2],
    ['GAR-GA-LO', 'OBJETO', 3], ['GUAR-DA', 'PESSOA', 2], ['GOR-RO', 'OBJETO', 2],
    ['GAR-RA-FA', 'OBJETO', 1], ['GI-RAS-SOL', 'NATUREZA', 1], ['DAR-DO', 'OBJETO', 2],
    ['DE-DAL', 'OBJETO', 3], ['DOR-MIR', 'AÇÃO', 1], ['DOR-SO', 'CORPO', 3],
    ['SOR-VE-TE', 'COMIDA', 1], ['SAR-DI-NHA', 'ANIMAL', 2], ['SER-RA', 'OBJETO', 2],
    ['SOL', 'NATUREZA', 1], ['SER-RO-TE', 'OBJETO', 2], ['SOL-DA-DO', 'PESSOA', 2],
    ['SEL-VA', 'NATUREZA', 1], ['SAL-MÃO', 'ANIMAL', 2], ['JOR-NAL', 'OBJETO', 2],
    ['JAR-RA', 'OBJETO', 1], ['JAR-DI-NEI-RO', 'PESSOA', 2], ['JO-GA-DOR', 'PESSOA', 1],
    ['JOR-NA-DA', 'AÇÃO', 3], ['AL-FA-CE', 'COMIDA', 1], ['SAL', 'COMIDA', 1]
], 2, 'OBJETO');

// 4.3 Gear 3 — Fechadas em M/N e S (CVC / CVVC)
registerBankWords([
    ['TAM-BOR', 'OBJETO', 1], ['TÊ-NIS', 'OBJETO', 1], ['TIN-TA', 'OBJETO', 1],
    ['TAM-PA', 'OBJETO', 1], ['TES-TA', 'CORPO', 1], ['TOM-BO', 'AÇÃO', 1],
    ['TAN-QUE', 'OBJETO', 2], ['TOS-SE', 'AÇÃO', 1], ['BAN-CO', 'OBJETO', 1],
    ['BOM-BA', 'OBJETO', 2], ['BIS-COI-TO', 'COMIDA', 1], ['BAM-BU', 'NATUREZA', 2],
    ['BÚS-SO-LA', 'OBJETO', 2], ['BON-DE', 'OBJETO', 3], ['BEN-GA-LA', 'OBJETO', 2],
    ['BAN-DO', 'ANIMAL', 2], ['PAS-TA', 'OBJETO', 1], ['PEN-TE', 'OBJETO', 1],
    ['PON-TE', 'LUGAR', 1], ['POM-BO', 'ANIMAL', 1], ['PÁS-SA-RO', 'ANIMAL', 1],
    ['PIN-GUIM', 'ANIMAL', 1], ['PIS-CI-NA', 'LUGAR', 1], ['PIN-TO', 'ANIMAL', 1],
    ['PU-DIM', 'COMIDA', 1], ['PAN-TE-RA', 'ANIMAL', 2], ['MAN-GA', 'COMIDA', 1],
    ['MUN-DO', 'NATUREZA', 1], ['MAN-TEI-GA', 'COMIDA', 1], ['MON-TE', 'NATUREZA', 2],
    ['MO-RAN-GO', 'COMIDA', 1], ['MEN-SA-GEM', 'OBJETO', 2], ['MAN-TA', 'OBJETO', 2],
    ['MAN-GUEI-RA', 'OBJETO', 1], ['LÁ-PIS', 'OBJETO', 1], ['LEN-TI-LHA', 'COMIDA', 2],
    ['LAN-CHE', 'COMIDA', 1], ['LES-MA', 'ANIMAL', 2], ['LAN-TER-NA', 'OBJETO', 1],
    ['LEN-ÇO', 'OBJETO', 2], ['LEN-TE', 'OBJETO', 2], ['LIS-TA', 'OBJETO', 2],
    ['FAN-TAS-MA', 'PESSOA', 1], ['FES-TA', 'LUGAR', 1], ['FUS-CA', 'OBJETO', 2],
    ['FÓS-FO-RO', 'OBJETO', 2], ['FON-TE', 'LUGAR', 2], ['FUN-GOS', 'NATUREZA', 3],
    ['FEN-DA', 'NATUREZA', 3], ['FA-ZEN-DA', 'LUGAR', 1], ['DEN-TE', 'CORPO', 1],
    ['DIS-CO', 'OBJETO', 2], ['DAN-ÇA', 'AÇÃO', 1], ['DEN-TIS-TA', 'PESSOA', 1],
    ['DU-EN-DE', 'PESSOA', 2], ['DES-FI-LE', 'AÇÃO', 2], ['DEN-GUE', 'ANIMAL', 2],
    ['DE-SER-TO', 'NATUREZA', 2], ['NU-VEM', 'NATUREZA', 1], ['E-LE-FAN-TE', 'ANIMAL', 1],
    ['CIN-TO', 'OBJETO', 1], ['ES-PON-JA', 'OBJETO', 1], ['CIN-CO', 'OBJETO', 1],
    ['CUS-CUZ', 'COMIDA', 1], ['CAM-PO', 'LUGAR', 1], ['CES-TO', 'OBJETO', 1],
    ['CAS-TE-LO', 'LUGAR', 1], ['CON-CHA', 'NATUREZA', 1], ['CAN-GU-RU', 'ANIMAL', 1],
    ['COS-TE-LA', 'COMIDA', 2], ['CI-MEN-TO', 'OBJETO', 2], ['GAN-SO', 'ANIMAL', 2],
    ['GOS-MA', 'OBJETO', 2], ['GAM-BÁ', 'ANIMAL', 2], ['GA-RA-GEM', 'LUGAR', 1],
    ['GEN-TE', 'PESSOA', 1], ['GI-GAN-TE', 'PESSOA', 1], ['GEN-GI-VA', 'CORPO', 2],
    ['GÔN-DO-LA', 'OBJETO', 3], ['VAS-SOU-RA', 'OBJETO', 1], ['VEN-TO', 'NATUREZA', 1],
    ['VES-TI-DO', 'OBJETO', 1], ['VAM-PI-RO', 'PESSOA', 2], ['VEN-TO-SA', 'OBJETO', 3],
    ['VA-GEM', 'COMIDA', 2], ['VES-PA', 'ANIMAL', 2], ['VIS-TA', 'CORPO', 2],
    ['RAM-PA', 'LUGAR', 2], ['ROS-TO', 'CORPO', 1], ['ROS-CA', 'COMIDA', 2],
    ['RAS-TE-LO', 'OBJETO', 3], ['RON-CO', 'AÇÃO', 2], ['REN-DA', 'OBJETO', 3],
    ['RIS-CO', 'OBJETO', 2], ['ROM-BO', 'OBJETO', 3], ['JAN-TAR', 'COMIDA', 1],
    ['JAN-GA-DA', 'OBJETO', 2], ['JU-MEN-TO', 'ANIMAL', 2], ['JAS-MIM', 'NATUREZA', 3],
    ['ES-CO-VA', 'OBJETO', 1], ['ES-CA-DA', 'OBJETO', 1], ['OS-SO', 'CORPO', 1],
    ['ES-QUI-LO', 'ANIMAL', 1], ['ES-TO-JO', 'OBJETO', 1]
], 2, 'OBJETO');

// 4.4 Gear 4 — Encontros Consonantais Inseparáveis (CCV / CCVC) + Dígrafos
registerBankWords([
    ['TREM', 'OBJETO', 1], ['TRA-TOR', 'OBJETO', 1], ['TRI-ÂN-GU-LO', 'OBJETO', 1],
    ['TRI-LHO', 'OBJETO', 2], ['TRU-TA', 'ANIMAL', 3], ['TRA-BA-LHAR', 'AÇÃO', 2],
    ['TRO-FÉU', 'OBJETO', 1], ['TRA-VES-SEI-RO', 'OBJETO', 1], ['TRIN-CA', 'OBJETO', 3],
    ['TRON-CO', 'NATUREZA', 1], ['TRI-CI-CLO', 'OBJETO', 2], ['TRU-QUE', 'AÇÃO', 2],
    ['PRA-TO', 'OBJETO', 1], ['PLAN-TA', 'NATUREZA', 1], ['PLA-CA', 'OBJETO', 1],
    ['PRE-SEN-TE', 'OBJETO', 1], ['PRE-GO', 'OBJETO', 1], ['PLA-NE-TA', 'NATUREZA', 1],
    ['PRIN-CE-SA', 'PESSOA', 1], ['PRA-TE-LEI-RA', 'OBJETO', 2], ['PRO-VA', 'OBJETO', 1],
    ['PLÁS-TI-CO', 'OBJETO', 2], ['PLAN-TAR', 'AÇÃO', 1], ['PRÁ-TI-CA', 'AÇÃO', 3],
    ['BRU-XA', 'PESSOA', 1], ['BLU-SA', 'OBJETO', 1], ['BRÓ-CO-LIS', 'COMIDA', 1],
    ['BRIN-QUE-DO', 'OBJETO', 1], ['BRIN-CO', 'OBJETO', 1], ['BLO-CO', 'OBJETO', 1],
    ['BRAN-CO', 'OBJETO', 1], ['BRI-GA-DEI-RO', 'COMIDA', 1], ['BRON-ZE', 'OBJETO', 2],
    ['BRIN-CAR', 'AÇÃO', 1], ['BLIN-DA-DO', 'OBJETO', 3], ['BRI-LHO', 'NATUREZA', 1],
    ['FRU-TA', 'COMIDA', 1], ['CRO-CO-DI-LO', 'ANIMAL', 1], ['GRA-VA-TA', 'OBJETO', 2],
    ['FRAN-GO', 'COMIDA', 1], ['DRA-GÃO', 'ANIMAL', 1], ['GRI-LO', 'ANIMAL', 1],
    ['FLOR', 'NATUREZA', 1], ['FLAU-TA', 'OBJETO', 1], ['FLA-MIN-GO', 'ANIMAL', 1],
    ['FRI-GI-DEI-RA', 'OBJETO', 2], ['FLE-CHA', 'OBJETO', 2], ['FLO-RES-CER', 'AÇÃO', 3],
    ['FRES-CA', 'NATUREZA', 2], ['FRI-TAR', 'AÇÃO', 2], ['FRON-TAL', 'OBJETO', 3],
    ['FLU-TU-AR', 'AÇÃO', 2], ['CO-BRA', 'ANIMAL', 1], ['CLA-VÍ-CU-LA', 'CORPO', 3],
    ['CRI-AN-ÇA', 'PESSOA', 1], ['CRUZ', 'OBJETO', 2], ['CLI-MA', 'NATUREZA', 2],
    ['CRIS-TAL', 'NATUREZA', 2], ['CRE-ME', 'COMIDA', 1], ['CLU-BE', 'LUGAR', 2],
    ['CLAS-SE', 'LUGAR', 2], ['CRI-AR', 'AÇÃO', 2], ['CROS-TA', 'NATUREZA', 3],
    ['GLO-BO', 'OBJETO', 1], ['GRAN-DE', 'OBJETO', 1], ['GRA-DE', 'OBJETO', 2],
    ['GLA-DI-A-DOR', 'PESSOA', 3], ['GROS-SO', 'OBJETO', 2], ['GRA-VAR', 'AÇÃO', 2],
    ['GRU-PO', 'PESSOA', 2], ['GLI-CI-NA', 'NATUREZA', 3], ['GRAU', 'OBJETO', 2],
    ['GRU-TA', 'NATUREZA', 2], ['DRO-GA-RI-A', 'LUGAR', 3], ['DRE-NA-GEM', 'LUGAR', 3],
    ['LI-VRO', 'OBJETO', 1], ['VI-DRO', 'OBJETO', 1], ['ZE-BRA', 'ANIMAL', 1],
    ['TI-GRE', 'ANIMAL', 1], ['PE-DRA', 'NATUREZA', 1],
    // Dígrafos
    ['CHA-VE', 'OBJETO', 1], ['A-BE-LHA', 'ANIMAL', 1], ['NI-NHO', 'NATUREZA', 1],
    ['CAR-RO', 'OBJETO', 1], ['QUEI-JO', 'COMIDA', 1], ['CHU-VA', 'NATUREZA', 1],
    ['MI-LHO', 'COMIDA', 1], ['GA-LI-NHA', 'ANIMAL', 1], ['FO-GUE-TE', 'OBJETO', 1],
    ['QUI-A-BO', 'COMIDA', 2], ['QUA-TRO', 'OBJETO', 1], ['A-QUÁ-RIO', 'OBJETO', 1],
    ['LE-QUE', 'OBJETO', 2], ['CA-CHOR-RO', 'ANIMAL', 1], ['O-LHO', 'CORPO', 1],
    ['FO-LHA', 'NATUREZA', 1], ['I-LHA', 'NATUREZA', 1], ['GUI-TAR-RA', 'OBJETO', 1]
], 2, 'OBJETO');

function queryWordBank(criteria = {}) {
    const all = Object.values(WORD_BANK);
    const c = criteria || {};

    let effStructures = c.syllableStructure
        ? (Array.isArray(c.syllableStructure) ? c.syllableStructure : [c.syllableStructure])
        : null;
    let effFeatures = c.orthoFeatures
        ? (Array.isArray(c.orthoFeatures) ? c.orthoFeatures : [c.orthoFeatures])
        : null;
    let effExclude = c.excludeFeatures
        ? (Array.isArray(c.excludeFeatures) ? c.excludeFeatures : [c.excludeFeatures])
        : null;
    let effReg = c.regularity
        ? (Array.isArray(c.regularity) ? c.regularity : [c.regularity])
        : null;
    let effCats = c.cat
        ? (Array.isArray(c.cat) ? c.cat : [c.cat])
        : null;
    let effSubCats = c.subCat
        ? (Array.isArray(c.subCat) ? c.subCat : [c.subCat])
        : null;

    if (c.filterStruct) {
        const fs = String(c.filterStruct).toUpperCase();
        if (fs === 'DIGR' || fs === 'DIGRAPH') {
            effFeatures = ['DIGRAFO_INSEP', 'DIGRAFO_SEP'];
        } else if (fs === 'IRREG' || fs === 'S_Z_X_C') {
            effFeatures = ['CEDILHA', 'CONTEXTUAL_X', 'S_SONORO', 'CONTEXTUAL_CG'];
        } else if (fs === 'CVC') {
            effStructures = ['CVC', 'CVVC'];
        } else if (fs === 'CCV') {
            effStructures = ['CCV', 'CCVC'];
        } else if (fs === 'CV' || fs === 'CV_SIMPLE') {
            effStructures = ['CV'];
            effReg = ['REGULAR'];
        }
    }

    if (c.onlyRegularCV) {
        effStructures = ['CV'];
        effReg = ['REGULAR'];
    }

    const res = all.filter(entry => {
        if (effStructures && !effStructures.includes(entry.syllableStructure)) return false;
        if (effReg && !effReg.includes(entry.regularity)) return false;
        if (effFeatures && !effFeatures.some(f => entry.orthoFeatures.includes(f))) return false;
        if (effExclude && effExclude.some(f => entry.orthoFeatures.includes(f))) return false;
        if (typeof c.familiarityMax === 'number' && entry.familiarity > c.familiarityMax) return false;
        if (typeof c.minSyllables === 'number' && entry.count < c.minSyllables) return false;
        if (typeof c.maxSyllables === 'number' && entry.count > c.maxSyllables) return false;
        if (effCats && !effCats.includes(entry.cat)) return false;
        if (effSubCats && !effSubCats.includes(entry.subCat)) return false;
        return true;
    });

    return (typeof c.limit === 'number' && c.limit > 0) ? res.slice(0, c.limit) : res;
}

/* ============================================================================
   5. MOTOR DE PSEUDOPALAVRAS FONOLOGICAMENTE VÁLIDAS POR GEAR
   ============================================================================ */
const PSEUDO_BLOCKLIST = new Set([
    'BABA', 'BABO', 'BATE', 'BATO', 'BEBE', 'BEBO', 'BELA', 'BELO', 'BICO', 'BIFE', 'BOBO', 'BODE', 'BOIA', 'BOLA',
    'BOLO', 'BONA', 'BONE', 'BOTA', 'BOTE', 'BOTO', 'BULE', 'CABA', 'CABO', 'CADA', 'CAFE', 'CALA', 'CALO', 'CAMA',
    'CANA', 'CANO', 'CAPA', 'CAPO', 'CARA', 'CARO', 'CASA', 'CASO', 'CATA', 'CATO', 'CAVA', 'CAVO', 'CEDA', 'CEDO',
    'CENA', 'CERA', 'CIMA', 'CITA', 'CITO', 'COBA', 'COCA', 'COCO', 'COLA', 'COLO', 'COMA', 'COME', 'COMO', 'CONE',
    'COPA', 'COPO', 'CORA', 'CORO', 'COTA', 'COVA', 'CUBA', 'CUBO', 'CUCA', 'CUIA', 'DADA', 'DADO', 'DAMA', 'DATA',
    'DEDO', 'DEVE', 'DEVO', 'DICA', 'DIGO', 'DITA', 'DITO', 'DIVA', 'DOCA', 'DOCE', 'DOLE', 'DOMA', 'DONA', 'DONO',
    'DOTE', 'DUNA', 'DURA', 'DURO', 'FACA', 'FACE', 'FADA', 'FADO', 'FALA', 'FALO', 'FAMA', 'FARO', 'FATA', 'FATO',
    'FAVA', 'FAVO', 'FEDE', 'FEIA', 'FEIO', 'FERA', 'FETO', 'FICA', 'FICO', 'FIGO', 'FILA', 'FILO', 'FINA', 'FINO',
    'FITA', 'FITO', 'FOCA', 'FOCO', 'FOFA', 'FOFO', 'FOGO', 'FOLE', 'FOME', 'FONE', 'FORA', 'FORO', 'FOTO', 'FUBA',
    'FUGA', 'FUJA', 'FUJO', 'FUMA', 'FUMO', 'FURA', 'FURO', 'GADO', 'GAGA', 'GAGO', 'GALA', 'GALO', 'GAMA', 'GANA',
    'GATA', 'GATO', 'GELA', 'GELO', 'GEMA', 'GEME', 'GIRA', 'GIRO', 'GOLA', 'GOLE', 'GOMA', 'GOTA', 'GULA', 'GURI',
    'JACA', 'JATO', 'JOGA', 'JOGO', 'JOIA', 'JUBA', 'JUDO', 'JURA', 'JURO', 'LADO', 'LAGO', 'LAJE', 'LAMA', 'LAPA',
    'LATA', 'LATO', 'LAVA', 'LAVO', 'LEAO', 'LEME', 'LEVA', 'LEVE', 'LEVO', 'LIDA', 'LIDO', 'LIGA', 'LIGO', 'LIMA',
    'LIMO', 'LISA', 'LISO', 'LIXA', 'LIXO', 'LOBA', 'LOBO', 'LOCA', 'LODO', 'LOGO', 'LOJA', 'LONA', 'LOTA', 'LOTE',
    'LOTO', 'LUPA', 'LUTA', 'LUTO', 'LUVA', 'LUXO', 'MACA', 'MAGA', 'MAGO', 'MAIO', 'MALA', 'MAMA', 'MANA', 'MANO',
    'MAPA', 'MATA', 'MATE', 'MATO', 'MEDO', 'MEIA', 'MEIO', 'MELA', 'MELO', 'META', 'METE', 'METO', 'MICO', 'MIGA',
    'MIMA', 'MIMO', 'MINA', 'MIRA', 'MIRO', 'MITO', 'MODA', 'MODO', 'MOFA', 'MOFO', 'MOLA', 'MOLE', 'MONO', 'MORA',
    'MORO', 'MOTA', 'MOTE', 'MOTO', 'MOVA', 'MOVE', 'MOVO', 'MUDA', 'MUDO', 'MULA', 'MULO', 'MURA', 'MURO', 'MUSA',
    'NADA', 'NADO', 'NATA', 'NAVE', 'NEGA', 'NEGO', 'NENE', 'NETA', 'NETO', 'NEVA', 'NEVE', 'NINA', 'NINO', 'NOCA',
    'NODO', 'NOME', 'NONA', 'NONO', 'NOTA', 'NOTE', 'NOTO', 'NOVA', 'NOVE', 'NOVO', 'NUCA', 'NULA', 'NULO', 'PACA',
    'PAGA', 'PAGO', 'PAIS', 'PALA', 'PANO', 'PAPA', 'PAPO', 'PARA', 'PARO', 'PATA', 'PATO', 'PAVO', 'PECA', 'PEDE',
    'PEGA', 'PEGO', 'PELA', 'PELE', 'PELO', 'PENA', 'PENO', 'PEPA', 'PERA', 'PESA', 'PESO', 'PICA', 'PICO', 'PIFA',
    'PIFO', 'PILA', 'PINO', 'PIPA', 'PIPO', 'PIRA', 'PISA', 'PISO', 'PITA', 'PITO', 'PODA', 'PODE', 'PODO', 'POLA',
    'POLO', 'POMA', 'POMO', 'POPA', 'POTE', 'POVO', 'PUMA', 'PURA', 'PURO', 'PUXA', 'PUXO', 'RABA', 'RABO', 'RACA',
    'RADA', 'RAIA', 'RAIO', 'RALA', 'RALO', 'RAMA', 'RAMO', 'RAPA', 'RARA', 'RARO', 'RASA', 'RASO', 'RATA', 'RATO',
    'REDE', 'REGA', 'REGO', 'REMA', 'REMO', 'RENA', 'RETA', 'RETO', 'RICA', 'RICO', 'RIFA', 'RIMA', 'RIMO', 'RIPA',
    'RISA', 'RISO', 'RITO', 'ROBA', 'ROCA', 'RODA', 'RODO', 'ROGA', 'ROGO', 'ROLA', 'ROLO', 'ROMA', 'ROPA', 'ROSA',
    'ROTA', 'ROTO', 'ROXA', 'ROXO', 'RUDE', 'RUGA', 'RUMA', 'RUMO', 'SABE', 'SACA', 'SACO', 'SAGA', 'SAIA', 'SALA',
    'SANA', 'SANO', 'SAPA', 'SAPO', 'SARA', 'SECA', 'SECO', 'SEDA', 'SEDE', 'SELA', 'SELO', 'SENA', 'SENO', 'SERA',
    'SETA', 'SETE', 'SINA', 'SINO', 'SIRA', 'SITA', 'SITO', 'SOBA', 'SOBE', 'SOCA', 'SOCO', 'SODA', 'SOFA', 'SOJA',
    'SOLA', 'SOLO', 'SOMA', 'SOMO', 'SONA', 'SONO', 'SOPA', 'SORA', 'SOVA', 'SOVU', 'SUBA', 'SUBO', 'SUCO', 'SUDA',
    'SUJA', 'SUJO', 'SUMA', 'SUMO', 'SURA', 'TABA', 'TACA', 'TACO', 'TALA', 'TALO', 'TAPA', 'TAPO', 'TARA', 'TATA',
    'TATO', 'TATU', 'TAXA', 'TECA', 'TEDA', 'TEIA', 'TELA', 'TEMA', 'TEME', 'TEMO', 'TENA', 'TETA', 'TETO', 'TICA',
    'TICO', 'TINA', 'TINO', 'TIPA', 'TIPO', 'TIRA', 'TIRO', 'TITA', 'TOCA', 'TOCO', 'TODA', 'TODO', 'TOGA', 'TOLA',
    'TOLO', 'TOMA', 'TOMO', 'TONA', 'TONO', 'TOPA', 'TOPO', 'TORA', 'TORO', 'TOSA', 'TOTA', 'TUBA', 'TUBO', 'TUCA',
    'TUDO', 'TUFA', 'TUFO', 'TUNA', 'TUPI', 'VACA', 'VAGA', 'VAGO', 'VALA', 'VALE', 'VALO', 'VARA', 'VARO', 'VASO',
    'VAZA', 'VAZO', 'VEDA', 'VEDO', 'VEIA', 'VEIO', 'VELA', 'VELO', 'VENA', 'VERA', 'VETA', 'VETO', 'VEXA', 'VIDA',
    'VIGA', 'VILA', 'VIMA', 'VINA', 'VIRA', 'VIRO', 'VISA', 'VISO', 'VIVA', 'VIVE', 'VIVO', 'VODA', 'VOGA', 'VOTA',
    'VOTO', 'VOVO', 'PUTA', 'PUTO', 'CUZA', 'CUZO', 'FODA', 'FODE', 'FUDE', 'BOST', 'MERD', 'PIRO', 'XOTA', 'XOXO',
    'BUND', 'PENE', 'PENI', 'PAU', 'CU', 'CAGA', 'CAGO', 'MIJA', 'MIJO', 'PORR', 'CACA', 'VADI', 'GAY'
]);

const OFFENSIVE_SUBSTRINGS = ['PUTA', 'PUTO', 'FODA', 'FODE', 'FUDE', 'BOST', 'MERD', 'XOTA', 'BUND', 'CAGA', 'CAGO', 'PORR', 'VADI', 'PICA', 'PIRO'];

function normalizeGearNumber(gearInput) {
    if (typeof gearInput === 'number') return Math.max(1, Math.min(4, gearInput));
    const m = String(gearInput || '1').match(/[1-4]/);
    return m ? Number(m[0]) : 1;
}

function isValidPseudowordCandidate(word) {
    const clean = String(word || '').toUpperCase().replace(/[^A-Z]/g, '');
    if (clean.length < 4 || clean.length > 9) return false;
    if (WORD_BANK[clean]) return false;
    if (PSEUDO_BLOCKLIST.has(clean)) return false;
    if (OFFENSIVE_SUBSTRINGS.some(bad => clean.includes(bad))) return false;
    if (/M[^PB AEIOU]/.test(clean)) return false;
    if (/N[PB]/.test(clean)) return false;
    if (/([A-Z]{2,3})\1/.test(clean)) return false;
    return true;
}

function generatePseudowords(options = {}) {
    const gear = normalizeGearNumber(options.gear || 1);
    const count = Math.max(1, Math.min(30, parseInt(options.count, 10) || 10));
    const targetSyllable = options.targetSyllable ? String(options.targetSyllable).trim().toUpperCase() : null;
    const rawPos = String(options.targetPosition || 'MIXED').toUpperCase();

    const regularCV = [
        'BA', 'BE', 'BI', 'BO', 'BU', 'DA', 'DE', 'DI', 'DO', 'DU',
        'FA', 'FE', 'FI', 'FO', 'FU', 'LA', 'LE', 'LI', 'LO', 'LU',
        'MA', 'ME', 'MI', 'MO', 'MU', 'NA', 'NE', 'NI', 'NO', 'NU',
        'PA', 'PE', 'PI', 'PO', 'PU', 'TA', 'TE', 'TI', 'TO', 'TU',
        'VA', 'VE', 'VI', 'VO', 'VU', 'CA', 'CO', 'CU', 'GA', 'GO', 'GU'
    ];

    const gearTargetPools = {
        1: regularCV,
        2: [
            'BAR', 'BER', 'BIR', 'BOR', 'BUR', 'DAR', 'DER', 'DOR', 'FAR', 'FER', 'FOR',
            'LAR', 'LER', 'LOR', 'MAR', 'MER', 'MOR', 'PAR', 'PER', 'POR', 'TAR', 'TER', 'TOR',
            'BAL', 'BEL', 'BOL', 'DAL', 'DEL', 'FAL', 'FEL', 'FOL', 'MAL', 'MEL', 'MOL', 'PAL', 'PEL', 'POL', 'TAL', 'TEL', 'TOL'
        ],
        3: [
            'BAN', 'BEN', 'BIN', 'BON', 'BUN', 'DAN', 'DEN', 'DIN', 'DON', 'FAN', 'FEN', 'FON',
            'LAN', 'LEN', 'LIN', 'LON', 'MAN', 'MEN', 'MIN', 'MON', 'PAN', 'PEN', 'PIN', 'PON', 'TAN', 'TEN', 'TIN', 'TON',
            'BAS', 'BES', 'BIS', 'BOS', 'BUS', 'DAS', 'DES', 'DIS', 'DOS', 'FAS', 'FES', 'FIS', 'FOS',
            'LAS', 'LES', 'LIS', 'LOS', 'MAS', 'MES', 'MIS', 'MOS', 'PAS', 'PES', 'PIS', 'POS', 'TAS', 'TES', 'TIS', 'TOS'
        ],
        4: [
            'BRA', 'BRE', 'BRI', 'BRO', 'BRU', 'CRA', 'CRE', 'CRI', 'CRO', 'CRU',
            'DRA', 'DRE', 'DRI', 'DRO', 'DRU', 'FRA', 'FRE', 'FRI', 'FRO', 'FRU',
            'GRA', 'GRE', 'GRI', 'GRO', 'GRU', 'PRA', 'PRE', 'PRI', 'PRO', 'PRU',
            'TRA', 'TRE', 'TRI', 'TRO', 'TRU', 'BLA', 'BLE', 'BLI', 'BLO', 'BLU',
            'CLA', 'CLE', 'CLI', 'CLO', 'CLU', 'FLA', 'FLE', 'FLI', 'FLO', 'FLU',
            'GLA', 'GLE', 'GLI', 'GLO', 'GLU', 'PLA', 'PLE', 'PLI', 'PLO', 'PLU',
            'BRAS', 'PRAS', 'TRAS', 'FRAN', 'PLAN', 'TREN', 'FLOR', 'CRON', 'BLON'
        ]
    };

    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const positionsCycle = ['INITIAL', 'MEDIAL', 'FINAL'];
    const result = [];
    const usedSet = new Set();
    let guard = 0;

    while (result.length < count && guard < count * 80) {
        guard++;
        const pos = (rawPos === 'MIXED' || rawPos === 'ANY') ? positionsCycle[result.length % 3] : rawPos;
        const sylCount = (pos === 'MEDIAL') ? 3 : (Math.random() < 0.45 ? 3 : 2);
        const tSyl = targetSyllable || pick(gearTargetPools[gear] || regularCV);
        const targetIdx = pos === 'INITIAL' ? 0 : (pos === 'FINAL' ? sylCount - 1 : 1);

        const parts = [];
        for (let i = 0; i < sylCount; i++) {
            parts.push(i === targetIdx ? tSyl : pick(regularCV));
        }
        for (let i = 0; i < parts.length - 1; i++) {
            if (parts[i].endsWith('N') && /^[PB]/.test(parts[i + 1])) {
                parts[i] = parts[i].slice(0, -1) + 'M';
            }
        }
        const candidate = parts.join('');
        if (!usedSet.has(candidate) && isValidPseudowordCandidate(candidate)) {
            usedSet.add(candidate);
            result.push(candidate);
        }
    }
    return result;
}

/* ============================================================================
   6. ALFABETO FONOLÓGICO REORDENADO (CONTÍNUAS ANTES DE OCLUSIVAS — EIXO 2)
   ============================================================================ */
const PHONEME_SETS = [
    { setNum: 1, id: 'FA_CHK_1', title: '★ Check-point 1 • Vogais Orais', members: ['FA_A_1', 'FA_I_1', 'FA_O_1', 'FA_E_1', 'FA_U_1'] },
    { setNum: 2, id: 'FA_CHK_2', title: '★ Check-point 2 • Fechadas e Nasais', members: ['FA_A_2', 'FA_E_2', 'FA_O_2'] },
    { setNum: 3, id: 'FA_CHK_3', title: '★ Check-point 3 • M, N, F, V', members: ['FA_M_1', 'FA_N_1', 'FA_F_1', 'FA_V_1'] },
    { setNum: 4, id: 'FA_CHK_4', title: '★ Check-point 4 • S, Z, L', members: ['FA_S_1', 'FA_S_2', 'FA_Z_1', 'FA_L_1', 'FA_L_2'] },
    { setNum: 5, id: 'FA_CHK_5', title: '★ Check-point 5 • X, J, R', members: ['FA_X_1', 'FA_J_1', 'FA_R_1', 'FA_R_2'] },
    { setNum: 6, id: 'FA_CHK_6', title: '★ Check-point 6 • P, B, T, D', members: ['FA_P_1', 'FA_B_1', 'FA_T_1', 'FA_D_1'] },
    { setNum: 7, id: 'FA_CHK_7', title: '★ Check-point 7 • K, C, G, Q, W', members: ['FA_K_1', 'FA_C_1', 'FA_C_2', 'FA_G_1', 'FA_G_2', 'FA_Q_1', 'FA_W_1'] }
];

const PHONOLOGICAL_ALPHABET_MODULES = [
    { id: 'FA_A_1', setNum: 1, letter: 'A', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: [], repertoireType: 'PHONEMIC', title: 'A • /a/', desc: 'Conjunto 1 • Vogal oral aberta /a/.' },
    { id: 'FA_I_1', setNum: 1, letter: 'I', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: [], repertoireType: 'PHONEMIC', title: 'I • /i/', desc: 'Conjunto 1 • Vogal oral anterior /i/.' },
    { id: 'FA_O_1', setNum: 1, letter: 'O', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: [], repertoireType: 'PHONEMIC', title: 'O • /ɔ/', desc: 'Conjunto 1 • Vogal oral aberta /ɔ/.' },
    { id: 'FA_E_1', setNum: 1, letter: 'E', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: [], repertoireType: 'PHONEMIC', title: 'E • /ɛ/', desc: 'Conjunto 1 • Vogal oral aberta /ɛ/.' },
    { id: 'FA_U_1', setNum: 1, letter: 'U', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: [], repertoireType: 'PHONEMIC', title: 'U • /u/', desc: 'Conjunto 1 • Vogal oral posterior /u/.' },
    { id: 'FA_CHK_1', setNum: 1, letter: 'A', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: ['FA_A_1', 'FA_I_1', 'FA_O_1', 'FA_E_1', 'FA_U_1'], repertoireType: 'PHONEMIC', isCheckpoint: true, title: '★ Avaliar Conjunto 1', desc: 'Sondagem mista sem modelo das Vogais Orais.' },

    { id: 'FA_A_2', setNum: 2, letter: 'A', varIdx: '2', axis: 'EIXO_FONEMAS', prereqs: ['FA_CHK_1'], repertoireType: 'PHONEMIC', title: 'A • Nasal', desc: 'Conjunto 2 • Vogal nasalizada /ã/.' },
    { id: 'FA_E_2', setNum: 2, letter: 'E', varIdx: '2', axis: 'EIXO_FONEMAS', prereqs: ['FA_CHK_1'], repertoireType: 'PHONEMIC', title: 'E • Fechado', desc: 'Conjunto 2 • Vogal fechada /e/.' },
    { id: 'FA_O_2', setNum: 2, letter: 'O', varIdx: '2', axis: 'EIXO_FONEMAS', prereqs: ['FA_CHK_1'], repertoireType: 'PHONEMIC', title: 'O • Fechado', desc: 'Conjunto 2 • Vogal fechada /o/.' },
    { id: 'FA_CHK_2', setNum: 2, letter: 'E', varIdx: '2', axis: 'EIXO_FONEMAS', prereqs: ['FA_A_2', 'FA_E_2', 'FA_O_2'], repertoireType: 'PHONEMIC', isCheckpoint: true, title: '★ Avaliar Conjunto 2', desc: 'Sondagem cumulativa dos Conjuntos 1 e 2.' },

    { id: 'FA_M_1', setNum: 3, letter: 'M', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: ['FA_CHK_1'], repertoireType: 'PHONEMIC', title: 'M • /m/', desc: 'Conjunto 3 • Contínua nasal bilabial /m/.' },
    { id: 'FA_N_1', setNum: 3, letter: 'N', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: ['FA_CHK_1'], repertoireType: 'PHONEMIC', title: 'N • /n/', desc: 'Conjunto 3 • Contínua nasal alveolar /n/.' },
    { id: 'FA_F_1', setNum: 3, letter: 'F', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: ['FA_CHK_1'], repertoireType: 'PHONEMIC', title: 'F • /f/', desc: 'Conjunto 3 • Contínua fricativa labiodental surda /f/.' },
    { id: 'FA_V_1', setNum: 3, letter: 'V', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: ['FA_F_1'], repertoireType: 'PHONEMIC', title: 'V • /v/', desc: 'Conjunto 3 • Contínua fricativa labiodental sonora /v/.' },
    { id: 'FA_CHK_3', setNum: 3, letter: 'M', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: ['FA_M_1', 'FA_N_1', 'FA_F_1', 'FA_V_1'], repertoireType: 'PHONEMIC', isCheckpoint: true, title: '★ Avaliar Conjunto 3', desc: 'Sondagem mista de contínuas nasais e labiodentais.' },

    { id: 'FA_S_1', setNum: 4, letter: 'S', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: ['FA_CHK_3'], repertoireType: 'PHONEMIC', title: 'S • /s/', desc: 'Conjunto 4 • Contínua fricativa alveolar surda /s/.' },
    { id: 'FA_S_2', setNum: 4, letter: 'S', varIdx: '2', axis: 'EIXO_FONEMAS', prereqs: ['FA_S_1'], repertoireType: 'PHONEMIC', title: 'S • Som Z', desc: 'Conjunto 4 • S intervocálico sonoro /z/.' },
    { id: 'FA_Z_1', setNum: 4, letter: 'Z', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: ['FA_S_1'], repertoireType: 'PHONEMIC', title: 'Z • /z/', desc: 'Conjunto 4 • Contínua fricativa alveolar sonora /z/.' },
    { id: 'FA_L_1', setNum: 4, letter: 'L', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: ['FA_CHK_3'], repertoireType: 'PHONEMIC', title: 'L • /l/', desc: 'Conjunto 4 • Contínua lateral alveolar /l/.' },
    { id: 'FA_L_2', setNum: 4, letter: 'L', varIdx: '2', axis: 'EIXO_FONEMAS', prereqs: ['FA_L_1'], repertoireType: 'PHONEMIC', title: 'L • Final', desc: 'Conjunto 4 • L em coda silábica /w/.' },
    { id: 'FA_CHK_4', setNum: 4, letter: 'S', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: ['FA_S_1', 'FA_Z_1', 'FA_L_1'], repertoireType: 'PHONEMIC', isCheckpoint: true, title: '★ Avaliar Conjunto 4', desc: 'Sondagem mista de contínuas alveolares e laterais.' },

    { id: 'FA_X_1', setNum: 5, letter: 'X', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: ['FA_CHK_4'], repertoireType: 'PHONEMIC', title: 'X • /ʃ/', desc: 'Conjunto 5 • Contínua fricativa palatal surda /ʃ/.' },
    { id: 'FA_J_1', setNum: 5, letter: 'J', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: ['FA_X_1'], repertoireType: 'PHONEMIC', title: 'J • /ʒ/', desc: 'Conjunto 5 • Contínua fricativa palatal sonora /ʒ/.' },
    { id: 'FA_R_1', setNum: 5, letter: 'R', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: ['FA_CHK_4'], repertoireType: 'PHONEMIC', title: 'R • Forte', desc: 'Conjunto 5 • R inicial ou duplo forte /x/.' },
    { id: 'FA_R_2', setNum: 5, letter: 'R', varIdx: '2', axis: 'EIXO_FONEMAS', prereqs: ['FA_R_1'], repertoireType: 'PHONEMIC', title: 'R • Brando', desc: 'Conjunto 5 • Tepe alveolar intervocálico /ɾ/.' },
    { id: 'FA_CHK_5', setNum: 5, letter: 'X', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: ['FA_X_1', 'FA_J_1', 'FA_R_1'], repertoireType: 'PHONEMIC', isCheckpoint: true, title: '★ Avaliar Conjunto 5', desc: 'Sondagem mista de contínuas palatais e vibrantes.' },

    { id: 'FA_P_1', setNum: 6, letter: 'P', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: ['FA_CHK_3'], repertoireType: 'PHONEMIC', title: 'P • /p/', desc: 'Conjunto 6 • Oclusiva bilabial surda /p/.' },
    { id: 'FA_B_1', setNum: 6, letter: 'B', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: ['FA_P_1'], repertoireType: 'PHONEMIC', title: 'B • /b/', desc: 'Conjunto 6 • Oclusiva bilabial sonora /b/.' },
    { id: 'FA_T_1', setNum: 6, letter: 'T', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: ['FA_CHK_3'], repertoireType: 'PHONEMIC', title: 'T • /t/', desc: 'Conjunto 6 • Oclusiva dental surda /t/.' },
    { id: 'FA_D_1', setNum: 6, letter: 'D', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: ['FA_T_1'], repertoireType: 'PHONEMIC', title: 'D • /d/', desc: 'Conjunto 6 • Oclusiva dental sonora /d/.' },
    { id: 'FA_CHK_6', setNum: 6, letter: 'P', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: ['FA_P_1', 'FA_B_1', 'FA_T_1', 'FA_D_1'], repertoireType: 'PHONEMIC', isCheckpoint: true, title: '★ Avaliar Conjunto 6', desc: 'Sondagem mista de oclusivas bilabiais e dentais.' },

    { id: 'FA_K_1', setNum: 7, letter: 'K', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: ['FA_CHK_6'], repertoireType: 'PHONEMIC', title: 'K • /k/', desc: 'Conjunto 7 • Oclusiva velar surda /k/.' },
    { id: 'FA_C_1', setNum: 7, letter: 'C', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: ['FA_CHK_6'], repertoireType: 'PHONEMIC', title: 'C • Forte', desc: 'Conjunto 7 • Oclusiva velar surda /k/ antes de A, O, U.' },
    { id: 'FA_C_2', setNum: 7, letter: 'C', varIdx: '2', axis: 'EIXO_FONEMAS', prereqs: ['FA_C_1'], repertoireType: 'PHONEMIC', title: 'C • Brando', desc: 'Conjunto 7 • Fricativa surda /s/ antes de E, I.' },
    { id: 'FA_G_1', setNum: 7, letter: 'G', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: ['FA_C_1'], repertoireType: 'PHONEMIC', title: 'G • Forte', desc: 'Conjunto 7 • Oclusiva velar sonora /g/ antes de A, O, U.' },
    { id: 'FA_G_2', setNum: 7, letter: 'G', varIdx: '2', axis: 'EIXO_FONEMAS', prereqs: ['FA_G_1'], repertoireType: 'PHONEMIC', title: 'G • Brando', desc: 'Conjunto 7 • Fricativa sonora /ʒ/ antes de E, I.' },
    { id: 'FA_Q_1', setNum: 7, letter: 'Q', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: ['FA_C_1'], repertoireType: 'PHONEMIC', title: 'Q • /k/', desc: 'Conjunto 7 • Oclusiva velar /k/ em QU.' },
    { id: 'FA_W_1', setNum: 7, letter: 'W', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: ['FA_CHK_6'], repertoireType: 'PHONEMIC', title: 'W • /w/', desc: 'Conjunto 7 • Aproximante labiovelar /w/.' },
    { id: 'FA_CHK_7', setNum: 7, letter: 'C', varIdx: '1', axis: 'EIXO_FONEMAS', prereqs: ['FA_C_1', 'FA_G_1', 'FA_Q_1'], repertoireType: 'PHONEMIC', isCheckpoint: true, title: '★ Avaliar Conjunto 7', desc: 'Sondagem final de todos os 7 Conjuntos Fonêmicos.' }
];

/* ============================================================================
   6.1 BANCOS DAS 5 MECÂNICAS FONÊMICAS (PACOTE 4 — v3.6.0)
   ============================================================================ */
const PHONEME_OMISSION_BANK = [
    { baseWord: 'PATO',  removePhoneme: 'p', removeGrapheme: 'P', position: 'INITIAL', result: 'ATO',  distractors: ['PATO', 'TATO', 'MATO'], var: 1 },
    { baseWord: 'BOLA',  removePhoneme: 'b', removeGrapheme: 'B', position: 'INITIAL', result: 'OLA',  distractors: ['BOLA', 'MOLA', 'COLA'], var: 1 },
    { baseWord: 'FACA',  removePhoneme: 'f', removeGrapheme: 'F', position: 'INITIAL', result: 'ACA',  distractors: ['FACA', 'VACA', 'MACA'], var: 1 },
    { baseWord: 'MAR',   removePhoneme: 'ɾ', removeGrapheme: 'R', position: 'FINAL',   result: 'MA',   distractors: ['MAR', 'PAR', 'LAR'],    var: 1 },
    { baseWord: 'SOL',   removePhoneme: 'w', removeGrapheme: 'L', position: 'FINAL',   result: 'SO',   distractors: ['SOL', 'SAL', 'SUL'],    var: 1 },
    { baseWord: 'LUA',   removePhoneme: 'l', removeGrapheme: 'L', position: 'INITIAL', result: 'UA',   distractors: ['LUA', 'RUA', 'SUA'],    var: 1 },
    { baseWord: 'PORTA', removePhoneme: 'p', removeGrapheme: 'P', position: 'INITIAL', result: 'ORTA', distractors: ['PORTA', 'TORTA', 'CORTA'], var: 2 },
    { baseWord: 'FLOR',  removePhoneme: 'f', removeGrapheme: 'F', position: 'INITIAL', result: 'LOR',  distractors: ['FLOR', 'DOR', 'COR'],   var: 2 },
    { baseWord: 'MEL',   removePhoneme: 'w', removeGrapheme: 'L', position: 'FINAL',   result: 'ME',   distractors: ['MEL', 'MAL', 'MIL'],    var: 2 },
    { baseWord: 'PAZ',   removePhoneme: 's', removeGrapheme: 'Z', position: 'FINAL',   result: 'PA',   distractors: ['PAZ', 'FAZ', 'GAZ'],    var: 2 },
    { baseWord: 'CAMA',  removePhoneme: 'k', removeGrapheme: 'C', position: 'INITIAL', result: 'AMA',  distractors: ['CAMA', 'LAMA', 'FAMA'], var: 2 },
    { baseWord: 'VELA',  removePhoneme: 'v', removeGrapheme: 'V', position: 'INITIAL', result: 'ELA',  distractors: ['VELA', 'TELA', 'MELA'], var: 2 }
];

const WORD_FORMER_CHAINS = [
    { var: 1, base: 'PATO', target: 'MATO', slotIdx: 0, targetLetter: 'M', distractors: ['B', 'L', 'S'] },
    { var: 1, base: 'MATO', target: 'GATO', slotIdx: 0, targetLetter: 'G', distractors: ['F', 'V', 'N'] },
    { var: 1, base: 'GATO', target: 'RATO', slotIdx: 0, targetLetter: 'R', distractors: ['D', 'P', 'L'] },
    { var: 1, base: 'BOLA', target: 'BOLO', slotIdx: 3, targetLetter: 'O', distractors: ['E', 'I', 'U'] },
    { var: 1, base: 'BOLA', target: 'MOLA', slotIdx: 0, targetLetter: 'M', distractors: ['T', 'P', 'V'] },
    { var: 1, base: 'MALA', target: 'FALA', slotIdx: 0, targetLetter: 'F', distractors: ['D', 'P', 'R'] },
    { var: 2, base: 'FACA', target: 'VACA', slotIdx: 0, targetLetter: 'V', distractors: ['P', 'L', 'T'] },
    { var: 2, base: 'LATA', target: 'PATA', slotIdx: 0, targetLetter: 'P', distractors: ['B', 'V', 'S'] },
    { var: 2, base: 'PATO', target: 'POTE', slotIdx: 1, targetLetter: 'O', distractors: ['E', 'I', 'U'], fullReplace: false, overrideTarget: 'POTO' },
    { var: 2, base: 'DADO', target: 'DEDO', slotIdx: 1, targetLetter: 'E', distractors: ['I', 'O', 'U'] },
    { var: 2, base: 'BOTA', target: 'BOTE', slotIdx: 3, targetLetter: 'E', distractors: ['I', 'O', 'U'] },
    { var: 2, base: 'VELA', target: 'TELA', slotIdx: 0, targetLetter: 'T', distractors: ['F', 'B', 'G'] }
];

// Garante coerência 1-grafema em todos os itens de WORD_FORMER_CHAINS
WORD_FORMER_CHAINS.forEach(item => {
    if (item.overrideTarget) {
        item.target = item.overrideTarget;
        delete item.overrideTarget;
    }
});

const PHONEMIC_MANIPULATION_MODULES = ['E2_PHON_ID', 'E2_PHON_SYNTH', 'E2_ELKONIN', 'E2_PHON_OMIT', 'E2_WORD_FORMER'];

/* ============================================================================
   7. SILABÁRIO CUMULATIVO — 4 GEARS COM BLOCOS E PIVÔS DE REVISÃO (EIXO 3)
   ============================================================================ */
const SYLLABARY_CUMULATIVE_WORDS = {
    'T': ['TATU', 'TETO', 'TIA', 'TIO', 'TEIA', 'TUDO'],
    'L': ['LATA', 'LUTA', 'TELA', 'LUA', 'LEITE', 'LOTE'],
    'M': ['MALA', 'MATO', 'MOLA', 'TOMATE', 'MULETA', 'LAMA'],
    'F': ['FACA', 'FITA', 'FOGO', 'FAMÍLIA', 'FALA', 'FOFO'],
    'B': ['BOLA', 'BOLO', 'BOTA', 'BULE', 'LOBO', 'BEBÊ'],
    'R': ['RATO', 'RODA', 'REDE', 'RUA', 'REI', 'ROUPA'],
    'P': ['PATO', 'PIPA', 'PANELA', 'PETECA', 'POTE', 'PÉ'],
    'N': ['NAVIO', 'BONECA', 'CANECA', 'MENINO', 'MENINA', 'NAVE'],
    'V': ['VACA', 'VELA', 'LUVA', 'VIOLÃO', 'OVO', 'AVIÃO'],
    'S': ['SAPO', 'SUCO', 'SOFÁ', 'SALADA', 'SAPATO', 'SINO'],
    'D': ['DADO', 'DEDO', 'DOMINÓ', 'CABIDE', 'DOCE', 'DIA'],
    'J': ['JACARÉ', 'JANELA', 'TIJOLO', 'CAJU', 'JOGO', 'JIBOIA'],
    'X': ['LIXO', 'XÍCARA', 'XALE', 'ABACAXI', 'CAIXA', 'PEIXE'],
    'Z': ['ZERO', 'BUZINA', 'AZEITE', 'ZUNIDO', 'VILA', 'VASO'],
    'C': ['CASA', 'CAMA', 'COPO', 'CAVALO', 'MACACO', 'TUCANO'],
    'G': ['GATO', 'GALO', 'FOGO', 'GOTA', 'LAGO', 'FIGO'],
    'Q': ['QUEIJO', 'QUIABO', 'AQUÁRIO', 'LEQUE', 'CAQUI', 'PARQUE']
};

const SYLLABARY_PIVOTS = {
    'SIL_G1_P1': { id: 'SIL_G1_P1', gear: 'GEAR_1', title: 'Pivô 1 • Bloco 1A', desc: 'Revisão cumulativa das famílias T, L, M, F, B e R.', members: ['T', 'L', 'M', 'F', 'B', 'R'], axis: 'EIXO_SILABAS', prereqs: ['T', 'L', 'M', 'F', 'B', 'R'], repertoireType: 'RECOMBINATIVE' },
    'SIL_G1_P2': { id: 'SIL_G1_P2', gear: 'GEAR_1', title: 'Pivô 2 • Bloco 1B', desc: 'Revisão cumulativa das famílias P, N, V, S, D e J.', members: ['P', 'N', 'V', 'S', 'D', 'J'], axis: 'EIXO_SILABAS', prereqs: ['P', 'N', 'V', 'S', 'D', 'J'], repertoireType: 'RECOMBINATIVE' },
    'SIL_G1_PF': { id: 'SIL_G1_PF', gear: 'GEAR_1', title: 'Pivô Final CV', desc: 'Revisão geral de todas as famílias CV da Gear 1.', members: ['T', 'L', 'M', 'F', 'B', 'R', 'P', 'N', 'V', 'S', 'D', 'J', 'X', 'Z', 'C', 'G', 'Q'], axis: 'EIXO_SILABAS', prereqs: ['SIL_G1_P1', 'SIL_G1_P2'], repertoireType: 'RECOMBINATIVE' },
    'SIL_G2_PF': { id: 'SIL_G2_PF', gear: 'GEAR_2', title: 'Pivô Final Gear 2', desc: 'Revisão cumulativa de palavras CVC travadas em R e L.', members: ['T', 'M', 'B', 'P', 'R', 'F', 'C', 'G', 'D', 'S', 'J', 'L'], axis: 'EIXO_SILABAS', prereqs: ['R', 'L'], repertoireType: 'RECOMBINATIVE' },
    'SIL_G3_PF': { id: 'SIL_G3_PF', gear: 'GEAR_3', title: 'Pivô Final Gear 3', desc: 'Revisão cumulativa de palavras CVC travadas em M, N e S.', members: ['T', 'B', 'P', 'M', 'L', 'F', 'D', 'N', 'C', 'G', 'V', 'R', 'J', 'S'], axis: 'EIXO_SILABAS', prereqs: ['M', 'N', 'S'], repertoireType: 'RECOMBINATIVE' },
    'SIL_G4_PF': { id: 'SIL_G4_PF', gear: 'GEAR_4', title: 'Pivô Final Gear 4', desc: 'Revisão cumulativa de grupos consonantais CCV/CCVC com R e L.', members: ['T', 'P', 'B', 'R', 'F', 'C', 'G', 'D', 'V', 'L'], axis: 'EIXO_SILABAS', prereqs: ['R', 'L'], repertoireType: 'RECOMBINATIVE' }
};

const SYLLABARY_GEARS = {
    GEAR_1: {
        id: 'GEAR_1',
        shortLabel: 'Gear 1',
        shortTag: 'CV • CVV',
        title: 'Gear 1 — Sílabas CV Canônicas',
        desc: 'Bloco 1A → Pivô 1 → Bloco 1B → Pivô 2 → Bloco 1C → Pivô Final CV.',
        order: ['VOGAIS', 'ENCONTROS', 'T', 'L', 'M', 'F', 'B', 'R', 'SIL_G1_P1', 'P', 'N', 'V', 'S', 'D', 'J', 'SIL_G1_P2', 'X', 'Z', 'C', 'G', 'Q', 'SIL_G1_PF'],
        pivots: ['SIL_G1_P1', 'SIL_G1_P2', 'SIL_G1_PF'],
        initialUnlocked: ['VOGAIS', 'ENCONTROS', 'T'],
        words: null
    },
    GEAR_2: {
        id: 'GEAR_2',
        shortLabel: 'Gear 2',
        shortTag: 'CVC • R / L',
        title: 'Gear 2 — Coda Líquida R e L',
        desc: 'Sílabas e vocábulos CVC travadas em R e L + Pivô Gear 2.',
        order: ['T', 'M', 'B', 'P', 'R', 'F', 'C', 'G', 'D', 'S', 'J', 'L', 'SIL_G2_PF'],
        pivots: ['R', 'L', 'SIL_G2_PF'],
        initialUnlocked: ['T'],
        words: {
            'T': { 1: ['TARTARUGA', 'TORTA', 'TORNEIRA', 'TARDE'], 2: ['TALCO', 'TURBINA', 'TALHER', 'TORPEDO'] },
            'M': { 1: ['MARTELO', 'MARCADOR', 'MAR', 'MEL'], 2: ['MORCEGO', 'MURALHA', 'MOLDURA', 'MERGULHO'] },
            'B': { 1: ['BARCO', 'BALDE', 'BOLSA', 'BORBOLETA'], 2: ['BALCÃO', 'BARBA', 'BERÇO', 'BULBO', 'BORDADO'] },
            'P': { 1: ['PORTA', 'POLVO', 'PARDAL', 'PERNA'], 2: ['PORCO', 'PALCO', 'PARQUE', 'PORTO', 'PULGA'] },
            'R': { 1: ['BARCO', 'PORTA', 'MARTELO', 'URSO', 'ÁRVORE'], 2: ['GARFO', 'CARTA', 'CORVO', 'FORMIGA', 'TARTARUGA'] },
            'F': { 1: ['FORMIGA', 'FAROL', 'FILME', 'FURACÃO'], 2: ['FALCÃO', 'FORNO', 'FOLGA', 'FURGÃO'] },
            'C': { 1: ['CARTA', 'CARNE', 'CORVO', 'COLHER', 'CELULAR'], 2: ['CORDA', 'CALÇA', 'CARACOL', 'COBERTOR', 'CARTEIRA'] },
            'G': { 1: ['GARFO', 'GOLFINHO', 'GALPÃO', 'GARGALO'], 2: ['GUARDA', 'GORRO', 'GARRAFA', 'GIRASSOL'] },
            'D': { 1: ['DARDO', 'DEDAL', 'DORMIR', 'DORSO'], 2: ['DARDO', 'DEDAL', 'DORMIR', 'DORSO'] },
            'S': { 1: ['SORVETE', 'SARDINHA', 'SERRA', 'SOL'], 2: ['SERROTE', 'SOLDADO', 'SELVA', 'SALMÃO'] },
            'J': { 1: ['JORNAL', 'JARRA', 'JARDINEIRO', 'JOGADOR'], 2: ['JORNADA', 'JORNAL', 'JARRA', 'JOGADOR'] },
            'L': { 1: ['SOL', 'ALFACE', 'GOLFINHO', 'POLVO', 'BALDE'], 2: ['PARDAL', 'CELULAR', 'CARACOL', 'FAROL', 'SAL'] }
        }
    },
    GEAR_3: {
        id: 'GEAR_3',
        shortLabel: 'Gear 3',
        shortTag: 'CVC • M/N / S',
        title: 'Gear 3 — Coda Nasal e Sibilante',
        desc: 'Sílabas e vocábulos CVC travadas em M, N e S + Pivô Gear 3.',
        order: ['T', 'B', 'P', 'M', 'L', 'F', 'D', 'N', 'C', 'G', 'V', 'R', 'J', 'S', 'SIL_G3_PF'],
        pivots: ['M', 'N', 'S', 'SIL_G3_PF'],
        initialUnlocked: ['T'],
        words: {
            'T': { 1: ['TAMBOR', 'TÊNIS', 'TINTA', 'TAMPA'], 2: ['TESTA', 'TOMBO', 'TANQUE', 'TOSSE'] },
            'B': { 1: ['BANCO', 'BOMBA', 'BISCOITO', 'BAMBU'], 2: ['BÚSSOLA', 'BONDE', 'BENGALA', 'BANDO'] },
            'P': { 1: ['PASTA', 'PENTE', 'PONTE', 'POMBO', 'PÁSSARO'], 2: ['PINGUIM', 'PISCINA', 'PINTO', 'PUDIM', 'PANTERA'] },
            'M': { 1: ['MANGA', 'MUNDO', 'MANTEIGA', 'MONTE'], 2: ['MORANGO', 'MENSAGEM', 'MANTA', 'MANGUEIRA'] },
            'L': { 1: ['LÁPIS', 'LENTILHA', 'LANCHE', 'LESMA'], 2: ['LANTERNA', 'LENÇO', 'LENTE', 'LISTA'] },
            'F': { 1: ['FANTASMA', 'FESTA', 'FUSCA', 'FÓSFORO'], 2: ['FONTE', 'FUNGOS', 'FENDA', 'FAZENDA'] },
            'D': { 1: ['DENTE', 'DISCO', 'DANÇA', 'DENTISTA'], 2: ['DUENDE', 'DESFILE', 'DENGUE', 'DESERTO'] },
            'N': { 1: ['NUVEM', 'DENTE', 'PONTE', 'ELEFANTE', 'PINGUIM'], 2: ['CINTO', 'PENTE', 'POMBO', 'TAMBOR', 'ESPONJA'] },
            'C': { 1: ['CINTO', 'CINCO', 'CUSCUZ', 'CAMPO', 'CESTO'], 2: ['CASTELO', 'CONCHA', 'CANGURU', 'COSTELA', 'CIMENTO'] },
            'G': { 1: ['GANSO', 'GOSMA', 'GAMBÁ', 'GARAGEM'], 2: ['GENTE', 'GIGANTE', 'GENGIVA', 'GÔNDOLA'] },
            'V': { 1: ['VASSOURA', 'VENTO', 'VESTIDO', 'VAMPIRO'], 2: ['VENTOSA', 'VAGEM', 'VESPA', 'VISTA'] },
            'R': { 1: ['RAMPA', 'ROSTO', 'ROSCA', 'RASTELO'], 2: ['RONCO', 'RENDA', 'RISCO', 'ROMBO'] },
            'J': { 1: ['JANTAR', 'JANGADA', 'JUMENTO', 'JASMIM'], 2: ['JANTAR', 'JANGADA', 'JUMENTO', 'JASMIM'] },
            'S': { 1: ['PASTA', 'ESCOVA', 'ESCADA', 'OSSO', 'LÁPIS'], 2: ['VASSOURA', 'ESPONJA', 'ESQUILO', 'ESTOJO', 'TÊNIS'] }
        }
    },
    GEAR_4: {
        id: 'GEAR_4',
        shortLabel: 'Gear 4',
        shortTag: 'CCV • CCVC',
        title: 'Gear 4 — Encontros Consonantais',
        desc: 'Grupos consonantais com R e L + Pivô Gear 4.',
        order: ['T', 'P', 'B', 'R', 'F', 'C', 'G', 'D', 'V', 'L', 'SIL_G4_PF'],
        pivots: ['R', 'L', 'SIL_G4_PF'],
        initialUnlocked: ['T'],
        words: {
            'T': { 1: ['TREM', 'TRATOR', 'TRIÂNGULO', 'TRILHO', 'TRUTA', 'TRABALHAR'], 2: ['TROFÉU', 'TRAVESSEIRO', 'TRINCA', 'TRONCO', 'TRICICLO', 'TRUQUE'] },
            'P': { 1: ['PRATO', 'PLANTA', 'PLACA', 'PRESENTE', 'PREGO', 'PLANETA'], 2: ['PRINCESA', 'PRATELEIRA', 'PROVA', 'PLÁSTICO', 'PLANTAR', 'PRÁTICA'] },
            'B': { 1: ['BRUXA', 'BLUSA', 'BRÓCOLIS', 'BRINQUEDO', 'BRINCO', 'BLOCO'], 2: ['BRANCO', 'BRIGADEIRO', 'BRONZE', 'BRINCAR', 'BLINDADO', 'BRILHO'] },
            'R': { 1: ['TREM', 'PRATO', 'BRUXA', 'FRUTA', 'CROCODILO', 'GRAVATA'], 2: ['TRATOR', 'PRESENTE', 'BRINQUEDO', 'FRANGO', 'DRAGÃO', 'GRILO'] },
            'F': { 1: ['FLOR', 'FLAUTA', 'FLAMINGO', 'FRUTA', 'FRANGO', 'FRIGIDEIRA'], 2: ['FLECHA', 'FLORESCER', 'FRESCA', 'FRITAR', 'FRONTAL', 'FLUTUAR'] },
            'C': { 1: ['COBRA', 'CROCODILO', 'CLAVÍCULA', 'CRIANÇA', 'CRUZ', 'CLIMA'], 2: ['CRISTAL', 'CREME', 'CLUBE', 'CLASSE', 'CRIAR', 'CROSTA'] },
            'G': { 1: ['GRAVATA', 'GLOBO', 'GRILO', 'GRANDE', 'GRADE', 'GLADIADOR'], 2: ['GROSSO', 'GRAVAR', 'GRUPO', 'GLICINA', 'GRAU', 'GRUTA'] },
            'D': { 1: ['DRAGÃO', 'DROGARIA', 'DRENAGEM'], 2: ['DRAGÃO', 'DROGARIA', 'DRENAGEM'] },
            'V': { 1: ['LIVRO', 'VIDRO'], 2: ['LIVRO', 'VIDRO'] },
            'L': { 1: ['PLANTA', 'BLUSA', 'FLOR', 'FLAUTA', 'GLOBO', 'CLUBE'], 2: ['PLACA', 'BLOCO', 'FLAMINGO', 'FLECHA', 'CRISTAL'] }
        }
    }
};

/* ============================================================================
   8. PALAVRÁRIO (8 GAVETAS LEXICAIS — EIXO 4: PALAVRAS & EQUIVALÊNCIA)
   ============================================================================ */
const PALAVRARIO_DRAWERS = [
    { id: 'PAL_1', code: 'GAVETA 1', axis: 'EIXO_PALAVRAS', prereqs: ['E1_6'], repertoireType: 'COMPREHENSION', title: 'Dissílabas CV • Bloco 1A', desc: 'Palavras dissílabas regulares formadas por T, L, M, F, B, R.', variations: { 1: ['TATU', 'LATA', 'MALA', 'FACA', 'BOLA', 'RATO'], 2: ['TELA', 'MOLA', 'FOCA', 'BOLO', 'BOTA', 'RODA'] } },
    { id: 'PAL_2', code: 'GAVETA 2', axis: 'EIXO_PALAVRAS', prereqs: ['PAL_1'], repertoireType: 'COMPREHENSION', title: 'Dissílabas CV • Blocos 1B/1C', desc: 'Palavras dissílabas regulares com P, N, V, S, D, J, C, G.', variations: { 1: ['PATO', 'VACA', 'SAPO', 'DADO', 'CAMA', 'GATO'], 2: ['PIPA', 'LUVA', 'SUCO', 'DEDO', 'COPO', 'GALO'] } },
    { id: 'PAL_3', code: 'GAVETA 3', axis: 'EIXO_PALAVRAS', prereqs: ['PAL_2'], repertoireType: 'COMPREHENSION', title: 'Trissílabas Simples', desc: 'Palavras de 3 sílabas abertas controladas por extensão.', variations: { 1: ['TOMATE', 'PANELA', 'CAVALO', 'MACACO', 'SAPATO', 'BONECA'], 2: ['JANELA', 'TAPETE', 'BATATA', 'SALADA', 'CANECA', 'TUCANO'] } },
    { id: 'PAL_4', code: 'GAVETA 4', axis: 'EIXO_PALAVRAS', prereqs: ['PAL_3'], repertoireType: 'COMPREHENSION', title: 'Encontros Vocálicos e Nasais', desc: 'Vocábulos com ditongos orais e vogais ou ditongos nasais.', variations: { 1: ['MÃO', 'PÃO', 'LEÃO', 'AVIÃO', 'VIOLÃO', 'LIMÃO'], 2: ['MEIA', 'TEIA', 'LEITE', 'CAIXA', 'PEIXE', 'MELÃO'] } },
    { id: 'PAL_5', code: 'GAVETA 5', axis: 'EIXO_PALAVRAS', prereqs: ['PAL_3'], repertoireType: 'COMPREHENSION', title: 'Sílabas Travadas CVC', desc: 'Palavras com coda silábica em R, S, L, M, N.', variations: { 1: ['PORTA', 'BARCO', 'GARFO', 'URSO', 'SOL', 'PASTA'], 2: ['ESCOVA', 'FORMIGA', 'TAMBOR', 'PENTE', 'PONTE', 'NUVEM'] } },
    { id: 'PAL_6', code: 'GAVETA 6', axis: 'EIXO_PALAVRAS', prereqs: ['PAL_5'], repertoireType: 'COMPREHENSION', title: 'Encontros Consonantais CCV', desc: 'Sílabas complexas com grupos consonantais em R e L.', variations: { 1: ['PRATO', 'BRUXA', 'LIVRO', 'PLANTA', 'BLUSA', 'ZEBRA'], 2: ['TREM', 'TRATOR', 'TIGRE', 'COBRA', 'FLOR', 'FLAUTA'] } },
    { id: 'PAL_7', code: 'GAVETA 7', axis: 'EIXO_PALAVRAS', prereqs: ['PAL_4'], repertoireType: 'COMPREHENSION', title: 'Dígrafos', desc: 'Palavras com CH, LH, NH, RR, SS, QU e GU.', variations: { 1: ['CHAVE', 'ABELHA', 'NINHO', 'CARRO', 'OSSO', 'QUEIJO'], 2: ['CHUVA', 'MILHO', 'GALINHA', 'VASSOURA', 'PÁSSARO', 'FOGUETE'] } },
    { id: 'PAL_8', code: 'GAVETA 8', axis: 'EIXO_PALAVRAS', prereqs: ['PAL_7'], repertoireType: 'COMPREHENSION', title: 'Irregulares e Contextuais', desc: 'Casos de CE/CI, GE/GI, Ç, S com som de Z e valores do X.', variations: { 1: ['MAÇÃ', 'LAÇO', 'GELO', 'GIRAFA', 'XÍCARA', 'CASA'], 2: ['DOCE', 'CEBOLA', 'RELÓGIO', 'PEIXE', 'TÁXI', 'ROSA'] } }
];

/* ============================================================================
   9. MATRIZ COMPLETA DE MÓDULOS POR EIXO FUNCIONAL (COM 5 NOVAS FONÊMICAS)
   ============================================================================ */
const EIDOS_MODULES = [
    // EIXO 1 — BASE & REQUISITOS
    { id: 'E1_1', code: '1.1', axis: 'EIXO_BASE', sectionGroup: 'Requisitos Visuais e Espaciais', prereqs: [], repertoireType: 'VISUAL_REC', title: 'Rastreio Visual', desc: 'Leitura direcional da esquerda para a direita com ponto verde inicial e quadrado vermelho final.', engine: 'DTT', subType: 'TRACKING' },
    { id: 'E1_2', code: '1.2', axis: 'EIXO_BASE', sectionGroup: 'Requisitos Visuais e Espaciais', prereqs: [], repertoireType: 'VISUAL_REC', title: 'Discriminação de Símbolos', desc: 'Diferenciar letras de números e símbolos gráficos.', engine: 'MTS', subType: 'SYM_DISC' },
    { id: 'E1_3', code: '1.3', axis: 'EIXO_BASE', sectionGroup: 'Requisitos Visuais e Espaciais', prereqs: ['E1_2'], repertoireType: 'VISUAL_REC', title: 'Orientação Espacial', desc: 'Discriminação fina de grafemas espelhados preservando caixa exata.', engine: 'MTS', subType: 'MIRROR_GRAPH' },
    { id: 'E1_4', code: '1.4', axis: 'EIXO_BASE', sectionGroup: 'Requisitos Visuais e Espaciais', prereqs: ['E1_2'], repertoireType: 'VISUAL_REC', title: 'Vogais Puras', desc: 'Identidade visual, discriminação auditiva e leitura de A, E, I, O, U.', engine: 'MTS', subType: 'VOWELS_PURE' },
    { id: 'E1_5', code: '1.5', axis: 'EIXO_BASE', sectionGroup: 'Discriminação e Categorias Estruturais', prereqs: ['E1_1'], repertoireType: 'VISUAL_REC', title: 'Identidade de Palavras', desc: 'Pareamento visual simples e multimodelo de dissílabas e trissílabas.', engine: 'MULTIMTS', subType: 'WORD_IDENT_MM' },
    { id: 'EX_VC', code: '1.6', axis: 'EIXO_BASE', sectionGroup: 'Discriminação e Categorias Estruturais', prereqs: ['E1_4'], repertoireType: 'VISUAL_REC', title: 'Vogal vs. Consoante', desc: 'Classificação visual e auditiva entre vogais e consoantes.', engine: 'MTS', subType: 'CLASS_VC' },
    { id: 'EX_CLASS_SP', code: '1.7', axis: 'EIXO_BASE', sectionGroup: 'Discriminação e Categorias Estruturais', prereqs: ['E1_5'], repertoireType: 'VISUAL_REC', title: 'Sílaba vs. Palavra', desc: 'Classificação estrutural entre sílabas isoladas e palavras inteiras.', engine: 'MTS', subType: 'CLASS_SP' },
    { id: 'EX_TOTAL_MM', code: '1.8', axis: 'EIXO_BASE', sectionGroup: 'Discriminação e Categorias Estruturais', prereqs: ['EX_VC', 'EX_CLASS_SP'], repertoireType: 'VISUAL_REC', title: 'Estrutura Total 4×4', desc: 'Classificação simultânea de Vogal, Consoante, Sílaba e Palavra.', engine: 'MULTIMTS', subType: 'CLASS_TOTAL_MM' },

    // EIXO 2 — SONS & FONEMAS (Consciência Fonológica + 5 Mecânicas Fonêmicas do Pacote 4)
    { id: 'EX_SYL_COUNT', code: '2.1', axis: 'EIXO_FONEMAS', sectionGroup: 'Consciência Fonológica', prereqs: [], repertoireType: 'PHONEMIC', title: 'Segmentação Silábica', desc: 'Contagem rítmica do número de sílabas em palavras ditadas.', engine: 'DTT', subType: 'SYL_COUNT' },
    { id: 'EX_RHYME', code: '2.2', axis: 'EIXO_FONEMAS', sectionGroup: 'Consciência Fonológica', prereqs: [], repertoireType: 'PHONEMIC', title: 'Rimas', desc: 'Identificar figuras cujos nomes terminam com o mesmo som.', engine: 'MTS', subType: 'RHYME' },
    { id: 'EX_ALLIT', code: '2.3', axis: 'EIXO_FONEMAS', sectionGroup: 'Consciência Fonológica', prereqs: ['EX_RHYME'], repertoireType: 'PHONEMIC', title: 'Aliteração', desc: 'Identificar figuras cujos nomes começam com a mesma sílaba.', engine: 'MTS', subType: 'ALLITERATION' },
    { id: 'EX_MIN_PAIRS', code: '2.4', axis: 'EIXO_FONEMAS', sectionGroup: 'Consciência Fonológica', prereqs: ['FA_CHK_3'], repertoireType: 'PHONEMIC', title: 'Pares Mínimos', desc: 'Discriminação auditiva fina entre F/V, P/B, T/D e C/G.', engine: 'MTS', subType: 'MIN_PAIRS' },
    { id: 'E2_PHON_ID', code: '2.5', axis: 'EIXO_FONEMAS', sectionGroup: 'Consciência Fonêmica', prereqs: ['FA_CHK_1'], repertoireType: 'PHONEMIC', title: 'Fonema Inicial e Final', desc: 'Ouvir o fonema isolado e selecionar a figura que começa ou termina com esse som.', engine: 'MTS', subType: 'PHON_ID' },
    { id: 'E2_PHON_SYNTH', code: '2.6', axis: 'EIXO_FONEMAS', sectionGroup: 'Consciência Fonêmica', prereqs: ['E2_PHON_ID'], repertoireType: 'PHONEMIC', title: 'Síntese Fonêmica', desc: 'Ouvir os fonemas pausadamente e selecionar a figura ou palavra resultante.', engine: 'MTS', subType: 'PHON_SYNTH' },
    { id: 'E2_ELKONIN', code: '2.7', axis: 'EIXO_FONEMAS', sectionGroup: 'Consciência Fonêmica', prereqs: ['E2_PHON_SYNTH'], repertoireType: 'PHONEMIC', title: 'Caixas de Elkonin', desc: 'Contagem de fonemas com fichas coloridas seguida de encaixe dos grafemas.', engine: 'CRMTS', subType: 'ELKONIN_BOXES' },
    { id: 'E2_PHON_OMIT', code: '2.8', axis: 'EIXO_FONEMAS', sectionGroup: 'Consciência Fonêmica', prereqs: ['E2_ELKONIN'], repertoireType: 'PHONEMIC', title: 'Omissão Fonêmica', desc: 'Excluir o fonema inicial ou final indicado e identificar a nova palavra.', engine: 'MTS', subType: 'PHON_OMISSION' },
    { id: 'E2_WORD_FORMER', code: '2.9', axis: 'EIXO_FONEMAS', sectionGroup: 'Consciência Fonêmica', prereqs: ['E2_PHON_OMIT'], repertoireType: 'PHONEMIC', title: 'Formador de Palavras', desc: 'Trocar um único grafema de uma palavra-base para formar e ler novas palavras.', engine: 'CRMTS', subType: 'WORD_FORMER' },

    // EIXO 3 — SÍLABAS (4 GEARS)
    { id: 'E2_1', code: '3.1', axis: 'EIXO_SILABAS', sectionGroup: 'Base e Fusão Silábica', prereqs: ['E1_4'], repertoireType: 'DECODING', title: 'Encontros Vocálicos', desc: 'Fusão e leitura dos ditongos orais e nasais.', engine: 'MTS', subType: 'VOCAL_ENCOUNTERS' },
    { id: 'E2_2', code: '3.2', axis: 'EIXO_SILABAS', sectionGroup: 'Base e Fusão Silábica', prereqs: ['E1_4', 'FA_CHK_3'], repertoireType: 'DECODING', title: 'Fusão: Contínuas', desc: 'Slide silábico progressivo com consoantes contínuas e vogais.', engine: 'SYL_SLIDER', subType: 'SYL_BUILD_SLIDER' },
    { id: 'E2_3', code: '3.3', axis: 'EIXO_SILABAS', sectionGroup: 'Base e Fusão Silábica', prereqs: ['E2_2'], repertoireType: 'DECODING', title: 'Fusão: Oclusivas', desc: 'Slide silábico progressivo com consoantes oclusivas e vogais.', engine: 'SYL_SLIDER', subType: 'SYL_BUILD_SLIDER' },
    { id: 'E2_4', code: '3.4', axis: 'EIXO_SILABAS', sectionGroup: 'Base e Fusão Silábica', prereqs: ['E2_2'], repertoireType: 'DECODING', title: 'Reconhecimento CV', desc: 'Identificação visual, discriminação auditiva e leitura de sílabas simples CV.', engine: 'MTS', subType: 'SYL_RECOG_CV' },
    { id: 'E3_6', code: '3.5', axis: 'EIXO_SILABAS', sectionGroup: 'Generalização Recombinativa', prereqs: ['SIL_G1_P1'], repertoireType: 'RECOMBINATIVE', title: 'Leitura Recombinativa', desc: 'Leitura oral de palavras novas recombinadas a partir de sílabas consolidadas.', engine: 'DTT', subType: 'RECOMB_STT' },

    // EIXO 4 — PALAVRAS & EQUIVALÊNCIA
    { id: 'E1_6', code: '4.1', axis: 'EIXO_PALAVRAS', sectionGroup: 'Equivalência e Compreensão Inicial', prereqs: ['E1_5'], repertoireType: 'COMPREHENSION', title: 'Leitura Rudimentar', desc: 'Treino composto BC→C e sondagem condicional de equivalência em 4 passos.', engine: 'MULTIMTS', subType: 'EQUIV_4STEPS_MM' },
    { id: 'EX_FIG_WORD', code: '4.2', axis: 'EIXO_PALAVRAS', sectionGroup: 'Equivalência e Compreensão Inicial', prereqs: ['E1_6'], repertoireType: 'COMPREHENSION', title: 'Pareamento Figura-Palavra', desc: 'Pareamento horizontal entre figuras e palavras escritas.', engine: 'MULTIMTS', subType: 'FIG_WORD_MM' },
    { id: 'EX_SEM_CAT', code: '4.3', axis: 'EIXO_PALAVRAS', sectionGroup: 'Equivalência e Compreensão Inicial', prereqs: ['E1_6'], repertoireType: 'VOCAB_SEMANTIC', title: 'Categorização Semântica', desc: 'Agrupar palavras lidas conforme sua categoria semântica.', engine: 'MULTIMTS', subType: 'SEMANTIC_CAT_MM' },
    { id: 'E3_1', code: '4.4', axis: 'EIXO_PALAVRAS', sectionGroup: 'Construção, Desmame e Tipografia', prereqs: ['E2_4'], repertoireType: 'DECODING', title: 'Construção por Sílabas', desc: 'Escada CRMTS com construção, leitura limpa, palavra inédita e pseudopalavra.', engine: 'CRMTS', subType: 'SYL_WORD_BUILD' },
    { id: 'E3_2', code: '4.5', axis: 'EIXO_PALAVRAS', sectionGroup: 'Construção, Desmame e Tipografia', prereqs: ['E3_1'], repertoireType: 'DECODING', title: 'Desmame de Cor', desc: 'Transferência de controle da palavra colorida para texto preto puro.', engine: 'MULTIMTS', subType: 'FADEOUT_COLOR_MM' },
    { id: 'E3_3', code: '4.6', axis: 'EIXO_PALAVRAS', sectionGroup: 'Construção, Desmame e Tipografia', prereqs: ['E3_2'], repertoireType: 'VISUAL_REC', title: 'MAIÚSCULA ↔ minúscula', desc: 'Generalização de caixa tipográfica em pareamento horizontal.', engine: 'MULTIMTS', subType: 'CASE_GEN_MM' },
    { id: 'EX_TYPO_GEN', code: '4.7', axis: 'EIXO_PALAVRAS', sectionGroup: 'Construção, Desmame e Tipografia', prereqs: ['E3_3'], repertoireType: 'VISUAL_REC', title: 'Generalização Tipográfica', desc: 'Transferência entre Bastão Maiúscula, imprensa minúscula e Cursiva.', engine: 'MULTIMTS', subType: 'TYPO_GEN_MM' },
    { id: 'E3_4', code: '4.8', axis: 'EIXO_PALAVRAS', sectionGroup: 'Construção, Desmame e Tipografia', prereqs: ['E3_1'], repertoireType: 'DECODING', title: 'Transcrição e Cópia', desc: 'Construção letra a letra a partir do modelo visual impresso.', engine: 'CRMTS', subType: 'COPY_CRMTS' },
    { id: 'E3_5', code: '4.9', axis: 'EIXO_PALAVRAS', sectionGroup: 'Construção, Desmame e Tipografia', prereqs: ['E3_4'], repertoireType: 'DECODING', title: 'Escrita sob Ditado', desc: 'Construção letra a letra a partir do estímulo puramente auditivo.', engine: 'CRMTS', subType: 'DICT_CRMTS' },
    { id: 'E4_1', code: '4.10', axis: 'EIXO_PALAVRAS', sectionGroup: 'Dificuldades Ortográficas e Contextuais', prereqs: ['PAL_2'], repertoireType: 'DECODING', title: 'Regras de C e G', desc: 'Discriminação dos valores sonoros contextuais de C e G.', engine: 'MTS', subType: 'CG_ALL_SOUNDS', queryCriteria: { orthoFeatures: ['CONTEXTUAL_CG'] } },
    { id: 'E4_2', code: '4.11', axis: 'EIXO_PALAVRAS', sectionGroup: 'Dificuldades Ortográficas e Contextuais', prereqs: ['E4_1'], repertoireType: 'DECODING', title: 'Grupos QU e GU', desc: 'Leitura e discriminação dos dígrafos e encontros com QU e GU.', engine: 'MTS', subType: 'QU_GU_SOUNDS' },
    { id: 'E4_3', code: '4.12', axis: 'EIXO_PALAVRAS', sectionGroup: 'Dificuldades Ortográficas e Contextuais', prereqs: ['PAL_3'], repertoireType: 'DECODING', title: 'Dígrafos', desc: 'Domínio de CH, LH, NH, RR e SS em palavras concretas.', engine: 'MTS', subType: 'WORDS_EQ', filterStruct: 'DIGR', queryCriteria: { orthoFeatures: ['DIGRAFO_INSEP', 'DIGRAFO_SEP'], familiarityMax: 2 } },
    { id: 'E4_4', code: '4.13', axis: 'EIXO_PALAVRAS', sectionGroup: 'Dificuldades Ortográficas e Contextuais', prereqs: ['E4_1'], repertoireType: 'DECODING', title: 'Irregulares • Ç, S=Z, X', desc: 'Leitura e compreensão de palavras com Ç, S intervocálico e valores do X.', engine: 'MTS', subType: 'WORDS_EQ', filterStruct: 'IRREG', queryCriteria: { orthoFeatures: ['CEDILHA', 'CONTEXTUAL_X', 'S_SONORO'], familiarityMax: 2 } },
    { id: 'E4_5', code: '4.14', axis: 'EIXO_PALAVRAS', sectionGroup: 'Dificuldades Ortográficas e Contextuais', prereqs: ['PAL_5'], repertoireType: 'DECODING', title: 'Sílabas Travadas CVC', desc: 'Ciclos completos de leitura e equivalência em palavras com coda R, L, S, M/N.', engine: 'MTS', subType: 'WORDS_EQ', filterStruct: 'CVC', queryCriteria: { syllableStructure: ['CVC', 'CVVC'], familiarityMax: 2 } },
    { id: 'E4_6', code: '4.15', axis: 'EIXO_PALAVRAS', sectionGroup: 'Dificuldades Ortográficas e Contextuais', prereqs: ['PAL_6'], repertoireType: 'DECODING', title: 'Encontros Consonantais CCV', desc: 'Leitura e compreensão de palavras com grupos consonantais em R e L.', engine: 'MTS', subType: 'WORDS_EQ', filterStruct: 'CCV', queryCriteria: { syllableStructure: ['CCV', 'CCVC'], familiarityMax: 2 } },

    // EIXO 5 — FRASES, FLUÊNCIA & SENTIDO
    { id: 'E5_1', code: '5.1', axis: 'EIXO_FRASES', sectionGroup: 'Fluência e Prosódia', prereqs: ['E3_2'], repertoireType: 'FLUENCY', title: 'Fluência • < 3s', desc: 'Decodificação rápida sob controle de latência inferior a 3 segundos.', engine: 'FLUENCY', subType: 'SPRINT_3S' },
    { id: 'E5_2', code: '5.2', axis: 'EIXO_FRASES', sectionGroup: 'Sintaxe e Segmentação', prereqs: ['E3_4'], repertoireType: 'COMPREHENSION', title: 'Segmentação Lexical', desc: 'Ciclo 1 com apoio visual e Ciclo 2 em frase aglutinada sem dica.', engine: 'CRMTS', subType: 'WORD_SPACE' },
    { id: 'E5_3', code: '5.3', axis: 'EIXO_FRASES', sectionGroup: 'Fluência e Prosódia', prereqs: ['E5_1'], repertoireType: 'FLUENCY', title: 'Agrupamento Sintático', desc: 'Leitura prosódica de frases curtas com pausas naturais.', engine: 'DTT', subType: 'SYNTACTIC_GROUP' },
    { id: 'E5_4', code: '5.4', axis: 'EIXO_FRASES', sectionGroup: 'Sintaxe e Segmentação', prereqs: ['E5_2'], repertoireType: 'COMPREHENSION', title: 'Composição de Frases', desc: 'Montagem ordenada de frases ditadas com marcação de espaço.', engine: 'CRMTS', subType: 'SENTENCE_BUILD' },
    { id: 'E5_5', code: '5.5', axis: 'EIXO_FRASES', sectionGroup: 'Compreensão Leitora', prereqs: ['E5_3'], repertoireType: 'COMPREHENSION', title: 'Compreensão WH', desc: 'Responder Quem, O que fez, O quê e Onde em frases geradas dinamicamente.', engine: 'MTS', subType: 'SYNTACTIC_WH' },
    { id: 'E5_6', code: '5.6', axis: 'EIXO_FRASES', sectionGroup: 'Compreensão Leitora', prereqs: ['E5_5'], repertoireType: 'COMPREHENSION', title: 'Coerência e Narrativa', desc: 'Identificar palavra intrusa e ordenar sequência cronológica.', engine: 'CRMTS', subType: 'NARRATIVE_COHERENCE' }
];

/* ============================================================================
   10. GANCHO ESTRUTURAL PARA UNIDADES TEMÁTICAS (PACOTE 6)
   ============================================================================ */
const THEMATIC_UNITS = [];

/* ============================================================================
   11. VARIAÇÕES PADRÃO DOS MÓDULOS EDITÁVEIS (VAR 1 E VAR 2)
   ============================================================================ */
const DEFAULT_MODULE_VARIATIONS = {
    'E1_1': {
        editable: true, min: 3, max: 12,
        variations: {
            1: [
                'O SOL BRILHA NO CÉU AZUL',
                'O GATO DORME NO SOFÁ DA SALA',
                'A MENINA CHUTOU A BOLA VERMELHA',
                'O PATO NADA NA LAGOA CALMA',
                'JOÃO COMEU O BOLO DE CHOCOLATE'
            ],
            2: [
                'A VACA COME CAPIM NO CAMPO',
                'O MENINO ABRIU A PORTA DE MADEIRA',
                'O SAPO PULOU NA ÁGUA FRIA',
                'MARIA LEU UM LIVRO DE HISTÓRIA',
                'O CACHORRO CORREU PELO JARDIM'
            ]
        }
    },
    'E1_5': { editable: true, min: 3, max: 12, variations: { 1: ['BOLA', 'GATO', 'MALA', 'PATO', 'SAPO', 'FACA'], 2: ['SAPATO', 'CAVALO', 'PANELA', 'TOMATE', 'BONECA', 'JANELA'] } },
    'E1_6': { editable: true, min: 3, max: 12, variations: { 1: ['BOLA', 'GATO', 'PATO', 'SAPO', 'FACA', 'VACA'], 2: ['SAPATO', 'CAVALO', 'PANELA', 'TOMATE', 'BONECA', 'BATATA'] } },
    'E2_1': { editable: true, min: 3, max: 10, variations: { 1: ['AI', 'EI', 'OI', 'UI', 'AU'], 2: ['EU', 'OU', 'ÃO', 'AI', 'OI'] } },
    'E2_2': { editable: true, min: 3, max: 12, variations: { 1: ['FA', 'MA', 'LA', 'SA', 'VA', 'NA'], 2: ['FE', 'MO', 'LU', 'SI', 'VO', 'NE'] } },
    'E2_3': { editable: true, min: 3, max: 12, variations: { 1: ['PA', 'BA', 'TA', 'DA', 'CA', 'GA'], 2: ['PO', 'BU', 'TE', 'DI', 'CO', 'GU'] } },
    'E2_4': { editable: true, min: 3, max: 12, variations: { 1: ['BA', 'LA', 'MA', 'PA', 'SA', 'TA'], 2: ['BO', 'LE', 'MI', 'PO', 'SU', 'TU'] } },
    'E2_PHON_SYNTH': { editable: true, min: 3, max: 12, variations: { 1: ['BOLA', 'GATO', 'FACA', 'SAPO', 'MALA', 'PATO'], 2: ['VELA', 'DADO', 'RATO', 'VACA', 'BOLO', 'CAMA'] } },
    'E2_ELKONIN': { editable: true, min: 3, max: 12, variations: { 1: ['BOLA', 'GATO', 'SAPO', 'MALA', 'PATO', 'FACA'], 2: ['CHAVE', 'NINHO', 'CARRO', 'OSSO', 'MILHO', 'FOLHA'] } },
    'E3_1': { editable: true, min: 3, max: 12, variations: { 1: ['BO-LA', 'MA-LA', 'GA-TO', 'SA-PO', 'PA-TO', 'FA-CA'], 2: ['CA-MA', 'BO-LO', 'VE-LA', 'DA-DO', 'RA-TO', 'VA-CA'] } },
    'E3_2': { editable: true, min: 3, max: 12, variations: { 1: ['BO-LA', 'MA-LA', 'SA-PO', 'GA-TO', 'FA-CA', 'PA-TO'], 2: ['CA-MA', 'BO-LO', 'DA-DO', 'RA-TO', 'VE-LA', 'VA-CA'] } },
    'E3_3': { editable: true, min: 3, max: 12, variations: { 1: ['BOLA', 'GATO', 'SAPO', 'MALA', 'FACA', 'PATO'], 2: ['CAMA', 'BOLO', 'DADO', 'RATO', 'VELA', 'VACA'] } },
    'E3_4': { editable: true, min: 3, max: 12, variations: { 1: ['BOLA', 'GATO', 'MALA', 'PATO', 'SAPO'], 2: ['CAMA', 'BOLO', 'FACA', 'VACA', 'DADO'] } },
    'E3_5': { editable: true, min: 3, max: 12, variations: { 1: ['BOLA', 'MALA', 'SAPO', 'PATO', 'GATO'], 2: ['CAMA', 'DADO', 'FACA', 'BOLO', 'VELA'] } },
    'E3_6': { editable: true, min: 3, max: 12, variations: { 1: ['BOLO', 'LATA', 'MOLA', 'TELA', 'FITA', 'BULE'], 2: ['POTE', 'FALA', 'LOTE', 'MATO', 'BOTA', 'RODA'] } },
    'E4_1': { editable: true, min: 3, max: 12, variations: { 1: ['CAMA', 'CEBOLA', 'GATO', 'GELO', 'COPO', 'GIRAFA'], 2: ['CAVALO', 'DOCE', 'GALO', 'GEMA', 'BICO', 'RELÓGIO'] } },
    'E4_2': { editable: true, min: 3, max: 12, variations: { 1: ['QUEIJO', 'QUIABO', 'QUATRO', 'FOGUETE', 'GUITARRA', 'LEQUE'], 2: ['AQUÁRIO', 'CAQUI', 'PARQUE', 'TANQUE', 'MANGUEIRA', 'GUARDA'] } },
    'E4_3': { editable: true, min: 3, max: 12, variations: { 1: ['CHAVE', 'ABELHA', 'NINHO', 'CARRO', 'OSSO', 'CHUVA'], 2: ['MILHO', 'GALINHA', 'VASSOURA', 'PÁSSARO', 'CACHORRO', 'FOLHA'] } },
    'E4_4': { editable: true, min: 3, max: 12, variations: { 1: ['MAÇÃ', 'LAÇO', 'ROSA', 'MESA', 'XÍCARA', 'TÁXI'], 2: ['PALHAÇO', 'CALÇA', 'CASA', 'PEIXE', 'CAIXA', 'EXAME'] } },
    'E4_5': { editable: true, min: 3, max: 12, variations: { 1: ['BARCO', 'PORTA', 'SOL', 'PASTA', 'DENTE', 'TAMBOR'], 2: ['GARFO', 'BALDE', 'ESCOVA', 'PENTE', 'PONTE', 'NUVEM'] } },
    'E4_6': { editable: true, min: 3, max: 12, variations: { 1: ['PRATO', 'BRUXA', 'LIVRO', 'PLANTA', 'BLUSA', 'TREM'], 2: ['TRATOR', 'COBRA', 'FLOR', 'FLAUTA', 'ZEBRA', 'TIGRE'] } },
    'E5_1': { editable: true, min: 4, max: 16, variations: { 1: ['BOLA', 'GATO', 'SAPO', 'MALA', 'PATO', 'CAMA', 'BOLO', 'FACA'], 2: ['PORTA', 'BARCO', 'PRATO', 'LIVRO', 'CHAVE', 'CARRO', 'DENTE', 'PASTA'] } },
    'E5_2': { editable: true, min: 2, max: 10, variations: { 1: ['O GATO PULOU', 'A BOLA ROLOU', 'O SAPO PULOU', 'A VACA COMEU'], 2: ['O PATO NADOU', 'O MENINO LEU', 'A MENINA RIU', 'O BOLO ASSOU'] } },
    'E5_3': { editable: true, min: 2, max: 10, variations: { 1: ['O gato bebeu o leite.', 'A menina chutou a bola.', 'O menino comeu o bolo.', 'O sapo pulou no lago.'], 2: ['O pato nadou no rio.', 'A vaca comeu o mato.', 'O rato fugiu do gato.', 'O lobo uivou na lua.'] } },
    'E5_4': { editable: true, min: 2, max: 10, variations: { 1: ['O GATO BEBEU LEITE', 'A MENINA CHUTOU A BOLA', 'O MENINO COMEU BOLO', 'O SAPO PULOU NO LAGO', 'O PATO NADOU NO RIO'], 2: ['A VACA COMEU MATO', 'O RATO FUGIU DO GATO', 'A BONECA CAIU DA CAMA', 'O BOLO ESTA NA MESA', 'A MALA ESTA NA SALA'] } },
    'EX_SYL_COUNT': { editable: true, min: 3, max: 12, variations: { 1: ['PÉ', 'BOLA', 'TOMATE', 'PANELA', 'SAPATO', 'ABACAXI'], 2: ['SOL', 'GATO', 'CAVALO', 'MACACO', 'BONECA', 'BORBOLETA'] } },
    'EX_FIG_WORD': { editable: true, min: 3, max: 12, variations: { 1: ['BOLA', 'GATO', 'BOLO', 'SAPO', 'MALA', 'PATO'], 2: ['CAMA', 'VACA', 'DADO', 'RATO', 'VELA', 'FACA'] } },
    'EX_SEM_CAT': { editable: true, min: 3, max: 12, variations: { 1: ['GATO', 'BOLO', 'BOLA', 'PATO', 'SUCO', 'MALA'], 2: ['VACA', 'TOMATE', 'COPO', 'SAPO', 'SALADA', 'FACA'] } },
    'EX_TYPO_GEN': { editable: true, min: 3, max: 12, variations: { 1: ['BOLA', 'GATO', 'MALA', 'SAPO', 'FACA', 'BOLO'], 2: ['CAMA', 'PATO', 'VACA', 'DADO', 'RATO', 'VELA'] } }
};

/* ============================================================================
   12. BANCOS AUXILIARES & MOTOR GERADOR SINTÁTICO COMBINATÓRIO (v3.6.0)
   ============================================================================ */
const RHYME_VARIATIONS = {
    1: [
        { target: 'BOLA', match: 'MOLA', distractors: ['GATO', 'FACA', 'SAPO'] },
        { target: 'GATO', match: 'PATO', distractors: ['BOLA', 'VELA', 'DADO'] },
        { target: 'FACA', match: 'VACA', distractors: ['BOLO', 'MALA', 'COPO'] },
        { target: 'MALA', match: 'FALA', distractors: ['SAPO', 'RATO', 'BULE'] },
        { target: 'PÃO', match: 'MÃO', distractors: ['SOL', 'LUA', 'PEIXE'] }
    ],
    2: [
        { target: 'PATO', match: 'RATO', distractors: ['BOLA', 'FACA', 'VELA'] },
        { target: 'JANELA', match: 'PANELA', distractors: ['CAVALO', 'SAPATO', 'BONECA'] },
        { target: 'ANEL', match: 'MEL', distractors: ['BOLO', 'CAMA', 'DADO'] },
        { target: 'AVIÃO', match: 'LEÃO', distractors: ['GATO', 'SAPO', 'MALA'] },
        { target: 'BOTA', match: 'GOTA', distractors: ['PATO', 'VACA', 'COPO'] }
    ]
};

const ALLIT_VARIATIONS = {
    1: [
        { target: 'BOLA', match: 'BOLO', distractors: ['GATO', 'FACA', 'SAPO'] },
        { target: 'FACA', match: 'FADA', distractors: ['MALA', 'PATO', 'VACA'] },
        { target: 'MALA', match: 'MATO', distractors: ['BOLA', 'DADO', 'VELA'] },
        { target: 'PATO', match: 'PANELA', distractors: ['GATO', 'RODA', 'LATA'] },
        { target: 'SAPO', match: 'SAPATO', distractors: ['CAMA', 'BULE', 'FITA'] }
    ],
    2: [
        { target: 'CASA', match: 'CAMA', distractors: ['BOLA', 'PATO', 'VELA'] },
        { target: 'GATO', match: 'GALO', distractors: ['FACA', 'MALA', 'DADO'] },
        { target: 'LATA', match: 'LAMA', distractors: ['SAPO', 'RATO', 'COPO'] },
        { target: 'VACA', match: 'VASSOURA', distractors: ['BOLO', 'TETO', 'PIPA'] },
        { target: 'DADO', match: 'DEDO', distractors: ['LUA', 'MÃO', 'REI'] }
    ]
};

const MINIMAL_PAIRS_DB = [
    { target: 'FACA', distractor: 'VACA', contrast: 'F/V', var: 1 },
    { target: 'FILA', distractor: 'VILA', contrast: 'F/V', var: 1 },
    { target: 'PATO', distractor: 'BATO', contrast: 'P/B', var: 1 },
    { target: 'POTE', distractor: 'BOTE', contrast: 'P/B', var: 1 },
    { target: 'TIA', distractor: 'DIA', contrast: 'T/D', var: 1 },
    { target: 'COLA', distractor: 'GOLA', contrast: 'C/G', var: 1 },
    { target: 'FALA', distractor: 'VALA', contrast: 'F/V', var: 2 },
    { target: 'PICO', distractor: 'BICO', contrast: 'P/B', var: 2 },
    { target: 'TATO', distractor: 'DADO', contrast: 'T/D', var: 2 },
    { target: 'CALO', distractor: 'GALO', contrast: 'C/G', var: 2 }
];

const NARRATIVES_DB = [
    {
        intruderSentence: ['O', 'MENINO', 'COMEU', 'O', 'TIJOLO', 'DOCE.'],
        intruderWord: 'TIJOLO',
        correctReplacement: 'BOLO',
        distractorReplacements: ['PEDRA', 'SAPATO'],
        steps: ['1º: O menino pegou o prato.', '2º: Ele colocou o bolo no prato.', '3º: Ele comeu todo o bolo.']
    },
    {
        intruderSentence: ['A', 'MENINA', 'CHUTOU', 'A', 'PANELA', 'NO', 'CAMPO.'],
        intruderWord: 'PANELA',
        correctReplacement: 'BOLA',
        distractorReplacements: ['JANELA', 'CAMA'],
        steps: ['1º: A menina foi ao parque.', '2º: Ela chutou a bola bem alto.', '3º: A bola entrou no gol.']
    },
    {
        intruderSentence: ['O', 'GATO', 'BEBEU', 'O', 'MARTELO', 'QUENTE.'],
        intruderWord: 'MARTELO',
        correctReplacement: 'LEITE',
        distractorReplacements: ['LÁPIS', 'COPO'],
        steps: ['1º: O gato sentiu sede.', '2º: Ele achou a tigela de leite.', '3º: O gato bebeu todo o leite.']
    }
];

/* MATRIZ SINTÁTICO-SEMÂNTICA PARA GERAÇÃO DINÂMICA DE FRASES E PERGUNTAS WH */
const SYNTACTIC_MATRIX = {
    subjects: [
        { word: 'menino',   gender: 'M', num: 'S', tags: ['HUMANO', 'TERRESTRE'] },
        { word: 'menina',   gender: 'F', num: 'S', tags: ['HUMANO', 'TERRESTRE'] },
        { word: 'tia',      gender: 'F', num: 'S', tags: ['HUMANO', 'TERRESTRE'] },
        { word: 'tio',      gender: 'M', num: 'S', tags: ['HUMANO', 'TERRESTRE'] },
        { word: 'gato',     gender: 'M', num: 'S', tags: ['ANIMAL', 'TERRESTRE'] },
        { word: 'cachorro', gender: 'M', num: 'S', tags: ['ANIMAL', 'TERRESTRE'] },
        { word: 'macaco',   gender: 'M', num: 'S', tags: ['ANIMAL', 'TERRESTRE'] },
        { word: 'pato',     gender: 'M', num: 'S', tags: ['ANIMAL', 'AQUATICO', 'TERRESTRE'] },
        { word: 'sapo',     gender: 'M', num: 'S', tags: ['ANIMAL', 'AQUATICO', 'TERRESTRE'] },
        { word: 'vaca',     gender: 'F', num: 'S', tags: ['ANIMAL', 'TERRESTRE'] }
    ],
    verbs: [
        { past: 'comeu',   actionLabel: 'COMEU',   reqSubject: ['HUMANO', 'ANIMAL'], reqObject: ['COMESTIVEL_SOLIDO'], reqLocative: ['INTERIOR', 'EXTERIOR'] },
        { past: 'bebeu',   actionLabel: 'BEBEU',   reqSubject: ['HUMANO', 'ANIMAL'], reqObject: ['LIQUIDO'],           reqLocative: ['INTERIOR', 'EXTERIOR'] },
        { past: 'chutou',  actionLabel: 'CHUTOU',  reqSubject: ['HUMANO'],           reqObject: ['BRINQUEDO_CHUTAVEL'],reqLocative: ['EXTERIOR'] },
        { past: 'guardou', actionLabel: 'GUARDOU', reqSubject: ['HUMANO'],           reqObject: ['OBJETO_PEQUENO'],    reqLocative: ['INTERIOR'] },
        { past: 'achou',   actionLabel: 'ACHOU',   reqSubject: ['HUMANO', 'ANIMAL'], reqObject: ['OBJETO_PEQUENO', 'COMESTIVEL_SOLIDO'], reqLocative: ['INTERIOR', 'EXTERIOR'] },
        { past: 'nadou',   actionLabel: 'NADOU',   reqSubject: ['AQUATICO', 'HUMANO'], reqObject: null,                reqLocative: ['AQUATICO'] },
        { past: 'pulou',   actionLabel: 'PULOU',   reqSubject: ['TERRESTRE'],        reqObject: null,                  reqLocative: ['EXTERIOR', 'AQUATICO'] }
    ],
    objects: [
        { word: 'bolo',    gender: 'M', tags: ['COMESTIVEL_SOLIDO'] },
        { word: 'banana',  gender: 'F', tags: ['COMESTIVEL_SOLIDO'] },
        { word: 'pão',     gender: 'M', tags: ['COMESTIVEL_SOLIDO'] },
        { word: 'tomate',  gender: 'M', tags: ['COMESTIVEL_SOLIDO'] },
        { word: 'queijo',  gender: 'M', tags: ['COMESTIVEL_SOLIDO'] },
        { word: 'leite',   gender: 'M', tags: ['LIQUIDO'] },
        { word: 'suco',    gender: 'M', tags: ['LIQUIDO'] },
        { word: 'água',    gender: 'F', tags: ['LIQUIDO'] },
        { word: 'bola',    gender: 'F', tags: ['BRINQUEDO_CHUTAVEL'] },
        { word: 'peteca',  gender: 'F', tags: ['BRINQUEDO_CHUTAVEL', 'OBJETO_PEQUENO'] },
        { word: 'dado',    gender: 'M', tags: ['OBJETO_PEQUENO'] },
        { word: 'chave',   gender: 'F', tags: ['OBJETO_PEQUENO'] },
        { word: 'fita',    gender: 'F', tags: ['OBJETO_PEQUENO'] },
        { word: 'boneca',  gender: 'F', tags: ['OBJETO_PEQUENO'] }
    ],
    locatives: [
        { phrase: 'na cozinha', tags: ['INTERIOR'] },
        { phrase: 'na sala',    tags: ['INTERIOR'] },
        { phrase: 'na escola',  tags: ['INTERIOR'] },
        { phrase: 'no quarto',  tags: ['INTERIOR'] },
        { phrase: 'no parque',  tags: ['EXTERIOR'] },
        { phrase: 'no jardim',  tags: ['EXTERIOR'] },
        { phrase: 'no campo',   tags: ['EXTERIOR'] },
        { phrase: 'no lago',    tags: ['AQUATICO'] },
        { phrase: 'no rio',     tags: ['AQUATICO'] },
        { phrase: 'na piscina', tags: ['AQUATICO'] }
    ]
};

function generateLogicalSentenceTrial(forceTargetWord = null) {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const art = (item) => (item.gender === 'F' ? 'a' : 'o');
    const npUpper = (item) => `${art(item).toUpperCase()} ${item.word.toUpperCase()}`;

    let chosenObj = null;
    let chosenVerb = null;
    let chosenSubj = null;

    if (forceTargetWord) {
        const cleanW = String(forceTargetWord).trim().toLowerCase();
        const objMatch = SYNTACTIC_MATRIX.objects.find(o => o.word === cleanW);
        const subjMatch = SYNTACTIC_MATRIX.subjects.find(s => s.word === cleanW);
        if (objMatch) {
            chosenObj = objMatch;
            const compatVerbs = SYNTACTIC_MATRIX.verbs.filter(v => v.reqObject && v.reqObject.some(t => objMatch.tags.includes(t)));
            chosenVerb = compatVerbs.length > 0 ? pick(compatVerbs) : SYNTACTIC_MATRIX.verbs[4];
        } else if (subjMatch) {
            chosenSubj = subjMatch;
            const compatVerbs = SYNTACTIC_MATRIX.verbs.filter(v => v.reqSubject.some(t => subjMatch.tags.includes(t)));
            chosenVerb = compatVerbs.length > 0 ? pick(compatVerbs) : SYNTACTIC_MATRIX.verbs[0];
        }
    }

    if (!chosenVerb) chosenVerb = pick(SYNTACTIC_MATRIX.verbs);

    if (!chosenSubj) {
        const compatSubjs = SYNTACTIC_MATRIX.subjects.filter(s => chosenVerb.reqSubject.some(t => s.tags.includes(t)));
        chosenSubj = pick(compatSubjs.length > 0 ? compatSubjs : SYNTACTIC_MATRIX.subjects);
    }

    if (chosenVerb.reqObject && !chosenObj) {
        const compatObjs = SYNTACTIC_MATRIX.objects.filter(o => chosenVerb.reqObject.some(t => o.tags.includes(t)));
        chosenObj = pick(compatObjs.length > 0 ? compatObjs : SYNTACTIC_MATRIX.objects);
    }

    const compatLocs = SYNTACTIC_MATRIX.locatives.filter(l => chosenVerb.reqLocative.some(t => l.tags.includes(t)));
    const chosenLoc = pick(compatLocs.length > 0 ? compatLocs : SYNTACTIC_MATRIX.locatives);

    const subjPhrase = `${art(chosenSubj).toUpperCase()} ${chosenSubj.word}`;
    const objPhrase = chosenObj ? ` ${art(chosenObj)} ${chosenObj.word}` : '';
    const sentence = `${subjPhrase.charAt(0).toUpperCase()}${subjPhrase.slice(1)} ${chosenVerb.past}${objPhrase} ${chosenLoc.phrase}.`;

    const qTypes = chosenObj ? ['QUEM', 'O_QUE_FEZ', 'O_QUE', 'ONDE'] : ['QUEM', 'O_QUE_FEZ', 'ONDE'];
    const qType = pick(qTypes);

    if (qType === 'QUEM') {
        const correct = npUpper(chosenSubj);
        const dists = SYNTACTIC_MATRIX.subjects
            .filter(s => s.word !== chosenSubj.word)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3)
            .map(npUpper);
        return {
            sentence,
            question: `Quem ${chosenVerb.past}${objPhrase}?`,
            correct,
            distractors: dists
        };
    }

    if (qType === 'O_QUE_FEZ') {
        const correct = chosenVerb.actionLabel;
        const dists = SYNTACTIC_MATRIX.verbs
            .filter(v => v.past !== chosenVerb.past)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3)
            .map(v => v.actionLabel);
        return {
            sentence,
            question: `O que ${art(chosenSubj)} ${chosenSubj.word} fez?`,
            correct,
            distractors: dists
        };
    }

    if (qType === 'O_QUE' && chosenObj) {
        const correct = npUpper(chosenObj);
        const dists = SYNTACTIC_MATRIX.objects
            .filter(o => o.word !== chosenObj.word)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3)
            .map(npUpper);
        return {
            sentence,
            question: `O que ${art(chosenSubj)} ${chosenSubj.word} ${chosenVerb.past}?`,
            correct,
            distractors: dists
        };
    }

    const correct = chosenLoc.phrase.toUpperCase();
    const dists = SYNTACTIC_MATRIX.locatives
        .filter(l => l.phrase !== chosenLoc.phrase)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map(l => l.phrase.toUpperCase());
    return {
        sentence,
        question: `Onde ${art(chosenSubj)} ${chosenSubj.word} ${chosenVerb.past}${objPhrase}?`,
        correct,
        distractors: dists
    };
}

function buildContextSentenceForWord(rawWord) {
    const clean = String(rawWord || '').trim().toUpperCase();
    const lower = clean.toLowerCase();
    const inMatrix = SYNTACTIC_MATRIX.objects.some(o => o.word === lower) || SYNTACTIC_MATRIX.subjects.some(s => s.word === lower);
    if (inMatrix) {
        return generateLogicalSentenceTrial(lower).sentence;
    }
    const entry = WORD_BANK[clean];
    const cat = entry ? entry.cat : 'OBJETO';
    if (cat === 'ANIMAL') return `O menino viu o ${lower} no parque.`;
    if (cat === 'COMIDA') return `A menina gostou de ${lower} na cozinha.`;
    if (cat === 'NATUREZA') return `A criança olhou para ${lower} no jardim.`;
    return `O menino pegou ${lower} na sala.`;
}

/* ============================================================================
   13. ECONOMIA DE FICHAS (CRF -> FR -> VR) E MANIFESTO PADRÃO DO ARCADE
   ============================================================================ */
const DEFAULT_TOKEN_STATE = {
    balance: 0,
    totalEarned: 0,
    rules: {
        enabled: true,
        schedule: 'AUTO',
        frRatio: 3,
        vrRange: [2, 4],
        pointsPerMasteryBlock: 2,
        bonusConsecutiveStreak: 5,
        enableImmediateMiniReward: false,
        immediateMiniRewardDurationSec: 20,
        requirePinOnRocket: true
    },
    ledger: [],
    catalog: [
        { id: 'vouch_1', title: '5 Min de Massinha', cost: 4, mediaType: 'EMOJI', mediaVal: '🎨', desc: 'Tempo livre supervisionado.' },
        { id: 'vouch_2', title: 'Bolhas de Sabão', cost: 3, mediaType: 'EMOJI', mediaVal: '🫧', desc: 'Brincadeira sensorial.' }
    ]
};

const DEFAULT_ARCADE_MANIFEST = [
    { id: 'baloes', title: 'Estoura Balões', desc: 'Toque nos balões coloridos antes que subam.', entry: 'arcade/baloes/index.html', cost: 2, durationSec: 45 },
    { id: 'superchef', title: 'Super Chef', desc: 'Monte pedidos rápidos na cozinha.', entry: 'arcade/superchef/index.html', cost: 3, durationSec: 60 },
    { id: 'cosmojump', title: 'Cosmo Jump', desc: 'Pule entre plataformas no espaço.', entry: 'arcade/cosmojump/index.html', cost: 3, durationSec: 60 },
    { id: 'guardiao', title: 'Guardião', desc: 'Proteja a base desviando dos obstáculos.', entry: 'arcade/guardiao/index.html', cost: 3, durationSec: 60 },
    { id: 'cidadepixel', title: 'Cidade Pixel', desc: 'Construa e expanda sua cidade em blocos.', entry: 'arcade/cidadepixel/index.html', cost: 3, durationSec: 60 },
    { id: 'engenhoca', title: 'Engenhoca', desc: 'Monte máquinas de reação em cadeia e crie projetos na oficina.', entry: 'arcade/engenhoca/index.html', cost: 3, durationSec: 60 }
];
