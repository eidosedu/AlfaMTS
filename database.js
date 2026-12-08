/* ============================================================================
   ALFAMTS - BANCO DE DADOS CURRICULAR E LEXICAL (database.js — v3.4.0)
   SCHEMA MULTIDIMENSIONAL • AUDITORIA LINGUÍSTICA PB • PHONEME_TO_AUDIO_KEY
   queryWordBank() • GERADOR DE PSEUDOPALAVRAS POR GEAR • 4 GEARS • TRILHA N1-N5
   ============================================================================ */

const vowels = ['A', 'E', 'I', 'O', 'U'];
const encounters = ['AI', 'EI', 'OI', 'UI', 'AU', 'EU', 'OU', 'ÃO'];
const extraModules = ['PSEUDOPALAVRAS', 'PALAVRAS'];

/* MAPA DE ÁUDIOS FONÊMICOS (.OGG — assets/audio/fonemas/) */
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

/* ============================================================================
   PONTE FONEMA -> CHAVE DE ÁUDIO (PB TRANSPARENTE PARA PACOTES 2 E 4)
   Liga cada símbolo do array `phonemes` diretamente ao .ogg de FONEMAS_AUDIO_MAP
   ============================================================================ */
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

/* ============================================================================
   RESOLVEDOR DE ÁUDIO SILÁBICO (assets/audio/silabas/*.ogg)
   Sufixos: sem sufixo (A/I/U/nasal) | -1 (E/O aberto, padrão) | -2 (fechado) | -3 (vogal nasal)
   ============================================================================ */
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

/* MAPA DE ACEITAÇÃO FONÉTICA PARA RECONHECIMENTO DE VOZ (STT) */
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
   CLASSIFICADOR E TRANSCRITOR FONÊMICO AUDITADO DO PORTUGUÊS BRASILEIRO
   Garante separação rigorosa entre:
   - syllableStructure: CV | CVV | CVC | CVVC | CCV | CCVC
   - orthoFeatures: REGULAR | DITONGO | NASAL | DIGRAFO_INSEP | DIGRAFO_SEP
                    CONTEXTUAL_CG | CONTEXTUAL_X | S_SONORO | R_BRANDO | CEDILHA
   - regularity: REGULAR | CONTEXTUAL | IRREGULAR
   - phonemes: array fonêmico puro alinhado a PHONEME_TO_AUDIO_KEY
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

function classifySingleSyllablePattern(syl) {
    let s = String(syl || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toUpperCase()
        .replace(/[^A-Z]/g, '');

    // Reduz dígrafos consonantais inseparáveis (CH, LH, NH, QU+E/I, GU+E/I) a 1 ataque consonantal 'C'
    s = s.replace(/^(CH|LH|NH)/, 'C')
         .replace(/^(QU|GU)(?=[EI])/, 'C');

    // Separa ataque consonantal, núcleo vocálico e coda
    const m = s.match(/^([^AEIOU]*)([AEIOU]+)([^AEIOU]*)$/);
    if (!m) return 'CV';
    const onset = m[1];
    const nucleus = m[2];
    const coda = m[3];

    if (onset.length >= 2) {
        return coda.length > 0 ? 'CCVC' : 'CCV';
    }
    if (nucleus.length >= 2) {
        return coda.length > 0 ? 'CVVC' : 'CVV';
    }
    if (coda.length > 0) {
        return 'CVC';
    }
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

function transcribePBWordPhonemes(word, syllables) {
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

        // Dígrafos consonantais
        if (ch === 'C' && next === 'H') { out.push('ʃ'); i++; continue; }
        if (ch === 'L' && next === 'H') { out.push('ʎ'); i++; continue; }
        if (ch === 'N' && next === 'H') { out.push('ɲ'); i++; continue; }
        if (ch === 'R' && next === 'R') { out.push('x'); i++; continue; }
        if (ch === 'S' && next === 'S') { out.push('s'); i++; continue; }
        if (ch === 'Q' && next === 'U' && /[EIÉÊÍ]/.test(next2)) { out.push('k'); i++; continue; }
        if (ch === 'G' && next === 'U' && /[EIÉÊÍ]/.test(next2)) { out.push('g'); i++; continue; }
        if (ch === 'Q' && next === 'U') { out.push('k', 'w'); i++; continue; }

        // Vogais + coda nasal M/N
        if (isVowel(ch)) {
            const isNasalCoda = (next === 'M' || next === 'N') && (!next2 || !isVowel(next2));
            if (isNasalCoda) {
                out.push(mapVowel(ch, true));
                i++;
                continue;
            }
            // Semivogal em ditongo decrescente (AI, EI, OI, UI, AU, EU, OU, ÃO)
            const isGlide = (ch === 'I' || ch === 'U' || ch === 'O') &&
                            isVowel(prev) &&
                            ((ch === 'I' && /[AÁEÉÊOÓÔUÃÕ]/.test(prev)) ||
                             (ch === 'U' && /[AÁEÉÊOÓÔ]/.test(prev)) ||
                             (ch === 'O' && prev === 'Ã'));
            if (isGlide) {
                out.push(ch === 'I' ? 'j' : 'w');
            } else {
                out.push(mapVowel(ch, false));
            }
            continue;
        }

        // Consoantes contextuais e regulares
        if (ch === 'C') { out.push(/[EIÉÊÍ]/.test(next) ? 's' : 'k'); continue; }
        if (ch === 'Ç') { out.push('s'); continue; }
        if (ch === 'G') { out.push(/[EIÉÊÍ]/.test(next) ? 'ʒ' : 'g'); continue; }
        if (ch === 'S') { out.push((isVowel(prev) && isVowel(next)) ? 'z' : 's'); continue; }
        if (ch === 'R') {
            if (i === 0 || !isVowel(prev) && !isVowel(next)) out.push('x');
            else if (isVowel(prev) && isVowel(next)) out.push('ɾ');
            else if (!isVowel(next)) out.push('ɾ');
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

    // Ditongos dentro da mesma sílaba
    const hasDiphthong = syllables.some(syl => {
        const clean = syl.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/^(QU|GU)(?=[EI])/, 'C');
        return /[AEIOU]{2}/.test(clean);
    });
    if (hasDiphthong) features.add('DITONGO');

    // Nasalidade (til ou vogal + M/N em coda)
    const hasNasalCoda = syllables.some(syl => /[AEIOUÁÉÍÓÚÂÊÔ][MN]$/i.test(syl));
    if (/[ÃÕ]/.test(w) || hasNasalCoda) features.add('NASAL');

    // Dígrafos inseparáveis (CH, LH, NH, QU+E/I, GU+E/I)
    if (/(CH|LH|NH|QU[EIÉÊÍ]|GU[EIÉÊÍ])/.test(w)) features.add('DIGRAFO_INSEP');

    // Dígrafos separáveis (RR, SS, SC+E/I)
    if (/(RR|SS|SC[EIÉÊÍ])/.test(w)) features.add('DIGRAFO_SEP');

    // C/G contextuais antes de E/I
    if (/(C[EIÉÊÍ]|G[EIÉÊÍ])/.test(w)) features.add('CONTEXTUAL_CG');

    // Cedilha
    if (w.includes('Ç')) features.add('CEDILHA');

    // X (múltiplos valores fonêmicos no PB)
    if (w.includes('X')) features.add('CONTEXTUAL_X');

    // S intervocálico sonoro (/z/)
    if (/[AEIOUÁÉÍÓÚÂÊÔÃÕ]S[AEIOUÁÉÍÓÚÂÊÔÃÕ]/.test(w)) features.add('S_SONORO');

    // R brando intervocálico (/ɾ/)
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

function buildAuditedWordEntry(rawHyphenated, cat = 'OBJETO', familiarity = 1, legacyStructHint = null) {
    const syllables = String(rawHyphenated || '').trim().toUpperCase().split('-').filter(Boolean);
    const word = syllables.join('');
    if (!word) return null;

    const syllableStructure = computeWordStructure(syllables);
    const { orthoFeatures, regularity } = analyzeWordOrthoAndRegularity(word, syllables);
    const phonemes = transcribePBWordPhonemes(word, syllables);

    // Espelho retrocompatível `struct` para não quebrar referências legadas
    let compatStruct = legacyStructHint || syllableStructure;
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
        img: `assets/img/palavras/${toCleanWordSlug(word)}.webp`,
        struct: compatStruct
    };
}

/* ============================================================================
   CONSTRUTOR DO WORD_BANK MULTIDIMENSIONAL (~390 PALAVRAS AUDITADAS)
   ============================================================================ */
const WORD_BANK = {};

function registerBankWords(entries, defaultFamiliarity = 1, defaultCat = 'OBJETO') {
    entries.forEach(item => {
        const raw = typeof item === 'string' ? item : item[0];
        const cat = (typeof item === 'object' && item[1]) ? item[1] : defaultCat;
        const fam = (typeof item === 'object' && typeof item[2] === 'number') ? item[2] : defaultFamiliarity;
        const entry = buildAuditedWordEntry(raw, cat, fam);
        if (entry) WORD_BANK[entry.word] = entry;
    });
}

// 1. Base Infantil Alta Familiaridade (CV puras, Ditongos, Nasais, Contextuais e Irregulares auditadas)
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

// 2. Gear 2 — Fechadas em R e L (CVC / CVVC)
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

// 3. Gear 3 — Fechadas em M/N e S (CVC / CVVC)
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

// 4. Gear 4 — Encontros Consonantais Inseparáveis (CCV / CCVC) + Dígrafos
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

/* ============================================================================
   HELPER CENTRAL DE CONSULTA MULTIDIMENSIONAL: queryWordBank(criteria)
   Substitui filtros espalhados por `struct` sem misturar estrutura e regularidade
   ============================================================================ */
function queryWordBank(criteria = {}) {
    const all = Object.values(WORD_BANK);
    const c = criteria || {};

    // Tradução retrocompatível para filterStruct legado (E4_3..E4_6)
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
        if (c.cat && entry.cat !== c.cat) return false;
        return true;
    });

    if (typeof c.limit === 'number' && c.limit > 0) {
        return res.slice(0, c.limit);
    }
    return res;
}

/* ============================================================================
   MOTOR DE PSEUDOPALAVRAS FONOLOGICAMENTE VÁLIDAS POR GEAR (v3.4.0)
   Gear 1: CV regulares | Gear 2: CVC R/L | Gear 3: CVC M/N/S | Gear 4: CCV/CCVC
   Inclui controle posicional (INITIAL/MEDIAL/FINAL/MIXED) + anti-colisão
   ============================================================================ */
const PSEUDO_BLOCKLIST = new Set([
    // Palavras reais curtas comuns que podem não estar no WORD_BANK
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
    'VOTO', 'VOVO',
    // Termos impróprios / chulos (bloqueados também como substring)
    'PUTA', 'PUTO', 'CUZA', 'CUZO', 'FODA', 'FODE', 'FUDE', 'BOST', 'MERD', 'PICA', 'PIRO', 'ROLA', 'XOTA', 'XOXO',
    'BUND', 'PENE', 'PENI', 'PAU', 'CU', 'CAGA', 'CAGO', 'MIJA', 'MIJO', 'PORR', 'CARA', 'CACA', 'BABA', 'VADI', 'GAY'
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
    // Regra ortográfica do PB: M antes de P/B, N antes das demais consoantes
    if (/M[^PB AEIOU]/.test(clean)) return false;
    if (/N[PB]/.test(clean)) return false;
    // Evita sílabas repetidas idênticas (ex: TATATU, BABABO)
    if (/([A-Z]{2,3})\1/.test(clean)) return false;
    return true;
}

function generatePseudowords(options = {}) {
    const gear = normalizeGearNumber(options.gear || 1);
    const count = Math.max(1, Math.min(30, parseInt(options.count, 10) || 10));
    const targetSyllable = options.targetSyllable ? String(options.targetSyllable).trim().toUpperCase() : null;
    const rawPos = String(options.targetPosition || 'MIXED').toUpperCase();

    // Sílabas CV estritamente regulares (biunívocas) usadas como base ou preenchimento
    const regularCV = [
        'BA', 'BE', 'BI', 'BO', 'BU',
        'DA', 'DE', 'DI', 'DO', 'DU',
        'FA', 'FE', 'FI', 'FO', 'FU',
        'LA', 'LE', 'LI', 'LO', 'LU',
        'MA', 'ME', 'MI', 'MO', 'MU',
        'NA', 'NE', 'NI', 'NO', 'NU',
        'PA', 'PE', 'PI', 'PO', 'PU',
        'TA', 'TE', 'TI', 'TO', 'TU',
        'VA', 'VE', 'VI', 'VO', 'VU',
        'CA', 'CO', 'CU', 'GA', 'GO', 'GU'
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
        const pos = (rawPos === 'MIXED' || rawPos === 'ANY')
            ? positionsCycle[result.length % 3]
            : rawPos;

        const sylCount = (pos === 'MEDIAL') ? 3 : (Math.random() < 0.45 ? 3 : 2);
        const targetPool = gearTargetPools[gear] || regularCV;
        const tSyl = targetSyllable || pick(targetPool);

        const parts = [];
        const targetIdx = pos === 'INITIAL' ? 0 : (pos === 'FINAL' ? sylCount - 1 : 1);

        for (let i = 0; i < sylCount; i++) {
            if (i === targetIdx) {
                parts.push(tSyl);
            } else {
                parts.push(pick(regularCV));
            }
        }

        // Ajusta coda nasal N -> M antes de P ou B (ex: BAN + PA -> BAMPA)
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
   SILABÁRIO CUMULATIVO — 4 GEARS (DISJUNÇÃO EXCLUSIVA + PIVÔS DE REVISÃO)
   Gear 1 saneada: sem palavras CVC/CCV/QU misturadas na base CV/CVV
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
    'Z': ['ZERO', 'BUZINA', 'AZEITE', 'ZUNIDO', 'FAZ', 'VAZO'].slice(0, 4).concat(['ZUNIDO', 'ZERO']).slice(0, 6),
    'C': ['CASA', 'CAMA', 'COPO', 'CAVALO', 'MACACO', 'TUCANO'],
    'G': ['GATO', 'GALO', 'FOGO', 'GOTA', 'LAGO', 'FIGO'],
    'Q': ['QUEIJO', 'QUIABO', 'AQUÁRIO', 'LEQUE', 'CAQUI', 'PARQUE']
};
SYLLABARY_CUMULATIVE_WORDS['Z'] = ['ZERO', 'BUZINA', 'AZEITE', 'ZUNIDO', 'VILA', 'VASO'];

const SYLLABARY_GEARS = {
    GEAR_1: {
        id: 'GEAR_1',
        shortLabel: 'Gear 1',
        shortTag: 'CV • CVV',
        title: 'Gear 1 — Base (CV e CVV)',
        desc: 'Sílabas simples abertas (CV) e encontros vocálicos (CVV) com vocabulário cumulativo inicial.',
        order: ['VOGAIS', 'ENCONTROS', 'T', 'L', 'M', 'F', 'B', 'R', 'P', 'N', 'V', 'S', 'D', 'J', 'X', 'Z', 'C', 'G', 'Q'],
        pivots: [],
        initialUnlocked: ['VOGAIS', 'ENCONTROS', 'T'],
        words: null
    },
    GEAR_2: {
        id: 'GEAR_2',
        shortLabel: 'Gear 2',
        shortTag: 'CVC • R / L',
        title: 'Gear 2 — Fechadas em R e L',
        desc: 'Sílabas CV, CVV e CVC travadas em R e L, com R e L posicionados como pivôs de revisão.',
        order: ['T', 'M', 'B', 'P', 'R', 'F', 'C', 'G', 'D', 'S', 'J', 'L'],
        pivots: ['R', 'L'],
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
        title: 'Gear 3 — Fechadas em M/N e S',
        desc: 'Sílabas CV, CVV, VC e CVC travadas em M, N e S, com M, N e S como pivôs de revisão.',
        order: ['T', 'B', 'P', 'M', 'L', 'F', 'D', 'N', 'C', 'G', 'V', 'R', 'J', 'S'],
        pivots: ['M', 'N', 'S'],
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
        title: 'Gear 4 — Encontros Inseparáveis (R e L)',
        desc: 'Grupos consonantais CCV e CCVC com R e L, com R e L atuando como pivôs de revisão.',
        order: ['T', 'P', 'B', 'R', 'F', 'C', 'G', 'D', 'V', 'L'],
        pivots: ['R', 'L'],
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
   TRILHA ESTRUTURADA EIDOS (NÍVEIS 1 A 5 + 5 PORTAIS + EXTRAS EX.1 A EX.10)
   ============================================================================ */
const EIDOS_MODULES = [
    // NÍVEL 1 — PRÉ-REQUISITOS, BASE VISUAL E LEITURA RUDIMENTAR
    { id: 'E1_1', code: '1.1', level: 'N1', title: 'Rastreio Visual', desc: 'Leitura direcional da esquerda para a direita com ponto verde inicial e quadrado vermelho final.', engine: 'DTT', subType: 'TRACKING' },
    { id: 'E1_2', code: '1.2', level: 'N1', title: 'Discriminação de Símbolos', desc: 'Diferenciar letras (A, B, E, M, P, S) de números e símbolos gráficos.', engine: 'MTS', subType: 'SYM_DISC' },
    { id: 'E1_3', code: '1.3', level: 'N1', title: 'Orientação Espacial', desc: 'Discriminação fina de grafemas espelhados (b, d, p, q, E, S) preservando caixa exata.', engine: 'MTS', subType: 'MIRROR_GRAPH' },
    { id: 'E1_4', code: '1.4', level: 'N1', title: 'Vogais Puras', desc: 'Identidade visual, discriminação auditiva e leitura de A, E, I, O, U.', engine: 'MTS', subType: 'VOWELS_PURE' },
    { id: 'E1_5', code: '1.5', level: 'N1', title: 'Identidade de Palavras', desc: 'Pareamento visual simples (1x3) e multimodelo (3x3) de dissílabas e trissílabas.', engine: 'MULTIMTS', subType: 'WORD_IDENT_MM' },
    { id: 'E1_6', code: '1.6', level: 'N1', title: 'Leitura Rudimentar', desc: 'Treino composto (BC→C) e sondagem condicional de equivalência em 4 passos.', engine: 'MULTIMTS', subType: 'EQUIV_4STEPS_MM' },
    { id: 'R_N1_EXTRA', code: 'PORTAL', level: 'N1', title: 'Explorar Extras', desc: 'Desbloqueia os módulos iniciais dos Extras e libera o acesso ao Nível 2.', engine: 'REWARD_PORTAL', targetTab: 'EXTRAS', unlockTargets: ['EX_VC', 'R_N2_FON', 'E2_1'] },

    // NÍVEL 2 — ENCONTROS VOCÁLICOS, FUSÃO SILÁBICA E RECONHECIMENTO CV
    { id: 'R_N2_FON', code: 'PORTAL', level: 'N2', title: 'Alfabeto Fonológico', desc: 'Abre os 7 Conjuntos e Check-points articulatórios no Alfabeto Fonológico.', engine: 'REWARD_PORTAL', targetTab: 'FONOLOGICO', unlockTargets: ['E2_1', 'E2_2'] },
    { id: 'E2_1', code: '2.1', level: 'N2', title: 'Encontros Vocálicos', desc: 'Fusão e leitura dos ditongos orais e nasais (AI, EI, OI, UI, AU, EU, OU, ÃO).', engine: 'MTS', subType: 'VOCAL_ENCOUNTERS' },
    { id: 'E2_2', code: '2.2', level: 'N2', title: 'Fusão: Contínuas', desc: 'Slide silábico progressivo com consoantes contínuas (F, M, L, S, V, N) + vogais.', engine: 'SYL_SLIDER', subType: 'SYL_BUILD_SLIDER' },
    { id: 'E2_3', code: '2.3', level: 'N2', title: 'Fusão: Oclusivas', desc: 'Slide silábico progressivo com consoantes oclusivas (P, B, T, D, C, G) + vogais.', engine: 'SYL_SLIDER', subType: 'SYL_BUILD_SLIDER' },
    { id: 'E2_4', code: '2.4', level: 'N2', title: 'Reconhecimento CV', desc: 'Identificação visual, discriminação auditiva e leitura de sílabas simples CV.', engine: 'MTS', subType: 'SYL_RECOG_CV' },
    { id: 'R_N2_SIL', code: 'PORTAL', level: 'N2', title: 'Abrir Silabário', desc: 'Libera as famílias iniciais do Silabário, módulos fonológicos Extras e o Nível 3.', engine: 'REWARD_PORTAL', targetTab: 'SILABARIO', unlockTargets: ['T', 'L', 'M', 'F', 'B', 'R', 'EX_RHYME', 'EX_ALLIT', 'EX_SYL_COUNT', 'E3_1'] },

    // NÍVEL 3 — DECODIFICAÇÃO, ESCRITA CONSTRUÍDA E GENERALIZAÇÃO
    { id: 'E3_1', code: '3.1', level: 'N3', title: 'Construção por Sílabas', desc: 'Montagem ativa de palavras por sílabas móveis (CRMTS) seguida de leitura limpa.', engine: 'CRMTS', subType: 'SYL_WORD_BUILD' },
    { id: 'E3_2', code: '3.2', level: 'N3', title: 'Desmame de Cor', desc: 'Transferência de controle da palavra colorida para texto preto puro (Cor → Preto).', engine: 'MULTIMTS', subType: 'FADEOUT_COLOR_MM' },
    { id: 'E3_3', code: '3.3', level: 'N3', title: 'MAIÚSCULA ↔ minúscula', desc: 'Generalização de caixa tipográfica em pareamento horizontal.', engine: 'MULTIMTS', subType: 'CASE_GEN_MM' },
    { id: 'E3_4', code: '3.4', level: 'N3', title: 'Transcrição e Cópia', desc: 'Construção letra a letra (CRMTS) a partir do modelo visual impresso.', engine: 'CRMTS', subType: 'COPY_CRMTS' },
    { id: 'E3_5', code: '3.5', level: 'N3', title: 'Escrita sob Ditado', desc: 'Construção letra a letra (CRMTS) a partir do estímulo puramente auditivo.', engine: 'CRMTS', subType: 'DICT_CRMTS' },
    { id: 'E3_6', code: '3.6', level: 'N3', title: 'Leitura Recombinativa', desc: 'Leitura oral de palavras novas recombinadas a partir de sílabas já consolidadas.', engine: 'DTT', subType: 'RECOMB_STT' },
    { id: 'R_N3_PAL', code: 'PORTAL', level: 'N3', title: 'Abrir Palavrário', desc: 'Desbloqueia as gavetas 1 a 4 do Palavrário, módulos Extras de equivalência e o Nível 4.', engine: 'REWARD_PORTAL', targetTab: 'PALAVRARIO', unlockTargets: ['PAL_1', 'PAL_2', 'PAL_3', 'PAL_4', 'EX_CLASS_SP', 'EX_TOTAL_MM', 'EX_FIG_WORD', 'EX_SEM_CAT', 'E4_1'] },

    // NÍVEL 4 — COMPLEXIDADE ORTOGRÁFICA E CONTEXTUAL (COM CRITÉRIOS MULTIDIMENSIONAIS)
    { id: 'E4_1', code: '4.1', level: 'N4', title: 'Regras de C e G', desc: 'Discriminação dos valores sonoros contextuais de CA/CO/CU vs. CE/CI e GA/GO/GU vs. GE/GI.', engine: 'MTS', subType: 'CG_ALL_SOUNDS', queryCriteria: { orthoFeatures: ['CONTEXTUAL_CG'] } },
    { id: 'E4_2', code: '4.2', level: 'N4', title: 'Grupos QU e GU', desc: 'Leitura e discriminação dos dígrafos e encontros com QU e GU.', engine: 'MTS', subType: 'QU_GU_SOUNDS' },
    { id: 'E4_3', code: '4.3', level: 'N4', title: 'Dígrafos', desc: 'Domínio de CH, LH, NH, RR e SS em palavras concretas.', engine: 'MTS', subType: 'WORDS_EQ', filterStruct: 'DIGR', queryCriteria: { orthoFeatures: ['DIGRAFO_INSEP', 'DIGRAFO_SEP'], familiarityMax: 2 } },
    { id: 'E4_4', code: '4.4', level: 'N4', title: 'Irregulares (Ç, S=Z, X)', desc: 'Leitura e compreensão de palavras com Ç, S intervocálico e valores do X.', engine: 'MTS', subType: 'WORDS_EQ', filterStruct: 'IRREG', queryCriteria: { orthoFeatures: ['CEDILHA', 'CONTEXTUAL_X', 'S_SONORO'], familiarityMax: 2 } },
    { id: 'E4_5', code: '4.5', level: 'N4', title: 'Sílabas Travadas (CVC)', desc: 'Ciclos completos de leitura e equivalência em palavras com coda R, L, S, M/N.', engine: 'MTS', subType: 'WORDS_EQ', filterStruct: 'CVC', queryCriteria: { syllableStructure: ['CVC', 'CVVC'], familiarityMax: 2 } },
    { id: 'E4_6', code: '4.6', level: 'N4', title: 'Encontros Consonantais (CCV)', desc: 'Leitura e compreensão de palavras com grupos consonantais em R e L.', engine: 'MTS', subType: 'WORDS_EQ', filterStruct: 'CCV', queryCriteria: { syllableStructure: ['CCV', 'CCVC'], familiarityMax: 2 } },
    { id: 'R_N4_PAL', code: 'PORTAL', level: 'N4', title: 'Palavrário Avançado', desc: 'Desbloqueia as gavetas 5 a 8 do Palavrário, Pares Mínimos, Pseudopalavras e o Nível 5.', engine: 'REWARD_PORTAL', targetTab: 'PALAVRARIO', unlockTargets: ['PAL_5', 'PAL_6', 'PAL_7', 'PAL_8', 'EX_MIN_PAIRS', 'PSEUDOPALAVRAS', 'PALAVRAS', 'E5_1'] },

    // NÍVEL 5 — FLUÊNCIA, SINTAXE E COMPREENSÃO TEXTUAL
    { id: 'E5_1', code: '5.1', level: 'N5', title: 'Fluência (< 3s)', desc: 'Decodificação rápida sob controle de latência inferior a 3 segundos.', engine: 'FLUENCY', subType: 'SPRINT_3S' },
    { id: 'E5_2', code: '5.2', level: 'N5', title: 'Espaços na Frase', desc: 'Inserir espaços separando palavras aglutinadas em uma sentença.', engine: 'CRMTS', subType: 'WORD_SPACE' },
    { id: 'E5_3', code: '5.3', level: 'N5', title: 'Agrupamento Sintático', desc: 'Leitura prosódica de frases curtas com pausas naturais.', engine: 'DTT', subType: 'SYNTACTIC_GROUP' },
    { id: 'E5_4', code: '5.4', level: 'N5', title: 'Composição de Frases', desc: 'Montagem ordenada de frases ditadas com marcação de espaço.', engine: 'CRMTS', subType: 'SENTENCE_BUILD' },
    { id: 'E5_5', code: '5.5', level: 'N5', title: 'Compreensão (WH)', desc: 'Responder Quem, O quê e Onde a partir de sentenças lidas.', engine: 'MTS', subType: 'SYNTACTIC_WH' },
    { id: 'E5_6', code: '5.6', level: 'N5', title: 'Coerência e Narrativa', desc: 'Identificar palavra intrusa e ordenar sequência cronológica.', engine: 'CRMTS', subType: 'NARRATIVE_COHERENCE' },

    // EXTRAS — MÓDULOS COMPLEMENTARES (EX.1 A EX.10)
    { id: 'EX_VC', code: 'EX.1', level: 'EXTRAS', title: 'Vogal vs. Consoante', desc: 'Classificação visual e auditiva entre vogais e consoantes.', engine: 'MTS', subType: 'CLASS_VC' },
    { id: 'EX_RHYME', code: 'EX.2', level: 'EXTRAS', title: 'Rimas', desc: 'Identificar figuras cujos nomes terminam com o mesmo som.', engine: 'MTS', subType: 'RHYME' },
    { id: 'EX_ALLIT', code: 'EX.3', level: 'EXTRAS', title: 'Aliteração', desc: 'Identificar figuras cujos nomes começam com a mesma sílaba.', engine: 'MTS', subType: 'ALLITERATION' },
    { id: 'EX_SYL_COUNT', code: 'EX.4', level: 'EXTRAS', title: 'Segmentação Silábica', desc: 'Contagem rítmica do número de sílabas em palavras ditadas.', engine: 'DTT', subType: 'SYL_COUNT' },
    { id: 'EX_MIN_PAIRS', code: 'EX.5', level: 'EXTRAS', title: 'Pares Mínimos', desc: 'Discriminação auditiva fina entre F/V, P/B, T/D e C/G.', engine: 'MTS', subType: 'MIN_PAIRS' },
    { id: 'EX_CLASS_SP', code: 'EX.6', level: 'EXTRAS', title: 'Sílaba vs. Palavra', desc: 'Classificação estrutural entre sílabas isoladas e palavras inteiras.', engine: 'MTS', subType: 'CLASS_SP' },
    { id: 'EX_TOTAL_MM', code: 'EX.7', level: 'EXTRAS', title: 'Estrutura Total 4×4', desc: 'Classificação simultânea de Vogal, Consoante, Sílaba e Palavra.', engine: 'MULTIMTS', subType: 'CLASS_TOTAL_MM' },
    { id: 'EX_FIG_WORD', code: 'EX.8', level: 'EXTRAS', title: 'Pareamento Figura-Palavra', desc: 'Pareamento horizontal entre figuras e palavras escritas.', engine: 'MULTIMTS', subType: 'FIG_WORD_MM' },
    { id: 'EX_SEM_CAT', code: 'EX.9', level: 'EXTRAS', title: 'Categorização Semântica', desc: 'Agrupar palavras lidas conforme sua categoria semântica.', engine: 'MULTIMTS', subType: 'SEMANTIC_CAT_MM' },
    { id: 'EX_TYPO_GEN', code: 'EX.10', level: 'EXTRAS', title: 'Generalização Tipográfica', desc: 'Transferência de controle entre Bastão Maiúscula, imprensa minúscula e Cursiva.', engine: 'MULTIMTS', subType: 'TYPO_GEN_MM' }
];

/* ============================================================================
   VARIAÇÕES PADRÃO DOS MÓDULOS EDITÁVEIS (VAR 1 E VAR 2 — SANEADAS)
   ============================================================================ */
const DEFAULT_MODULE_VARIATIONS = {
    'E1_1': {
        editable: true,
        min: 3,
        max: 12,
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
    'E1_5': {
        editable: true,
        min: 3,
        max: 12,
        variations: {
            1: ['BOLA', 'GATO', 'MALA', 'PATO', 'SAPO', 'FACA'],
            2: ['SAPATO', 'CAVALO', 'PANELA', 'TOMATE', 'BONECA', 'JANELA']
        }
    },
    'E1_6': {
        editable: true,
        min: 3,
        max: 12,
        variations: {
            1: ['BOLA', 'GATO', 'PATO', 'SAPO', 'FACA', 'VACA'],
            2: ['SAPATO', 'CAVALO', 'PANELA', 'TOMATE', 'BONECA', 'BATATA']
        }
    },
    'E2_1': {
        editable: true,
        min: 3,
        max: 10,
        variations: {
            1: ['AI', 'EI', 'OI', 'UI', 'AU'],
            2: ['EU', 'OU', 'ÃO', 'AI', 'OI']
        }
    },
    'E2_2': {
        editable: true,
        min: 3,
        max: 12,
        variations: {
            1: ['FA', 'MA', 'LA', 'SA', 'VA', 'NA'],
            2: ['FE', 'MO', 'LU', 'SI', 'VO', 'NE']
        }
    },
    'E2_3': {
        editable: true,
        min: 3,
        max: 12,
        variations: {
            1: ['PA', 'BA', 'TA', 'DA', 'CA', 'GA'],
            2: ['PO', 'BU', 'TE', 'DI', 'CO', 'GU']
        }
    },
    'E2_4': {
        editable: true,
        min: 3,
        max: 12,
        variations: {
            1: ['BA', 'LA', 'MA', 'PA', 'SA', 'TA'],
            2: ['BO', 'LE', 'MI', 'PO', 'SU', 'TU']
        }
    },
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
   BANCOS AUXILIARES (RIMAS, ALITERAÇÃO, PARES MÍNIMOS, NARRATIVAS E WH)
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

function generateLogicalSentenceTrial() {
    const scenarios = [
        { sentence: 'O menino comeu o bolo na cozinha.', question: 'O que o menino comeu?', correct: 'O BOLO', distractors: ['A BOLA', 'O SAPATO', 'A MALA'] },
        { sentence: 'A menina chutou a bola no parque.', question: 'Onde a menina chutou a bola?', correct: 'NO PARQUE', distractors: ['NA CAMA', 'NO LAGO', 'NO TETO'] },
        { sentence: 'O gato bebeu o leite na sala.', question: 'Quem bebeu o leite?', correct: 'O GATO', distractors: ['O SAPO', 'O PATO', 'A VACA'] },
        { sentence: 'O pato nadou no lago azul.', question: 'Onde o pato nadou?', correct: 'NO LAGO', distractors: ['NA MESA', 'NA CAIXA', 'NO SOFÁ'] },
        { sentence: 'O sapo pulou na folha verde.', question: 'Quem pulou na folha?', correct: 'O SAPO', distractors: ['O LOBO', 'O RATO', 'O GALO'] }
    ];
    return scenarios[Math.floor(Math.random() * scenarios.length)];
}

/* ============================================================================
   ECONOMIA DE FICHAS E MANIFESTO PADRÃO DOS JOGOS ARCADE
   ============================================================================ */
const DEFAULT_TOKEN_STATE = {
    balance: 0,
    totalEarned: 0,
    rules: {
        enabled: true,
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
    { id: 'guardiao', title: 'Guardião', desc: 'Proteja a base desviando dos obstáculos.', entry: 'arcade/guardiao/index.html', cost: 3, durationSec: 60 }
];
