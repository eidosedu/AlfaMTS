/* ============================================================================
   ALFAMTS - BANCO DE DADOS CURRICULAR E LEXICAL (database.js — v4.3.0)
   6 EIXOS FUNCIONAIS • CICLO CAMILA • 4 GEARS • VERBOS (72 FORMAS)
   CATEGORIAS FUNCIONAIS (POSSE/ATRIBUTOS/ESPAÇO/NEGAÇÃO) • MICROFRASES
   WORD_BANK COM GÊNERO (M/F) • PSEUDOPALAVRAS • MANIFESTO OFFLINE COMPLETO
   ============================================================================ */

const vowels = ['A', 'E', 'I', 'O', 'U'];
const encounters = ['AI', 'EI', 'OI', 'UI', 'AU', 'EU', 'OU', 'ÃO'];
const extraModules = ['PSEUDOPALAVRAS', 'PALAVRAS'];

/* ============================================================================
   1. ARQUITETURA CURRICULAR: 6 EIXOS, 2 ROTAS, PERFIS EXPRESSIVOS E ATALHOS
   ============================================================================ */
const FUNCTIONAL_AXES = [
    {
        id: 'EIXO_BASE',
        num: 1,
        shortTitle: 'Base',
        title: 'Base & Requisitos',
        desc: 'Requisitos visuais, rastreio direcional, discriminação condicional e habilidades transversais.',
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
        desc: 'Silabário Cumulativo em 4 Gears com pivôs, treino opcional de palavras e decodificação recombinativa.',
        color: '#F59E0B'
    },
    {
        id: 'EIXO_PALAVRAS',
        num: 4,
        shortTitle: 'Palavras',
        title: 'Palavras & Equivalência',
        desc: 'Palavrário no Ciclo Camila, complexidades ortográficas, verbos cotidianos e categorias funcionais.',
        color: '#10B981'
    },
    {
        id: 'EIXO_FRASES',
        num: 5,
        shortTitle: 'Frases',
        title: 'Frases, Fluência & Sentido',
        desc: 'Fluência em texto conectado, segmentação, composição e compreensão oral e leitora.',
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
        desc: 'Inicia por Base & Requisitos + Palavrário Parte 1 (Ciclo Camila) antes da decodificação abstrata.',
        primaryAxes: ['EIXO_BASE', 'EIXO_PALAVRAS'],
        defaultQueue: ['E1_1', 'E1_5', 'CAM_1']
    },
    FONICA: {
        id: 'FONICA',
        title: 'Rota Fônica Sistemática',
        shortTitle: 'Fônica',
        desc: 'Inicia por Sons & Fonemas + Sílabas Gear 1, mantendo o Palavrário como suporte paralelo.',
        primaryAxes: ['EIXO_FONEMAS', 'EIXO_SILABAS'],
        defaultQueue: ['FA_A_1', 'VOGAIS', 'T']
    }
};

const EXPRESSIVE_PROFILES = {
    VOCAL_PADRAO: {
        id: 'VOCAL_PADRAO',
        title: 'Vocal Padrão',
        desc: 'Fluxo padrão com leitura oral e registro vocal direto.'
    },
    VOCAL_APRAXIA: {
        id: 'VOCAL_APRAXIA',
        title: 'Vocal com Apraxia',
        desc: 'Mantém leitura oral e adiciona marcação independente de inteligibilidade articulatória.'
    },
    NAO_VOCAL_CAA: {
        id: 'NAO_VOCAL_CAA',
        title: 'Não-Vocal / CAA',
        desc: 'Adapta etapas orais para seleção figura-palavra, associação auditiva ou confirmação CAA sem penalizar progressão.'
    }
};

const DEFAULT_FLUENCY_KEYMAP = {
    normal: '1',
    omission: '2',
    subInv: '3',
    selfCorr: '4',
    undo: 'Backspace',
    finish: 'Enter'
};

function getInitialUnlockedByRoute(entryRoute = 'FONICA') {
    const baseCommon = [
        'E1_1', 'E1_2', 'E1_4',
        'EX_SYL_COUNT', 'EX_RHYME',
        'VOGAIS', 'ENCONTROS',
        'PALAVRAS',
        'TU_ANIMAIS', 'TU_ALIMENTOS', 'TU_ESCOLA', 'TU_CASA_NAT'
    ];
    if (entryRoute === 'EQUIVALENCIA') {
        return [...new Set([
            ...baseCommon,
            'E1_5', 'CAM_1'
        ])];
    }
    return [...new Set([
        ...baseCommon,
        'FA_A_1', 'FA_I_1', 'FA_O_1', 'FA_E_1', 'FA_U_1', 'FA_CHK_1',
        'E2_PHON_ID', 'T', 'CAM_1'
    ])];
}

/* ============================================================================
   2. ÁUDIOS FONÊMICOS, LISTA COMPLETA DE SÍLABAS (.OGG) E RESOLVEDOR SEM 404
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

const SYLLABLES_AUDIO_LIST = [
    // Vogais e encontros iniciais (23)
    "a-1", "a-3", "e-1", "e-2", "e-3", "i", "i-3", "o-1", "o-2", "o-3", "u", "u-3",
    "ai", "ui", "au", "ou", "ao", "ei-1", "ei-2", "oi-1", "oi-2", "eu-1", "eu-2",
    // CV (110)
    "ba", "be-1", "be-2", "bi", "bo-1", "bo-2", "bu",
    "ca", "ce-1", "ce-2", "ci", "co-1", "co-2", "cu",
    "da", "de-1", "de-2", "di", "do-1", "do-2", "du",
    "fa", "fe-1", "fe-2", "fi", "fo-1", "fo-2", "fu",
    "ga", "ge-1", "ge-2", "gi", "go-1", "go-2", "gu",
    "ja", "je-1", "je-2", "ji", "jo-1", "jo-2", "ju",
    "la", "le-1", "le-2", "li", "lo-1", "lo-2", "lu",
    "ma", "me-1", "me-2", "mi", "mo-1", "mo-2", "mu",
    "na", "ne-1", "ne-2", "ni", "no-1", "no-2", "nu",
    "pa", "pe-1", "pe-2", "pi", "po-1", "po-2", "pu",
    "qua", "que-1", "que-2", "qui", "quo-2",
    "ra", "re-1", "re-2", "ri", "ro-1", "ro-2", "ru",
    "sa", "se-1", "se-2", "si", "so-1", "so-2", "su",
    "ta", "te-1", "te-2", "ti", "to-1", "to-2", "tu",
    "va", "ve-1", "ve-2", "vi", "vo-1", "vo-2", "vu",
    "xa", "xe-1", "xe-2", "xi", "xo-1", "xo-2", "xu",
    "za", "ze-1", "ze-2", "zi", "zo-1", "zo-2", "zu",
    // CVC em R (79)
    "ar", "ur",
    "tar", "ter-1", "ter-2", "tir", "tor-1", "tor-2", "tur",
    "mar", "mer-1", "mer-2", "mir", "mor-1", "mor-2", "mur",
    "bar", "ber-1", "ber-2", "bir", "bor-1", "bor-2", "bur",
    "par", "per-1", "per-2", "pir", "por-1", "por-2", "pur",
    "rar", "rer-1", "rer-2", "rir", "ror-1", "ror-2", "rur",
    "far", "fer-1", "fer-2", "fir", "for-1", "for-2", "fur",
    "car", "cer-1", "cer-2", "cir", "cor-1", "cor-2", "cur",
    "gar", "ger-1", "ger-2", "gir", "gor-1", "gor-2", "gur",
    "dar", "der-1", "der-2", "dir", "dor-1", "dor-2", "dur",
    "sar", "ser-1", "ser-2", "sir", "sor-1", "sor-2", "sur",
    "jar", "jer-1", "jer-2", "jir", "jor-1", "jor-2", "jur",
    "lar", "ler-1", "ler-2", "lir", "lor-1", "lor-2", "lur",
    // CVC em L (78)
    "al",
    "tal", "tel-1", "tel-2", "til", "tol-1", "tol-2", "tul",
    "mal", "mel-1", "mel-2", "mil", "mol-1", "mol-2", "mul",
    "bal", "bel-1", "bel-2", "bil", "bol-1", "bol-2", "bul",
    "pal", "pel-1", "pel-2", "pil", "pol-1", "pol-2", "pul",
    "ral", "rel-1", "rel-2", "ril", "rol-1", "rol-2", "rul",
    "fal", "fel-1", "fel-2", "fil", "fol-1", "fol-2", "ful",
    "cal", "cel-1", "cel-2", "cil", "col-1", "col-2", "cul",
    "gal", "gel-1", "gel-2", "gil", "gol-1", "gol-2", "gul",
    "dal", "del-1", "del-2", "dil", "dol-1", "dol-2", "dul",
    "sal", "sel-1", "sel-2", "sil", "sol-1", "sol-2", "sul",
    "jal", "jel-1", "jel-2", "jil", "jol-1", "jol-2", "jul",
    "lal", "lel-1", "lel-2", "lil", "lol-1", "lol-2", "lul",
    // CVC Nasal (60)
    "tan", "ten", "tin", "ton", "tun",
    "ban", "ben", "bin", "bon", "bun",
    "pan", "pen", "pin", "pon", "pun",
    "man", "men", "min", "mon", "mun",
    "lan", "len", "lin", "lon", "lun",
    "fan", "fen", "fin", "fon", "fun",
    "dan", "den", "din", "don", "dun",
    "nan", "nen", "nin", "non", "nun",
    "can", "cen", "cin", "con", "cun",
    "gan", "gen", "gin", "gon", "gun",
    "van", "ven", "vin", "von", "vun",
    "ran", "ren", "rin", "ron", "run",
    "jan", "jen", "jin", "jon", "jun",
    "san", "sen", "sin", "son", "sun",
    // CVC em S (88)
    "es-1", "es-2", "os-1", "os-2",
    "tas", "tes-1", "tes-2", "tis", "tos-1", "tos-2", "tus",
    "bas", "bes-1", "bes-2", "bis", "bos-1", "bos-2", "bus",
    "pas", "pes-1", "pes-2", "pis", "pos-1", "pos-2", "pus",
    "mas", "mes-1", "mes-2", "mis", "mos-1", "mos-2", "mus",
    "las", "les-1", "les-2", "lis", "los-1", "los-2", "lus",
    "fas", "fes-1", "fes-2", "fis", "fos-1", "fos-2", "fus",
    "das", "des-1", "des-2", "dis", "dos-1", "dos-2", "dus",
    "nas", "nes-1", "nes-2", "nis", "nos-1", "nos-2", "nus",
    "cas", "ces-1", "ces-2", "cis", "cos-1", "cos-2", "cus",
    "gas", "ges-1", "ges-2", "gis", "gos-1", "gos-2", "gus",
    "vas", "ves-1", "ves-2", "vis", "vos-1", "vos-2", "vus",
    "ras", "res-1", "res-2", "ris", "ros-1", "ros-2", "rus",
    "jas", "jes-1", "jes-2", "jis", "jos-1", "jos-2", "jus",
    "sas", "ses-1", "ses-2", "sis", "sos-1", "sos-2", "sus",
    // CCV (84)
    "bra", "bre-1", "bre-2", "bri", "bro-1", "bro-2", "bru",
    "cra", "cre-1", "cre-2", "cri", "cro-1", "cro-2", "cru",
    "dra", "dre-1", "dre-2", "dri", "dro-1", "dro-2", "dru",
    "fra", "fre-1", "fre-2", "fri", "fro-1", "fro-2", "fru",
    "gra", "gre-1", "gre-2", "gri", "gro-1", "gro-2", "gru",
    "pra", "pre-1", "pre-2", "pri", "pro-1", "pro-2", "pru",
    "tra", "tre-1", "tre-2", "tri", "tro-1", "tro-2", "tru",
    "vra", "vre-1", "vre-2", "vri", "vro-1", "vro-2", "vru",
    "bla", "ble-1", "ble-2", "bli", "blo-1", "blo-2", "blu",
    "cla", "cle-1", "cle-2", "cli", "clo-1", "clo-2", "clu",
    "fla", "fle-1", "fle-2", "fli", "flo-1", "flo-2", "flu",
    "gla", "gle-1", "gle-2", "gli", "glo-1", "glo-2", "glu",
    "pla", "ple-1", "ple-2", "pli", "plo-1", "plo-2", "plu",
    "tla", "tle-1", "tle-2", "tli", "tlo-1", "tlo-2", "tlu",
    // CCVC finais (21)
    "bras", "pras", "tras", "fran", "plan", "tren", "flor",
    "cron", "blon", "plas", "trin", "tron", "prin", "brin",
    "bran", "blin", "cris", "cros", "gran", "fron", "dren",
    // Dígrafos + GU finais (25)
    "cha", "che-1", "che-2", "chi", "cho-1", "cho-2", "chu",
    "lha", "lhe-1", "lhe-2", "lhi", "lho-1", "lho-2", "lhu",
    "nha", "nhe-1", "nhe-2", "nhi", "nho-1", "nho-2", "nhu",
    "gue-1", "gue-2", "gui", "guar"
];
const SYLLABLES_AUDIO_SET = new Set(SYLLABLES_AUDIO_LIST);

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

    if (!SYLLABLES_AUDIO_SET.has(slug) && /[aeiou]m$/.test(slug)) {
        slug = slug.replace(/m$/, 'n');
    }

    if (SYLLABLES_AUDIO_SET.has(`${slug}-${effHint}`)) {
        return `assets/audio/silabas/${slug}-${effHint}.ogg`;
    }
    if (SYLLABLES_AUDIO_SET.has(slug)) {
        return `assets/audio/silabas/${slug}.ogg`;
    }
    if (SYLLABLES_AUDIO_SET.has(`${slug}-1`)) {
        return `assets/audio/silabas/${slug}-1.ogg`;
    }
    if (SYLLABLES_AUDIO_SET.has(`${slug}-2`)) {
        return `assets/audio/silabas/${slug}-2.ogg`;
    }
    return null;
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
   3. CLASSIFICADOR, TRANSCRITOR FONÊMICO, ELKONIN E GÊNERO GRAMATICAL (M/F)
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
                             (ch === 'U' && /[AÁEÉÊOÓÔUÃÕ]/.test(prev)) ||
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

const FEMININE_NOUN_EXCEPTIONS = new Set([
    'MÃO', 'FLOR', 'NUVEM', 'CHAVE', 'REDE', 'NOITE', 'TARDE', 'PÁSCOA',
    'ÁRVORE', 'PONTE', 'FONTE', 'COLHER', 'CARNE', 'TORNEIRA', 'GARAGEM', 'MENSAGEM',
    'DRENAGEM', 'VAGEM', 'PAZ', 'CRUZ', 'LUZ', 'CLASSE', 'FRENTE', 'GENTE', 'LENTE',
    'SERPENTE', 'ALFACE', 'COUVE', 'PAREDE', 'SALA', 'MESA', 'BOLA', 'MEIA', 'CASA',
    'CAIXA', 'BOTA', 'LUVA', 'FITA', 'ROUPA', 'SACOLA', 'CAMISA', 'MOCHILA', 'ESCOLA',
    'PANELA', 'JANELA', 'BONECA', 'CANECA', 'PERA', 'UVA', 'MAÇÃ', 'BANANA', 'SALADA',
    'BATATA', 'CEBOLA', 'CENOURA', 'ABÓBORA', 'MANGA', 'TORTA', 'BOLSA', 'PORTA', 'CARTA',
    'CORDA', 'CALÇA', 'CARTEIRA', 'GARRAFA', 'SERRA', 'JARRA', 'TINTA', 'TAMPA', 'TESTA',
    'PASTA', 'MANTA', 'MANGUEIRA', 'LENTILHA', 'LESMA', 'LANTERNA', 'LISTA', 'FESTA',
    'FAZENDA', 'CONCHA', 'COSTELA', 'GENGIVA', 'VASSOURA', 'VESPA', 'VISTA', 'RAMPA',
    'ROSCA', 'RENDA', 'JANGADA', 'ESCOVA', 'ESCADA', 'PLANTA', 'PLACA', 'PRINCESA',
    'PRATELEIRA', 'PROVA', 'BRUXA', 'BLUSA', 'FRUTA', 'GRAVATA', 'FLAUTA', 'FRIGIDEIRA',
    'FLECHA', 'COBRA', 'CRIANÇA', 'CROSTA', 'GRADE', 'GRUTA', 'DROGARIA', 'ZEBRA', 'PEDRA',
    'ABELHA', 'CHUVA', 'GALINHA', 'FOLHA', 'ILHA', 'GUITARRA', 'VACA', 'FOCA', 'CORUJA',
    'RAPOSA', 'OVELHA', 'JOANINHA', 'GIRAFA', 'TARTARUGA', 'BORBOLETA', 'FORMIGA',
    'SARDINHA', 'PANTERA', 'PULGA', 'JIBOIA', 'MULA', 'LATA', 'MALA', 'FACA', 'PIPA',
    'VELA', 'LUA', 'RUA', 'TEIA', 'LAMA', 'TELA', 'MOLA', 'RODA', 'GOTA', 'NEVE', 'NAVE',
    'VILA', 'FILA', 'FADA', 'PIA', 'XÍCARA', 'BUZINA', 'ROSA', 'BOCA', 'GEMA', 'PETECA',
    'MULETA', 'FAMÍLIA', 'MENINA', 'TIA', 'CAMA', 'BORRACHA', 'CANETA', 'RÉGUA', 'COLA',
    'MOEDA', 'CANOA', 'SEDA', 'SOPA', 'ÁGUA'
]);

const MASCULINE_NOUN_EXCEPTIONS = new Set([
    'SOFÁ', 'PIJAMA', 'DIA', 'MAPA', 'PLANETA', 'FANTASMA', 'CLIMA', 'COMETA', 'PROBLEMA',
    'SISTEMA', 'TEMA', 'PÃO', 'LEÃO', 'LIMÃO', 'MELÃO', 'AVIÃO', 'VIOLÃO', 'BALÃO',
    'FALCÃO', 'DRAGÃO', 'FURACÃO', 'FURGÃO', 'GALPÃO', 'BALCÃO', 'SALMÃO', 'CÃO',
    'SAPATO', 'PRATO', 'COPO', 'SUCO', 'BOLO', 'CARRO', 'DADO', 'GATO', 'PATO', 'SAPO',
    'RATO', 'LOBO', 'TATU', 'GALO', 'CAVALO', 'MACACO', 'TUCANO', 'COELHO', 'CAMELO',
    'PEIXE', 'LEITE', 'OVO', 'CAJU', 'FIGO', 'TOMATE', 'PEPINO', 'DOCE', 'QUEIJO', 'QUIABO',
    'MILHO', 'BRÓCOLIS', 'BRIGADEIRO', 'BISCOITO', 'PUDIM', 'MORANGO', 'LANCHE', 'CUSCUZ',
    'JANTAR', 'SORVETE', 'CREME', 'MEL', 'SAL', 'AZEITE', 'TREM', 'TRATOR', 'BARCO', 'NAVIO',
    'FOGUETE', 'LIVRO', 'CADERNO', 'LÁPIS', 'ESTOJO', 'PAPEL', 'QUADRO', 'GLOBO', 'BLOCO',
    'CESTO', 'BALDE', 'MARTELO', 'GARFO', 'FAROL', 'TAMBOR', 'PENTE', 'CINTO', 'TÊNIS',
    'BANCO', 'TANQUE', 'DISCO', 'PREGO', 'BRINCO', 'BRINQUEDO', 'PRESENTE', 'TROFÉU',
    'TRAVESSEIRO', 'TRONCO', 'TRICICLO', 'RELÓGIO', 'TELEFONE', 'SABONETE', 'PIRULITO',
    'TAPETE', 'CABIDE', 'TIJOLO', 'DOMINÓ', 'PIANO', 'VASO', 'BULE', 'POTE', 'SINO', 'FOGO',
    'MATO', 'LAGO', 'SOL', 'MAR', 'VENTO', 'MUNDO', 'MONTE', 'CAMPO', 'PARQUE', 'CASTELO',
    'JARDIM', 'NINHO', 'OSSO', 'DEDO', 'PÉ', 'OLHO', 'ROSTO', 'DENTE', 'BICO', 'GELO',
    'AQUÁRIO', 'LEQUE', 'CAQUI', 'TÁXI', 'LAÇO', 'PALHAÇO', 'EXAME', 'URSO', 'POLVO',
    'PORCO', 'CORVO', 'CARACOL', 'GOLFINHO', 'PÁSSARO', 'PINGUIM', 'POMBO', 'ELEFANTE',
    'CANGURU', 'GANSO', 'GAMBÁ', 'ESQUILO', 'CROCODILO', 'GRILO', 'FLAMINGO', 'TIGRE',
    'CACHORRO', 'JACARÉ', 'MENINO', 'TIO', 'REI', 'BEBÊ', 'PARDAL', 'MORCEGO'
]);

function inferNounGender(rawWord, cat = 'OBJETO') {
    const clean = String(rawWord || '').replace(/-/g, '').trim().toUpperCase();
    if (!clean) return 'M';
    if (FEMININE_NOUN_EXCEPTIONS.has(clean)) return 'F';
    if (MASCULINE_NOUN_EXCEPTIONS.has(clean)) return 'M';
    if (cat === 'AÇÃO') return 'M';
    if (/(A|Ã|ADE|AGEM|ÇÃO|SÃO)$/.test(clean) && !/(MA|TA|PA)$/.test(clean)) return 'F';
    return 'M';
}

function getWordGender(rawWord) {
    const clean = String(rawWord || '').replace(/-/g, '').trim().toUpperCase();
    if (WORD_BANK[clean] && WORD_BANK[clean].gender) return WORD_BANK[clean].gender;
    return inferNounGender(clean);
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
        gender: inferNounGender(word, cat),
        img: `assets/img/palavras/${toCleanWordSlug(word)}.webp`,
        struct: compatStruct
    };
}

/* ============================================================================
   4. WORD_BANK MULTIDIMENSIONAL (~490 ENTRADAS) + VERBOS + CATEGORIAS FUNCIONAIS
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

// 4.1 Base Infantil Alta Familiaridade (com subCat para Unidades Temáticas)
registerBankWords([
    ['BO-LA', 'OBJETO', 1, 'COTIDIANO'], ['GA-TO', 'ANIMAL', 1, 'DOMESTICO'], ['BO-LO', 'COMIDA', 1, 'PRATO_BEBIDA'],
    ['SA-PO', 'ANIMAL', 1, 'SELVAGEM'], ['FA-CA', 'OBJETO', 1, 'COTIDIANO'], ['MA-LA', 'OBJETO', 1, 'COTIDIANO'],
    ['PA-TO', 'ANIMAL', 1, 'DOMESTICO'], ['VA-CA', 'ANIMAL', 1, 'DOMESTICO'], ['DA-DO', 'OBJETO', 1, 'ESCOLAR'],
    ['CA-SA', 'LUGAR', 1, 'CASA_LUGAR'], ['CA-MA', 'OBJETO', 1, 'COTIDIANO'], ['CO-PO', 'OBJETO', 1, 'COTIDIANO'],
    ['RA-TO', 'ANIMAL', 1, 'SELVAGEM'], ['RO-DA', 'OBJETO', 1, 'COTIDIANO'], ['RE-DE', 'OBJETO', 1, 'COTIDIANO'],
    ['RU-A', 'LUGAR', 1, 'CASA_LUGAR'], ['REI', 'PESSOA', 1], ['ROU-PA', 'OBJETO', 1, 'COTIDIANO'],
    ['TA-TU', 'ANIMAL', 1, 'SELVAGEM'], ['TE-TO', 'LUGAR', 1, 'CASA_LUGAR'], ['TI-A', 'PESSOA', 1],
    ['TI-O', 'PESSOA', 1], ['TEI-A', 'NATUREZA', 1, 'NATUREZA_CLIMA'], ['TU-DO', 'OBJETO', 2],
    ['LA-TA', 'OBJETO', 1, 'COTIDIANO'], ['LU-TA', 'AÇÃO', 2], ['TE-LA', 'OBJETO', 1, 'ESCOLAR'],
    ['LU-A', 'NATUREZA', 1, 'NATUREZA_CLIMA'], ['LEI-TE', 'COMIDA', 1, 'PRATO_BEBIDA'], ['LO-TE', 'LUGAR', 2, 'CASA_LUGAR'],
    ['MA-TO', 'NATUREZA', 1, 'NATUREZA_CLIMA'], ['MO-LA', 'OBJETO', 1, 'COTIDIANO'], ['TO-MA-TE', 'COMIDA', 1, 'FRUTA_VEGETAL'],
    ['MU-LE-TA', 'OBJETO', 2, 'COTIDIANO'], ['LA-MA', 'NATUREZA', 1, 'NATUREZA_CLIMA'], ['FI-TA', 'OBJETO', 1, 'ESCOLAR'],
    ['FO-GO', 'NATUREZA', 1, 'NATUREZA_CLIMA'], ['FA-MÍ-LIA', 'PESSOA', 1], ['FA-LA', 'AÇÃO', 1],
    ['FO-FO', 'OBJETO', 1], ['FO-CA', 'ANIMAL', 1, 'SELVAGEM'], ['BO-TA', 'OBJETO', 1, 'COTIDIANO'],
    ['BU-LE', 'OBJETO', 2, 'COTIDIANO'], ['LO-BO', 'ANIMAL', 1, 'SELVAGEM'], ['BE-BÊ', 'PESSOA', 1],
    ['PI-PA', 'OBJETO', 1, 'COTIDIANO'], ['PA-NE-LA', 'OBJETO', 1, 'COTIDIANO'], ['PE-TE-CA', 'OBJETO', 1, 'COTIDIANO'],
    ['PO-TE', 'OBJETO', 1, 'COTIDIANO'], ['PÉ', 'CORPO', 1], ['NA-VI-O', 'OBJETO', 1, 'COTIDIANO'],
    ['BO-NE-CA', 'OBJETO', 1, 'COTIDIANO'], ['CA-NE-CA', 'OBJETO', 1, 'COTIDIANO'], ['ME-NI-NO', 'PESSOA', 1],
    ['ME-NI-NA', 'PESSOA', 1], ['VE-LA', 'OBJETO', 1, 'COTIDIANO'], ['LU-VA', 'OBJETO', 1, 'COTIDIANO'],
    ['VI-O-LÃO', 'OBJETO', 1, 'COTIDIANO'], ['O-VO', 'COMIDA', 1, 'PRATO_BEBIDA'], ['A-VI-ÃO', 'OBJETO', 1, 'COTIDIANO'],
    ['SU-CO', 'COMIDA', 1, 'PRATO_BEBIDA'], ['SO-FÁ', 'OBJETO', 1, 'COTIDIANO'], ['SA-LA-DA', 'COMIDA', 1, 'FRUTA_VEGETAL'],
    ['SA-PA-TO', 'OBJETO', 1, 'COTIDIANO'], ['SI-NO', 'OBJETO', 1, 'ESCOLAR'], ['DE-DO', 'CORPO', 1],
    ['CA-BI-DE', 'OBJETO', 1, 'COTIDIANO'], ['DO-CE', 'COMIDA', 1, 'PRATO_BEBIDA'], ['DI-A', 'NATUREZA', 1, 'NATUREZA_CLIMA'],
    ['JA-CA-RÉ', 'ANIMAL', 1, 'SELVAGEM'], ['JA-NE-LA', 'OBJETO', 1, 'COTIDIANO'], ['TI-JO-LO', 'OBJETO', 1, 'COTIDIANO'],
    ['CA-JU', 'COMIDA', 1, 'FRUTA_VEGETAL'], ['JO-GO', 'OBJETO', 1, 'ESCOLAR'], ['JI-BOI-A', 'ANIMAL', 2, 'SELVAGEM'],
    ['LI-XO', 'OBJETO', 1, 'COTIDIANO'], ['XÍ-CA-RA', 'OBJETO', 1, 'COTIDIANO'], ['XA-LE', 'OBJETO', 2, 'COTIDIANO'],
    ['A-BA-CA-XI', 'COMIDA', 1, 'FRUTA_VEGETAL'], ['CAI-XA', 'OBJETO', 1, 'ESCOLAR'], ['PEI-XE', 'ANIMAL', 1, 'SELVAGEM'],
    ['ZE-RO', 'OBJETO', 1, 'ESCOLAR'], ['BU-ZI-NA', 'OBJETO', 1, 'COTIDIANO'], ['A-ZEI-TE', 'COMIDA', 2, 'PRATO_BEBIDA'],
    ['DEZ', 'OBJETO', 1, 'ESCOLAR'], ['PAZ', 'NATUREZA', 2, 'NATUREZA_CLIMA'], ['CA-VA-LO', 'ANIMAL', 1, 'DOMESTICO'],
    ['MA-CA-CO', 'ANIMAL', 1, 'SELVAGEM'], ['TU-CA-NO', 'ANIMAL', 1, 'SELVAGEM'], ['GA-LO', 'ANIMAL', 1, 'DOMESTICO'],
    ['GO-TA', 'NATUREZA', 1, 'NATUREZA_CLIMA'], ['LA-GO', 'NATUREZA', 1, 'NATUREZA_CLIMA'], ['FI-GO', 'COMIDA', 2, 'FRUTA_VEGETAL'],
    ['CA-QUI', 'COMIDA', 2, 'FRUTA_VEGETAL'], ['TA-PE-TE', 'OBJETO', 1, 'COTIDIANO'], ['BA-TA-TA', 'COMIDA', 1, 'FRUTA_VEGETAL'],
    ['MÃO', 'CORPO', 1], ['PÃO', 'COMIDA', 1, 'PRATO_BEBIDA'], ['LE-ÃO', 'ANIMAL', 1, 'SELVAGEM'],
    ['LI-MÃO', 'COMIDA', 1, 'FRUTA_VEGETAL'], ['MEI-A', 'OBJETO', 1, 'COTIDIANO'], ['ME-LÃO', 'COMIDA', 1, 'FRUTA_VEGETAL'],
    ['MA-ÇÃ', 'COMIDA', 1, 'FRUTA_VEGETAL'], ['LA-ÇO', 'OBJETO', 1, 'COTIDIANO'], ['GE-LO', 'NATUREZA', 1, 'NATUREZA_CLIMA'],
    ['GI-RA-FA', 'ANIMAL', 1, 'SELVAGEM'], ['CE-BO-LA', 'COMIDA', 1, 'FRUTA_VEGETAL'], ['RE-LÓ-GIO', 'OBJETO', 1, 'COTIDIANO'],
    ['TÁ-XI', 'OBJETO', 2, 'COTIDIANO'], ['RO-SA', 'NATUREZA', 1, 'NATUREZA_CLIMA'], ['BA-NA-NA', 'COMIDA', 1, 'FRUTA_VEGETAL'],
    ['ME-SA', 'OBJETO', 1, 'ESCOLAR'], ['BO-CA', 'CORPO', 1], ['BI-CO', 'CORPO', 1],
    ['FA-DA', 'PESSOA', 1], ['FI-LA', 'OBJETO', 1, 'ESCOLAR'], ['VI-LA', 'LUGAR', 2, 'CASA_LUGAR'],
    ['U-VA', 'COMIDA', 1, 'FRUTA_VEGETAL'], ['PI-A', 'OBJETO', 1, 'COTIDIANO'], ['CE-NOU-RA', 'COMIDA', 1, 'FRUTA_VEGETAL'],
    ['GE-MA', 'COMIDA', 2, 'PRATO_BEBIDA'], ['PA-LHA-ÇO', 'PESSOA', 1], ['E-XA-ME', 'OBJETO', 2, 'ESCOLAR'],
    ['NA-VE', 'OBJETO', 1, 'COTIDIANO'], ['NO-VE', 'OBJETO', 1, 'ESCOLAR'], ['DO-MI-NÓ', 'OBJETO', 1, 'ESCOLAR'],
    ['ZU-NI-DO', 'NATUREZA', 3, 'NATUREZA_CLIMA'], ['A-ZUL', 'OBJETO', 1, 'ESCOLAR'], ['BO-TE', 'OBJETO', 2, 'COTIDIANO'],
    ['VA-SO', 'OBJETO', 1, 'COTIDIANO'], ['PI-A-NO', 'OBJETO', 1, 'COTIDIANO'], ['NE-VE', 'NATUREZA', 1, 'NATUREZA_CLIMA'],
    // Vocabulário escolar essencial (Eixo 6)
    ['ES-CO-LA', 'LUGAR', 1, 'CASA_LUGAR'], ['CA-DER-NO', 'OBJETO', 1, 'ESCOLAR'],
    ['MO-CHI-LA', 'OBJETO', 1, 'ESCOLAR'], ['RÉ-GUA', 'OBJETO', 1, 'ESCOLAR'],
    ['BO-RRA-CHA', 'OBJETO', 1, 'ESCOLAR'], ['CA-NE-TA', 'OBJETO', 1, 'ESCOLAR'],
    ['SA-LA', 'LUGAR', 1, 'CASA_LUGAR'], ['PA-PEL', 'OBJETO', 1, 'ESCOLAR'],
    ['MA-PA', 'OBJETO', 1, 'ESCOLAR'], ['CO-LA', 'OBJETO', 1, 'ESCOLAR']
], 1, 'OBJETO');

// 4.1b Expansão lexical contextual (v4.1.0 + v4.3.0 — zero repetição entre módulos)
registerBankWords([
    ['PE-RA', 'COMIDA', 1, 'FRUTA_VEGETAL'],
    ['SO-PA', 'COMIDA', 1, 'PRATO_BEBIDA'],
    ['Á-GUA', 'COMIDA', 1, 'PRATO_BEBIDA'],
    ['CA-MI-SA', 'OBJETO', 1, 'COTIDIANO'],
    ['SA-CO-LA', 'OBJETO', 1, 'COTIDIANO'],
    ['SA-BO-NE-TE', 'OBJETO', 1, 'COTIDIANO'],
    ['PI-RU-LI-TO', 'COMIDA', 1, 'PRATO_BEBIDA'],
    ['TE-LE-FO-NE', 'OBJETO', 1, 'COTIDIANO'],
    ['CO-RU-JA', 'ANIMAL', 1, 'SELVAGEM'],
    ['RA-PO-SA', 'ANIMAL', 1, 'SELVAGEM'],
    ['CA-ME-LO', 'ANIMAL', 1, 'SELVAGEM'],
    ['PE-PI-NO', 'COMIDA', 1, 'FRUTA_VEGETAL'],
    ['O-VE-LHA', 'ANIMAL', 1, 'DOMESTICO'],
    ['CO-E-LHO', 'ANIMAL', 1, 'DOMESTICO'],
    ['JO-A-NI-NHA', 'ANIMAL', 1, 'SELVAGEM'],
    ['A-BÓ-BO-RA', 'COMIDA', 1, 'FRUTA_VEGETAL'],
    ['NOI-TE', 'NATUREZA', 1, 'NATUREZA_CLIMA'],
    ['BA-LÃO', 'OBJETO', 1, 'COTIDIANO'],
    ['CA-NO-A', 'OBJETO', 1, 'COTIDIANO'],
    ['MO-E-DA', 'OBJETO', 1, 'COTIDIANO'],
    ['PI-JA-MA', 'OBJETO', 1, 'COTIDIANO']
], 1, 'OBJETO');

// 4.1c Banco de Verbos Cotidianos (36 infinitivos + 36 flexões -> 36 tiras .webp)
const VERB_STRIPS_DB = {};

const VERB_MODULES_MATRIX = [
    // E4_V1 — Alimentação e Higiene
    { modId: 'E4_V1', slug: 'comer',   v1: 'CO-MER',   v2: 'CO-ME',      tense: 'PRESENTE' },
    { modId: 'E4_V1', slug: 'beber',   v1: 'BE-BER',   v2: 'BE-BE',      tense: 'PRESENTE' },
    { modId: 'E4_V1', slug: 'lavar',   v1: 'LA-VAR',   v2: 'LA-VOU',     tense: 'PASSADO' },
    { modId: 'E4_V1', slug: 'secar',   v1: 'SE-CAR',   v2: 'SE-COU',     tense: 'PASSADO' },
    { modId: 'E4_V1', slug: 'dormir',  v1: 'DOR-MIR',  v2: 'DOR-MI-RÁ',  tense: 'FUTURO' },
    { modId: 'E4_V1', slug: 'limpar',  v1: 'LIM-PAR',  v2: 'LIM-PA-RÁ',  tense: 'FUTURO' },
    // E4_V2 — Corpo e Deslocamento
    { modId: 'E4_V2', slug: 'andar',   v1: 'AN-DAR',   v2: 'AN-DA',      tense: 'PRESENTE' },
    { modId: 'E4_V2', slug: 'correr',  v1: 'COR-RER',  v2: 'COR-RE',     tense: 'PRESENTE' },
    { modId: 'E4_V2', slug: 'pular',   v1: 'PU-LAR',   v2: 'PU-LOU',     tense: 'PASSADO' },
    { modId: 'E4_V2', slug: 'cair',    v1: 'CA-IR',    v2: 'CA-IU',      tense: 'PASSADO' },
    { modId: 'E4_V2', slug: 'subir',   v1: 'SU-BIR',   v2: 'SU-BI-RÁ',   tense: 'FUTURO' },
    { modId: 'E4_V2', slug: 'descer',  v1: 'DES-CER',  v2: 'DES-CE-RÁ',  tense: 'FUTURO' },
    // E4_V3 — Ações com Objetos
    { modId: 'E4_V3', slug: 'abrir',   v1: 'A-BRIR',   v2: 'A-BRE',      tense: 'PRESENTE' },
    { modId: 'E4_V3', slug: 'fechar',  v1: 'FE-CHAR',  v2: 'FE-CHA',     tense: 'PRESENTE' },
    { modId: 'E4_V3', slug: 'pegar',   v1: 'PE-GAR',   v2: 'PE-GOU',     tense: 'PASSADO' },
    { modId: 'E4_V3', slug: 'soltar',  v1: 'SOL-TAR',  v2: 'SOL-TOU',    tense: 'PASSADO' },
    { modId: 'E4_V3', slug: 'puxar',   v1: 'PU-XAR',   v2: 'PU-XA-RÁ',   tense: 'FUTURO' },
    { modId: 'E4_V3', slug: 'rolar',   v1: 'RO-LAR',   v2: 'RO-LA-RÁ',   tense: 'FUTURO' },
    // E4_V4 — Brincadeira e Movimento
    { modId: 'E4_V4', slug: 'jogar',   v1: 'JO-GAR',   v2: 'JO-GA',      tense: 'PRESENTE' },
    { modId: 'E4_V4', slug: 'chutar',  v1: 'CHU-TAR',  v2: 'CHU-TA',     tense: 'PRESENTE' },
    { modId: 'E4_V4', slug: 'dancar',  v1: 'DAN-ÇAR',  v2: 'DAN-ÇOU',    tense: 'PASSADO' },
    { modId: 'E4_V4', slug: 'cantar',  v1: 'CAN-TAR',  v2: 'CAN-TOU',    tense: 'PASSADO' },
    { modId: 'E4_V4', slug: 'brincar', v1: 'BRIN-CAR', v2: 'BRIN-CA-RÁ', tense: 'FUTURO' },
    { modId: 'E4_V4', slug: 'tocar',   v1: 'TO-CAR',   v2: 'TO-CA-RÁ',   tense: 'FUTURO' },
    // E4_V5 — Rotina Escolar
    { modId: 'E4_V5', slug: 'ler',     v1: 'LER',      v2: 'LÊ',         tense: 'PRESENTE' },
    { modId: 'E4_V5', slug: 'pintar',  v1: 'PIN-TAR',  v2: 'PIN-TA',     tense: 'PRESENTE' },
    { modId: 'E4_V5', slug: 'cortar',  v1: 'COR-TAR',  v2: 'COR-TOU',    tense: 'PASSADO' },
    { modId: 'E4_V5', slug: 'colar',   v1: 'CO-LAR',   v2: 'CO-LOU',     tense: 'PASSADO' },
    { modId: 'E4_V5', slug: 'montar',  v1: 'MON-TAR',  v2: 'MON-TA-RÁ',  tense: 'FUTURO' },
    { modId: 'E4_V5', slug: 'tirar',   v1: 'TI-RAR',   v2: 'TI-RA-RÁ',   tense: 'FUTURO' },
    // E4_V6 — Interação e Postura
    { modId: 'E4_V6', slug: 'sentar',  v1: 'SEN-TAR',  v2: 'SEN-TA',     tense: 'PRESENTE' },
    { modId: 'E4_V6', slug: 'parar',   v1: 'PA-RAR',   v2: 'PA-RA',      tense: 'PRESENTE' },
    { modId: 'E4_V6', slug: 'olhar',   v1: 'O-LHAR',   v2: 'O-LHOU',     tense: 'PASSADO' },
    { modId: 'E4_V6', slug: 'beijar',  v1: 'BEI-JAR',  v2: 'BEI-JOU',    tense: 'PASSADO' },
    { modId: 'E4_V6', slug: 'chorar',  v1: 'CHO-RAR',  v2: 'CHO-RA-RÁ',  tense: 'FUTURO' },
    { modId: 'E4_V6', slug: 'falar',   v1: 'FA-LAR',   v2: 'FA-LA-RÁ',   tense: 'FUTURO' }
];

(function registerAllVerbStrips() {
    VERB_MODULES_MATRIX.forEach(item => {
        const stripPath = `assets/img/verbos/${item.slug}-strip.webp`;
        const baseClean = item.v1.replace(/-/g, '').toUpperCase();

        [
            { raw: item.v1, tense: 'INFINITIVO' },
            { raw: item.v2, tense: item.tense }
        ].forEach(form => {
            const entry = buildAuditedWordEntry(form.raw, 'AÇÃO', 1, 'VERBO_COTIDIANO');
            if (!entry) return;
            entry.img = stripPath;
            entry.isVerbStrip = true;
            entry.verbSlug = item.slug;
            entry.baseVerb = baseClean;
            entry.tense = form.tense;
            WORD_BANK[entry.word] = entry;

            VERB_STRIPS_DB[entry.word] = {
                word: entry.word,
                slug: item.slug,
                stripPath,
                frameCount: 4,
                baseVerb: baseClean,
                tense: form.tense,
                moduleId: item.modId
            };
        });
    });
})();

function getVerbStripMeta(rawWord) {
    const clean = String(rawWord || '').replace(/-/g, '').trim().toUpperCase();
    return VERB_STRIPS_DB[clean] || null;
}

// 4.1d Categorias Funcionais (Pacote 3 — Posse, Atributos, Espaço, Negação e Microfrases)
const POSSESSION_FALLBACK_NOUNS = {
    M: ['BOLO', 'CARRO', 'DADO'],
    F: ['BOLA', 'MEIA', 'CASA']
};

const ATTRIBUTE_ANCHORS = {
    1: {
        gender: 'M',
        items: {
            'GRANDE':  { anchor: 'SAPATO', slug: 'grande-sapato',  pairKey: 'SIZE', state: 'BIG' },
            'PEQUENO': { anchor: 'SAPATO', slug: 'pequeno-sapato', pairKey: 'SIZE', state: 'SMALL' },
            'LIMPO':   { anchor: 'PRATO',  slug: 'limpo-prato',    pairKey: 'CLEAN', state: 'CLEAN' },
            'SUJO':    { anchor: 'PRATO',  slug: 'sujo-prato',     pairKey: 'CLEAN', state: 'DIRTY' },
            'QUENTE':  { anchor: 'SUCO',   slug: 'quente-copo',    pairKey: 'TEMP', state: 'HOT' },
            'FRIO':    { anchor: 'SUCO',   slug: 'frio-copo',      pairKey: 'TEMP', state: 'COLD' }
        }
    },
    2: {
        gender: 'F',
        items: {
            'GRANDE':  { anchor: 'BOLA', slug: 'grande-bola',  pairKey: 'SIZE', state: 'BIG' },
            'PEQUENA': { anchor: 'BOLA', slug: 'pequena-bola', pairKey: 'SIZE', state: 'SMALL' },
            'LIMPA':   { anchor: 'MEIA', slug: 'limpa-meia',   pairKey: 'CLEAN', state: 'CLEAN' },
            'SUJA':    { anchor: 'MEIA', slug: 'suja-meia',    pairKey: 'CLEAN', state: 'DIRTY' },
            'QUENTE':  { anchor: 'SOPA', slug: 'quente-sopa',  pairKey: 'TEMP', state: 'HOT' },
            'FRIA':    { anchor: 'ÁGUA', slug: 'fria-agua',    pairKey: 'TEMP', state: 'COLD' }
        }
    }
};

const SPACE_ANCHORS = {
    1: {
        label: 'Bola + Caixa',
        figure: 'BOLA',
        container: 'CAIXA',
        items: {
            'DENTRO':  { slug: 'dentro-bola-caixa',  pos: 'IN' },
            'FORA':    { slug: 'fora-bola-caixa',    pos: 'OUT' },
            'EM CIMA': { slug: 'emcima-bola-caixa',  pos: 'ON' },
            'EMBAIXO': { slug: 'embaixo-bola-caixa', pos: 'UNDER' },
            'PERTO':   { slug: 'perto-bola-caixa',   pos: 'NEAR' },
            'LONGE':   { slug: 'longe-bola-caixa',   pos: 'FAR' }
        }
    },
    2: {
        label: 'Gato + Cesto',
        figure: 'GATO',
        container: 'CESTO',
        items: {
            'DENTRO':  { slug: 'dentro-gato-cesto',  pos: 'IN' },
            'FORA':    { slug: 'fora-gato-cesto',    pos: 'OUT' },
            'EM CIMA': { slug: 'emcima-gato-cesto',  pos: 'ON' },
            'EMBAIXO': { slug: 'embaixo-gato-cesto', pos: 'UNDER' },
            'PERTO':   { slug: 'perto-gato-cesto',   pos: 'NEAR' },
            'LONGE':   { slug: 'longe-gato-cesto',   pos: 'FAR' }
        }
    }
};

const NEGATION_ITEMS_META = {
    'COME':        { var: 1, isNegative: false, mode: 'ACTION', stripSlug: 'comer',     stripPath: 'assets/img/verbos/comer-strip.webp' },
    'NÃO COME':    { var: 1, isNegative: true,  mode: 'ACTION', stripSlug: 'nao-comer', stripPath: 'assets/img/verbos/nao-comer-strip.webp', fallbackSlug: 'comer' },
    'BEBE':        { var: 1, isNegative: false, mode: 'ACTION', stripSlug: 'beber',     stripPath: 'assets/img/verbos/beber-strip.webp' },
    'NÃO BEBE':    { var: 1, isNegative: true,  mode: 'ACTION', stripSlug: 'nao-beber', stripPath: 'assets/img/verbos/nao-beber-strip.webp', fallbackSlug: 'beber' },
    'ABRE':        { var: 1, isNegative: false, mode: 'ACTION', stripSlug: 'abrir',     stripPath: 'assets/img/verbos/abrir-strip.webp' },
    'NÃO ABRE':    { var: 1, isNegative: true,  mode: 'ACTION', stripSlug: 'nao-abrir', stripPath: 'assets/img/verbos/nao-abrir-strip.webp', fallbackSlug: 'abrir' },
    'É BOLA':      { var: 2, isNegative: false, mode: 'IDENTITY', noun: 'BOLA' },
    'NÃO É BOLA':  { var: 2, isNegative: true,  mode: 'IDENTITY', noun: 'BOLA' },
    'É GATO':      { var: 2, isNegative: false, mode: 'IDENTITY', noun: 'GATO' },
    'NÃO É GATO':  { var: 2, isNegative: true,  mode: 'IDENTITY', noun: 'GATO' },
    'É BOLO':      { var: 2, isNegative: false, mode: 'IDENTITY', noun: 'BOLO' },
    'NÃO É BOLO':  { var: 2, isNegative: true,  mode: 'IDENTITY', noun: 'BOLO' }
};

(function registerNegationActionStrips() {
    ['NÃO COME', 'NÃO BEBE', 'NÃO ABRE'].forEach(expr => {
        const m = NEGATION_ITEMS_META[expr];
        if (!m) return;
        VERB_STRIPS_DB[expr] = {
            word: expr,
            slug: m.stripSlug,
            stripPath: m.stripPath,
            fallbackStripPath: `assets/img/verbos/${m.fallbackSlug}-strip.webp`,
            frameCount: 4,
            isNegative: true,
            baseVerb: m.fallbackSlug.toUpperCase(),
            tense: 'PRESENTE_NEG',
            moduleId: 'E4_N1'
        };
    });
})();

function generateMicrophrasesForPackage3(modId, masteredWords = [], activeVar = 1) {
    const cleanPool = (Array.isArray(masteredWords) ? masteredWords : [])
        .map(w => String(w || '').replace(/-/g, '').trim().toUpperCase())
        .filter(w => WORD_BANK[w] && ['OBJETO', 'ANIMAL', 'COMIDA', 'LUGAR', 'NATUREZA'].includes(WORD_BANK[w].cat));

    const pickByGender = (g, fallbacks) => {
        const filtered = cleanPool.filter(w => getWordGender(w) === g);
        return [...new Set([...filtered, ...fallbacks])];
    };

    const mNouns = pickByGender('M', ['BOLO', 'GATO', 'CARRO', 'DADO', 'SAPATO', 'PRATO', 'SUCO']);
    const fNouns = pickByGender('F', ['BOLA', 'CASA', 'MEIA', 'VACA', 'PANELA', 'BONECA', 'CAIXA']);
    const art = (w) => (getWordGender(w) === 'F' ? 'A' : 'O');
    const prepDe = (w) => (getWordGender(w) === 'F' ? 'DA' : 'DO');

    if (modId === 'E4_P1') {
        const isF = Number(activeVar) === 2;
        const nouns = isF ? fNouns : mNouns;
        const p1 = isF ? 'MINHA' : 'MEU';
        const p2 = isF ? 'SUA' : 'SEU';
        const p3 = isF ? 'NOSSA' : 'NOSSO';
        return [
            `${p1} ${nouns[0]}`,
            `${p2} ${nouns[1]}`,
            `${p3} ${nouns[2]}`,
            `${p1} ${nouns[3]}`,
            `${p2} ${nouns[4]}`,
            `${p3} ${nouns[5]}`
        ];
    }

    if (modId === 'E4_A1') {
        const isF = Number(activeVar) === 2;
        if (!isF) {
            return [
                `${art(mNouns[0])} ${mNouns[0]} GRANDE`,
                `${art(mNouns[1])} ${mNouns[1]} PEQUENO`,
                `${art(mNouns[2])} ${mNouns[2]} LIMPO`,
                `${art(mNouns[3])} ${mNouns[3]} SUJO`,
                'SUCO QUENTE',
                'SUCO FRIO',
                'PRATO LIMPO',
                'SAPATO GRANDE'
            ];
        }
        return [
            `${art(fNouns[0])} ${fNouns[0]} GRANDE`,
            `${art(fNouns[1])} ${fNouns[1]} PEQUENA`,
            `${art(fNouns[2])} ${fNouns[2]} LIMPA`,
            `${art(fNouns[3])} ${fNouns[3]} SUJA`,
            'SOPA QUENTE',
            'ÁGUA FRIA',
            'MEIA LIMPA',
            'BOLA GRANDE'
        ];
    }

    if (modId === 'E4_E1') {
        const refA = Number(activeVar) === 2 ? 'CESTO' : 'CAIXA';
        const refB = Number(activeVar) === 2 ? 'GATO' : 'BOLA';
        const pdA = prepDe(refA);
        const pdB = prepDe(mNouns[0]);
        return [
            `DENTRO ${pdA} ${refA}`,
            `FORA ${pdA} ${refA}`,
            `EM CIMA ${pdA} ${refA}`,
            `EMBAIXO ${pdA} ${refA}`,
            `PERTO ${pdA} ${refA}`,
            `LONGE ${pdA} ${refA}`,
            `${art(refB)} ${refB} PERTO`,
            `FORA ${pdB} ${mNouns[0]}`
        ];
    }

    if (Number(activeVar) === 2) {
        return [
            `É ${fNouns[0]}`,
            `NÃO É ${fNouns[0]}`,
            `É ${mNouns[0]}`,
            `NÃO É ${mNouns[0]}`,
            `É ${mNouns[1]}`,
            `NÃO É ${mNouns[1]}`
        ];
    }
    return [
        'O MENINO COME',
        'O MENINO NÃO COME',
        'A MENINA BEBE',
        'A MENINA NÃO BEBE',
        'O MENINO ABRE',
        'O MENINO NÃO ABRE'
    ];
}

// 4.2 Gear 2 — Fechadas em R e L (CVC / CVVC)
registerBankWords([
    ['TAR-TA-RU-GA', 'ANIMAL', 1, 'SELVAGEM'], ['TOR-TA', 'COMIDA', 1, 'PRATO_BEBIDA'], ['TOR-NEI-RA', 'OBJETO', 1, 'COTIDIANO'],
    ['TAR-DE', 'NATUREZA', 1, 'NATUREZA_CLIMA'], ['TAL-CO', 'OBJETO', 2, 'COTIDIANO'], ['TUR-BI-NA', 'OBJETO', 3, 'COTIDIANO'],
    ['TA-LHER', 'OBJETO', 1, 'COTIDIANO'], ['TOR-PE-DO', 'OBJETO', 3, 'COTIDIANO'], ['MAR-TE-LO', 'OBJETO', 1, 'COTIDIANO'],
    ['MAR-CA-DOR', 'OBJETO', 2, 'ESCOLAR'], ['MAR', 'NATUREZA', 1, 'NATUREZA_CLIMA'], ['MEL', 'COMIDA', 1, 'PRATO_BEBIDA'],
    ['MOR-CE-GO', 'ANIMAL', 1, 'SELVAGEM'], ['MU-RA-LHA', 'LUGAR', 2, 'CASA_LUGAR'], ['MOL-DU-RA', 'OBJETO', 2, 'COTIDIANO'],
    ['MER-GU-LHO', 'AÇÃO', 2], ['BAR-CO', 'OBJETO', 1, 'COTIDIANO'], ['BAL-DE', 'OBJETO', 1, 'COTIDIANO'],
    ['BOL-SA', 'OBJETO', 1, 'ESCOLAR'], ['BOR-BO-LE-TA', 'ANIMAL', 1, 'SELVAGEM'], ['BAL-CÃO', 'OBJETO', 2, 'COTIDIANO'],
    ['BAR-BA', 'CORPO', 1], ['BER-ÇO', 'OBJETO', 1, 'COTIDIANO'], ['BUL-BO', 'NATUREZA', 3, 'NATUREZA_CLIMA'],
    ['BOR-DA-DO', 'OBJETO', 3, 'COTIDIANO'], ['POR-TA', 'OBJETO', 1, 'COTIDIANO'], ['POL-VO', 'ANIMAL', 1, 'SELVAGEM'],
    ['PAR-DAL', 'ANIMAL', 2, 'SELVAGEM'], ['PER-NA', 'CORPO', 1], ['POR-CO', 'ANIMAL', 1, 'DOMESTICO'],
    ['PAL-CO', 'LUGAR', 2, 'CASA_LUGAR'], ['PAR-QUE', 'LUGAR', 1, 'CASA_LUGAR'], ['POR-TO', 'LUGAR', 2, 'CASA_LUGAR'],
    ['PUL-GA', 'ANIMAL', 2, 'SELVAGEM'], ['UR-SO', 'ANIMAL', 1, 'SELVAGEM'], ['ÁR-VO-RE', 'NATUREZA', 1, 'NATUREZA_CLIMA'],
    ['GAR-FO', 'OBJETO', 1, 'COTIDIANO'], ['CAR-TA', 'OBJETO', 1, 'ESCOLAR'], ['COR-VO', 'ANIMAL', 2, 'SELVAGEM'],
    ['FOR-MI-GA', 'ANIMAL', 1, 'SELVAGEM'], ['FA-ROL', 'OBJETO', 2, 'COTIDIANO'], ['FIL-ME', 'OBJETO', 1, 'COTIDIANO'],
    ['FU-RA-CÃO', 'NATUREZA', 2, 'NATUREZA_CLIMA'], ['FAL-CÃO', 'ANIMAL', 2, 'SELVAGEM'], ['FOR-NO', 'OBJETO', 1, 'COTIDIANO'],
    ['FOL-GA', 'AÇÃO', 3], ['FUR-GÃO', 'OBJETO', 3, 'COTIDIANO'], ['CAR-NE', 'COMIDA', 1, 'PRATO_BEBIDA'],
    ['CO-LHER', 'OBJETO', 1, 'COTIDIANO'], ['CE-LU-LAR', 'OBJETO', 1, 'COTIDIANO'], ['COR-DA', 'OBJETO', 1, 'COTIDIANO'],
    ['CAL-ÇA', 'OBJETO', 1, 'COTIDIANO'], ['CA-RA-COL', 'ANIMAL', 1, 'SELVAGEM'], ['CO-BER-TOR', 'OBJETO', 1, 'COTIDIANO'],
    ['CAR-TEI-RA', 'OBJETO', 1, 'ESCOLAR'], ['GOL-FI-NHO', 'ANIMAL', 1, 'SELVAGEM'], ['GAL-PÃO', 'LUGAR', 2, 'CASA_LUGAR'],
    ['GAR-GA-LO', 'OBJETO', 3, 'COTIDIANO'], ['GUAR-DA', 'PESSOA', 2], ['GOR-RO', 'OBJETO', 2, 'COTIDIANO'],
    ['GAR-RA-FA', 'OBJETO', 1, 'COTIDIANO'], ['GI-RAS-SOL', 'NATUREZA', 1, 'NATUREZA_CLIMA'], ['DAR-DO', 'OBJETO', 2, 'COTIDIANO'],
    ['DE-DAL', 'OBJETO', 3, 'COTIDIANO'], ['DOR-MIR', 'AÇÃO', 1], ['DOR-SO', 'CORPO', 3],
    ['SOR-VE-TE', 'COMIDA', 1, 'PRATO_BEBIDA'], ['SAR-DI-NHA', 'ANIMAL', 2, 'SELVAGEM'], ['SER-RA', 'OBJETO', 2, 'COTIDIANO'],
    ['SOL', 'NATUREZA', 1, 'NATUREZA_CLIMA'], ['SER-RO-TE', 'OBJETO', 2, 'COTIDIANO'], ['SOL-DA-DO', 'PESSOA', 2],
    ['SEL-VA', 'NATUREZA', 1, 'NATUREZA_CLIMA'], ['SAL-MÃO', 'ANIMAL', 2, 'SELVAGEM'], ['JOR-NAL', 'OBJETO', 2, 'ESCOLAR'],
    ['JAR-RA', 'OBJETO', 1, 'COTIDIANO'], ['JAR-DI-NEI-RO', 'PESSOA', 2], ['JO-GA-DOR', 'PESSOA', 1],
    ['JOR-NA-DA', 'AÇÃO', 3], ['AL-FA-CE', 'COMIDA', 1, 'FRUTA_VEGETAL'], ['SAL', 'COMIDA', 1, 'PRATO_BEBIDA']
], 2, 'OBJETO');

// 4.3 Gear 3 — Fechadas em M/N e S (CVC / CVVC)
registerBankWords([
    ['TAM-BOR', 'OBJETO', 1, 'COTIDIANO'], ['TÊ-NIS', 'OBJETO', 1, 'COTIDIANO'], ['TIN-TA', 'OBJETO', 1, 'ESCOLAR'],
    ['TAM-PA', 'OBJETO', 1, 'COTIDIANO'], ['TES-TA', 'CORPO', 1], ['TOM-BO', 'AÇÃO', 1],
    ['TAN-QUE', 'OBJETO', 2, 'COTIDIANO'], ['TOS-SE', 'AÇÃO', 1], ['BAN-CO', 'OBJETO', 1, 'COTIDIANO'],
    ['BOM-BA', 'OBJETO', 2, 'COTIDIANO'], ['BIS-COI-TO', 'COMIDA', 1, 'PRATO_BEBIDA'], ['BAM-BU', 'NATUREZA', 2, 'NATUREZA_CLIMA'],
    ['BÚS-SO-LA', 'OBJETO', 2, 'ESCOLAR'], ['BON-DE', 'OBJETO', 3, 'COTIDIANO'], ['BEN-GA-LA', 'OBJETO', 2, 'COTIDIANO'],
    ['BAN-DO', 'ANIMAL', 2, 'SELVAGEM'], ['PAS-TA', 'OBJETO', 1, 'ESCOLAR'], ['PEN-TE', 'OBJETO', 1, 'COTIDIANO'],
    ['PON-TE', 'LUGAR', 1, 'CASA_LUGAR'], ['POM-BO', 'ANIMAL', 1, 'SELVAGEM'], ['PÁS-SA-RO', 'ANIMAL', 1, 'SELVAGEM'],
    ['PIN-GUIM', 'ANIMAL', 1, 'SELVAGEM'], ['PIS-CI-NA', 'LUGAR', 1, 'CASA_LUGAR'], ['PIN-TO', 'ANIMAL', 1, 'DOMESTICO'],
    ['PU-DIM', 'COMIDA', 1, 'PRATO_BEBIDA'], ['PAN-TE-RA', 'ANIMAL', 2, 'SELVAGEM'], ['MAN-GA', 'COMIDA', 1, 'FRUTA_VEGETAL'],
    ['MUN-DO', 'NATUREZA', 1, 'NATUREZA_CLIMA'], ['MAN-TEI-GA', 'COMIDA', 1, 'PRATO_BEBIDA'], ['MON-TE', 'NATUREZA', 2, 'NATUREZA_CLIMA'],
    ['MO-RAN-GO', 'COMIDA', 1, 'FRUTA_VEGETAL'], ['MEN-SA-GEM', 'OBJETO', 2, 'ESCOLAR'], ['MAN-TA', 'OBJETO', 2, 'COTIDIANO'],
    ['MAN-GUEI-RA', 'OBJETO', 1, 'COTIDIANO'], ['LÁ-PIS', 'OBJETO', 1, 'ESCOLAR'], ['LEN-TI-LHA', 'COMIDA', 2, 'FRUTA_VEGETAL'],
    ['LAN-CHE', 'COMIDA', 1, 'PRATO_BEBIDA'], ['LES-MA', 'ANIMAL', 2, 'SELVAGEM'], ['LAN-TER-NA', 'OBJETO', 1, 'COTIDIANO'],
    ['LEN-ÇO', 'OBJETO', 2, 'COTIDIANO'], ['LEN-TE', 'OBJETO', 2, 'ESCOLAR'], ['LIS-TA', 'OBJETO', 2, 'ESCOLAR'],
    ['FAN-TAS-MA', 'PESSOA', 1], ['FES-TA', 'LUGAR', 1, 'CASA_LUGAR'], ['FUS-CA', 'OBJETO', 2, 'COTIDIANO'],
    ['FÓS-FO-RO', 'OBJETO', 2, 'COTIDIANO'], ['FON-TE', 'LUGAR', 2, 'CASA_LUGAR'], ['FUN-GOS', 'NATUREZA', 3, 'NATUREZA_CLIMA'],
    ['FEN-DA', 'NATUREZA', 3, 'NATUREZA_CLIMA'], ['FA-ZEN-DA', 'LUGAR', 1, 'CASA_LUGAR'], ['DEN-TE', 'CORPO', 1],
    ['DIS-CO', 'OBJETO', 2, 'COTIDIANO'], ['DAN-ÇA', 'AÇÃO', 1], ['DEN-TIS-TA', 'PESSOA', 1],
    ['DU-EN-DE', 'PESSOA', 2], ['DES-FI-LE', 'AÇÃO', 2], ['DEN-GUE', 'ANIMAL', 2, 'SELVAGEM'],
    ['DE-SER-TO', 'NATUREZA', 2, 'NATUREZA_CLIMA'], ['NU-VEM', 'NATUREZA', 1, 'NATUREZA_CLIMA'], ['E-LE-FAN-TE', 'ANIMAL', 1, 'SELVAGEM'],
    ['CIN-TO', 'OBJETO', 1, 'COTIDIANO'], ['ES-PON-JA', 'OBJETO', 1, 'COTIDIANO'], ['CIN-CO', 'OBJETO', 1, 'ESCOLAR'],
    ['CUS-CUZ', 'COMIDA', 1, 'PRATO_BEBIDA'], ['CAM-PO', 'LUGAR', 1, 'CASA_LUGAR'], ['CES-TO', 'OBJETO', 1, 'COTIDIANO'],
    ['CAS-TE-LO', 'LUGAR', 1, 'CASA_LUGAR'], ['CON-CHA', 'NATUREZA', 1, 'NATUREZA_CLIMA'], ['CAN-GU-RU', 'ANIMAL', 1, 'SELVAGEM'],
    ['COS-TE-LA', 'COMIDA', 2, 'PRATO_BEBIDA'], ['CI-MEN-TO', 'OBJETO', 2, 'COTIDIANO'], ['GAN-SO', 'ANIMAL', 2, 'DOMESTICO'],
    ['GOS-MA', 'OBJETO', 2, 'COTIDIANO'], ['GAM-BÁ', 'ANIMAL', 2, 'SELVAGEM'], ['GA-RA-GEM', 'LUGAR', 1, 'CASA_LUGAR'],
    ['GEN-TE', 'PESSOA', 1], ['GI-GAN-TE', 'PESSOA', 1], ['GEN-GI-VA', 'CORPO', 2],
    ['GÔN-DO-LA', 'OBJETO', 3, 'COTIDIANO'], ['VAS-SOU-RA', 'OBJETO', 1, 'COTIDIANO'], ['VEN-TO', 'NATUREZA', 1, 'NATUREZA_CLIMA'],
    ['VES-TI-DO', 'OBJETO', 1, 'COTIDIANO'], ['VAM-PI-RO', 'PESSOA', 2], ['VEN-TO-SA', 'OBJETO', 3, 'COTIDIANO'],
    ['VA-GEM', 'COMIDA', 2, 'FRUTA_VEGETAL'], ['VES-PA', 'ANIMAL', 2, 'SELVAGEM'], ['VIS-TA', 'CORPO', 2],
    ['RAM-PA', 'LUGAR', 2, 'CASA_LUGAR'], ['ROS-TO', 'CORPO', 1], ['ROS-CA', 'COMIDA', 2, 'PRATO_BEBIDA'],
    ['RAS-TE-LO', 'OBJETO', 3, 'COTIDIANO'], ['RON-CO', 'AÇÃO', 2], ['REN-DA', 'OBJETO', 3, 'COTIDIANO'],
    ['RIS-CO', 'OBJETO', 2, 'ESCOLAR'], ['ROM-BO', 'OBJETO', 3, 'COTIDIANO'], ['JAN-TAR', 'COMIDA', 1, 'PRATO_BEBIDA'],
    ['JAN-GA-DA', 'OBJETO', 2, 'COTIDIANO'], ['JU-MEN-TO', 'ANIMAL', 2, 'DOMESTICO'], ['JAS-MIM', 'NATUREZA', 3, 'NATUREZA_CLIMA'],
    ['ES-CO-VA', 'OBJETO', 1, 'COTIDIANO'], ['ES-CA-DA', 'OBJETO', 1, 'COTIDIANO'], ['OS-SO', 'CORPO', 1],
    ['ES-QUI-LO', 'ANIMAL', 1, 'SELVAGEM'], ['ES-TO-JO', 'OBJETO', 1, 'ESCOLAR']
], 2, 'OBJETO');

// 4.4 Gear 4 — Encontros Consonantais Inseparáveis (CCV / CCVC) + Dígrafos
registerBankWords([
    ['TREM', 'OBJETO', 1, 'COTIDIANO'], ['TRA-TOR', 'OBJETO', 1, 'COTIDIANO'], ['TRI-ÂN-GU-LO', 'OBJETO', 1, 'ESCOLAR'],
    ['TRI-LHO', 'OBJETO', 2, 'COTIDIANO'], ['TRU-TA', 'ANIMAL', 3, 'SELVAGEM'], ['TRA-BA-LHAR', 'AÇÃO', 2],
    ['TRO-FÉU', 'OBJETO', 1, 'ESCOLAR'], ['TRA-VES-SEI-RO', 'OBJETO', 1, 'COTIDIANO'], ['TRIN-CA', 'OBJETO', 3, 'COTIDIANO'],
    ['TRON-CO', 'NATUREZA', 1, 'NATUREZA_CLIMA'], ['TRI-CI-CLO', 'OBJETO', 2, 'COTIDIANO'], ['TRU-QUE', 'AÇÃO', 2],
    ['PRA-TO', 'OBJETO', 1, 'COTIDIANO'], ['PLAN-TA', 'NATUREZA', 1, 'NATUREZA_CLIMA'], ['PLA-CA', 'OBJETO', 1, 'ESCOLAR'],
    ['PRE-SEN-TE', 'OBJETO', 1, 'COTIDIANO'], ['PRE-GO', 'OBJETO', 1, 'COTIDIANO'], ['PLA-NE-TA', 'NATUREZA', 1, 'NATUREZA_CLIMA'],
    ['PRIN-CE-SA', 'PESSOA', 1], ['PRA-TE-LEI-RA', 'OBJETO', 2, 'COTIDIANO'], ['PRO-VA', 'OBJETO', 1, 'ESCOLAR'],
    ['PLÁS-TI-CO', 'OBJETO', 2, 'COTIDIANO'], ['PLAN-TAR', 'AÇÃO', 1], ['PRÁ-TI-CA', 'AÇÃO', 3],
    ['BRU-XA', 'PESSOA', 1], ['BLU-SA', 'OBJETO', 1, 'COTIDIANO'], ['BRÓ-CO-LIS', 'COMIDA', 1, 'FRUTA_VEGETAL'],
    ['BRIN-QUE-DO', 'OBJETO', 1, 'COTIDIANO'], ['BRIN-CO', 'OBJETO', 1, 'COTIDIANO'], ['BLO-CO', 'OBJETO', 1, 'ESCOLAR'],
    ['BRAN-CO', 'OBJETO', 1, 'ESCOLAR'], ['BRI-GA-DEI-RO', 'COMIDA', 1, 'PRATO_BEBIDA'], ['BRON-ZE', 'OBJETO', 2, 'COTIDIANO'],
    ['BRIN-CAR', 'AÇÃO', 1], ['BLIN-DA-DO', 'OBJETO', 3, 'COTIDIANO'], ['BRI-LHO', 'NATUREZA', 1, 'NATUREZA_CLIMA'],
    ['FRU-TA', 'COMIDA', 1, 'FRUTA_VEGETAL'], ['CRO-CO-DI-LO', 'ANIMAL', 1, 'SELVAGEM'], ['GRA-VA-TA', 'OBJETO', 2, 'COTIDIANO'],
    ['FRAN-GO', 'COMIDA', 1, 'PRATO_BEBIDA'], ['DRA-GÃO', 'ANIMAL', 1, 'SELVAGEM'], ['GRI-LO', 'ANIMAL', 1, 'SELVAGEM'],
    ['FLOR', 'NATUREZA', 1, 'NATUREZA_CLIMA'], ['FLAU-TA', 'OBJETO', 1, 'ESCOLAR'], ['FLA-MIN-GO', 'ANIMAL', 1, 'SELVAGEM'],
    ['FRI-GI-DEI-RA', 'OBJETO', 2, 'COTIDIANO'], ['FLE-CHA', 'OBJETO', 2, 'COTIDIANO'], ['FLO-RES-CER', 'AÇÃO', 3],
    ['FRES-CA', 'NATUREZA', 2, 'NATUREZA_CLIMA'], ['FRI-TAR', 'AÇÃO', 2], ['FRON-TAL', 'OBJETO', 3, 'COTIDIANO'],
    ['FLU-TU-AR', 'AÇÃO', 2], ['CO-BRA', 'ANIMAL', 1, 'SELVAGEM'], ['CLA-VÍ-CU-LA', 'CORPO', 3],
    ['CRI-AN-ÇA', 'PESSOA', 1], ['CRUZ', 'OBJETO', 2, 'COTIDIANO'], ['CLI-MA', 'NATUREZA', 2, 'NATUREZA_CLIMA'],
    ['CRIS-TAL', 'NATUREZA', 2, 'NATUREZA_CLIMA'], ['CRE-ME', 'COMIDA', 1, 'PRATO_BEBIDA'], ['CLU-BE', 'LUGAR', 2, 'CASA_LUGAR'],
    ['CLAS-SE', 'LUGAR', 2, 'CASA_LUGAR'], ['CRI-AR', 'AÇÃO', 2], ['CROS-TA', 'NATUREZA', 3, 'NATUREZA_CLIMA'],
    ['GLO-BO', 'OBJETO', 1, 'ESCOLAR'], ['GRAN-DE', 'OBJETO', 1], ['GRA-DE', 'OBJETO', 2, 'COTIDIANO'],
    ['GLA-DI-A-DOR', 'PESSOA', 3], ['GROS-SO', 'OBJETO', 2], ['GRA-VAR', 'AÇÃO', 2],
    ['GRU-PO', 'PESSOA', 2], ['GLI-CI-NA', 'NATUREZA', 3, 'NATUREZA_CLIMA'], ['GRAU', 'OBJETO', 2, 'ESCOLAR'],
    ['GRU-TA', 'NATUREZA', 2, 'NATUREZA_CLIMA'], ['DRO-GA-RI-A', 'LUGAR', 3, 'CASA_LUGAR'], ['DRE-NA-GEM', 'LUGAR', 3, 'CASA_LUGAR'],
    ['LI-VRO', 'OBJETO', 1, 'ESCOLAR'], ['VI-DRO', 'OBJETO', 1, 'COTIDIANO'], ['ZE-BRA', 'ANIMAL', 1, 'SELVAGEM'],
    ['TI-GRE', 'ANIMAL', 1, 'SELVAGEM'], ['PE-DRA', 'NATUREZA', 1, 'NATUREZA_CLIMA'],
    // Dígrafos
    ['CHA-VE', 'OBJETO', 1, 'COTIDIANO'], ['A-BE-LHA', 'ANIMAL', 1, 'SELVAGEM'], ['NI-NHO', 'NATUREZA', 1, 'NATUREZA_CLIMA'],
    ['CAR-RO', 'OBJETO', 1, 'COTIDIANO'], ['QUEI-JO', 'COMIDA', 1, 'PRATO_BEBIDA'], ['CHU-VA', 'NATUREZA', 1, 'NATUREZA_CLIMA'],
    ['MI-LHO', 'COMIDA', 1, 'FRUTA_VEGETAL'], ['GA-LI-NHA', 'ANIMAL', 1, 'DOMESTICO'], ['FO-GUE-TE', 'OBJETO', 1, 'COTIDIANO'],
    ['QUI-A-BO', 'COMIDA', 2, 'FRUTA_VEGETAL'], ['QUA-TRO', 'OBJETO', 1, 'ESCOLAR'], ['A-QUÁ-RIO', 'OBJETO', 1, 'COTIDIANO'],
    ['LE-QUE', 'OBJETO', 2, 'COTIDIANO'], ['CA-CHOR-RO', 'ANIMAL', 1, 'DOMESTICO'], ['O-LHO', 'CORPO', 1],
    ['FO-LHA', 'NATUREZA', 1, 'NATUREZA_CLIMA'], ['I-LHA', 'NATUREZA', 1, 'NATUREZA_CLIMA'], ['GUI-TAR-RA', 'OBJETO', 1, 'COTIDIANO']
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
   6.1 BANCOS DAS 5 MECÂNICAS FONÊMICAS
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
    { var: 2, base: 'PATO', target: 'POTO', slotIdx: 1, targetLetter: 'O', distractors: ['E', 'I', 'U'] },
    { var: 2, base: 'DADO', target: 'DEDO', slotIdx: 1, targetLetter: 'E', distractors: ['I', 'O', 'U'] },
    { var: 2, base: 'BOTA', target: 'BOTE', slotIdx: 3, targetLetter: 'E', distractors: ['I', 'O', 'U'] },
    { var: 2, base: 'VELA', target: 'TELA', slotIdx: 0, targetLetter: 'T', distractors: ['F', 'B', 'G'] }
];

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
   8. COMPATIBILIDADE PALAVRÁRIO (LEGADO VAZIO — UNIFICADO EM EIDOS_MODULES)
   ============================================================================ */
const PALAVRARIO_DRAWERS = [];

/* ============================================================================
   9. MATRIZ COMPLETA DE MÓDULOS POR EIXO FUNCIONAL (v4.3.0)
   ============================================================================ */
const EIDOS_MODULES = [
    // EIXO 1 — BASE & HABILIDADES TRANSVERSAIS
    { id: 'E1_1', code: '1.1', axis: 'EIXO_BASE', sectionGroup: 'Requisitos Visuais e Espaciais', prereqs: [], repertoireType: 'VISUAL_REC', title: 'Rastreio Visual', desc: 'Leitura direcional da esquerda para a direita com ponto verde inicial e quadrado vermelho final.', engine: 'DTT', subType: 'TRACKING' },
    { id: 'E1_2', code: '1.2', axis: 'EIXO_BASE', sectionGroup: 'Requisitos Visuais e Espaciais', prereqs: [], repertoireType: 'VISUAL_REC', title: 'Discriminação de Símbolos', desc: 'Diferenciar letras de números e símbolos gráficos.', engine: 'MTS', subType: 'SYM_DISC' },
    { id: 'E1_3', code: '1.3', axis: 'EIXO_BASE', sectionGroup: 'Requisitos Visuais e Espaciais', prereqs: ['E1_2'], repertoireType: 'VISUAL_REC', title: 'Orientação Espacial', desc: 'Discriminação fina de grafemas espelhados preservando caixa exata.', engine: 'MTS', subType: 'MIRROR_GRAPH' },
    { id: 'E1_4', code: '1.4', axis: 'EIXO_BASE', sectionGroup: 'Requisitos Visuais e Espaciais', prereqs: ['E1_2'], repertoireType: 'VISUAL_REC', title: 'Vogais Puras', desc: 'Identidade visual, discriminação auditiva e leitura de A, E, I, O, U.', engine: 'MTS', subType: 'VOWELS_PURE' },
    { id: 'E1_5', code: '1.5', axis: 'EIXO_BASE', sectionGroup: 'Discriminação e Categorias Estruturais', prereqs: ['E1_1'], repertoireType: 'VISUAL_REC', title: 'Identidade de Palavras', desc: 'Pareamento visual simples e multimodelo de dissílabas e trissílabas.', engine: 'MULTIMTS', subType: 'WORD_IDENT_MM' },
    { id: 'EX_VC', code: '1.6', axis: 'EIXO_BASE', sectionGroup: 'Discriminação e Categorias Estruturais', prereqs: ['E1_4'], repertoireType: 'VISUAL_REC', title: 'Vogal vs. Consoante', desc: 'Classificação visual e auditiva entre vogais e consoantes.', engine: 'MTS', subType: 'CLASS_VC' },
    { id: 'EX_CLASS_SP', code: '1.7', axis: 'EIXO_BASE', sectionGroup: 'Discriminação e Categorias Estruturais', prereqs: ['E1_5'], repertoireType: 'VISUAL_REC', title: 'Sílaba vs. Palavra', desc: 'Classificação estrutural entre sílabas isoladas e palavras inteiras.', engine: 'MTS', subType: 'CLASS_SP' },
    { id: 'EX_TOTAL_MM', code: '1.8', axis: 'EIXO_BASE', sectionGroup: 'Discriminação e Categorias Estruturais', prereqs: ['EX_VC', 'EX_CLASS_SP'], repertoireType: 'VISUAL_REC', title: 'Estrutura Total 4×4', desc: 'Classificação simultânea de Vogal, Consoante, Sílaba e Palavra.', engine: 'MULTIMTS', subType: 'CLASS_TOTAL_MM' },
    { id: 'E3_3', code: '1.9', axis: 'EIXO_BASE', sectionGroup: 'Habilidades Transversais (PEI)', prereqs: ['E1_5'], repertoireType: 'VISUAL_REC', title: 'MAIÚSCULA ↔ minúscula', desc: 'Generalização de caixa tipográfica em pareamento horizontal.', engine: 'MULTIMTS', subType: 'CASE_GEN_MM' },
    { id: 'EX_TYPO_GEN', code: '1.10', axis: 'EIXO_BASE', sectionGroup: 'Habilidades Transversais (PEI)', prereqs: ['E3_3'], repertoireType: 'VISUAL_REC', title: 'Generalização Tipográfica', desc: 'Transferência entre Bastão Maiúscula, imprensa minúscula e Cursiva.', engine: 'MULTIMTS', subType: 'TYPO_GEN_MM' },
    { id: 'E3_4', code: '1.11', axis: 'EIXO_BASE', sectionGroup: 'Habilidades Transversais (PEI)', prereqs: ['E1_5'], repertoireType: 'DECODING', title: 'Transcrição e Cópia', desc: 'Construção letra a letra a partir do modelo visual impresso.', engine: 'CRMTS', subType: 'COPY_CRMTS' },
    { id: 'E3_5', code: '1.12', axis: 'EIXO_BASE', sectionGroup: 'Habilidades Transversais (PEI)', prereqs: ['E3_4'], repertoireType: 'DECODING', title: 'Escrita sob Ditado', desc: 'Construção letra a letra a partir do estímulo puramente auditivo.', engine: 'CRMTS', subType: 'DICT_CRMTS' },
    { id: 'EX_SEM_CAT', code: '1.13', axis: 'EIXO_BASE', sectionGroup: 'Habilidades Transversais (PEI)', prereqs: ['CAM_1'], repertoireType: 'VOCAB_SEMANTIC', title: 'Categorização Semântica', desc: 'Agrupar palavras lidas conforme sua categoria semântica.', engine: 'MULTIMTS', subType: 'SEMANTIC_CAT_MM' },

    // EIXO 2 — SONS & FONEMAS
    { id: 'EX_SYL_COUNT', code: '2.1', axis: 'EIXO_FONEMAS', sectionGroup: 'Consciência Fonológica', prereqs: [], repertoireType: 'PHONEMIC', title: 'Segmentação Silábica', desc: 'Contagem rítmica do número de sílabas em palavras ditadas.', engine: 'DTT', subType: 'SYL_COUNT' },
    { id: 'EX_RHYME', code: '2.2', axis: 'EIXO_FONEMAS', sectionGroup: 'Consciência Fonológica', prereqs: [], repertoireType: 'PHONEMIC', title: 'Rimas', desc: 'Identificar figuras cujos nomes terminam com o mesmo som.', engine: 'MTS', subType: 'RHYME' },
    { id: 'EX_ALLIT', code: '2.3', axis: 'EIXO_FONEMAS', sectionGroup: 'Consciência Fonológica', prereqs: ['EX_RHYME'], repertoireType: 'PHONEMIC', title: 'Aliteração', desc: 'Identificar figuras cujos nomes começam com a mesma sílaba.', engine: 'MTS', subType: 'ALLITERATION' },
    { id: 'EX_MIN_PAIRS', code: '2.4', axis: 'EIXO_FONEMAS', sectionGroup: 'Consciência Fonológica', prereqs: ['FA_CHK_3'], repertoireType: 'PHONEMIC', title: 'Pares Mínimos', desc: 'Discriminação auditiva fina entre F/V, P/B, T/D e C/G.', engine: 'MTS', subType: 'MIN_PAIRS' },
    { id: 'E2_PHON_ID', code: '2.5', axis: 'EIXO_FONEMAS', sectionGroup: 'Consciência Fonêmica', prereqs: ['FA_CHK_1'], repertoireType: 'PHONEMIC', title: 'Fonema Inicial e Final', desc: 'Ouvir o fonema isolado e selecionar a figura que começa ou termina com esse som.', engine: 'MTS', subType: 'PHON_ID' },
    { id: 'E2_PHON_SYNTH', code: '2.6', axis: 'EIXO_FONEMAS', sectionGroup: 'Consciência Fonêmica', prereqs: ['E2_PHON_ID'], repertoireType: 'PHONEMIC', title: 'Síntese Fonêmica', desc: 'Ouvir os fonemas pausadamente e selecionar a figura ou palavra resultante.', engine: 'MTS', subType: 'PHON_SYNTH' },
    { id: 'E2_ELKONIN', code: '2.7', axis: 'EIXO_FONEMAS', sectionGroup: 'Consciência Fonêmica', prereqs: ['E2_PHON_SYNTH'], repertoireType: 'PHONEMIC', title: 'Caixas de Elkonin', desc: 'Contagem de fonemas com fichas coloridas seguida de encaixe dos grafemas.', engine: 'CRMTS', subType: 'ELKONIN_BOXES' },
    { id: 'E2_PHON_OMIT', code: '2.8', axis: 'EIXO_FONEMAS', sectionGroup: 'Consciência Fonêmica', prereqs: ['E2_ELKONIN'], repertoireType: 'PHONEMIC', title: 'Omissão Fonêmica', desc: 'Excluir o fonema inicial ou final indicado e identificar a nova palavra.', engine: 'MTS', subType: 'PHON_OMISSION' },
    { id: 'E2_WORD_FORMER', code: '2.9', axis: 'EIXO_FONEMAS', sectionGroup: 'Consciência Fonêmica', prereqs: ['E2_PHON_OMIT'], repertoireType: 'PHONEMIC', title: 'Formador de Palavras', desc: 'Trocar um único grafema de uma palavra-base para formar e ler novas palavras.', engine: 'CRMTS', subType: 'WORD_FORMER' },

    // EIXO 3 — SÍLABAS (4 GEARS): 4 CICLOS OPCIONAIS DE PALAVRAS POR GEAR + RECOMBINATIVA
    { id: 'SIL_W_G1', code: '3.G1', axis: 'EIXO_SILABAS', sectionGroup: 'Treino de Palavras da Gear (Opcional)', gear: 'GEAR_1', prereqs: ['SIL_G1_P1'], repertoireType: 'DECODING', title: 'Palavras • Gear 1 (CV/CVV)', desc: 'Pré-treino de reconhecimento, CRMTS por sílabas, desmame de cor e sondas em palavras CV/CVV.', engine: 'SIL_WORD_TRAIN', subType: 'SIL_WORD_TRAIN' },
    { id: 'SIL_W_G2', code: '3.G2', axis: 'EIXO_SILABAS', sectionGroup: 'Treino de Palavras da Gear (Opcional)', gear: 'GEAR_2', prereqs: ['SIL_G2_PF'], repertoireType: 'DECODING', title: 'Palavras • Gear 2 (CVC R/L)', desc: 'Pré-treino, CRMTS por sílabas, desmame de cor e sondas em palavras travadas em R e L.', engine: 'SIL_WORD_TRAIN', subType: 'SIL_WORD_TRAIN' },
    { id: 'SIL_W_G3', code: '3.G3', axis: 'EIXO_SILABAS', sectionGroup: 'Treino de Palavras da Gear (Opcional)', gear: 'GEAR_3', prereqs: ['SIL_G3_PF'], repertoireType: 'DECODING', title: 'Palavras • Gear 3 (CVC M/N/S)', desc: 'Pré-treino, CRMTS por sílabas, desmame de cor e sondas em palavras travadas em M, N e S.', engine: 'SIL_WORD_TRAIN', subType: 'SIL_WORD_TRAIN' },
    { id: 'SIL_W_G4', code: '3.G4', axis: 'EIXO_SILABAS', sectionGroup: 'Treino de Palavras da Gear (Opcional)', gear: 'GEAR_4', prereqs: ['SIL_G4_PF'], repertoireType: 'DECODING', title: 'Palavras • Gear 4 (CCV)', desc: 'Pré-treino, CRMTS por sílabas, desmame de cor e sondas em encontros consonantais.', engine: 'SIL_WORD_TRAIN', subType: 'SIL_WORD_TRAIN' },
    { id: 'E3_6', code: '3.5', axis: 'EIXO_SILABAS', sectionGroup: 'Generalização Recombinativa', prereqs: ['SIL_G1_P1'], repertoireType: 'RECOMBINATIVE', title: 'Leitura Recombinativa', desc: 'Leitura oral de palavras novas recombinadas a partir de sílabas consolidadas.', engine: 'DTT', subType: 'RECOMB_STT' },

    // EIXO 4 — PALAVRÁRIO PARTE 1 (LEITURA RUDIMENTAR — PRÉ-SILABÁRIO • CICLO CAMILA)
    { id: 'CAM_1', code: '4.1', axis: 'EIXO_PALAVRAS', sectionGroup: 'Parte 1 • Leitura Rudimentar (Pré-Silabário)', prereqs: ['E1_5'], repertoireType: 'COMPREHENSION', title: 'Ciclo 1 • Casa e Jogos', desc: 'Substantivos concretos CV do cotidiano infantil no Ciclo Camila completo.', engine: 'CAMILA_CYCLE_ENGINE', subType: 'CAMILA_CYCLE' },
    { id: 'CAM_2', code: '4.2', axis: 'EIXO_PALAVRAS', sectionGroup: 'Parte 1 • Leitura Rudimentar (Pré-Silabário)', prereqs: ['CAM_1'], repertoireType: 'COMPREHENSION', title: 'Ciclo 2 • Animais', desc: 'Animais de alta familiaridade em sílabas CV distintas para leitura com compreensão.', engine: 'CAMILA_CYCLE_ENGINE', subType: 'CAMILA_CYCLE' },
    { id: 'CAM_3', code: '4.3', axis: 'EIXO_PALAVRAS', sectionGroup: 'Parte 1 • Leitura Rudimentar (Pré-Silabário)', prereqs: ['CAM_2'], repertoireType: 'COMPREHENSION', title: 'Ciclo 3 • Cozinha e Mesa', desc: 'Alimentos e bebidas em sílabas CV/CVV no Ciclo Camila completo.', engine: 'CAMILA_CYCLE_ENGINE', subType: 'CAMILA_CYCLE' },
    { id: 'CAM_4', code: '4.4', axis: 'EIXO_PALAVRAS', sectionGroup: 'Parte 1 • Leitura Rudimentar (Pré-Silabário)', prereqs: ['CAM_3'], repertoireType: 'COMPREHENSION', title: 'Ciclo 4 • Vestir e Levar', desc: 'Roupas e pertences pessoais em sílabas CV/CVV recombináveis.', engine: 'CAMILA_CYCLE_ENGINE', subType: 'CAMILA_CYCLE' },
    { id: 'CAM_5', code: '4.5', axis: 'EIXO_PALAVRAS', sectionGroup: 'Parte 1 • Leitura Rudimentar (Pré-Silabário)', prereqs: ['CAM_4'], repertoireType: 'COMPREHENSION', title: 'Ciclo 5 • Natureza e Rua', desc: 'Elementos naturais e ambientais em sílabas CV/CVV.', engine: 'CAMILA_CYCLE_ENGINE', subType: 'CAMILA_CYCLE' },
    { id: 'CAM_6', code: '4.6', axis: 'EIXO_PALAVRAS', sectionGroup: 'Parte 1 • Leitura Rudimentar (Pré-Silabário)', prereqs: ['CAM_5'], repertoireType: 'COMPREHENSION', title: 'Ciclo 6 • Trissílabas Simples', desc: 'Expansão para substantivos trissílabos CV regulares de alto valor contextual.', engine: 'CAMILA_CYCLE_ENGINE', subType: 'CAMILA_CYCLE' },

    // EIXO 4 — PALAVRÁRIO PARTE 2 (COMPLEXIDADES ORTOGRÁFICAS — PÓS-SILABÁRIO • CICLO CAMILA)
    { id: 'E4_1', code: '4.7', axis: 'EIXO_PALAVRAS', sectionGroup: 'Parte 2 • Complexidades Ortográficas (Pós-Silabário)', prereqs: ['SIL_G1_PF'], repertoireType: 'DECODING', title: 'Regras de C e G', desc: 'Valores contextuais de C e G (CE/CI, GE/GI vs. CA/CO/CU, GA/GO/GU) no Ciclo Camila.', engine: 'CAMILA_CYCLE_ENGINE', subType: 'CAMILA_CYCLE', queryCriteria: { orthoFeatures: ['CONTEXTUAL_CG'] } },
    { id: 'E4_2', code: '4.8', axis: 'EIXO_PALAVRAS', sectionGroup: 'Parte 2 • Complexidades Ortográficas (Pós-Silabário)', prereqs: ['E4_1'], repertoireType: 'DECODING', title: 'Grupos QU e GU', desc: 'Palavras concretas com dígrafos e encontros QU e GU no Ciclo Camila.', engine: 'CAMILA_CYCLE_ENGINE', subType: 'CAMILA_CYCLE' },
    { id: 'E4_3', code: '4.9', axis: 'EIXO_PALAVRAS', sectionGroup: 'Parte 2 • Complexidades Ortográficas (Pós-Silabário)', prereqs: ['SIL_G1_PF'], repertoireType: 'DECODING', title: 'Dígrafos (CH, LH, NH, RR, SS)', desc: 'Domínio de dígrafos inseparáveis e separáveis no Ciclo Camila.', engine: 'CAMILA_CYCLE_ENGINE', subType: 'CAMILA_CYCLE', filterStruct: 'DIGR', queryCriteria: { orthoFeatures: ['DIGRAFO_INSEP', 'DIGRAFO_SEP'], familiarityMax: 2 } },
    { id: 'E4_4', code: '4.10', axis: 'EIXO_PALAVRAS', sectionGroup: 'Parte 2 • Complexidades Ortográficas (Pós-Silabário)', prereqs: ['E4_1'], repertoireType: 'DECODING', title: 'Irregulares • Ç, S=Z, X', desc: 'Palavras concretas com Ç, S intervocálico e valores do X no Ciclo Camila.', engine: 'CAMILA_CYCLE_ENGINE', subType: 'CAMILA_CYCLE', filterStruct: 'IRREG', queryCriteria: { orthoFeatures: ['CEDILHA', 'CONTEXTUAL_X', 'S_SONORO'], familiarityMax: 2 } },
    { id: 'E4_5', code: '4.11', axis: 'EIXO_PALAVRAS', sectionGroup: 'Parte 2 • Complexidades Ortográficas (Pós-Silabário)', prereqs: ['SIL_G2_PF'], repertoireType: 'DECODING', title: 'Sílabas Travadas CVC', desc: 'Palavras com coda em R, L, S e M/N no Ciclo Camila.', engine: 'CAMILA_CYCLE_ENGINE', subType: 'CAMILA_CYCLE', filterStruct: 'CVC', queryCriteria: { syllableStructure: ['CVC', 'CVVC'], familiarityMax: 2 } },
    { id: 'E4_6', code: '4.12', axis: 'EIXO_PALAVRAS', sectionGroup: 'Parte 2 • Complexidades Ortográficas (Pós-Silabário)', prereqs: ['SIL_G4_PF'], repertoireType: 'DECODING', title: 'Encontros Consonantais CCV', desc: 'Palavras com grupos consonantais em R e L no Ciclo Camila.', engine: 'CAMILA_CYCLE_ENGINE', subType: 'CAMILA_CYCLE', filterStruct: 'CCV', queryCriteria: { syllableStructure: ['CCV', 'CCVC'], familiarityMax: 2 } },

    // EIXO 4 — PALAVRÁRIO PARTE 3 (VERBOS COTIDIANOS • TIRAS 4 QUADROS • CICLO CAMILA)
    { id: 'E4_V1', code: '4.13', axis: 'EIXO_PALAVRAS', sectionGroup: 'Parte 3 • Verbos Cotidianos (Ações)', prereqs: ['CAM_6'], repertoireType: 'COMPREHENSION', isDigitalOnly: true, title: 'Gaveta V1 • Alimentação e Higiene', desc: 'Ações cotidianas de alimentação e higiene com generalização morfológica (Var 1 Infinitivo → Var 2 Presente/Passado/Futuro).', engine: 'CAMILA_CYCLE_ENGINE', subType: 'CAMILA_VERBS' },
    { id: 'E4_V2', code: '4.14', axis: 'EIXO_PALAVRAS', sectionGroup: 'Parte 3 • Verbos Cotidianos (Ações)', prereqs: ['E4_V1'], repertoireType: 'COMPREHENSION', isDigitalOnly: true, title: 'Gaveta V2 • Corpo e Deslocamento', desc: 'Ações motoras e de deslocamento com tiras sequenciais de 4 quadros e flexão verbal na Var 2.', engine: 'CAMILA_CYCLE_ENGINE', subType: 'CAMILA_VERBS' },
    { id: 'E4_V3', code: '4.15', axis: 'EIXO_PALAVRAS', sectionGroup: 'Parte 3 • Verbos Cotidianos (Ações)', prereqs: ['E4_V2'], repertoireType: 'COMPREHENSION', isDigitalOnly: true, title: 'Gaveta V3 • Ações com Objetos', desc: 'Manipulação funcional de objetos do dia a dia no Ciclo Camila com flexão verbal na Var 2.', engine: 'CAMILA_CYCLE_ENGINE', subType: 'CAMILA_VERBS' },
    { id: 'E4_V4', code: '4.16', axis: 'EIXO_PALAVRAS', sectionGroup: 'Parte 3 • Verbos Cotidianos (Ações)', prereqs: ['E4_V3'], repertoireType: 'COMPREHENSION', isDigitalOnly: true, title: 'Gaveta V4 • Brincadeira e Movimento', desc: 'Ações lúdicas e musicais em tiras sequenciais de 4 quadros com flexão verbal na Var 2.', engine: 'CAMILA_CYCLE_ENGINE', subType: 'CAMILA_VERBS' },
    { id: 'E4_V5', code: '4.17', axis: 'EIXO_PALAVRAS', sectionGroup: 'Parte 3 • Verbos Cotidianos (Ações)', prereqs: ['E4_V4'], repertoireType: 'COMPREHENSION', isDigitalOnly: true, title: 'Gaveta V5 • Rotina Escolar', desc: 'Verbos essenciais de sala de aula no Ciclo Camila com generalização de tempo verbal na Var 2.', engine: 'CAMILA_CYCLE_ENGINE', subType: 'CAMILA_VERBS' },
    { id: 'E4_V6', code: '4.18', axis: 'EIXO_PALAVRAS', sectionGroup: 'Parte 3 • Verbos Cotidianos (Ações)', prereqs: ['E4_V5'], repertoireType: 'COMPREHENSION', isDigitalOnly: true, title: 'Gaveta V6 • Interação e Postura', desc: 'Verbos de interação social e postura corporal em tiras sequenciais no Ciclo Camila.', engine: 'CAMILA_CYCLE_ENGINE', subType: 'CAMILA_VERBS' },

    // EIXO 4 — PALAVRÁRIO PARTE 4 (CATEGORIAS FUNCIONAIS, RELAÇÕES E MICROFRASES)
    { id: 'E4_P1', code: '4.19', axis: 'EIXO_PALAVRAS', sectionGroup: 'Parte 4 • Categorias Funcionais e Relações', prereqs: ['CAM_6'], repertoireType: 'COMPREHENSION', isDigitalOnly: true, title: 'Posse • Meu, Seu e Nosso', desc: 'Etapa 0 observacional com avatares (Aluno, Aplicador e Compartilhado) + aquisição M/F e microfrases.', engine: 'CAMILA_CYCLE_ENGINE', subType: 'CAMILA_POSSESSION' },
    { id: 'E4_A1', code: '4.20', axis: 'EIXO_PALAVRAS', sectionGroup: 'Parte 4 • Categorias Funcionais e Relações', prereqs: ['CAM_6'], repertoireType: 'COMPREHENSION', title: 'Atributos e Estados', desc: 'Contrastes visuais em objeto-âncora único (Grande/Pequeno, Limpo/Sujo, Quente/Frio) com flexão M/F e microfrases.', engine: 'CAMILA_CYCLE_ENGINE', subType: 'CAMILA_ATTRIBUTES' },
    { id: 'E4_E1', code: '4.21', axis: 'EIXO_PALAVRAS', sectionGroup: 'Parte 4 • Categorias Funcionais e Relações', prereqs: ['CAM_6'], repertoireType: 'COMPREHENSION', title: 'Espaço Concreto', desc: 'Relações espaciais 2D (Dentro, Fora, Em cima, Embaixo, Perto, Longe) com troca de referente na Var 2 e microfrases.', engine: 'CAMILA_CYCLE_ENGINE', subType: 'CAMILA_SPACE' },
    { id: 'E4_N1', code: '4.22', axis: 'EIXO_PALAVRAS', sectionGroup: 'Parte 4 • Categorias Funcionais e Relações', prereqs: ['E4_V1'], repertoireType: 'COMPREHENSION', isDigitalOnly: true, title: 'Negação Contrastiva', desc: 'Competição afirmação vs. negação na mesma tríade (Var 1 Ações com recusa + X; Var 2 Identidade com verbo É) e microfrases.', engine: 'CAMILA_CYCLE_ENGINE', subType: 'CAMILA_NEGATION' },

    // EIXO 5 — FRASES, FLUÊNCIA & SENTIDO
    { id: 'E5_1', code: '5.1', axis: 'EIXO_FRASES', sectionGroup: 'Fluência e Prosódia', prereqs: ['SIL_G1_PF'], repertoireType: 'FLUENCY', title: 'Fluência • PCPM & Prosódia', desc: 'Camada A de automaticidade lexical comparativa e Camada B de leitura conectada em 60s com PCPM e prosódia.', engine: 'FLUENCY', subType: 'SPRINT_3S' },
    { id: 'E5_2', code: '5.2', axis: 'EIXO_FRASES', sectionGroup: 'Sintaxe e Segmentação', prereqs: ['E3_4'], repertoireType: 'COMPREHENSION', title: 'Segmentação Lexical', desc: 'Ciclo 1 com apoio visual e Ciclo 2 em frase aglutinada sem dica.', engine: 'CRMTS', subType: 'WORD_SPACE' },
    { id: 'E5_3', code: '5.3', axis: 'EIXO_FRASES', sectionGroup: 'Fluência e Prosódia', prereqs: ['E5_1'], repertoireType: 'FLUENCY', title: 'Agrupamento Sintático', desc: 'Leitura prosódica de frases curtas com pausas naturais.', engine: 'DTT', subType: 'SYNTACTIC_GROUP' },
    { id: 'E5_4', code: '5.4', axis: 'EIXO_FRASES', sectionGroup: 'Sintaxe e Segmentação', prereqs: ['E5_2'], repertoireType: 'COMPREHENSION', title: 'Composição de Frases', desc: 'Montagem ordenada de frases ditadas com marcação de espaço.', engine: 'CRMTS', subType: 'SENTENCE_BUILD' },
    { id: 'E5_5', code: '5.5', axis: 'EIXO_FRASES', sectionGroup: 'Compreensão Leitora', prereqs: ['E5_3'], repertoireType: 'COMPREHENSION', title: 'Compreensão WH', desc: 'Responder Quem, O que fez, O quê e Onde em frases geradas dinamicamente.', engine: 'MTS', subType: 'SYNTACTIC_WH' },
    { id: 'E5_6', code: '5.6', axis: 'EIXO_FRASES', sectionGroup: 'Compreensão Leitora', prereqs: ['E5_5'], repertoireType: 'COMPREHENSION', title: 'Coerência e Narrativa', desc: 'Identificar palavra intrusa e ordenar sequência cronológica.', engine: 'CRMTS', subType: 'NARRATIVE_COHERENCE' },
    { id: 'E5_7', code: '5.7', axis: 'EIXO_FRASES', sectionGroup: 'Compreensão Leitora', prereqs: ['E5_5'], repertoireType: 'COMPREHENSION', title: 'Compreensão Oral vs. Leitora', desc: 'Passagens pareadas em Modo A exclusivamente em áudio e Modo B em leitura silenciosa estrita.', engine: 'MTS', subType: 'ORAL_VS_READING_COMP' }
];

/* ============================================================================
   10. UNIDADES TEMÁTICAS ESCOLARES POVOADAS (EIXO 6 — OFICINA & LIVRES)
   ============================================================================ */
const THEMATIC_UNITS = [
    {
        id: 'TU_ANIMAIS',
        code: 'TEMA 1',
        axis: 'EIXO_OFICINA',
        repertoireType: 'VOCAB_SEMANTIC',
        title: 'Reino Animal',
        desc: 'Animais domésticos e selvagens com categorização semântica ou decodificação regular.',
        bnccTag: 'EF01LP05',
        categories: ['ANIMAL'],
        subCategories: ['DOMESTICO', 'SELVAGEM'],
        subCatLabels: { DOMESTICO: 'Doméstico', SELVAGEM: 'Selvagem' },
        modes: ['EQUIVALENCIA', 'FONICA']
    },
    {
        id: 'TU_ALIMENTOS',
        code: 'TEMA 2',
        axis: 'EIXO_OFICINA',
        repertoireType: 'VOCAB_SEMANTIC',
        title: 'Alimentos e Feira',
        desc: 'Frutas, vegetais, pratos e bebidas do cotidiano escolar e familiar.',
        bnccTag: 'EF01LP07',
        categories: ['COMIDA'],
        subCategories: ['FRUTA_VEGETAL', 'PRATO_BEBIDA'],
        subCatLabels: { FRUTA_VEGETAL: 'Fruta / Vegetal', PRATO_BEBIDA: 'Prato / Bebida' },
        modes: ['EQUIVALENCIA', 'FONICA']
    },
    {
        id: 'TU_ESCOLA',
        code: 'TEMA 3',
        axis: 'EIXO_OFICINA',
        repertoireType: 'VOCAB_SEMANTIC',
        title: 'Escola e Objetos',
        desc: 'Materiais escolares e objetos comuns da sala de aula e do dia a dia.',
        bnccTag: 'EF01LP08',
        categories: ['OBJETO'],
        subCategories: ['ESCOLAR', 'COTIDIANO'],
        subCatLabels: { ESCOLAR: 'Escolar', COTIDIANO: 'Cotidiano' },
        modes: ['EQUIVALENCIA', 'FONICA']
    },
    {
        id: 'TU_CASA_NAT',
        code: 'TEMA 4',
        axis: 'EIXO_OFICINA',
        repertoireType: 'VOCAB_SEMANTIC',
        title: 'Casa e Natureza',
        desc: 'Espaços de convivência, ambientes e elementos naturais.',
        bnccTag: 'EF02LP04',
        categories: ['LUGAR', 'NATUREZA'],
        subCategories: ['CASA_LUGAR', 'NATUREZA_CLIMA'],
        subCatLabels: { CASA_LUGAR: 'Lugar / Casa', NATUREZA_CLIMA: 'Natureza' },
        modes: ['EQUIVALENCIA', 'FONICA']
    }
];

/* ============================================================================
   10.1 BIBLIOTECA GRADUADA DE FLUÊNCIA EM TEXTO CONECTADO (E5_1 — CAMADA B)
   ============================================================================ */
const FLUENCY_PASSAGES_DB = [
    {
        id: 'FL_G1_A',
        gear: 'GEAR_1',
        title: 'O Gato e a Bola',
        text: 'O gato viu a bola na sala. A bola rolou ate o pe do sofa. O menino pegou a bola e jogou no tapete. O gato pulou alto, pegou a bola e deitou na cama fofa. A menina riu e deu leite ao gato.'
    },
    {
        id: 'FL_G1_B',
        gear: 'GEAR_1',
        title: 'O Bolo da Tia',
        text: 'A tia fez um bolo de fubá na panela. O menino pegou o copo de suco e colocou tudo na mesa. A menina comeu uma fatia de bolo e bebeu o suco. O pato viu a janela aberta e veio ate a casa.'
    },
    {
        id: 'FL_G2_A',
        gear: 'GEAR_2',
        title: 'O Barco no Mar',
        text: 'Na tarde de sol, Carlos levou seu barco azul ate a margem do lago. Ele guardou o balde perto da arvore e colocou a bolsa sobre a pedra. Uma tartaruga subiu devagar pela borda da agua calma. Perto dali, um pardal pousou no galho verde. Carlos pegou o caderno, anotou tudo com calma e voltou para casa antes do jantar com um sorriso largo.'
    },
    {
        id: 'FL_G2_B',
        gear: 'GEAR_2',
        title: 'A Torta de Mel',
        text: 'Marta preparou uma torta doce com mel e carne assada no forno da cozinha. Ela pegou o garfo, a colher e uma jarra de agua gelada para servir a familia. Seu irmao abriu a porta do quintal para chamar o avo que cuidava do jardim. Todos sentaram ao redor da mesa, elogiaram o sabor da torta e conversaram ate o final da tarde.'
    },
    {
        id: 'FL_G3_A',
        gear: 'GEAR_3',
        title: 'O Piquenique no Campo',
        text: 'No domingo de manha, Lucas e Amanda organizaram um lanche especial no campo perto da ponte. Eles colocaram manga, morango, biscoito, pudim e suco gelado dentro de um cesto bem grande. Quando chegaram ao banco de madeira, o vento balancou as nuvens e trouxe um cheiro bom de mato fresco. Um esquilo curioso desceu do tronco, pegou uma pequena migalha de pao e correu depressa. Antes de voltar, os amigos juntaram toda a embalagem na pasta e deixaram o parque limpo.'
    },
    {
        id: 'FL_G3_B',
        gear: 'GEAR_3',
        title: 'A Lanterna na Fazenda',
        text: 'Durante as ferias na fazenda, Renato decidiu explorar o galpao antigo junto com sua prima Fernanda. Eles levaram uma lanterna forte, um lapis e uma lista para registrar cada descoberta. No canto da parede, encontraram um tambor colorido, um pente de madeira e uma bussola brilhante guardada dentro de uma caixa de metal. Um pombo branco passou voando pela janela aberta e pousou na cerca de bambu. Os dois riram muito da surpresa e mostraram o tesouro encontrado aos tios durante o jantar.'
    },
    {
        id: 'FL_G4_A',
        gear: 'GEAR_4',
        title: 'A Viagem de Trem',
        text: 'Logo cedo, Clara e Bruno embarcaram no trem brilhante que cruzava as montanhas verdes ate o clube da praia. Pela janela de vidro limpo, as criancas observaram tratores trabalhando na plantacao, cavalos correndo livres pelo campo e flores amarelas abrindo sob o sol claro. Na mochila, Bruno guardava seu livro predileto sobre planetas distantes, uma flauta pequena e um caderno cheio de desenhos criativos. Quando o trem parou na estacao central, os avos esperavam perto da placa principal com um grande prato de brigadeiro fresco. Foi uma aventura tranquila, cheia de descobertas e boas historias para contar na escola na segunda-feira.'
    },
    {
        id: 'FL_G4_B',
        gear: 'GEAR_4',
        title: 'A Horta da Escola',
        text: 'Toda quarta-feira, a turma do terceiro ano prepara a horta coletiva nos fundos da escola. Primeiro, o grupo recolhe as folhas secas do chao e limpa os canteiros com cuidado para plantar sementes de brocolis, tomate, milho e cenoura. Em seguida, as criancas regam a terra fresca enquanto observam joaninhas, grilos e abelhas trabalhando entre as plantas. A professora explica como a luz solar, a chuva equilibrada e a protecao do solo ajudam cada broto a crescer forte e saudavel. No fim do bimestre, os estudantes colhem as frutas e verduras, organizam uma salada colorida na cozinha e celebram juntos o resultado do trabalho em equipe.'
    }
];

/* ============================================================================
   10.2 COMPREENSÃO ORAL (MODO A) VS. LEITORA (MODO B) — PARES EQUIVALENTES (E5_7)
   ============================================================================ */
const COMPREHENSION_PASSAGES_DB = [
    {
        pairId: 'COMP_G1',
        gear: 'GEAR_1',
        title: 'Cotidiano em Casa (Gear 1)',
        oral: {
            title: 'O Pato no Lago',
            text: 'O pato nadou no lago azul pela manha. Ele viu um sapo verde em cima da folha. O sapo pulou na agua fria e espirrou gotas no pato. Depois, os dois descansaram na pedra quente sob o sol.',
            questions: [
                { type: 'LITERAL', question: 'Onde o pato nadou pela manha?', correct: 'NO LAGO AZUL', distractors: ['NA SALA', 'NA CAMA', 'NO PARQUE'] },
                { type: 'INFERENTIAL', question: 'Por que o pato ficou molhado de gotas?', correct: 'PORQUE O SAPO PULOU NA AGUA', distractors: ['PORQUE CHOVEU FORTE', 'PORQUE ELE BEBEU SUCO', 'PORQUE CAIU NO MATO'] },
                { type: 'SEQUENCE', question: 'O que aconteceu por ultimo na historia?', correct: 'ELES DESCANSARAM NA PEDRA', distractors: ['O PATO VIU O SAPO', 'O SAPO SUBIU NA FOLHA', 'O PATO FOI PARA CASA'] }
            ]
        },
        reading: {
            title: 'O Gato na Sala',
            text: 'O gato subiu no sofa macio da sala. Ele viu uma bola rolar perto da mesa. O gato desceu rapido, chutou a bola com a pata e correu ate a janela. Depois, ele bebeu leite na tigela e dormiu.',
            questions: [
                { type: 'LITERAL', question: 'Onde o gato subiu no inicio da historia?', correct: 'NO SOFA DA SALA', distractors: ['NA ARVORE', 'NO TELHADO', 'NO BARCO'] },
                { type: 'INFERENTIAL', question: 'Por que o gato desceu rapido do sofa?', correct: 'PARA BRINCAR COM A BOLA', distractors: ['PORQUE OUVIU CHUVA', 'PORQUE ESTAVA COM FRIO', 'PORQUE A PORTA FECHOU'] },
                { type: 'SEQUENCE', question: 'O que o gato fez por ultimo?', correct: 'BEBEU LEITE E DORMIU', distractors: ['SUBIU NO SOFA', 'CHUTOU A BOLA', 'OLHOU A JANELA'] }
            ]
        }
    },
    {
        pairId: 'COMP_G2',
        gear: 'GEAR_2',
        title: 'Passeios e Descobertas (Gear 2)',
        oral: {
            title: 'A Carta do Avo',
            text: 'Pedro encontrou uma carta azul perto da porta da cozinha. Ele abriu o papel com calma e leu o recado do avo. O avo avisou que traria um barco de madeira e mel fresco no sabado. Pedro guardou a carta na carteira e correu para contar a novidade a mae.',
            questions: [
                { type: 'LITERAL', question: 'O que Pedro encontrou perto da porta?', correct: 'UMA CARTA AZUL', distractors: ['UM MARTELO NOVO', 'UMA BOLSA VERDE', 'UM BALDE CHEIO'] },
                { type: 'INFERENTIAL', question: 'Como Pedro provavelmente se sentiu ao ler o recado?', correct: 'ANIMADO COM A VISITA DO AVO', distractors: ['TRISTE POR PERDER O BARCO', 'ASSUSTADO COM O BARULHO', 'CANSADO DE ARRUMAR A SALA'] },
                { type: 'SEQUENCE', question: 'O que Pedro fez logo depois de guardar a carta?', correct: 'CONTOU A NOVIDADE A MAE', distractors: ['ABRIU O PAPEL COM CALMA', 'COMEU MEL NO QUINTAL', 'MONTOU O BARCO DE MADEIRA'] }
            ]
        },
        reading: {
            title: 'A Bolsa no Parque',
            text: 'Carla levou sua bolsa vermelha para o parque perto de casa. Ela tirou uma torta de banana e uma garrafa de agua para o lanche. De repente, um pardal pousou perto do banco olhando para as migalhas. Carla colocou um pedacinho de pao no chao e observou o passaro comer antes de voltar.',
            questions: [
                { type: 'LITERAL', question: 'O que Carla tirou da bolsa vermelha?', correct: 'TORTA DE BANANA E AGUA', distractors: ['CADERNO E LAPIS', 'SORVETE E MEL', 'JARRA E COLHER'] },
                { type: 'INFERENTIAL', question: 'Por que o pardal pousou perto do banco de Carla?', correct: 'PORQUE QUERIA COMER AS MIGALHAS', distractors: ['PORQUE ESTAVA PROCURANDO UM NINHO', 'PORQUE A CHUVA COMECOU', 'PORQUE O PARQUE FECHOU'] },
                { type: 'SEQUENCE', question: 'O que Carla fez antes de voltar para casa?', correct: 'OBSERVOU O PASSARO COMER', distractors: ['GUARDAR A BOLSA NO ARMÁRIO', 'COMPROU OUTRA TORTA', 'CORREU PARA A ESCOLA'] }
            ]
        }
    },
    {
        pairId: 'COMP_G3',
        gear: 'GEAR_3',
        title: 'Aventuras ao Ar Livre (Gear 3)',
        oral: {
            title: 'O Acampamento no Jardim',
            text: 'No fim da tarde, Tiago montou uma barraca simples no jardim com ajuda do pai. Eles levaram duas mantas macias, uma lanterna e um cesto com biscoitos. Quando escureceu, o vento balancou as arvores e as estrelas apareceram no ceu limpo. Tiago acendeu a lanterna, leu uma historia curta e dormiu tranquilo.',
            questions: [
                { type: 'LITERAL', question: 'Quem ajudou Tiago a montar a barraca?', correct: 'O PAI DE TIAGO', distractors: ['O IRMAO MAIS NOVO', 'A PROFESSORA DA ESCOLA', 'O VIZINHO DA RUA'] },
                { type: 'INFERENTIAL', question: 'Por que Tiago precisou acender a lanterna?', correct: 'PORQUE JA TINHA ESCURECIDO', distractors: ['PORQUE A CHUVA APAGOU A FOGUEIRA', 'PORQUE ELE PERDEU O TENIS', 'PORQUE O CESTO QUEBROU'] },
                { type: 'SEQUENCE', question: 'Qual foi a ordem correta dos acontecimentos?', correct: 'MONTOU A BARRACA, LEU E DORMIU', distractors: ['DORMIU, MONTOU A BARRACA E LEU', 'LEU NA SALA E FOI AO PARQUE', 'COMEU BISCOITO E DESMONTOU TUDO'] }
            ]
        },
        reading: {
            title: 'A Ponte da Fazenda',
            text: 'Na manha de sabado, Bianca caminhou com a tia ate a ponte de madeira da fazenda. Ela carregava uma pasta com folhas brancas e um estojo cheio de lapis coloridos. Ao olhar para o rio calmo, Bianca viu tres peixes prateados e um ganso branco nadando perto da margem. Ela sentou na grama seca, desenhou toda a paisagem e mostrou o desenho na volta.',
            questions: [
                { type: 'LITERAL', question: 'O que Bianca carregava dentro do estojo?', correct: 'LAPIS COLORIDOS', distractors: ['BISCOITOS E MANGA', 'UMA LANTERNA PEQUENA', 'PEDRAS DO RIO'] },
                { type: 'INFERENTIAL', question: 'Por que Bianca levou folhas brancas e lapis para a ponte?', correct: 'PORQUE PLANEJAVA DESENHAR A PAISAGEM', distractors: ['PORQUE IA FAZER UMA PROVA', 'PORQUE QUERIA PESCAR PEIXES', 'PORQUE ESQUECEU A MOCHILA'] },
                { type: 'SEQUENCE', question: 'O que Bianca fez logo depois de ver os peixes e o ganso?', correct: 'SENTOU NA GRAMA E DESENHOU', distractors: ['ATRAVESSOU A PONTE CORRENDO', 'ENTROU NO RIO PARA NADAR', 'VOLTOU SEM DESENHAR NADA'] }
            ]
        }
    },
    {
        pairId: 'COMP_G4',
        gear: 'GEAR_4',
        title: 'Projetos na Escola (Gear 4)',
        oral: {
            title: 'O Clube de Ciencias',
            text: 'Na sexta-feira, o grupo de Bruno apresentou um globo terrestre no clube de ciencias da escola. Primeiro, eles marcaram os oceanos com fita azul e os continentes com placas de papel verde. Durante a apresentacao, uma rajada de vento derrubou duas placas da mesa. Sem perder a calma, Bruno colou as pecas novamente e concluiu a explicacao sob aplausos da classe.',
            questions: [
                { type: 'LITERAL', question: 'Com que material o grupo marcou os continentes?', correct: 'PLACAS DE PAPEL VERDE', distractors: ['TINTA AMARELA', 'BLOCOS DE PLASTICO', 'FOLHAS SECAS'] },
                { type: 'INFERENTIAL', question: 'O que a atitude de Bruno mostrou quando as placas cairam?', correct: 'QUE ELE MANTEVE A CALMA E RESOLVEU O PROBLEMA', distractors: ['QUE ELE DESISTIU DA APRESENTACAO', 'QUE ELE ESQUECEU O TRABALHO EM CASA', 'QUE ELE CULPOU OS COLEGAS'] },
                { type: 'SEQUENCE', question: 'O que aconteceu imediatamente depois que o vento derrubou as placas?', correct: 'BRUNO COLOU AS PECAS NOVAMENTE', distractors: ['A CLASSE SAIU PARA O RECREIO', 'O GRUPO COMECOU A PINTAR O GLOBO', 'A PROFESSORA CANCELOU A AULA'] }
            ]
        },
        reading: {
            title: 'A Biblioteca do Bairro',
            text: 'Todo mes, Marina visita a biblioteca do bairro para escolher um livro novo de aventuras. Primeiro, ela consulta o caderno de registros na entrada e caminha devagar entre as prateleiras altas. Na ultima visita, o livro que ela procurava sobre dragoes e planetas estava emprestado para outra crianca. A bibliotecaria sugeriu uma historia sobre uma princesa inventora; Marina leu o primeiro capitulo ali mesmo e levou o livro encantada.',
            questions: [
                { type: 'LITERAL', question: 'Sobre que assunto era o livro que Marina procurava inicialmente?', correct: 'DRAGOES E PLANETAS', distractors: ['FLAUTAS E MUSICA', 'ANIMAIS DA FAZENDA', 'RECEITAS DE TORTA'] },
                { type: 'INFERENTIAL', question: 'Como sabemos que Marina gostou da sugestao da bibliotecaria?', correct: 'ELA LEU O PRIMEIRO CAPITULO E LEVOU O LIVRO ENCANTADA', distractors: ['ELA DEVOLVEU O LIVRO NO MESMO MINUTO', 'ELA SAIU DA BIBLIOTECA SEM NADA', 'ELA COMPROU OUTRO CADERNO'] },
                { type: 'SEQUENCE', question: 'O que Marina faz primeiro quando chega a biblioteca?', correct: 'CONSULTA O CADERNO DE REGISTROS', distractors: ['LE O PRIMEIRO CAPITULO', 'CONVERSA COM A BIBLIOTECARIA', 'PEGA O LIVRO DA PRATELEIRA'] }
            ]
        }
    }
];

/* ============================================================================
   10.3 PROTOCOLOS PADRONIZADOS DE APLICAÇÃO (CARTÃO DE PROTOCOLO RÁPIDO)
   ============================================================================ */
const MODULE_PROTOCOLS_DB = {
    DEFAULT: {
        verbalSd: 'Apresente o estímulo com comando curto e claro ("Mostre...", "Qual é...?" ou "Leia esta palavra").',
        allowedPrompts: 'Dica Gestual (PG), Verbal (PV), Modelo (PM) ou Física (PF) conforme hierarquia definida no PEI.',
        invalidCriteria: 'Marque INV (Inválida) se houver distração ambiental externa, interrupção de terceiros ou toque acidental na tela.'
    },
    MTS: {
        verbalSd: 'Garanta contato visual com o modelo e diga apenas a instrução-alvo ("Qual é igual?" ou "Toque em [estímulo]").',
        allowedPrompts: 'No modo Treino, aplicar dica imediata ou atrasada (PG/PV/PF). Em Sondagem, zero dicas.',
        invalidCriteria: 'Invalide (INV) se o aluno tocar antes da liberação do estímulo por esbarrão ou ruído brusco na sala.'
    },
    MULTIMTS: {
        verbalSd: 'Aponte a coluna da esquerda e diga: "Ligue cada item ao par correspondente". Não leia as palavras no teste.',
        allowedPrompts: 'Modelagem inicial no primeiro par durante o treino; em sondagem de equivalência, aguarde sem dica.',
        invalidCriteria: 'Invalide (INV) se houver interrupção no meio da prancha ou falha de carregamento de figura.'
    },
    CRMTS: {
        verbalSd: 'Entregue o modelo ou áudio e diga: "Monte a palavra na ordem certa". Na etapa de leitura limpa, não dê modelo vocal.',
        allowedPrompts: 'No degrau com modelo ou treino, dica gestual apontando a próxima sílaba/letra. Nos degraus 3–6, sem dica.',
        invalidCriteria: 'Invalide (INV) se o aprendiz não ouviu o áudio-modelo por ruído externo ou toque acidental.'
    },
    PHON_MODEL: {
        verbalSd: 'Emita o som isolado do fonema (não o nome da letra) e diga: "Faça este som comigo" / "Mostre o som".',
        allowedPrompts: 'Pista articulatória visual da boca + slide sonoro em C1; sem pista articulatória nos check-points.',
        invalidCriteria: 'Invalide (INV) se o áudio .ogg não reproduzir ou se houver barulho externo durante o som isolado.'
    },
    PHON_ID: {
        verbalSd: 'Reproduza o fonema isolado e diga: "Qual figura começa (ou termina) com este som?". Não diga o nome da letra.',
        allowedPrompts: 'Repetir o fonema isolado (marcar Repetiu Instrução) ou enfatizar levemente o som na palavra-alvo.',
        invalidCriteria: 'Invalide (INV) se o aprendiz não reconhecer a ilustração ou houver ruído durante o áudio.'
    },
    PHON_SYNTH: {
        verbalSd: 'Toque a sequência de fonemas e pergunte: "Que palavra formamos juntando esses sons?".',
        allowedPrompts: 'Reproduzir a sequência uma segunda vez com intervalo reduzido apenas em treino (registrar dica).',
        invalidCriteria: 'Invalide (INV) se o áudio travar no meio da sequência de fonemas.'
    },
    ELKONIN_BOXES: {
        verbalSd: 'Etapa 1: "Coloque uma ficha para cada som que você ouvir". Etapa 2: "Encaixe a letra de cada som".',
        allowedPrompts: 'Alongar os fonemas contínuos em treino (dica verbal PV); em sondagem, falar a palavra em ritmo natural.',
        invalidCriteria: 'Invalide (INV) se houver toque duplo involuntário na caixa de fichas.'
    },
    PHON_OMISSION: {
        verbalSd: 'Diga: "A palavra é [base]. Se tirarmos o som [alvo], o que sobra?".',
        allowedPrompts: 'Apoio visual destacado no Ciclo 1; em Ciclo 2 (fading), evitar apontar a letra removida.',
        invalidCriteria: 'Invalide (INV) se o aluno se confundir com ruído ambiente durante o fonema removido.'
    },
    WORD_FORMER: {
        verbalSd: 'Diga: "Troque a letra destacada para formar [alvo]" e, após montar, "Agora leia a palavra que você formou".',
        allowedPrompts: 'Reforçar o som da letra a trocar (PV) na montagem; não modelar a leitura final.',
        invalidCriteria: 'Invalide (INV) se o aplicador acidentalmente verbalizar a palavra após a troca antes da leitura.'
    },
    SPRINT_3S: {
        verbalSd: 'Camada A: "Leia cada palavra no seu ritmo". Camada B (60s): "Leia o texto em voz alta do começo até eu avisar; se travar, pode seguir".',
        allowedPrompts: 'Não fornecer dicas durante os 60s. Caso o aluno trave por mais de 3s em uma palavra, forneça a palavra e marque Omissão/Troca.',
        invalidCriteria: 'Use INV (Inválida) se o cronômetro for interrompido por barulho externo, tosse prolongada ou saída da cadeira.'
    },
    WORD_SPACE: {
        verbalSd: 'Ciclo 1: "Toque nos espaços entre as palavras". Ciclo 2: "Leia a frase colada e toque exatamente onde uma palavra termina".',
        allowedPrompts: 'No Ciclo 1, apontar o primeiro intervalo (PG). No Ciclo 2 (sondagem sem dica), não apontar fronteiras.',
        invalidCriteria: 'Invalide (INV) se ocorrer toque acidental entre duas letras adjacentes por deslize de dedo.'
    },
    ORAL_VS_READING_COMP: {
        verbalSd: 'Modo A (Oral): "Ouça a história com atenção e responda". Modo B (Leitora): "Leia a história sozinho e escolha a resposta".',
        allowedPrompts: 'PROIBIDO ler o texto em voz alta no Modo B (Leitura). Em Modo A, permite-se repetir o áudio 1 vez marcando Repetiu Instrução.',
        invalidCriteria: 'Invalide (INV) se alguém ler o texto em voz alta durante o Modo B ou se houver distração durante o áudio do Modo A.'
    },
    CAMILA_CYCLE: {
        verbalSd: 'Pré-treino: "Mostre [figura]" / "Ligue as iguais". Treino: "Ligue a palavra igual" (BC→C) e "Qual palavra combina com a figura?" (B→C). Sonda: 4 ciclos completos sem dica.',
        allowedPrompts: 'No Pré-treino e Treino, usar ajuda imediata/atrasada (PG/PV). No Pré-teste e na Sonda, zero dicas; qualquer erro no Pré-teste exige treino completo.',
        invalidCriteria: 'Invalide (INV) se houver interrupção externa, toque acidental ou falha de áudio em A→B / A→C.'
    },
    CAMILA_VERBS: {
        verbalSd: 'As tiras abrem congeladas no Quadro 1. No modelo (B→C), toque na tira para exibir 2 ciclos da ação. Nas comparações (C→B / A→B), use o botão Play no canto do cartão (máx. 3 vezes por tentativa).',
        allowedPrompts: 'No Pré-treino e Treino, aplicar ajuda gestual/verbal (PG/PV). No Pré-teste e Sonda, zero dicas; Var 1 avalia Infinitivo e Var 2 avalia Presente, Passado e Futuro.',
        invalidCriteria: 'Invalide (INV) se houver interrupção externa ou se o aluno não observou a animação da ação antes de responder.'
    },
    CAMILA_POSSESSION: {
        verbalSd: 'Na Etapa 0, pergunte: "Qual você quer para você?". Aguarde o aluno escolher e observe o pareamento automático do 2º (Aplicador) e 3º (Nosso) com áudio antes de iniciar a tríade.',
        allowedPrompts: 'Cena composta [Avatar + Objeto] sem sobrecarga de memória. Var 1 trabalha MEU/SEU/NOSSO; Var 2 realiza aquisição completa de MINHA/SUA/NOSSA.',
        invalidCriteria: 'Invalide (INV) se o aluno não acompanhou a Etapa 0 observacional ou se o gênero do aplicador não corresponder ao terapeuta.'
    },
    CAMILA_ATTRIBUTES: {
        verbalSd: 'Apresente o par de contraste no mesmo objeto-âncora e pergunte pela característica ("Qual é grande?", "Qual está limpo?").',
        allowedPrompts: 'Em treino, destaque o contraste visual (PG/PV). Na Sonda e Microfrases finais, zero dicas.',
        invalidCriteria: 'Invalide (INV) se houver distração externa ou confusão por falha visual na tela.'
    },
    CAMILA_SPACE: {
        verbalSd: 'Peça que o aluno observe a posição entre os dois elementos (Bola+Caixa na Var 1; Gato+Cesto na Var 2) e selecione a relação espacial correspondente.',
        allowedPrompts: 'Em treino, dica gestual apontando a posição relativa (PG). Na Sonda e Microfrases finais, zero dicas.',
        invalidCriteria: 'Invalide (INV) se houver interrupção externa ou toque acidental.'
    },
    CAMILA_NEGATION: {
        verbalSd: 'Atenção: afirmação e negação competem na mesma tríade! Na Var 1, deixe o aluno observar a ação/recusa; na Var 2, valide o tato negativo ("É BOLA" vs. "NÃO É BOLA").',
        allowedPrompts: 'Em treino, enfatizar o "NÃO" na instrução vocal apenas quando necessário (PV). Na Sonda e Microfrases, zero dicas.',
        invalidCriteria: 'Invalide (INV) se o aluno responder sem assistir à tira de ação na Var 1.'
    },
    SIL_WORD_TRAIN: {
        verbalSd: 'Etapa 1: reconhecimento. Etapa 2: "Monte a palavra com as sílabas". Etapa 3: "Ligue a palavra colorida à preta". Etapa 4: leitura e compreensão sem dica.',
        allowedPrompts: 'Apoio visual de sílabas coloridas nas etapas de ensino; zero dicas na sondagem final.',
        invalidCriteria: 'Invalide (INV) se houver distração externa ou esbarrão involuntário na montagem das sílabas.'
    }
};

function getModuleProtocol(modId, subType = null) {
    if (modId && MODULE_PROTOCOLS_DB[modId]) return MODULE_PROTOCOLS_DB[modId];
    if (subType && MODULE_PROTOCOLS_DB[subType]) return MODULE_PROTOCOLS_DB[subType];
    const idStr = String(modId || '');
    if (idStr.startsWith('FA_')) return MODULE_PROTOCOLS_DB.PHON_MODEL;
    if (idStr.startsWith('E4_V')) return MODULE_PROTOCOLS_DB.CAMILA_VERBS;
    if (idStr === 'E4_P1') return MODULE_PROTOCOLS_DB.CAMILA_POSSESSION;
    if (idStr === 'E4_A1') return MODULE_PROTOCOLS_DB.CAMILA_ATTRIBUTES;
    if (idStr === 'E4_E1') return MODULE_PROTOCOLS_DB.CAMILA_SPACE;
    if (idStr === 'E4_N1') return MODULE_PROTOCOLS_DB.CAMILA_NEGATION;
    if (idStr.startsWith('CAM_') || idStr.startsWith('E4_')) return MODULE_PROTOCOLS_DB.CAMILA_CYCLE;
    if (idStr.startsWith('SIL_W_')) return MODULE_PROTOCOLS_DB.SIL_WORD_TRAIN;
    return MODULE_PROTOCOLS_DB.DEFAULT;
}

/* ============================================================================
   11. VARIAÇÕES PRÉ-DEFINIDAS (6 ITENS EM GRUPOS DE 3 + REPERTÓRIO DIVERSO)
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
    'E1_5': { editable: true, min: 3, max: 12, variations: { 1: ['CORUJA', 'SACOLA', 'PEPINO', 'CAMISA', 'MOEDA', 'CANOA'], 2: ['RAPOSA', 'PIJAMA', 'CAMELO', 'PETECA', 'BUZINA', 'CABIDE'] } },
    'E2_PHON_SYNTH': { editable: true, min: 3, max: 12, variations: { 1: ['LATA', 'BULE', 'FITA', 'DEDO', 'GALO', 'VELA'], 2: ['MOLA', 'TELA', 'RODA', 'POTE', 'LAMA', 'VILA'] } },
    'E2_ELKONIN': { editable: true, min: 3, max: 12, variations: { 1: ['PATO', 'FOCA', 'RATO', 'SINO', 'NUVEM', 'BALDE'], 2: ['CHAVE', 'NINHO', 'CARRO', 'OSSO', 'MILHO', 'FOLHA'] } },

    // Transversais da Base
    'E3_3': { editable: true, min: 3, max: 12, variations: { 1: ['SAPATO', 'CANECA', 'TUCANO', 'MACACO', 'TAPETE', 'SALADA'], 2: ['MENINO', 'MENINA', 'TIJOLO', 'JACARÉ', 'BATATA', 'DOMINÓ'] } },
    'EX_TYPO_GEN': { editable: true, min: 3, max: 12, variations: { 1: ['COELHO', 'OVELHA', 'SABONETE', 'TELEFONE', 'PIRULITO', 'ABÓBORA'], 2: ['JOANINHA', 'CADERNO', 'MOCHILA', 'CANETA', 'BORRACHA', 'ESCOLA'] } },
    'E3_4': { editable: true, min: 3, max: 12, variations: { 1: ['FADA', 'BICO', 'FILA', 'NAVE', 'VASO', 'PIANO'], 2: ['LOTE', 'BOTE', 'NEVE', 'FIGO', 'SALA', 'MAPA'] } },
    'E3_5': { editable: true, min: 3, max: 12, variations: { 1: ['TETO', 'DADO', 'FOGO', 'MOLA', 'RODA', 'BULE'], 2: ['LATA', 'POTE', 'TELA', 'LAMA', 'VELA', 'SINO'] } },
    'EX_SEM_CAT': { editable: true, min: 3, max: 12, variations: { 1: ['CORUJA', 'PEPINO', 'SACOLA', 'RAPOSA', 'PIRULITO', 'TELEFONE'], 2: ['CAMELO', 'ABÓBORA', 'CAMISA', 'OVELHA', 'BATATA', 'MOCHILA'] } },

    // Eixo 3 — 4 Ciclos Opcionais de Treino de Palavras por Gear
    'SIL_W_G1': {
        editable: true, min: 3, max: 12,
        variations: {
            1: ['TA-PE-TE', 'LA-TA', 'MO-LA', 'FA-CA', 'BU-LE', 'RO-DA'],
            2: ['PE-TE-CA', 'NA-VI-O', 'VI-LA', 'SA-PA-TO', 'DE-DO', 'CA-BI-DE']
        }
    },
    'SIL_W_G2': {
        editable: true, min: 3, max: 12,
        variations: {
            1: ['MAR-TE-LO', 'BAL-DE', 'GAR-FO', 'CAR-TA', 'FA-ROL', 'UR-SO'],
            2: ['TOR-TA', 'BOL-SA', 'POR-CO', 'CO-LHER', 'JOR-NAL', 'POL-VO']
        }
    },
    'SIL_W_G3': {
        editable: true, min: 3, max: 12,
        variations: {
            1: ['BAN-CO', 'PEN-TE', 'PON-TE', 'MAN-GA', 'CIN-TO', 'ES-CA-DA'],
            2: ['TIN-TA', 'LAN-CHE', 'FES-TA', 'NU-VEM', 'ES-CO-VA', 'VES-TI-DO']
        }
    },
    'SIL_W_G4': {
        editable: true, min: 3, max: 12,
        variations: {
            1: ['TRA-TOR', 'PRE-GO', 'BRU-XA', 'CO-BRA', 'FLA-MIN-GO', 'GLO-BO'],
            2: ['PLA-CA', 'BRIN-CO', 'FRU-TA', 'ZE-BRA', 'TI-GRE', 'FLAU-TA']
        }
    },
    'E3_6': { editable: true, min: 3, max: 12, variations: { 1: ['BOLO', 'LATA', 'MOLA', 'TELA', 'FITA', 'BULE'], 2: ['POTE', 'FALA', 'LOTE', 'MATO', 'BOTA', 'RODA'] } },

    // Eixo 4 — Parte 1: Leitura Rudimentar (6 palavras fixas -> 2 blocos de 3 • Ciclo Camila)
    'CAM_1': { editable: true, min: 3, max: 12, variations: { 1: ['BOLA', 'MESA', 'DADO', 'CAMA', 'COPO', 'REDE'], 2: ['PIPA', 'VELA', 'SOFÁ', 'POTE', 'FACA', 'BULE'] } },
    'CAM_2': { editable: true, min: 3, max: 12, variations: { 1: ['GATO', 'SAPO', 'LOBO', 'PATO', 'RATO', 'GALO'], 2: ['VACA', 'TATU', 'FOCA', 'PEIXE', 'LEÃO', 'CORUJA'] } },
    'CAM_3': { editable: true, min: 3, max: 12, variations: { 1: ['BOLO', 'SUCO', 'PERA', 'PÃO', 'UVA', 'DOCE'], 2: ['CAJU', 'LEITE', 'OVO', 'FIGO', 'LIMÃO', 'MELÃO'] } },
    'CAM_4': { editable: true, min: 3, max: 12, variations: { 1: ['BOTA', 'LUVA', 'MEIA', 'LAÇO', 'CAMISA', 'SACOLA'], 2: ['MALA', 'FITA', 'ROUPA', 'SAPATO', 'PIJAMA', 'MOEDA'] } },
    'CAM_5': { editable: true, min: 3, max: 12, variations: { 1: ['LUA', 'FOGO', 'MATO', 'NEVE', 'TEIA', 'NOITE'], 2: ['LAGO', 'GOTA', 'RUA', 'LAMA', 'VILA', 'CANOA'] } },
    'CAM_6': { editable: true, min: 3, max: 12, variations: { 1: ['BANANA', 'PANELA', 'CAVALO', 'MACACO', 'CANECA', 'TAPETE'], 2: ['TOMATE', 'BONECA', 'JANELA', 'BATATA', 'SALADA', 'TUCANO'] } },

    // Eixo 4 — Parte 2: Complexidades Ortográficas (6 palavras fixas -> 2 blocos de 3 • Ciclo Camila)
    'E4_1': { editable: true, min: 3, max: 12, variations: { 1: ['CEBOLA', 'GIRAFA', 'COPO', 'CAMA', 'GATO', 'GEMA'], 2: ['CENOURA', 'GELO', 'GALO', 'DOCE', 'RELÓGIO', 'BICO'] } },
    'E4_2': { editable: true, min: 3, max: 12, variations: { 1: ['QUEIJO', 'FOGUETE', 'LEQUE', 'QUATRO', 'CAQUI', 'PARQUE'], 2: ['QUIABO', 'GUITARRA', 'AQUÁRIO', 'TANQUE', 'MANGUEIRA', 'GUARDA'] } },
    'E4_3': { editable: true, min: 3, max: 12, variations: { 1: ['CHAVE', 'ABELHA', 'CARRO', 'MILHO', 'GALINHA', 'FOLHA'], 2: ['CHUVA', 'NINHO', 'OSSO', 'VASSOURA', 'PÁSSARO', 'CACHORRO'] } },
    'E4_4': { editable: true, min: 3, max: 12, variations: { 1: ['MAÇÃ', 'ROSA', 'XÍCARA', 'PEIXE', 'CAIXA', 'MESA'], 2: ['LAÇO', 'CASA', 'TÁXI', 'PALHAÇO', 'CALÇA', 'EXAME'] } },
    'E4_5': { editable: true, min: 3, max: 12, variations: { 1: ['BARCO', 'SOL', 'DENTE', 'GARFO', 'URSO', 'PONTE'], 2: ['PORTA', 'PASTA', 'TAMBOR', 'BALDE', 'ESCOVA', 'NUVEM'] } },
    'E4_6': { editable: true, min: 3, max: 12, variations: { 1: ['PRATO', 'BLUSA', 'TREM', 'BRUXA', 'COBRA', 'TIGRE'], 2: ['FLOR', 'LIVRO', 'PLANTA', 'TRATOR', 'FLAUTA', 'ZEBRA'] } },

    // Eixo 4 — Parte 3: Verbos Cotidianos (Var 1 Infinitivo • Var 2 Presente/Passado/Futuro)
    'E4_V1': { editable: true, min: 3, max: 12, variations: { 1: ['CO-MER', 'BE-BER', 'LA-VAR', 'SE-CAR', 'DOR-MIR', 'LIM-PAR'], 2: ['CO-ME', 'BE-BE', 'LA-VOU', 'SE-COU', 'DOR-MI-RÁ', 'LIM-PA-RÁ'] } },
    'E4_V2': { editable: true, min: 3, max: 12, variations: { 1: ['AN-DAR', 'COR-RER', 'PU-LAR', 'CA-IR', 'SU-BIR', 'DES-CER'], 2: ['AN-DA', 'COR-RE', 'PU-LOU', 'CA-IU', 'SU-BI-RÁ', 'DES-CE-RÁ'] } },
    'E4_V3': { editable: true, min: 3, max: 12, variations: { 1: ['A-BRIR', 'FE-CHAR', 'PE-GAR', 'SOL-TAR', 'PU-XAR', 'RO-LAR'], 2: ['A-BRE', 'FE-CHA', 'PE-GOU', 'SOL-TOU', 'PU-XA-RÁ', 'RO-LA-RÁ'] } },
    'E4_V4': { editable: true, min: 3, max: 12, variations: { 1: ['JO-GAR', 'CHU-TAR', 'DAN-ÇAR', 'CAN-TAR', 'BRIN-CAR', 'TO-CAR'], 2: ['JO-GA', 'CHU-TA', 'DAN-ÇOU', 'CAN-TOU', 'BRIN-CA-RÁ', 'TO-CA-RÁ'] } },
    'E4_V5': { editable: true, min: 3, max: 12, variations: { 1: ['LER', 'PIN-TAR', 'COR-TAR', 'CO-LAR', 'MON-TAR', 'TI-RAR'], 2: ['LÊ', 'PIN-TA', 'COR-TOU', 'CO-LOU', 'MON-TA-RÁ', 'TI-RA-RÁ'] } },
    'E4_V6': { editable: true, min: 3, max: 12, variations: { 1: ['SEN-TAR', 'PA-RAR', 'O-LHAR', 'BEI-JAR', 'CHO-RAR', 'FA-LAR'], 2: ['SEN-TA', 'PA-RA', 'O-LHOU', 'BEI-JOU', 'CHO-RA-RÁ', 'FA-LA-RÁ'] } },

    // Eixo 4 — Parte 4: Categorias Funcionais e Relações (Pacote 3)
    'E4_P1': { editable: true, min: 3, max: 6, variations: { 1: ['MEU', 'SEU', 'NOS-SO'], 2: ['MI-NHA', 'SU-A', 'NOS-SA'] } },
    'E4_A1': { editable: true, min: 3, max: 12, variations: { 1: ['GRAN-DE', 'PE-QUE-NO', 'LIM-PO', 'SU-JO', 'QUEN-TE', 'FRI-O'], 2: ['GRAN-DE', 'PE-QUE-NA', 'LIM-PA', 'SU-JA', 'QUEN-TE', 'FRI-A'] } },
    'E4_E1': { editable: true, min: 3, max: 12, variations: { 1: ['DEN-TRO', 'FO-RA', 'EM CI-MA', 'EM-BAI-XO', 'PER-TO', 'LON-GE'], 2: ['DEN-TRO', 'FO-RA', 'EM CI-MA', 'EM-BAI-XO', 'PER-TO', 'LON-GE'] } },
    'E4_N1': { editable: true, min: 3, max: 12, variations: { 1: ['CO-ME', 'NÃO CO-ME', 'BE-BE', 'NÃO BE-BE', 'A-BRE', 'NÃO A-BRE'], 2: ['É BO-LA', 'NÃO É BO-LA', 'É GA-TO', 'NÃO É GA-TO', 'É BO-LO', 'NÃO É BO-LO'] } },

    // Eixo 5 — Frases, Fluência e Sentido
    'E5_1': { editable: true, min: 4, max: 16, variations: { 1: ['CORUJA', 'SAPATO', 'BONECA', 'CAVALO', 'TOMATE', 'CANECA', 'TUCANO', 'MACACO'], 2: ['PORTA', 'BARCO', 'PRATO', 'LIVRO', 'CHAVE', 'CARRO', 'DENTE', 'PASTA'] } },
    'E5_2': { editable: true, min: 2, max: 10, variations: { 1: ['O GATO PULOU', 'A BOLA ROLOU', 'O SAPO PULOU', 'A VACA COMEU'], 2: ['O PATO NADOU', 'O MENINO LEU', 'A MENINA RIU', 'O BOLO ASSOU'] } },
    'E5_3': { editable: true, min: 2, max: 10, variations: { 1: ['O gato bebeu o leite.', 'A menina chutou a bola.', 'O menino comeu o bolo.', 'O sapo pulou no lago.'], 2: ['O pato nadou no rio.', 'A vaca comeu o mato.', 'O rato fugiu do gato.', 'O lobo uivou na lua.'] } },
    'E5_4': { editable: true, min: 2, max: 10, variations: { 1: ['O GATO BEBEU LEITE', 'A MENINA CHUTOU A BOLA', 'O MENINO COMEU BOLO', 'O SAPO PULOU NO LAGO', 'O PATO NADOU NO RIO'], 2: ['A VACA COMEU MATO', 'O RATO FUGIU DO GATO', 'A BONECA CAIU DA CAMA', 'O BOLO ESTA NA MESA', 'A MALA ESTA NA SALA'] } },
    'EX_SYL_COUNT': { editable: true, min: 3, max: 12, variations: { 1: ['PÉ', 'SOFÁ', 'TOMATE', 'PANELA', 'SAPATO', 'ABACAXI'], 2: ['SOL', 'LOBO', 'CAVALO', 'MACACO', 'BONECA', 'BORBOLETA'] } }
};

/* ============================================================================
   12. BANCOS AUXILIARES & MOTOR GERADOR SINTÁTICO COMBINATÓRIO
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
   13. ECONOMIA DE FICHAS (PADRÃO BLOCK), ARCADE E MANIFESTO OFFLINE COMPLETO
   ============================================================================ */
const DEFAULT_TOKEN_STATE = {
    balance: 0,
    totalEarned: 0,
    rules: {
        enabled: true,
        schedule: 'BLOCK',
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


/* MANIFESTO COMPLETO PARA PRÉ-CARREGAMENTO OFFLINE NA SPLASH SCREEN (v4.4.0) */
function getFullOfflineAssetsManifest() {
  const core = [
    './',
    './index.html',
    './style.css',
    './animations.css',
    './avatar/avatar-studio.css',
    './database.js',
    './animations.js',
    './avatar/avatar-parts.js',
    './avatar/avatar-studio.js',
    './auth.js',
    './sync.js',
    './app.js',
    './manifest.json',
    './tools/fatiador-4x4.html',
    './assets/fontes/MamaeQueNosFaz.ttf'
  ];
  const backgrounds = [
    './assets/img/bg/bg-gatekeeper.webp',
    './assets/img/bg/bg-lobby.webp',
    './assets/img/bg/bg-home.webp',
    './assets/img/bg/bg-dashboard.webp',
    './assets/img/bg/bg-complements.webp',
    './assets/img/bg/bg-settings.webp',
    './assets/img/bg/bg-game-default.webp',
    './assets/img/bg/bg-game-n1.webp',
    './assets/img/bg/bg-game-fonologico.webp',
    './assets/img/bg/bg-game-silabario.webp',
    './assets/img/bg/bg-game-palavrario.webp',
    './assets/img/bg/bg-game-n5.webp',
    './assets/img/bg/bg-game-personalizados.webp'
  ];
  const uiAssets = [
    './assets/icons/coin.webp',
    './assets/icons/role-analista.webp',
    './assets/icons/role-aplicador.webp',
    './assets/icons/home-iniciar.webp',
    './assets/icons/home-telemetria.webp',
    './assets/icons/home-complementos.webp',
    './assets/icons/home-configuracoes.webp',
    './assets/icons/comp-oficina.webp',
    './assets/icons/comp-fichas.webp',
    './assets/icons/comp-arcade.webp',
    './assets/icons/comp-impressao.webp',
    './assets/icons/comp-manuais.webp',
    './assets/icons/nav-pei.webp',
    './assets/icons/nav-base.webp',
    './assets/icons/nav-sons.webp',
    './assets/icons/nav-silabas.webp',
    './assets/icons/nav-palavras.webp',
    './assets/icons/nav-frases.webp',
    './assets/icons/nav-oficina.webp',
    './assets/img/cards/pivo-revisao.webp'
  ];
  const silabas = SYLLABLES_AUDIO_LIST.map(name => `./assets/audio/silabas/${name}.ogg`);
  const fonemasSet = new Set();
  Object.values(FONEMAS_AUDIO_MAP).forEach(entry => {
    if (typeof entry === 'string') fonemasSet.add(`./assets/audio/fonemas/${entry}`);
    else if (entry && typeof entry === 'object') {
      Object.values(entry).forEach(f => fonemasSet.add(`./assets/audio/fonemas/${f}`));
    }
  });
  const fonemas = Array.from(fonemasSet);
  const bocasSet = new Set();
  PHONOLOGICAL_ALPHABET_MODULES.forEach(pm => {
    if (!pm || pm.isCheckpoint || !pm.letter) return;
    const k = String(pm.letter).trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const v = String(pm.varIdx || '1').trim().toLowerCase();
    bocasSet.add(`./assets/img/bocas/b-${k}-${v}.webp`);
  });
  const bocas = Array.from(bocasSet);
  const palavrasSet = new Set();
  Object.values(WORD_BANK).forEach(e => {
    if (e && e.img && !e.isVerbStrip) {
      palavrasSet.add(e.img.startsWith('./') ? e.img : `./${e.img}`);
    }
  });
  if (typeof DEFAULT_REPO_WORDS_CATALOG !== 'undefined' && Array.isArray(DEFAULT_REPO_WORDS_CATALOG)) {
    DEFAULT_REPO_WORDS_CATALOG.forEach(slug => palavrasSet.add(`./assets/img/palavras/${slug}.webp`));
  }
  const palavras = Array.from(palavrasSet);
  const verbos = (typeof VERB_MODULES_MATRIX !== 'undefined')
    ? [
        ...VERB_MODULES_MATRIX.map(v => `./assets/img/verbos/${v.slug}-strip.webp`),
        './assets/img/verbos/nao-comer-strip.webp',
        './assets/img/verbos/nao-beber-strip.webp',
        './assets/img/verbos/nao-abrir-strip.webp'
      ]
    : [];
  const atributosSet = new Set();
  if (typeof ATTRIBUTE_ANCHORS !== 'undefined') {
    Object.values(ATTRIBUTE_ANCHORS).forEach(vObj => {
      Object.values(vObj.items || {}).forEach(it => {
        if (it && it.slug) atributosSet.add(`./assets/img/atributos/${it.slug}.webp`);
      });
    });
  }
  const espacoSet = new Set();
  if (typeof SPACE_ANCHORS !== 'undefined') {
    Object.values(SPACE_ANCHORS).forEach(vObj => {
      Object.values(vObj.items || {}).forEach(it => {
        if (it && it.slug) espacoSet.add(`./assets/img/espaco/${it.slug}.webp`);
      });
    });
  }
  const funcionais = [...atributosSet, ...espacoSet];
  return {
    groups: [
      { label: 'Preparando base do aplicativo...', urls: core },
      { label: 'Baixando cenários e fundos (BG)...', urls: backgrounds },
      { label: 'Salvando ícones e navegação...', urls: uiAssets },
      { label: 'Preparando áudios dos fonemas...', urls: fonemas },
      { label: 'Preparando áudios das sílabas...', urls: silabas },
      { label: 'Salvando bocas articulatórias...', urls: bocas },
      { label: 'Guardando figuras offline...', urls: palavras },
      { label: 'Guardando ações de verbos...', urls: verbos },
      { label: 'Guardando atributos e espaço...', urls: funcionais }
    ],
    all: [...new Set([...core, ...backgrounds, ...uiAssets, ...fonemas, ...silabas, ...bocas, ...palavras, ...verbos, ...funcionais])]
  };
}
