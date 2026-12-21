/* ============================================================================
   ALFAMTS - MOTOR PRINCIPAL (BLOCO 6A: SEÇÕES 5.0, 5, 6, 7 E 8 — v3.0.0)
   AVATAR PERSISTENTE • TRILHA VIVA • CARDS ILUSTRADOS • BARRA INFERIOR FIXA
   ============================================================================ */

/* ============================================================================
   5.0 CATÁLOGO DE FONTES, SVGS INLINE, ÁUDIO FONÊMICO E MOTOR DE MÍDIA
   ============================================================================ */
const CUSTOM_FONTS_CATALOG = [
    { id: 'GLOBAL', label: 'CAIXA ALTA', cssClass: '', casing: 'UPPER' },
    { id: 'LOWER',  label: 'minúsculas', cssClass: 'topo-lower', casing: 'LOWER' },
    { id: 'SERIF',  label: 'Serifada', cssClass: 'topo-serif', casing: 'ORIGINAL' },
    { id: 'SCHOOL', label: 'Cursiva (Mamãe Que Nos Faz)', cssClass: 'topo-school', casing: 'TITLE_CASE' },
    { id: 'MIX',    label: 'Alternar Automaticamente', cssClass: '', casing: 'MIX' }
];

function formatTextForFontCase(rawText, fontKey = 'GLOBAL') {
    const str = String(rawText || '').trim();
    if (!str) return '';

    const isSingleChar = (str.length === 1);
    const isSingleCharLower = (isSingleChar && str === str.toLowerCase() && str !== str.toUpperCase());

    if (fontKey === 'SCHOOL') {
        if (isSingleChar) {
            return isSingleCharLower ? str : str.toLowerCase();
        }
        if (!str.includes(' ') && str.length <= 2) {
            return str.toLowerCase();
        }
        const lower = str.toLowerCase();
        return lower.charAt(0).toUpperCase() + lower.slice(1);
    }

    if (fontKey === 'LOWER') {
        return str.toLowerCase();
    }

    return str;
}

const UI_SVGS = {
    volume: `<svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
    volumeSm: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>`,
    mic: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>`,
    eye: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
    hourglass: `<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/></svg>`,
    arrowRight: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    checkCircle: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
    check: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    undoMini: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg>`,
    touch: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"/><path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>`,
    spaceBar: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1"/></svg>`,
    backspace: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"/><line x1="18" y1="9" x2="12" y2="15"/><line x1="12" y1="9" x2="18" y2="15"/></svg>`,
    trophy: `<svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
    target: `<svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="var(--warning)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
    grid: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
    replay: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>`,
    coin: `<span style="display:inline-flex; align-items:center; justify-content:center;"><img src="./assets/icons/coin.webp" alt="" class="ui-icon-img ui-icon-coin-sm" draggable="false" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';"><span class="ui-icon-fallback" style="display:none;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M14.8 9A2 2 0 0 0 13 8h-2a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4h-2a2 2 0 0 1-1.8-1"/><path d="M12 6v2m0 8v2"/></svg></span></span>`,
    imageMini: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
    zap: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    bookOpen: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    chevronDown: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`,
    layers: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    lock: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    starCard: `<svg width="32" height="32" viewBox="0 0 24 24" fill="#FFC800" stroke="#D97706" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
};

/* CATÁLOGO DE SLUGS .WEBP DO REPOSITÓRIO (~400 IMAGENS DESACOPLADAS) */
const DEFAULT_REPO_WORDS_CATALOG = [
    'abacaxi', 'abelha', 'aquario', 'arvore', 'aviao', 'azeite', 'banana', 'barco',
    'batata', 'bebe', 'bico', 'blusa', 'boca', 'bola', 'bolo', 'boneca', 'bota',
    'bote', 'bruxa', 'bule', 'buzina', 'cabide', 'cachorro', 'caixa', 'caju', 'cama',
    'caneca', 'caqui', 'carro', 'carta', 'casa', 'cavalo', 'cebola', 'cenoura', 'chave',
    'chuva', 'cinto', 'cobra', 'cola', 'copo', 'coruja', 'dado', 'dedo', 'dente',
    'dez', 'dia', 'doce', 'escada', 'escova', 'espada', 'estrela', 'faca', 'fada',
    'fala', 'familia', 'figo', 'fila', 'fita', 'flauta', 'flor', 'foca', 'fofo',
    'fogo', 'foguete', 'folha', 'formiga', 'galinha', 'galo', 'garfo', 'gato', 'gelo',
    'gema', 'girafa', 'gola', 'gota', 'guitarra', 'ilha', 'jacare', 'janela', 'jiboia',
    'joaninha', 'jogo', 'laco', 'lago', 'lama', 'lata', 'leao', 'leite', 'leque',
    'limao', 'livro', 'lixo', 'lobo', 'lote', 'lua', 'luta', 'luva', 'maca',
    'macaco', 'mala', 'mamadeira', 'mao', 'martelo', 'mato', 'meia', 'melao', 'menina',
    'menino', 'mesa', 'milho', 'mola', 'moto', 'muleta', 'navio', 'ninho', 'noite',
    'nuvem', 'olho', 'osso', 'ovelha', 'ovo', 'panela', 'pao', 'passaro', 'pasta',
    'pata', 'pato', 'paz', 'pe', 'pedra', 'peixe', 'pente', 'peteca', 'pipa',
    'pirulito', 'placa', 'planta', 'ponte', 'porta', 'pote', 'prato', 'prego', 'quatro',
    'queijo', 'quiabo', 'rato', 'rede', 'rei', 'relogio', 'rio', 'roda', 'rosa',
    'roupa', 'rua', 'sabonete', 'sacola', 'salada', 'sapato', 'sapo', 'sino', 'sofa',
    'sol', 'suco', 'tambor', 'tapete', 'tatu', 'taxi', 'teia', 'tela', 'telefone',
    'teto', 'tia', 'tigre', 'tijolo', 'tio', 'tomate', 'trator', 'trem', 'tucano',
    'tudo', 'urso', 'uva', 'vaca', 'vassoura', 'vela', 'vila', 'violao', 'xale',
    'xicara', 'zebra', 'zero', '10', 'chiclete', 'cuscuz', 'camisa', 'nove', 'numero',
    'oito', 'seis', 'sete', 'mae', 'pai', 'carne', 'cinco', 'dois', 'frango', 'lasanha',
    'pizza', 'tres', 'um', 'fone', 'mause', 'microfone', 'notebook', 'tablet', 'teclado',
    'beterraba', 'castor', 'furao', 'gaivota', 'javali', 'lontra', 'ourico', 'pelicano',
    'abobora', 'abobrinha', 'couve', 'ervilha', 'espinafre', 'lentilha', 'pepino', 'rabanete', 'vagem',
    'camera', 'celular', 'computador', 'alicate', 'bateria', 'alface', 'brocolis', 'flamingo', 'golfinho',
    'rucula', 'tubarao', 'aguia', 'andorinha', 'camelo', 'corvo', 'elefante', 'gaviao', 'hipopotamo',
    'pardal', 'rinoceronte', 'coelho', 'esquilo', 'hamster', 'pinguim', 'pombo', 'raposa', 'texugo',
    'toupeira', 'furadeira', 'pandeiro', 'piano', 'saxofone', 'serrote', 'trena', 'violino', 'acelga',
    'alhoporo', 'camarao', 'couveflor', 'iguana', 'lagosta', 'lula', 'lapiseira', 'ostra', 'polvo',
    'alho', 'berinjela', 'cebolinha', 'coentro', 'inhame', 'mandioca', 'pimentao', 'repolho', 'salsa',
    'arroz', 'bife', 'camaleao', 'codorna', 'linguica', 'macarrao', 'salamandra', 'sopa', 'falcao',
    'apontador', 'caneta', 'estojo', 'gizdecera', 'lapisdecor', 'marcador', 'parafuso', 'triangulo', 'alpaca',
    'pneu', 'agua', 'tartaruga', 'telhado', 'lapis', 'caderno', 'colher', 'pires', 'tenis'
];

let repoWordsCatalog = (typeof REPO_WORDS_CATALOG !== 'undefined' && Array.isArray(REPO_WORDS_CATALOG))
    ? [...new Set([...REPO_WORDS_CATALOG, ...DEFAULT_REPO_WORDS_CATALOG])]
    : [...new Set(DEFAULT_REPO_WORDS_CATALOG)];

function toCleanSlug(rawStr) {
    return String(rawStr || '')
        .trim()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[;\/\-]/g, '')
        .replace(/[^a-z0-9_]/g, '');
}

async function loadRepoWordsCatalog() {
    try {
        const res = await fetch('assets/img/palavras/catalog.json');
        if (res.ok) {
            const list = await res.json();
            if (Array.isArray(list) && list.length > 0) {
                repoWordsCatalog = [...new Set([...repoWordsCatalog, ...list.map(s => toCleanSlug(s))])];
            }
        }
    } catch (e) {}
}

function getRepoWordWebpPath(wordOrSlug) {
    const slug = toCleanSlug(wordOrSlug);
    return `assets/img/palavras/${slug}.webp`;
}

function getPhonemeAudioPath(letter, varIdx = '1') {
    const k = String(letter || '').toUpperCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const entry = (typeof FONEMAS_AUDIO_MAP !== 'undefined') ? FONEMAS_AUDIO_MAP[k] : null;
    const isVowel = ['A', 'E', 'I', 'O', 'U'].includes(k);
    const prefix = isVowel ? 'v' : 'c';
    if (!entry) return `assets/audio/fonemas/${prefix}-${k.toLowerCase()}-${varIdx}.ogg`;
    if (typeof entry === 'string') return `assets/audio/fonemas/${entry}`;
    const file = entry[String(varIdx)] || entry['1'] || Object.values(entry)[0];
    return `assets/audio/fonemas/${file}`;
}

function getMouthImagePath(letter, varIdx = '1') {
    const k = String(letter || 'a').trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const v = String(varIdx || '1').trim().toLowerCase();
    return `assets/img/bocas/b-${k}-${v}.webp`;
}

function getMouthFallbackPath(letter, varIdx = '1') {
    const k = String(letter || 'a').trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const v = String(varIdx || '1').trim().toLowerCase();
    return `assets/img/b-${k}-${v}.webp`;
}

function buildMouthImgTagWithFallback(letter, varIdx = '1', styleStr = 'width:100%; height:100%; object-fit:contain;') {
    const primarySrc = getMouthImagePath(letter, varIdx);
    const fallbackSrc = getMouthFallbackPath(letter, varIdx);
    return `<img src="${primarySrc}" alt="Boca ${letter}" draggable="false" style="${styleStr}" onerror="if(this.src.indexOf('/bocas/')!==-1){this.src='${fallbackSrc}';}else{this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='flex';}">`;
}

let activePhonemeAudioObj = null;
let phonemeDoublePlayTimer = null;

function playPhonemeAudioFile(letter, varIdx = '1', playTwice = false) {
    if (phonemeDoublePlayTimer) { clearTimeout(phonemeDoublePlayTimer); phonemeDoublePlayTimer = null; }
    if (activePhonemeAudioObj) {
        try { activePhonemeAudioObj.pause(); activePhonemeAudioObj.currentTime = 0; } catch (e) {}
    }
    if (window.AlfaAnimations && typeof window.AlfaAnimations.triggerAudioWave === 'function') {
        window.AlfaAnimations.triggerAudioWave(null, playTwice ? 1800 : 1000);
    }

    const src = getPhonemeAudioPath(letter, varIdx);
    const playOnce = (onFinishCallback) => {
        try {
            const aud = new Audio(src);
            activePhonemeAudioObj = aud;
            aud.onended = () => {
                if (typeof onFinishCallback === 'function') onFinishCallback();
            };
            aud.onerror = () => {
                speakTTS(getPhoneticAudioModel(letter));
                if (typeof onFinishCallback === 'function') setTimeout(onFinishCallback, 400);
            };
            const playPromise = aud.play();
            if (playPromise !== undefined) {
                playPromise.catch(() => {
                    speakTTS(getPhoneticAudioModel(letter));
                    if (typeof onFinishCallback === 'function') setTimeout(onFinishCallback, 400);
                });
            }
        } catch (err) {
            speakTTS(getPhoneticAudioModel(letter));
            if (typeof onFinishCallback === 'function') setTimeout(onFinishCallback, 400);
        }
    };

    if (playTwice) {
        playOnce(() => {
            phonemeDoublePlayTimer = setTimeout(() => {
                playOnce(null);
            }, 600);
        });
    } else {
        playOnce(null);
    }
}

/* BANCO DE IMAGENS LOCAL (INDEXEDDB) */
const MEDIA_DB_NAME = 'AlfaMTS_MediaDB';
const MEDIA_STORE_NAME = 'custom_images';
let mediaDBInstance = null;
let customImagesCache = {};

function openMediaIndexedDB() {
    return new Promise((resolve) => {
        if (mediaDBInstance) return resolve(mediaDBInstance);
        if (!window.indexedDB) return resolve(null);
        const req = indexedDB.open(MEDIA_DB_NAME, 1);
        req.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains(MEDIA_STORE_NAME)) {
                db.createObjectStore(MEDIA_STORE_NAME, { keyPath: 'id' });
            }
        };
        req.onsuccess = (e) => {
            mediaDBInstance = e.target.result;
            resolve(mediaDBInstance);
        };
        req.onerror = () => resolve(null);
    });
}

async function loadAllCustomImagesIntoCache() {
    const db = await openMediaIndexedDB();
    if (!db) return;
    return new Promise((resolve) => {
        try {
            const tx = db.transaction(MEDIA_STORE_NAME, 'readonly');
            const store = tx.objectStore(MEDIA_STORE_NAME);
            const req = store.getAll();
            req.onsuccess = () => {
                customImagesCache = {};
                (req.result || []).forEach(item => {
                    customImagesCache[item.id] = item;
                });
                resolve();
            };
            req.onerror = () => resolve();
        } catch (e) {
            resolve();
        }
    });
}

async function saveCustomImageToIndexedDB(record) {
    const db = await openMediaIndexedDB();
    customImagesCache[record.id] = record;
    if (!db) return record;
    return new Promise((resolve) => {
        try {
            const tx = db.transaction(MEDIA_STORE_NAME, 'readwrite');
            tx.objectStore(MEDIA_STORE_NAME).put(record);
            tx.oncomplete = () => resolve(record);
            tx.onerror = () => resolve(record);
        } catch (e) {
            resolve(record);
        }
    });
}

async function deleteCustomImageFromIndexedDB(imgId) {
    delete customImagesCache[imgId];
    const db = await openMediaIndexedDB();
    if (!db) return;
    return new Promise((resolve) => {
        try {
            const tx = db.transaction(MEDIA_STORE_NAME, 'readwrite');
            tx.objectStore(MEDIA_STORE_NAME).delete(imgId);
            tx.oncomplete = () => resolve();
            tx.onerror = () => resolve();
        } catch (e) {
            resolve();
        }
    });
}

function compressAndConvertImageToWebP(file, scaleFactor = 0.5, quality = 0.82) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (ev) => {
            const img = new Image();
            img.onload = () => {
                let targetW = Math.max(48, Math.round(img.width * scaleFactor));
                let targetH = Math.max(48, Math.round(img.height * scaleFactor));
                const maxDim = 640;
                if (targetW > maxDim || targetH > maxDim) {
                    if (targetW > targetH) {
                        targetH = Math.round((targetH * maxDim) / targetW);
                        targetW = maxDim;
                    } else {
                        targetW = Math.round((targetW * maxDim) / targetH);
                        targetH = maxDim;
                    }
                }
                const canvas = document.createElement('canvas');
                canvas.width = targetW;
                canvas.height = targetH;
                const ctx = canvas.getContext('2d');
                ctx.clearRect(0, 0, targetW, targetH);
                ctx.drawImage(img, 0, 0, targetW, targetH);
                const dataUrl = canvas.toDataURL('image/webp', quality);
                const sizeKB = Math.round((dataUrl.length * 3) / 4 / 1024);
                const cleanName = file.name.replace(/\.[^/.]+$/, '').toUpperCase().trim();
                resolve({
                    id: 'img_' + Date.now() + '_' + Math.floor(Math.random() * 10000),
                    name: cleanName,
                    dataUrl,
                    width: targetW,
                    height: targetH,
                    sizeKB
                });
            };
            img.onerror = () => reject(new Error('Falha ao abrir imagem'));
            img.src = ev.target.result;
        };
        reader.onerror = () => reject(new Error('Falha ao ler arquivo'));
        reader.readAsDataURL(file);
    });
}

/* PARSER SILÁBICO INTELIGENTE POR HÍFEN E DESACOPLAMENTO VISUAL DAS ~400 IMAGENS */
function getNormalizedWordKey(rawKey) {
    const str = String(rawKey || '').trim().toUpperCase();
    if (str.includes(';') || str.includes('/') || str.includes('-')) {
        const parts = str.split(/[;\/\-]+/).map(s => s.trim()).filter(Boolean);
        const joined = parts.join('');
        if (parts.length > 1 && typeof state !== 'undefined' && state && state.customSyllablesMap) {
            state.customSyllablesMap[joined] = parts;
        }
        return joined;
    }
    return str;
}

function extractExplicitSyllables(rawKey) {
    const str = String(rawKey || '').trim().toUpperCase();
    if (!str) return [];

    if (str.includes('-') || str.includes('/') || str.includes(';')) {
        const parts = str.split(/[-\/;]+/).map(s => s.trim()).filter(Boolean);
        const cleanJoined = parts.join('');
        if (parts.length > 1 && typeof state !== 'undefined' && state) {
            if (!state.customSyllablesMap) state.customSyllablesMap = {};
            state.customSyllablesMap[cleanJoined] = parts;
        }
        return parts;
    }

    const cleanKey = getNormalizedWordKey(str);
    if (typeof state !== 'undefined' && state && state.customSyllablesMap && Array.isArray(state.customSyllablesMap[cleanKey])) {
        return [...state.customSyllablesMap[cleanKey]];
    }
    if (typeof WORD_BANK !== 'undefined' && WORD_BANK[cleanKey] && Array.isArray(WORD_BANK[cleanKey].syllables)) {
        return [...WORD_BANK[cleanKey].syllables];
    }
    return [cleanKey];
}

function getExplicitSyllableCount(rawKey) {
    const syls = extractExplicitSyllables(rawKey);
    if (syls.length > 1) return syls.length;
    const cleanKey = getNormalizedWordKey(rawKey);
    if (typeof WORD_BANK !== 'undefined' && WORD_BANK[cleanKey] && typeof WORD_BANK[cleanKey].count === 'number') {
        return WORD_BANK[cleanKey].count;
    }
    return 1;
}

function getWordVisualRepresentationHTML(wordKey, sizeRem = 3.6) {
    const rawUpper = String(wordKey || '').trim().toUpperCase();
    const cleanKey = getNormalizedWordKey(rawUpper);
    const slug = toCleanSlug(cleanKey);
    const px = Math.round(sizeRem * 22);
    const svgSize = Math.round(sizeRem * 16);
    const fallbackSvg = `<svg width="${svgSize}" height="${svgSize}" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`;

    const customMedia = (state && state.customWordMedia)
        ? (state.customWordMedia[rawUpper] || state.customWordMedia[cleanKey])
        : null;

    if (customMedia) {
        if (customMedia.type === 'IDB' && customImagesCache[customMedia.val]) {
            const src = customImagesCache[customMedia.val].dataUrl;
            return `<img src="${src}" alt="${cleanKey}" draggable="false" style="width:${px}px; height:${px}px; object-fit:contain; border-radius:14px; display:block; margin:0 auto;">`;
        }
        if (customMedia.type === 'REPO' && customMedia.val) {
            const repoSrc = getRepoWordWebpPath(customMedia.val);
            return `<div style="display:flex; align-items:center; justify-content:center;"><img src="${repoSrc}" alt="${cleanKey}" draggable="false" style="width:${px}px; height:${px}px; object-fit:contain; border-radius:14px; display:block; margin:0 auto;" onerror="this.style.display='none'; this.nextElementSibling.style.display='inline-flex';"><span style="display:none; align-items:center; justify-content:center;">${fallbackSvg}</span></div>`;
        }
        if (customMedia.type === 'EMOJI' && customMedia.val) {
            return `<span style="font-size:${sizeRem}rem; line-height:1;">${customMedia.val}</span>`;
        }
    }

    const matchedByName = Object.values(customImagesCache).find(item =>
        item.name === cleanKey || item.name === rawUpper || toCleanSlug(item.name) === slug
    );
    if (matchedByName) {
        return `<img src="${matchedByName.dataUrl}" alt="${cleanKey}" draggable="false" style="width:${px}px; height:${px}px; object-fit:contain; border-radius:14px; display:block; margin:0 auto;">`;
    }

    const wObj = (typeof WORD_BANK !== 'undefined') ? (WORD_BANK[cleanKey] || WORD_BANK[rawUpper]) : null;
    const targetSrc = (wObj && wObj.img) ? wObj.img : getRepoWordWebpPath(slug);

    return `<div style="display:flex; align-items:center; justify-content:center;"><img src="${targetSrc}" alt="${cleanKey}" draggable="false" style="width:${px}px; height:${px}px; object-fit:contain; border-radius:14px; display:block; margin:0 auto;" onerror="this.style.display='none'; this.nextElementSibling.style.display='inline-flex';"><span style="display:none; align-items:center; justify-content:center;">${fallbackSvg}</span></div>`;
}

function hasValidVisualRepresentation(wordKey) {
    const rawUpper = String(wordKey || '').trim().toUpperCase();
    const cleanKey = getNormalizedWordKey(rawUpper);
    const slug = toCleanSlug(cleanKey);
    if (!slug) return false;
    if (state && state.customWordMedia && (state.customWordMedia[rawUpper] || state.customWordMedia[cleanKey])) return true;
    if (Object.values(customImagesCache).some(item => item.name === cleanKey || item.name === rawUpper || toCleanSlug(item.name) === slug)) return true;
    if (repoWordsCatalog.includes(slug)) return true;
    if (typeof WORD_BANK !== 'undefined' && (WORD_BANK[cleanKey] || WORD_BANK[rawUpper])) return true;
    return true;
}

/* ============================================================================
   5. ESTADO GLOBAL, 6 EIXOS, PROGRESSÃO REAL, c1..c6 E MULTI-TENANT (v3.6.0)
   ============================================================================ */
let activeRole = 'ANALYST';
let pendingTrailAnimation = null;

function getEffectiveFunctionalAxes() {
    if (typeof FUNCTIONAL_AXES !== 'undefined' && Array.isArray(FUNCTIONAL_AXES) && FUNCTIONAL_AXES.length > 0) {
        return FUNCTIONAL_AXES;
    }
    return [
        { id: 'EIXO_BASE',     num: 1, shortTitle: 'Base',     title: 'Base & Requisitos',          color: '#0EA5E9' },
        { id: 'EIXO_FONEMAS',  num: 2, shortTitle: 'Sons',     title: 'Sons & Fonemas',             color: '#8B5CF6' },
        { id: 'EIXO_SILABAS',  num: 3, shortTitle: 'Sílabas',  title: 'Sílabas • 4 Gears',          color: '#F59E0B' },
        { id: 'EIXO_PALAVRAS', num: 4, shortTitle: 'Palavras', title: 'Palavras & Equivalência',    color: '#10B981' },
        { id: 'EIXO_FRASES',   num: 5, shortTitle: 'Frases',   title: 'Frases, Fluência & Sentido', color: '#EC4899' },
        { id: 'EIXO_OFICINA',  num: 6, shortTitle: 'Oficina',  title: 'Oficina & Livres',           color: '#64748B' }
    ];
}

function getEffectiveEntryRoutes() {
    if (typeof ENTRY_ROUTES !== 'undefined' && ENTRY_ROUTES && ENTRY_ROUTES.EQUIVALENCIA && ENTRY_ROUTES.FONICA) {
        return ENTRY_ROUTES;
    }
    return {
        EQUIVALENCIA: { id: 'EQUIVALENCIA', title: 'Rota Equivalência',        shortTitle: 'Equivalência', defaultQueue: ['E1_1', 'E1_5', 'E1_6'] },
        FONICA:       { id: 'FONICA',       title: 'Rota Fônica Sistemática',  shortTitle: 'Fônica',       defaultQueue: ['FA_A_1', 'E2_2', 'T'] }
    };
}

function getEffectiveEidosModules() {
    return (typeof EIDOS_MODULES !== 'undefined' && Array.isArray(EIDOS_MODULES)) ? [...EIDOS_MODULES] : [];
}

function getEffectiveSyllabaryPivots() {
    return (typeof SYLLABARY_PIVOTS !== 'undefined' && SYLLABARY_PIVOTS) ? SYLLABARY_PIVOTS : {};
}

function isSyllabaryPivotId(modId) {
    return !!getEffectiveSyllabaryPivots()[modId];
}

function getEffectiveThematicUnits() {
    return (typeof THEMATIC_UNITS !== 'undefined' && Array.isArray(THEMATIC_UNITS)) ? THEMATIC_UNITS : [];
}

const ALL_SYLLABARY_KEYS = [
    'VOGAIS', 'ENCONTROS',
    'T', 'L', 'M', 'F', 'B', 'R',
    'P', 'N', 'V', 'S', 'D', 'J',
    'X', 'Z', 'C', 'G', 'Q',
    'SIL_G1_P1', 'SIL_G1_P2', 'SIL_G1_PF',
    'SIL_G2_PF', 'SIL_G3_PF', 'SIL_G4_PF'
];

const STRUCTURED_SYLLABARY_ORDER = [...ALL_SYLLABARY_KEYS];

function getEffectiveSyllabaryGears() {
    if (typeof SYLLABARY_GEARS !== 'undefined' && SYLLABARY_GEARS && SYLLABARY_GEARS.GEAR_1) {
        return SYLLABARY_GEARS;
    }
    return {
        GEAR_1: { id: 'GEAR_1', shortLabel: 'Gear 1', shortTag: 'CV • CVV', title: 'Gear 1 — Base', order: ['VOGAIS', 'ENCONTROS', 'T'], pivots: [], initialUnlocked: ['VOGAIS', 'ENCONTROS', 'T'], words: null }
    };
}

function getActiveSyllabaryGearId() {
    const gears = getEffectiveSyllabaryGears();
    const id = (typeof state !== 'undefined' && state && state.activeSyllabaryGear) ? state.activeSyllabaryGear : 'GEAR_1';
    return gears[id] ? id : 'GEAR_1';
}

function getActiveSyllabaryGearObj() {
    const gears = getEffectiveSyllabaryGears();
    return gears[getActiveSyllabaryGearId()] || gears.GEAR_1;
}

function getEffectiveSyllabaryOrder() {
    const gObj = getActiveSyllabaryGearObj();
    return (gObj && Array.isArray(gObj.order)) ? [...gObj.order] : [...ALL_SYLLABARY_KEYS];
}

function getCumulativeWordsForSyllableFamily(cons, specificVarKey = null) {
    const k = String(cons || '').toUpperCase().trim();
    const pivotObj = getEffectiveSyllabaryPivots()[k];
    if (pivotObj && Array.isArray(pivotObj.members)) {
        const merged = [];
        pivotObj.members.forEach(mKey => {
            getCumulativeWordsForSyllableFamily(mKey, specificVarKey).forEach(w => {
                if (!merged.includes(w)) merged.push(w);
            });
        });
        return merged.length > 0 ? merged : ['BOLA', 'MALA', 'PATO', 'GATO', 'SAPO', 'TATU'];
    }

    const gearObj = getActiveSyllabaryGearObj();
    if (gearObj && gearObj.words && gearObj.words[k]) {
        const entry = gearObj.words[k];
        if (Array.isArray(entry)) return [...entry];
        const vk = specificVarKey || getActiveVariationForModule(k);
        const list = entry[vk] || entry[1] || Object.values(entry)[0] || [];
        return [...list];
    }

    if (typeof SYLLABARY_CUMULATIVE_WORDS !== 'undefined' && SYLLABARY_CUMULATIVE_WORDS[k]) {
        return [...SYLLABARY_CUMULATIVE_WORDS[k]];
    }
    return ['BOLA', 'MALA', 'PATO', 'GATO', 'SAPO', 'TATU'];
}

function getPhonemeSetsCatalog() {
    if (typeof PHONEME_SETS !== 'undefined' && Array.isArray(PHONEME_SETS)) return PHONEME_SETS;
    return [];
}

function getEffectivePhonologicalModules() {
    if (typeof PHONOLOGICAL_ALPHABET_MODULES !== 'undefined' && Array.isArray(PHONOLOGICAL_ALPHABET_MODULES)) {
        return PHONOLOGICAL_ALPHABET_MODULES;
    }
    return [];
}

function getEffectivePalavrarioDrawers() {
    if (typeof PALAVRARIO_DRAWERS !== 'undefined' && Array.isArray(PALAVRARIO_DRAWERS) && PALAVRARIO_DRAWERS.length > 0) {
        return PALAVRARIO_DRAWERS;
    }
    return [];
}

function getAllUnlockableModuleIds() {
    const ids = new Set();
    getEffectiveEidosModules().forEach(m => ids.add(m.id));
    getEffectivePhonologicalModules().forEach(m => ids.add(m.id));
    getEffectivePalavrarioDrawers().forEach(d => ids.add(d.id));
    ALL_SYLLABARY_KEYS.forEach(k => ids.add(k));
    extraModules.forEach(e => ids.add(e));
    getEffectiveThematicUnits().forEach(t => ids.add(t.id));
    return Array.from(ids);
}

function getEffectiveInitialUnlocked(entryRoute = 'FONICA') {
    if (typeof getInitialUnlockedByRoute === 'function') {
        return getInitialUnlockedByRoute(entryRoute);
    }
    return ['E1_1', 'E1_2', 'E1_4', 'FA_A_1', 'FA_I_1', 'FA_O_1', 'FA_E_1', 'FA_U_1', 'FA_CHK_1', 'VOGAIS', 'ENCONTROS', 'T', 'PAL_1', 'PALAVRAS'];
}

/* METADADOS UNIFICADOS DE QUALQUER MÓDULO */
function getModuleDescriptorById(modId) {
    const id = String(modId || '');
    const eMod = getEffectiveEidosModules().find(m => m.id === id);
    if (eMod) {
        return {
            id: eMod.id,
            title: eMod.title,
            desc: eMod.desc || '',
            axis: eMod.axis || 'EIXO_BASE',
            prereqs: Array.isArray(eMod.prereqs) ? eMod.prereqs : [],
            repertoireType: eMod.repertoireType || 'VISUAL_REC',
            engine: eMod.engine || 'MTS',
            code: eMod.code || '',
            isEidos: true
        };
    }

    const pMod = getEffectivePhonologicalModules().find(m => m.id === id);
    if (pMod) {
        return {
            id: pMod.id,
            title: pMod.title,
            displayTitle: formatPhonologicalCardTitle(pMod),
            desc: pMod.desc || '',
            axis: 'EIXO_FONEMAS',
            prereqs: Array.isArray(pMod.prereqs) ? pMod.prereqs : [],
            repertoireType: pMod.repertoireType || 'PHONEMIC',
            engine: pMod.isCheckpoint ? 'PHON_CHECKPOINT' : 'PHON_MODEL',
            code: `CONJ ${pMod.setNum || 1}`,
            isEidos: false
        };
    }

    const pal = getEffectivePalavrarioDrawers().find(d => d.id === id);
    if (pal) {
        return {
            id: pal.id,
            title: pal.title,
            desc: pal.desc || '',
            axis: 'EIXO_PALAVRAS',
            prereqs: Array.isArray(pal.prereqs) ? pal.prereqs : [],
            repertoireType: pal.repertoireType || 'COMPREHENSION',
            engine: 'PALAVRARIO_ENGINE',
            code: pal.code || 'PAL',
            isEidos: false
        };
    }

    const piv = getEffectiveSyllabaryPivots()[id];
    if (piv) {
        return {
            id: piv.id,
            title: piv.title,
            desc: piv.desc || '',
            axis: 'EIXO_SILABAS',
            prereqs: Array.isArray(piv.prereqs) ? piv.prereqs : [],
            repertoireType: piv.repertoireType || 'RECOMBINATIVE',
            engine: 'SYL_PIVOT',
            code: 'PIVÔ',
            isPivot: true,
            isEidos: false
        };
    }

    if (ALL_SYLLABARY_KEYS.includes(id)) {
        return {
            id,
            title: ['VOGAIS', 'ENCONTROS'].includes(id) ? id : `Família ${id}`,
            displayTitle: id,
            desc: getSyllableSetLabel(id),
            axis: 'EIXO_SILABAS',
            prereqs: id === 'VOGAIS' ? [] : (id === 'ENCONTROS' ? ['VOGAIS'] : ['E2_2']),
            repertoireType: 'DECODING',
            engine: 'MTS',
            code: 'SIL',
            isEidos: false
        };
    }

    if (id === 'PSEUDOPALAVRAS') {
        return {
            id, title: 'Pseudopalavras', desc: 'Decodificação fonológica de pseudopalavras por Gear.',
            axis: 'EIXO_SILABAS', prereqs: ['E2_4'], repertoireType: 'RECOMBINATIVE', engine: 'MTS', code: 'RECOMB', isEidos: false
        };
    }

    if (id === 'PALAVRAS') {
        return {
            id, title: 'Palavras Livres', desc: 'Treino customizado com lista aberta de palavras.',
            axis: 'EIXO_OFICINA', prereqs: [], repertoireType: 'DECODING', engine: 'MTS', code: 'LIVRE', isEidos: false
        };
    }

    const cust = (state && Array.isArray(state.customModules)) ? state.customModules.find(m => m.id === id) : null;
    if (cust) {
        return {
            id: cust.id, title: cust.title, desc: cust.desc || 'Tarefa personalizada.',
            axis: 'EIXO_OFICINA', prereqs: [], repertoireType: 'DECODING', engine: 'CUSTOM_STUDIO', code: 'PERS', isEidos: true
        };
    }

    const tu = getEffectiveThematicUnits().find(t => t.id === id);
    if (tu) {
        return {
            id: tu.id, title: tu.title, desc: tu.desc || 'Unidade temática escolar.',
            axis: 'EIXO_OFICINA', prereqs: [], repertoireType: tu.repertoireType || 'VOCAB_SEMANTIC', engine: 'THEMATIC_UNIT', code: tu.code || 'TEMA', isEidos: false
        };
    }

    return null;
}

function getMissingPrereqsForModule(modId) {
    const desc = getModuleDescriptorById(modId);
    if (!desc || !Array.isArray(desc.prereqs) || desc.prereqs.length === 0) return [];
    return desc.prereqs.filter(reqId => !isModuleMasteredStatus(getModuleProgress(reqId).status));
}

function getDefaultAvatarClone() {
    if (window.AlfaAvatarParts && window.AlfaAvatarParts.DEFAULT_AVATAR) {
        return { ...window.AlfaAvatarParts.DEFAULT_AVATAR };
    }
    return {
        skin: '#eab890', hairColor: '#533629', hatColor: '#4a6fa5',
        shirtColor: '#228be6', jacketColor: '#3b5b8c', pantsColor: '#2f4160',
        shoesColor: '#343a40', bg: '#b6e3f4', eyes: 'open', eyebrows: 'flat',
        mouth: 'smile', cheeks: 'blush', nose: 'small', glasses: 'none',
        outfit: 'hoodie', hair: 'short', headgear: 'none'
    };
}

function getDefaultTokensClone() {
    if (typeof DEFAULT_TOKEN_STATE !== 'undefined') {
        return JSON.parse(JSON.stringify(DEFAULT_TOKEN_STATE));
    }
    return {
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
}

function createFreshStudentState(firstName = 'ALUNO', entryRoute = 'FONICA') {
    const cleanFirst = String(firstName || 'ALUNO').trim().split(/\s+/)[0].toUpperCase() || 'ALUNO';
    const routes = getEffectiveEntryRoutes();
    const safeRoute = (entryRoute === 'EQUIVALENCIA') ? 'EQUIVALENCIA' : 'FONICA';
    const defaultQueue = [...(routes[safeRoute].defaultQueue || ['FA_A_1', 'E2_2', 'T'])];

    return {
        setupDone: true,
        student: cleanFirst,
        entryRoute: safeRoute,
        dailyQueue: defaultQueue,
        avatar: getDefaultAvatarClone(),
        manualProgressionOverride: false,
        activeSyllabaryGear: 'GEAR_1',
        gearSnapshots: {},
        unlocked: getEffectiveInitialUnlocked(safeRoute),
        moduleProgress: {},
        phonemeMastery: {},
        customCurriculum: {},
        customSyllablesMap: {},
        customWordMedia: {},
        customModules: [],
        tokens: getDefaultTokensClone(),
        taskSettings: {},
        minimalPairSwaps: { 'F/V': 0, 'P/B': 0, 'T/D': 0, 'C/G': 0 },
        settings: {
            clinicalPreset: 'REGULAR',
            autoEntryProbe: false,
            warmupEnabled: true,
            crit: 90,
            consecDays: 2,
            maintenanceDays: 14,
            strictDay: true,
            errorless: true,
            topoVar: false,
            topoMode: 'AUTO',
            opts: 3,
            dragToModelMTS: false,
            dragToModelMultiMTS: false,
            dragToModelCRMTS: false,
            holdToSelectMs: 0,
            holdOnCRMTS: false,
            dockSafetyLock: false,
            sylComplex: { ccv: false, cvcL: false, cvcS: false, cvcM: false },
            themeColor: '#1CB0F6',
            latency: 400,
            security: { enabled: false, pin: '', analystPin: '', applicatorPin: '', lockExit: false },
            timer: { enabled: false, min: 30 },
            stages: { c1: true, c2: true, c3: true, c4: true },
            useMic: true
        },
        customWords: 'BOLA, GATO, BOLO, SAPATO, FACA, VACA',
        log: [],
        session: { expired: false, endTime: null, configuredMin: 30 },
        reviewHighlights: {}
    };
}

let tenantsIndex = JSON.parse(localStorage.getItem('alfamts_tenants_index')) || null;

function initTenantsAndActiveStudent() {
    const legacyRaw = localStorage.getItem('eidos_mts_state');
    if (!tenantsIndex || !Array.isArray(tenantsIndex.students) || tenantsIndex.students.length === 0) {
        let initialState = null;
        if (legacyRaw) {
            try { initialState = JSON.parse(legacyRaw); } catch (e) {}
        }
        if (!initialState) initialState = createFreshStudentState('MIGUEL', 'FONICA');
        const firstName = String(initialState.student || 'MIGUEL').trim().split(/\s+/)[0].toUpperCase() || 'MIGUEL';
        initialState.student = firstName;
        const firstId = 'stu_' + Date.now();
        tenantsIndex = {
            activeStudentId: firstId,
            analystPin: (initialState.settings && initialState.settings.security && initialState.settings.security.pin) ? initialState.settings.security.pin : '',
            applicatorPin: '',
            lockExit: !!(initialState.settings && initialState.settings.security && initialState.settings.security.lockExit),
            students: [{ id: firstId, firstName, createdAt: new Date().toLocaleDateString('pt-BR') }]
        };
        localStorage.setItem('alfamts_tenants_index', JSON.stringify(tenantsIndex));
        localStorage.setItem('alfamts_student_' + firstId, JSON.stringify(initialState));
    }
    const activeId = tenantsIndex.activeStudentId || tenantsIndex.students[0].id;
    tenantsIndex.activeStudentId = activeId;
    const stuRaw = localStorage.getItem('alfamts_student_' + activeId);
    let loaded = null;
    if (stuRaw) {
        try { loaded = JSON.parse(stuRaw); } catch (e) {}
    }
    if (!loaded) {
        const meta = tenantsIndex.students.find(s => s.id === activeId) || { firstName: 'ALUNO' };
        loaded = createFreshStudentState(meta.firstName, 'FONICA');
    }
    normalizeStudentState(loaded);
    return loaded;
}

function normalizeStudentState(st) {
    if (!st.avatar || typeof st.avatar !== 'object') {
        st.avatar = getDefaultAvatarClone();
    } else {
        st.avatar = { ...getDefaultAvatarClone(), ...st.avatar };
    }
    if (st.entryRoute !== 'EQUIVALENCIA' && st.entryRoute !== 'FONICA') {
        st.entryRoute = 'FONICA';
    }
    if (!Array.isArray(st.dailyQueue)) {
        const routes = getEffectiveEntryRoutes();
        st.dailyQueue = [...(routes[st.entryRoute].defaultQueue || ['FA_A_1', 'E2_2', 'T'])];
    } else {
        st.dailyQueue = st.dailyQueue.filter(id => id && !String(id).startsWith('R_')).slice(0, 5);
    }

    if (!st.activeSyllabaryGear || !getEffectiveSyllabaryGears()[st.activeSyllabaryGear]) {
        st.activeSyllabaryGear = 'GEAR_1';
    }
    if (!st.gearSnapshots || typeof st.gearSnapshots !== 'object') st.gearSnapshots = {};
    if (!st.moduleProgress) st.moduleProgress = {};
    if (!st.phonemeMastery) st.phonemeMastery = {};
    if (!st.customCurriculum) st.customCurriculum = {};
    if (!st.customSyllablesMap) st.customSyllablesMap = {};
    if (!st.customWordMedia) st.customWordMedia = {};
    if (!Array.isArray(st.customModules)) st.customModules = [];

    if (!st.tokens || typeof st.tokens !== 'object') {
        st.tokens = getDefaultTokensClone();
    } else {
        const defTok = getDefaultTokensClone();
        if (typeof st.tokens.balance !== 'number') st.tokens.balance = 0;
        if (typeof st.tokens.totalEarned !== 'number') st.tokens.totalEarned = 0;
        if (!st.tokens.rules) st.tokens.rules = defTok.rules;
        if (!st.tokens.rules.schedule) st.tokens.rules.schedule = 'AUTO';
        if (typeof st.tokens.rules.frRatio !== 'number' || st.tokens.rules.frRatio < 2) st.tokens.rules.frRatio = 3;
        if (!Array.isArray(st.tokens.rules.vrRange)) st.tokens.rules.vrRange = [2, 4];
        if (!Array.isArray(st.tokens.catalog)) st.tokens.catalog = defTok.catalog;
        if (!Array.isArray(st.tokens.ledger)) st.tokens.ledger = [];
    }

    if (!st.taskSettings) st.taskSettings = {};
    if (!st.minimalPairSwaps) st.minimalPairSwaps = { 'F/V': 0, 'P/B': 0, 'T/D': 0, 'C/G': 0 };
    if (!st.settings) st.settings = createFreshStudentState(st.student, st.entryRoute).settings;
    if (!st.settings.clinicalPreset) st.settings.clinicalPreset = 'REGULAR';
    if (typeof st.settings.autoEntryProbe !== 'boolean') st.settings.autoEntryProbe = false;
    if (typeof st.settings.warmupEnabled !== 'boolean') st.settings.warmupEnabled = true;
    if (typeof st.settings.dragToModelMTS !== 'boolean') st.settings.dragToModelMTS = false;
    if (typeof st.settings.dragToModelMultiMTS !== 'boolean') st.settings.dragToModelMultiMTS = false;
    if (typeof st.settings.dragToModelCRMTS !== 'boolean') st.settings.dragToModelCRMTS = false;
    if (typeof st.settings.holdToSelectMs !== 'number') st.settings.holdToSelectMs = 0;
    if (typeof st.settings.holdOnCRMTS !== 'boolean') st.settings.holdOnCRMTS = false;
    if (typeof st.settings.dockSafetyLock !== 'boolean') st.settings.dockSafetyLock = false;
    if (!st.settings.consecDays) st.settings.consecDays = 2;
    if (typeof st.settings.maintenanceDays !== 'number' || st.settings.maintenanceDays < 3) {
        st.settings.maintenanceDays = 14;
    }
    if (typeof st.settings.strictDay !== 'boolean') st.settings.strictDay = true;
    if (!st.settings.topoMode) st.settings.topoMode = 'AUTO';
    if (!st.settings.themeColor || !String(st.settings.themeColor).startsWith('#')) {
        st.settings.themeColor = '#1CB0F6';
    }
    if (!st.settings.sylComplex) st.settings.sylComplex = { ccv: false, cvcL: false, cvcS: false, cvcM: false };
    if (!st.settings.security) st.settings.security = { enabled: false, pin: '', analystPin: '', applicatorPin: '', lockExit: false };
    if (!st.session) st.session = { expired: false, endTime: null, configuredMin: st.settings.timer ? st.settings.timer.min : 30 };
    if (!Array.isArray(st.unlocked)) st.unlocked = [];

    // Migração automática v3.3.0+: status legado 'mastered' -> 'mastered_trained'
    Object.keys(st.moduleProgress || {}).forEach(modKey => {
        const p = st.moduleProgress[modKey];
        if (!p || typeof p !== 'object') return;
        if (p.status === 'mastered') {
            p.status = 'mastered_trained';
            if (!p.masteryOrigin) p.masteryOrigin = 'mastered_trained';
        }
        if (p.baselineAcc === undefined) p.baselineAcc = null;
        if (typeof p.acquisitionSessions !== 'number') p.acquisitionSessions = (p.streak || 0);
        if (p.generalizationAcc === undefined) p.generalizationAcc = null;
        if (p.maintenanceCheck === undefined) p.maintenanceCheck = null;
        if (!p.masteryOrigin && (p.status === 'mastered_trained' || p.status === 'mastered_pretest')) {
            p.masteryOrigin = p.status;
        }
        if (typeof p.maintenanceDue !== 'boolean') p.maintenanceDue = false;
    });

    // Hotfix v3.5.1 / v3.6.0: restaura desbloqueio progressivo real (sem liberar tudo à força)
    st.unlocked = st.unlocked.filter(id => !String(id).startsWith('R_'));
    if (!st.manualProgressionOverride) {
        const baseRouteUnlocks = getEffectiveInitialUnlocked(st.entryRoute);
        // Se um save v3.5.0 foi poluído com 100% desbloqueado sem progresso, recolhe para a base + já iniciados
        const allIdsCount = getAllUnlockableModuleIds().length;
        const hasAnyProgress = Object.keys(st.moduleProgress || {}).length > 0;
        if (st.unlocked.length >= allIdsCount - 3 && !hasAnyProgress) {
            st.unlocked = [...baseRouteUnlocks];
        } else {
            baseRouteUnlocks.forEach(id => {
                if (!st.unlocked.includes(id)) st.unlocked.push(id);
            });
        }
    }
    st.customModules.forEach(cm => {
        if (cm && cm.id && !st.unlocked.includes(cm.id)) st.unlocked.push(cm.id);
    });
    st.student = String(st.student || 'ALUNO').trim().split(/\s+/)[0].toUpperCase() || 'ALUNO';
}

let state = initTenantsAndActiveStudent();
window.state = state;

window.getActiveStudentAvatar = function () {
    return (state && state.avatar) ? state.avatar : getDefaultAvatarClone();
};

window.setActiveStudentAvatar = function (avatarObj) {
    if (!state) return;
    state.avatar = { ...getDefaultAvatarClone(), ...(avatarObj || {}) };
    window.state = state;
    saveState();
    applyTheme();
};

/* TROCA DISJUNTA DE GEAR DO SILABÁRIO COM SNAPSHOTS */
function switchSyllabaryGear(newGearId) {
    const gears = getEffectiveSyllabaryGears();
    if (!gears[newGearId]) return;
    const oldGearId = getActiveSyllabaryGearId();
    if (oldGearId === newGearId) {
        closeSyllabaryGearSheet();
        return;
    }

    if (!state.gearSnapshots) state.gearSnapshots = {};

    const oldProgress = {};
    const oldUnlocked = [];
    ALL_SYLLABARY_KEYS.forEach(k => {
        if (state.moduleProgress && state.moduleProgress[k]) {
            oldProgress[k] = JSON.parse(JSON.stringify(state.moduleProgress[k]));
        }
        if (Array.isArray(state.unlocked) && state.unlocked.includes(k)) {
            oldUnlocked.push(k);
        }
    });
    state.gearSnapshots[oldGearId] = {
        moduleProgress: oldProgress,
        unlocked: oldUnlocked,
        savedAt: new Date().toLocaleDateString('pt-BR')
    };

    ALL_SYLLABARY_KEYS.forEach(k => {
        if (state.moduleProgress && state.moduleProgress[k]) {
            delete state.moduleProgress[k];
        }
    });
    state.unlocked = (state.unlocked || []).filter(id => !ALL_SYLLABARY_KEYS.includes(id));

    state.activeSyllabaryGear = newGearId;
    const targetGear = gears[newGearId];
    const snap = state.gearSnapshots[newGearId];

    if (snap && snap.moduleProgress) {
        Object.keys(snap.moduleProgress).forEach(k => {
            state.moduleProgress[k] = JSON.parse(JSON.stringify(snap.moduleProgress[k]));
        });
        (snap.unlocked || []).forEach(k => {
            if (!state.unlocked.includes(k)) state.unlocked.push(k);
        });
    }

    const gearOrder = targetGear.order || [];
    (targetGear.initialUnlocked || [gearOrder[0]]).forEach(k => {
        if (k && !state.unlocked.includes(k)) state.unlocked.push(k);
    });

    saveState();
    playSound('win');
    closeSyllabaryGearSheet();
    renderGrid();
}

function getGearShortTag(gearObj) {
    if (gearObj && gearObj.shortTag) return gearObj.shortTag;
    const map = { GEAR_1: 'CV • CVV', GEAR_2: 'CVC • R / L', GEAR_3: 'CVC • M/N / S', GEAR_4: 'CCV • CCVC' };
    return map[gearObj.id] || '';
}

function getGearCleanTitle(gearObj) {
    if (!gearObj || !gearObj.title) return 'Gear';
    return String(gearObj.title).replace(/\s*\([^)]*\)\s*$/, '').trim();
}

function ensureSyllabaryGearSheetDOM() {
    let modal = document.getElementById('modal-gear-selector');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'modal-gear-selector';
    modal.className = 'modal-overlay bottom-sheet-overlay';
    modal.setAttribute('data-backdrop-close', 'true');
    modal.style.zIndex = '360';
    modal.innerHTML = `
        <div class="bottom-sheet-content">
            <div class="bottom-sheet-drag-zone">
                <div class="bottom-sheet-handle"></div>
                <div class="modal-clean-header" style="margin-bottom:14px;">
                    <h2 class="modal-title" style="margin:0; font-size:1.22rem;">Gears do Silabário</h2>
                    <button type="button" class="icon-circle-btn" onclick="closeSyllabaryGearSheet()" title="Fechar">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                    </button>
                </div>
            </div>
            <div id="gear-selector-list" class="gear-selector-list"></div>
        </div>
    `;
    modal.addEventListener('mousedown', (e) => { backdropMouseDownTarget = e.target; });
    modal.addEventListener('mouseup', (e) => {
        if (e.target === modal && backdropMouseDownTarget === modal) closeSyllabaryGearSheet();
        backdropMouseDownTarget = null;
    });
    document.body.appendChild(modal);

    if (window.AlfaAnimations && typeof window.AlfaAnimations.bindDraggableSheet === 'function') {
        window.AlfaAnimations.bindDraggableSheet(modal, closeSyllabaryGearSheet);
    }
    return modal;
}

function openSyllabaryGearSheet() {
    if (activeRole !== 'ANALYST') return;
    playSound('click');
    const modal = ensureSyllabaryGearSheetDOM();
    const listEl = document.getElementById('gear-selector-list');
    if (listEl) {
        listEl.innerHTML = '';
        const gears = getEffectiveSyllabaryGears();
        const activeId = getActiveSyllabaryGearId();

        Object.values(gears).forEach(g => {
            const isCurrent = (g.id === activeId);
            const hasSnap = !!(state.gearSnapshots && state.gearSnapshots[g.id]);
            const card = document.createElement('div');
            card.className = `gear-option-card ${isCurrent ? 'active' : ''}`;
            card.onclick = () => switchSyllabaryGear(g.id);

            const statusBadge = isCurrent
                ? `<span class="meta-chip" style="background:var(--primary); color:#FFFFFF;">Ativa</span>`
                : (hasSnap ? `<span class="meta-chip" style="background:var(--success-light); color:#065F46;">Salvo</span>` : '');

            card.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
                    <div>
                        <strong style="font-size:0.98rem; color:var(--text); display:block;">${getGearCleanTitle(g)}</strong>
                        <span style="font-size:0.76rem; font-weight:800; color:var(--text-light);">${getGearShortTag(g)}</span>
                    </div>
                    ${statusBadge}
                </div>
            `;
            listEl.appendChild(card);
        });
    }

    if (window.AlfaAnimations && typeof window.AlfaAnimations.openBottomSheet === 'function') {
        window.AlfaAnimations.openBottomSheet(modal);
    } else {
        modal.style.display = 'flex';
    }
}

function closeSyllabaryGearSheet() {
    const modal = document.getElementById('modal-gear-selector');
    if (!modal) return;
    if (window.AlfaAnimations && typeof window.AlfaAnimations.closeBottomSheet === 'function') {
        window.AlfaAnimations.closeBottomSheet(modal);
    } else {
        modal.style.display = 'none';
    }
}

let currentLevelTab = 'DAILY_QUEUE';
let isReviewMode = false;
let isConfigMode = false;
let blockClicks = false;
let timerInterval = null;
let trialStartTime = 0;
let fluencyTimerInterval = null;
let responseTimeoutTimer = null;
let responseCountdownInterval = null;
let dmtsDelayTimer = null;
let undoSnapshot = null;

function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function saveState() {
    window.state = state;
    if (tenantsIndex && tenantsIndex.activeStudentId) {
        const activeMeta = tenantsIndex.students.find(s => s.id === tenantsIndex.activeStudentId);
        if (activeMeta && state.student) {
            activeMeta.firstName = String(state.student).trim().split(/\s+/)[0].toUpperCase();
        }
        localStorage.setItem('alfamts_tenants_index', JSON.stringify(tenantsIndex));
        localStorage.setItem('alfamts_student_' + tenantsIndex.activeStudentId, JSON.stringify(state));
    }
    localStorage.setItem('eidos_mts_state', JSON.stringify(state));
}

function switchActiveStudent(studentId) {
    if (!tenantsIndex) return;
    const targetMeta = tenantsIndex.students.find(s => s.id === studentId);
    if (!targetMeta) return;
    saveState();
    tenantsIndex.activeStudentId = studentId;
    localStorage.setItem('alfamts_tenants_index', JSON.stringify(tenantsIndex));

    const raw = localStorage.getItem('alfamts_student_' + studentId);
    let loaded = null;
    if (raw) {
        try { loaded = JSON.parse(raw); } catch (e) {}
    }
    if (!loaded) loaded = createFreshStudentState(targetMeta.firstName, 'FONICA');
    normalizeStudentState(loaded);
    state = loaded;
    window.state = state;
    pendingTrailAnimation = null;
    saveState();
    applyTheme();
    if (document.getElementById('screen-home').classList.contains('active')) renderGrid();
    if (document.getElementById('screen-dashboard').classList.contains('active')) renderDashboard();
    if (document.getElementById('screen-complements') && document.getElementById('screen-complements').classList.contains('active')) {
        renderStudioSavedModulesList();
        renderTokensManagementUI();
        if (currentComplementsView === 'PRINTKIT' && typeof initPrintStudioCascades === 'function') {
            initPrintStudioCascades();
        }
    }
}

function selectNewStudentRoute(routeId) {
    playSound('click');
    const inp = document.getElementById('new-tenant-route-input');
    if (inp) inp.value = routeId;
    const bEq = document.getElementById('new-stu-route-equiv');
    const bFn = document.getElementById('new-stu-route-fonica');
    if (bEq) bEq.classList.toggle('active', routeId === 'EQUIVALENCIA');
    if (bFn) bFn.classList.toggle('active', routeId === 'FONICA');
}

function createNewStudentTenant(rawName, entryRoute = 'FONICA') {
    const firstName = String(rawName || '').trim().split(/\s+/)[0].toUpperCase();
    if (!firstName) return false;
    const newId = 'stu_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
    const fresh = createFreshStudentState(firstName, entryRoute);
    fresh.settings.themeColor = state.settings.themeColor || '#1CB0F6';
    tenantsIndex.students.push({ id: newId, firstName, entryRoute: fresh.entryRoute, createdAt: new Date().toLocaleDateString('pt-BR') });
    localStorage.setItem('alfamts_student_' + newId, JSON.stringify(fresh));
    switchActiveStudent(newId);
    return true;
}

function deleteStudentTenant(studentId) {
    if (!tenantsIndex || tenantsIndex.students.length <= 1) {
        customAlert("Ação Bloqueada", "É necessário manter pelo menos um perfil cadastrado.");
        return;
    }
    tenantsIndex.students = tenantsIndex.students.filter(s => s.id !== studentId);
    localStorage.removeItem('alfamts_student_' + studentId);
    if (tenantsIndex.activeStudentId === studentId) {
        switchActiveStudent(tenantsIndex.students[0].id);
    } else {
        localStorage.setItem('alfamts_tenants_index', JSON.stringify(tenantsIndex));
    }
    renderStudentSwitcherModalList();
}

function getDefaultStagesForModule(modId) {
    const idStr = String(modId || '');
    if (idStr === 'E3_1') {
        // Preset E3_1: Degraus 2, 3, 4 e 5 ativos; Degrau 1 (modelo) e Degrau 6 (frase) opcionais
        return { c1: false, c2: true, c3: true, c4: true, c5: true, c6: false };
    }
    if (idStr.startsWith('PAL_')) {
        // Preset Palavrário: 3 etapas clássicas ativas; Degraus 4, 5 e 6 de transferência opcionais
        return { c1: true, c2: true, c3: true, c4: false, c5: false, c6: false };
    }
    return { c1: true, c2: true, c3: true, c4: true, c5: true, c6: true };
}

function getTaskConfig(modId) {
    const defStages = getDefaultStagesForModule(modId);
    if (!state.taskSettings[modId]) {
        state.taskSettings[modId] = {
            font: 'GLOBAL',
            dmtsDelay: 0,
            responseTimeout: 0,
            colorCV: false,
            sylBox: false,
            rewardTokens: -1,
            opts: 0,
            forceProbeMode: 'AUTO',
            stages: { ...defStages }
        };
    }
    const cfg = state.taskSettings[modId];
    if (typeof cfg.rewardTokens !== 'number') cfg.rewardTokens = -1;
    if (typeof cfg.opts !== 'number') cfg.opts = 0;
    if (!cfg.forceProbeMode) cfg.forceProbeMode = 'AUTO';
    if (!cfg.stages || typeof cfg.stages !== 'object') {
        cfg.stages = { ...defStages };
    } else {
        ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'].forEach(k => {
            if (typeof cfg.stages[k] !== 'boolean') cfg.stages[k] = defStages[k];
        });
    }
    return cfg;
}

function getTaskCapabilities(modId) {
    const idStr = String(modId || '');
    const eMod = getEffectiveEidosModules().find(m => m.id === idStr) || null;
    const isPivot = isSyllabaryPivotId(idStr);
    const isSyl = ALL_SYLLABARY_KEYS.includes(idStr) && !['VOGAIS', 'ENCONTROS'].includes(idStr) && !isPivot;
    const isPal = idStr.startsWith('PAL_');
    const isPhon = idStr.startsWith('FA_');
    const isCustom = idStr.startsWith('CUST_');
    const isThematic = getEffectiveThematicUnits().some(t => t.id === idStr);
    const isTypoGen = (idStr === 'EX_TYPO_GEN');
    const hasVar = !!(typeof DEFAULT_MODULE_VARIATIONS !== 'undefined' && DEFAULT_MODULE_VARIATIONS[idStr] && DEFAULT_MODULE_VARIATIONS[idStr].editable) || isPal || isCustom || isTypoGen;

    const cap = {
        canEditStimuli: hasVar,
        canChangeFont: true,
        canColorCV: true,
        canSylBox: true,
        canChangeOpts: true,
        canUseDMTS: true,
        canUseProbeMode: true,
        cyclesLabels: [
            { key: 'c1', label: 'Ciclo 1: Identidade Visual (C → C)' },
            { key: 'c2', label: 'Ciclo 2: Discriminação Auditiva (A → C)' },
            { key: 'c3', label: 'Ciclo 3: Leitura Oral (C → D)' }
        ]
    };

    if (isPivot || isThematic) {
        cap.canEditStimuli = false; cap.canColorCV = false; cap.canSylBox = false; cap.canUseDMTS = false;
        cap.cyclesLabels = [
            { key: 'c1', label: 'Ciclo 1: Desmame / Categorização' },
            { key: 'c2', label: 'Ciclo 2: Sondagem Limpa' }
        ];
        return cap;
    }

    if (isPhon) {
        cap.canEditStimuli = false; cap.canColorCV = false; cap.canSylBox = false; cap.canUseDMTS = false;
        if (idStr.startsWith('FA_CHK_')) {
            cap.canChangeOpts = false; cap.canUseProbeMode = false; cap.cyclesLabels = [];
        } else {
            cap.cyclesLabels = [
                { key: 'c1', label: 'C0 & C1: Sonda a Frio + Modelagem com Slide' },
                { key: 'c2', label: 'C2: Discriminação Auditiva (Bocas e Letras)' },
                { key: 'c3', label: 'C3: Produção Autônoma (Slide sem Modelo)' },
                { key: 'c4', label: 'C4 & C5: Revisão Cumulativa + Fusão Silábica' }
            ];
        }
        return cap;
    }

    if (isSyl) {
        cap.canColorCV = false; cap.canSylBox = false;
        cap.cyclesLabels = [
            { key: 'c1', label: 'Passo 1: Sílabas Estruturadas' },
            { key: 'c2', label: 'Passo 2: Palavras Cumulativas Estruturadas' },
            { key: 'c3', label: 'Passo 3: Desmame Tipográfico (Cor → Preto)' },
            { key: 'c4', label: 'Passo 4: Sondagem de Leitura e Compreensão' }
        ];
        return cap;
    }

    if (isPal) {
        cap.canColorCV = false; cap.canSylBox = false; cap.canUseDMTS = false;
        cap.cyclesLabels = [
            { key: 'c1', label: 'Etapa 1: Pareamento Composto (BC → C)' },
            { key: 'c2', label: 'Etapa 2: Construção por Sílabas (CRMTS)' },
            { key: 'c3', label: 'Etapa 3: Desmame para Texto Preto (3x3)' },
            { key: 'c4', label: 'Opcional 4: Leitura de Palavra Inédita' },
            { key: 'c5', label: 'Opcional 5: Leitura de Pseudopalavra' },
            { key: 'c6', label: 'Opcional 6: Palavra em Frase Contextualizada' }
        ];
        return cap;
    }

    if (!eMod) return cap;

    switch (eMod.subType) {
        case 'TRACKING':
            cap.canSylBox = false; cap.canChangeOpts = false; cap.canUseDMTS = false; cap.canUseProbeMode = false; cap.cyclesLabels = [];
            break;
        case 'SYM_DISC':
            cap.canColorCV = false; cap.canSylBox = false; cap.canUseProbeMode = false; cap.cyclesLabels = [];
            break;
        case 'MIRROR_GRAPH':
            cap.canChangeFont = false; cap.canColorCV = false; cap.canSylBox = false; cap.canUseProbeMode = false; cap.cyclesLabels = [];
            break;
        case 'VOWELS_PURE':
        case 'VOCAL_ENCOUNTERS':
            cap.canColorCV = false; cap.canSylBox = false;
            break;
        case 'WORD_IDENT_MM':
            cap.cyclesLabels = [
                { key: 'c1', label: 'Ciclo 1: Pareamento Simples (1x3)' },
                { key: 'c2', label: 'Ciclo 2: Pareamento Multimodelo (3x3)' }
            ];
            break;
        case 'EQUIV_4STEPS_MM':
            cap.canColorCV = false; cap.canSylBox = false; cap.canChangeOpts = false; cap.canUseDMTS = false;
            cap.cyclesLabels = [
                { key: 'c1', label: 'Treino 1: Nomeação de Figuras (B → D)' },
                { key: 'c2', label: 'Treino 2: Pareamento Composto (BC → C)' }
            ];
            break;
        case 'SYL_BUILD_SLIDER':
            cap.canColorCV = false; cap.canSylBox = false; cap.canUseDMTS = false;
            cap.cyclesLabels = [
                { key: 'c1', label: 'Ciclo 1: Fusão no Slide Silábico' },
                { key: 'c2', label: 'Ciclo 2: Discriminação Auditiva (A → C)' },
                { key: 'c3', label: 'Ciclo 3: Leitura Oral (C → D)' }
            ];
            break;
        case 'SYL_WORD_BUILD':
            cap.canSylBox = false; cap.canChangeOpts = false; cap.canUseDMTS = false;
            cap.cyclesLabels = [
                { key: 'c1', label: 'Degrau 1 (Opcional): Construção com Modelo Visual' },
                { key: 'c2', label: 'Degrau 2: Construção sem Modelo (Áudio/Figura)' },
                { key: 'c3', label: 'Degrau 3: Leitura Limpa da Palavra Construída' },
                { key: 'c4', label: 'Degrau 4: Leitura de Palavra Inédita' },
                { key: 'c5', label: 'Degrau 5: Leitura de Pseudopalavra da Gear' },
                { key: 'c6', label: 'Degrau 6 (Opcional): Palavra em Frase Contextualizada' }
            ];
            break;
        case 'PHON_ID':
            cap.canColorCV = false; cap.canSylBox = false; cap.canUseDMTS = false;
            cap.cyclesLabels = [
                { key: 'c1', label: 'Ciclo 1: Fonema Inicial (Áudio → Figura)' },
                { key: 'c2', label: 'Ciclo 2: Fonema Final (Áudio → Figura)' }
            ];
            break;
        case 'PHON_SYNTH':
            cap.canColorCV = false; cap.canSylBox = false; cap.canUseDMTS = false;
            cap.cyclesLabels = [
                { key: 'c1', label: 'Ciclo 1: Síntese Fonêmica → Figura' },
                { key: 'c2', label: 'Ciclo 2: Síntese Fonêmica → Palavra Escrita' }
            ];
            break;
        case 'ELKONIN_BOXES':
            cap.canColorCV = false; cap.canSylBox = false; cap.canChangeOpts = false; cap.canUseDMTS = false;
            cap.cyclesLabels = [
                { key: 'c1', label: 'Etapa 1: Fichas nas Caixas de Elkonin' },
                { key: 'c2', label: 'Etapa 2: Encaixe de Grafemas por Fonema' }
            ];
            break;
        case 'PHON_OMISSION':
            cap.canColorCV = false; cap.canSylBox = false; cap.canChangeOpts = false; cap.canUseDMTS = false;
            cap.cyclesLabels = [
                { key: 'c1', label: 'Ciclo 1: Omissão com Apoio Visual' },
                { key: 'c2', label: 'Ciclo 2: Omissão em Fading' }
            ];
            break;
        case 'WORD_FORMER':
            cap.canColorCV = false; cap.canSylBox = false; cap.canChangeOpts = false; cap.canUseDMTS = false;
            cap.cyclesLabels = [];
            break;
        case 'WORD_SPACE':
            cap.canSylBox = false; cap.canChangeOpts = false; cap.canUseDMTS = false;
            cap.cyclesLabels = [
                { key: 'c1', label: 'Ciclo 1: Modelagem com Espaços Marcados' },
                { key: 'c2', label: 'Ciclo 2: Frase Aglutinada sem Dica Visual' }
            ];
            break;
        case 'FADEOUT_COLOR_MM':
            cap.canColorCV = false; cap.canSylBox = false; cap.canChangeOpts = false; cap.canUseDMTS = false; cap.cyclesLabels = [];
            break;
        case 'CASE_GEN_MM':
        case 'TYPO_GEN_MM':
            cap.canChangeFont = false; cap.canColorCV = false; cap.canSylBox = false; cap.canChangeOpts = false; cap.canUseDMTS = false; cap.cyclesLabels = [];
            break;
        case 'COPY_CRMTS':
            cap.canSylBox = false; cap.canChangeOpts = false; cap.cyclesLabels = [];
            break;
        case 'DICT_CRMTS':
            cap.canSylBox = false; cap.canChangeOpts = false; cap.canUseDMTS = false; cap.cyclesLabels = [];
            break;
        case 'RECOMB_STT':
        case 'SPRINT_3S':
        case 'SYNTACTIC_GROUP':
            cap.canColorCV = false; cap.canSylBox = false; cap.canChangeOpts = false; cap.canUseDMTS = false; cap.cyclesLabels = [];
            break;
        case 'SENTENCE_BUILD':
        case 'INTRUDER_WORD':
        case 'CHRONO_SEQ':
        case 'NARRATIVE_COHERENCE':
            cap.canSylBox = false; cap.canChangeOpts = false; cap.canUseDMTS = false; cap.cyclesLabels = [];
            break;
        case 'SYNTACTIC_WH':
            cap.canColorCV = false; cap.canSylBox = false; cap.cyclesLabels = [];
            break;
        case 'CLASS_VC':
            cap.canColorCV = false; cap.canSylBox = false; cap.canChangeOpts = false;
            cap.cyclesLabels = [
                { key: 'c1', label: 'Ciclo 1: Classificação Visual' },
                { key: 'c2', label: 'Ciclo 2: Classificação Auditiva' }
            ];
            break;
        case 'MIN_PAIRS':
            cap.canChangeOpts = false; cap.canUseDMTS = false; cap.cyclesLabels = [];
            break;
        case 'WORDS_EQ':
            cap.cyclesLabels.push({ key: 'c4', label: 'Ciclos 4 e 5: Figura ↔ Palavra (B ↔ C)' });
            break;
    }
    return cap;
}

function getEffectiveOptsForCurrentSession() {
    if (!session || !session.phase) return 3;
    if (ALL_SYLLABARY_KEYS.includes(session.phase)) {
        return parseInt(state.settings.opts) || 3;
    }
    const tCfg = getTaskConfig(session.phase);
    if (tCfg && tCfg.opts >= 2) return parseInt(tCfg.opts);
    return parseInt(state.settings.opts) || 3;
}

function getEffectiveStagesForModule(modId, isSyllabary = false) {
    if (isSyllabary || (ALL_SYLLABARY_KEYS.includes(modId) && !isSyllabaryPivotId(modId))) {
        return state.settings.stages || { c1: true, c2: true, c3: true, c4: true };
    }
    const tCfg = getTaskConfig(modId);
    return tCfg.stages || getDefaultStagesForModule(modId);
}

function getModuleVariationsMap(modId) {
    if (state.customCurriculum && state.customCurriculum[modId]) {
        return state.customCurriculum[modId];
    }
    const customMod = (state.customModules || []).find(m => m.id === modId);
    if (customMod && Array.isArray(customMod.targets)) {
        return { 1: [...customMod.targets] };
    }
    const palDrawer = getEffectivePalavrarioDrawers().find(d => d.id === modId);
    if (palDrawer && palDrawer.variations) {
        return JSON.parse(JSON.stringify(palDrawer.variations));
    }
    const activeGear = getActiveSyllabaryGearObj();
    if (activeGear && activeGear.words && activeGear.words[modId] && !Array.isArray(activeGear.words[modId])) {
        return JSON.parse(JSON.stringify(activeGear.words[modId]));
    }
    if (typeof DEFAULT_MODULE_VARIATIONS !== 'undefined' && DEFAULT_MODULE_VARIATIONS[modId]) {
        return JSON.parse(JSON.stringify(DEFAULT_MODULE_VARIATIONS[modId].variations));
    }
    if (modId === 'EX_TYPO_GEN') {
        return {
            1: ['BOLA', 'GATO', 'MALA', 'SAPO', 'FACA', 'BOLO'],
            2: ['CAMA', 'PATO', 'VACA', 'DADO', 'RATO', 'VELA']
        };
    }
    return null;
}

function getAvailableVariationKeys(modId) {
    const map = getModuleVariationsMap(modId);
    if (!map) return [1, 2];
    const keys = Object.keys(map).map(Number).filter(k => Array.isArray(map[k]) && map[k].length > 0).sort((a, b) => a - b);
    return keys.length > 0 ? keys : [1];
}

function parsePtBrDateToMs(dateStr) {
    const m = String(dateStr || '').trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (!m) return 0;
    return new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1])).getTime();
}

function isModuleMasteredStatus(status) {
    return status === 'mastered_trained' || status === 'mastered_pretest' || status === 'maintenance_due' || status === 'mastered';
}

function refreshModuleMaintenanceStatus(prog) {
    if (!prog) return prog;
    if (prog.status === 'mastered') {
        prog.status = 'mastered_trained';
        if (!prog.masteryOrigin) prog.masteryOrigin = 'mastered_trained';
    }
    const isConsolidated = (prog.status === 'mastered_trained' || prog.status === 'mastered_pretest' || prog.status === 'maintenance_due');
    if (!isConsolidated) {
        prog.maintenanceDue = false;
        return prog;
    }
    if (!prog.masteryOrigin && prog.status !== 'maintenance_due') {
        prog.masteryOrigin = prog.status;
    }
    const intervalDays = (state && state.settings && state.settings.maintenanceDays) ? state.settings.maintenanceDays : 14;
    const refDateStr = (prog.maintenanceCheck && prog.maintenanceCheck.date) ? prog.maintenanceCheck.date : prog.lastDate;
    const refMs = parsePtBrDateToMs(refDateStr);
    if (refMs > 0) {
        const diffDays = Math.floor((Date.now() - refMs) / 86400000);
        if (diffDays >= intervalDays) {
            prog.maintenanceDue = true;
            prog.status = 'maintenance_due';
        }
    }
    return prog;
}

function getModuleProgress(modId) {
    if (!state.moduleProgress[modId]) {
        state.moduleProgress[modId] = {
            streak: 0,
            lastDate: '',
            status: 'in_progress',
            masteryOrigin: null,
            maintenanceDue: false,
            baselineAcc: null,
            acquisitionSessions: 0,
            generalizationAcc: null,
            maintenanceCheck: null,
            mode: 'TRAIN',
            bestAcc: 0,
            avgLatency: 0,
            activeVar: 1,
            pendingVar: null,
            pendingVarDate: '',
            preTestCompletedVars: []
        };
    }
    const p = state.moduleProgress[modId];
    if (!p.activeVar) p.activeVar = 1;
    if (!p.mode) p.mode = 'TRAIN';
    if (!Array.isArray(p.preTestCompletedVars)) p.preTestCompletedVars = [];
    if (p.baselineAcc === undefined) p.baselineAcc = null;
    if (typeof p.acquisitionSessions !== 'number') p.acquisitionSessions = 0;
    if (p.generalizationAcc === undefined) p.generalizationAcc = null;
    if (p.maintenanceCheck === undefined) p.maintenanceCheck = null;
    if (typeof p.maintenanceDue !== 'boolean') p.maintenanceDue = false;
    return refreshModuleMaintenanceStatus(p);
}

function isModuleInProbeMode(modId) {
    const tCfg = getTaskConfig(modId);
    if (tCfg && tCfg.forceProbeMode === 'PROBE') return true;
    if (tCfg && tCfg.forceProbeMode === 'TRAIN') return false;
    const prog = getModuleProgress(modId);
    return prog.mode === 'PROBE';
}

function getActiveVariationForModule(modId) {
    const prog = getModuleProgress(modId);
    const availKeys = getAvailableVariationKeys(modId);

    if (state.settings.topoMode !== 'AUTO') {
        const fixed = parseInt(state.settings.topoMode) || 1;
        return availKeys.includes(fixed) ? fixed : availKeys[0];
    }

    const todayStr = new Date().toLocaleDateString('pt-BR');
    if (prog.pendingVar && prog.pendingVarDate && prog.pendingVarDate !== todayStr) {
        prog.activeVar = prog.pendingVar;
        prog.pendingVar = null;
        prog.pendingVarDate = '';
        saveState();
    }

    if (!availKeys.includes(prog.activeVar)) {
        prog.activeVar = availKeys[0];
    }
    return prog.activeVar;
}

function registerMasteryAttempt(modId, accuracy, avgLatencySec, probeGateFailed = false) {
    const prog = getModuleProgress(modId);
    const wasMastered = isModuleMasteredStatus(prog.status);
    const wasMaintenanceDue = (prog.status === 'maintenance_due' || !!prog.maintenanceDue);
    const wasInProbe = !!(session && session.isProbeMode);
    const isPreTestNow = !!(session && (session.isPreTestChain || session.isFastTrackEntryProbe));
    const isGeneralizationTask = !!(
        modId === 'PSEUDOPALAVRAS' ||
        isSyllabaryPivotId(modId) ||
        (session && session.eidosMod && ['RECOMB_STT', 'CASE_GEN_MM', 'TYPO_GEN_MM', 'SYL_WORD_BUILD'].includes(session.eidosMod.subType))
    );
    const todayStr = new Date().toLocaleDateString('pt-BR');
    const targetDays = state.settings.consecDays || 2;
    const crit = state.settings.crit || 90;
    const availKeys = getAvailableVariationKeys(modId);
    const roundedAcc = Math.round(accuracy);

    if (roundedAcc > prog.bestAcc) prog.bestAcc = roundedAcc;
    if (avgLatencySec > 0) prog.avgLatency = avgLatencySec;

    if (isPreTestNow && prog.baselineAcc === null) prog.baselineAcc = roundedAcc;
    if (!isPreTestNow && !wasInProbe) prog.acquisitionSessions = (prog.acquisitionSessions || 0) + 1;
    if (isGeneralizationTask) prog.generalizationAcc = roundedAcc;

    let earnedTokensNow = 0;
    prog.revertedToTrain = false;
    prog.promotedToProbe = false;

    if (wasInProbe && !isPreTestNow && (probeGateFailed || accuracy < crit)) {
        if (wasMaintenanceDue) {
            prog.maintenanceCheck = { date: todayStr, acc: roundedAcc, passed: false };
            prog.maintenanceDue = false;
        }
        prog.mode = 'TRAIN';
        prog.status = 'in_progress';
        prog.streak = Math.max(0, targetDays - 1);
        prog.revertedToTrain = true;
        prog.lastEarnedTokens = 0;
        saveState();
        return prog;
    }

    if (accuracy >= crit && !probeGateFailed) {
        const curIdx = availKeys.indexOf(prog.activeVar);
        const nextVar = availKeys[(curIdx + 1) % availKeys.length];

        if (isPreTestNow) {
            prog.baselineAcc = roundedAcc;
            prog.lastDate = todayStr;
            if (roundedAcc >= 100) {
                prog.status = 'mastered_pretest';
                prog.masteryOrigin = 'mastered_pretest';
                prog.maintenanceDue = false;
                if (!state.manualProgressionOverride) unlockNextInSequence(modId);
            }
        } else if (wasMaintenanceDue) {
            prog.maintenanceCheck = { date: todayStr, acc: roundedAcc, passed: true };
            prog.maintenanceDue = false;
            prog.status = prog.masteryOrigin || 'mastered_trained';
            prog.lastDate = todayStr;
        } else {
            if (state.settings.strictDay) {
                if (prog.lastDate !== todayStr) {
                    prog.streak = (prog.streak || 0) + 1;
                    prog.lastDate = todayStr;
                }
                if (availKeys.length > 1) {
                    prog.pendingVar = nextVar;
                    prog.pendingVarDate = todayStr;
                }
            } else {
                prog.streak = (prog.streak || 0) + 1;
                prog.lastDate = todayStr;
                if (availKeys.length > 1) {
                    prog.activeVar = nextVar;
                    prog.pendingVar = null;
                }
            }

            if (prog.streak >= targetDays) {
                if (prog.mode === 'TRAIN' && !wasInProbe) {
                    prog.mode = 'PROBE';
                    prog.promotedToProbe = true;
                }
                prog.status = 'mastered_trained';
                prog.masteryOrigin = 'mastered_trained';
                prog.maintenanceDue = false;
                if (!state.manualProgressionOverride) unlockNextInSequence(modId);
            }
        }

        const rules = state.tokens && state.tokens.rules;
        if (rules && rules.enabled) {
            const usesPerTrialSchedule = (session && session.activeReinforcementSchedule && session.activeReinforcementSchedule !== 'BLOCK');
            if (!usesPerTrialSchedule) {
                const tCfg = getTaskConfig(modId);
                const customMod = (state.customModules || []).find(m => m.id === modId);
                let blockReward = rules.pointsPerMasteryBlock;
                if (tCfg && typeof tCfg.rewardTokens === 'number' && tCfg.rewardTokens >= 0) {
                    blockReward = tCfg.rewardTokens;
                } else if (customMod && typeof customMod.rewardTokens === 'number' && customMod.rewardTokens >= 0) {
                    blockReward = customMod.rewardTokens;
                }
                earnedTokensNow += blockReward;
            }
            if (!wasMastered && isModuleMasteredStatus(prog.status)) {
                earnedTokensNow += (rules.bonusConsecutiveStreak || 0);
            }
        }

        if (earnedTokensNow > 0) {
            awardTokensToActiveStudent(earnedTokensNow, `Meta atingida no módulo ${modId}`);
        }
    } else if (!isPreTestNow && !isModuleMasteredStatus(prog.status)) {
        prog.streak = 0;
    }

    prog.lastEarnedTokens = earnedTokensNow + ((session && session.scheduleTokensEarned) ? session.scheduleTokensEarned : 0);
    saveState();
    return prog;
}

/* DESBLOQUEIO PROGRESSIVO REAL BASEADO EM PRÉ-REQUISITOS E SEQUÊNCIA POR EIXO */
function unlockNextInSequence(modId) {
    if (state.manualProgressionOverride) return;
    const ensureUnlock = (id) => {
        if (id && !state.unlocked.includes(id)) state.unlocked.push(id);
    };

    // 1. Libera qualquer módulo cujo conjunto de prereqs foi satisfeito agora
    const allDescriptors = [
        ...getEffectiveEidosModules(),
        ...getEffectivePhonologicalModules(),
        ...getEffectivePalavrarioDrawers(),
        ...Object.values(getEffectiveSyllabaryPivots())
    ];
    allDescriptors.forEach(item => {
        if (!item || !item.id || state.unlocked.includes(item.id)) return;
        const reqs = Array.isArray(item.prereqs) ? item.prereqs : [];
        if (reqs.length > 0 && reqs.every(r => isModuleMasteredStatus(getModuleProgress(r).status))) {
            ensureUnlock(item.id);
        }
    });

    // 2. Próximo módulo dentro do mesmo Eixo Funcional
    const eidos = getEffectiveEidosModules();
    const curEidos = eidos.find(m => m.id === modId);
    if (curEidos) {
        const sameAxis = eidos.filter(m => m.axis === curEidos.axis);
        const idx = sameAxis.findIndex(m => m.id === modId);
        if (idx >= 0 && idx < sameAxis.length - 1) ensureUnlock(sameAxis[idx + 1].id);
    }

    // 3. Próxima família/pivô no Silabário da Gear ativa
    const sylList = getEffectiveSyllabaryOrder();
    const sIdx = sylList.indexOf(modId);
    if (sIdx >= 0 && sIdx < sylList.length - 1) ensureUnlock(sylList[sIdx + 1]);

    // 4. Próxima gaveta do Palavrário
    const palList = getEffectivePalavrarioDrawers().map(d => d.id);
    const pIdx = palList.indexOf(modId);
    if (pIdx >= 0 && pIdx < palList.length - 1) ensureUnlock(palList[pIdx + 1]);

    // 5. Próximo conjunto no Alfabeto Fonológico
    const phonSet = getPhonemeSetsCatalog().find(st => st.id === modId);
    if (phonSet) {
        const nextSet = getPhonemeSetsCatalog().find(st => st.setNum === phonSet.setNum + 1);
        if (nextSet) {
            ensureUnlock(nextSet.id);
            (nextSet.members || []).forEach(ensureUnlock);
        }
    }
}

let session = {
    phase: '',
    eidosMod: null,
    activeVar: 1,
    activeGear: null,
    isProbeMode: false,
    oneShotProbe: false,
    isFastTrackEntryProbe: false,
    isPreTestChain: false,
    preTestErrorsCount: 0,
    probeGateFailed: false,
    isStructuredSyllabary: false,
    isPalavrarioDrawer: false,
    isPhonemeCheckpoint: false,
    inWarmup: false,
    warmupQueue: [],
    warmupIdx: 0,
    activeReinforcementSchedule: 'BLOCK',
    consecIndepForToken: 0,
    nextVrTarget: 3,
    scheduleTokensEarned: 0,
    crmtsStepStats: null,
    sylData: null,
    phonData: null,
    pool: [],
    trials: [],
    activeCycles: [],
    currentCycleIdx: 0,
    currentCycle: 1,
    isOnlyCycle3: false,
    isPreReq: false,
    currentTrialIdx: 0,
    attemptsOnCurrent: 0,
    currentCrmtsOutcome: null,
    currentRenderedOptions: null,
    isRepeating: false,
    latencies: [],
    itemsLog: [],
    stats: {
        c0: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
        c1: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
        c2: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
        c3: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
        c4: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
        c5: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
        c6: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 }
    }
};


/* ============================================================================
   6. ÁUDIO SINTÉTICO, TTS COM ONDA SONORA, AVATARES, MOEDA 3D E HOLD-TO-SELECT
   ============================================================================ */
let audioCtx = null;

window.addEventListener('contextmenu', e => e.preventDefault(), { capture: true });
window.addEventListener('dragstart', e => e.preventDefault(), { capture: true });

function playSound(type) {
    try {
        if (!audioCtx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;
            audioCtx = new AudioContext();
        }
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);

        if (type === 'win') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(523.25, audioCtx.currentTime);
            osc.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.09);
            gain.gain.setValueAtTime(0.4, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.28);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.28);
        } else if (type === 'click') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(320, audioCtx.currentTime);
            gain.gain.setValueAtTime(0.18, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.08);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.08);
        }
    } catch (e) {}
}

function speakTTS(text) {
    if (window.AlfaAnimations && typeof window.AlfaAnimations.triggerAudioWave === 'function') {
        window.AlfaAnimations.triggerAudioWave(null, 1200);
    }
    if (window.AppInventor) {
        window.AppInventor.setWebViewString("FALAR:" + text);
    } else {
        if (!window.speechSynthesis) return;
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(String(text).toLowerCase());
        utter.lang = 'pt-BR';
        utter.rate = 0.85;
        window.speechSynthesis.speak(utter);
    }
}

function getActiveFirstName() {
    const raw = state.student || 'ALUNO';
    return String(raw).trim().split(/\s+/)[0].toUpperCase() || 'ALUNO';
}

function updateTokenBalanceUI(overrideBalance = null) {
    const bal = (overrideBalance !== null && overrideBalance !== undefined)
        ? overrideBalance
        : ((state && state.tokens && typeof state.tokens.balance === 'number') ? state.tokens.balance : 0);
    const tot = (state && state.tokens && typeof state.tokens.totalEarned === 'number') ? state.tokens.totalEarned : 0;
    document.querySelectorAll('.token-balance-count').forEach(el => {
        el.innerText = bal;
    });
    const totLbl = document.getElementById('token-total-earned-label');
    if (totLbl) totLbl.innerText = tot;
}

function renderActiveStudentAvatars() {
    if (!window.AlfaAvatar || typeof window.AlfaAvatar.renderBadge !== 'function') return;
    document.querySelectorAll('[data-alfa-avatar-active="true"]').forEach(el => {
        const mode = el.getAttribute('data-alfa-avatar-mode') || 'badge';
        window.AlfaAvatar.renderBadge(el, state.avatar, mode);
    });
}

function applyDynamicThemeColor(hexColor) {
    const cleanHex = /^#[0-9A-Fa-f]{6}$/.test(hexColor) ? hexColor : '#1CB0F6';
    const r = parseInt(cleanHex.slice(1, 3), 16);
    const g = parseInt(cleanHex.slice(3, 5), 16);
    const b = parseInt(cleanHex.slice(5, 7), 16);

    const darkR = Math.max(0, Math.round(r * 0.78));
    const darkG = Math.max(0, Math.round(g * 0.78));
    const darkB = Math.max(0, Math.round(b * 0.78));

    const root = document.documentElement;
    root.style.setProperty('--primary', cleanHex);
    root.style.setProperty('--primary-dark', `rgb(${darkR}, ${darkG}, ${darkB})`);
    root.style.setProperty('--primary-light', `rgba(${r}, ${g}, ${b}, 0.14)`);
}

function applyTheme() {
    applyDynamicThemeColor(state.settings.themeColor || '#1CB0F6');
    const first = getActiveFirstName();
    document.querySelectorAll('.student-first-name-label').forEach(el => {
        el.innerText = first;
    });
    updateTokenBalanceUI();
    renderActiveStudentAvatars();
}

function awardTokensToActiveStudent(amount, reason = '') {
    if (!state.tokens) state.tokens = getDefaultTokensClone();
    const val = parseInt(amount, 10) || 0;
    if (val === 0) return;

    const prevBal = state.tokens.balance || 0;
    const newBal = Math.max(0, prevBal + val);
    state.tokens.balance = newBal;

    if (val > 0) {
        state.tokens.totalEarned = (state.tokens.totalEarned || 0) + val;
    }
    state.tokens.ledger.unshift({
        date: new Date().toLocaleDateString('pt-BR') + ' ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        delta: val,
        reason: reason || (val > 0 ? 'Crédito' : 'Resgate')
    });
    if (state.tokens.ledger.length > 40) state.tokens.ledger.pop();
    saveState();

    if (val > 0 && window.AlfaAnimations && typeof window.AlfaAnimations.playCoinReward === 'function') {
        updateTokenBalanceUI(prevBal);
        setTimeout(() => {
            window.AlfaAnimations.playCoinReward(
                val,
                () => {
                    const totLbl = document.getElementById('token-total-earned-label');
                    if (totLbl) totLbl.innerText = state.tokens.totalEarned || 0;
                },
                { fromBalance: prevBal, toBalance: newBal }
            );
        }, 70);
    } else {
        updateTokenBalanceUI();
    }
}

/* MOTOR DE PRESSÃO SUSTENTADA (HOLD-TO-SELECT — APENAS NA RESPOSTA, TOLERÂNCIA 24PX) */
function isHoldEnabledForCRMTS() {
    const holdMs = (state.settings && typeof state.settings.holdToSelectMs === 'number') ? state.settings.holdToSelectMs : 0;
    return holdMs > 0 && !!(state.settings && state.settings.holdOnCRMTS);
}

function attachHoldToSelectBehavior(cardEl, onSelectCallback, forceDisableHold = false) {
    const holdMs = (!forceDisableHold && state.settings && typeof state.settings.holdToSelectMs === 'number')
        ? state.settings.holdToSelectMs
        : 0;

    if (!holdMs || holdMs <= 0) {
        cardEl.onclick = (e) => {
            if (blockClicks) return;
            onSelectCallback(e);
        };
        return;
    }

    let pressTimer = null;
    let startX = 0, startY = 0;
    let fillLayer = cardEl.querySelector('.hold-progress-fill');
    if (!fillLayer) {
        fillLayer = document.createElement('div');
        fillLayer.className = 'hold-progress-fill';
        cardEl.style.position = 'relative';
        cardEl.style.overflow = 'hidden';
        cardEl.appendChild(fillLayer);
    }

    const clearPress = () => {
        if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; }
        fillLayer.style.transition = 'width 0.14s ease';
        fillLayer.style.width = '0%';
    };

    cardEl.addEventListener('pointerdown', (e) => {
        if (blockClicks) return;
        startX = e.clientX;
        startY = e.clientY;
        fillLayer.style.transition = `width ${holdMs}ms linear`;
        fillLayer.style.width = '100%';

        pressTimer = setTimeout(() => {
            clearPress();
            onSelectCallback(e);
        }, holdMs);
    });

    cardEl.addEventListener('pointermove', (e) => {
        if (!pressTimer) return;
        const dist = Math.hypot(e.clientX - startX, e.clientY - startY);
        if (dist > 24) {
            clearPress();
        }
    });

    cardEl.addEventListener('pointerup', clearPress);
    cardEl.addEventListener('pointercancel', clearPress);
    cardEl.addEventListener('pointerleave', clearPress);
}

/* ============================================================================
   7. SPLASH, GATEKEEPER, NAVEGAÇÃO, COMPLEMENTOS, MANUAIS .MD E ARCADE
   ============================================================================ */
let authCallback = null;
let expectedAuthPin = '';
let alertCallback = null;
let backdropMouseDownTarget = null;
let arcadeCountdownInterval = null;
let currentComplementsView = 'HUB';
let activeSliderKeyHandler = null;
let arcadeCatalogList = (typeof DEFAULT_ARCADE_MANIFEST !== 'undefined') ? [...DEFAULT_ARCADE_MANIFEST] : [];

let manualsCatalogList = [];
let isManualReaderOpen = false;

function getArcadeCustomOverrides() {
    try {
        return JSON.parse(localStorage.getItem('alfamts_arcade_overrides')) || {};
    } catch (e) {
        return {};
    }
}

function applyArcadeOverridesToList() {
    const ov = getArcadeCustomOverrides();
    arcadeCatalogList.forEach(g => {
        if (ov[g.id]) {
            if (typeof ov[g.id].durationSec === 'number' && ov[g.id].durationSec >= 5) {
                g.durationSec = ov[g.id].durationSec;
            }
            if (typeof ov[g.id].cost === 'number' && ov[g.id].cost >= 0) {
                g.cost = ov[g.id].cost;
            }
        }
    });
}

function updateArcadeGameParam(gameId, field, rawVal) {
    const num = Math.max(field === 'durationSec' ? 5 : 0, parseInt(rawVal) || 0);
    const ov = getArcadeCustomOverrides();
    if (!ov[gameId]) ov[gameId] = {};
    ov[gameId][field] = num;
    localStorage.setItem('alfamts_arcade_overrides', JSON.stringify(ov));
    applyArcadeOverridesToList();
}

function dismissSplashScreen() {
    const splash = document.getElementById('splash-screen');
    if (splash && !splash.classList.contains('fade-out')) {
        splash.classList.add('fade-out');
        setTimeout(() => splash.remove(), 480);
    }
}


document.addEventListener('keydown', (e) => {
    if (document.getElementById('alfa-avatar-studio-overlay')) return;

    let modalOpen = false;
    document.querySelectorAll('.modal-overlay').forEach(m => { if (m.style.display === 'flex') modalOpen = true; });
    if (modalOpen) return;
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;

    const gameActive = document.getElementById('screen-game') && document.getElementById('screen-game').classList.contains('active');
    if (gameActive && typeof activeSliderKeyHandler === 'function') {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            activeSliderKeyHandler(e.key);
            return;
        }
    }

    const homeActive = document.getElementById('screen-home') && document.getElementById('screen-home').classList.contains('active');
    if (!homeActive) return;

    if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepCarouselLevel(1);
    } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepCarouselLevel(-1);
    }
});

window.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'ARCADE_EXIT') {
        closeArcadeSandbox();
    }
});

async function loadArcadeManifest() {
    try {
        const res = await fetch('arcade/manifest.json');
        if (res.ok) {
            const data = await res.json();
            if (Array.isArray(data) && data.length > 0) {
                arcadeCatalogList = data;
            }
        }
    } catch (e) {}
    applyArcadeOverridesToList();
}

function clearAllTrialTimers() {
    activeSliderKeyHandler = null;
    if (fluencyTimerInterval) { clearInterval(fluencyTimerInterval); fluencyTimerInterval = null; }
    if (responseTimeoutTimer) { clearTimeout(responseTimeoutTimer); responseTimeoutTimer = null; }
    if (responseCountdownInterval) { clearInterval(responseCountdownInterval); responseCountdownInterval = null; }
    if (dmtsDelayTimer) { clearTimeout(dmtsDelayTimer); dmtsDelayTimer = null; }
    if (phonemeDoublePlayTimer) { clearTimeout(phonemeDoublePlayTimer); phonemeDoublePlayTimer = null; }
    if (activePhonemeAudioObj) {
        try { activePhonemeAudioObj.pause(); activePhonemeAudioObj.currentTime = 0; } catch (e) {}
        activePhonemeAudioObj = null;
    }
    const latPill = document.getElementById('latency-countdown-pill');
    if (latPill) latPill.style.display = 'none';
}

function setupBackdropClosing() {
    document.querySelectorAll('.modal-overlay[data-backdrop-close="true"]').forEach(overlay => {
        overlay.addEventListener('mousedown', (e) => {
            backdropMouseDownTarget = e.target;
        });
        overlay.addEventListener('mouseup', (e) => {
            if (e.target === overlay && backdropMouseDownTarget === overlay) {
                closeModals();
            }
            backdropMouseDownTarget = null;
        });
    });

    const taskSheet = document.getElementById('modal-task-actions');
    if (taskSheet && window.AlfaAnimations && typeof window.AlfaAnimations.bindDraggableSheet === 'function') {
        window.AlfaAnimations.bindDraggableSheet(taskSheet, closeTaskActionSheet);
    }
}

function hideAllScreens() {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
}

function closeModals() {
    document.querySelectorAll('.modal-overlay').forEach(m => {
        if (m.classList.contains('bottom-sheet-overlay')) {
            if (window.AlfaAnimations && typeof window.AlfaAnimations.closeBottomSheet === 'function') {
                window.AlfaAnimations.closeBottomSheet(m);
            } else {
                m.classList.remove('sheet-open');
                m.style.display = 'none';
            }
        } else {
            m.style.display = 'none';
        }
    });
    closeAuth();
}

function openGatekeeper() {
    clearAllTrialTimers();
    hideAllScreens();
    applyTheme();
    const gk = document.getElementById('screen-gatekeeper');
    if (gk) {
        gk.classList.add('active');
    } else {
        goSplash();
    }
}

function selectRoleProfile(role) {
    playSound('click');
    const analystPin = (tenantsIndex && tenantsIndex.analystPin) ? String(tenantsIndex.analystPin).trim() : '';
    const applicatorPin = (tenantsIndex && tenantsIndex.applicatorPin) ? String(tenantsIndex.applicatorPin).trim() : '';

    if (role === 'ANALYST') {
        const proceedAnalyst = () => {
            activeRole = 'ANALYST';
            syncRoleUIElements();
            goSplash();
        };
        if (analystPin.length > 0) {
            promptPinWithExpected(analystPin, proceedAnalyst);
        } else {
            proceedAnalyst();
        }
    } else {
        const proceedApplicator = () => {
            activeRole = 'APPLICATOR';
            isConfigMode = false;
            isReviewMode = false;
            syncRoleUIElements();
            openGrid();
        };
        if (applicatorPin.length > 0) {
            promptPinWithExpected(applicatorPin, proceedApplicator);
        } else {
            proceedApplicator();
        }
    }
}

function syncRoleUIElements() {
    const isAnalyst = (activeRole === 'ANALYST');
    const mgrBtn = document.getElementById('btn-modules-mgr');
    const dqBtn = document.getElementById('btn-daily-queue-mgr');
    const homeSwitcher = document.getElementById('analyst-home-switcher');
    const gridSwitcher = document.getElementById('applicator-grid-switcher');

    if (mgrBtn) mgrBtn.style.display = isAnalyst ? 'inline-flex' : 'none';
    if (dqBtn) dqBtn.style.display = isAnalyst ? 'inline-flex' : 'none';
    if (homeSwitcher) homeSwitcher.style.display = isAnalyst ? 'inline-flex' : 'none';
    if (gridSwitcher) gridSwitcher.style.display = isAnalyst ? 'none' : 'inline-flex';
    updateTokenBalanceUI();
    renderActiveStudentAvatars();
}

function handleGridBackNavigation() {
    playSound('click');
    if (activeRole === 'APPLICATOR') {
        openGatekeeper();
    } else {
        goSplash();
    }
}

function goSplash() {
    clearAllTrialTimers();
    if (activeRole === 'APPLICATOR') {
        openGrid();
        return;
    }
    hideAllScreens();
    applyTheme();
    syncRoleUIElements();
    updateLobbyButton();
    document.getElementById('screen-splash').classList.add('active');
}

function openGrid() {
    if (state.settings.timer.enabled && state.session.expired) {
        updateLobbyButton();
        customAlert("Tempo de Sessão Esgotado", "Desbloqueie a sessão na tela inicial informando o PIN do Analista.");
        return;
    }
    hideAllScreens();
    applyTheme();
    syncRoleUIElements();
    document.getElementById('screen-home').classList.add('active');
    renderGrid();
}

function openDashboard() {
    hideAllScreens();
    document.getElementById('screen-dashboard').classList.add('active');
    renderDashboard();
}

function openGame() {
    hideAllScreens();
    document.getElementById('screen-game').classList.add('active');
    if (typeof prepareSessionWarmupAndReinforcement === 'function') {
        prepareSessionWarmupAndReinforcement();
    }
    renderActiveStudentAvatars();
    updateTokenBalanceUI();
}

/* TELA DE COMPLEMENTOS (HUB + OFICINA + FICHAS + ARCADE + PRINTKIT + MANUAIS .MD) */
let studioCyclesDraft = [];

function openComplements(initialSection = 'HUB') {
    playSound('click');
    hideAllScreens();
    applyTheme();
    const sc = document.getElementById('screen-complements');
    if (sc) sc.classList.add('active');
    if (studioCyclesDraft.length === 0) resetStudioForm();
    renderStudioSavedModulesList();
    renderTokensManagementUI();
    renderAnalystArcadeFreeTestGrid();
    switchComplementsSection(initialSection);
}

function handleComplementsBack() {
    playSound('click');
    if (currentComplementsView === 'MANUALS' && isManualReaderOpen) {
        closeManualReader();
        return;
    }
    if (currentComplementsView !== 'HUB') {
        switchComplementsSection('HUB');
    } else {
        goSplash();
    }
}

function switchComplementsSection(sec) {
    playSound('click');
    currentComplementsView = sec;
    isManualReaderOpen = false;

    const hub = document.getElementById('comp-section-hub');
    const studio = document.getElementById('comp-section-studio');
    const tokens = document.getElementById('comp-section-tokens');
    const arcade = document.getElementById('comp-section-arcade');
    const printkit = document.getElementById('comp-section-printkit');
    const manuals = document.getElementById('comp-section-manuals');
    const headerTitle = document.getElementById('complements-header-title');

    if (hub) hub.style.display = (sec === 'HUB') ? 'grid' : 'none';
    if (studio) studio.style.display = (sec === 'STUDIO') ? 'block' : 'none';
    if (tokens) tokens.style.display = (sec === 'TOKENS') ? 'block' : 'none';
    if (arcade) arcade.style.display = (sec === 'ARCADE') ? 'block' : 'none';
    if (printkit) printkit.style.display = (sec === 'PRINTKIT') ? 'block' : 'none';
    if (manuals) manuals.style.display = (sec === 'MANUALS') ? 'block' : 'none';

    if (headerTitle) {
        if (sec === 'STUDIO') headerTitle.innerText = 'Oficina de Tarefas';
        else if (sec === 'TOKENS') headerTitle.innerText = 'Economia de Fichas';
        else if (sec === 'ARCADE') headerTitle.innerText = 'Arcade';
        else if (sec === 'PRINTKIT') headerTitle.innerText = 'Materiais Concretos';
        else if (sec === 'MANUALS') headerTitle.innerText = 'Manuais de Uso';
        else headerTitle.innerText = 'Complementos';
    }
    if (sec === 'STUDIO') renderStudioTargetsMediaChips();
    if (sec === 'ARCADE') renderAnalystArcadeFreeTestGrid();
    if (sec === 'PRINTKIT' && typeof initPrintStudioCascades === 'function') {
        initPrintStudioCascades();
    }
    if (sec === 'MANUALS') {
        loadManualsCatalog();
    }
}

function escapeHTMLSafe(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function parseMarkdownInline(text) {
    let out = escapeHTMLSafe(text);
    out = out.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, rawSrc) => {
        let src = rawSrc.trim();
        if (!/^(https?:|data:|\/|\.\/|assets\/)/i.test(src)) {
            src = `./assets/manuais/${src}`;
        }
        return `<figure class="md-figure"><img src="${src}" alt="${alt}" draggable="false"><figcaption>${alt}</figcaption></figure>`;
    });
    out = out.replace(/`([^`]+)`/g, '<code class="md-inline-code">$1</code>');
    out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    return out;
}

function parseMarkdownToHTML(mdText) {
    const lines = String(mdText || '').replace(/\r\n/g, '\n').split('\n');
    let html = '';
    let inUl = false;
    let inOl = false;

    const closeLists = () => {
        if (inUl) { html += '</ul>'; inUl = false; }
        if (inOl) { html += '</ol>'; inOl = false; }
    };

    lines.forEach(rawLine => {
        const line = rawLine.trim();
        if (!line) {
            closeLists();
            return;
        }
        if (/^---+$/.test(line) || /^\*\*\*+$/.test(line)) {
            closeLists();
            html += '<hr class="md-hr">';
            return;
        }
        if (line.startsWith('### ')) {
            closeLists();
            html += `<h3 class="md-h3">${parseMarkdownInline(line.slice(4))}</h3>`;
            return;
        }
        if (line.startsWith('## ')) {
            closeLists();
            html += `<h2 class="md-h2">${parseMarkdownInline(line.slice(3))}</h2>`;
            return;
        }
        if (line.startsWith('# ')) {
            closeLists();
            html += `<h1 class="md-h1">${parseMarkdownInline(line.slice(2))}</h1>`;
            return;
        }
        if (line.startsWith('> ')) {
            closeLists();
            html += `<blockquote class="md-quote">${parseMarkdownInline(line.slice(2))}</blockquote>`;
            return;
        }
        if (/^[-*]\s+/.test(line)) {
            if (inOl) { html += '</ol>'; inOl = false; }
            if (!inUl) { html += '<ul class="md-ul">'; inUl = true; }
            html += `<li>${parseMarkdownInline(line.replace(/^[-*]\s+/, ''))}</li>`;
            return;
        }
        if (/^\d+\.\s+/.test(line)) {
            if (inUl) { html += '</ul>'; inUl = false; }
            if (!inOl) { html += '<ol class="md-ol">'; inOl = true; }
            html += `<li>${parseMarkdownInline(line.replace(/^\d+\.\s+/, ''))}</li>`;
            return;
        }
        closeLists();
        html += `<p class="md-p">${parseMarkdownInline(line)}</p>`;
    });

    closeLists();
    return html;
}

async function loadManualsCatalog() {
    const listGrid = document.getElementById('manuals-list-grid');
    const readerPanel = document.getElementById('manual-reader-panel');
    if (readerPanel) readerPanel.style.display = 'none';
    if (listGrid) {
        listGrid.style.display = 'grid';
        listGrid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:28px; color:var(--text-light); font-weight:700;">Carregando manuais...</div>`;
    }
    isManualReaderOpen = false;

    try {
        const res = await fetch('./assets/manuais/index.json');
        if (res.ok) {
            const data = await res.json();
            if (Array.isArray(data)) {
                manualsCatalogList = data.map((item, idx) => {
                    if (typeof item === 'string') {
                        return { id: `man_${idx}`, title: item.replace(/\.md$/i, ''), desc: 'Documento de orientação em Markdown.', file: item };
                    }
                    return {
                        id: item.id || `man_${idx}`,
                        title: item.title || 'Manual',
                        desc: item.desc || 'Guia de referência do AlfaMTS.',
                        file: item.file || ''
                    };
                }).filter(m => m.file);
            }
        } else {
            manualsCatalogList = [];
        }
    } catch (e) {
        manualsCatalogList = [];
    }

    renderManualsListUI();
}

function renderManualsListUI() {
    const listGrid = document.getElementById('manuals-list-grid');
    if (!listGrid) return;
    listGrid.innerHTML = '';

    if (manualsCatalogList.length === 0) {
        listGrid.innerHTML = `
            <div style="grid-column:1/-1; background:#FFFFFF; border:1.5px dashed var(--border); border-radius:18px; padding:30px 20px; text-align:center; color:var(--text-light); font-weight:700; line-height:1.6;">
                Nenhum manual encontrado em <strong>assets/manuais/index.json</strong>.<br>
                Adicione os arquivos <code>.md</code> e o índice JSON na pasta de manuais para leitura offline e exportação em PDF.
            </div>
        `;
        return;
    }

    manualsCatalogList.forEach(man => {
        const card = document.createElement('div');
        card.className = 'complement-hub-card';
        card.style.padding = '24px 20px';
        card.onclick = () => openManualDocument(man.file, man.title);
        card.innerHTML = `
            <div class="hub-icon-box" style="width:54px; height:54px; background:var(--primary-light); color:var(--primary-dark);">
                ${UI_SVGS.bookOpen}
            </div>
            <h3>${escapeHTMLSafe(man.title)}</h3>
            <p>${escapeHTMLSafe(man.desc)}</p>
        `;
        listGrid.appendChild(card);
    });
}

async function openManualDocument(fileName, titleLabel) {
    playSound('click');
    const listGrid = document.getElementById('manuals-list-grid');
    const readerPanel = document.getElementById('manual-reader-panel');
    const titleEl = document.getElementById('manual-reader-title');
    const bodyEl = document.getElementById('manual-reader-body');
    if (!readerPanel || !bodyEl) return;

    if (listGrid) listGrid.style.display = 'none';
    readerPanel.style.display = 'flex';
    isManualReaderOpen = true;
    if (titleEl) titleEl.innerText = titleLabel || 'Manual';
    bodyEl.innerHTML = `<p style="color:var(--text-light); font-weight:700;">Carregando documento...</p>`;

    try {
        const res = await fetch(`./assets/manuais/${fileName}`);
        if (!res.ok) throw new Error('Arquivo não encontrado');
        const mdText = await res.text();
        bodyEl.innerHTML = parseMarkdownToHTML(mdText);
    } catch (e) {
        bodyEl.innerHTML = `<p style="color:var(--danger); font-weight:800;">Não foi possível carregar o arquivo <code>assets/manuais/${escapeHTMLSafe(fileName)}</code>.</p>`;
    }
}

function closeManualReader() {
    playSound('click');
    isManualReaderOpen = false;
    const listGrid = document.getElementById('manuals-list-grid');
    const readerPanel = document.getElementById('manual-reader-panel');
    if (readerPanel) readerPanel.style.display = 'none';
    if (listGrid) listGrid.style.display = 'grid';
}

function printActiveManual() {
    playSound('click');
    document.body.classList.add('printing-manual');
    const cleanup = () => {
        document.body.classList.remove('printing-manual');
        window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.print();
    setTimeout(cleanup, 1500);
}

function renderAnalystArcadeFreeTestGrid() {
    const grid = document.getElementById('analyst-arcade-test-grid');
    if (!grid) return;
    grid.innerHTML = '';
    applyArcadeOverridesToList();

    arcadeCatalogList.forEach(game => {
        const card = document.createElement('div');
        card.className = 'store-item-card';
        card.innerHTML = `
            <div style="text-align:left;">
                <strong style="font-size:1.05rem; color:var(--text); display:block;">${game.title}</strong>
                <span style="font-size:0.78rem; color:var(--text-light); font-weight:600;">${game.desc || ''}</span>
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; background:#F8FAFC; padding:10px; border-radius:12px; border:1px solid var(--border);">
                <div style="text-align:left;">
                    <label style="font-size:0.72rem; font-weight:800; color:var(--text-light); display:block; margin-bottom:4px;">Duração (s):</label>
                    <input type="number" class="compact-input-num" style="width:100%; padding:6px;" min="10" max="600" value="${game.durationSec || 60}" onchange="updateArcadeGameParam('${game.id}', 'durationSec', this.value)">
                </div>
                <div style="text-align:left;">
                    <label style="font-size:0.72rem; font-weight:800; color:var(--text-light); display:block; margin-bottom:4px;">Fichas:</label>
                    <input type="number" class="compact-input-num" style="width:100%; padding:6px;" min="0" max="100" value="${game.cost ?? 3}" onchange="updateArcadeGameParam('${game.id}', 'cost', this.value)">
                </div>
            </div>
            <button type="button" class="btn-action" style="width:100%; padding:10px;" onclick="redeemArcadeGame('${game.id}', true)">
                Testar Jogo
            </button>
        `;
        grid.appendChild(card);
    });
}

function openComplementsMediaBankModal() {
    playSound('click');
    editorSession.modId = null;
    editorSession.hasEditableStimuli = false;
    document.getElementById('stim-editor-title').innerText = 'Galeria de Figuras';
    document.getElementById('tab-btn-stim').style.display = 'none';
    document.getElementById('tab-btn-topo').style.display = 'none';
    document.getElementById('tab-btn-aba').style.display = 'none';
    switchTaskEditorTab('IMG');
    document.getElementById('modal-stimuli-editor').style.display = 'flex';
}

function renderStudioTargetsMediaChips() {
    const bar = document.getElementById('studio-targets-media-bar');
    const inp = document.getElementById('studio-targets-input');
    if (!bar || !inp) return;
    bar.innerHTML = '';

    const items = inp.value.split(',').map(s => s.trim().toUpperCase()).filter(s => s.length > 0);
    if (items.length === 0) {
        bar.innerHTML = `<span style="font-size:0.8rem; color:var(--text-light); font-weight:600;">Nenhum estímulo informado.</span>`;
        return;
    }

    [...new Set(items)].forEach(rawItem => {
        extractExplicitSyllables(rawItem);
        const cleanKey = getNormalizedWordKey(rawItem);
        const hasMedia = hasValidVisualRepresentation(rawItem);
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'studio-stim-chip';
        if (hasMedia) {
            chip.style.borderColor = 'var(--primary)';
        }
        chip.innerHTML = `
            ${UI_SVGS.imageMini}
            <span>${rawItem}</span>
            ${hasMedia ? `<span style="color:var(--success); display:inline-flex;">${UI_SVGS.check}</span>` : ''}
        `;
        chip.onclick = () => {
            playSound('click');
            openStimulusMediaAssignPicker(cleanKey);
        };
        bar.appendChild(chip);
    });
}

function resetStudioForm() {
    const idInp = document.getElementById('studio-edit-id');
    const tInp = document.getElementById('studio-title');
    const dInp = document.getElementById('studio-desc');
    const rInp = document.getElementById('studio-reward-tokens');
    const tgInp = document.getElementById('studio-targets-input');
    if (idInp) idInp.value = '';
    if (tInp) tInp.value = '';
    if (dInp) dInp.value = '';
    if (rInp) rInp.value = '2';
    if (tgInp) tgInp.value = '';

    studioCyclesDraft = [
        {
            mechanic: 'MTS',
            sdMode: 'SIMPLE',
            sdChannel1: 'IMAGE',
            sdChannel2: 'TEXT',
            compChannel: 'TEXT',
            crmtsAutoLetters: true,
            crmtsSplitMode: 'LETTERS',
            commandText: '',
            dmtsDelay: 0,
            timeoutSec: 0,
            errorless: true
        }
    ];
    renderStudioTargetsMediaChips();
    renderStudioCyclesDraftUI();
}

function addStudioCycleRow() {
    playSound('click');
    if (studioCyclesDraft.length >= 5) {
        customAlert("Limite de Ciclos", "Cada tarefa personalizada comporta até 5 ciclos sequenciais.");
        return;
    }
    studioCyclesDraft.push({
        mechanic: 'MTS',
        sdMode: 'SIMPLE',
        sdChannel1: 'AUDIO',
        sdChannel2: 'TEXT',
        compChannel: 'TEXT',
        crmtsAutoLetters: true,
        crmtsSplitMode: 'LETTERS',
        commandText: '',
        dmtsDelay: 0,
        timeoutSec: 0,
        errorless: true
    });
    renderStudioCyclesDraftUI();
}

function removeStudioCycleRow(idx) {
    if (studioCyclesDraft.length <= 1) return;
    playSound('click');
    studioCyclesDraft.splice(idx, 1);
    renderStudioCyclesDraftUI();
}

function renderStudioCyclesDraftUI() {
    const container = document.getElementById('studio-cycles-list');
    if (!container) return;
    container.innerHTML = '';

    studioCyclesDraft.forEach((cyc, idx) => {
        if (typeof cyc.crmtsAutoLetters !== 'boolean') cyc.crmtsAutoLetters = true;
        if (!cyc.crmtsSplitMode) cyc.crmtsSplitMode = 'LETTERS';
        if (typeof cyc.commandText !== 'string') cyc.commandText = '';

        const card = document.createElement('div');
        card.className = 'studio-cycle-card';
        const showChannel2 = (cyc.sdMode === 'COMPOUND');
        const showCompChannel = (cyc.mechanic === 'MTS' || cyc.mechanic === 'MULTIMTS');
        const isCRMTS = (cyc.mechanic === 'CRMTS');
        const isExpressive = (cyc.mechanic === 'EXPRESSIVE');

        card.innerHTML = `
            <div class="studio-cycle-header">
                <strong style="font-size:0.95rem; color:var(--primary-dark);">Ciclo ${idx + 1}</strong>
                ${studioCyclesDraft.length > 1 ? `<button type="button" class="btn-icon-del" style="width:28px; height:28px;" onclick="removeStudioCycleRow(${idx})" title="Remover Ciclo"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>` : ''}
            </div>
            <div class="studio-grid-2col">
                <div class="input-group" style="margin-bottom:0;">
                    <label>Mecânica:</label>
                    <select class="compact-select" style="width:100%;" onchange="studioCyclesDraft[${idx}].mechanic = this.value; renderStudioCyclesDraftUI();">
                        <option value="MTS" ${cyc.mechanic === 'MTS' ? 'selected' : ''}>Pareamento</option>
                        <option value="MULTIMTS" ${cyc.mechanic === 'MULTIMTS' ? 'selected' : ''}>Pareamento em Colunas</option>
                        <option value="CRMTS" ${cyc.mechanic === 'CRMTS' ? 'selected' : ''}>Construção</option>
                        <option value="EXPRESSIVE" ${cyc.mechanic === 'EXPRESSIVE' ? 'selected' : ''}>Expressivo / Comando</option>
                    </select>
                </div>
                <div class="input-group" style="margin-bottom:0;">
                    <label>Apresentação do Modelo:</label>
                    <select class="compact-select" style="width:100%;" onchange="studioCyclesDraft[${idx}].sdMode = this.value; renderStudioCyclesDraftUI();">
                        <option value="SIMPLE" ${cyc.sdMode === 'SIMPLE' ? 'selected' : ''}>Estímulo Simples</option>
                        <option value="COMPOUND" ${cyc.sdMode === 'COMPOUND' ? 'selected' : ''}>Estímulo Duplo</option>
                    </select>
                </div>
            </div>
            <div class="studio-grid-2col">
                <div class="input-group" style="margin-bottom:0;">
                    <label>Canal do Modelo:</label>
                    <select class="compact-select" style="width:100%;" onchange="studioCyclesDraft[${idx}].sdChannel1 = this.value;">
                        <option value="TEXT" ${cyc.sdChannel1 === 'TEXT' ? 'selected' : ''}>Texto Impresso</option>
                        <option value="IMAGE" ${cyc.sdChannel1 === 'IMAGE' ? 'selected' : ''}>Figura</option>
                        <option value="AUDIO" ${cyc.sdChannel1 === 'AUDIO' ? 'selected' : ''}>Áudio</option>
                    </select>
                </div>
                ${showChannel2 ? `
                <div class="input-group" style="margin-bottom:0;">
                    <label>Segundo Canal do Modelo:</label>
                    <select class="compact-select" style="width:100%;" onchange="studioCyclesDraft[${idx}].sdChannel2 = this.value;">
                        <option value="TEXT" ${cyc.sdChannel2 === 'TEXT' ? 'selected' : ''}>Texto Impresso</option>
                        <option value="IMAGE" ${cyc.sdChannel2 === 'IMAGE' ? 'selected' : ''}>Figura</option>
                        <option value="AUDIO" ${cyc.sdChannel2 === 'AUDIO' ? 'selected' : ''}>Áudio</option>
                    </select>
                </div>` : ''}
                ${showCompChannel ? `
                <div class="input-group" style="margin-bottom:0;">
                    <label>Canal das Alternativas:</label>
                    <select class="compact-select" style="width:100%;" onchange="studioCyclesDraft[${idx}].compChannel = this.value;">
                        <option value="TEXT" ${cyc.compChannel === 'TEXT' ? 'selected' : ''}>Texto Impresso</option>
                        <option value="IMAGE" ${cyc.compChannel === 'IMAGE' ? 'selected' : ''}>Figura</option>
                    </select>
                </div>` : ''}
            </div>

            ${isCRMTS ? `
            <div style="background:#FFFFFF; border:1.5px solid var(--border); border-radius:12px; padding:12px 14px;">
                <label style="display:flex; align-items:center; gap:10px; font-weight:800; font-size:0.9rem; cursor:pointer;">
                    <input type="checkbox" ${cyc.crmtsAutoLetters ? 'checked' : ''} style="width:20px; height:20px;" onchange="studioCyclesDraft[${idx}].crmtsAutoLetters = this.checked; studioCyclesDraft[${idx}].crmtsSplitMode = this.checked ? 'LETTERS' : 'CUSTOM'; renderStudioCyclesDraftUI();">
                    <span>Quebrar estímulo em letras automaticamente</span>
                </label>
                ${!cyc.crmtsAutoLetters ? `
                <div style="margin-top:10px;">
                    <label style="font-size:0.82rem; font-weight:800; color:var(--text-light); display:block; margin-bottom:6px;">Fragmentação:</label>
                    <select class="compact-select" style="width:100%;" onchange="studioCyclesDraft[${idx}].crmtsSplitMode = this.value;">
                        <option value="CUSTOM" ${cyc.crmtsSplitMode === 'CUSTOM' ? 'selected' : ''}>Por Hífen ou Dicionário Silábico</option>
                        <option value="WORDS" ${cyc.crmtsSplitMode === 'WORDS' ? 'selected' : ''}>Por Espaços</option>
                    </select>
                </div>` : ''}
            </div>` : ''}

            ${isExpressive ? `
            <div class="input-group" style="margin-bottom:0;">
                <label>Comando para o Aplicador:</label>
                <input type="text" placeholder="Instrução exibida na tela" value="${cyc.commandText || ''}" oninput="studioCyclesDraft[${idx}].commandText = this.value;">
            </div>` : ''}

            <div class="studio-grid-2col" style="padding-top:6px; border-top:1px dashed var(--border);">
                <div class="input-group" style="margin-bottom:0;">
                    <label>Atraso do Modelo (s):</label>
                    <input type="number" class="compact-input-num" style="width:100%;" min="0" max="5" value="${cyc.dmtsDelay || 0}" onchange="studioCyclesDraft[${idx}].dmtsDelay = parseInt(this.value) || 0;">
                </div>
                <div class="input-group" style="margin-bottom:0;">
                    <label>Tempo Limite (s):</label>
                    <input type="number" class="compact-input-num" style="width:100%;" min="0" max="60" value="${cyc.timeoutSec || 0}" onchange="studioCyclesDraft[${idx}].timeoutSec = parseInt(this.value) || 0;">
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function saveStudioCustomModule() {
    const titleVal = (document.getElementById('studio-title').value || '').trim();
    const descVal = (document.getElementById('studio-desc').value || '').trim() || 'Tarefa personalizada.';
    const rewardTok = Math.max(0, parseInt(document.getElementById('studio-reward-tokens').value) || 0);
    const rawTargets = (document.getElementById('studio-targets-input').value || '').split(',').map(s => s.trim().toUpperCase()).filter(s => s.length > 0);
    const editId = document.getElementById('studio-edit-id').value;

    if (!titleVal) {
        customAlert("Título Obrigatório", "Informe um nome para identificar a tarefa.");
        return;
    }
    if (rawTargets.length < 1) {
        customAlert("Estímulos Insuficientes", "Insira pelo menos 1 estímulo alvo.");
        return;
    }

    rawTargets.forEach(rt => extractExplicitSyllables(rt));

    if (!Array.isArray(state.customModules)) state.customModules = [];
    const modId = editId || ('CUST_' + Date.now());
    const moduleObj = {
        id: modId,
        code: 'PERS',
        level: 'PERSONALIZADOS',
        title: titleVal,
        desc: descVal,
        engine: 'CUSTOM_STUDIO',
        subType: 'CUSTOM_STUDIO',
        rewardTokens: rewardTok,
        targets: [...new Set(rawTargets)],
        cyclesConfig: JSON.parse(JSON.stringify(studioCyclesDraft))
    };

    const existingIdx = state.customModules.findIndex(m => m.id === modId);
    if (existingIdx >= 0) {
        state.customModules[existingIdx] = moduleObj;
    } else {
        state.customModules.push(moduleObj);
    }

    if (!state.unlocked.includes(modId)) state.unlocked.push(modId);
    state.customCurriculum[modId] = { 1: [...moduleObj.targets] };
    saveState();
    playSound('win');
    resetStudioForm();
    renderStudioSavedModulesList();
    customAlert("Tarefa Salva!", `A atividade "${titleVal}" já está disponível na aba Personalizados.`);
}

function editStudioCustomModule(modId) {
    const mod = (state.customModules || []).find(m => m.id === modId);
    if (!mod) return;
    playSound('click');
    document.getElementById('studio-edit-id').value = mod.id;
    document.getElementById('studio-title').value = mod.title;
    document.getElementById('studio-desc').value = mod.desc || '';
    document.getElementById('studio-reward-tokens').value = (typeof mod.rewardTokens === 'number') ? mod.rewardTokens : 2;
    document.getElementById('studio-targets-input').value = (mod.targets || []).join(', ');
    studioCyclesDraft = JSON.parse(JSON.stringify(mod.cyclesConfig || []));
    renderStudioTargetsMediaChips();
    renderStudioCyclesDraftUI();
}

function deleteStudioCustomModule(modId) {
    playSound('click');
    state.customModules = (state.customModules || []).filter(m => m.id !== modId);
    delete state.customCurriculum[modId];
    delete state.moduleProgress[modId];
    saveState();
    renderStudioSavedModulesList();
}

function renderStudioSavedModulesList() {
    const box = document.getElementById('studio-saved-modules-list');
    if (!box) return;
    box.innerHTML = '';
    const list = state.customModules || [];
    if (list.length === 0) {
        box.innerHTML = `<p style="color:var(--text-light); font-size:0.88rem; font-weight:700; text-align:center; padding:16px;">Nenhuma tarefa personalizada cadastrada.</p>`;
        return;
    }
    list.forEach(m => {
        const row = document.createElement('div');
        row.className = 'tenant-list-item';
        row.innerHTML = `
            <div style="text-align:left;">
                <strong style="font-size:0.98rem; color:var(--text); display:block;">${m.title}</strong>
                <span style="font-size:0.76rem; color:var(--text-light); font-weight:700;">${(m.cyclesConfig || []).length} Ciclo(s) • Estímulos: ${(m.targets || []).join(', ')} • +${m.rewardTokens} Fichas</span>
            </div>
            <div style="display:flex; gap:8px;">
                <button type="button" class="btn-action" style="padding:7px 12px; font-size:0.8rem;" onclick="startCustomStudioModule('${m.id}')">Testar</button>
                <button type="button" class="btn-action btn-cancel" style="padding:7px 12px; font-size:0.8rem;" onclick="editStudioCustomModule('${m.id}')">Editar</button>
                <button type="button" class="btn-icon-del" onclick="deleteStudioCustomModule('${m.id}')" title="Excluir"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>
            </div>
        `;
        box.appendChild(row);
    });
}

function renderTokensManagementUI() {
    if (!state.tokens) state.tokens = getDefaultTokensClone();
    updateTokenBalanceUI();
    const r = state.tokens.rules;
    const chkEn = document.getElementById('tok-rule-enabled');
    const inpBlk = document.getElementById('tok-rule-per-block');
    const inpBon = document.getElementById('tok-rule-bonus-mastery');
    const chkPin = document.getElementById('tok-rule-pin-rocket');
    const chkImm = document.getElementById('tok-rule-imm-enable');
    const inpImmS = document.getElementById('tok-rule-imm-sec');

    if (chkEn) chkEn.checked = r.enabled !== false;
const selSched = document.getElementById('tok-rule-schedule');
    const inpFr = document.getElementById('tok-rule-fr-ratio');
    if (selSched) selSched.value = r.schedule || 'AUTO';
    if (inpFr) inpFr.value = r.frRatio || 3;
    syncTokenScheduleUI();
    if (inpBlk) inpBlk.value = r.pointsPerMasteryBlock ?? 2;
    if (inpBon) inpBon.value = r.bonusConsecutiveStreak ?? 5;
    if (chkPin) chkPin.checked = r.requirePinOnRocket !== false;
    if (chkImm) chkImm.checked = !!r.enableImmediateMiniReward;
    if (inpImmS) inpImmS.value = r.immediateMiniRewardDurationSec || 20;

    const catGrid = document.getElementById('analyst-catalog-list');
    if (catGrid) {
        catGrid.innerHTML = '';
        (state.tokens.catalog || []).forEach(item => {
            const card = document.createElement('div');
            card.className = 'store-item-card';
            card.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-size:2rem;">${item.mediaVal || '🎁'}</span>
                    <span class="token-balance-pill" style="height:30px; padding:4px 10px; font-size:0.8rem;">${UI_SVGS.coin} ${item.cost}</span>
                </div>
                <div style="text-align:left;">
                    <strong style="font-size:0.95rem; color:var(--text); display:block;">${item.title}</strong>
                    <span style="font-size:0.75rem; color:var(--text-light); font-weight:600;">${item.desc || ''}</span>
                </div>
                <button type="button" class="btn-action btn-cancel" style="width:100%; padding:7px; font-size:0.78rem; color:var(--danger);" onclick="deleteCatalogStoreItem('${item.id}')">Remover Item</button>
            `;
            catGrid.appendChild(card);
        });
    }
}

function syncTokenScheduleUI() {
    const sel = document.getElementById('tok-rule-schedule');
    const frRow = document.getElementById('tok-rule-fr-row');
    if (!sel || !frRow) return;
    frRow.style.display = (sel.value === 'AUTO' || sel.value === 'FR') ? 'flex' : 'none';
}

function saveTokenRulesFromUI() {
    if (!state.tokens) state.tokens = getDefaultTokensClone();
    const selSched = document.getElementById('tok-rule-schedule');
    const inpFr = document.getElementById('tok-rule-fr-ratio');
    state.tokens.rules = {
        enabled: document.getElementById('tok-rule-enabled').checked,
        schedule: selSched ? selSched.value : 'AUTO',
        frRatio: Math.max(2, Math.min(10, parseInt(inpFr ? inpFr.value : 3, 10) || 3)),
        vrRange: [2, 4],
        pointsPerMasteryBlock: Math.max(0, parseInt(document.getElementById('tok-rule-per-block').value) || 0),
        bonusConsecutiveStreak: Math.max(0, parseInt(document.getElementById('tok-rule-bonus-mastery').value) || 0),
        requirePinOnRocket: document.getElementById('tok-rule-pin-rocket').checked,
        enableImmediateMiniReward: document.getElementById('tok-rule-imm-enable').checked,
        immediateMiniRewardDurationSec: Math.max(5, parseInt(document.getElementById('tok-rule-imm-sec').value) || 20)
    };
    saveState();
}

function injectManualTokens() {
    const amtInp = document.getElementById('token-grant-amount');
    const rsnInp = document.getElementById('token-grant-reason');
    const val = parseInt(amtInp ? amtInp.value : 0) || 0;
    if (val === 0) return;
    const reason = (rsnInp && rsnInp.value.trim()) ? rsnInp.value.trim() : 'Concessão manual';
    awardTokensToActiveStudent(val, reason);
    playSound('win');
    if (rsnInp) rsnInp.value = '';
    customAlert("Saldo Atualizado", `Foram ${val > 0 ? 'adicionadas' : 'debitadas'} ${Math.abs(val)} ficha(s). Saldo atual: ${state.tokens.balance}.`);
}

function addCatalogStoreItem() {
    const title = (document.getElementById('store-new-title').value || '').trim();
    const cost = Math.max(1, parseInt(document.getElementById('store-new-cost').value) || 3);
    const icon = (document.getElementById('store-new-icon').value || '').trim() || '🎁';
    const desc = (document.getElementById('store-new-desc').value || '').trim();
    if (!title) {
        customAlert("Nome Obrigatório", "Informe o nome do prêmio.");
        return;
    }
    state.tokens.catalog.push({
        id: 'vouch_' + Date.now(),
        title,
        cost,
        mediaType: 'EMOJI',
        mediaVal: icon,
        desc
    });
    saveState();
    playSound('win');
    document.getElementById('store-new-title').value = '';
    document.getElementById('store-new-desc').value = '';
    renderTokensManagementUI();
}

function deleteCatalogStoreItem(itemId) {
    playSound('click');
    state.tokens.catalog = (state.tokens.catalog || []).filter(i => i.id !== itemId);
    saveState();
    renderTokensManagementUI();
}

function handleRocketRewardClick() {
    playSound('click');
    const needPin = state.tokens && state.tokens.rules && state.tokens.rules.requirePinOnRocket && getEffectiveMasterPin().length > 0 && activeRole === 'APPLICATOR';
    if (needPin) {
        requireAuth(openRewardStoreCheckoutModal);
    } else {
        openRewardStoreCheckoutModal();
    }
}

function openRewardStoreCheckoutModal() {
    updateTokenBalanceUI();
    applyArcadeOverridesToList();
    const arcGrid = document.getElementById('checkout-arcade-grid');
    const vchGrid = document.getElementById('checkout-vouchers-grid');
    const bal = (state.tokens && typeof state.tokens.balance === 'number') ? state.tokens.balance : 0;

    if (arcGrid) {
        arcGrid.innerHTML = '';
        arcadeCatalogList.forEach(game => {
            const canAfford = bal >= game.cost;
            const card = document.createElement('div');
            card.className = 'store-item-card';
            card.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span class="meta-chip" style="background:var(--primary-light); color:var(--primary-dark);">${game.durationSec}s</span>
                    <span class="token-balance-pill" style="height:30px; padding:4px 10px; font-size:0.8rem;">${UI_SVGS.coin} ${game.cost}</span>
                </div>
                <div style="text-align:left;">
                    <strong style="font-size:1rem; color:var(--text); display:block;">${game.title}</strong>
                    <span style="font-size:0.76rem; color:var(--text-light); font-weight:600;">${game.desc || ''}</span>
                </div>
                <button type="button" class="btn-action" style="width:100%; padding:9px;" ${canAfford ? '' : 'disabled'} onclick="redeemArcadeGame('${game.id}', false)">
                    ${canAfford ? 'Jogar Agora' : 'Fichas Insuficientes'}
                </button>
            `;
            arcGrid.appendChild(card);
        });
    }

    if (vchGrid) {
        vchGrid.innerHTML = '';
        (state.tokens.catalog || []).forEach(v => {
            const canAfford = bal >= v.cost;
            const card = document.createElement('div');
            card.className = 'store-item-card';
            card.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-size:2rem;">${v.mediaVal || '🎁'}</span>
                    <span class="token-balance-pill" style="height:30px; padding:4px 10px; font-size:0.8rem;">${UI_SVGS.coin} ${v.cost}</span>
                </div>
                <div style="text-align:left;">
                    <strong style="font-size:0.95rem; color:var(--text); display:block;">${v.title}</strong>
                    <span style="font-size:0.75rem; color:var(--text-light); font-weight:600;">${v.desc || ''}</span>
                </div>
                <button type="button" class="btn-action" style="width:100%; padding:9px; background:var(--success); border-bottom-color:var(--success-dark);" ${canAfford ? '' : 'disabled'} onclick="redeemPhysicalVoucher('${v.id}')">
                    ${canAfford ? 'Resgatar Prêmio' : 'Fichas Insuficientes'}
                </button>
            `;
            vchGrid.appendChild(card);
        });
    }

    document.getElementById('modal-store-checkout').style.display = 'flex';
}

function redeemPhysicalVoucher(vouchId) {
    const item = (state.tokens.catalog || []).find(i => i.id === vouchId);
    if (!item) return;
    if ((state.tokens.balance || 0) < item.cost) return;

    closeModals();
    customAlert(
        "Confirmar Resgate",
        `Deseja descontar ${item.cost} ficha(s) para liberar "${item.title}" ao aluno?`,
        () => {
            awardTokensToActiveStudent(-item.cost, `Resgate: ${item.title}`);
            playSound('win');
            customAlert("Prêmio Liberado!", `O prêmio "${item.title}" foi resgatado com sucesso.`);
        },
        true
    );
}

function redeemArcadeGame(gameId, isFreeTestOrImmediate = false, customDurationSec = null) {
    applyArcadeOverridesToList();
    const game = arcadeCatalogList.find(g => g.id === gameId) || arcadeCatalogList[0];
    if (!game) return;

    if (!isFreeTestOrImmediate) {
        if ((state.tokens.balance || 0) < game.cost) return;
        awardTokensToActiveStudent(-game.cost, `Jogo Arcade: ${game.title}`);
    }

    closeModals();
    const duration = customDurationSec || game.durationSec || 45;
    launchArcadeSandboxIframe(game.title, game.entry, duration);
}

function launchArcadeSandboxIframe(title, entryUrl, durationSec) {
    const modal = document.getElementById('modal-reward-arcade');
    const frame = document.getElementById('arcade-game-frame');
    const titleEl = document.getElementById('arcade-active-title');
    const countEl = document.getElementById('arcade-countdown-text');
    if (!modal || !frame) return;

    if (arcadeCountdownInterval) { clearInterval(arcadeCountdownInterval); arcadeCountdownInterval = null; }
    let remaining = parseInt(durationSec) || 45;
    if (titleEl) titleEl.innerText = title || 'Reforço Ativo';
    if (countEl) countEl.innerText = `${remaining}s`;

const sep = entryUrl.includes('?') ? '&' : '?';
    const stuParam = encodeURIComponent((tenantsIndex && tenantsIndex.activeStudentId) || 'default');
    frame.src = `${entryUrl}${sep}time=${remaining}&student=${stuParam}`;
    modal.style.display = 'flex';

    arcadeCountdownInterval = setInterval(() => {
        remaining--;
        if (countEl) countEl.innerText = `${Math.max(0, remaining)}s`;
        if (remaining <= 0) {
            clearInterval(arcadeCountdownInterval);
            arcadeCountdownInterval = null;
            try {
                if (frame.contentWindow) {
                    frame.contentWindow.postMessage({ type: 'ARCADE_TIME_UP' }, '*');
                }
            } catch (e) {}
            setTimeout(() => closeArcadeSandbox(), 1500);
        }
    }, 1000);
}

function closeArcadeSandbox() {
    if (arcadeCountdownInterval) { clearInterval(arcadeCountdownInterval); arcadeCountdownInterval = null; }
    const modal = document.getElementById('modal-reward-arcade');
    const frame = document.getElementById('arcade-game-frame');
    if (frame) frame.src = 'about:blank';
    if (modal) modal.style.display = 'none';
}

function getEffectiveMasterPin() {
    if (tenantsIndex && tenantsIndex.analystPin && String(tenantsIndex.analystPin).trim().length > 0) {
        return String(tenantsIndex.analystPin).trim();
    }
    if (state.settings.security && state.settings.security.pin && String(state.settings.security.pin).trim().length > 0) {
        return String(state.settings.security.pin).trim();
    }
    return '';
}

function promptPinWithExpected(pinStr, callback) {
    expectedAuthPin = pinStr;
    authCallback = callback;
    const input = document.getElementById('auth-pin-input');
    input.value = '';
    document.getElementById('auth-error').innerText = '';
    document.getElementById('modal-auth').style.display = 'flex';
    setTimeout(() => input.focus(), 100);
}

function requireAuth(callback) {
    const analystPin = getEffectiveMasterPin();
    if (!analystPin) {
        callback();
    } else {
        promptPinWithExpected(analystPin, callback);
    }
}

function closeAuth() {
    document.getElementById('modal-auth').style.display = 'none';
    authCallback = null;
    expectedAuthPin = '';
}

function confirmAuth() {
    const input = document.getElementById('auth-pin-input');
    const pinToMatch = expectedAuthPin || getEffectiveMasterPin();
    if (input.value === pinToMatch) {
        playSound('win');
        const fn = authCallback;
        closeAuth();
        if (typeof fn === 'function') fn();
    } else {
        document.getElementById('auth-error').innerText = 'PIN Incorreto.';
        input.value = '';
        playSound('click');
        const box = document.getElementById('auth-content');
        box.classList.add('shake');
        setTimeout(() => box.classList.remove('shake'), 400);
    }
}

function requestAbortGame() {
    const lockExit = (tenantsIndex && tenantsIndex.lockExit) || (state.settings.security.enabled && state.settings.security.lockExit);
    const activePin = getEffectiveMasterPin() || (tenantsIndex && tenantsIndex.applicatorPin);
    if (lockExit && activePin) {
        promptPinWithExpected(activePin, abortGame);
    } else {
        abortGame();
    }
}

function abortGame() {
    if (isListening) stopMicrophone();
    clearAllTrialTimers();
    openGrid();
}

function checkTimer() {
    const clock = document.getElementById('header-timer-icon');
    if (!state.settings.timer.enabled) {
        if (clock) clock.style.display = 'none';
        return;
    }
    if (state.session.expired) {
        if (clock) clock.style.display = 'none';
        return;
    }
    if (state.session.endTime) {
        const remaining = state.session.endTime - Date.now();
        if (remaining <= 0) {
            state.session.expired = true;
            state.session.endTime = null;
            saveState();
            if (clock) clock.style.display = 'none';
            triggerTimeUp();
        } else {
            if (clock) clock.style.display = 'flex';
            const mins = Math.floor(remaining / 60000);
            const secs = Math.floor((remaining % 60000) / 1000);
            const txt = document.getElementById('header-timer-text');
            if (txt) txt.innerText = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
        }
    }
}

function triggerTimeUp() {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
    clearAllTrialTimers();
    updateLobbyButton();
    document.getElementById('modal-timesup').style.display = 'flex';
}

function updateLobbyButton() {
    const btn = document.getElementById('btn-start-game');
    const clock = document.getElementById('header-timer-icon');
    if (!btn) return;
    if (state.settings.timer.enabled && state.session.expired) {
        btn.innerHTML = `<span class="splash-btn-label">Sessão Finalizada</span><div class="icon-wrapper"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></div>`;
        btn.onclick = () => {
            requireAuth(() => {
                state.session.expired = false;
                state.session.endTime = Date.now() + ((state.settings.timer.min || 30) * 60000);
                state.session.configuredMin = state.settings.timer.min || 30;
                saveState();
                if (!timerInterval) timerInterval = setInterval(checkTimer, 1000);
                checkTimer();
                updateLobbyButton();
                customAlert("Sessão Liberada", `O cronômetro de ${state.settings.timer.min} minutos foi reiniciado.`);
            });
        };
        if (clock) clock.style.display = 'none';
    } else {
        btn.innerHTML = `<span class="splash-btn-label">Iniciar Sessão</span><div class="icon-wrapper"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg></div>`;
        btn.onclick = openGrid;
        if (clock) {
            clock.style.display = (state.settings.timer.enabled && state.session.endTime && !state.session.expired) ? 'flex' : 'none';
        }
    }
}

function openStudentSwitcherModal() {
    playSound('click');
    renderStudentSwitcherModalList();
    const inp = document.getElementById('new-tenant-name-input');
    if (inp) inp.value = '';
    const rInp = document.getElementById('new-tenant-route-input');
    if (rInp) rInp.value = '';
    const bEq = document.getElementById('new-stu-route-equiv');
    const bFn = document.getElementById('new-stu-route-fonica');
    if (bEq) bEq.classList.remove('active');
    if (bFn) bFn.classList.remove('active');
    const modal = document.getElementById('modal-student-switcher');
    if (modal) modal.style.display = 'flex';
}

function renderStudentSwitcherModalList() {
    const listEl = document.getElementById('tenant-students-list');
    if (!listEl || !tenantsIndex) return;
    listEl.innerHTML = '';

    tenantsIndex.students.forEach(stu => {
        const isCurrent = (stu.id === tenantsIndex.activeStudentId);
        let stuAvatar = null;
        if (isCurrent) {
            stuAvatar = state.avatar;
        } else {
            try {
                const raw = localStorage.getItem('alfamts_student_' + stu.id);
                if (raw) {
                    const parsed = JSON.parse(raw);
                    stuAvatar = parsed && parsed.avatar ? parsed.avatar : null;
                }
            } catch (e) {}
        }

        const row = document.createElement('div');
        row.className = `tenant-list-item ${isCurrent ? 'active' : ''}`;
        row.onclick = () => {
            playSound('click');
            switchActiveStudent(stu.id);
            closeModals();
        };

        const left = document.createElement('div');
        left.style.display = 'flex';
        left.style.alignItems = 'center';
        left.style.gap = '10px';

        const avBox = document.createElement('div');
        avBox.className = 'tenant-avatar-mini';
        if (window.AlfaAvatar && typeof window.AlfaAvatar.renderBadge === 'function') {
            window.AlfaAvatar.renderBadge(avBox, stuAvatar || getDefaultAvatarClone(), 'badge');
        } else {
            avBox.style.cssText = 'width:34px; height:34px; border-radius:50%; background:#FFFFFF; border:1.5px solid var(--border); display:flex; align-items:center; justify-content:center; font-weight:900; font-size:0.85rem; color:var(--text);';
            avBox.innerText = stu.firstName.charAt(0);
        }

        const labelWrap = document.createElement('div');
        labelWrap.style.textAlign = 'left';
        labelWrap.innerHTML = `
            <strong style="display:block; font-size:0.98rem; color:var(--text);">${stu.firstName}</strong>
            <span style="font-size:0.74rem; color:var(--text-light); font-weight:600;">Perfil do Aluno</span>
        `;

        left.appendChild(avBox);
        left.appendChild(labelWrap);

        const right = document.createElement('div');
        right.style.display = 'flex';
        right.style.alignItems = 'center';
        right.style.gap = '8px';

        if (isCurrent) {
            right.innerHTML += `<span class="meta-chip" style="background:var(--primary); color:#fff;">Ativo</span>`;
        }
        if (activeRole === 'ANALYST' && tenantsIndex.students.length > 1) {
            const delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.className = 'btn-icon-del';
            delBtn.title = 'Remover Aluno';
            delBtn.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`;
            delBtn.onclick = (e) => {
                e.stopPropagation();
                playSound('click');
                deleteStudentTenant(stu.id);
            };
            right.appendChild(delBtn);
        }

        row.appendChild(left);
        row.appendChild(right);
        listEl.appendChild(row);
    });
}

function handleAddStudentFromModal() {
    const inp = document.getElementById('new-tenant-name-input');
    const routeInp = document.getElementById('new-tenant-route-input');
    if (!inp || !inp.value.trim()) return;
    const chosenRoute = routeInp ? routeInp.value : '';
    if (chosenRoute !== 'EQUIVALENCIA' && chosenRoute !== 'FONICA') {
        customAlert("Rota Obrigatória", "Selecione a Rota de Entrada (Equivalência ou Fônica Sistemática) antes de criar o perfil.");
        return;
    }
    if (createNewStudentTenant(inp.value.trim(), chosenRoute)) {
        playSound('win');
        inp.value = '';
        closeModals();
    }
}

function openTelemetryOptionsModal() {
    playSound('click');
    const modal = document.getElementById('modal-telemetry-options');
    if (modal) modal.style.display = 'flex';
}

function exportStudentProfileJSON() {
    closeModals();
    saveState();
    const payload = {
        alfamtsBackupVersion: 3,
        exportedAt: new Date().toISOString(),
        studentProfile: state
    };
    const jsonStr = JSON.stringify(payload, null, 2);
    const fileName = `Backup_${getActiveFirstName()}_AlfaMTS.json`;

    try {
        const blob = new Blob([jsonStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        setTimeout(() => {
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }, 250);
        playSound('win');
    } catch (e) {
        document.getElementById('report-modal-title').innerText = "Backup Completo (JSON)";
        document.getElementById('report-modal-desc').innerText = "Copie o código abaixo para salvar seu backup:";
        document.getElementById('json-output').value = jsonStr;
        document.getElementById('modal-report').style.display = 'flex';
    }
}

function triggerImportStudentProfileJSON() {
    closeModals();
    const fileInp = document.getElementById('backup-json-file-input');
    if (fileInp) {
        fileInp.value = '';
        fileInp.click();
    }
}

function handleImportStudentProfileFile(fileList) {
    if (!fileList || fileList.length === 0) return;
    const file = fileList[0];
    const reader = new FileReader();
    reader.onload = (ev) => {
        try {
            const parsed = JSON.parse(ev.target.result);
            const importedState = (parsed && parsed.studentProfile) ? parsed.studentProfile : parsed;
            if (!importedState || typeof importedState !== 'object' || !importedState.settings) {
                customAlert("Arquivo Inválido", "O arquivo selecionado não contém um perfil válido do AlfaMTS.");
                return;
            }
            normalizeStudentState(importedState);
            const firstName = importedState.student || 'ALUNO';
            const existing = tenantsIndex.students.find(s => s.firstName === firstName);
            let targetId = existing ? existing.id : ('stu_' + Date.now());
            if (!existing) {
                tenantsIndex.students.push({
                    id: targetId,
                    firstName,
                    createdAt: new Date().toLocaleDateString('pt-BR')
                });
            }
            localStorage.setItem('alfamts_student_' + targetId, JSON.stringify(importedState));
            switchActiveStudent(targetId);
            playSound('win');
            renderDashboard();
            customAlert("Backup Restaurado!", `O perfil e o histórico de "${firstName}" foram carregados com sucesso.`);
        } catch (err) {
            customAlert("Erro na Importação", "Não foi possível ler o arquivo JSON.");
        }
    };
    reader.readAsText(file);
}

/* ============================================================================
   8. CARROSSEL (FILA PEI + 6 EIXOS FUNCIONAIS), GERENCIADOR PEI E CARDS (v4.3.0)
   ============================================================================ */
const CAROUSEL_LEVELS = [
    { key: 'DAILY_QUEUE',   title: 'Fila do Dia (PEI)' },
    { key: 'EIXO_BASE',     title: 'Base & Requisitos' },
    { key: 'EIXO_FONEMAS',  title: 'Sons & Fonemas' },
    { key: 'EIXO_SILABAS',  title: 'Sílabas (4 Gears)' },
    { key: 'EIXO_PALAVRAS', title: 'Palavras & Equivalência' },
    { key: 'EIXO_FRASES',   title: 'Frases, Fluência & Sentido' },
    { key: 'EIXO_OFICINA',  title: 'Oficina & Livres' }
];

let lastCarouselPageIdx = -1;
let pushHoldTimer = null;
let pointerDownCoords = { x: 0, y: 0 };
let dailyQueueDraft = [];

function selectLevelTab(lvl) {
    playSound('click');
    currentLevelTab = lvl;
    const idx = CAROUSEL_LEVELS.findIndex(l => l.key === lvl);
    if (idx >= 0) scrollToLevelIndex(idx);
}

function stepCarouselLevel(delta) {
    playSound('click');
    const curIdx = Math.max(0, CAROUSEL_LEVELS.findIndex(l => l.key === currentLevelTab));
    const nextIdx = Math.min(CAROUSEL_LEVELS.length - 1, Math.max(0, curIdx + delta));
    scrollToLevelIndex(nextIdx);
}

function toggleReviewMode() { isReviewMode = false; }
function toggleConfigMode() { isConfigMode = false; }
function ensureHeaderConfigModeBtn() {}

function syncBottomNavActiveState(lvlKey) {
    const mapId = {
        'DAILY_QUEUE':   'nav-btn-pei',
        'EIXO_BASE':     'nav-btn-base',
        'EIXO_FONEMAS':  'nav-btn-fonemas',
        'EIXO_SILABAS':  'nav-btn-silabas',
        'EIXO_PALAVRAS': 'nav-btn-palavras',
        'EIXO_FRASES':   'nav-btn-frases',
        'EIXO_OFICINA':  'nav-btn-oficina'
    };
    const activeBtnId = mapId[lvlKey] || 'nav-btn-pei';
    document.querySelectorAll('.home-bottom-nav .bottom-nav-btn[data-nav-tab]').forEach(btn => {
        btn.classList.toggle('active', btn.id === activeBtnId);
    });
}

function formatPhonologicalCardTitle(pm) {
    if (!pm) return '';
    if (pm.isCheckpoint) {
        const num = pm.setNum || String(pm.id || '').replace(/\D+/g, '') || '1';
        return `Conjunto ${num}`;
    }
    if (String(pm.varIdx) === '2') {
        const contrastLabels = {
            'FA_A_2': 'A • Nasal',
            'FA_E_2': 'E • Fechado',
            'FA_O_2': 'O • Fechado',
            'FA_L_2': 'L • Final',
            'FA_C_2': 'C • Brando',
            'FA_G_2': 'G • Brando',
            'FA_R_2': 'R • Brando',
            'FA_S_2': 'S • Som Z'
        };
        if (contrastLabels[pm.id]) return contrastLabels[pm.id];
        const m = String(pm.title || '').match(/\(([^/\)]+)/);
        const shortTag = m ? m[1].trim().split(/\s+/)[0] : '';
        return shortTag ? `${pm.letter} • ${shortTag}` : (pm.letter || pm.title);
    }
    return pm.letter || String(pm.title || '').replace(/\s*\([^)]*\)/g, '').trim();
}

function getSpecialCardArtHTML(modId, fallbackSvg = UI_SVGS.starCard, isPivot = false) {
    const slug = toCleanSlug(modId);
    if (isPivot) {
        const primarySrc = `assets/img/cards/pivo-${slug}.webp`;
        const fallbackPivotSrc = `assets/img/cards/pivo-revisao.webp`;
        return `
            <div class="card-special-art">
                <img src="${primarySrc}" alt="" draggable="false" onerror="if(!this.dataset.triedFallback){this.dataset.triedFallback='1'; this.src='${fallbackPivotSrc}';}else{this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';}">
                <span style="display:none; align-items:center; justify-content:center;">${fallbackSvg}</span>
            </div>
        `;
    }
    const src = `assets/img/cards/${slug}.webp`;
    return `
        <div class="card-special-art">
            <img src="${src}" alt="" draggable="false" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
            <span style="display:none; align-items:center; justify-content:center;">${fallbackSvg}</span>
        </div>
    `;
}

function renderDotsHTML(modId, hasVariations = false, overrideStreak = null, overrideMastered = null) {
    const prog = getModuleProgress(modId);
    const target = state.settings.consecDays || 2;
    const activeV = getActiveVariationForModule(modId);
    const tCfg = getTaskConfig(modId);
    const inProbe = isModuleInProbeMode(modId);

    const isPretest = (prog.status === 'mastered_pretest' || (prog.status === 'maintenance_due' && prog.masteryOrigin === 'mastered_pretest'));
    const isTrained = (prog.status === 'mastered_trained' || (prog.status === 'maintenance_due' && prog.masteryOrigin === 'mastered_trained'));
    const isMaintDue = (prog.status === 'maintenance_due' || !!prog.maintenanceDue);

    const effTrained = (overrideMastered !== null && !isPretest) ? overrideMastered : isTrained;
    const effStreak = (overrideStreak !== null) ? overrideStreak : (prog.streak || 0);

    let leftIndicator = '';
    if (isPretest) {
        leftIndicator = `<span class="status-badge-pretest">Domínio Prévio</span>`;
    } else {
        let dots = '';
        for (let i = 0; i < target; i++) {
            const filled = (effTrained || i < effStreak) ? 'filled' : '';
            dots += `<span class="day-dot ${filled}"></span>`;
        }
        leftIndicator = `<div class="days-dots">${dots}</div>`;
    }

    const maintBadge = isMaintDue ? `<span class="status-badge-maintenance" title="Sonda de retenção recomendada">Revisão</span>` : '';
    const probeBadge = inProbe ? `<span class="var-pill-tag" style="background:#EDE9FE; color:#6D28D9;">SONDA</span>` : '';
    const dmtsBadge = (tCfg.dmtsDelay > 0 && getTaskCapabilities(modId).canUseDMTS) ? `<span class="var-pill-tag" style="background:#FEF3C7; color:#92400E;">${tCfg.dmtsDelay}s</span>` : '';
    const varBadge = hasVariations ? `<span class="var-pill-tag">Var ${activeV}</span>` : '';
    const statusText = effTrained
        ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`
        : (isPretest ? '' : `<span class="day-label-count">${Math.min(effStreak, target)}/${target}</span>`);

    return `<div class="card-footer-mastery">${leftIndicator}<span class="day-label">${maintBadge}${probeBadge}${dmtsBadge}${varBadge} ${statusText}</span></div>`;
}

function scrollToLevelIndex(idx) {
    const viewport = document.getElementById('levels-carousel');
    if (!viewport) return;
    viewport.scrollTo({ left: idx * viewport.clientWidth, behavior: 'smooth' });
}

function onCarouselScroll() {
    const viewport = document.getElementById('levels-carousel');
    if (!viewport || viewport.clientWidth === 0) return;
    if (pushHoldTimer) { clearTimeout(pushHoldTimer); pushHoldTimer = null; }

    const pageIdx = Math.round(viewport.scrollLeft / viewport.clientWidth);
    const pageChanged = (pageIdx !== lastCarouselPageIdx);
    lastCarouselPageIdx = pageIdx;

    const lvlObj = CAROUSEL_LEVELS[pageIdx] || CAROUSEL_LEVELS[0];
    currentLevelTab = lvlObj.key;
    syncBottomNavActiveState(lvlObj.key);

    const titleEl = document.getElementById('carousel-level-title');
    if (titleEl) {
        const pageNumChip = `<span class="level-page-indicator">${pageIdx + 1}/${CAROUSEL_LEVELS.length}</span>`;
        if (lvlObj.key === 'EIXO_SILABAS') {
            const gear = getActiveSyllabaryGearObj();
            const isAnalyst = (activeRole === 'ANALYST');
            if (isAnalyst) {
                titleEl.classList.add('gear-trigger-title');
                titleEl.style.pointerEvents = 'auto';
                titleEl.style.cursor = 'pointer';
                titleEl.title = 'Toque para trocar a Gear do Silabário';
                titleEl.innerHTML = `<span>Sílabas</span> <span class="gear-header-chip">${gear.shortLabel} ${UI_SVGS.chevronDown}</span>`;
                titleEl.onclick = () => openSyllabaryGearSheet();
            } else {
                titleEl.classList.remove('gear-trigger-title');
                titleEl.style.pointerEvents = 'none';
                titleEl.style.cursor = 'default';
                titleEl.title = '';
                titleEl.innerHTML = `<span>Sílabas • ${gear.shortLabel}</span>`;
                titleEl.onclick = null;
            }
        } else {
            titleEl.classList.remove('gear-trigger-title');
            titleEl.style.pointerEvents = 'none';
            titleEl.style.cursor = 'default';
            titleEl.title = '';
            titleEl.innerHTML = `<span>${lvlObj.title}</span> ${pageNumChip}`;
            titleEl.onclick = null;
        }
        if (pageChanged && window.AlfaAnimations && typeof window.AlfaAnimations.animateTitleSwap === 'function') {
            window.AlfaAnimations.animateTitleSwap(titleEl);
        }
    }

    const leftArrow = document.getElementById('carousel-arrow-left');
    const rightArrow = document.getElementById('carousel-arrow-right');
    if (leftArrow) leftArrow.style.opacity = pageIdx <= 0 ? '0.25' : '1';
    if (rightArrow) rightArrow.style.opacity = pageIdx >= CAROUSEL_LEVELS.length - 1 ? '0.25' : '1';
}

/* ============================================================================
   GERENCIADOR DA FILA DO DIA (PEI ATIVO • 3 A 5 MÓDULOS DE QUAISQUER EIXOS)
   ============================================================================ */
function toggleModuleInDailyQueue(modId) {
    if (!Array.isArray(state.dailyQueue)) state.dailyQueue = [];
    const idx = state.dailyQueue.indexOf(modId);
    if (idx >= 0) {
        state.dailyQueue.splice(idx, 1);
        saveState();
        playSound('click');
        renderGrid();
        return false;
    }
    if (state.dailyQueue.length >= 5) {
        customAlert("Fila Cheia", "A Fila do Dia (PEI) comporta até 5 alvos. Remova um item antes de adicionar outro.");
        return false;
    }
    state.dailyQueue.push(modId);
    saveState();
    playSound('win');
    renderGrid();
    return true;
}

function openDailyQueueModal() {
    playSound('click');
    dailyQueueDraft = Array.isArray(state.dailyQueue) ? [...state.dailyQueue] : [];
    const axisSel = document.getElementById('dq-axis-select');
    if (axisSel && !axisSel.value) axisSel.value = 'EIXO_BASE';
    onDailyQueueAxisChange();
    renderDailyQueueDraftList();
    const modal = document.getElementById('modal-daily-queue');
    if (modal) modal.style.display = 'flex';
}

function closeDailyQueueModal() {
    const modal = document.getElementById('modal-daily-queue');
    if (modal) modal.style.display = 'none';
}

function getModulesListForAxis(axisId, excludeDigitalOnly = false) {
    const list = [];
    const allowMod = (m) => !excludeDigitalOnly || m.isDigitalOnly !== true;

    if (axisId === 'EIXO_BASE' || axisId === 'EIXO_FRASES') {
        getEffectiveEidosModules().filter(m => m.axis === axisId && allowMod(m)).forEach(m => list.push({ id: m.id, label: `${m.code} — ${m.title}` }));
    } else if (axisId === 'EIXO_FONEMAS') {
        getEffectiveEidosModules().filter(m => m.axis === 'EIXO_FONEMAS' && allowMod(m)).forEach(m => list.push({ id: m.id, label: `${m.code} — ${m.title}` }));
        getEffectivePhonologicalModules().forEach(pm => list.push({ id: pm.id, label: `Fonológico: ${pm.title}` }));
    } else if (axisId === 'EIXO_SILABAS') {
        const activeGear = getActiveSyllabaryGearObj();
        const gShort = activeGear.shortLabel;
        getEffectiveSyllabaryOrder().forEach(k => {
            const p = getEffectiveSyllabaryPivots()[k];
            list.push({ id: k, label: p ? `Silabário (${gShort}): ${p.title}` : `Silabário (${gShort}): ${k}` });
        });
        getEffectiveEidosModules()
            .filter(m => m.axis === 'EIXO_SILABAS' && allowMod(m) && (!m.gear || m.gear === activeGear.id))
            .forEach(m => list.push({ id: m.id, label: `${m.code} — ${m.title}` }));
        list.push({ id: 'PSEUDOPALAVRAS', label: 'Pseudopalavras (por Gear)' });
    } else if (axisId === 'EIXO_PALAVRAS') {
        getEffectiveEidosModules().filter(m => m.axis === 'EIXO_PALAVRAS' && allowMod(m)).forEach(m => list.push({ id: m.id, label: `${m.code} — ${m.title}` }));
    } else if (axisId === 'EIXO_OFICINA') {
        (state.customModules || []).forEach(cm => list.push({ id: cm.id, label: `Oficina: ${cm.title}` }));
        list.push({ id: 'PALAVRAS', label: 'Palavras Livres' });
        getEffectiveThematicUnits().forEach(tu => list.push({ id: tu.id, label: `Tema: ${tu.title}` }));
    }
    return list;
}

function onDailyQueueAxisChange() {
    const axisSel = document.getElementById('dq-axis-select');
    const modSel = document.getElementById('dq-module-select');
    if (!axisSel || !modSel) return;
    const items = getModulesListForAxis(axisSel.value);
    modSel.innerHTML = items.map(it => `<option value="${it.id}">${it.label}</option>`).join('');
}

function renderDailyQueueDraftList() {
    const listEl = document.getElementById('dq-current-list');
    const badgeEl = document.getElementById('dq-count-badge');
    const addBtn = document.getElementById('btn-dq-add');
    if (badgeEl) badgeEl.innerText = `${dailyQueueDraft.length} / 5`;
    if (addBtn) addBtn.disabled = dailyQueueDraft.length >= 5;
    if (!listEl) return;

    listEl.innerHTML = '';
    if (dailyQueueDraft.length === 0) {
        listEl.innerHTML = `<div style="text-align:center; padding:18px; color:var(--text-light); font-size:0.86rem; font-weight:700;">Nenhum alvo na Fila do Dia. Selecione de 3 a 5 módulos abaixo.</div>`;
        return;
    }

    const axes = getEffectiveFunctionalAxes();
    dailyQueueDraft.forEach((modId, idx) => {
        const desc = getModuleDescriptorById(modId) || { title: modId, axis: 'EIXO_BASE' };
        const ax = axes.find(a => a.id === desc.axis);
        const axLabel = ax ? `Eixo ${ax.num} • ${ax.shortTitle}` : 'Módulo';

        const row = document.createElement('div');
        row.className = 'dq-item-row';
        row.innerHTML = `
            <div style="display:flex; align-items:center; gap:10px; min-width:0;">
                <span class="dq-item-order">${idx + 1}</span>
                <div style="min-width:0;">
                    <strong style="display:block; font-size:0.9rem; color:var(--text); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${desc.title}</strong>
                    <span style="font-size:0.72rem; font-weight:800; color:var(--text-light);">${axLabel}</span>
                </div>
            </div>
            <div class="dq-row-actions">
                <button type="button" class="dq-mini-btn" ${idx === 0 ? 'disabled' : ''} onclick="moveDailyQueueDraft(${idx}, -1)" title="Subir">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><polyline points="18 15 12 9 6 15"/></svg>
                </button>
                <button type="button" class="dq-mini-btn" ${idx === dailyQueueDraft.length - 1 ? 'disabled' : ''} onclick="moveDailyQueueDraft(${idx}, 1)" title="Descer">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><polyline points="6 9 12 15 18 9"/></svg>
                </button>
                <button type="button" class="dq-mini-btn danger" onclick="removeDailyQueueDraft(${idx})" title="Remover">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
            </div>
        `;
        listEl.appendChild(row);
    });
}

function addSelectedModuleToDailyQueueDraft() {
    const modSel = document.getElementById('dq-module-select');
    if (!modSel || !modSel.value) return;
    if (dailyQueueDraft.length >= 5) return;
    if (dailyQueueDraft.includes(modSel.value)) {
        playSound('click');
        return;
    }
    playSound('click');
    dailyQueueDraft.push(modSel.value);
    renderDailyQueueDraftList();
}

function moveDailyQueueDraft(idx, delta) {
    const target = idx + delta;
    if (target < 0 || target >= dailyQueueDraft.length) return;
    playSound('click');
    [dailyQueueDraft[idx], dailyQueueDraft[target]] = [dailyQueueDraft[target], dailyQueueDraft[idx]];
    renderDailyQueueDraftList();
}

function removeDailyQueueDraft(idx) {
    playSound('click');
    dailyQueueDraft.splice(idx, 1);
    renderDailyQueueDraftList();
}

function suggestDailyQueueByRoute() {
    playSound('click');
    const routes = getEffectiveEntryRoutes();
    const r = routes[state.entryRoute || 'FONICA'] || routes.FONICA;
    dailyQueueDraft = [...(r.defaultQueue || ['FA_A_1', 'VOGAIS', 'T'])];
    renderDailyQueueDraftList();
}

function saveDailyQueueChanges() {
    state.dailyQueue = [...dailyQueueDraft].slice(0, 5);
    saveState();
    playSound('win');
    closeDailyQueueModal();
    renderGrid();
}

/* SONDAGEM AVULSA */
function runOneShotProbe(modId, isEidos) {
    closeTaskActionSheet();
    const tCfg = getTaskConfig(modId);
    const prevForce = tCfg.forceProbeMode;
    tCfg.forceProbeMode = 'PROBE';

    if (String(modId).startsWith('FA_')) {
        startPhonologicalModelingModule(modId, true);
    } else if (String(modId).startsWith('CUST_')) {
        startCustomStudioModule(modId);
    } else if (isSyllabaryPivotId(modId)) {
        startSyllabaryPivot(modId, true);
    } else if (isEidos || getEffectiveEidosModules().some(m => m.id === modId)) {
        startEidosModule(modId, true);
    } else {
        startStructuredSyllabary(modId, true);
    }

    session.oneShotProbe = true;
    tCfg.forceProbeMode = prevForce;
}

/* BOTTOM SHEET CONTEXTUAL DA TAREFA (PRESS 300ms NO CARD) */
function openTaskActionSheet(itemData) {
    const modal = document.getElementById('modal-task-actions');
    if (!modal || !itemData) return;

    playSound('click');
    const codeEl = document.getElementById('task-sheet-code');
    const titleEl = document.getElementById('task-sheet-title');
    const infoBox = document.getElementById('task-sheet-info-box');
    const infoDesc = document.getElementById('task-sheet-info-desc');
    const infoMethod = document.getElementById('task-sheet-info-method');
    const infoMeta = document.getElementById('task-sheet-info-meta');
    const listEl = document.getElementById('task-sheet-actions-list');

    if (codeEl) codeEl.innerText = itemData.codeBadge || '';
    if (titleEl) titleEl.innerText = itemData.title || 'Atividade';
    if (infoBox) infoBox.style.display = 'none';
    if (infoDesc) infoDesc.innerText = itemData.desc || '';
    if (infoMethod) infoMethod.innerText = itemData.methodText || '';
    if (infoMeta) {
        const desc = getModuleDescriptorById(itemData.id);
        const ax = desc ? getEffectiveFunctionalAxes().find(a => a.id === desc.axis) : null;
        const prereqList = (desc && Array.isArray(desc.prereqs) && desc.prereqs.length > 0)
            ? desc.prereqs.map(pid => {
                const ok = isModuleMasteredStatus(getModuleProgress(pid).status);
                const pDesc = getModuleDescriptorById(pid);
                return `${ok ? '✓' : '○'} ${pDesc ? pDesc.title : pid}`;
            }).join(' • ')
            : 'Nenhum';
        infoMeta.innerHTML = `
            <div>Eixo: <strong>${ax ? `${ax.num}. ${ax.title}` : '-'}</strong> • Repertório: <strong>${desc ? desc.repertoireType : '-'}</strong></div>
            <div style="margin-top:4px;">Pré-requisitos: ${prereqList}</div>
        `;
    }
    if (!listEl) return;

    listEl.innerHTML = '';

    const cap = getTaskCapabilities(itemData.id);
    const isCheckpoint = (itemData.engine === 'PHON_CHECKPOINT');
    const isAnalyst = (activeRole === 'ANALYST');
    const availVars = itemData.hasVar ? getAvailableVariationKeys(itemData.id) : [];

    const addBtn = (label, iconSvg, extraClass, onClickFn, rightBadge = '') => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `task-sheet-action-btn ${extraClass || ''}`;
        btn.innerHTML = `
            <span class="tsa-left">${iconSvg}<span>${label}</span></span>
            ${rightBadge ? `<span class="meta-chip">${rightBadge}</span>` : ''}
        `;
        btn.onclick = () => onClickFn(btn);
        listEl.appendChild(btn);
        return btn;
    };

    const svgPlay = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>`;
    const svgInfo = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
    const svgSwap = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>`;
    const svgEdit = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`;
    const svgSliders = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>`;
    const svgClip = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></svg>`;

    if (itemData.isUnlocked) {
        addBtn('Iniciar Atividade', svgPlay, 'primary-action', () => {
            closeTaskActionSheet();
            triggerCardPlay(itemData.id, itemData.isEidos, true);
        });

        if (cap.canUseProbeMode && !isCheckpoint) {
            addBtn('Executar Sondagem', UI_SVGS.zap, 'probe-action', () => {
                runOneShotProbe(itemData.id, itemData.isEidos);
            }, 'Avulsa');
        }

        if (isAnalyst) {
            const inQueue = Array.isArray(state.dailyQueue) && state.dailyQueue.includes(itemData.id);
            const qCount = Array.isArray(state.dailyQueue) ? state.dailyQueue.length : 0;
            addBtn(
                inQueue ? 'Remover da Fila do Dia (PEI)' : 'Adicionar à Fila do Dia (PEI)',
                svgClip,
                '',
                () => {
                    closeTaskActionSheet();
                    toggleModuleInDailyQueue(itemData.id);
                },
                `${qCount}/5`
            );
        }

        if (availVars.length > 1) {
            const curV = getActiveVariationForModule(itemData.id);
            const nextV = availVars[(availVars.indexOf(curV) + 1) % availVars.length];
            addBtn(`Alternar Variação`, svgSwap, '', (btn) => {
                playSound('click');
                const prog = getModuleProgress(itemData.id);
                const c = getActiveVariationForModule(itemData.id);
                const n = availVars[(availVars.indexOf(c) + 1) % availVars.length];
                prog.activeVar = n;
                prog.pendingVar = null;
                saveState();
                renderGrid();
                const chip = btn.querySelector('.meta-chip');
                if (chip) chip.innerText = `Var ${n}`;
            }, `Var ${curV} → ${nextV}`);
        }

        if (!isCheckpoint) {
            addBtn('Revisar Estímulos', UI_SVGS.eye, '', () => {
                closeTaskActionSheet();
                openReview(itemData.id);
            });
        }
    }

    addBtn('Informações', svgInfo, '', (btn) => {
        playSound('click');
        if (!infoBox) return;
        const willOpen = (infoBox.style.display === 'none');
        infoBox.style.display = willOpen ? 'block' : 'none';
        btn.classList.toggle('active-info', willOpen);
    });

    if (isAnalyst && itemData.isUnlocked && itemData.canConfigure) {
        if (cap.canEditStimuli) {
            addBtn('Estímulos e Figuras', svgEdit, '', () => {
                closeTaskActionSheet();
                requireAuth(() => {
                    openStimuliEditor(itemData.id);
                    switchTaskEditorTab('STIM');
                });
            });
        }
        addBtn('Configurar Tarefa', svgSliders, '', () => {
            closeTaskActionSheet();
            requireAuth(() => {
                openStimuliEditor(itemData.id);
                const hasPres = (cap.canChangeFont || cap.canColorCV || cap.canSylBox);
                switchTaskEditorTab(hasPres ? 'TOPO' : 'ABA');
            });
        });
    }

    if (window.AlfaAnimations && typeof window.AlfaAnimations.bindDraggableSheet === 'function') {
        window.AlfaAnimations.bindDraggableSheet(modal, closeTaskActionSheet);
    }
    if (window.AlfaAnimations && typeof window.AlfaAnimations.openBottomSheet === 'function') {
        window.AlfaAnimations.openBottomSheet(modal);
    } else {
        modal.style.display = 'flex';
    }
}

function closeTaskActionSheet() {
    const modal = document.getElementById('modal-task-actions');
    if (!modal) return;
    if (window.AlfaAnimations && typeof window.AlfaAnimations.closeBottomSheet === 'function') {
        window.AlfaAnimations.closeBottomSheet(modal);
    } else {
        modal.style.display = 'none';
    }
}

function attachCardBottomSheetPressEvents(cardEl, itemData) {
    const cancelPress = () => {
        if (pushHoldTimer) {
            clearTimeout(pushHoldTimer);
            pushHoldTimer = null;
        }
    };

    cardEl.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button')) return;
        pointerDownCoords = { x: e.clientX, y: e.clientY };
        cancelPress();
        pushHoldTimer = setTimeout(() => {
            pushHoldTimer = null;
            openTaskActionSheet(itemData);
        }, 300);
    });

    cardEl.addEventListener('pointermove', (e) => {
        if (!pushHoldTimer) return;
        const dist = Math.hypot(e.clientX - pointerDownCoords.x, e.clientY - pointerDownCoords.y);
        if (dist > 6) cancelPress();
    });

    cardEl.addEventListener('touchmove', cancelPress, { passive: true });
    cardEl.addEventListener('wheel', cancelPress, { passive: true });
    cardEl.addEventListener('pointerup', cancelPress);
    cardEl.addEventListener('pointercancel', cancelPress);
    cardEl.addEventListener('pointerleave', cancelPress);
}

function getMethodExplanation(engine) {
    if (engine === 'CAMILA_CYCLE_ENGINE') return 'Ciclo Camila Completo: Pré-teste (C→D + B→C), Pré-treino isolado (A→B + B→B), Treino (BC→C + B→C) e Sonda em 4 ciclos (B→C, C→B, A→C, C→D).';
    if (engine === 'SIL_WORD_TRAIN') return 'Treino Opcional de Palavras da Gear: Pré-treino de reconhecimento, CRMTS por sílabas, Desmame Cor→Preto e Sonda limpa.';
    if (engine === 'PHON_CHECKPOINT') return 'Check-point de Conjunto: avalia a retenção mista sem dica de todos os fonemas do conjunto.';
    if (engine === 'SYL_PIVOT') return 'Pivô de Revisão Cumulativa: mistura palavras do bloco em Desmame (Cor→Preto) e Sondagem limpa.';
    if (engine === 'THEMATIC_UNIT') return 'Unidade Temática Escolar: adaptada automaticamente à Rota de Entrada (Equivalência ou Fônica).';
    if (engine === 'CUSTOM_STUDIO') return 'Tarefa personalizada configurada na Oficina de Tarefas.';
    if (engine === 'PHON_MODEL') return '5 Micro-Ciclos Fônicos: Sondagem a Frio → Boca+Slide → Discriminação → Slide Autônomo → Revisão e Fusão CV.';
    if (engine === 'SYL_SLIDER') return 'Fusão silábica progressiva (Consoante + Vogal → Sílaba) seguida de seleção auditiva e leitura.';
    if (engine === 'MULTIMTS') return 'Ensino direto em linhas horizontais com transição automática para Sondagem de Equivalência.';
    if (engine === 'CRMTS') return 'Construção ativa de unidades (sílabas, letras ou palavras) a partir do modelo.';
    if (engine === 'FLUENCY') return 'Leitura ágil sob controle de latência e PCPM + Prosódia em 60s.';
    if (engine === 'DTT') return 'Apresentação direta com registro imediato pelo aplicador.';
    return 'Ensino estruturado com suporte a aprendizagem sem erro e sondagem sem dica.';
}

function buildCleanCardElement(itemData, trailAnimDelta = null) {
    const isCheckpoint = (itemData.engine === 'PHON_CHECKPOINT');
    const isPivot = !!itemData.isPivot || itemData.engine === 'SYL_PIVOT';
    const isSpecial = (isCheckpoint || isPivot);

    const isPendingUnlock = !!(trailAnimDelta && Array.isArray(trailAnimDelta.newlyUnlockedIds) && trailAnimDelta.newlyUnlockedIds.includes(itemData.id));
    const isPendingCompleted = !!(trailAnimDelta && trailAnimDelta.modId === itemData.id);

    const visualUnlocked = isPendingUnlock ? false : itemData.isUnlocked;
    const visualMastered = isPendingCompleted ? !!trailAnimDelta.wasMastered : itemData.isMastered;
    const visualStreak = isPendingCompleted ? (trailAnimDelta.prevStreak || 0) : null;
    const visualCurrent = (!isPendingUnlock && itemData.isCurrentCard && !isSpecial);
    const cardDisplayTitle = itemData.displayTitle || itemData.title;

    const cardProg = getModuleProgress(itemData.id);
    const cardIsPretest = (cardProg.status === 'mastered_pretest');
    const cardIsMaint = (cardProg.status === 'maintenance_due' || !!cardProg.maintenanceDue);
    const inDailyQueue = Array.isArray(state.dailyQueue) && state.dailyQueue.includes(itemData.id);

    const card = document.createElement('div');
    card.dataset.modId = itemData.id;
    card.className = `phase-card clean-card ${visualUnlocked ? '' : 'locked'} ${visualMastered && !cardIsPretest ? 'mastered' : ''} ${cardIsPretest ? 'mastered-pretest' : ''} ${cardIsMaint ? 'maintenance-due' : ''} ${visualCurrent ? 'is-current-card' : ''} ${isSpecial ? 'special-illustrated-card' : ''}`;

    const svgPlay = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>`;
    const playBtnHTML = `<button type="button" class="card-play-btn" style="${isCheckpoint ? 'background:var(--warning); border-bottom-color:var(--warning-dark); color:#78350F;' : ''} ${visualUnlocked ? '' : 'display:none;'}" title="Iniciar Atividade" onclick="event.stopPropagation(); triggerCardPlay('${itemData.id}', ${itemData.isEidos}, true)">${svgPlay}</button>`;
    const lockBadgeHTML = !visualUnlocked ? `<span class="card-lock-badge">${UI_SVGS.lock}</span>` : '';
    const artHTML = isSpecial ? getSpecialCardArtHTML(itemData.id, UI_SVGS.starCard, isPivot) : '';

    let topBadges = '';
    const leftChips = [];
    if (itemData.queueOrder) {
        leftChips.push(`<span class="card-pei-chip">${itemData.queueOrder}º</span>`);
    }
    if (itemData.axisChipLabel) {
        leftChips.push(`<span class="card-axis-chip">${itemData.axisChipLabel}</span>`);
    } else if (inDailyQueue && !itemData.queueOrder) {
        leftChips.push(`<span class="card-pei-chip">PEI</span>`);
    }
    if (leftChips.length > 0) {
        topBadges = `<div class="card-top-badges"><div style="display:flex; gap:5px; align-items:center;">${leftChips.join('')}</div></div>`;
    }

    card.innerHTML = `
        ${topBadges}
        <div class="clean-card-body">
            <h3 class="clean-card-title">${cardDisplayTitle}</h3>
            <div style="display:flex; align-items:center; gap:8px;">
                ${artHTML}
                ${lockBadgeHTML}
                ${playBtnHTML}
            </div>
        </div>
        ${renderDotsHTML(itemData.id, itemData.hasVar, visualStreak, visualMastered)}
    `;

    attachCardBottomSheetPressEvents(card, itemData);
    return card;
}

function triggerCardPlay(id, isEidos, forceDirectPlay = false) {
    playSound('click');
    if (String(id).startsWith('FA_')) {
        startPhonologicalModelingModule(id);
    } else if (String(id).startsWith('CUST_')) {
        startCustomStudioModule(id);
    } else if (isSyllabaryPivotId(id)) {
        if (typeof startSyllabaryPivot === 'function') startSyllabaryPivot(id);
    } else if (getEffectiveThematicUnits().some(t => t.id === id)) {
        if (typeof startThematicUnit === 'function') startThematicUnit(id);
    } else if (isEidos || getEffectiveEidosModules().some(m => m.id === id)) {
        startEidosModule(id);
    } else {
        startStructuredSyllabary(id);
    }
}

function getSyllableSetLabel(sylKey) {
    const piv = getEffectiveSyllabaryPivots()[sylKey];
    if (piv) return `${piv.title} • Revisão Cumulativa`;
    const activeGear = getActiveSyllabaryGearObj();
    if (activeGear && activeGear.id !== 'GEAR_1') {
        const isPivot = Array.isArray(activeGear.pivots) && activeGear.pivots.includes(sylKey);
        return isPivot ? `${activeGear.shortLabel} • Pivô de Revisão` : `${activeGear.title}`;
    }
    if (['T', 'L', 'M', 'F', 'B', 'R'].includes(sylKey)) return 'Gear 1 • Bloco 1A';
    if (['P', 'N', 'V', 'S', 'D', 'J'].includes(sylKey)) return 'Gear 1 • Bloco 1B';
    if (['X', 'Z', 'C', 'G', 'Q'].includes(sylKey)) return 'Gear 1 • Bloco 1C';
    return 'Base Vocal';
}

function appendSectionHeaderToPage(pageEl, labelText) {
    const div = document.createElement('div');
    div.className = 'axis-section-divider';
    div.innerText = labelText;
    pageEl.appendChild(div);
}

function buildItemDataFromEidosMod(mod) {
    const isUnlocked = state.unlocked.includes(mod.id);
    const prog = getModuleProgress(mod.id);
    const isEditable = !!(typeof DEFAULT_MODULE_VARIATIONS !== 'undefined' && DEFAULT_MODULE_VARIATIONS[mod.id] && DEFAULT_MODULE_VARIATIONS[mod.id].editable) || mod.id === 'EX_TYPO_GEN';
    return {
        id: mod.id,
        title: mod.title,
        desc: mod.desc,
        engine: mod.engine,
        codeBadge: `${mod.code} • ${mod.engine === 'CAMILA_CYCLE_ENGINE' ? 'CICLO CAMILA' : (mod.engine === 'SIL_WORD_TRAIN' ? 'PALAVRAS GEAR' : mod.engine)}`,
        methodText: getMethodExplanation(mod.engine),
        isUnlocked,
        isMastered: isModuleMasteredStatus(prog.status),
        canConfigure: true,
        hasVar: isEditable || ['E5_6', 'EX_RHYME', 'EX_ALLIT', 'EX_MIN_PAIRS', 'E2_PHON_OMIT', 'E2_WORD_FORMER'].includes(mod.id),
        isEidos: true
    };
}

function renderGrid() {
    ensureHeaderConfigModeBtn();
    syncRoleUIElements();
    const track = document.getElementById('carousel-track');
    if (!track) return;

    const animDelta = pendingTrailAnimation;
    pendingTrailAnimation = null;

    track.innerHTML = '';
    const allEidos = getEffectiveEidosModules();
    const activeGear = getActiveSyllabaryGearObj();
    const axesCatalog = getEffectiveFunctionalAxes();

    const appendGroupedItems = (pageEl, itemsList, highlightCurrent = true) => {
        let markedCurrent = !highlightCurrent;
        itemsList.forEach(item => {
            const isSpecial = (item.engine === 'PHON_CHECKPOINT' || item.engine === 'SYL_PIVOT' || !!item.isPivot);
            const isPendingUnlock = !!(animDelta && Array.isArray(animDelta.newlyUnlockedIds) && animDelta.newlyUnlockedIds.includes(item.id));
            if (!markedCurrent && item.isUnlocked && !item.isMastered && !isSpecial && !isPendingUnlock) {
                item.isCurrentCard = true;
                markedCurrent = true;
            } else {
                item.isCurrentCard = false;
            }
            pageEl.appendChild(buildCleanCardElement(item, animDelta));
        });
    };

    CAROUSEL_LEVELS.forEach(lvl => {
        const page = document.createElement('div');
        page.className = 'carousel-page';
        page.dataset.axis = lvl.key;
        page.addEventListener('scroll', () => {
            if (pushHoldTimer) { clearTimeout(pushHoldTimer); pushHoldTimer = null; }
        }, { passive: true });

        if (lvl.key === 'DAILY_QUEUE') {
            const queue = Array.isArray(state.dailyQueue) ? state.dailyQueue : [];
            const routeObj = getEffectiveEntryRoutes()[state.entryRoute || 'FONICA'];
            appendSectionHeaderToPage(page, `PEI Ativo • ${routeObj ? routeObj.shortTitle : 'Rota'}`);

            if (queue.length === 0) {
                const emptyBox = document.createElement('div');
                emptyBox.style.cssText = 'grid-column:1/-1; background:rgba(255,255,255,0.92); border:2px dashed var(--border); border-radius:20px; padding:32px 20px; text-align:center; color:var(--text); font-weight:800;';
                emptyBox.innerHTML = `Nenhum alvo configurado na Fila do Dia.<br>${activeRole === 'ANALYST' ? '<button type="button" class="btn-action" style="margin-top:14px;" onclick="requireAuth(openDailyQueueModal)">Montar Fila do Dia</button>' : '<span style="font-size:0.84rem; color:var(--text-light); display:block; margin-top:6px;">Navegue pelos 6 Eixos na barra inferior.</span>'}`;
                page.appendChild(emptyBox);
            } else {
                const qItems = queue.map((modId, idx) => {
                    const d = getModuleDescriptorById(modId);
                    if (!d) return null;
                    const ax = axesCatalog.find(a => a.id === d.axis);
                    const prog = getModuleProgress(modId);
                    return {
                        id: d.id,
                        title: d.title,
                        displayTitle: d.displayTitle || d.title,
                        desc: d.desc,
                        engine: d.engine,
                        codeBadge: `${d.code || 'PEI'}`,
                        methodText: getMethodExplanation(d.engine),
                        axisChipLabel: ax ? `Eixo ${ax.num} • ${ax.shortTitle}` : 'PEI',
                        queueOrder: idx + 1,
                        isPivot: !!d.isPivot,
                        isUnlocked: state.unlocked.includes(d.id) || String(d.id).startsWith('CUST_'),
                        isMastered: isModuleMasteredStatus(prog.status),
                        canConfigure: d.engine !== 'PHON_CHECKPOINT',
                        hasVar: getModuleVariationsMap(d.id) !== null,
                        isEidos: !!d.isEidos
                    };
                }).filter(Boolean);
                appendGroupedItems(page, qItems, true);
            }
        } else if (lvl.key === 'EIXO_BASE') {
            const mods = allEidos.filter(m => m.axis === 'EIXO_BASE');
            const g1 = mods.filter(m => m.sectionGroup === 'Requisitos Visuais e Espaciais').map(buildItemDataFromEidosMod);
            const g2 = mods.filter(m => m.sectionGroup === 'Discriminação e Categorias Estruturais').map(buildItemDataFromEidosMod);
            const g3 = mods.filter(m => m.sectionGroup === 'Habilidades Transversais (PEI)').map(buildItemDataFromEidosMod);

            appendSectionHeaderToPage(page, 'Requisitos Visuais e Espaciais');
            appendGroupedItems(page, g1, true);
            appendSectionHeaderToPage(page, 'Discriminação e Categorias Estruturais');
            appendGroupedItems(page, g2, false);
            if (g3.length > 0) {
                appendSectionHeaderToPage(page, 'Habilidades Transversais (PEI)');
                appendGroupedItems(page, g3, false);
            }
        } else if (lvl.key === 'EIXO_FONEMAS') {
            const fonMods = allEidos.filter(m => m.axis === 'EIXO_FONEMAS');
            const cfMods = fonMods.filter(m => m.sectionGroup === 'Consciência Fonológica').map(buildItemDataFromEidosMod);
            const cmMods = fonMods.filter(m => m.sectionGroup === 'Consciência Fonêmica').map(buildItemDataFromEidosMod);

            appendSectionHeaderToPage(page, 'Consciência Fonológica');
            appendGroupedItems(page, cfMods, false);

            if (cmMods.length > 0) {
                appendSectionHeaderToPage(page, 'Consciência Fonêmica');
                appendGroupedItems(page, cmMods, false);
            }

            appendSectionHeaderToPage(page, 'Alfabeto Fonológico • Contínuas → Oclusivas');
            const phonItems = getEffectivePhonologicalModules().map(pm => {
                const prog = getModuleProgress(pm.id);
                const eng = pm.isCheckpoint ? 'PHON_CHECKPOINT' : 'PHON_MODEL';
                return {
                    id: pm.id,
                    title: pm.title,
                    displayTitle: formatPhonologicalCardTitle(pm),
                    desc: pm.desc,
                    engine: eng,
                    codeBadge: `CONJ ${pm.setNum || 1} • ${pm.isCheckpoint ? 'CHECK-POINT' : 'FONEMA'}`,
                    methodText: getMethodExplanation(eng),
                    isUnlocked: state.unlocked.includes(pm.id),
                    isMastered: isModuleMasteredStatus(prog.status),
                    canConfigure: !pm.isCheckpoint,
                    hasVar: false,
                    isEidos: false
                };
            });
            appendGroupedItems(page, phonItems, true);
        } else if (lvl.key === 'EIXO_SILABAS') {
            appendSectionHeaderToPage(page, `Silabário Cumulativo • ${activeGear.title}`);
            const gearOrder = getEffectiveSyllabaryOrder();
            const isAdv = (activeGear.id !== 'GEAR_1');
            const sylItems = gearOrder.map(p => {
                const pivObj = getEffectiveSyllabaryPivots()[p];
                const prog = getModuleProgress(p);
                const isPivot = !!pivObj || (isAdv && Array.isArray(activeGear.pivots) && activeGear.pivots.includes(p));
                return {
                    id: p,
                    title: pivObj ? pivObj.title : p,
                    displayTitle: pivObj ? pivObj.title : p,
                    desc: pivObj ? pivObj.desc : getSyllableSetLabel(p),
                    engine: pivObj ? 'SYL_PIVOT' : 'MTS',
                    codeBadge: getSyllableSetLabel(p),
                    methodText: getMethodExplanation(pivObj ? 'SYL_PIVOT' : 'MTS'),
                    isUnlocked: state.unlocked.includes(p),
                    isMastered: isModuleMasteredStatus(prog.status),
                    isPivot,
                    canConfigure: true,
                    hasVar: isAdv && !pivObj,
                    isEidos: false
                };
            });
            appendGroupedItems(page, sylItems, true);

            const gearWordMod = allEidos.find(m => m.axis === 'EIXO_SILABAS' && m.engine === 'SIL_WORD_TRAIN' && m.gear === activeGear.id);
            if (gearWordMod) {
                appendSectionHeaderToPage(page, 'Treino de Palavras da Gear (Opcional)');
                appendGroupedItems(page, [buildItemDataFromEidosMod(gearWordMod)], false);
            }

            appendSectionHeaderToPage(page, 'Generalização Recombinativa');
            const recombItems = [];
            const e36 = allEidos.find(m => m.id === 'E3_6');
            if (e36) recombItems.push(buildItemDataFromEidosMod(e36));
            const psProg = getModuleProgress('PSEUDOPALAVRAS');
            recombItems.push({
                id: 'PSEUDOPALAVRAS',
                title: 'Pseudopalavras',
                desc: 'Decodificação fonológica de pseudopalavras por Gear e posição.',
                engine: 'MTS',
                codeBadge: 'RECOMB • GEAR',
                methodText: getMethodExplanation('MTS'),
                isUnlocked: state.unlocked.includes('PSEUDOPALAVRAS'),
                isMastered: isModuleMasteredStatus(psProg.status),
                canConfigure: true,
                hasVar: false,
                isEidos: false
            });
            appendGroupedItems(page, recombItems, false);
        } else if (lvl.key === 'EIXO_PALAVRAS') {
            const pMods = allEidos.filter(m => m.axis === 'EIXO_PALAVRAS');
            const groupsOrder = [
                'Parte 1 • Leitura Rudimentar (Pré-Silabário)',
                'Parte 2 • Complexidades Ortográficas (Pós-Silabário)',
                'Parte 3 • Verbos Cotidianos (Ações)',
                'Parte 4 • Categorias Funcionais e Relações'
            ];
            let firstSection = true;
            groupsOrder.forEach(groupTitle => {
                const items = pMods.filter(m => m.sectionGroup === groupTitle).map(buildItemDataFromEidosMod);
                if (items.length > 0) {
                    appendSectionHeaderToPage(page, groupTitle);
                    appendGroupedItems(page, items, firstSection);
                    firstSection = false;
                }
            });
        } else if (lvl.key === 'EIXO_FRASES') {
            const fMods = allEidos.filter(m => m.axis === 'EIXO_FRASES').map(buildItemDataFromEidosMod);
            appendSectionHeaderToPage(page, 'Fluência, Sintaxe e Compreensão Leitora');
            appendGroupedItems(page, fMods, true);
        } else if (lvl.key === 'EIXO_OFICINA') {
            appendSectionHeaderToPage(page, 'Tarefas Personalizadas');
            const customList = state.customModules || [];
            if (customList.length === 0) {
                const emptyBox = document.createElement('div');
                emptyBox.style.cssText = 'grid-column: 1 / -1; background:rgba(255,255,255,0.9); border:1.5px dashed var(--border); border-radius:18px; text-align:center; padding:24px 16px; color:var(--text-light); font-weight:700;';
                emptyBox.innerHTML = `Nenhuma tarefa personalizada criada.<br>${activeRole === 'ANALYST' ? '<button type="button" class="btn-action" style="margin-top:10px;" onclick="openComplements(\'STUDIO\')">Abrir Oficina de Tarefas</button>' : ''}`;
                page.appendChild(emptyBox);
            } else {
                const cItems = customList.map(cm => {
                    const prog = getModuleProgress(cm.id);
                    return {
                        id: cm.id,
                        title: cm.title,
                        desc: cm.desc || 'Tarefa personalizada.',
                        engine: 'CUSTOM_STUDIO',
                        codeBadge: `OFICINA • ${(cm.cyclesConfig || []).length} CICLO(S)`,
                        methodText: getMethodExplanation('CUSTOM_STUDIO'),
                        isUnlocked: true,
                        isMastered: isModuleMasteredStatus(prog.status),
                        canConfigure: true,
                        hasVar: false,
                        isEidos: true
                    };
                });
                appendGroupedItems(page, cItems, false);
            }

            appendSectionHeaderToPage(page, 'Treino Aberto');
            const pwProg = getModuleProgress('PALAVRAS');
            appendGroupedItems(page, [{
                id: 'PALAVRAS',
                title: 'Palavras Livres',
                desc: 'Treino customizado com lista aberta de palavras.',
                engine: 'MTS',
                codeBadge: 'LIVRE',
                methodText: getMethodExplanation('MTS'),
                isUnlocked: state.unlocked.includes('PALAVRAS'),
                isMastered: isModuleMasteredStatus(pwProg.status),
                canConfigure: true,
                hasVar: false,
                isEidos: false
            }], false);

            const thematicList = getEffectiveThematicUnits();
            if (thematicList.length > 0) {
                appendSectionHeaderToPage(page, 'Unidades Temáticas');
                const tItems = thematicList.map(tu => {
                    const prog = getModuleProgress(tu.id);
                    return {
                        id: tu.id,
                        title: tu.title,
                        desc: tu.desc || 'Unidade temática escolar.',
                        engine: 'THEMATIC_UNIT',
                        codeBadge: `${tu.code || 'TEMA'}${tu.bnccTag ? ' • ' + tu.bnccTag : ''}`,
                        methodText: getMethodExplanation('THEMATIC_UNIT'),
                        isUnlocked: state.unlocked.includes(tu.id),
                        isMastered: isModuleMasteredStatus(prog.status),
                        canConfigure: true,
                        hasVar: false,
                        isEidos: false
                    };
                });
                appendGroupedItems(page, tItems, false);
            }
        }

        track.appendChild(page);
    });

    const activeIdx = Math.max(0, CAROUSEL_LEVELS.findIndex(l => l.key === currentLevelTab));
    setTimeout(() => {
        const viewport = document.getElementById('levels-carousel');
        if (viewport) viewport.scrollLeft = activeIdx * viewport.clientWidth;
        onCarouselScroll();

        if (animDelta && window.AlfaAnimations && typeof window.AlfaAnimations.playTrailProgression === 'function') {
            window.AlfaAnimations.playTrailProgression(animDelta);
        }
    }, 35);
}


/* ============================================================================
   9. PAINEL INTELIGENTE DA TAREFA (ESTÍMULOS, CICLOS c1..c6, FIGURAS E PEEK)
   ============================================================================ */
let editorSession = {
    modId: null,
    activeVarKey: 1,
    hasEditableStimuli: false,
    tempMap: {}
};

let activeMediaTargetWord = null;

function switchTaskEditorTab(tabName) {
    playSound('click');
    ['STIM', 'TOPO', 'ABA', 'IMG'].forEach(t => {
        const btn = document.getElementById('tab-btn-' + t.toLowerCase());
        const pane = document.getElementById('task-tab-content-' + t.toLowerCase());
        if (btn) btn.classList.toggle('active', tabName === t);
        if (pane) pane.style.display = (tabName === t) ? 'block' : 'none';
    });
    if (tabName === 'IMG') {
        renderCustomImagesBankGallery();
    }
}

function toggleTooltip(e, tipId) {
    e.stopPropagation();
    const target = document.getElementById(tipId);
    const wasOpen = target && target.classList.contains('show');
    document.querySelectorAll('.floating-popover').forEach(p => p.classList.remove('show'));
    if (target && !wasOpen) target.classList.add('show');
}

function closeAllTooltips(e) {
    if (!e.target.closest('.help-tip-btn')) {
        document.querySelectorAll('.floating-popover').forEach(p => p.classList.remove('show'));
    }
}

function syncFontCatalogSelectorUI() {
    const fontSel = document.getElementById('task-cfg-font');
    if (!fontSel) return;
    const prev = fontSel.value;
    fontSel.innerHTML = CUSTOM_FONTS_CATALOG.map(f =>
        `<option value="${f.id}">${f.label}</option>`
    ).join('');
    if (prev && CUSTOM_FONTS_CATALOG.some(f => f.id === prev)) {
        fontSel.value = prev;
    }
}

function ensureProbeModeSelectorInTaskModal(modId) {
    const abaTab = document.getElementById('task-tab-content-aba');
    if (!abaTab) return;
    let probeRow = document.getElementById('task-probe-mode-row');
    if (!probeRow) {
        probeRow = document.createElement('div');
        probeRow.id = 'task-probe-mode-row';
        probeRow.className = 'compact-param-row';
        probeRow.innerHTML = `
            <div class="param-label-group">
                <span>Modo de Execução</span>
            </div>
            <select id="task-cfg-probe-mode" class="compact-select">
                <option value="AUTO">Automático</option>
                <option value="TRAIN">Forçar Modo Treino</option>
                <option value="PROBE">Forçar Pré-Teste / Sondagem</option>
            </select>
        `;
        abaTab.insertBefore(probeRow, abaTab.firstChild);
    }
    const tCfg = getTaskConfig(modId);
    const sel = document.getElementById('task-cfg-probe-mode');
    if (sel) sel.value = tCfg.forceProbeMode || 'AUTO';
}

/* RENDERIZADOR DINÂMICO DE CICLOS c1..c6 NO MODAL DE CONFIGURAÇÃO */
function renderDynamicCyclesInTaskEditor(modId, cap, tCfg) {
    let gridBox = document.getElementById('task-cycles-dynamic-grid');
    if (!gridBox) {
        const c1El = document.getElementById('task-cfg-c1');
        if (c1El && c1El.parentElement && c1El.parentElement.parentElement) {
            gridBox = c1El.parentElement.parentElement;
            gridBox.id = 'task-cycles-dynamic-grid';
        }
    }
    if (!gridBox) return;

    const wrapperBox = gridBox.closest('div[style*="background:#F8FAFC"]') || gridBox.parentElement;
    const list = (cap && Array.isArray(cap.cyclesLabels)) ? cap.cyclesLabels : [];

    if (list.length === 0) {
        if (wrapperBox) wrapperBox.style.display = 'none';
        return;
    }

    if (wrapperBox) wrapperBox.style.display = 'block';
    gridBox.style.gridTemplateColumns = list.length > 4 ? '1fr' : 'repeat(auto-fit, minmax(180px, 1fr))';

    const defStages = (typeof getDefaultStagesForModule === 'function')
        ? getDefaultStagesForModule(modId)
        : { c1: true, c2: true, c3: true, c4: true, c5: true, c6: true };
    const stg = (tCfg && tCfg.stages) ? tCfg.stages : defStages;

    gridBox.innerHTML = list.map(item => {
        const checked = (typeof stg[item.key] === 'boolean') ? stg[item.key] : (defStages[item.key] !== false);
        return `
            <label style="display:flex; align-items:center; gap:8px; font-size:0.84rem; font-weight:700; cursor:pointer;">
                <input type="checkbox" id="task-cfg-${item.key}" ${checked ? 'checked' : ''} style="width:18px; height:18px; flex-shrink:0;">
                <span>${item.label}</span>
            </label>
        `;
    }).join('');
}

function readDynamicCyclesFromTaskEditor(modId) {
    const def = (typeof getDefaultStagesForModule === 'function')
        ? getDefaultStagesForModule(modId)
        : { c1: true, c2: true, c3: true, c4: true, c5: true, c6: true };
    const out = { ...def };
    let foundAnyInput = false;
    let checkedAnyInput = false;

    ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'].forEach(k => {
        const el = document.getElementById(`task-cfg-${k}`);
        if (el) {
            foundAnyInput = true;
            out[k] = !!el.checked;
            if (out[k]) checkedAnyInput = true;
        }
    });

    if (foundAnyInput && !checkedAnyInput) {
        const firstInput = document.querySelector('#task-cycles-dynamic-grid input[type="checkbox"]');
        if (firstInput && firstInput.id) {
            const firstKey = firstInput.id.replace('task-cfg-', '');
            out[firstKey] = true;
        } else {
            out.c1 = true;
        }
    }
    return out;
}

function openStimuliEditor(modId) {
    const customMod = (state.customModules || []).find(m => m.id === modId);
    const palDrawer = getEffectivePalavrarioDrawers().find(d => d.id === modId);
    const chkSet = getPhonemeSetsCatalog().find(s => s.id === modId);
    const pivObj = (typeof getEffectiveSyllabaryPivots === 'function') ? getEffectiveSyllabaryPivots()[modId] : null;
    const mod = getEffectiveEidosModules().find(m => m.id === modId)
        || getEffectivePhonologicalModules().find(m => m.id === modId)
        || chkSet
        || palDrawer
        || pivObj
        || customMod
        || { id: modId, title: String(modId), isAudioModel: false };

    const cap = getTaskCapabilities(modId);
    const meta = (typeof DEFAULT_MODULE_VARIATIONS !== 'undefined' && DEFAULT_MODULE_VARIATIONS[modId])
        ? DEFAULT_MODULE_VARIATIONS[modId]
        : ((customMod || palDrawer || modId === 'EX_TYPO_GEN') ? { editable: true, min: 3, max: 20 } : null);

    editorSession.modId = modId;
    editorSession.hasEditableStimuli = !!(cap.canEditStimuli && meta && meta.editable);

    const hasAnyPresentationControl = (cap.canChangeFont || cap.canColorCV || cap.canSylBox);
    document.getElementById('tab-btn-topo').style.display = hasAnyPresentationControl ? 'inline-flex' : 'none';
    document.getElementById('tab-btn-aba').style.display = 'inline-flex';

    syncFontCatalogSelectorUI();
    ensureProbeModeSelectorInTaskModal(modId);

    const fontSel = document.getElementById('task-cfg-font');
    const chkCV = document.getElementById('task-cfg-color-cv');
    const chkBox = document.getElementById('task-cfg-syl-box');
    if (fontSel && fontSel.closest('.compact-param-row')) {
        fontSel.closest('.compact-param-row').style.display = cap.canChangeFont ? 'flex' : 'none';
    }
    if (chkCV && chkCV.closest('.compact-param-row')) {
        chkCV.closest('.compact-param-row').style.display = cap.canColorCV ? 'flex' : 'none';
    }
    if (chkBox && chkBox.closest('.compact-param-row')) {
        chkBox.closest('.compact-param-row').style.display = cap.canSylBox ? 'flex' : 'none';
    }

    const probeRow = document.getElementById('task-probe-mode-row');
    if (probeRow) probeRow.style.display = cap.canUseProbeMode ? 'flex' : 'none';

    const optsSel = document.getElementById('task-cfg-opts');
    if (optsSel && optsSel.closest('.compact-param-row')) {
        optsSel.closest('.compact-param-row').style.display = cap.canChangeOpts ? 'flex' : 'none';
    }

    const dmtsBox = document.getElementById('dmts-config-box');
    if (dmtsBox) dmtsBox.style.display = cap.canUseDMTS ? 'flex' : 'none';

    let ftBtnBox = document.getElementById('task-fast-track-btn-box');
    if (!ftBtnBox) {
        const abaPane = document.getElementById('task-tab-content-aba');
        if (abaPane) {
            ftBtnBox = document.createElement('div');
            ftBtnBox.id = 'task-fast-track-btn-box';
            ftBtnBox.style.marginBottom = '10px';
            abaPane.insertBefore(ftBtnBox, abaPane.firstChild);
        }
    }
    if (ftBtnBox) {
        ftBtnBox.style.display = cap.canUseProbeMode ? 'block' : 'none';
        ftBtnBox.innerHTML = `
            <button type="button" class="btn-action" style="width:100%; background:#6D28D9; padding:10px;" onclick="startFastTrackEntryProbe('${modId}')">
                ${UI_SVGS.zap} Aplicar Pré-Teste / Sonda Rápida Agora
            </button>
        `;
    }

    const tCfg = getTaskConfig(modId);
    renderDynamicCyclesInTaskEditor(modId, cap, tCfg);

    if (fontSel) fontSel.value = tCfg.font || 'GLOBAL';
    if (chkCV) chkCV.checked = !!tCfg.colorCV;
    if (chkBox) chkBox.checked = !!tCfg.sylBox;
    if (optsSel) optsSel.value = String(tCfg.opts || 0);

    document.getElementById('task-cfg-dmts').value = tCfg.dmtsDelay || 0;
    document.getElementById('dmts-val-label').innerText = (tCfg.dmtsDelay > 0) ? `${tCfg.dmtsDelay}s` : '0s';
    document.getElementById('task-cfg-timeout').value = tCfg.responseTimeout || 0;
    const tokInp = document.getElementById('task-cfg-tokens');
    if (tokInp) tokInp.value = (typeof tCfg.rewardTokens === 'number') ? tCfg.rewardTokens : -1;

    document.getElementById('stim-editor-title').innerText = mod.title;

    if (editorSession.hasEditableStimuli) {
        editorSession.tempMap = JSON.parse(JSON.stringify(getModuleVariationsMap(modId)));
        const keys = Object.keys(editorSession.tempMap).map(Number).sort((a, b) => a - b);
        editorSession.activeVarKey = keys[0] || 1;
        document.getElementById('stim-editor-rules').innerHTML = `
            <span class="meta-chip">Mín: ${meta.min}</span>
            <span class="meta-chip">Máx: ${meta.max}</span>
        `;
        document.getElementById('stim-new-input').value = '';
        document.getElementById('tab-btn-stim').style.display = 'inline-flex';
        renderStimuliEditorUI();
        switchTaskEditorTab('STIM');
    } else {
        document.getElementById('stim-editor-rules').innerHTML = '';
        document.getElementById('tab-btn-stim').style.display = 'none';
        switchTaskEditorTab(hasAnyPresentationControl ? 'TOPO' : 'ABA');
    }

    document.getElementById('modal-stimuli-editor').style.display = 'flex';
}

function renderStimuliEditorUI() {
    if (!editorSession.hasEditableStimuli) return;
    const meta = (typeof DEFAULT_MODULE_VARIATIONS !== 'undefined' && DEFAULT_MODULE_VARIATIONS[editorSession.modId])
        ? DEFAULT_MODULE_VARIATIONS[editorSession.modId]
        : { min: 3, max: 20 };

    const tabsContainer = document.getElementById('stim-var-tabs');
    const listContainer = document.getElementById('stim-items-list');
    tabsContainer.innerHTML = '';
    listContainer.innerHTML = '';

    const keys = Object.keys(editorSession.tempMap).map(Number).sort((a, b) => a - b);
    keys.forEach(k => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `var-tab-btn ${k === editorSession.activeVarKey ? 'active' : ''}`;
        btn.innerText = `Var ${k} (${editorSession.tempMap[k].length})`;
        btn.onclick = () => {
            playSound('click');
            editorSession.activeVarKey = k;
            renderStimuliEditorUI();
        };
        tabsContainer.appendChild(btn);
    });

    if (keys.length < 5) {
        const addVarBtn = document.createElement('button');
        addVarBtn.type = 'button';
        addVarBtn.className = 'var-tab-btn';
        addVarBtn.style.borderStyle = 'dashed';
        addVarBtn.style.color = 'var(--primary-dark)';
        addVarBtn.innerText = `+ Variação`;
        addVarBtn.onclick = () => {
            playSound('click');
            const nextKey = (keys[keys.length - 1] || 1) + 1;
            const baseClone = [...(editorSession.tempMap[keys[0]] || []).slice(0, meta.min)];
            editorSession.tempMap[nextKey] = baseClone;
            editorSession.activeVarKey = nextKey;
            renderStimuliEditorUI();
        };
        tabsContainer.appendChild(addVarBtn);
    }

    const items = editorSession.tempMap[editorSession.activeVarKey] || [];
    const canDelete = items.length > meta.min;
    let hasUnhyphenatedUnknown = false;

    items.forEach((itemVal, idx) => {
        const row = document.createElement('div');
        row.className = 'stim-editor-row';

        const inp = document.createElement('input');
        inp.type = 'text';
        inp.value = itemVal;
        inp.oninput = (e) => {
            editorSession.tempMap[editorSession.activeVarKey][idx] = e.target.value;
        };

        const rawStr = String(itemVal || '').trim();
        const cleanKey = getNormalizedWordKey(rawStr);
        if (cleanKey.length >= 4 && !rawStr.includes(' ') && !rawStr.includes('-') && !rawStr.includes('/') && (typeof WORD_BANK === 'undefined' || !WORD_BANK[cleanKey])) {
            hasUnhyphenatedUnknown = true;
        }

        const mediaBtn = document.createElement('button');
        mediaBtn.type = 'button';
        mediaBtn.className = 'icon-circle-btn';
        mediaBtn.style.width = '34px';
        mediaBtn.style.height = '34px';
        mediaBtn.title = 'Associar Figura';
        const hasCustom = hasValidVisualRepresentation(cleanKey);
        if (hasCustom) {
            mediaBtn.style.borderColor = 'var(--primary)';
            mediaBtn.style.background = 'var(--primary-light)';
        }
        mediaBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`;
        mediaBtn.onclick = () => {
            playSound('click');
            const currentWord = getNormalizedWordKey(editorSession.tempMap[editorSession.activeVarKey][idx]);
            if (!currentWord) return;
            openStimulusMediaAssignPicker(currentWord);
        };

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'btn-icon-del';
        delBtn.disabled = !canDelete;
        delBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`;
        delBtn.onclick = () => {
            if (editorSession.tempMap[editorSession.activeVarKey].length <= meta.min) return;
            playSound('click');
            editorSession.tempMap[editorSession.activeVarKey].splice(idx, 1);
            renderStimuliEditorUI();
        };

        row.appendChild(inp);
        row.appendChild(mediaBtn);
        row.appendChild(delBtn);
        listContainer.appendChild(row);
    });

    let hintEl = document.getElementById('stim-hyphen-hint');
    if (!hintEl && listContainer.parentNode) {
        hintEl = document.createElement('div');
        hintEl.id = 'stim-hyphen-hint';
        hintEl.style.cssText = 'font-size:0.76rem; font-weight:700; color:#B45309; background:#FEF3C7; padding:6px 10px; border-radius:8px; margin-bottom:10px; display:none;';
        listContainer.parentNode.insertBefore(hintEl, listContainer.nextSibling);
    }
    if (hintEl) {
        if (hasUnhyphenatedUnknown) {
            hintEl.style.display = 'block';
            hintEl.innerText = 'Dica: use hífen (ex: RI-NO-CE-RON-TE) se desejar divisão silábica automática para palavras novas.';
        } else {
            hintEl.style.display = 'none';
        }
    }

    const addBtn = document.getElementById('stim-btn-add');
    if (addBtn) addBtn.disabled = items.length >= meta.max;
}

async function handleBatchImageUpload(fileList) {
    if (!fileList || fileList.length === 0) return;
    const scaleSelect = document.getElementById('img-upload-scale');
    const scaleVal = scaleSelect ? parseFloat(scaleSelect.value) : 0.5;
    const statusEl = document.getElementById('img-upload-status');
    if (statusEl) statusEl.innerText = `Processando ${fileList.length} imagem(ns)...`;

    let count = 0;
    for (let i = 0; i < fileList.length; i++) {
        const f = fileList[i];
        if (!f.type.startsWith('image/')) continue;
        try {
            const rec = await compressAndConvertImageToWebP(f, scaleVal, 0.82);
            await saveCustomImageToIndexedDB(rec);
            count++;
        } catch (e) {}
    }

    playSound('win');
    if (statusEl) statusEl.innerText = `${count} imagem(ns) salva(s)!`;
    const fileInp = document.getElementById('img-upload-input');
    if (fileInp) fileInp.value = '';
    renderCustomImagesBankGallery();
    renderStudioTargetsMediaChips();
}

function renderCustomImagesBankGallery() {
    const grid = document.getElementById('custom-images-gallery-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const list = Object.values(customImagesCache);
    if (list.length === 0) {
        grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:24px; color:var(--text-light); font-size:0.88rem; font-weight:700;">Nenhuma figura cadastrada.</div>`;
        return;
    }

    list.forEach(item => {
        const card = document.createElement('div');
        card.style.cssText = 'border:1.5px solid var(--border); border-radius:12px; padding:8px; background:#fff; display:flex; flex-direction:column; align-items:center; gap:6px; position:relative;';
        card.innerHTML = `
            <img src="${item.dataUrl}" alt="${item.name}" style="width:68px; height:68px; object-fit:contain; border-radius:8px;">
            <strong style="font-size:0.74rem; color:var(--text); max-width:90px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${item.name}</strong>
            <span style="font-size:0.65rem; color:var(--text-light); font-weight:700;">${item.width}x${item.height}</span>
        `;
        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'btn-icon-del';
        del.style.cssText = 'position:absolute; top:4px; right:4px; width:24px; height:24px; border-radius:6px;';
        del.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;
        del.onclick = async () => {
            playSound('click');
            await deleteCustomImageFromIndexedDB(item.id);
            renderCustomImagesBankGallery();
            renderStudioTargetsMediaChips();
        };
        card.appendChild(del);
        grid.appendChild(card);
    });
}

function openStimulusMediaAssignPicker(wordStr) {
    activeMediaTargetWord = getNormalizedWordKey(wordStr);
    const titleEl = document.getElementById('media-picker-word-title');
    if (titleEl) titleEl.innerText = `Associar Figura: "${activeMediaTargetWord}"`;

    const curMedia = state.customWordMedia && state.customWordMedia[activeMediaTargetWord];
    const emojiInp = document.getElementById('media-picker-emoji-input');
    if (emojiInp) emojiInp.value = (curMedia && curMedia.type === 'EMOJI') ? curMedia.val : '';

    const searchInp = document.getElementById('media-picker-search-input');
    if (searchInp) searchInp.value = '';
    renderMediaPickerUnifiedGallery('');

    const modal = document.getElementById('modal-media-picker');
    if (modal) modal.style.display = 'flex';
}

function renderMediaPickerUnifiedGallery(queryStr = '') {
    const gal = document.getElementById('media-picker-idb-grid');
    if (!gal) return;
    gal.innerHTML = '';

    const cleanQuery = toCleanSlug(queryStr);
    const curMedia = state.customWordMedia && state.customWordMedia[activeMediaTargetWord];

    const idbList = Object.values(customImagesCache).filter(item =>
        !cleanQuery || toCleanSlug(item.name).includes(cleanQuery)
    );

    idbList.forEach(imgItem => {
        const isSel = curMedia && curMedia.type === 'IDB' && curMedia.val === imgItem.id;
        const box = document.createElement('div');
        box.style.cssText = `border:2px solid ${isSel ? 'var(--primary)' : 'var(--border)'}; background:${isSel ? 'var(--primary-light)' : '#fff'}; border-radius:12px; padding:8px; display:flex; flex-direction:column; align-items:center; gap:4px; cursor:pointer;`;
        box.innerHTML = `
            <img src="${imgItem.dataUrl}" style="width:58px; height:58px; object-fit:contain; border-radius:8px;">
            <span style="font-size:0.7rem; font-weight:800; color:var(--text); max-width:80px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${imgItem.name}</span>
        `;
        box.onclick = () => {
            playSound('win');
            state.customWordMedia[activeMediaTargetWord] = { type: 'IDB', val: imgItem.id };
            saveState();
            closeMediaAssignPicker();
            renderStimuliEditorUI();
            renderStudioTargetsMediaChips();
        };
        gal.appendChild(box);
    });

    const repoFiltered = repoWordsCatalog.filter(slug =>
        !cleanQuery || slug.includes(cleanQuery)
    );

    repoFiltered.forEach(slug => {
        const isSel = (curMedia && curMedia.type === 'REPO' && curMedia.val === slug) || (!curMedia && toCleanSlug(activeMediaTargetWord) === slug);
        const src = getRepoWordWebpPath(slug);
        const box = document.createElement('div');
        box.style.cssText = `border:2px solid ${isSel ? 'var(--primary)' : 'var(--border)'}; background:${isSel ? 'var(--primary-light)' : '#fff'}; border-radius:12px; padding:8px; display:flex; flex-direction:column; align-items:center; gap:4px; cursor:pointer;`;
        box.innerHTML = `
            <img src="${src}" style="width:58px; height:58px; object-fit:contain; border-radius:8px;" onerror="this.parentElement.style.display='none';">
            <span style="font-size:0.7rem; font-weight:800; color:var(--text); max-width:80px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; text-transform:uppercase;">${slug}</span>
        `;
        box.onclick = () => {
            playSound('win');
            state.customWordMedia[activeMediaTargetWord] = { type: 'REPO', val: slug };
            saveState();
            closeMediaAssignPicker();
            renderStimuliEditorUI();
            renderStudioTargetsMediaChips();
        };
        gal.appendChild(box);
    });

    if (idbList.length === 0 && repoFiltered.length === 0) {
        gal.innerHTML = `<p style="grid-column:1/-1; color:var(--text-light); font-size:0.85rem; font-weight:700; text-align:center; padding:16px;">Nenhuma figura encontrada para "${queryStr}".</p>`;
    }
}

function saveEmojiForActiveWord() {
    if (!activeMediaTargetWord) return;
    const emojiInp = document.getElementById('media-picker-emoji-input');
    const val = emojiInp ? emojiInp.value.trim() : '';
    if (val) {
        state.customWordMedia[activeMediaTargetWord] = { type: 'EMOJI', val };
    } else {
        delete state.customWordMedia[activeMediaTargetWord];
    }
    saveState();
    playSound('win');
    closeMediaAssignPicker();
    renderStimuliEditorUI();
    renderStudioTargetsMediaChips();
}

function clearCustomMediaForActiveWord() {
    if (!activeMediaTargetWord) return;
    delete state.customWordMedia[activeMediaTargetWord];
    saveState();
    playSound('click');
    closeMediaAssignPicker();
    renderStimuliEditorUI();
    renderStudioTargetsMediaChips();
}

function closeMediaAssignPicker() {
    const modal = document.getElementById('modal-media-picker');
    if (modal) modal.style.display = 'none';
    activeMediaTargetWord = null;
}

function addStimulusItemToEditor() {
    if (!editorSession.hasEditableStimuli) return;
    const meta = (typeof DEFAULT_MODULE_VARIATIONS !== 'undefined' && DEFAULT_MODULE_VARIATIONS[editorSession.modId])
        ? DEFAULT_MODULE_VARIATIONS[editorSession.modId]
        : { min: 3, max: 20 };
    const inp = document.getElementById('stim-new-input');
    const raw = inp.value.trim();
    if (!raw) return;

    const currentList = editorSession.tempMap[editorSession.activeVarKey];
    if (currentList.length >= meta.max) {
        customAlert("Limite Atingido", `Cada variação deste módulo comporta no máximo ${meta.max} itens.`);
        return;
    }

    const needsUpper = !['E5_3'].includes(editorSession.modId);
    const formatted = needsUpper ? raw.toUpperCase() : raw;
    extractExplicitSyllables(formatted);

    currentList.push(formatted);
    inp.value = '';
    playSound('click');
    renderStimuliEditorUI();
}

function saveStimuliEditorChanges() {
    const modId = editorSession.modId;
    if (!modId) {
        closeModals();
        return;
    }

    if (editorSession.hasEditableStimuli) {
        const meta = (typeof DEFAULT_MODULE_VARIATIONS !== 'undefined' && DEFAULT_MODULE_VARIATIONS[modId])
            ? DEFAULT_MODULE_VARIATIONS[modId]
            : { min: 3, max: 20 };
        for (const k of Object.keys(editorSession.tempMap)) {
            const cleaned = editorSession.tempMap[k].map(s => s.trim()).filter(s => s.length > 0);
            if (cleaned.length < meta.min) {
                customAlert("Quantidade Insuficiente", `A Variação ${k} precisa ter pelo menos ${meta.min} estímulo(s) válido(s).`);
                return;
            }
            cleaned.forEach(item => extractExplicitSyllables(item));
            editorSession.tempMap[k] = cleaned;
        }
        state.customCurriculum[modId] = JSON.parse(JSON.stringify(editorSession.tempMap));
    }

    const cap = getTaskCapabilities(modId);
    const chkCV = document.getElementById('task-cfg-color-cv');
    const chkBox = document.getElementById('task-cfg-syl-box');
    const tokInp = document.getElementById('task-cfg-tokens');
    const tokVal = tokInp ? parseInt(tokInp.value) : -1;
    const optsSel = document.getElementById('task-cfg-opts');
    const optsVal = (cap.canChangeOpts && optsSel) ? (parseInt(optsSel.value) || 0) : 0;
    const probeSel = document.getElementById('task-cfg-probe-mode');
    const forceProbeMode = (cap.canUseProbeMode && probeSel) ? probeSel.value : 'AUTO';

    const stagesObj = readDynamicCyclesFromTaskEditor(modId);

    state.taskSettings[modId] = {
        font: cap.canChangeFont ? (document.getElementById('task-cfg-font').value || 'GLOBAL') : 'GLOBAL',
        colorCV: (cap.canColorCV && chkCV) ? chkCV.checked : false,
        sylBox: (cap.canSylBox && chkBox) ? chkBox.checked : false,
        opts: optsVal,
        forceProbeMode,
        stages: stagesObj,
        dmtsDelay: cap.canUseDMTS ? (parseInt(document.getElementById('task-cfg-dmts').value) || 0) : 0,
        responseTimeout: parseInt(document.getElementById('task-cfg-timeout').value) || 0,
        rewardTokens: isNaN(tokVal) ? -1 : tokVal
    };

    if (forceProbeMode === 'PROBE') {
        getModuleProgress(modId).mode = 'PROBE';
    } else if (forceProbeMode === 'TRAIN') {
        getModuleProgress(modId).mode = 'TRAIN';
    }

    saveState();
    playSound('win');
    closeModals();
    renderGrid();
}

function restoreDefaultModuleStimuli() {
    if (!editorSession.modId) return;
    delete state.customCurriculum[editorSession.modId];
    delete state.taskSettings[editorSession.modId];
    const prog = getModuleProgress(editorSession.modId);
    prog.activeVar = 1;
    prog.pendingVar = null;
    prog.mode = 'TRAIN';
    saveState();
    playSound('click');
    closeModals();
    renderGrid();
}

/* ============================================================================
   9.5 ACESSIBILIDADE CLÍNICA, ADAPTATIONS SNAPSHOT E ATALHOS DE FLUÊNCIA (v3.7.0)
   ============================================================================ */
let capturingFluencyKeyAction = null;

function ensureV37StateFields(st) {
    if (!st || typeof st !== 'object') return;
    if (!st.expressiveProfile || !['VOCAL_PADRAO', 'VOCAL_APRAXIA', 'NAO_VOCAL_CAA'].includes(st.expressiveProfile)) {
        st.expressiveProfile = 'VOCAL_PADRAO';
    }
    if (!st.settings) st.settings = {};
    if (typeof st.settings.highContrast !== 'boolean') st.settings.highContrast = false;
    if (typeof st.settings.fontScale !== 'number' || ![1, 1.15, 1.3].includes(st.settings.fontScale)) {
        st.settings.fontScale = 1;
    }
    if (typeof st.settings.itiMs !== 'number' || st.settings.itiMs < 200) {
        st.settings.itiMs = 520;
    }
    const defKm = (typeof DEFAULT_FLUENCY_KEYMAP !== 'undefined')
        ? DEFAULT_FLUENCY_KEYMAP
        : { normal: '1', omission: '2', subInv: '3', selfCorr: '4', undo: 'Backspace', finish: 'Enter' };
    if (!st.settings.fluencyKeymap || typeof st.settings.fluencyKeymap !== 'object') {
        st.settings.fluencyKeymap = { ...defKm };
    } else {
        st.settings.fluencyKeymap = { ...defKm, ...st.settings.fluencyKeymap };
    }
}

function getFluencyKeymap() {
    ensureV37StateFields(state);
    return state.settings.fluencyKeymap;
}

function formatKeyBadgeLabel(keyStr) {
    if (!keyStr) return '-';
    if (keyStr === ' ') return 'Espaço';
    if (keyStr === 'Backspace') return '⌫';
    if (keyStr === 'Enter') return '↵';
    return String(keyStr).length === 1 ? String(keyStr).toUpperCase() : String(keyStr);
}

function renderFluencyKeymapButtons() {
    const km = getFluencyKeymap();
    const mapIds = {
        normal: 'fk-btn-normal',
        omission: 'fk-btn-omission',
        subInv: 'fk-btn-subInv',
        selfCorr: 'fk-btn-selfCorr',
        undo: 'fk-btn-undo',
        finish: 'fk-btn-finish'
    };
    Object.keys(mapIds).forEach(actionKey => {
        const btn = document.getElementById(mapIds[actionKey]);
        if (!btn) return;
        btn.classList.toggle('listening', capturingFluencyKeyAction === actionKey);
        btn.innerText = (capturingFluencyKeyAction === actionKey)
            ? 'Pressione...'
            : formatKeyBadgeLabel(km[actionKey]);
    });
}

function startFluencyKeyCapture(actionKey) {
    playSound('click');
    capturingFluencyKeyAction = actionKey;
    renderFluencyKeymapButtons();
}

function resetFluencyKeymapToDefault() {
    playSound('click');
    const defKm = (typeof DEFAULT_FLUENCY_KEYMAP !== 'undefined')
        ? DEFAULT_FLUENCY_KEYMAP
        : { normal: '1', omission: '2', subInv: '3', selfCorr: '4', undo: 'Backspace', finish: 'Enter' };
    ensureV37StateFields(state);
    state.settings.fluencyKeymap = { ...defKm };
    capturingFluencyKeyAction = null;
    saveState();
    renderFluencyKeymapButtons();
}

window.addEventListener('keydown', (e) => {
    if (!capturingFluencyKeyAction) return;
    const forbidden = ['Escape', 'Tab', 'Shift', 'Control', 'Alt', 'Meta', 'CapsLock', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12'];
    if (e.key === 'Escape') {
        capturingFluencyKeyAction = null;
        renderFluencyKeymapButtons();
        return;
    }
    if (forbidden.includes(e.key)) return;

    e.preventDefault();
    e.stopPropagation();

    const km = getFluencyKeymap();
    const normalizedKey = (e.key.length === 1) ? e.key.toLowerCase() : e.key;
    const duplicateAction = Object.keys(km).find(k => k !== capturingFluencyKeyAction && String(km[k]).toLowerCase() === String(normalizedKey).toLowerCase());
    if (duplicateAction) {
        playSound('click');
        customAlert('Tecla já utilizada', `A tecla "${formatKeyBadgeLabel(normalizedKey)}" já está atribuída a outra ação. Escolha uma tecla diferente.`);
        capturingFluencyKeyAction = null;
        renderFluencyKeymapButtons();
        return;
    }

    km[capturingFluencyKeyAction] = normalizedKey;
    capturingFluencyKeyAction = null;
    saveState();
    playSound('win');
    renderFluencyKeymapButtons();
});

function applyAccessibilityPreferences() {
    ensureV37StateFields(state);
    const body = document.body;
    if (!body) return;

    const highContrast = !!(state.settings && state.settings.highContrast);
    const scale = Number(state.settings && state.settings.fontScale) || 1;

    body.classList.toggle('high-contrast-mode', highContrast);
    body.classList.toggle('stimulus-scaled', scale > 1);
    document.documentElement.style.setProperty('--stimulus-scale', String(scale));
}

function buildAdaptationsSnapshot(modId) {
    ensureV37StateFields(state);
    const tCfg = getTaskConfig(modId || (session ? session.phase : ''));
    return {
        expressiveProfile: state.expressiveProfile || 'VOCAL_PADRAO',
        latencyMs: state.settings.latency || 400,
        itiMs: state.settings.itiMs || 520,
        holdToSelectMs: state.settings.holdToSelectMs || 0,
        holdOnCRMTS: !!state.settings.holdOnCRMTS,
        dragMTS: !!state.settings.dragToModelMTS,
        dragMultiMTS: !!state.settings.dragToModelMultiMTS,
        dragCRMTS: !!state.settings.dragToModelCRMTS,
        opts: (tCfg && tCfg.opts >= 2) ? tCfg.opts : (state.settings.opts || 3),
        font: (tCfg && tCfg.font) ? tCfg.font : 'GLOBAL',
        dmtsDelay: (tCfg && tCfg.dmtsDelay) ? tCfg.dmtsDelay : 0,
        highContrast: !!state.settings.highContrast,
        fontScale: state.settings.fontScale || 1
    };
}

function describeAdaptationsChanges(prevSnap, curSnap) {
    if (!prevSnap || !curSnap) return [];
    const labels = {
        expressiveProfile: 'Perfil Expressivo',
        latencyMs: 'Latência',
        itiMs: 'ITI',
        holdToSelectMs: 'Hold-to-Select',
        dragMTS: 'Arrastar MTS',
        dragMultiMTS: 'Arrastar Multi-MTS',
        dragCRMTS: 'Arrastar CRMTS',
        opts: 'Nº Alternativas',
        font: 'Tipografia',
        dmtsDelay: 'DMTS',
        highContrast: 'Alto Contraste',
        fontScale: 'Escala de Fonte'
    };
    const diffs = [];
    Object.keys(labels).forEach(k => {
        if (prevSnap[k] !== curSnap[k]) {
            diffs.push(`${labels[k]} (${prevSnap[k]} → ${curSnap[k]})`);
        }
    });
    return diffs;
}

function syncFluencyUnderlineControlInEditor(modId, tCfg) {
    const row = document.getElementById('task-fluency-underline-row');
    const chk = document.getElementById('task-cfg-tracking-underline');
    if (!row || !chk) return;
    const isFluency = (modId === 'E5_1');
    row.style.display = isFluency ? 'flex' : 'none';
    if (isFluency) {
        chk.checked = (tCfg.trackingUnderline !== false);
    }
}

/* Hook seguro para incluir trackingUnderline em openStimuliEditor e saveStimuliEditorChanges */
(function patchTaskEditorForFluencyUnderline() {
    if (typeof openStimuliEditor === 'function' && !openStimuliEditor._v37Patched) {
        const origOpen = openStimuliEditor;
        openStimuliEditor = function (modId) {
            origOpen(modId);
            syncFluencyUnderlineControlInEditor(modId, getTaskConfig(modId));
        };
        openStimuliEditor._v37Patched = true;
    }
    if (typeof saveStimuliEditorChanges === 'function' && !saveStimuliEditorChanges._v37Patched) {
        const origSave = saveStimuliEditorChanges;
        saveStimuliEditorChanges = function () {
            const modId = editorSession.modId;
            const chk = document.getElementById('task-cfg-tracking-underline');
            const underlineVal = chk ? !!chk.checked : true;
            origSave();
            if (modId && state.taskSettings && state.taskSettings[modId]) {
                state.taskSettings[modId].trackingUnderline = underlineVal;
                saveState();
            }
        };
        saveStimuliEditorChanges._v37Patched = true;
    }
})();

function openQuickPeekModal() {
    playSound('click');
    const t = session.trials[session.currentTrialIdx];
    let stimText = '';
    let ansText = '';

    if (t === undefined || t === null) {
        stimText = '-';
        ansText = '-';
    } else if (Array.isArray(t)) {
        stimText = t.join(' | ');
        ansText = t.join(' ');
    } else if (typeof t === 'object') {
        if (t.passage && t.question) {
            stimText = `${t.mode === 'ORAL' ? '[ORAL] ' : '[LEITURA] '}${t.question}`;
            ansText = t.correct || '-';
        } else if (t.text && t.gear) {
            stimText = `Texto Graduado (${t.title || t.gear})`;
            ansText = 'Leitura conectada em 60s (PCPM + Prosódia)';
        } else if (t.word && t.lexCategory) {
            stimText = `${t.word} (${t.lexCategory})`;
            ansText = t.word;
        } else if (t.letter && t.varIdx) {
            stimText = `Fonema ${t.title || t.letter}`;
            ansText = `Emitir ou identificar o som de ${t.letter}`;
        } else if (t.target && t.targetPhoneme) {
            stimText = `Fonema ${t.mode === 'FINAL' ? 'final' : 'inicial'} /${t.targetPhoneme}/`;
            ansText = t.target;
        } else if (t.baseWord && t.result) {
            stimText = `${t.baseWord} sem "${t.removeGrapheme}"`;
            ansText = t.result;
        } else if (t.base && t.target && t.targetLetter) {
            stimText = `${t.base} → trocar posição ${t.slotIdx + 1}`;
            ansText = `${t.target} (letra ${t.targetLetter})`;
        } else if (t.targetWord && t.sentence) {
            stimText = t.sentence;
            ansText = `Palavra-alvo: ${t.targetWord}`;
        } else if (t.target && t.match) {
            stimText = `Alvo: ${t.target}`;
            ansText = `Correto: ${t.match}`;
        } else if (t.target && t.distractor) {
            stimText = `Alvo (${t.contrast || ''}): ${t.target}`;
            ansText = t.target;
        } else if (t.sentence && t.question) {
            stimText = `${t.sentence} — ${t.question}`;
            ansText = t.correct;
        } else if (t.shortSpoken || t.wordsArray) {
            stimText = t.shortSpoken || t.wordsArray.join(' ');
            ansText = (t.wordsArray || []).join(' ');
        } else if (t.intruder && t.fix) {
            stimText = (t.words || []).join(' ');
            ansText = `Intrusa: ${t.intruder} → Correta: ${t.fix}`;
        } else if (t.steps) {
            stimText = 'Sequência de 3 frases';
            ansText = t.steps.join(' / ');
        } else if (Array.isArray(t.words)) {
            stimText = t.words.join(' | ');
            ansText = t.words.join(' ');
        } else {
            stimText = JSON.stringify(t);
            ansText = stimText;
        }
    } else {
        stimText = String(t);
        const syls = extractExplicitSyllables(stimText);
        if (session.eidosMod && session.eidosMod.subType === 'SYL_COUNT') {
            const cnt = getExplicitSyllableCount(stimText);
            ansText = `${getNormalizedWordKey(stimText)} (${cnt} sílabas)`;
        } else if (session.isPreReq) {
            ansText = `${stimText} → ${getCategory(stimText)}`;
        } else {
            ansText = syls.length > 1 ? `${getNormalizedWordKey(stimText)} (${syls.join('-')})` : stimText;
        }
    }

    document.getElementById('peek-stimulus-text').innerText = stimText;
    document.getElementById('peek-answer-text').innerText = ansText;

    // Cartão de Protocolo Rápido (Pacote 6)
    const subType = session.eidosMod ? session.eidosMod.subType : null;
    const proto = (typeof getModuleProtocol === 'function')
        ? getModuleProtocol(session.phase, subType)
        : { verbalSd: '-', allowedPrompts: '-', invalidCriteria: '-' };
    const sdEl = document.getElementById('peek-proto-sd');
    const prEl = document.getElementById('peek-proto-prompts');
    const invEl = document.getElementById('peek-proto-invalid');
    const detEl = document.getElementById('peek-protocol-details');
    if (sdEl) sdEl.innerText = proto.verbalSd || '-';
    if (prEl) prEl.innerText = proto.allowedPrompts || '-';
    if (invEl) invEl.innerText = proto.invalidCriteria || '-';
    if (detEl) detEl.open = false;

    document.getElementById('modal-quick-peek').style.display = 'flex';
}



function hardResetAppCache() {
    closeModals();
    customAlert(
        "Limpar Todo o Cache e Dados?",
        "Isso apagará todo o histórico local, configurações e recarregará o aplicativo limpo.",
        async () => {
            localStorage.clear();
            sessionStorage.clear();
            try {
                if ('caches' in window) {
                    const keys = await caches.keys();
                    await Promise.all(keys.map(k => caches.delete(k)));
                }
                if ('serviceWorker' in navigator) {
                    const regs = await navigator.serviceWorker.getRegistrations();
                    await Promise.all(regs.map(r => r.unregister()));
                }
            } catch (e) {}
            location.reload(true);
        },
        true
    );
}


/* ============================================================================
   ALFAMTS - MOTOR PRINCIPAL (app.js - PARTE 2 DE 3: SEÇÕES 10 A 13)
   GEARS DO SILABÁRIO • SYLBOX HORIZONTAL • DRAG SEM A->C • FUSÃO • EX_TYPO_GEN
   ============================================================================ */

/* ============================================================================
   10. GERADORES DE SÍLABAS POR GEAR, POOLS E GAVETAS DO PALAVRÁRIO
   ============================================================================ */
function generateSyllables(cons) {
    const k = String(cons || '').toUpperCase().trim();
    const gearId = getActiveSyllabaryGearId();

    if (gearId === 'GEAR_2') {
        // Fechadas em R e L (CV, CVV, CVC) + pivôs R e L
        if (k === 'R') return ['BAR', 'POR', 'GAR', 'CAR', 'MAR', 'TOR'];
        if (k === 'L') return ['SOL', 'BAL', 'POL', 'GOL', 'FAL', 'SAL'];
        const rList = vowels.map(v => k + v + 'R');
        const lList = vowels.map(v => k + v + 'L');
        return [...new Set([...rList, ...lList])];
    }

    if (gearId === 'GEAR_3') {
        // Fechadas em M/N e S + pivôs M, N e S
        if (k === 'M') return ['MAN', 'MON', 'MUN', 'BAM', 'TAM', 'CAM'];
        if (k === 'N') return ['DEN', 'PON', 'CIN', 'PEN', 'BAN', 'VEN'];
        if (k === 'S') return ['PAS', 'VES', 'COS', 'FES', 'DIS', 'LAS'];
        const nList = vowels.map(v => k + v + 'N');
        const sList = vowels.map(v => k + v + 'S');
        return [...new Set([...nList, ...sList])];
    }

    if (gearId === 'GEAR_4') {
        // Encontros Inseparáveis (R e L) + pivôs R e L
        if (k === 'R') return ['TRA', 'PRA', 'BRA', 'FRA', 'CRA', 'GRA', 'DRA'];
        if (k === 'L') return ['PLA', 'BLA', 'FLA', 'CLA', 'GLA', 'PLO', 'BLO'];
        let ccvPool = [];
        if (['T', 'D', 'V'].includes(k)) {
            ccvPool = vowels.map(v => k + 'R' + v);
        } else if (['P', 'B', 'F', 'C', 'G'].includes(k)) {
            ccvPool = vowels.map(v => k + 'R' + v).concat(vowels.map(v => k + 'L' + v));
        } else {
            ccvPool = vowels.map(v => k + 'R' + v);
        }
        return [...new Set(ccvPool)];
    }

    // GEAR_1 (Base: CV puro)
    let pool = vowels.map(v => k + v);
    if (k === 'Q') pool = ['QUA', 'QUE', 'QUI', 'QUO'];
    else if (k === 'C') pool = ['CA', 'CO', 'CU'];
    else if (k === 'G') pool = ['GA', 'GO', 'GU'];
    return [...new Set(pool)];
}

function generatePseudoWords() {
    const syls = ['BA','CA','DA','FA','GA','LA','MA','PA','SA','TA','VA','BO','CO','DO','FO','GO','LO','MO','PO','SO','TO','TI','PI','LI','MI'];
    let pseudos = [];
    for (let i = 0; i < 12; i++) {
        let s1 = syls[Math.floor(Math.random() * syls.length)];
        let s2 = syls[Math.floor(Math.random() * syls.length)];
        pseudos.push(s1 + s2);
    }
    return pseudos;
}

function getModuleVariationItems(modId, specificVarKey = null) {
    const activeV = specificVarKey || getActiveVariationForModule(modId);
    const map = getModuleVariationsMap(modId);
    if (map && map[activeV] && map[activeV].length > 0) {
        return [...map[activeV]];
    }
    if (map) {
        const firstKey = Object.keys(map)[0];
        return [...(map[firstKey] || [])];
    }
    return [];
}

function getPhasePool(phaseId, specificVarKey = null) {
    const customMod = (state.customModules || []).find(m => m.id === phaseId);
    if (customMod) {
        const map = getModuleVariationsMap(phaseId);
        const vk = specificVarKey || 1;
        return (map && map[vk]) ? [...map[vk]] : [...(customMod.targets || [])];
    }
    const palDrawer = getEffectivePalavrarioDrawers().find(d => d.id === phaseId);
    if (palDrawer) {
        return getModuleVariationItems(phaseId, specificVarKey);
    }
    const pMod = getEffectivePhonologicalModules().find(m => m.id === phaseId);
    if (pMod) {
        if (pMod.isCheckpoint) {
            return getEffectivePhonologicalModules()
                .filter(m => !m.isCheckpoint && m.setNum === pMod.setNum)
                .map(m => m.title);
        }
        return [pMod.letter];
    }
    const eMod = getEffectiveEidosModules().find(m => m.id === phaseId);
    if (eMod) {
        const activeV = specificVarKey || getActiveVariationForModule(phaseId);
        if ((typeof DEFAULT_MODULE_VARIATIONS !== 'undefined' && DEFAULT_MODULE_VARIATIONS[phaseId]) || phaseId === 'EX_TYPO_GEN') {
            return getModuleVariationItems(phaseId, activeV);
        }
        if (eMod.subType === 'SYM_DISC') return ['A', 'B', 'E', 'M', 'P', 'S'];
        if (eMod.subType === 'MIRROR_GRAPH') return ['b', 'd', 'p', 'q', 'E', 'S'];
        if (eMod.subType === 'VOWELS_PURE') return ['A', 'E', 'I', 'O', 'U'];
        if (eMod.subType === 'VOCAL_ENCOUNTERS') return ['AI', 'EI', 'OI', 'UI', 'AU', 'EU', 'OU', 'ÃO'];
        if (eMod.subType === 'CLASS_VC') return ['F','V','M','N','S','L','P','B','T','D', ...vowels];
        if (eMod.subType === 'RHYME') {
            const rList = RHYME_VARIATIONS[activeV] || RHYME_VARIATIONS[1];
            return rList.map(r => r.target);
        }
        if (eMod.subType === 'ALLITERATION') {
            const aList = ALLIT_VARIATIONS[activeV] || ALLIT_VARIATIONS[1];
            return aList.map(a => a.target);
        }
        if (eMod.subType === 'CLASS_SP') return ['FA','MA','LA','SA','BO','TA', 'BOLA','MALA','FACA','SAPO','BOLO','GATO'];
        if (eMod.subType === 'CLASS_TOTAL_MM') return ['A','E','I','O','U','F','M','L','P','B','FA','MA','LA','BO','BOLA','GATO','MALA','FACA'];
        if (eMod.subType === 'MIN_PAIRS') {
            return MINIMAL_PAIRS_DB.filter(p => !p.var || p.var === activeV).map(p => p.target);
        }
        if (eMod.subType === 'WORDS_EQ') {
            return Object.values(WORD_BANK).filter(w => w.struct === eMod.filterStruct).map(w => w.word);
        }
        if (eMod.subType === 'SYNTACTIC_WH') return ['O menino comeu o bolo na cozinha.', 'A menina chutou a bola no parque.', 'O gato bebeu o leite na sala.'];
        if (eMod.subType === 'NARRATIVE_COHERENCE') {
            return activeV === 2
                ? NARRATIVES_DB.flatMap(n => n.steps)
                : NARRATIVES_DB.map(n => n.intruderSentence.join(' '));
        }
        if (eMod.subType === 'INTRUDER_WORD') return NARRATIVES_DB.map(n => n.intruderSentence.join(' '));
        if (eMod.subType === 'CHRONO_SEQ') return NARRATIVES_DB.flatMap(n => n.steps);
    }
    if (phaseId === 'VOGAIS') return [...vowels];
    if (phaseId === 'ENCONTROS') return [...encounters];
    if (phaseId === 'PSEUDOPALAVRAS') return generatePseudoWords();
    if (phaseId === 'PALAVRAS') {
        let pw = (state.customWords || '').split(',').map(w => w.trim().toUpperCase()).filter(w => w.length > 0);
        return [...new Set(pw)];
    }
    return generateSyllables(phaseId);
}

function getCategory(item) {
    if (vowels.includes(item)) return 'VOGAL';
    if (item.length === 1 && !vowels.includes(item)) return 'CONSOANTE';
    if (WORD_BANK[item] || item.length >= 4) return 'PALAVRA';
    return 'SÍLABA';
}

/* ============================================================================
   11. INICIALIZADOR UNIFICADO: PRÉ-TESTE, OFICINA, FONOLÓGICO, SILABÁRIO,
       PALAVRÁRIO, UNIDADES TEMÁTICAS E MÓDULOS DOS 6 EIXOS (HOTFIX LIMPO)
   ============================================================================ */
function ensureSessionTimerStarted() {
    if (state.settings.timer.enabled) {
        if (state.session.expired) {
            triggerTimeUp();
            return false;
        }
        const cfgMin = state.settings.timer.min || 30;
        if (!state.session.endTime || state.session.configuredMin !== cfgMin) {
            state.session.endTime = Date.now() + (cfgMin * 60000);
            state.session.configuredMin = cfgMin;
            saveState();
        }
        if (!timerInterval) timerInterval = setInterval(checkTimer, 1000);
        checkTimer();
    } else {
        const clock = document.getElementById('header-timer-icon');
        if (clock) clock.style.display = 'none';
    }
    return true;
}

function resetSessionStats(activeCycles, trialCount) {
    return {
        c0: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(0) ? trialCount : 0 },
        c1: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(1) ? trialCount : 0 },
        c2: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(2) ? trialCount : 0 },
        c3: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(3) ? trialCount : 0 },
        c4: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(4) ? trialCount : 0 },
        c5: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(5) ? trialCount : 0 },
        c6: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(6) ? trialCount : 0 }
    };
}

function shouldAutoStartPreTestChain(modId) {
    if (!state || !state.settings || !state.settings.autoEntryProbe) return false;
    const tCfg = getTaskConfig(modId);
    if (tCfg && tCfg.forceProbeMode === 'TRAIN') return false;
    if (tCfg && tCfg.forceProbeMode === 'PROBE') return true;
    const prog = getModuleProgress(modId);
    return !isModuleMasteredStatus(prog.status) && prog.baselineAcc === null && (prog.acquisitionSessions || 0) === 0;
}

function startFastTrackEntryProbe(modId, specificVar = null) {
    closeModals();
    if (specificVar !== null) {
        const prog = getModuleProgress(modId);
        prog.activeVar = specificVar;
        prog.pendingVar = null;
        saveState();
    }
    if (String(modId).startsWith('FA_')) {
        startPhonologicalModelingModule(modId, true);
    } else if (String(modId).startsWith('CUST_')) {
        startCustomStudioModule(modId);
    } else if (String(modId).startsWith('PAL_')) {
        startPalavrarioDrawer(modId, true);
    } else if (isSyllabaryPivotId(modId)) {
        startSyllabaryPivot(modId, true);
    } else if (getEffectiveEidosModules().some(m => m.id === modId)) {
        startEidosModule(modId, true);
    } else {
        startStructuredSyllabary(modId, true);
    }
}

function startCustomStudioModule(modId) {
    const customMod = (state.customModules || []).find(m => m.id === modId);
    if (!customMod || !ensureSessionTimerStarted()) return;

    const targets = shuffleArray(getModuleVariationItems(modId, 1));
    const safeTargets = targets.length > 0 ? targets : [...(customMod.targets || [])];
    if (safeTargets.length === 0) return;

    const totalCycles = Math.max(1, Array.isArray(customMod.cyclesConfig) ? customMod.cyclesConfig.length : 1);
    const candidateCycles = [];
    for (let i = 1; i <= totalCycles; i++) candidateCycles.push(i);
    const activeCycles = filterCyclesByTaskConfig(modId, candidateCycles, false);

    undoSnapshot = null;
    session = {
        phase: modId,
        eidosMod: customMod,
        activeVar: 1,
        activeGear: null,
        isProbeMode: isModuleInProbeMode(modId),
        oneShotProbe: false,
        isFastTrackEntryProbe: false,
        isPreTestChain: false,
        preTestErrorsCount: 0,
        probeGateFailed: false,
        isStructuredSyllabary: false,
        isPalavrarioDrawer: false,
        isPhonemeCheckpoint: false,
        inWarmup: false,
        warmupQueue: [],
        warmupIdx: 0,
        activeReinforcementSchedule: 'BLOCK',
        consecIndepForToken: 0,
        nextVrTarget: 3,
        scheduleTokensEarned: 0,
        crmtsStepStats: null,
        sylData: null,
        phonData: null,
        pool: [...safeTargets],
        trials: [...safeTargets],
        activeCycles,
        currentCycleIdx: 0,
        currentCycle: activeCycles[0],
        isOnlyCycle3: false,
        isPreReq: false,
        currentTrialIdx: 0,
        attemptsOnCurrent: 0,
        currentCrmtsOutcome: null,
        currentRenderedOptions: null,
        isRepeating: false,
        latencies: [],
        itemsLog: [],
        stats: resetSessionStats(activeCycles, safeTargets.length)
    };
    openGame();
    renderTrial();
}

function filterCyclesByTaskConfig(modId, candidateCycles, isSyllabary = false) {
    const stg = getEffectiveStagesForModule(modId, isSyllabary);
    const filtered = candidateCycles.filter(c => {
        const key = `c${c}`;
        if (typeof stg[key] === 'boolean') return stg[key];
        return true;
    });
    return filtered.length > 0 ? filtered : [candidateCycles[0]];
}

function buildE31StepTrials(stepNum, baseWords, activeGearId) {
    const cleanBase = baseWords.map(w => String(w).replace(/-/g, '').trim().toUpperCase());
    if (stepNum === 1 || stepNum === 2) return [...baseWords];
    if (stepNum === 3) return [...cleanBase];
    if (stepNum === 4) {
        const gearNum = Number(String(activeGearId || 'GEAR_1').replace(/\D+/g, '')) || 1;
        const criteria = gearNum === 1
            ? { syllableStructure: ['CV'], regularity: ['REGULAR'], familiarityMax: 2, minSyllables: 2, maxSyllables: 3 }
            : (gearNum <= 3 ? { syllableStructure: ['CVC', 'CVVC'], familiarityMax: 2 } : { syllableStructure: ['CCV', 'CCVC'], familiarityMax: 2 });
        const bankCandidates = (typeof queryWordBank === 'function')
            ? queryWordBank(criteria).map(e => e.word).filter(w => !cleanBase.includes(w))
            : [];
        const novel = shuffleArray(bankCandidates).slice(0, Math.max(5, cleanBase.length));
        return novel.length >= 3 ? novel.slice(0, 5) : ['BULE', 'LATA', 'MOLA', 'TELA', 'FITA'];
    }
    if (stepNum === 5) {
        const gearNum = Number(String(activeGearId || 'GEAR_1').replace(/\D+/g, '')) || 1;
        return (typeof generatePseudowords === 'function')
            ? generatePseudowords({ gear: gearNum, targetPosition: 'MIXED', count: 5 })
            : ['BATO', 'LOME', 'FIPA', 'MADO', 'PULO'];
    }
    if (stepNum === 6) {
        return cleanBase.slice(0, 5).map(w => ({
            targetWord: w,
            sentence: (typeof buildContextSentenceForWord === 'function')
                ? buildContextSentenceForWord(w)
                : `O menino viu ${w.toLowerCase()} na sala.`
        }));
    }
    return [...baseWords];
}

function buildPhonIdTrials(mode = 'INITIAL', count = 5) {
    const valid = Object.values(WORD_BANK).filter(e =>
        e.familiarity <= 2 && e.count >= 2 && e.count <= 3 && Array.isArray(e.phonemes) && e.phonemes.length >= 3
    );
    const chosen = shuffleArray(valid);
    const trials = [];
    const usedTargets = new Set();

    for (let i = 0; i < chosen.length && trials.length < count; i++) {
        const entry = chosen[i];
        const ph = mode === 'FINAL' ? entry.phonemes[entry.phonemes.length - 1] : entry.phonemes[0];
        if (!ph || !PHONEME_TO_AUDIO_KEY[ph] || usedTargets.has(entry.word)) continue;

        const dists = shuffleArray(valid.filter(other => {
            if (other.word === entry.word) return false;
            const otherPh = mode === 'FINAL' ? other.phonemes[other.phonemes.length - 1] : other.phonemes[0];
            return otherPh !== ph;
        })).slice(0, 2).map(d => d.word);

        if (dists.length >= 2) {
            usedTargets.add(entry.word);
            trials.push({ mode, target: entry.word, targetPhoneme: ph, distractors: dists });
        }
    }
    return trials;
}

function startEidosModule(modId, forcePreTest = false) {
    const mod = getEffectiveEidosModules().find(m => m.id === modId);
    if (!mod || !ensureSessionTimerStarted()) return;

    const autoPreTest = forcePreTest || shouldAutoStartPreTestChain(modId);
    const inProbe = autoPreTest || isModuleInProbeMode(modId);
    const activeVar = getActiveVariationForModule(modId);
    const activeGearId = getActiveSyllabaryGearId();

    let pool = getPhasePool(modId, activeVar);
    let trials = [];
    let activeCycles = [1];
    let isPreReq = false;

    if (mod.subType === 'TRACKING') {
        trials = shuffleArray(pool).slice(0, 5);
        activeCycles = [1];
    } else if (mod.subType === 'SYM_DISC' || mod.subType === 'MIRROR_GRAPH') {
        trials = shuffleArray(pool);
        activeCycles = [1];
    } else if (['VOWELS_PURE', 'VOCAL_ENCOUNTERS', 'SYL_RECOG_CV', 'CG_ALL_SOUNDS', 'QU_GU_SOUNDS'].includes(mod.subType)) {
        trials = shuffleArray(pool).slice(0, 6);
        activeCycles = autoPreTest ? [3] : (inProbe ? [3, 2] : filterCyclesByTaskConfig(modId, [1, 2, 3]));
    } else if (mod.subType === 'WORD_IDENT_MM') {
        const w = shuffleArray(pool).slice(0, 6);
        trials = [w.slice(0, 3), w.slice(3, 6)].filter(g => g.length > 0);
        activeCycles = inProbe ? [2] : filterCyclesByTaskConfig(modId, [1, 2]);
    } else if (mod.subType === 'EQUIV_4STEPS_MM') {
        const w = shuffleArray(pool).slice(0, 6);
        trials = [w.slice(0, 3), w.slice(3, 6)].filter(g => g.length > 0);
        activeCycles = inProbe ? [3, 4, 5, 6] : filterCyclesByTaskConfig(modId, [1, 2]);
    } else if (mod.subType === 'SYL_BUILD_SLIDER') {
        trials = shuffleArray(pool).slice(0, 6);
        activeCycles = autoPreTest ? [3] : (inProbe ? [3, 2] : filterCyclesByTaskConfig(modId, [1, 2, 3]));
    } else if (mod.subType === 'SYL_WORD_BUILD') {
        const baseWords = shuffleArray(pool).slice(0, 5);
        pool = [...baseWords];
        activeCycles = inProbe ? [3, 4, 5] : filterCyclesByTaskConfig(modId, [1, 2, 3, 4, 5, 6]);
        trials = buildE31StepTrials(activeCycles[0], baseWords, activeGearId);
    } else if (mod.subType === 'PHON_ID') {
        activeCycles = inProbe ? [1, 2] : filterCyclesByTaskConfig(modId, [1, 2]);
        trials = buildPhonIdTrials(activeCycles[0] === 2 ? 'FINAL' : 'INITIAL', 5);
        pool = trials.map(t => t.target);
    } else if (mod.subType === 'PHON_SYNTH') {
        trials = shuffleArray(pool).slice(0, 5);
        activeCycles = inProbe ? [2] : filterCyclesByTaskConfig(modId, [1, 2]);
    } else if (mod.subType === 'ELKONIN_BOXES') {
        const cleanElkonin = pool.filter(w => {
            const k = getNormalizedWordKey(w);
            const e = WORD_BANK[k];
            const g = (typeof extractGraphemeUnits === 'function') ? extractGraphemeUnits(k) : [];
            return e && Array.isArray(e.phonemes) && g.length === e.phonemes.length;
        });
        trials = shuffleArray(cleanElkonin.length >= 3 ? cleanElkonin : ['BOLA', 'GATO', 'SAPO', 'MALA', 'PATO']).slice(0, 5);
        activeCycles = inProbe ? [2] : filterCyclesByTaskConfig(modId, [1, 2]);
    } else if (mod.subType === 'PHON_OMISSION') {
        const omList = (typeof PHONEME_OMISSION_BANK !== 'undefined')
            ? PHONEME_OMISSION_BANK.filter(x => x.var === activeVar)
            : [];
        trials = shuffleArray(omList.length > 0 ? omList : PHONEME_OMISSION_BANK).slice(0, 5);
        pool = trials.map(t => t.result);
        activeCycles = inProbe ? [2] : filterCyclesByTaskConfig(modId, [1, 2]);
    } else if (mod.subType === 'WORD_FORMER') {
        const wfList = (typeof WORD_FORMER_CHAINS !== 'undefined')
            ? WORD_FORMER_CHAINS.filter(x => x.var === activeVar)
            : [];
        trials = [...(wfList.length > 0 ? wfList : WORD_FORMER_CHAINS)].slice(0, 5);
        pool = trials.map(t => t.target);
        activeCycles = [1];
    } else if (mod.subType === 'WORD_SPACE') {
        trials = shuffleArray(pool).slice(0, 4);
        activeCycles = inProbe ? [2] : filterCyclesByTaskConfig(modId, [1, 2]);
    } else if (mod.subType === 'TYPO_GEN_MM') {
        const safePool = pool.length >= 3 ? shuffleArray(pool) : ['BOLA', 'GATO', 'MALA', 'SAPO', 'FACA', 'BOLO'];
        trials = [
            { words: safePool.slice(0, 3), pairMode: 'UPPER_CURSIVE' },
            { words: shuffleArray(safePool).slice(0, 3), pairMode: 'LOWER_CURSIVE' },
            { words: shuffleArray(safePool).slice(0, 3), pairMode: 'CURSIVE_UPPER' }
        ];
        activeCycles = [1];
    } else if (['FADEOUT_COLOR_MM', 'CASE_GEN_MM', 'FIG_WORD_MM', 'SEMANTIC_CAT_MM'].includes(mod.subType)) {
        const w = shuffleArray(pool).slice(0, 6);
        trials = [w.slice(0, 3), w.slice(3, 6)].filter(g => g.length > 0);
        activeCycles = [1];
    } else if (mod.subType === 'RECOMB_STT') {
        trials = shuffleArray(pool).slice(0, 6);
        activeCycles = [3];
    } else if (mod.subType === 'SENTENCE_BUILD') {
        trials = shuffleArray(pool).slice(0, 5).map(s => {
            const clean = String(s).replace(/[.!?]/g, '').trim().toUpperCase();
            return { shortSpoken: clean, wordsArray: clean.split(/\s+/) };
        });
        activeCycles = [1];
    } else if (['COPY_CRMTS', 'DICT_CRMTS', 'SPRINT_3S', 'SYNTACTIC_GROUP', 'SYL_COUNT'].includes(mod.subType)) {
        trials = shuffleArray(pool).slice(0, mod.subType === 'SPRINT_3S' ? 8 : 5);
        activeCycles = [1];
    } else if (mod.subType === 'SYNTACTIC_WH') {
        trials = [];
        for (let i = 0; i < 5; i++) trials.push(generateLogicalSentenceTrial());
        activeCycles = [1];
    } else if (mod.subType === 'NARRATIVE_COHERENCE') {
        if (activeVar === 2) {
            trials = NARRATIVES_DB.map(n => ({ steps: n.steps }));
        } else {
            trials = NARRATIVES_DB.map(n => ({
                words: n.intruderSentence,
                intruder: n.intruderWord,
                fix: n.correctReplacement,
                distractors: n.distractorReplacements || ['PEDRA', 'JANELA']
            }));
        }
        activeCycles = [1];
    } else if (mod.subType === 'CLASS_VC' || mod.subType === 'CLASS_SP') {
        isPreReq = true;
        trials = shuffleArray(pool).slice(0, 8);
        activeCycles = inProbe ? [2] : filterCyclesByTaskConfig(modId, [1, 2]);
    } else if (mod.subType === 'RHYME') {
        trials = shuffleArray(RHYME_VARIATIONS[activeVar] || RHYME_VARIATIONS[1]).slice(0, 5);
        activeCycles = [1];
    } else if (mod.subType === 'ALLITERATION') {
        trials = shuffleArray(ALLIT_VARIATIONS[activeVar] || ALLIT_VARIATIONS[1]).slice(0, 5);
        activeCycles = [1];
    } else if (mod.subType === 'MIN_PAIRS') {
        const mp = MINIMAL_PAIRS_DB.filter(p => !p.var || p.var === activeVar);
        trials = shuffleArray(mp.length > 0 ? mp : MINIMAL_PAIRS_DB).slice(0, 5);
        activeCycles = [1];
    } else if (mod.subType === 'CLASS_TOTAL_MM') {
        trials = [1, 2, 3, 4];
        activeCycles = [1];
    } else if (mod.subType === 'WORDS_EQ') {
        trials = shuffleArray(pool).slice(0, 5);
        const allHaveIcons = trials.every(w => hasValidVisualRepresentation(w));
        if (autoPreTest) activeCycles = [3];
        else if (inProbe) activeCycles = allHaveIcons ? [4, 5, 3, 2] : [3, 2];
        else activeCycles = filterCyclesByTaskConfig(modId, allHaveIcons ? [1, 2, 3, 4, 5] : [1, 2, 3]);
    } else {
        trials = shuffleArray(pool).slice(0, 5);
        activeCycles = [1];
    }

    undoSnapshot = null;
    session = {
        phase: modId,
        eidosMod: mod,
        activeVar,
        activeGear: activeGearId,
        isProbeMode: inProbe,
        oneShotProbe: false,
        isFastTrackEntryProbe: autoPreTest,
        isPreTestChain: autoPreTest,
        preTestErrorsCount: 0,
        probeGateFailed: false,
        isStructuredSyllabary: false,
        isPalavrarioDrawer: false,
        isPhonemeCheckpoint: false,
        inWarmup: false,
        warmupQueue: [],
        warmupIdx: 0,
        activeReinforcementSchedule: 'BLOCK',
        consecIndepForToken: 0,
        nextVrTarget: 3,
        scheduleTokensEarned: 0,
        crmtsStepStats: (mod.subType === 'SYL_WORD_BUILD') ? { 1: { i: 0, t: 0 }, 2: { i: 0, t: 0 }, 3: { i: 0, t: 0 }, 4: { i: 0, t: 0 }, 5: { i: 0, t: 0 }, 6: { i: 0, t: 0 } } : null,
        sylData: null,
        phonData: null,
        pool,
        trials,
        activeCycles,
        currentCycleIdx: 0,
        currentCycle: activeCycles[0],
        isOnlyCycle3: (mod.subType === 'RECOMB_STT'),
        isPreReq,
        currentTrialIdx: 0,
        attemptsOnCurrent: 0,
        currentCrmtsOutcome: null,
        currentRenderedOptions: null,
        isRepeating: false,
        latencies: [],
        itemsLog: [],
        stats: resetSessionStats(activeCycles, trials.length)
    };
    openGame();
    renderTrial();
}

/* MOTOR DE GAVETAS DO PALAVRÁRIO (3 ETAPAS PADRÃO + DEGRAUS 4–6 OPCIONAIS) */
function startPalavrarioDrawer(drawerId, forcePreTest = false) {
    const drawer = getEffectivePalavrarioDrawers().find(d => d.id === drawerId);
    if (!drawer || !ensureSessionTimerStarted()) return;

    const autoPreTest = forcePreTest || shouldAutoStartPreTestChain(drawerId);
    const inProbe = autoPreTest || isModuleInProbeMode(drawerId);
    const activeVar = getActiveVariationForModule(drawerId);
    const words = shuffleArray(getModuleVariationItems(drawerId, activeVar)).slice(0, 6);
    const groups3x3 = [words.slice(0, 3), words.slice(3, 6)].filter(g => g.length > 0);
    const activeGearId = getActiveSyllabaryGearId();

    const activeCycles = autoPreTest
        ? [5]
        : (inProbe ? [3, 4, 5, 6] : filterCyclesByTaskConfig(drawerId, [1, 2, 3, 4, 5, 6]));
    const firstCycle = activeCycles[0];

    let initialTrials = groups3x3;
    if (!inProbe && firstCycle === 2) initialTrials = [...words];
    else if (!inProbe && firstCycle >= 4) initialTrials = buildE31StepTrials(firstCycle, words, activeGearId);

    undoSnapshot = null;
    session = {
        phase: drawerId,
        eidosMod: {
            id: drawerId,
            code: drawer.code,
            axis: 'EIXO_PALAVRAS',
            title: drawer.title,
            desc: drawer.desc,
            engine: 'PALAVRARIO_ENGINE',
            subType: inProbe ? 'EQUIV_4STEPS_MM' : 'PALAVRARIO_TRAIN'
        },
        activeVar,
        activeGear: activeGearId,
        isProbeMode: inProbe,
        oneShotProbe: false,
        isFastTrackEntryProbe: autoPreTest,
        isPreTestChain: autoPreTest,
        preTestErrorsCount: 0,
        probeGateFailed: false,
        isStructuredSyllabary: false,
        isPalavrarioDrawer: true,
        isPhonemeCheckpoint: false,
        inWarmup: false,
        warmupQueue: [],
        warmupIdx: 0,
        activeReinforcementSchedule: 'BLOCK',
        consecIndepForToken: 0,
        nextVrTarget: 3,
        scheduleTokensEarned: 0,
        crmtsStepStats: { 1: { i: 0, t: 0 }, 2: { i: 0, t: 0 }, 3: { i: 0, t: 0 }, 4: { i: 0, t: 0 }, 5: { i: 0, t: 0 }, 6: { i: 0, t: 0 } },
        sylData: { words, groups: groups3x3 },
        phonData: null,
        pool: [...words],
        trials: initialTrials,
        activeCycles,
        currentCycleIdx: 0,
        currentCycle: firstCycle,
        isOnlyCycle3: false,
        isPreReq: false,
        currentTrialIdx: 0,
        attemptsOnCurrent: 0,
        currentCrmtsOutcome: null,
        currentRenderedOptions: null,
        isRepeating: false,
        latencies: [],
        itemsLog: [],
        stats: inProbe
            ? resetSessionStats(activeCycles, initialTrials.length)
            : {
                c0: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
                c1: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(1) ? groups3x3.length : 0 },
                c2: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(2) ? words.length : 0 },
                c3: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(3) ? groups3x3.length : 0 },
                c4: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(4) ? 5 : 0 },
                c5: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(5) ? 5 : 0 },
                c6: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(6) ? 5 : 0 }
            }
    };
    openGame();
    renderTrial();
}

/* MOTOR ESTRUTURADO DO SILABÁRIO CUMULATIVO POR GEAR (GEARS 1 A 4) */
function startStructuredSyllabary(phaseId, forcePreTest = false) {
    if (phaseId === 'PALAVRAS') {
        document.getElementById('custom-words-input').value = state.customWords || '';
        checkWordsInput();
        document.getElementById('modal-words').style.display = 'flex';
        return;
    }
    if (!ensureSessionTimerStarted()) return;

    const isBaseVocal = (phaseId === 'VOGAIS' || phaseId === 'ENCONTROS');
    const isPseudo = (phaseId === 'PSEUDOPALAVRAS');
    const autoPreTest = forcePreTest || (!isBaseVocal && !isPseudo && shouldAutoStartPreTestChain(phaseId));
    const inProbe = autoPreTest || isModuleInProbeMode(phaseId);
    const activeGearId = getActiveSyllabaryGearId();
    const activeGearObj = getActiveSyllabaryGearObj();

    if (isBaseVocal || isPseudo) {
        const pool = getPhasePool(phaseId);
        const targets = shuffleArray(pool).slice(0, isPseudo ? 10 : 5);
        const baseCycles = isPseudo ? [3] : (inProbe ? [3, 2] : [1, 2, 3]);
        const activeCycles = isPseudo ? [3] : filterCyclesByTaskConfig(phaseId, baseCycles, true);

        undoSnapshot = null;
        session = {
            phase: phaseId,
            eidosMod: null,
            activeVar: 1,
            activeGear: isBaseVocal ? activeGearId : null,
            isProbeMode: inProbe,
            oneShotProbe: false,
            isFastTrackEntryProbe: false,
            isPreTestChain: false,
            preTestErrorsCount: 0,
            probeGateFailed: false,
            isStructuredSyllabary: false,
            isPalavrarioDrawer: false,
            isPhonemeCheckpoint: false,
            inWarmup: false,
            warmupQueue: [],
            warmupIdx: 0,
            activeReinforcementSchedule: 'BLOCK',
            consecIndepForToken: 0,
            nextVrTarget: 3,
            scheduleTokensEarned: 0,
            crmtsStepStats: null,
            sylData: null,
            phonData: null,
            pool,
            trials: targets,
            activeCycles,
            currentCycleIdx: 0,
            currentCycle: activeCycles[0],
            isOnlyCycle3: isPseudo,
            isPreReq: false,
            currentTrialIdx: 0,
            attemptsOnCurrent: 0,
            currentCrmtsOutcome: null,
            currentRenderedOptions: null,
            isRepeating: false,
            latencies: [],
            itemsLog: [],
            stats: resetSessionStats(activeCycles, targets.length)
        };
        openGame();
        renderTrial();
        return;
    }

    const activeVar = getActiveVariationForModule(phaseId);
    const familySyllables = shuffleArray(generateSyllables(phaseId)).slice(0, 6);
    const cumulativeWords = shuffleArray(getCumulativeWordsForSyllableFamily(phaseId, activeVar)).slice(0, 6);
    const candidateCycles = inProbe ? [4] : [1, 2, 3, 4];
    const activeCycles = inProbe ? [4] : filterCyclesByTaskConfig(phaseId, candidateCycles, true);

    const firstCycle = activeCycles[0];
    const initialTrials = (firstCycle === 1)
        ? [...familySyllables]
        : (firstCycle === 3 ? [cumulativeWords.slice(0, 3), cumulativeWords.slice(3, 6)].filter(g => g.length > 0) : [...cumulativeWords]);

    undoSnapshot = null;
    session = {
        phase: phaseId,
        eidosMod: null,
        activeVar,
        activeGear: activeGearId,
        isProbeMode: inProbe,
        oneShotProbe: false,
        isFastTrackEntryProbe: autoPreTest,
        isPreTestChain: autoPreTest,
        preTestErrorsCount: 0,
        probeGateFailed: false,
        isStructuredSyllabary: true,
        isPalavrarioDrawer: false,
        isPhonemeCheckpoint: false,
        inWarmup: false,
        warmupQueue: [],
        warmupIdx: 0,
        activeReinforcementSchedule: 'BLOCK',
        consecIndepForToken: 0,
        nextVrTarget: 3,
        scheduleTokensEarned: 0,
        crmtsStepStats: null,
        sylData: {
            consonant: phaseId,
            gearId: activeGearId,
            gearShort: activeGearObj.shortLabel || 'Gear 1',
            syllables: familySyllables,
            words: cumulativeWords
        },
        phonData: null,
        pool: [...familySyllables, ...cumulativeWords],
        trials: initialTrials,
        activeCycles,
        currentCycleIdx: 0,
        currentCycle: firstCycle,
        isOnlyCycle3: false,
        isPreReq: false,
        currentTrialIdx: 0,
        attemptsOnCurrent: 0,
        currentCrmtsOutcome: null,
        currentRenderedOptions: null,
        isRepeating: false,
        latencies: [],
        itemsLog: [],
        stats: {
            c0: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
            c1: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(1) ? familySyllables.length : 0 },
            c2: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(2) ? cumulativeWords.length : 0 },
            c3: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(3) ? Math.max(1, [cumulativeWords.slice(0, 3), cumulativeWords.slice(3, 6)].filter(g => g.length > 0).length) : 0 },
            c4: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(4) ? cumulativeWords.length : 0 },
            c5: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
            c6: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 }
        }
    };
    openGame();
    renderTrial();
}

const startLegacyGame = startStructuredSyllabary;

/* PIVÔS DE REVISÃO CUMULATIVA DO SILABÁRIO */
function startSyllabaryPivot(pivotId, forceProbe = false) {
    const piv = getEffectiveSyllabaryPivots()[pivotId];
    if (!piv || !ensureSessionTimerStarted()) return;

    const inProbe = forceProbe || isModuleInProbeMode(pivotId);
    const wordsPool = shuffleArray(getCumulativeWordsForSyllableFamily(pivotId)).slice(0, 6);
    const groups3x3 = [wordsPool.slice(0, 3), wordsPool.slice(3, 6)].filter(g => g.length > 0);
    const activeCycles = inProbe ? [4] : [3, 4];
    const firstCycle = activeCycles[0];

    undoSnapshot = null;
    session = {
        phase: piv.id,
        eidosMod: null,
        activeVar: 1,
        activeGear: piv.gear || getActiveSyllabaryGearId(),
        isProbeMode: inProbe,
        oneShotProbe: false,
        isFastTrackEntryProbe: false,
        isPreTestChain: false,
        preTestErrorsCount: 0,
        probeGateFailed: false,
        isStructuredSyllabary: true,
        isPalavrarioDrawer: false,
        isPhonemeCheckpoint: false,
        inWarmup: false,
        warmupQueue: [],
        warmupIdx: 0,
        activeReinforcementSchedule: 'BLOCK',
        consecIndepForToken: 0,
        nextVrTarget: 3,
        scheduleTokensEarned: 0,
        crmtsStepStats: null,
        sylData: {
            consonant: piv.title,
            gearId: piv.gear || getActiveSyllabaryGearId(),
            gearShort: piv.title,
            syllables: [],
            words: wordsPool
        },
        phonData: null,
        pool: wordsPool,
        trials: firstCycle === 3 ? groups3x3 : [...wordsPool],
        activeCycles,
        currentCycleIdx: 0,
        currentCycle: firstCycle,
        isOnlyCycle3: false,
        isPreReq: false,
        currentTrialIdx: 0,
        attemptsOnCurrent: 0,
        currentCrmtsOutcome: null,
        currentRenderedOptions: null,
        isRepeating: false,
        latencies: [],
        itemsLog: [],
        stats: {
            c0: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
            c1: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
            c2: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
            c3: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(3) ? groups3x3.length : 0 },
            c4: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(4) ? wordsPool.length : 0 },
            c5: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
            c6: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 }
        }
    };
    openGame();
    renderTrial();
}

/* UNIDADES TEMÁTICAS ESCOLARES (EIXO 6) */
function startThematicUnit(unitId) {
    const unit = getEffectiveThematicUnits().find(t => t.id === unitId);
    if (!unit || !ensureSessionTimerStarted()) return;

    const isEquivRoute = (state.entryRoute === 'EQUIVALENCIA');
    let pool = Array.isArray(unit.words) && unit.words.length > 0 ? [...unit.words] : [];
    if (pool.length === 0 && typeof queryWordBank === 'function') {
        const criteria = {};
        if (Array.isArray(unit.categories) && unit.categories.length > 0) criteria.cat = unit.categories;
        if (Array.isArray(unit.subCategories) && unit.subCategories.length > 0) criteria.subCat = unit.subCategories;
        if (!isEquivRoute) criteria.regularity = ['REGULAR', 'CONTEXTUAL'];
        pool = queryWordBank(criteria).map(w => w.word);
    }
    const targets = shuffleArray(pool).slice(0, 6);
    if (targets.length === 0) return;

    const activeCycles = isEquivRoute ? [4, 5] : [1, 2, 3];

    undoSnapshot = null;
    session = {
        phase: unit.id,
        eidosMod: {
            id: unit.id,
            code: unit.code || 'TEMA',
            axis: 'EIXO_OFICINA',
            title: unit.title,
            desc: unit.desc || '',
            engine: 'THEMATIC_UNIT',
            subType: 'WORDS_EQ'
        },
        activeVar: 1,
        activeGear: null,
        isProbeMode: isModuleInProbeMode(unit.id),
        oneShotProbe: false,
        isFastTrackEntryProbe: false,
        isPreTestChain: false,
        preTestErrorsCount: 0,
        probeGateFailed: false,
        isStructuredSyllabary: false,
        isPalavrarioDrawer: false,
        isPhonemeCheckpoint: false,
        inWarmup: false,
        warmupQueue: [],
        warmupIdx: 0,
        activeReinforcementSchedule: 'BLOCK',
        consecIndepForToken: 0,
        nextVrTarget: 3,
        scheduleTokensEarned: 0,
        crmtsStepStats: null,
        sylData: null,
        phonData: null,
        pool: targets,
        trials: targets,
        activeCycles,
        currentCycleIdx: 0,
        currentCycle: activeCycles[0],
        isOnlyCycle3: false,
        isPreReq: false,
        currentTrialIdx: 0,
        attemptsOnCurrent: 0,
        currentCrmtsOutcome: null,
        currentRenderedOptions: null,
        isRepeating: false,
        latencies: [],
        itemsLog: [],
        stats: resetSessionStats(activeCycles, targets.length)
    };
    openGame();
    renderTrial();
}

/* MOTOR DE AQUECIMENTO PRÉ-BLOCO (isWarmup: true) E ESQUEMA CRF -> FR -> VR */
function collectConsolidatedWarmupWords(excludeModId) {
    const candidates = new Set();
    Object.keys(state.moduleProgress || {}).forEach(mId => {
        if (mId === excludeModId) return;
        const p = state.moduleProgress[mId];
        if (!p || !isModuleMasteredStatus(p.status)) return;
        const pool = getPhasePool(mId) || [];
        pool.forEach(item => {
            if (typeof item !== 'string') return;
            const clean = getNormalizedWordKey(item);
            if (clean && !clean.includes(' ') && clean.length >= 2 && clean.length <= 10) {
                candidates.add(clean);
            }
        });
    });
    return shuffleArray(Array.from(candidates)).slice(0, 3);
}

function resolveSessionReinforcementSchedule(modId) {
    const rules = state.tokens && state.tokens.rules;
    if (!rules || !rules.enabled) return 'BLOCK';
    const cfg = rules.schedule || 'AUTO';
    if (cfg !== 'AUTO') return cfg;

    const prog = getModuleProgress(modId);
    if (isModuleMasteredStatus(prog.status)) return 'VR';
    if ((prog.streak || 0) >= 1) return 'FR';
    return 'CRF';
}

function rollNextVrTarget() {
    const range = (state.tokens && state.tokens.rules && Array.isArray(state.tokens.rules.vrRange))
        ? state.tokens.rules.vrRange
        : [2, 4];
    const min = Math.max(2, parseInt(range[0], 10) || 2);
    const max = Math.max(min, parseInt(range[1], 10) || 4);
    return min + Math.floor(Math.random() * (max - min + 1));
}

function prepareSessionWarmupAndReinforcement() {
    if (!session) return;

    const isEvalOnly = !!(session.isProbeMode || session.isPreTestChain || session.isFastTrackEntryProbe || session.isPhonemeCheckpoint);
    session.activeReinforcementSchedule = isEvalOnly ? 'BLOCK' : resolveSessionReinforcementSchedule(session.phase);
    session.consecIndepForToken = 0;
    session.nextVrTarget = rollNextVrTarget();
    session.scheduleTokensEarned = 0;

    session.inWarmup = false;
    session.warmupQueue = [];
    session.warmupIdx = 0;

    if (!isEvalOnly && !session.isRepeating && state.settings && state.settings.warmupEnabled !== false) {
        const warmupWords = collectConsolidatedWarmupWords(session.phase);
        if (warmupWords.length >= 3) {
            session.warmupQueue = warmupWords;
            session.inWarmup = true;
        }
    }
}

function pulseMicroTokenHUD() {
    updateTokenBalanceUI();
    const badge = document.getElementById('game-token-float-badge');
    if (badge) {
        badge.classList.remove('show');
        void badge.offsetWidth;
        badge.classList.add('show');
        setTimeout(() => badge.classList.remove('show'), 650);
    }
}

function evaluateTrialReinforcement(outcomeCode) {
    if (!session || session.inWarmup || session.isRepeating) return;
    const sched = session.activeReinforcementSchedule || 'BLOCK';
    if (sched === 'BLOCK') return;
    if (!state.tokens || !state.tokens.rules || !state.tokens.rules.enabled) return;

    const grantMicroToken = () => {
        state.tokens.balance = (state.tokens.balance || 0) + 1;
        state.tokens.totalEarned = (state.tokens.totalEarned || 0) + 1;
        session.scheduleTokensEarned = (session.scheduleTokensEarned || 0) + 1;
        pulseMicroTokenHUD();
    };

    if (outcomeCode !== 'I') {
        if (sched === 'FR') session.consecIndepForToken = 0;
        return;
    }

    if (sched === 'CRF') {
        grantMicroToken();
        return;
    }

    session.consecIndepForToken = (session.consecIndepForToken || 0) + 1;
    if (sched === 'FR') {
        const ratio = Math.max(2, parseInt(state.tokens.rules.frRatio, 10) || 3);
        if (session.consecIndepForToken >= ratio) {
            session.consecIndepForToken = 0;
            grantMicroToken();
        }
    } else if (sched === 'VR') {
        if (session.consecIndepForToken >= (session.nextVrTarget || 3)) {
            session.consecIndepForToken = 0;
            session.nextVrTarget = rollNextVrTarget();
            grantMicroToken();
        }
    }
}

/* MOTOR DO ALFABETO FONOLÓGICO: CICLO 0 ISOLADO + 5 CICLOS + CHECK-POINT */
function startPhonologicalModelingModule(modId, forceColdProbe = false) {
    if (!ensureSessionTimerStarted()) return;

    const chkSet = getPhonemeSetsCatalog().find(s => s.id === modId);
    if (chkSet) {
        startPhonemeSetCheckpoint(chkSet);
        return;
    }

    const allPhon = getEffectivePhonologicalModules().filter(m => !m.isCheckpoint);
    const pm = allPhon.find(m => m.id === modId);
    if (!pm) return;

    const isConsonant = !vowels.includes(pm.letter.toUpperCase());
    const pmIdx = allPhon.findIndex(m => m.id === modId);
    const priorPhonemes = allPhon.slice(0, Math.max(0, pmIdx));
    const overlearningSample = shuffleArray(priorPhonemes.length > 0 ? priorPhonemes : []).slice(0, 3);
    const distractorsPool = shuffleArray(allPhon.filter(m => m.letter !== pm.letter)).slice(0, 6);

    const vowelsSet = getPhonemeSetsCatalog()[0];
    const vowelsMastered = vowelsSet && vowelsSet.members.every(vId => {
        const p = getModuleProgress(vId);
        return p.streak > 0 || isModuleMasteredStatus(p.status);
    });

    const stg = getEffectiveStagesForModule(modId, false);
    const activeCycles = [];
    if (stg.c1 !== false) { activeCycles.push(0); activeCycles.push(1); }
    if (stg.c2 !== false) activeCycles.push(2);
    if (stg.c3 !== false) activeCycles.push(3);
    if (stg.c4 !== false) {
        if (overlearningSample.length > 0) activeCycles.push(4);
        if (isConsonant && (vowelsMastered || pmIdx >= 5)) activeCycles.push(5);
    }
    if (activeCycles.length === 0) activeCycles.push(1);

    const modDescriptor = {
        id: pm.id,
        code: 'FON',
        axis: 'EIXO_FONEMAS',
        title: pm.title,
        desc: pm.desc,
        engine: 'PHON_MODEL',
        subType: 'PHON_MODELING',
        letter: pm.letter,
        varIdx: pm.varIdx,
        isAudioModel: true
    };

    const firstCycle = activeCycles[0];
    const initialTrials = getPhonemeCycleTrials(pm, firstCycle, overlearningSample);

    undoSnapshot = null;
    session = {
        phase: pm.id,
        eidosMod: modDescriptor,
        activeVar: 1,
        activeGear: null,
        isProbeMode: forceColdProbe,
        oneShotProbe: false,
        isFastTrackEntryProbe: forceColdProbe,
        isPreTestChain: false,
        preTestErrorsCount: 0,
        probeGateFailed: false,
        isStructuredSyllabary: false,
        isPalavrarioDrawer: false,
        isPhonemeCheckpoint: false,
        inWarmup: false,
        warmupQueue: [],
        warmupIdx: 0,
        activeReinforcementSchedule: 'BLOCK',
        consecIndepForToken: 0,
        nextVrTarget: 3,
        scheduleTokensEarned: 0,
        crmtsStepStats: null,
        sylData: null,
        phonData: {
            targetPhoneme: pm,
            overlearningList: overlearningSample,
            distractors: distractorsPool,
            failedInCheckpoint: []
        },
        pool: allPhon.map(m => m.letter),
        trials: initialTrials,
        activeCycles,
        currentCycleIdx: 0,
        currentCycle: firstCycle,
        isOnlyCycle3: false,
        isPreReq: false,
        currentTrialIdx: 0,
        attemptsOnCurrent: 0,
        currentCrmtsOutcome: null,
        currentRenderedOptions: null,
        isRepeating: false,
        latencies: [],
        itemsLog: [],
        stats: {
            c0: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
            c1: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(1) ? 1 : 0 },
            c2: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(2) ? 2 : 0 },
            c3: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(3) ? 1 : 0 },
            c4: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(4) ? overlearningSample.length : 0 },
            c5: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(5) ? 5 : 0 },
            c6: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 }
        }
    };
    openGame();
    renderTrial();
}

function getPhonemeCycleTrials(pm, cycleNum, overlearningSample) {
    if (cycleNum === 0 || cycleNum === 1 || cycleNum === 3) {
        return [{ letter: pm.letter, varIdx: pm.varIdx, title: pm.title, id: pm.id }];
    }
    if (cycleNum === 2) {
        return [
            { letter: pm.letter, varIdx: pm.varIdx, title: pm.title, discMode: 'MOUTH' },
            { letter: pm.letter, varIdx: pm.varIdx, title: pm.title, discMode: 'LETTER' }
        ];
    }
    if (cycleNum === 4) {
        return overlearningSample.map(item => ({
            letter: item.letter,
            varIdx: item.varIdx,
            title: item.title,
            id: item.id
        }));
    }
    if (cycleNum === 5) {
        const cons = pm.letter.toUpperCase();
        return vowels.map(v => `${cons}${v}`); } return [{ letter: pm.letter, varIdx: pm.varIdx, title: pm.title, id: pm.id }]; }  function startPhonemeSetCheckpoint(chkSetOrId) { const chkSet = (typeof chkSetOrId === 'string') ? getPhonemeSetsCatalog().find(s => s.id === chkSetOrId) : chkSetOrId; if (!chkSet) return;  const allPhon = getEffectivePhonologicalModules().filter(m => !m.isCheckpoint); const currentSetItems = chkSet.members.map(id => allPhon.find(m => m.id === id)).filter(Boolean); const priorSetsMembers = getPhonemeSetsCatalog() .filter(s => s.setNum < chkSet.setNum) .flatMap(s => s.members) .map(id => allPhon.find(m => m.id === id)) .filter(Boolean);  const maintenanceCount = Math.max(0, Math.ceil(priorSetsMembers.length * 0.2)); const maintenanceSample = shuffleArray(priorSetsMembers).slice(0, maintenanceCount); const fullProbeBattery = shuffleArray([...currentSetItems, ...maintenanceSample]);  const modDescriptor = { id: chkSet.id, code: `CONJ ${chkSet.setNum}`,
        axis: 'EIXO_FONEMAS',
        title: chkSet.title,
        desc: 'Sondagem mista de retenção dos fonemas do conjunto.',
        engine: 'PHON_MODEL',
        subType: 'PHON_CHECKPOINT',
        setNum: chkSet.setNum,
        isAudioModel: false
    };

    undoSnapshot = null;
    session = {
        phase: chkSet.id,
        eidosMod: modDescriptor,
        activeVar: 1,
        activeGear: null,
        isProbeMode: true,
        oneShotProbe: false,
        isFastTrackEntryProbe: false,
        isPreTestChain: false,
        preTestErrorsCount: 0,
        probeGateFailed: false,
        isStructuredSyllabary: false,
        isPalavrarioDrawer: false,
        isPhonemeCheckpoint: true,
        inWarmup: false,
        warmupQueue: [],
        warmupIdx: 0,
        activeReinforcementSchedule: 'BLOCK',
        consecIndepForToken: 0,
        nextVrTarget: 3,
        scheduleTokensEarned: 0,
        crmtsStepStats: null,
        sylData: null,
        phonData: { setObj: chkSet, failedPhonemes: [], isRetrainingErrors: false },
        pool: fullProbeBattery.map(m => m.letter),
        trials: fullProbeBattery,
        activeCycles: [1],
        currentCycleIdx: 0,
        currentCycle: 1,
        isOnlyCycle3: false,
        isPreReq: false,
        currentTrialIdx: 0,
        attemptsOnCurrent: 0,
        currentCrmtsOutcome: null,
        currentRenderedOptions: null,
        isRepeating: false,
        latencies: [],
        itemsLog: [],
        stats: resetSessionStats([1], fullProbeBattery.length)
    };
    openGame();
    renderTrial();
}

function getActiveFontKeyForModule(modId = null) {
    const id = modId || (session ? session.phase : '');
    if (!id) return 'GLOBAL';
    const tCfg = getTaskConfig(id);
    if (!tCfg || !tCfg.font || tCfg.font === 'GLOBAL') return 'GLOBAL';
    return tCfg.font;
}

function getTopographicClasses(modId = null) {
    const fontKey = getActiveFontKeyForModule(modId);
    if (fontKey === 'MIX') {
        const mixPool = CUSTOM_FONTS_CATALOG.filter(f => f.id !== 'MIX').map(f => f.cssClass);
        return mixPool[Math.floor(Math.random() * mixPool.length)] || '';
    }
    const found = CUSTOM_FONTS_CATALOG.find(f => f.id === fontKey);
    return found ? (found.cssClass || '') : '';
}


/* ============================================================================
   12. MOTOR DE RENDERIZAÇÃO, DRAG (SEM A->C), HOLD OPCIONAL NO CRMTS E DMTS
   ============================================================================ */
function ensureLatencyCountdownPill() {
    let pill = document.getElementById('latency-countdown-pill');
    if (!pill) {
        const fluPill = document.getElementById('fluency-timer-pill');
        if (fluPill && fluPill.parentNode) {
            pill = document.createElement('div');
            pill.id = 'latency-countdown-pill';
            pill.className = 'trial-progress-pill';
            pill.style.cssText = 'display:none; border-color:var(--danger); color:var(--danger); background:var(--danger-light); font-weight:900;';
            fluPill.parentNode.insertBefore(pill, fluPill);
        }
    }
    return pill;
}

function startResponseTimeoutIfConfigured(overrideTimeoutSec = null) {
    if (responseTimeoutTimer) { clearTimeout(responseTimeoutTimer); responseTimeoutTimer = null; }
    if (responseCountdownInterval) { clearInterval(responseCountdownInterval); responseCountdownInterval = null; }
    const pill = ensureLatencyCountdownPill();
    if (pill) pill.style.display = 'none';

    const tCfg = getTaskConfig(session.phase);
    const timeoutVal = (overrideTimeoutSec !== null && overrideTimeoutSec !== undefined)
        ? parseInt(overrideTimeoutSec)
        : (tCfg && tCfg.responseTimeout ? parseInt(tCfg.responseTimeout) : 0);

    if (!timeoutVal || timeoutVal <= 0) return;

    let remainingSec = timeoutVal;
    const clockSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;

    if (pill) {
        pill.style.display = 'inline-flex';
        pill.innerHTML = `${clockSvg} <span>${remainingSec}s</span>`;
    }

    responseCountdownInterval = setInterval(() => {
        remainingSec--;
        if (pill && remainingSec >= 0) {
            pill.innerHTML = `${clockSvg} <span>${remainingSec}s</span>`;
        }
        if (remainingSec <= 0) {
            clearInterval(responseCountdownInterval);
            responseCountdownInterval = null;
        }
    }, 1000);

    responseTimeoutTimer = setTimeout(() => {
        if (responseCountdownInterval) { clearInterval(responseCountdownInterval); responseCountdownInterval = null; }
        if (pill) pill.style.display = 'none';
        if (blockClicks) return;
        blockClicks = true;
        playSound('click');
 const cat = getCurrentStatCat();
        if (!session.isRepeating && session.stats[cat]) {
            session.stats[cat].nr = (session.stats[cat].nr || 0) + 1;
        }
        if (typeof logCurrentTrialOutcome === 'function') {
            logCurrentTrialOutcome('NR', { responseModality: 'TIMEOUT' });
        }

        if (session.isProbeMode && session.eidosMod && session.eidosMod.subType === 'EQUIV_4STEPS_MM' && session.currentCycle === 3) {
            session.probeGateFailed = true;
        }
        advanceTrial();
    }, timeoutVal * 1000);
}

function applyDMTSWrapperIfEnabled(modelArea, compArea, isVisualModel, overrideDmtsSec = null, overrideTimeoutSec = null) {
    const cap = getTaskCapabilities(session.phase);
    const tCfg = getTaskConfig(session.phase);
    const delaySec = (overrideDmtsSec !== null && overrideDmtsSec !== undefined)
        ? parseInt(overrideDmtsSec)
        : (cap.canUseDMTS && tCfg && tCfg.dmtsDelay ? parseInt(tCfg.dmtsDelay) : 0);

    if (!isVisualModel || !delaySec || delaySec <= 0) {
        setTimeout(() => {
            blockClicks = false;
            startResponseTimeoutIfConfigured(overrideTimeoutSec);
        }, state.settings.latency);
        return;
    }

    compArea.style.display = 'none';
    blockClicks = false;

    const modelCardEl = modelArea.querySelector('.model-card');
    if (modelCardEl) {
        modelCardEl.style.cursor = 'pointer';
        modelCardEl.onclick = () => {
            modelCardEl.onclick = null;
            playSound('click');
            modelArea.innerHTML = `
                <div class="model-card" style="border-style:dotted; color:var(--text-light); font-size:1.35rem; gap:8px;">
                    ${UI_SVGS.hourglass}
                    <span>${delaySec}s</span>
                </div>
            `;
            dmtsDelayTimer = setTimeout(() => {
                modelArea.innerHTML = '';
                compArea.style.display = 'flex';
                if (window.AlfaAnimations && typeof window.AlfaAnimations.animateTrialEnter === 'function') {
                    window.AlfaAnimations.animateTrialEnter(null, compArea);
                }
                trialStartTime = Date.now();
                startResponseTimeoutIfConfigured(overrideTimeoutSec);
            }, delaySec * 1000);
        };
    } else {
        compArea.style.display = 'flex';
        startResponseTimeoutIfConfigured(overrideTimeoutSec);
    }
}

/* DETECÇÃO PRECISA POR MAIOR ÁREA DE INTERSEÇÃO */
function getIntersectionArea(r1, r2) {
    const xOverlap = Math.max(0, Math.min(r1.right, r2.right) - Math.max(r1.left, r2.left));
    const yOverlap = Math.max(0, Math.min(r1.bottom, r2.bottom) - Math.max(r1.top, r2.top));
    return xOverlap * yOverlap;
}

function findBestDropZone(cardRect, zones) {
    let bestZone = null;
    let bestArea = 0;

    for (const z of (zones || [])) {
        if (!z || !z.el) continue;
        const zRect = z.el.getBoundingClientRect();
        const area = getIntersectionArea(cardRect, zRect);
        if (area > bestArea) {
            bestArea = area;
            bestZone = z;
        }
    }
    return bestArea > 0 ? bestZone : null;
}

function attachDragToTargetBehavior(cardEl, getDropZonesFn, onDropOnZoneFn, allowTapFallback = false, onTapFallbackFn = null) {
    let dragging = false;
    let movedEnough = false;
    let startX = 0, startY = 0;

    cardEl.style.touchAction = 'none';
    cardEl.classList.add('draggable-card');

    cardEl.addEventListener('pointerdown', (e) => {
        if (blockClicks || cardEl.classList.contains('paired') || cardEl.classList.contains('docked-hidden') || cardEl.classList.contains('used')) return;
        dragging = true;
        movedEnough = false;
        startX = e.clientX;
        startY = e.clientY;
        cardEl.style.transition = 'none';
        cardEl.style.zIndex = '1000';
        cardEl.classList.add('dragging-active');
        if (cardEl.setPointerCapture) { try { cardEl.setPointerCapture(e.pointerId); } catch (err) {} }
    });

    cardEl.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (Math.hypot(dx, dy) > 8) movedEnough = true;
        cardEl.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(1.04)`;
    });

    const endDrag = (e) => {
        if (!dragging) return;
        dragging = false;
        cardEl.classList.remove('dragging-active');

        if (!movedEnough && allowTapFallback && typeof onTapFallbackFn === 'function') {
            cardEl.style.transform = 'translate3d(0, 0, 0)';
            cardEl.style.zIndex = '';
            onTapFallbackFn(e);
            return;
        }

        const cardRect = cardEl.getBoundingClientRect();
        const zones = getDropZonesFn() || [];
        const matchedZone = findBestDropZone(cardRect, zones);

        if (matchedZone) {
            const accepted = onDropOnZoneFn(matchedZone, cardEl);
            if (!accepted) {
                cardEl.style.transition = 'transform 0.24s cubic-bezier(0.22, 1, 0.36, 1)';
                cardEl.style.transform = 'translate3d(0, 0, 0)';
                setTimeout(() => { cardEl.style.zIndex = ''; }, 240);
            } else {
                cardEl.style.transition = 'transform 0.18s ease';
                cardEl.style.transform = 'translate3d(0, 0, 0)';
                cardEl.style.zIndex = '';
            }
        } else {
            cardEl.style.transition = 'transform 0.24s cubic-bezier(0.22, 1, 0.36, 1)';
            cardEl.style.transform = 'translate3d(0, 0, 0)';
            setTimeout(() => { cardEl.style.zIndex = ''; }, 240);
        }
    };

    cardEl.addEventListener('pointerup', endDrag);
    cardEl.addEventListener('pointercancel', endDrag);
}

/* LIGAÇÃO UNIFICADA PARA CARTÕES DO MTS SIMPLES (SEM DRAG EM CICLOS AUDITIVOS A -> C) */
function bindMTSCardInteraction(btn, isCorrect, onBeforeAnswer = null) {
    const useDrag = !!(state.settings && state.settings.dragToModelMTS);
    const visualModelCard = document.querySelector('#model-area .model-card');

    if (useDrag && visualModelCard) {
        attachDragToTargetBehavior(
            btn,
            () => {
                const mEl = document.querySelector('#model-area .model-card');
                return mEl ? [{ el: mEl }] : [];
            },
            () => {
                if (typeof onBeforeAnswer === 'function') onBeforeAnswer();
                handleAnswer(isCorrect, btn);
                return isCorrect;
            }
        );
    } else {
        attachHoldToSelectBehavior(btn, () => {
            if (typeof onBeforeAnswer === 'function') onBeforeAnswer();
            handleAnswer(isCorrect, btn);
        });
    }
}

/* LIGAÇÃO UNIFICADA PARA PEÇAS MÓVEIS DO CRMTS (HOLD DESATIVADO POR PADRÃO, COM FALLBACK) */
function attachCRMTSUnitInteraction(tileBtn, getSlotsTargetElFn, onSelectFn) {
    const useDrag = !!(state.settings && state.settings.dragToModelCRMTS);
    if (useDrag) {
        attachDragToTargetBehavior(
            tileBtn,
            () => {
                const el = typeof getSlotsTargetElFn === 'function' ? getSlotsTargetElFn() : null;
                return el ? [{ el }] : [];
            },
            () => {
                onSelectFn();
                return true;
            },
            true,
            () => onSelectFn()
        );
    } else {
        attachHoldToSelectBehavior(tileBtn, onSelectFn, !isHoldEnabledForCRMTS());
    }
}

/* MOTOR UNIFICADO DO MULTI-MTS ESTRITAMENTE HORIZONTAL */
function renderHorizontalMultiMTSBoard(compArea, pairs, options = {}) {
    const {
        topoClass = '',
        onModelTap = null,
        isMatchFn = (mData, cData) => mData.id === cData.id,
        onPairSuccess = null,
        onPairError = null,
        onAllPaired = null
    } = options;

    const useDrag = !!(state.settings && state.settings.dragToModelMultiMTS);

    const board = document.createElement('div');
    board.className = 'multimodel-board horizontal-mm';
    board.style.cssText = 'display:flex; flex-direction:column; gap:20px; width:100%; max-width:880px; align-items:center;';

    const rowModels = document.createElement('div');
    rowModels.className = 'mm-row mm-row-models';
    rowModels.style.cssText = 'display:flex; flex-direction:row; justify-content:center; align-items:stretch; gap:16px; width:100%; flex-wrap:nowrap;';

    const rowComps = document.createElement('div');
    rowComps.className = 'mm-row mm-row-comps';
    rowComps.style.cssText = 'display:flex; flex-direction:row; justify-content:center; align-items:stretch; gap:16px; width:100%; flex-wrap:nowrap;';

    let selectedModel = null;
    let completedCount = 0;
    const modelZoneObjs = [];
    const dockedPairs = new Map();

    const shuffledModels = shuffleArray(pairs);
    const shuffledComps = shuffleArray(pairs);

    const undockModelZone = (zoneObj) => {
        const existing = dockedPairs.get(zoneObj);
        if (!existing) return;
        dockedPairs.delete(zoneObj);
        existing.compCardEl.classList.remove('docked-hidden');
        existing.compCardEl.style.visibility = 'visible';
        existing.compCardEl.style.opacity = '1';
        existing.compCardEl.style.pointerEvents = 'auto';

        zoneObj.el.classList.remove('mm-has-docked');
        const dockSlot = zoneObj.el.querySelector('.mm-docked-pair-slot');
        if (dockSlot) dockSlot.remove();
        playSound('click');
    };

    const dockCompIntoModel = (zoneObj, compData, cardC) => {
        if (dockedPairs.has(zoneObj)) {
            undockModelZone(zoneObj);
        }
        dockedPairs.set(zoneObj, { compData, compCardEl: cardC });
        cardC.classList.add('docked-hidden');
        cardC.style.visibility = 'hidden';
        cardC.style.pointerEvents = 'none';

        zoneObj.el.classList.add('mm-has-docked');
        const dockSlot = document.createElement('div');
        dockSlot.className = 'mm-docked-pair-slot';
        dockSlot.innerHTML = `
            <div class="mm-docked-content ${compData.rightExtraClass || topoClass}">${compData.rightHTML}</div>
            <button type="button" class="mm-undock-btn" title="Devolver carta">${UI_SVGS.undoMini}</button>
        `;
        dockSlot.querySelector('.mm-undock-btn').onclick = (e) => {
            e.stopPropagation();
            if (blockClicks) return;
            undockModelZone(zoneObj);
        };
        zoneObj.el.appendChild(dockSlot);
        if (window.AlfaAnimations && typeof window.AlfaAnimations.animateSlotFill === 'function') {
            window.AlfaAnimations.animateSlotFill(dockSlot);
        }
        playSound('click');
        return true;
    };

    shuffledModels.forEach(p => {
        const cardM = document.createElement('div');
        cardM.className = `mm-card mm-square-card ${p.leftExtraClass || topoClass}`;
        cardM.style.cssText = 'flex:1; min-width:130px; min-height:126px; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; position:relative;';
        cardM.innerHTML = `<div style="display:flex; align-items:center; justify-content:center; width:100%;">${p.leftHTML}</div>`;

        const zoneObj = { data: p, el: cardM };
        modelZoneObjs.push(zoneObj);

        cardM.onclick = () => {
            if (blockClicks || cardM.classList.contains('paired')) return;
            if (!useDrag) {
                playSound('click');
                rowModels.querySelectorAll('.mm-card').forEach(c => c.classList.remove('selected'));
                cardM.classList.add('selected');
                selectedModel = zoneObj;
            }
            if (typeof onModelTap === 'function') onModelTap(p, cardM);
        };
        rowModels.appendChild(cardM);
    });

    const processTouchMatchAttempt = (mObj, compData, cardC) => {
        if (isMatchFn(mObj.data, compData)) {
            playSound(session.isProbeMode ? 'click' : 'win');
            mObj.el.classList.remove('selected');
            mObj.el.classList.add('paired');
            cardC.classList.add('paired');
            const chk = cardC.querySelector('.chk-icon');
            if (chk) chk.style.color = 'var(--success)';
            if (typeof onPairSuccess === 'function') onPairSuccess(mObj.data, mObj.el, cardC);
            selectedModel = null;
            completedCount++;
            if (completedCount === pairs.length) {
                if (typeof onAllPaired === 'function') onAllPaired(board);
                else handleAnswer(true, board);
            }
            return true;
        } else {
            session.attemptsOnCurrent++;
            playSound('click');
            if (!session.isProbeMode) {
                cardC.classList.add('feedback-error');
                if (window.AlfaAnimations && typeof window.AlfaAnimations.shakeElement === 'function') {
                    window.AlfaAnimations.shakeElement(cardC);
                }
                setTimeout(() => cardC.classList.remove('feedback-error'), 380);
            }
            if (typeof onPairError === 'function') {
                onPairError(cardC, board);
            } else if (session.isProbeMode || session.attemptsOnCurrent >= 3) {
                handleAnswer(false, board);
            }
            return false;
        }
    };

    shuffledComps.forEach(p => {
        const cardC = document.createElement('div');
        cardC.className = `mm-card mm-square-card ${p.rightExtraClass || topoClass}`;
        cardC.style.cssText = 'flex:1; min-width:130px; min-height:126px; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; position:relative;';
        cardC.innerHTML = `<div style="display:flex; align-items:center; justify-content:center; width:100%;">${p.rightHTML}</div><span class="chk-icon" style="position:absolute; top:8px; right:8px; color:var(--border);">${UI_SVGS.checkCircle}</span>`;

        if (useDrag) {
            attachDragToTargetBehavior(
                cardC,
                () => modelZoneObjs,
                (matchedZone) => dockCompIntoModel(matchedZone, p, cardC)
            );
        } else {
            attachHoldToSelectBehavior(cardC, () => {
                if (blockClicks || cardC.classList.contains('paired') || !selectedModel) return;
                processTouchMatchAttempt(selectedModel, p, cardC);
            });
        }
        rowComps.appendChild(cardC);
    });

    board.appendChild(rowModels);
    board.appendChild(rowComps);
    compArea.appendChild(board);
    return board;
}

/* HELPER: FUNDO DINÂMICO POR NÍVEL/HUB NA ARENA (COM FALLBACK AUTOMÁTICO) */

function applyGameStageBackground() {
    const gameScreen = document.getElementById('screen-game');
    if (!gameScreen) return;

    const desc = getModuleDescriptorById(session.phase);
    const axisMap = {
        'EIXO_BASE':     'bg-game-n1.webp',
        'EIXO_FONEMAS':  'bg-game-fonologico.webp',
        'EIXO_SILABAS':  'bg-game-silabario.webp',
        'EIXO_PALAVRAS': 'bg-game-palavrario.webp',
        'EIXO_FRASES':   'bg-game-n5.webp',
        'EIXO_OFICINA':  'bg-game-personalizados.webp'
    };
    const bgFile = (desc && axisMap[desc.axis]) ? axisMap[desc.axis] : 'bg-game-default.webp';
    gameScreen.style.backgroundImage = `url('./assets/img/bg/${bgFile}'), url('./assets/img/bg/bg-game-default.webp'), var(--sky-grad)`;
}

function renderWarmupTrial() {
    clearAllTrialTimers();
    blockClicks = false;
    trialStartTime = Date.now();
    applyGameStageBackground();

    const modelArea = document.getElementById('model-area');
    const compArea = document.getElementById('comparisons-area');
    const badge = document.getElementById('cycle-indicator');
    const counterPill = document.getElementById('trial-counter-pill');
    const warmupPill = document.getElementById('warmup-indicator-pill');
    const abaDock = document.getElementById('aba-dock');

    modelArea.innerHTML = '';
    compArea.innerHTML = '';
    compArea.style.display = 'flex';
    compArea.classList.remove('locked-pointer');
    if (abaDock) abaDock.style.display = 'none';
    if (warmupPill) warmupPill.style.display = 'inline-flex';
    if (badge) badge.innerText = 'Aquecimento';
    if (counterPill) counterPill.innerText = `${session.warmupIdx + 1} / ${session.warmupQueue.length}`;

    const target = session.warmupQueue[session.warmupIdx];
    const distractors = session.warmupQueue.filter(w => w !== target);
    const opts = shuffleArray([target, ...distractors]);

    modelArea.innerHTML = `<div class="model-card">${target}</div>`;
    opts.forEach(opt => {
        const btn = document.createElement('div');
        btn.className = 'comp-card';
        btn.innerHTML = opt;
        const isCorrect = (opt === target);
        btn.onclick = () => {
            if (blockClicks) return;
            if (isCorrect) {
                blockClicks = true;
                playSound('win');
                btn.classList.add('feedback-success');
                if (!Array.isArray(session.itemsLog)) session.itemsLog = [];
                session.itemsLog.push({
                    item: target,
                    cycle: 0,
                    outcome: 'I',
                    isWarmup: true,
                    latencySec: Number(((Date.now() - trialStartTime) / 1000).toFixed(2)),
                    responseModality: 'TOUCH',
                    fluencyTargetMet: true,
                    isProbe: false
                });
                setTimeout(() => {
                    session.warmupIdx++;
                    if (session.warmupIdx >= session.warmupQueue.length) {
                        session.inWarmup = false;
                        if (warmupPill) warmupPill.style.display = 'none';
                        renderTrial();
                    } else {
                        renderWarmupTrial();
                    }
                }, 420);
            } else {
                playSound('click');
                btn.classList.add('feedback-error');
                setTimeout(() => btn.classList.remove('feedback-error'), 320);
            }
        };
        compArea.appendChild(btn);
    });

    if (window.AlfaAnimations && typeof window.AlfaAnimations.animateTrialEnter === 'function') {
        window.AlfaAnimations.animateTrialEnter(modelArea, compArea);
    }
}

/* HELPER: BARRA CONTÍNUA COM CORTE SECO DE COR (I/D/N) + NEUTRA NA SONDA */
function updateGameProgressBar(pulseStar = false, overridePercent = null) {
    let pct = 0;
    if (typeof overridePercent === 'number') {
        pct = overridePercent;
    } else {
        const totalCycles = Math.max(1, Array.isArray(session.activeCycles) ? session.activeCycles.length : 1);
        const curCycleIdx = Math.max(0, session.currentCycleIdx || 0);
        const totalTrialsInCycle = Math.max(1, Array.isArray(session.trials) ? session.trials.length : 1);
        const curTrialIdx = Math.max(0, session.currentTrialIdx || 0);
        const cycleFraction = Math.min(1, curTrialIdx / totalTrialsInCycle);
        pct = Math.round(((curCycleIdx + cycleFraction) / totalCycles) * 100);
    }

    const isNeutral = !!(
        session.isProbeMode ||
        session.isPreTestChain ||
        session.isFastTrackEntryProbe ||
        session.isPhonemeCheckpoint
    );
    const segments = Array.isArray(session.progressSegments) ? session.progressSegments : [];

    if (window.AlfaAnimations && typeof window.AlfaAnimations.updateProgressBar === 'function') {
        window.AlfaAnimations.updateProgressBar(pct, pulseStar, segments, isNeutral);
    } else {
        const fillEl = document.getElementById('game-progress-fill');
        if (fillEl) fillEl.style.width = `${Math.max(0, Math.min(100, pct))}%`;
    }
}

function renderTrial(restoredOptions = null) {
    if (session.inWarmup && Array.isArray(session.warmupQueue) && session.warmupIdx < session.warmupQueue.length) {
        renderWarmupTrial();
        return;
    }
    const warmupPill = document.getElementById('warmup-indicator-pill');
    if (warmupPill) warmupPill.style.display = 'none';
    clearAllTrialTimers();
    session.attemptsOnCurrent = 0;
    blockClicks = true;
    trialStartTime = Date.now();

    if (session.currentTrialIdx === 0 && session.currentCycleIdx === 0 && !restoredOptions && (!session.itemsLog || session.itemsLog.length === 0)) {
        session.progressSegments = [];
    }
    applyGameStageBackground();
    updateGameProgressBar(false);

    const modelArea = document.getElementById('model-area');
    const compArea = document.getElementById('comparisons-area');
    const badge = document.getElementById('cycle-indicator');
    const counterPill = document.getElementById('trial-counter-pill');
    const fluencyPill = document.getElementById('fluency-timer-pill');
    const abaDock = document.getElementById('aba-dock');

    modelArea.innerHTML = '';
    compArea.innerHTML = '';
    compArea.style.display = 'flex';
    compArea.classList.remove('locked-pointer');
    fluencyPill.style.display = 'none';
abaDock.style.display = 'none';
    setupAbaBottomSheetGestures();
    const lockInd = document.getElementById('aba-dock-lock-indicator');
    if (lockInd) lockInd.style.display = (state.settings && state.settings.dockSafetyLock) ? 'inline-flex' : 'none';
    if (!abaDockPinned) setAbaDockExpanded(false);
    resetAbaDockModifiers();
    session.currentCrmtsOutcome = null;
    document.getElementById('btn-dock-undo').style.display = undoSnapshot ? 'inline-flex' : 'none';
    if (typeof dispatchPacote4Renderer === 'function' && dispatchPacote4Renderer(modelArea, compArea, badge, abaDock)) {
        startResponseTimeoutIfConfigured();
        if (window.AlfaAnimations && typeof window.AlfaAnimations.animateTrialEnter === 'function') {
            window.AlfaAnimations.animateTrialEnter(modelArea, compArea);
        }
        return;
    }

    if (counterPill) counterPill.innerText = `${session.currentTrialIdx + 1} / ${session.trials.length}`;
    const target = session.trials[session.currentTrialIdx];

    const triggerStageEnterAnim = () => {
        if (window.AlfaAnimations && typeof window.AlfaAnimations.animateTrialEnter === 'function') {
            window.AlfaAnimations.animateTrialEnter(modelArea, compArea);
        }
    };

    if (session.eidosMod && session.eidosMod.subType === 'CUSTOM_STUDIO') {
        renderCustomStudioTrial(target, modelArea, compArea, badge, abaDock);
        triggerStageEnterAnim();
        return;
    }

    if (session.isStructuredSyllabary && session.sylData) {
        renderStructuredSyllabaryTrial(target, modelArea, compArea, badge, abaDock);
        triggerStageEnterAnim();
        return;
    }

    const stdSubTypes = ['VOWELS_PURE', 'VOCAL_ENCOUNTERS', 'SYL_RECOG_CV', 'CV_FUSION', 'WORDS_EQ', 'CG_ALL_SOUNDS', 'QU_GU_SOUNDS', 'CLASS_VC', 'CLASS_SP', 'RECOMB_STT'];
    if (session.eidosMod && !stdSubTypes.includes(session.eidosMod.subType)) {
        renderSpecializedEidosTrial(session.eidosMod.subType, target, modelArea, compArea, badge, abaDock, fluencyPill);
        triggerStageEnterAnim();
        return;
    }

    const cleanTarget = getNormalizedWordKey(target);
    const isHighlighted = !session.isProbeMode && state.reviewHighlights && state.reviewHighlights[cleanTarget];
    const highlightStyle = isHighlighted ? 'border-color: var(--warning); background-color: var(--warning-light);' : '';
    const topoClass = getTopographicClasses();
    const probePrefix = session.isPreTestChain ? `PRÉ-TESTE VAR ${session.activeVar} • ` : (session.isProbeMode ? 'SONDA • ' : '');
    const forceCue = (session.eidosMod && session.eidosMod.subType === 'SYL_RECOG_CV' && !session.isProbeMode);

    let optionsToRender = [];
    if (restoredOptions && Array.isArray(restoredOptions)) {
        optionsToRender = [...restoredOptions];
    } else if (session.isPreReq) {
        if (session.eidosMod && session.eidosMod.subType === 'CLASS_VC') optionsToRender = ['VOGAL', 'CONSOANTE'];
        else optionsToRender = ['SÍLABA', 'PALAVRA'];
    } else {
        optionsToRender = generateComparisons(target);
    }
    session.currentRenderedOptions = [...optionsToRender];

    if (session.currentCycle === 1) {
        badge.innerText = `${probePrefix}${session.isPreReq ? "Ciclo 1: Classifique" : "Ciclo 1: Identidade Visual"}`;
        modelArea.innerHTML = `<div class="model-card ${topoClass}" style="${highlightStyle}">${formatStimulusTextHTML(target, session.phase, forceCue, false)}</div>`;
        optionsToRender.forEach(opt => {
            const cleanOpt = getNormalizedWordKey(opt);
            const btn = document.createElement('div');
            btn.className = `comp-card ${getTopographicClasses()}`;
            if (!session.isProbeMode && state.reviewHighlights && state.reviewHighlights[cleanOpt]) {
                btn.style.borderColor = 'var(--warning)';
                btn.style.backgroundColor = 'var(--warning-light)';
            }
            btn.innerHTML = formatStimulusTextHTML(opt, session.phase, forceCue, false);
            const isCorrect = session.isPreReq ? (getCategory(cleanTarget) === cleanOpt) : (cleanOpt === cleanTarget);
            btn.dataset.correct = isCorrect;
            bindMTSCardInteraction(btn, isCorrect);
            compArea.appendChild(btn);
        });
        applyDMTSWrapperIfEnabled(modelArea, compArea, true);
    } else if (session.currentCycle === 2) {
        badge.innerText = `${probePrefix}Auditivo → Escrita (A → C)`;
        const spokenModel = getPhoneticAudioModel(cleanTarget);
        modelArea.innerHTML = `<button type="button" class="model-audio-btn" onclick="speakTTS('${spokenModel}')">${UI_SVGS.volume}</button>`;
        speakTTS(spokenModel);
        optionsToRender.forEach(opt => {
            const cleanOpt = getNormalizedWordKey(opt);
            const btn = document.createElement('div');
            btn.className = `comp-card ${topoClass}`;
            if (!session.isProbeMode && state.reviewHighlights && state.reviewHighlights[cleanOpt]) {
                btn.style.borderColor = 'var(--warning)';
                btn.style.backgroundColor = 'var(--warning-light)';
            }
            btn.innerHTML = formatStimulusTextHTML(opt, session.phase, forceCue, false);
            const isCorrect = session.isPreReq ? (getCategory(cleanTarget) === cleanOpt) : (cleanOpt === cleanTarget);
            btn.dataset.correct = isCorrect;
            bindMTSCardInteraction(btn, isCorrect);
            compArea.appendChild(btn);
        });
        applyDMTSWrapperIfEnabled(modelArea, compArea, false);
    } else if (session.currentCycle === 3) {
        badge.innerText = `${probePrefix}${(session.eidosMod && session.eidosMod.subType === 'RECOMB_STT') ? '3.6 Leitura Recombinativa' : 'Leitura Oral (C → D)'}`;
        modelArea.innerHTML = `<div class="model-card ${topoClass}" style="${highlightStyle}">${formatStimulusTextHTML(target, session.phase, false, session.isProbeMode)}</div>`;
        abaDock.style.display = 'flex';

        if (state.settings.useMic) {
            compArea.innerHTML = `
                <div class="stt-area">
                    <input type="text" id="ghost-stt" class="ghost-input" tabindex="-1">
                    <p id="mic-feedback" style="display:none;"></p>
                    <div class="stt-controls">
                        <button type="button" class="stt-btn" id="mic-btn" onmousedown="startMicrophone()" onmouseup="stopMicrophone()" onmouseleave="stopMicrophone()" ontouchstart="event.preventDefault(); startMicrophone()" ontouchend="event.preventDefault(); stopMicrophone()">
                            ${UI_SVGS.mic}
                        </button>
                    </div>
                </div>`;
        }
        setTimeout(() => {
            blockClicks = false;
            startResponseTimeoutIfConfigured();
        }, state.settings.latency);
    } else if (session.currentCycle === 4) {
        badge.innerText = `${probePrefix}Figura → Palavra (B → C)`;
        modelArea.innerHTML = `<div class="model-card" style="padding:16px;">${getWordVisualRepresentationHTML(cleanTarget, 4.6)}</div>`;
        optionsToRender.forEach(opt => {
            const cleanOpt = getNormalizedWordKey(opt);
            const btn = document.createElement('div');
            btn.className = `comp-card ${topoClass}`;
            btn.innerHTML = formatStimulusTextHTML(opt);
            const isCorrect = (cleanOpt === cleanTarget);
            btn.dataset.correct = isCorrect;
            bindMTSCardInteraction(btn, isCorrect);
            compArea.appendChild(btn);
        });
        applyDMTSWrapperIfEnabled(modelArea, compArea, true);
    } else if (session.currentCycle === 5) {
        badge.innerText = `${probePrefix}Palavra → Figura (C → B)`;
        modelArea.innerHTML = `<div class="model-card ${topoClass}">${formatStimulusTextHTML(target)}</div>`;
        optionsToRender.forEach(opt => {
            const cleanOpt = getNormalizedWordKey(opt);
            const btn = document.createElement('div');
            btn.className = 'comp-card img-only';
            btn.innerHTML = getWordVisualRepresentationHTML(cleanOpt, 3.8);
            const isCorrect = (cleanOpt === cleanTarget);
            btn.dataset.correct = isCorrect;
            bindMTSCardInteraction(btn, isCorrect);
            compArea.appendChild(btn);
        });
        applyDMTSWrapperIfEnabled(modelArea, compArea, true);
    }

    triggerStageEnterAnim();
}

/* RENDERIZADOR DOS 4 PASSOS DO SILABÁRIO CUMULATIVO POR GEAR */
function renderStructuredSyllabaryTrial(target, modelArea, compArea, badge, abaDock) {
    const topoClass = getTopographicClasses();
    const cons = session.sylData.consonant;
    const gearTag = session.sylData.gearShort ? `${session.sylData.gearShort} • ` : '';
    const cyc = session.currentCycle;

    if (cyc === 1) {
        badge.innerText = `${gearTag}Família ${cons} • Passo 1: Sílabas`;
        const sylStr = String(target || '').trim().toUpperCase();
        modelArea.style.minHeight = '145px';
        modelArea.innerHTML = `
            <div class="model-card ${topoClass}" style="display:flex; flex-direction:row; align-items:center; gap:18px;">
                <button type="button" class="model-audio-btn" style="width:74px; height:74px;" onclick="event.stopPropagation(); speakTTS('${sylStr}')">${UI_SVGS.volumeSm}</button>
                <span>${formatStimulusTextHTML(sylStr, session.phase, true, false)}</span>
            </div>
        `;
        speakTTS(sylStr);

        const opts = shuffleArray([sylStr, ...shuffleArray(session.sylData.syllables.filter(s => s !== sylStr)).slice(0, getEffectiveOptsForCurrentSession() - 1)]);
        opts.forEach(opt => {
            const btn = document.createElement('div');
            btn.className = `comp-card ${topoClass}`;
            btn.innerHTML = formatStimulusTextHTML(opt, session.phase, true, false);
            const isCorrect = (opt === sylStr);
            btn.dataset.correct = isCorrect;
            bindMTSCardInteraction(btn, isCorrect);
            compArea.appendChild(btn);
        });
        abaDock.style.display = 'flex';
        applyDMTSWrapperIfEnabled(modelArea, compArea, true);
        return;
    }

    if (cyc === 2) {
        badge.innerText = `${gearTag}Família ${cons} • Passo 2: Palavras`;
        const wordStr = getNormalizedWordKey(target);
        modelArea.style.minHeight = '145px';
        modelArea.innerHTML = `
            <div class="model-card ${topoClass}">
                ${formatStimulusTextHTML(target, session.phase, true, false)}
            </div>
        `;

        const distWords = shuffleArray(session.sylData.words.filter(w => getNormalizedWordKey(w) !== wordStr)).slice(0, getEffectiveOptsForCurrentSession() - 1);
        const opts = shuffleArray([target, ...distWords]);
        opts.forEach(opt => {
            const cleanOpt = getNormalizedWordKey(opt);
            const btn = document.createElement('div');
            btn.className = `comp-card ${topoClass}`;
            btn.style.fontSize = '2.1rem';
            btn.innerHTML = formatStimulusTextHTML(opt, session.phase, true, false);
            const isCorrect = (cleanOpt === wordStr);
            btn.dataset.correct = isCorrect;
            bindMTSCardInteraction(btn, isCorrect, () => {
                if (isCorrect) speakTTS(wordStr);
            });
            compArea.appendChild(btn);
        });
        abaDock.style.display = 'flex';
        applyDMTSWrapperIfEnabled(modelArea, compArea, true);
        return;
    }

    if (cyc === 3) {
        badge.innerText = `${gearTag}Família ${cons} • Passo 3: Texto Preto`;
        const groupWords = Array.isArray(target) ? target : session.sylData.words.slice(0, 3);
        modelArea.style.minHeight = '0px';

        const pairs = groupWords.map(w => {
            const cleanW = getNormalizedWordKey(w);
            return {
                id: cleanW,
                leftHTML: formatStimulusTextHTML(w, session.phase, true, false),
                rightHTML: `<span style="color:#0F172A;">${formatStimulusTextHTML(cleanW, session.phase, false, true)}</span>`,
                speak: cleanW
            };
        });

        renderHorizontalMultiMTSBoard(compArea, pairs, {
            topoClass,
            onPairSuccess: (mData) => speakTTS(mData.speak)
        });
        abaDock.style.display = 'flex';
        setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
        return;
    }

    badge.innerText = session.isPreTestChain
        ? `PRÉ-TESTE • ${gearTag}Família ${cons}`
        : `${gearTag}Família ${cons} • Passo 4: Sondagem`;
    const wordStr = getNormalizedWordKey(target);
    modelArea.style.minHeight = '145px';
    modelArea.innerHTML = `
        <div class="model-card ${topoClass}" style="border-style:solid;">
            ${formatStimulusTextHTML(wordStr, session.phase, false, true)}
        </div>
    `;

    const distWords = shuffleArray(session.sylData.words.filter(w => getNormalizedWordKey(w) !== wordStr)).slice(0, getEffectiveOptsForCurrentSession() - 1);
    const opts = shuffleArray([wordStr, ...distWords.map(d => getNormalizedWordKey(d))]);
    opts.forEach(opt => {
        const btn = document.createElement('div');
        btn.className = 'comp-card img-only';
        btn.innerHTML = getWordVisualRepresentationHTML(opt, 3.6);
        const isCorrect = (opt === wordStr);
        btn.dataset.correct = isCorrect;
        bindMTSCardInteraction(btn, isCorrect);
        compArea.appendChild(btn);
    });
    abaDock.style.display = 'flex';
    setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
}

/* RENDERIZADOR UNIVERSAL DE TAREFAS DA OFICINA (ARENA LIMPA + DRAG CRMTS) */
function renderStudioChannelStimulusHTML(itemStr, channelType, topoClass, sizeRem = 3.2) {
    const raw = String(itemStr || '').trim().toUpperCase();
    const clean = getNormalizedWordKey(raw);
    if (channelType === 'IMAGE') {
        return getWordVisualRepresentationHTML(clean, sizeRem);
    }
    if (channelType === 'AUDIO') {
        return `<button type="button" class="model-audio-btn" style="width:86px; height:86px;" onclick="event.stopPropagation(); speakTTS('${clean}')">${UI_SVGS.volumeSm}</button>`;
    }
    return `<span class="${topoClass}">${formatStimulusTextHTML(raw)}</span>`;
}

function extractCRMTSUnitsFromStudioTarget(rawTarget, cycCfg) {
    const str = String(rawTarget || '').trim().toUpperCase();
    if (cycCfg.crmtsAutoLetters !== false || cycCfg.crmtsSplitMode === 'LETTERS') {
        return getNormalizedWordKey(str).split('');
    }
    if (cycCfg.crmtsSplitMode === 'WORDS') {
        return str.split(/\s+/).filter(Boolean);
    }
    return extractExplicitSyllables(str);
}

function renderCustomStudioTrial(target, modelArea, compArea, badge, abaDock) {
    const customMod = session.eidosMod;
    const cycIdx = Math.max(0, (session.currentCycle || 1) - 1);
    const cycCfg = (customMod.cyclesConfig && customMod.cyclesConfig[cycIdx])
        ? customMod.cyclesConfig[cycIdx]
        : { mechanic: 'MTS', sdMode: 'SIMPLE', sdChannel1: 'TEXT', compChannel: 'TEXT', crmtsAutoLetters: true, crmtsSplitMode: 'LETTERS', commandText: '', dmtsDelay: 0, timeoutSec: 0 };

    const topoClass = getTopographicClasses();
    const rawTarget = String(target || '').trim().toUpperCase();
    const cleanTarget = getNormalizedWordKey(rawTarget);
    badge.innerText = `${customMod.title} • Ciclo ${cycIdx + 1}`;

    const hasAudioSD = (cycCfg.sdChannel1 === 'AUDIO' || (cycCfg.sdMode === 'COMPOUND' && cycCfg.sdChannel2 === 'AUDIO'));
    if (hasAudioSD) {
        speakTTS(cleanTarget);
    }

    if (cycCfg.mechanic === 'MULTIMTS') {
        const subset = shuffleArray([rawTarget, ...session.pool.filter(x => x !== rawTarget)]).slice(0, Math.min(3, session.pool.length));
        modelArea.style.minHeight = '0px';

        const pairs = subset.map(w => ({
            id: getNormalizedWordKey(w),
            leftHTML: (cycCfg.sdMode === 'COMPOUND')
                ? `<div style="display:flex; align-items:center; gap:10px;">${renderStudioChannelStimulusHTML(w, cycCfg.sdChannel1, topoClass, 2.2)} ${renderStudioChannelStimulusHTML(w, cycCfg.sdChannel2, topoClass, 2.2)}</div>`
                : renderStudioChannelStimulusHTML(w, cycCfg.sdChannel1, topoClass, 2.6),
            rightHTML: renderStudioChannelStimulusHTML(w, cycCfg.compChannel || 'TEXT', topoClass, 2.6)
        }));

        renderHorizontalMultiMTSBoard(compArea, pairs, { topoClass });
        abaDock.style.display = 'flex';
        setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(cycCfg.timeoutSec); }, state.settings.latency);
        return;
    }

    modelArea.style.minHeight = '140px';
    if (cycCfg.sdMode === 'COMPOUND') {
        modelArea.innerHTML = `
            <div class="model-card ${topoClass}" style="display:flex; flex-direction:row; align-items:center; justify-content:center; gap:20px; padding:18px 28px;">
                <div>${renderStudioChannelStimulusHTML(rawTarget, cycCfg.sdChannel1, topoClass, 3.4)}</div>
                <div>${renderStudioChannelStimulusHTML(rawTarget, cycCfg.sdChannel2, topoClass, 3.4)}</div>
            </div>
        `;
    } else {
        if (cycCfg.sdChannel1 === 'AUDIO') {
            modelArea.innerHTML = `<button type="button" class="model-audio-btn" onclick="speakTTS('${cleanTarget}')">${UI_SVGS.volume}</button>`;
        } else {
            modelArea.innerHTML = `<div class="model-card ${topoClass}">${renderStudioChannelStimulusHTML(rawTarget, cycCfg.sdChannel1, topoClass, 3.8)}</div>`;
        }
    }

    if (cycCfg.mechanic === 'EXPRESSIVE') {
        abaDock.style.display = 'flex';
        setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(cycCfg.timeoutSec); }, state.settings.latency);
        return;
    }

    if (cycCfg.mechanic === 'CRMTS') {
        const units = extractCRMTSUnitsFromStudioTarget(rawTarget, cycCfg);
        const isLetters = (cycCfg.crmtsAutoLetters !== false || cycCfg.crmtsSplitMode === 'LETTERS');
        const fallbackDistractors = isLetters
            ? ['A','E','O','M','P','B','T','L','S']
            : ['FA','LA','MA','BO','TA','SA','PA'];
        const extraDist = shuffleArray(fallbackDistractors.filter(c => !units.includes(c))).slice(0, 3);
        const tilePool = shuffleArray([...units, ...extraDist]);

        let built = [];
        let slotErrors = 0;
        const allTileBtns = [];

        const wrap = document.createElement('div');
        wrap.style.cssText = 'display:flex; flex-direction:column; align-items:center;';
        const slotsDiv = document.createElement('div');
        slotsDiv.className = 'crmts-slots';
        const poolDiv = document.createElement('div');
        poolDiv.className = 'crmts-pool';

        const refreshSlots = (animateIdx = -1) => {
            slotsDiv.innerHTML = '';
            units.forEach((_, i) => {
                const s = document.createElement('div');
                s.className = `crmts-slot ${topoClass} ${built[i] ? 'filled' : ''}`;
                s.innerHTML = built[i] ? formatStimulusTextHTML(built[i]) : '';
                slotsDiv.appendChild(s);
                if (i === animateIdx && window.AlfaAnimations && typeof window.AlfaAnimations.animateSlotFill === 'function') {
                    window.AlfaAnimations.animateSlotFill(s);
                }
            });
        };

        tilePool.forEach(ch => {
            const t = document.createElement('button');
            t.type = 'button';
            t.className = `letter-tile ${topoClass}`;
            t.innerHTML = formatStimulusTextHTML(ch);
            t.dataset.rawUnit = ch;
            attachCRMTSUnitInteraction(t, () => slotsDiv, () => {
                if (blockClicks || built.length >= units.length) return;
                const expectedUnit = units[built.length];
                if (ch === expectedUnit) {
                    playSound('click');
                    slotErrors = 0;
                    t.classList.add('used');
                    built.push(ch);
                    refreshSlots(built.length - 1);
                    if (built.length === units.length) handleAnswer(true, slotsDiv);
                } else {
                    slotErrors++;
                    session.attemptsOnCurrent++;
                    playSound('click');
                    if (session.isProbeMode) {
                        handleAnswer(false, slotsDiv);
                        return;
                    }
                    t.classList.add('feedback-error');
                    if (window.AlfaAnimations && typeof window.AlfaAnimations.shakeElement === 'function') {
                        window.AlfaAnimations.shakeElement(t);
                    }
                    setTimeout(() => t.classList.remove('feedback-error'), 350);

                    if (slotErrors >= 2) {
                        slotErrors = 0;
                        const rightBtn = allTileBtns.find(b => !b.classList.contains('used') && b.dataset.rawUnit === expectedUnit);
                        if (rightBtn) {
                            rightBtn.classList.add('errorless-prompt');
                            setTimeout(() => {
                                rightBtn.classList.remove('errorless-prompt');
                                rightBtn.classList.add('used');
                                built.push(expectedUnit);
                                refreshSlots(built.length - 1);
                                if (built.length === units.length) handleAnswer(true, slotsDiv);
                            }, 420);
                        }
                    }
                }
            });
            allTileBtns.push(t);
            poolDiv.appendChild(t);
        });

        refreshSlots();
        wrap.appendChild(slotsDiv);
        wrap.appendChild(poolDiv);
        compArea.appendChild(wrap);
        abaDock.style.display = 'flex';
        applyDMTSWrapperIfEnabled(modelArea, compArea, cycCfg.sdChannel1 !== 'AUDIO', cycCfg.dmtsDelay, cycCfg.timeoutSec);
        return;
    }

    const opts = generateComparisons(rawTarget);
    opts.forEach(opt => {
        const btn = document.createElement('div');
        btn.className = `comp-card ${cycCfg.compChannel === 'IMAGE' ? 'img-only' : topoClass}`;
        btn.innerHTML = renderStudioChannelStimulusHTML(opt, cycCfg.compChannel || 'TEXT', topoClass, 3.6);
        const isCorrect = (getNormalizedWordKey(opt) === cleanTarget);
        btn.dataset.correct = isCorrect;
        bindMTSCardInteraction(btn, isCorrect);
        compArea.appendChild(btn);
    });
    applyDMTSWrapperIfEnabled(modelArea, compArea, cycCfg.sdChannel1 !== 'AUDIO', cycCfg.dmtsDelay, cycCfg.timeoutSec);
}

function isVowelChar(ch) {
    return /^[AEIOUÁÉÍÓÚÂÊÔÃÕÜ]$/i.test(ch);
}

/* FORMATAÇÃO VISUAL: WRAPPER HORIZONTAL ANTI-QUEBRA DE SÍLABAS + CURSIVA + b/d/p/q */
function formatStimulusTextHTML(text, modId, forceVisualCue = false, forcePlainBlack = false) {
    const rawStr = String(text || '').trim();
    if (!rawStr) return '';

    const activeModId = modId || (session ? session.phase : '');
    const fontKey = getActiveFontKeyForModule(activeModId);

    const isSingleCharLower = (rawStr.length === 1 && rawStr === rawStr.toLowerCase() && rawStr !== rawStr.toUpperCase());
    const strippedStr = isSingleCharLower
        ? rawStr
        : (rawStr.includes(' ') ? rawStr : rawStr.replace(/[;\/\-]+\s*/g, ''));

    const cleanDisplayStr = isSingleCharLower
        ? strippedStr
        : formatTextForFontCase(strippedStr, fontKey);

    if (forcePlainBlack || isSingleCharLower || (session && (session.isProbeMode || session.isPreTestChain) && !forceVisualCue)) {
        return cleanDisplayStr;
    }

    const cap = getTaskCapabilities(activeModId);
    const tCfg = getTaskConfig(activeModId);
    const useColorCV = forceVisualCue || (cap.canColorCV && tCfg && tCfg.colorCV);
    const useSylBox = forceVisualCue || (cap.canSylBox && tCfg && tCfg.sylBox);
    if (!useColorCV && !useSylBox) return cleanDisplayStr;

    const colorizeSegment = (seg) => {
        if (!useColorCV) return seg;
        return seg.split('').map(ch => {
            if (!/[A-ZÁÉÍÓÚÂÊÔÃÕÇÜ]/i.test(ch)) return ch;
            const colorHex = isVowelChar(ch) ? '#EF4444' : '#0F172A';
            return `<span style="color:${colorHex};">${ch}</span>`;
        }).join('');
    };

    const boxStyle = `display:inline-flex; align-items:center; justify-content:center; border:2.5px solid #2563EB; border-radius:10px; padding:1px 7px; background:#fff; white-space:nowrap;`;

    if (useSylBox && !rawStr.includes(' ')) {
        const explicitSyls = extractExplicitSyllables(rawStr);
        let scaleStyle = '';
        if (explicitSyls.length >= 4) scaleStyle = 'font-size:0.72em;';
        else if (explicitSyls.length === 3) scaleStyle = 'font-size:0.84em;';

        const innerBoxes = explicitSyls.map((s, idx) => {
            let displaySyl = s;
            if (fontKey === 'SCHOOL') {
                if (explicitSyls.length > 1 && idx === 0 && strippedStr.length >= 3) {
                    const low = s.toLowerCase();
                    displaySyl = low.charAt(0).toUpperCase() + low.slice(1);
                } else {
                    displaySyl = s.toLowerCase();
                }
            } else if (fontKey === 'LOWER') {
                displaySyl = s.toLowerCase();
            }
            return `<span class="syl-box-item" style="${boxStyle}">${colorizeSegment(displaySyl)}</span>`;
        }).join('');

        return `<span class="syl-boxes-row" style="display:inline-flex; flex-wrap:nowrap; align-items:center; justify-content:center; gap:6px; white-space:nowrap; ${scaleStyle}">${innerBoxes}</span>`;
    }

    return `<span style="display:inline-flex; flex-wrap:nowrap; align-items:center; justify-content:center; white-space:nowrap;">${colorizeSegment(cleanDisplayStr)}</span>`;
}

function getPhoneticAudioModel(target) {
    return getNormalizedWordKey(target);
}

/* ============================================================================
   13. RENDERIZADORES ESPECIALIZADOS (SLIDE CONTÍNUO, ENCAIXE CRMTS, EX_TYPO_GEN)
   ============================================================================ */
function showPhonemeCorrectivePopup(letter, varIdx, onDismissCallback) {
    playPhonemeAudioFile(letter, varIdx, true);
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed; inset:0; background:rgba(15,23,42,0.65); z-index:9200; display:flex; align-items:center; justify-content:center; backdrop-filter:blur(4px);';
    overlay.innerHTML = `
        <div style="background:#fff; border-radius:24px; padding:26px 32px; max-width:420px; width:90%; text-align:center; box-shadow:0 20px 50px rgba(0,0,0,0.25); border:2px solid var(--warning);">
            <div class="mouth-articulatory-box" style="margin:8px auto 14px auto; width:190px; height:190px;">
                ${buildMouthImgTagWithFallback(letter, varIdx)}
                <div style="display:none; flex-direction:column; align-items:center; justify-content:center; color:var(--primary-dark); font-weight:900;">
                    <span style="font-size:4rem;">${letter}</span>
                </div>
            </div>
            <div style="display:flex; gap:10px; justify-content:center; margin-top:14px;">
                <button type="button" class="btn-action btn-cancel" id="btn-corr-replay" style="flex:1;">${UI_SVGS.volumeSm} Ouvir</button>
                <button type="button" class="btn-action" id="btn-corr-continue" style="flex:1; background:var(--success);">Continuar</button>
            </div>
        </div>
    `;
    document.body.appendChild(overlay);
    overlay.querySelector('#btn-corr-replay').onclick = () => playPhonemeAudioFile(letter, varIdx, true);
    overlay.querySelector('#btn-corr-continue').onclick = () => {
        overlay.remove();
        if (typeof onDismissCallback === 'function') onDismissCallback();
    };
}

function renderSpecializedEidosTrial(subType, target, modelArea, compArea, badge, abaDock, fluencyPill) {
    const topoClass = getTopographicClasses();
    const numOpts = getEffectiveOptsForCurrentSession();

    if (window.AlfaAnimations && typeof window.AlfaAnimations.stopHoldSlide === 'function') {
        window.AlfaAnimations.stopHoldSlide();
    }

    if (subType === 'PHON_CHECKPOINT') {
        const letter = target.letter || 'A';
        const varIdx = target.varIdx || '1';
        const displayLetter = formatStimulusTextHTML(letter, session.phase, false, true);
        const isRetrain = session.phonData && session.phonData.isRetrainingErrors;
        badge.innerText = isRetrain
            ? `${session.eidosMod.title} • Retreino`
            : `${session.eidosMod.title} • Sondagem (${session.currentTrialIdx + 1}/${session.trials.length})`;

        modelArea.style.minHeight = '160px';
        modelArea.innerHTML = `
            <div class="model-card ${topoClass}" style="font-size:5.2rem; min-width:210px; min-height:150px; border-style:solid;">
                ${displayLetter}
            </div>
        `;

        compArea.innerHTML = `
            <div style="display:flex; gap:16px; justify-content:center; flex-wrap:wrap;">
                <button type="button" class="btn-action" id="chk-btn-fail" style="background:var(--danger); padding:16px 28px; font-size:1.1rem;">
                    ✕ Reforçar
                </button>
                <button type="button" class="btn-action" id="chk-btn-pass" style="background:var(--success); padding:16px 28px; font-size:1.1rem;">
                    ✓ Dominou
                </button>
            </div>
        `;

        document.getElementById('chk-btn-pass').onclick = () => {
            if (blockClicks) return;
            blockClicks = true;
            playSound('win');
            if (!state.phonemeMastery) state.phonemeMastery = {};
            state.phonemeMastery[target.id] = 'RETIDO_SEM_MODELO';
            session.stats.c1.indep++;
            if (typeof logCurrentTrialOutcome === 'function') logCurrentTrialOutcome('I');
            advanceTrial();
        };

        document.getElementById('chk-btn-fail').onclick = () => {
            if (blockClicks) return;
            blockClicks = true;
            playSound('click');
            session.probeGateFailed = true;
            session.stats.c1.erro++;
            if (typeof logCurrentTrialOutcome === 'function') logCurrentTrialOutcome('N');
            if (!state.reviewHighlights) state.reviewHighlights = {};
            state.reviewHighlights[letter] = true;
            if (!state.phonemeMastery) state.phonemeMastery = {};
            state.phonemeMastery[target.id] = 'PRECISA_REFORCO';
            if (session.phonData && !session.phonData.failedPhonemes.some(f => f.id === target.id)) {
                session.phonData.failedPhonemes.push(target);
            }
            showPhonemeCorrectivePopup(letter, varIdx, () => {
                advanceTrial();
            });
        };

        setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
        return;
    }

    if (subType === 'PHON_MODELING') {
        const cyc = session.currentCycle;

        if (cyc === 5) {
            renderSpecializedEidosTrial('SYL_BUILD_SLIDER', target, modelArea, compArea, badge, abaDock, fluencyPill);
            badge.innerText = `Ciclo 5: Fusão Silábica (${target})`;
            return;
        }

        const letter = target.letter || (session.eidosMod ? session.eidosMod.letter : 'A');
        const varIdx = target.varIdx || (session.eidosMod ? session.eidosMod.varIdx : '1');
        const titleLabel = target.title || letter;
        const displayLetter = formatStimulusTextHTML(letter, session.phase, false, true);

        if (cyc === 0) {
            badge.innerText = `Pré-Teste: ${titleLabel}`;
            modelArea.style.minHeight = '160px';
            modelArea.innerHTML = `<div class="model-card ${topoClass}" style="font-size:5rem; border-style:solid;">${displayLetter}</div>`;
            abaDock.style.display = 'flex';
            setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
            return;
        }

        if (cyc === 1) {
            badge.innerText = `Ciclo 1: Modelagem (${titleLabel})`;
            modelArea.style.minHeight = '210px';
            modelArea.innerHTML = `
                <div style="display:flex; align-items:center; justify-content:center; gap:22px; flex-wrap:wrap;">
                    <div class="mouth-articulatory-box" style="width:190px; height:190px;">
                        ${buildMouthImgTagWithFallback(letter, varIdx)}
                        <div style="display:none; flex-direction:column; align-items:center; justify-content:center; color:var(--primary-dark); font-weight:900;">
                            <span style="font-size:4rem;" class="${topoClass}">${displayLetter}</span>
                        </div>
                    </div>
                    <div style="display:flex; flex-direction:column; align-items:center; gap:10px;">
                        <div class="model-card ${topoClass}" style="min-width:130px; min-height:110px; font-size:3.8rem; padding:12px 24px;">${displayLetter}</div>
                        <button type="button" class="btn-action" id="btn-listen-train-phoneme" style="padding:10px 20px; font-size:0.95rem; border-radius:14px;">
                            ${UI_SVGS.volumeSm} Ouvir
                        </button>
                    </div>
                </div>
            `;

            compArea.innerHTML = `
                <div style="width:100%; max-width:660px; display:flex; flex-direction:column; align-items:center;">
                    <div id="phon-drag-track" class="drag-track">
                        <div id="phon-drag-fill" style="position:absolute; left:0; top:0; bottom:0; width:0px; background:var(--primary-light); pointer-events:none;"></div>
                        <div style="position:absolute; right:22px; display:flex; align-items:center; gap:6px; color:var(--text-light); font-weight:900; font-size:0.95rem; pointer-events:none;">
                            ${UI_SVGS.checkCircle}
                        </div>
                        <div id="phon-drag-box" class="drag-box ${topoClass}" style="transform:translateX(0px);">${displayLetter}</div>
                    </div>
                </div>
            `;

            document.getElementById('btn-listen-train-phoneme').onclick = () => {
                playSound('click');
                playPhonemeAudioFile(letter, varIdx, true);
            };

            playPhonemeAudioFile(letter, varIdx, true);
            abaDock.style.display = 'flex';
            bindPhonemeSliderEvents('phon-drag-track', 'phon-drag-box', 'phon-drag-fill');
            setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
            return;
        }

        if (cyc === 2) {
            const isMouthMode = (target.discMode === 'MOUTH');
            badge.innerText = isMouthMode
                ? `Ciclo 2: Som → Boca (${titleLabel})`
                : `Ciclo 2: Som → Letra (${titleLabel})`;

            modelArea.style.minHeight = '135px';
            modelArea.innerHTML = `<button type="button" class="model-audio-btn" id="btn-phon-disc-audio">${UI_SVGS.volume}</button>`;
            document.getElementById('btn-phon-disc-audio').onclick = () => playPhonemeAudioFile(letter, varIdx, false);
            playPhonemeAudioFile(letter, varIdx, false);

            const allPhon = getEffectivePhonologicalModules().filter(m => !m.isCheckpoint);
            const distItems = shuffleArray(
                (session.phonData && session.phonData.distractors.length >= 2)
                    ? session.phonData.distractors
                    : allPhon.filter(m => m.letter !== letter)
            ).slice(0, 2);

            const choices = shuffleArray([
                { letter, varIdx, isCorrect: true },
                ...distItems.map(d => ({ letter: d.letter, varIdx: d.varIdx || '1', isCorrect: false }))
            ]);

            choices.forEach(ch => {
                const btn = document.createElement('div');
                btn.className = `comp-card ${topoClass}`;
                const chDisp = formatStimulusTextHTML(ch.letter, session.phase, false, true);
                if (isMouthMode) {
                    btn.style.padding = '10px';
                    btn.innerHTML = `
                        <div style="width:115px; height:115px; display:flex; align-items:center; justify-content:center;">
                            ${buildMouthImgTagWithFallback(ch.letter, ch.varIdx, 'width:110px; height:110px; object-fit:contain; border-radius:14px;')}
                            <span style="display:none; font-size:2.4rem; font-weight:900;">${chDisp}</span>
                        </div>
                    `;
                } else {
                    btn.innerHTML = chDisp;
                }
                btn.dataset.correct = ch.isCorrect;
                bindMTSCardInteraction(btn, ch.isCorrect);
                compArea.appendChild(btn);
            });

            setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
            return;
        }

        const isOverlearning = (cyc === 4);
        badge.innerText = isOverlearning
            ? `Ciclo 4: Revisão (${titleLabel})`
            : `Ciclo 3: Produção Autônoma (${titleLabel})`;

        modelArea.style.minHeight = '20px';

        compArea.innerHTML = `
            <div style="width:100%; max-width:680px; display:flex; flex-direction:column; align-items:center; padding:10px 0;">
                <div id="phon-drag-track" class="drag-track">
                    <div id="phon-drag-fill" style="position:absolute; left:0; top:0; bottom:0; width:0px; background:var(--primary-light); pointer-events:none;"></div>
                    <div style="position:absolute; right:22px; display:flex; align-items:center; gap:6px; color:var(--text-light); font-weight:900; font-size:0.95rem; pointer-events:none;">
                        ${UI_SVGS.checkCircle}
                    </div>
                    <div id="phon-drag-box" class="drag-box ${topoClass}" style="transform:translateX(0px);">${displayLetter}</div>
                </div>
            </div>
        `;

        abaDock.style.display = 'flex';
        bindPhonemeSliderEvents('phon-drag-track', 'phon-drag-box', 'phon-drag-fill');
        setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
        return;
    }

    if (subType === 'PALAVRARIO_TRAIN') {
        if (session.currentCycle === 1) {
            const prevCycle = session.currentCycle;
            session.currentCycle = 2;
            renderSpecializedEidosTrial('EQUIV_4STEPS_MM', target, modelArea, compArea, badge, abaDock, fluencyPill);
            session.currentCycle = prevCycle;
            badge.innerText = `${session.eidosMod.title} • Etapa 1/3: Composto (BC → C)`;
            return;
        }
        if (session.currentCycle === 2) {
            const prevCycle = session.currentCycle;
            session.currentCycle = 1;
            renderSpecializedEidosTrial('SYL_WORD_BUILD', target, modelArea, compArea, badge, abaDock, fluencyPill);
            session.currentCycle = prevCycle;
            badge.innerText = `${session.eidosMod.title} • Etapa 2/3: Construção`;
            return;
        }
        if (session.currentCycle === 3) {
            renderSpecializedEidosTrial('FADEOUT_COLOR_MM', target, modelArea, compArea, badge, abaDock, fluencyPill);
            badge.innerText = `${session.eidosMod.title} • Etapa 3/3: Desmame Preto`;
            return;
        }
    }

    if (subType === 'FADEOUT_COLOR_MM') {
        badge.innerText = `3.2 Desmame (Cor → Preto)`;
        const groupWords = Array.isArray(target) ? target : ['BOLA', 'MALA', 'SAPO'];
        modelArea.style.minHeight = '0px';

        const pairs = groupWords.map(w => {
            const cleanW = getNormalizedWordKey(w);
            return {
                id: cleanW,
                leftHTML: formatStimulusTextHTML(w, session.phase, true, false),
                rightHTML: `<span style="color:#0F172A;">${formatStimulusTextHTML(cleanW, session.phase, false, true)}</span>`,
                speak: cleanW
            };
        });

        renderHorizontalMultiMTSBoard(compArea, pairs, {
            topoClass,
            onPairSuccess: (mData) => { if (!session.isProbeMode) speakTTS(mData.speak); }
        });
        abaDock.style.display = 'flex';
        setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
        return;
    }

    if (subType === 'CASE_GEN_MM') {
        badge.innerText = `3.3 MAIÚSCULA ↔ minúscula`;
        const groupWords = Array.isArray(target) ? target : ['BOLA', 'GATO', 'SAPO'];
        modelArea.style.minHeight = '0px';

        const pairs = groupWords.map(w => {
            const cleanW = getNormalizedWordKey(w);
            return {
                id: cleanW,
                leftHTML: `<span style="text-transform:uppercase;">${cleanW}</span>`,
                rightHTML: `<span class="topo-lower">${cleanW.toLowerCase()}</span>`,
                rightExtraClass: 'topo-lower',
                speak: cleanW
            };
        });

        renderHorizontalMultiMTSBoard(compArea, pairs, {
            topoClass: '',
            onPairSuccess: (mData) => { if (!session.isProbeMode) speakTTS(mData.speak); }
        });
        abaDock.style.display = 'flex';
        setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
        return;
    }

    if (subType === 'TYPO_GEN_MM') {
        const pairMode = (target && target.pairMode) ? target.pairMode : 'UPPER_CURSIVE';
        const groupWords = (target && Array.isArray(target.words)) ? target.words : (Array.isArray(target) ? target : ['BOLA', 'GATO', 'MALA']);
        modelArea.style.minHeight = '0px';

        let modeTitle = 'Bastão ↔ Cursiva';
        if (pairMode === 'LOWER_CURSIVE') modeTitle = 'minúscula ↔ Cursiva';
        else if (pairMode === 'CURSIVE_UPPER') modeTitle = 'Cursiva ↔ Bastão';
        badge.innerText = `Generalização Tipográfica • ${modeTitle}`;

        const pairs = groupWords.map(w => {
            const cleanW = getNormalizedWordKey(w);
            const cursiveStr = formatTextForFontCase(cleanW, 'SCHOOL');

            if (pairMode === 'LOWER_CURSIVE') {
                return {
                    id: cleanW,
                    leftHTML: `<span class="topo-lower">${cleanW.toLowerCase()}</span>`,
                    leftExtraClass: 'topo-lower',
                    rightHTML: `<span class="topo-school">${cursiveStr}</span>`,
                    rightExtraClass: 'topo-school',
                    speak: cleanW
                };
            }
            if (pairMode === 'CURSIVE_UPPER') {
                return {
                    id: cleanW,
                    leftHTML: `<span class="topo-school">${cursiveStr}</span>`,
                    leftExtraClass: 'topo-school',
                    rightHTML: `<span style="text-transform:uppercase;">${cleanW}</span>`,
                    rightExtraClass: '',
                    speak: cleanW
                };
            }
            return {
                id: cleanW,
                leftHTML: `<span style="text-transform:uppercase;">${cleanW}</span>`,
                leftExtraClass: '',
                rightHTML: `<span class="topo-school">${cursiveStr}</span>`,
                rightExtraClass: 'topo-school',
                speak: cleanW
            };
        });

        renderHorizontalMultiMTSBoard(compArea, pairs, {
            topoClass: '',
            onPairSuccess: (mData) => { if (!session.isProbeMode) speakTTS(mData.speak); }
        });
        abaDock.style.display = 'flex';
        setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
        return;
    }

    if (subType === 'NARRATIVE_COHERENCE') {
        if (target && Array.isArray(target.steps)) {
            renderSpecializedEidosTrial('CHRONO_SEQ', target, modelArea, compArea, badge, abaDock, fluencyPill);
            return;
        } else {
            renderSpecializedEidosTrial('INTRUDER_WORD', target, modelArea, compArea, badge, abaDock, fluencyPill);
            return;
        }
    }

    /* SLIDE SILÁBICO INTELIGENTE: FUSÃO PROGRESSIVA CONSOANTE -> VOGAL -> SÍLABA (ECO APÓS 300ms) */
    if (subType === 'SYL_BUILD_SLIDER') {
        const sylStr = String(target || 'FA').trim().toUpperCase();
        const consChar = sylStr.charAt(0) || 'F';
        const vowChar = sylStr.slice(1) || 'A';
        const dispCons = formatStimulusTextHTML(consChar, session.phase, false, true);
        const dispVow = formatStimulusTextHTML(vowChar, session.phase, false, true);
        const dispSyl = formatStimulusTextHTML(sylStr, session.phase, false, true);
        const modTitle = session.eidosMod ? session.eidosMod.title : 'Fusão Silábica';

        if (session.currentCycle === 1 || session.currentCycle === 5) {
            badge.innerText = `${modTitle} • Fusão (${sylStr})`;
            modelArea.style.minHeight = '30px';

            compArea.innerHTML = `
                <div class="syl-fusion-wrapper">
                    <div id="syl-fusion-track" class="drag-track syl-fusion-track">
                        <div id="syl-fusion-fill" class="syl-fusion-fill"></div>
                        <div id="syl-fusion-cons" class="drag-box syl-fusion-cons ${topoClass}" style="transform:translateX(0px);">${dispCons}</div>
                        <div id="syl-fusion-vow" class="syl-fusion-vow ${topoClass}">${dispVow}</div>
                        <div id="syl-fusion-result" class="syl-fusion-result ${topoClass}" style="display:none;">
                            <span>${dispSyl}</span>
                            <button type="button" id="btn-syl-fusion-replay" class="syl-fusion-replay-btn" title="Repetir fusão">${UI_SVGS.replay}</button>
                        </div>
                    </div>
                </div>
            `;

            abaDock.style.display = 'flex';
            bindSyllableFusionSlider('syl-fusion-track', 'syl-fusion-cons', 'syl-fusion-vow', 'syl-fusion-fill', 'syl-fusion-result', sylStr);
            setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
            return;
        } else if (session.currentCycle === 2) {
            badge.innerText = `${modTitle} • Auditivo`;
            modelArea.innerHTML = `<button type="button" class="model-audio-btn" onclick="speakTTS('${sylStr}')">${UI_SVGS.volume}</button>`;
            speakTTS(sylStr);
            const opts = generateComparisons(sylStr);
            opts.forEach(opt => {
                const btn = document.createElement('div');
                btn.className = `comp-card ${topoClass}`;
                btn.innerHTML = formatStimulusTextHTML(opt, session.phase, true, false);
                const isCorrect = (opt === sylStr);
                btn.dataset.correct = isCorrect;
                bindMTSCardInteraction(btn, isCorrect);
                compArea.appendChild(btn);
            });
            applyDMTSWrapperIfEnabled(modelArea, compArea, false);
            return;
        } else {
            badge.innerText = `${modTitle} • Leitura Oral`;
            modelArea.innerHTML = `<div class="model-card ${topoClass}" style="font-size:4.5rem;">${formatStimulusTextHTML(sylStr, session.phase, !session.isProbeMode, session.isProbeMode)}</div>`;
            abaDock.style.display = 'flex';
            setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
            return;
        }
    }

    if (subType === 'TRACKING') {
        badge.innerText = `1.1 Rastreio Visual`;
        const words = String(target).trim().split(/\s+/);
        const total = words.length;
        let formattedLines = '';

        if (total >= 6) {
            const l1End = Math.ceil(total / 3);
            const l2End = Math.ceil((total * 2) / 3);
            const line1 = words.slice(0, l1End).map(w => formatStimulusTextHTML(w)).join(' ');
            const line2 = words.slice(l1End, l2End).map(w => formatStimulusTextHTML(w)).join(' ');
            const line3 = words.slice(l2End).map(w => formatStimulusTextHTML(w)).join(' ');
            formattedLines = `<span class="anchor-dot-start"></span>${line1}<br>${line2}<br>${line3}<span class="anchor-square-end"></span>`;
        } else {
            const mid = Math.ceil(total / 2);
            const line1 = words.slice(0, mid).map(w => formatStimulusTextHTML(w)).join(' ');
            const line2 = words.slice(mid).map(w => formatStimulusTextHTML(w)).join(' ');
            formattedLines = `<span class="anchor-dot-start"></span>${line1}<br>${line2}<span class="anchor-square-end"></span>`;
        }

        modelArea.innerHTML = `<div class="tracking-multiline-box ${topoClass}">${formattedLines}</div>`;
        abaDock.style.display = 'flex';
        setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
        return;
    }

    if (subType === 'SYM_DISC') {
        badge.innerText = `1.2 Discriminação de Símbolos`;
        const isHighlighted = !session.isProbeMode && state.reviewHighlights && state.reviewHighlights[target];
        const highlightStyle = isHighlighted ? 'border-color: var(--warning); background-color: var(--warning-light);' : '';

        modelArea.innerHTML = `<div class="model-card" style="font-size:2.2rem; ${highlightStyle}">LETRA</div>`;
        const distractors = shuffleArray(['7', '4', '9', '★', '☀', '♣', '8', '♥']).slice(0, numOpts - 1);
        const opts = shuffleArray([target, ...distractors]);
        opts.forEach(opt => {
            const btn = document.createElement('div');
            btn.className = `comp-card ${topoClass}`;
            if (opt === target && isHighlighted) {
                btn.style.borderColor = 'var(--warning)';
                btn.style.backgroundColor = 'var(--warning-light)';
            }
            btn.innerHTML = formatStimulusTextHTML(opt);
            const isCorrect = (opt === target);
            btn.dataset.correct = isCorrect;
            bindMTSCardInteraction(btn, isCorrect);
            compArea.appendChild(btn);
        });
        applyDMTSWrapperIfEnabled(modelArea, compArea, true);
        return;
    }

    if (['WORD_IDENT_MM', 'CLASS_TOTAL_MM', 'FIG_WORD_MM', 'SEMANTIC_CAT_MM'].includes(subType)) {
        if (subType === 'WORD_IDENT_MM' && session.currentCycle === 1) {
            badge.innerText = `1.5 Identidade de Palavras • Simples`;
            const wordsArr = Array.isArray(target) ? target : [String(target || 'BOLA')];
            const singleWord = getNormalizedWordKey(wordsArr[0]);
            const isHighlighted = !session.isProbeMode && state.reviewHighlights && state.reviewHighlights[singleWord];
            const highlightStyle = isHighlighted ? 'border-color: var(--warning); background-color: var(--warning-light);' : '';

            modelArea.style.minHeight = '135px';
            modelArea.innerHTML = `<div class="model-card ${topoClass}" style="${highlightStyle}">${formatStimulusTextHTML(singleWord)}</div>`;
            const distractors = shuffleArray(session.pool.map(w => getNormalizedWordKey(w)).filter(w => w !== singleWord)).slice(0, numOpts - 1);
            const opts = shuffleArray([singleWord, ...distractors]);
            opts.forEach(opt => {
                const btn = document.createElement('div');
                btn.className = `comp-card ${topoClass}`;
                btn.innerHTML = formatStimulusTextHTML(opt);
                const isCorrect = (opt === singleWord);
                btn.dataset.correct = isCorrect;
                bindMTSCardInteraction(btn, isCorrect);
                compArea.appendChild(btn);
            });
            applyDMTSWrapperIfEnabled(modelArea, compArea, true);
            return;
        }

        let pairs = [];
        if (subType === 'WORD_IDENT_MM') {
            badge.innerText = `1.5 Identidade de Palavras • Multi-MTS`;
            const words = Array.isArray(target) ? target : ['BOLA', 'MALA', 'SAPO'];
            pairs = words.map(w => {
                const cw = getNormalizedWordKey(w);
                return { id: cw, leftHTML: formatStimulusTextHTML(w), rightHTML: formatStimulusTextHTML(w), speak: cw };
            });
        } else if (subType === 'CLASS_TOTAL_MM') {
            badge.innerText = `Estrutura Total`;
            const vPick = shuffleArray(vowels)[0];
            const cPick = shuffleArray(['F','M','L','P','B','T','S'])[0];
            const sPick = shuffleArray(['FA','MA','LA','BO','TA','SA'])[0];
            const wPick = shuffleArray(['BOLA','GATO','MALA','FACA','SAPO'])[0];
            pairs = [
                { id: 'VOGAL', leftHTML: formatStimulusTextHTML(vPick), rightHTML: 'VOGAL', speak: vPick },
                { id: 'CONSOANTE', leftHTML: formatStimulusTextHTML(cPick), rightHTML: 'CONSOANTE', speak: cPick },
                { id: 'SÍLABA', leftHTML: formatStimulusTextHTML(sPick), rightHTML: 'SÍLABA', speak: sPick },
                { id: 'PALAVRA', leftHTML: formatStimulusTextHTML(wPick), rightHTML: 'PALAVRA', speak: wPick }
            ];
        } else if (subType === 'FIG_WORD_MM') {
            badge.innerText = `Relação Figura-Palavra`;
            const words = Array.isArray(target) ? target : ['BOLA', 'GATO', 'BOLO'];
            pairs = words.map(w => {
                const cw = getNormalizedWordKey(w);
                return {
                    id: cw,
                    leftHTML: getWordVisualRepresentationHTML(cw, 3.2),
                    rightHTML: formatStimulusTextHTML(w),
                    speak: cw
                };
            });
        } else if (subType === 'SEMANTIC_CAT_MM') {
            badge.innerText = `Categorização Semântica`;
            const words = Array.isArray(target) ? target : ['GATO', 'BOLO', 'BOLA'];
            pairs = words.map((w, idx) => {
                const cw = getNormalizedWordKey(w);
                const wObj = WORD_BANK[cw] || { cat: 'OBJETO' };
                return { id: `${cw}_${idx}`, matchCat: wObj.cat, leftHTML: formatStimulusTextHTML(w), rightHTML: wObj.cat, speak: cw };
            });
        }

        modelArea.style.minHeight = '0px';
        renderHorizontalMultiMTSBoard(compArea, pairs, {
            topoClass,
            onModelTap: (p) => { if (p.speak && !session.isProbeMode) speakTTS(p.speak); },
            isMatchFn: (mData, cData) => (subType === 'SEMANTIC_CAT_MM')
                ? (mData.matchCat === cData.matchCat)
                : (mData.id === cData.id)
        });
        abaDock.style.display = 'flex';
        setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
        return;
    }

    if (subType === 'MIRROR_GRAPH') {
        badge.innerText = `1.3 Orientação Espacial`;
        modelArea.innerHTML = `<div class="model-card" style="font-size:4.4rem;">${target}</div>`;
        const transforms = [
            { label: target, style: '', correct: true },
            { label: target, style: 'transform: scaleX(-1);', correct: false },
            { label: target, style: 'transform: scaleY(-1);', correct: false },
            { label: target, style: 'transform: rotate(180deg);', correct: false }
        ].slice(0, numOpts);
        shuffleArray(transforms).forEach(item => {
            const btn = document.createElement('div');
            btn.className = 'comp-card';
            btn.innerHTML = `<span style="display:inline-block; ${item.style}">${item.label}</span>`;
            btn.dataset.correct = item.correct;
            bindMTSCardInteraction(btn, item.correct);
            compArea.appendChild(btn);
        });
        applyDMTSWrapperIfEnabled(modelArea, compArea, true);
        return;
    }

    if (subType === 'RHYME' || subType === 'ALLITERATION') {
        const isRhyme = subType === 'RHYME';
        badge.innerText = isRhyme ? `Rimas` : `Aliteração`;
        modelArea.innerHTML = `<button type="button" class="model-audio-btn" onclick="speakTTS('${target.target}')">${UI_SVGS.volume}</button>`;
        speakTTS(target.target);

        const rawOpts = [target.match, ...target.distractors.slice(0, numOpts - 1)];
        shuffleArray(rawOpts).forEach(wKey => {
            const btn = document.createElement('div');
            if (hasValidVisualRepresentation(wKey)) {
                btn.className = 'comp-card img-only';
                btn.innerHTML = getWordVisualRepresentationHTML(wKey, 3.8);
            } else {
                btn.className = `comp-card ${topoClass}`;
                btn.innerHTML = formatStimulusTextHTML(wKey);
            }
            const isCorrect = (wKey === target.match);
            btn.dataset.correct = isCorrect;
            bindMTSCardInteraction(btn, isCorrect);
            compArea.appendChild(btn);
        });
        setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
        return;
    }

    if (subType === 'SYL_COUNT') {
        badge.innerText = `Segmentação Silábica`;
        const cleanWord = getNormalizedWordKey(target);
        const expectedCount = getExplicitSyllableCount(target);
        let tapCount = 0;
        modelArea.innerHTML = `<button type="button" class="model-audio-btn" onclick="speakTTS('${cleanWord}')">${UI_SVGS.volume}</button>`;
        speakTTS(cleanWord);
        compArea.innerHTML = `
            <div style="display:flex; align-items:center; gap:18px;">
                <button type="button" id="drum-tap-btn" class="btn-action" style="font-size:1.5rem; padding:22px 36px; border-radius:24px;">
                    ${UI_SVGS.touch}
                    <span id="drum-count-val">0</span>
                </button>
                <button type="button" id="drum-reset-btn" class="btn-action btn-cancel" style="padding:22px;">Zerar</button>
                <button type="button" id="drum-confirm-btn" class="btn-action" style="background:var(--success); padding:22px 30px;">
                    ${UI_SVGS.check}
                </button>
            </div>
        `;
        abaDock.style.display = 'flex';
        document.getElementById('drum-tap-btn').onclick = () => {
            tapCount++;
            playSound('click');
            const valEl = document.getElementById('drum-count-val');
            valEl.innerText = tapCount;
            if (window.AlfaAnimations && typeof window.AlfaAnimations.pulseTarget === 'function') {
                window.AlfaAnimations.pulseTarget(valEl);
            }
        };
        document.getElementById('drum-reset-btn').onclick = () => {
            tapCount = 0;
            document.getElementById('drum-count-val').innerText = 0;
        };
        document.getElementById('drum-confirm-btn').onclick = (e) => {
            handleAnswer(tapCount === expectedCount, e.currentTarget);
        };
        setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
        return;
    }

    if (subType === 'SYL_WORD_BUILD') {
        const cleanWord = getNormalizedWordKey(target || 'MALA');
        const syllables = extractExplicitSyllables(target || 'MALA');

        if (session.currentCycle === 2) {
            badge.innerText = `3.1 Leitura Limpa`;
            modelArea.style.minHeight = '145px';
            modelArea.innerHTML = `<div class="model-card ${topoClass}" style="font-size:4.4rem;">${formatStimulusTextHTML(cleanWord, session.phase, false, true)}</div>`;
            abaDock.style.display = 'flex';
            setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
            return;
        }

        badge.innerText = `3.1 Construção por Sílabas`;
        const visualHTML = getWordVisualRepresentationHTML(cleanWord, 3.6);
        modelArea.style.minHeight = '140px';
        modelArea.innerHTML = `
            <div id="crmts-top-prompt-box" style="display:flex; align-items:center; gap:18px;">
                <button type="button" class="model-audio-btn" style="width:88px; height:88px;" onclick="speakTTS('${cleanWord}')">
                    ${UI_SVGS.volumeSm}
                </button>
                <div style="background:#fff; border:2px solid var(--border); border-radius:20px; padding:12px 18px; box-shadow:var(--shadow-card);">
                    ${visualHTML}
                </div>
            </div>
        `;
        speakTTS(cleanWord);

        const distractors = shuffleArray(['FA','LA','MA','SA','VA','BO','TA','PA'].filter(s => !syllables.includes(s))).slice(0, 3);
        const tilePool = shuffleArray([...syllables, ...distractors]);
        let built = [];
        let slotErrors = 0;
        const allTileBtns = [];

        const wrap = document.createElement('div');
        wrap.style.display = 'flex';
        wrap.style.flexDirection = 'column';
        wrap.style.alignItems = 'center';

        const slotsDiv = document.createElement('div');
        slotsDiv.className = 'crmts-slots';
        const poolDiv = document.createElement('div');
        poolDiv.className = 'crmts-pool';

        function refreshSylSlots(animateIdx = -1) {
            slotsDiv.innerHTML = '';
            syllables.forEach((_, idx) => {
                const s = document.createElement('div');
                s.className = `crmts-slot ${topoClass} ${built[idx] ? 'filled' : ''}`;
                s.innerHTML = built[idx] ? formatStimulusTextHTML(built[idx].syl, session.phase, true, false) : '';
                slotsDiv.appendChild(s);
                if (idx === animateIdx && window.AlfaAnimations && typeof window.AlfaAnimations.animateSlotFill === 'function') {
                    window.AlfaAnimations.animateSlotFill(s);
                }
            });
        }

    function triggerReadingWithoutCueGate() {
            session.currentCrmtsOutcome = (session.attemptsOnCurrent === 0) ? 'I' : 'D';
            session.attemptsOnCurrent = 0;
            trialStartTime = Date.now();
            const promptBox = document.getElementById('crmts-top-prompt-box');
            if (promptBox) promptBox.style.display = 'none';
            poolDiv.innerHTML = '';
        }

        tilePool.forEach(syl => {
            const t = document.createElement('button');
            t.type = 'button';
            t.className = `letter-tile ${topoClass}`;
            t.innerHTML = formatStimulusTextHTML(syl, session.phase, true, false);
            t.dataset.rawSyl = syl;
            attachCRMTSUnitInteraction(t, () => slotsDiv, () => {
                if (blockClicks || built.length >= syllables.length) return;
                const expectedSyl = syllables[built.length];
                if (syl === expectedSyl) {
                    playSound('click');
                    slotErrors = 0;
                    t.classList.add('used');
                    built.push({ syl, tileEl: t });
                    refreshSylSlots(built.length - 1);
                    if (built.length === syllables.length) {
                        playSound('win');
                        triggerReadingWithoutCueGate();
                    }
                } else {
                    slotErrors++;
                    session.attemptsOnCurrent++;
                    playSound('click');
                    t.classList.add('feedback-error');
                    if (window.AlfaAnimations && typeof window.AlfaAnimations.shakeElement === 'function') {
                        window.AlfaAnimations.shakeElement(t);
                    }
                    setTimeout(() => t.classList.remove('feedback-error'), 350);

                    if (slotErrors >= 2) {
                        slotErrors = 0;
                        const rightBtn = allTileBtns.find(b => !b.classList.contains('used') && b.dataset.rawSyl === expectedSyl);
                        if (rightBtn) {
                            rightBtn.classList.add('errorless-prompt');
                            setTimeout(() => {
                                rightBtn.classList.remove('errorless-prompt');
                                rightBtn.classList.add('used');
                                built.push({ syl: expectedSyl, tileEl: rightBtn });
                                refreshSylSlots(built.length - 1);
                                if (built.length === syllables.length) {
                                    triggerReadingWithoutCueGate();
                                }
                            }, 420);
                        }
                    }
                }
            });
            allTileBtns.push(t);
            poolDiv.appendChild(t);
        });

        refreshSylSlots();
        wrap.appendChild(slotsDiv);
        wrap.appendChild(poolDiv);
        compArea.appendChild(wrap);
        abaDock.style.display = 'flex';
        setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
        return;
    }

    if (subType === 'EQUIV_4STEPS_MM') {
        const rawWords = Array.isArray(target) ? target : ['BOLA', 'GATO', 'BOLO'];
        const words = rawWords.map(w => getNormalizedWordKey(w));
        abaDock.style.display = 'flex';

        if (session.currentCycle === 5) {
            badge.innerText = session.isPreTestChain
                ? `PRÉ-TESTE VAR ${session.activeVar} • Leitura (C → D)`
                : `SONDA 3/4 • Leitura Oral (C → D)`;
            modelArea.style.minHeight = '10px';
            const row = document.createElement('div');
            row.style.cssText = 'display:flex; gap:18px; flex-wrap:wrap; justify-content:center;';
            words.forEach(w => {
                const c = document.createElement('div');
                c.className = `comp-card ${topoClass}`;
                c.style.minWidth = '200px';
                c.innerHTML = formatStimulusTextHTML(w, session.phase, false, true);
                row.appendChild(c);
            });
            compArea.appendChild(row);
            setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
            return;
        }

        if (session.currentCycle === 6) {
            badge.innerText = `SONDA 4/4 • Auditiva (A → C)`;
            const targetW = words[0];
            modelArea.style.minHeight = '140px';
            modelArea.innerHTML = `<button type="button" class="model-audio-btn" onclick="speakTTS('${targetW}')">${UI_SVGS.volume}</button>`;
            speakTTS(targetW);

            shuffleArray(words).forEach(opt => {
                const btn = document.createElement('div');
                btn.className = `comp-card ${topoClass}`;
                btn.innerHTML = formatStimulusTextHTML(opt, session.phase, false, true);
                const isCorrect = (opt === targetW);
                btn.dataset.correct = isCorrect;
                bindMTSCardInteraction(btn, isCorrect);
                compArea.appendChild(btn);
            });
            setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
            return;
        }

        let pairs = [];
        if (session.currentCycle === 1) {
            badge.innerText = `TREINO 1/2 • Figuras (B → D)`;
            pairs = words.map(w => ({
                id: w,
                leftHTML: getWordVisualRepresentationHTML(w, 3.2),
                rightHTML: getWordVisualRepresentationHTML(w, 3.2)
            }));
        } else if (session.currentCycle === 2) {
            badge.innerText = `TREINO 2/2 • Composto (BC → C)`;
            pairs = words.map(w => ({
                id: w,
                leftHTML: `
                    <div style="display:flex; flex-direction:column; align-items:center; gap:6px;">
                        ${getWordVisualRepresentationHTML(w, 2.7)}
                        <span class="bc-masked-word" style="font-size:1.15rem; background:#E2E8F0; color:transparent; padding:2px 8px; border-radius:8px; border:1.5px dashed #94A3B8; transition:0.2s;">${formatStimulusTextHTML(w)}</span>
                    </div>
                `,
                rightHTML: formatStimulusTextHTML(w)
            }));
        } else if (session.currentCycle === 3) {
            badge.innerText = `SONDA 1/4 • Figura → Palavra (B → C)`;
            pairs = words.map(w => ({
                id: w,
                leftHTML: getWordVisualRepresentationHTML(w, 3.2),
                rightHTML: formatStimulusTextHTML(w, session.phase, false, true)
            }));
        } else {
            badge.innerText = `SONDA 2/4 • Palavra → Figura (C → B)`;
            pairs = words.map(w => ({
                id: w,
                leftHTML: formatStimulusTextHTML(w, session.phase, false, true),
                rightHTML: getWordVisualRepresentationHTML(w, 3.2)
            }));
        }

        modelArea.style.minHeight = '0px';
        renderHorizontalMultiMTSBoard(compArea, pairs, {
            topoClass,
            onModelTap: (p, cardM) => {
                if (session.currentCycle === 2 || (session.isPalavrarioDrawer && !session.isProbeMode && session.currentCycle === 1)) {
                    const masked = cardM.querySelector('.bc-masked-word');
                    if (masked) {
                        masked.style.background = '#FEF3C7';
                        masked.style.color = '#0F172A';
                        masked.style.borderStyle = 'solid';
                        setTimeout(() => {
                            if (!cardM.classList.contains('paired')) {
                                masked.style.background = '#E2E8F0';
                                masked.style.color = 'transparent';
                            }
                        }, 1600);
                    }
                }
            },
            onPairSuccess: (mData, cardM) => {
                const masked = cardM.querySelector('.bc-masked-word');
                if (masked) {
                    masked.style.background = '#FFFFFF';
                    masked.style.color = '#065F46';
                }
            },
            onPairError: (cardC, board) => {
                if (session.isProbeMode && session.currentCycle === 3) {
                    session.probeGateFailed = true;
                    handleAnswer(false, board);
                    return;
                }
                if (session.isProbeMode || session.attemptsOnCurrent >= 3) {
                    handleAnswer(false, board);
                }
            },
            onAllPaired: (board) => {
                if (session.currentCycle === 1 && !session.isPalavrarioDrawer) {
                    // Aguarda registro oral na dock
                } else {
                    handleAnswer(true, board);
                }
            }
        });
        setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
        return;
    }

    if (subType === 'COPY_CRMTS' || subType === 'DICT_CRMTS') {
        const isCopy = (subType === 'COPY_CRMTS');
        const cleanWord = getNormalizedWordKey(target);
        badge.innerText = isCopy ? `3.4 Transcrição e Cópia` : `3.5 Escrita sob Ditado`;

        if (isCopy) {
            modelArea.innerHTML = `<div class="model-card ${topoClass}">${formatStimulusTextHTML(cleanWord)}</div>`;
        } else {
            modelArea.innerHTML = `<button type="button" class="model-audio-btn" onclick="speakTTS('${cleanWord}')">${UI_SVGS.volume}</button>`;
            speakTTS(cleanWord);
        }

        const letters = cleanWord.split('');
        const extraDistractors = shuffleArray(['M','P','B','T','L','S','R','A','E','O'].filter(l => !letters.includes(l))).slice(0, 3);
        const tilePool = shuffleArray([...letters, ...extraDistractors]);
        let built = [];
        let slotErrors = 0;
        const allTileBtns = [];

        const wrap = document.createElement('div');
        wrap.style.display = 'flex';
        wrap.style.flexDirection = 'column';
        wrap.style.alignItems = 'center';

        const slotsDiv = document.createElement('div');
        slotsDiv.className = 'crmts-slots';
        const poolDiv = document.createElement('div');
        poolDiv.className = 'crmts-pool';

        function refreshCRMTS(animateIdx = -1) {
            slotsDiv.innerHTML = '';
            letters.forEach((_, idx) => {
                const s = document.createElement('div');
                s.className = `crmts-slot ${topoClass} ${built[idx] ? 'filled' : ''}`;
                s.innerHTML = built[idx] ? formatStimulusTextHTML(built[idx].char) : '';
                slotsDiv.appendChild(s);
                if (idx === animateIdx && window.AlfaAnimations && typeof window.AlfaAnimations.animateSlotFill === 'function') {
                    window.AlfaAnimations.animateSlotFill(s);
                }
            });
        }

        tilePool.forEach(ch => {
            const t = document.createElement('button');
            t.type = 'button';
            t.className = `letter-tile ${topoClass}`;
            t.innerHTML = formatStimulusTextHTML(ch);
            t.dataset.rawChar = ch;
            attachCRMTSUnitInteraction(t, () => slotsDiv, () => {
                if (blockClicks || built.length >= letters.length) return;
                const expectedChar = letters[built.length];

                if (ch === expectedChar) {
                    playSound('click');
                    slotErrors = 0;
                    t.classList.add('used');
                    built.push({ char: ch, tileEl: t });
                    refreshCRMTS(built.length - 1);
                    if (built.length === letters.length) {
                        handleAnswer(true, slotsDiv);
                    }
                } else {
                    slotErrors++;
                    session.attemptsOnCurrent++;
                    playSound('click');
                    if (session.isProbeMode) {
                        handleAnswer(false, slotsDiv);
                        return;
                    }
                    t.classList.add('feedback-error');
                    if (window.AlfaAnimations && typeof window.AlfaAnimations.shakeElement === 'function') {
                        window.AlfaAnimations.shakeElement(t);
                    }
                    setTimeout(() => t.classList.remove('feedback-error'), 350);

                    if (slotErrors >= 2) {
                        slotErrors = 0;
                        const rightBtn = allTileBtns.find(b => !b.classList.contains('used') && b.dataset.rawChar === expectedChar);
                        if (rightBtn) {
                            rightBtn.classList.add('errorless-prompt');
                            setTimeout(() => {
                                rightBtn.classList.remove('errorless-prompt');
                                rightBtn.classList.add('used');
                                built.push({ char: expectedChar, tileEl: rightBtn });
                                refreshCRMTS(built.length - 1);
                                if (built.length === letters.length) {
                                    handleAnswer(true, slotsDiv);
                                }
                            }, 420);
                        }
                    }
                }
            });
            allTileBtns.push(t);
            poolDiv.appendChild(t);
        });

        refreshCRMTS();
        wrap.appendChild(slotsDiv);
        wrap.appendChild(poolDiv);
        compArea.appendChild(wrap);
        abaDock.style.display = 'flex';
        applyDMTSWrapperIfEnabled(modelArea, compArea, isCopy);
        return;
    }

    if (subType === 'WORD_SPACE') {
        badge.innerText = `5.2 Segmentação Lexical`;
        const totalGaps = target.length - 1;
        let cutGaps = 0;

        const box = document.createElement('div');
        box.className = `space-sentence-box ${topoClass}`;
        target.forEach((word, idx) => {
            const wSpan = document.createElement('span');
            wSpan.innerHTML = formatStimulusTextHTML(word);
            box.appendChild(wSpan);
            if (idx < totalGaps) {
                const gapBtn = document.createElement('button');
                gapBtn.type = 'button';
                gapBtn.className = 'space-gap-btn';
                gapBtn.innerHTML = '';
                gapBtn.onclick = () => {
                    if (!gapBtn.classList.contains('cut')) {
                        gapBtn.classList.add('cut');
                        gapBtn.innerHTML = '|';
                        cutGaps++;
                        playSound('click');
                        if (window.AlfaAnimations && typeof window.AlfaAnimations.pulseTarget === 'function') {
                            window.AlfaAnimations.pulseTarget(gapBtn);
                        }
                        if (cutGaps === totalGaps) {
                            handleAnswer(true, box);
                        }
                    }
                };
                box.appendChild(gapBtn);
            }
        });
        compArea.appendChild(box);
        abaDock.style.display = 'flex';
        setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
        return;
    }

    if (subType === 'MIN_PAIRS') {
        badge.innerText = `Pares Mínimos (${target.contrast})`;
        modelArea.innerHTML = `<button type="button" class="model-audio-btn" onclick="speakTTS('${target.target}')">${UI_SVGS.volume}</button>`;
        speakTTS(target.target);

        const pairOpts = shuffleArray([target.target, target.distractor]);
        pairOpts.forEach(opt => {
            const btn = document.createElement('div');
            btn.className = `comp-card ${topoClass}`;
            btn.innerHTML = formatStimulusTextHTML(opt);
            const isCorrect = (opt === target.target);
            btn.dataset.correct = isCorrect;
            bindMTSCardInteraction(btn, isCorrect, () => {
                if (!isCorrect) {
                    state.minimalPairSwaps[target.contrast] = (state.minimalPairSwaps[target.contrast] || 0) + 1;
                    saveState();
                }
            });
            compArea.appendChild(btn);
        });
        setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
        return;
    }

    if (subType === 'SPRINT_3S') {
        badge.innerText = `5.1 Fluência (< 3s)`;
        fluencyPill.style.display = 'inline-flex';
        modelArea.innerHTML = `<div class="model-card ${topoClass}" style="font-size:4.6rem;">${formatStimulusTextHTML(target)}</div>`;
        abaDock.style.display = 'flex';

        const msSpan = document.getElementById('fluency-ms-text');
        fluencyTimerInterval = setInterval(() => {
            const elapsed = ((Date.now() - trialStartTime) / 1000).toFixed(1);
            if (msSpan) msSpan.innerText = `${elapsed}s`;
            if (elapsed >= 3.0) {
                fluencyPill.style.background = '#EF4444';
                fluencyPill.style.color = '#FFFFFF';
            } else {
                fluencyPill.style.background = '#D1FAE5';
                fluencyPill.style.color = '#047857';
            }
        }, 100);
        setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
        return;
    }

    if (subType === 'SYNTACTIC_GROUP') {
        badge.innerText = `5.3 Agrupamento Sintático`;
        modelArea.innerHTML = `<div class="model-card sentence-mode ${topoClass}">${formatStimulusTextHTML(target)}</div>`;
        abaDock.style.display = 'flex';
        setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
        return;
    }

    if (subType === 'SENTENCE_BUILD') {
        badge.innerText = `5.4 Composição de Frases`;
        const spokenPhrase = target.shortSpoken || target.wordsArray.join(' ');

        modelArea.innerHTML = `
            <div style="display:flex; align-items:center; gap:16px; width:100%; justify-content:center;">
                <button type="button" class="model-audio-btn" style="width:84px; height:84px; flex-shrink:0;" onclick="speakTTS('${spokenPhrase}')">${UI_SVGS.volumeSm}</button>
                <div class="model-card sentence-mode ${topoClass}" id="sentence-drop-zone" style="font-size:1.6rem; flex:1; max-width:680px;">
                    <span id="built-sentence-preview" style="color:var(--primary-dark); font-size:2rem; min-height:42px; display:block;"></span>
                </div>
            </div>
        `;
        speakTTS(spokenPhrase);

        let builtWords = [];
        let wordErrors = 0;
        let waitingForSpace = false;
        const wordsShuffled = shuffleArray(target.wordsArray);
        const poolDiv = document.createElement('div');
        poolDiv.className = 'crmts-pool';
        const allWordBtns = [];

        const spaceBtn = document.createElement('button');
        spaceBtn.type = 'button';
        spaceBtn.className = 'space-action-tile';
        spaceBtn.innerHTML = `${UI_SVGS.spaceBar} ESPAÇO`;

        function setSpaceButtonPendingState(isSpaceLocked) {
            waitingForSpace = !isSpaceLocked;
            if (isSpaceLocked) {
                spaceBtn.classList.add('space-active-locked');
                spaceBtn.innerHTML = `${UI_SVGS.check} ESPAÇO ATIVO`;
            } else {
                spaceBtn.classList.remove('space-active-locked');
                spaceBtn.innerHTML = `${UI_SVGS.spaceBar} ESPAÇO`;
            }
        }

        function updatePreview() {
            const prev = document.getElementById('built-sentence-preview');
            if (prev) {
                prev.innerHTML = builtWords.map(w => formatStimulusTextHTML(w)).join(' ');
                if (builtWords.length > 0 && window.AlfaAnimations && typeof window.AlfaAnimations.pulseTarget === 'function') {
                    window.AlfaAnimations.pulseTarget(prev);
                }
            }
        }

        wordsShuffled.forEach(w => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `letter-tile ${topoClass}`;
            btn.style.fontSize = '1.35rem';
            btn.innerHTML = formatStimulusTextHTML(w);
            btn.dataset.rawWord = w;
            attachCRMTSUnitInteraction(btn, () => document.getElementById('sentence-drop-zone'), () => {
                if (blockClicks || builtWords.length >= target.wordsArray.length) return;
                const expectedWord = target.wordsArray[builtWords.length];

                if (w === expectedWord) {
                    playSound('click');
                    wordErrors = 0;
                    builtWords.push(w);
                    btn.classList.add('used');
                    setSpaceButtonPendingState(false);
                    updatePreview();
                    if (builtWords.length === target.wordsArray.length) {
                        handleAnswer(true, poolDiv);
                    }
                } else {
                    wordErrors++;
                    session.attemptsOnCurrent++;
                    playSound('click');
                    btn.classList.add('feedback-error');
                    if (window.AlfaAnimations && typeof window.AlfaAnimations.shakeElement === 'function') {
                        window.AlfaAnimations.shakeElement(btn);
                    }
                    setTimeout(() => btn.classList.remove('feedback-error'), 350);

                    if (wordErrors >= 2) {
                        wordErrors = 0;
                        const rightBtn = allWordBtns.find(b => !b.classList.contains('used') && b.dataset.rawWord === expectedWord);
                        if (rightBtn) {
                            rightBtn.classList.add('errorless-prompt');
                            setTimeout(() => {
                                rightBtn.classList.remove('errorless-prompt');
                                rightBtn.classList.add('used');
                                builtWords.push(expectedWord);
                                setSpaceButtonPendingState(false);
                                updatePreview();
                                if (builtWords.length === target.wordsArray.length) {
                                    handleAnswer(true, poolDiv);
                                }
                            }, 420);
                        }
                    }
                }
            });
            allWordBtns.push(btn);
            poolDiv.appendChild(btn);
        });

        spaceBtn.onclick = () => {
            if (builtWords.length === 0) return;
            playSound('click');
            setSpaceButtonPendingState(true);
        };

        const clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.className = 'letter-tile';
        clearBtn.style.fontSize = '1.1rem';
        clearBtn.innerHTML = `${UI_SVGS.backspace} <span style="margin-left:6px;">Limpar</span>`;
        clearBtn.onclick = () => {
            builtWords = [];
            poolDiv.querySelectorAll('.letter-tile').forEach(b => b.classList.remove('used'));
            setSpaceButtonPendingState(false);
            updatePreview();
        };

        const controls = document.createElement('div');
        controls.style.display = 'flex';
        controls.style.gap = '12px';
        controls.style.marginTop = '12px';
        controls.style.alignItems = 'center';
        controls.appendChild(spaceBtn);
        controls.appendChild(clearBtn);

        const container = document.createElement('div');
        container.style.display = 'flex';
        container.style.flexDirection = 'column';
        container.style.alignItems = 'center';
        container.appendChild(poolDiv);
        container.appendChild(controls);
        compArea.appendChild(container);
        abaDock.style.display = 'flex';
        setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
        return;
    }

    if (subType === 'SYNTACTIC_WH') {
        badge.innerText = `5.5 Compreensão (WH)`;
        modelArea.innerHTML = `
            <div class="model-card sentence-mode ${topoClass}" style="margin-bottom:8px;">
                <div>${formatStimulusTextHTML(target.sentence)}</div>
                <div style="font-size:1.35rem; color:var(--primary-dark); margin-top:10px;">${target.question}</div>
            </div>
        `;
        const opts = shuffleArray([target.correct, ...target.distractors.slice(0, numOpts - 1)]);
        opts.forEach(opt => {
            const btn = document.createElement('div');
            btn.className = `comp-card ${topoClass}`;
            btn.style.fontSize = '1.6rem';
            btn.innerHTML = formatStimulusTextHTML(opt);
            const isCorrect = (opt === target.correct);
            btn.dataset.correct = isCorrect;
            bindMTSCardInteraction(btn, isCorrect);
            compArea.appendChild(btn);
        });
        applyDMTSWrapperIfEnabled(modelArea, compArea, true);
        return;
    }

    if (subType === 'INTRUDER_WORD') {
        badge.innerText = `5.6 Coerência Semântica`;
        const box = document.createElement('div');
        box.className = `space-sentence-box ${topoClass}`;
        box.style.fontSize = '1.85rem';
        box.style.gap = '12px';

        const replacementZone = document.createElement('div');
        replacementZone.style.display = 'none';
        replacementZone.style.gap = '14px';
        replacementZone.style.marginTop = '16px';

        target.words.forEach(w => {
            const wClean = w.replace(/[.!?]/g, '');
            const btn = document.createElement('span');
            btn.style.padding = '8px 14px';
            btn.style.borderRadius = '12px';
            btn.style.border = '2px solid var(--border)';
            btn.style.cursor = 'pointer';
            btn.innerHTML = formatStimulusTextHTML(w);
            btn.onclick = () => {
                if (blockClicks) return;
                const isIntruder = (wClean === target.intruder);
                if (isIntruder) {
                    playSound('click');
                    btn.style.background = 'var(--danger-light)';
                    btn.style.borderColor = 'var(--danger)';
                    btn.innerHTML = '[ ___ ]';
                    replacementZone.style.display = 'flex';
                } else {
                    handleAnswer(false, btn);
                }
            };
            box.appendChild(btn);
        });

        const repOpts = shuffleArray([target.fix, ...(target.distractors || ['PEDRA', 'RODA'])]);
        repOpts.forEach(rWord => {
            const rBtn = document.createElement('button');
            rBtn.type = 'button';
            rBtn.className = `letter-tile ${topoClass}`;
            rBtn.style.fontSize = '1.35rem';
            rBtn.innerHTML = formatStimulusTextHTML(rWord);
            attachHoldToSelectBehavior(rBtn, () => {
                handleAnswer(rWord === target.fix, rBtn);
            });
            replacementZone.appendChild(rBtn);
        });

        const wrap = document.createElement('div');
        wrap.style.display = 'flex';
        wrap.style.flexDirection = 'column';
        wrap.style.alignItems = 'center';
        wrap.appendChild(box);
        wrap.appendChild(replacementZone);
        compArea.appendChild(wrap);
        abaDock.style.display = 'flex';
        setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
        return;
    }

    if (subType === 'CHRONO_SEQ') {
        badge.innerText = `5.6 Sequência Narrativa`;
        const cleanSteps = target.steps.map(s => s.replace(/^\dº:\s*/, ''));
        const shuffled = shuffleArray(cleanSteps.map((text, origIdx) => ({ text, origIdx })));
        let pickedOrder = [];

        const listDiv = document.createElement('div');
        listDiv.className = 'seq-list';

        shuffled.forEach(item => {
            const row = document.createElement('div');
            row.className = `seq-item ${topoClass}`;
            row.innerHTML = `<span>${formatStimulusTextHTML(item.text)}</span><span class="seq-order-badge" style="display:none;"></span>`;
            row.onclick = () => {
                if (pickedOrder.includes(item.origIdx)) return;
                playSound('click');
                pickedOrder.push(item.origIdx);
                row.classList.add('selected-order');
                const b = row.querySelector('.seq-order-badge');
                b.style.display = 'flex';
                b.innerText = `${pickedOrder.length}º`;

                if (pickedOrder.length === 3) {
                    const isCorrect = (pickedOrder[0] === 0 && pickedOrder[1] === 1 && pickedOrder[2] === 2);
                    if (isCorrect) {
                        handleAnswer(true, listDiv);
                    } else {
                        handleAnswer(false, listDiv);
                        setTimeout(() => {
                            pickedOrder = [];
                            listDiv.querySelectorAll('.seq-item').forEach(r => {
                                r.classList.remove('selected-order');
                                r.querySelector('.seq-order-badge').style.display = 'none';
                            });
                        }, 600);
                    }
                }
            };
            listDiv.appendChild(row);
        });
        compArea.appendChild(listDiv);
        abaDock.style.display = 'flex';
        setTimeout(() => { blockClicks = false; startResponseTimeoutIfConfigured(); }, state.settings.latency);
        return;
    }
}

/* CONTROLADOR DO SLIDE FONOLÓGICO (TOQUE + MOUSE + SEGURAR SETA PARA DESLIZE CONTÍNUO ~1s) */
function bindPhonemeSliderEvents(trackId, boxId, fillId) {
    const trackEl = document.getElementById(trackId);
    const boxEl = document.getElementById(boxId);
    const fillEl = document.getElementById(fillId);
    if (!trackEl || !boxEl || !fillEl) return;

    let isDragging = false, startX = 0, currentX = 0, completedSlide = false;
    let heldKey = null;

    const getMaxSlide = () => Math.max(80, trackEl.clientWidth - boxEl.offsetWidth - 16);

    const applyX = (x) => {
        const m = getMaxSlide();
        currentX = Math.max(0, Math.min(m, x));
        boxEl.style.transform = `translateX(${currentX}px)`;
        fillEl.style.width = `${currentX > 0 ? currentX + (boxEl.offsetWidth / 2) : 0}px`;
    };

    const resetDragPosition = () => {
        isDragging = false;
        heldKey = null;
        if (window.AlfaAnimations && typeof window.AlfaAnimations.stopHoldSlide === 'function') {
            window.AlfaAnimations.stopHoldSlide();
        }
        currentX = 0;
        boxEl.style.transition = 'transform 0.25s ease';
        fillEl.style.transition = 'width 0.25s ease';
        boxEl.style.transform = 'translateX(0px)';
        fillEl.style.width = '0px';
    };

    const triggerSlideCompletion = (finalX = null) => {
        if (completedSlide) return;
        completedSlide = true;
        isDragging = false;
        heldKey = null;
        if (window.AlfaAnimations && typeof window.AlfaAnimations.stopHoldSlide === 'function') {
            window.AlfaAnimations.stopHoldSlide();
        }
        const m = finalX !== null ? finalX : getMaxSlide();
        boxEl.style.transition = 'none';
        fillEl.style.transition = 'none';
        boxEl.style.transform = `translateX(${m}px)`;
        fillEl.style.width = '100%';
        fillEl.style.background = 'var(--success-light)';
        boxEl.style.background = 'var(--success)';
        playSound('win');
        setTimeout(() => {
            completedSlide = false;
            fillEl.style.background = 'var(--primary-light)';
            boxEl.style.background = 'var(--primary)';
            resetDragPosition();
        }, 650);
    };

    boxEl.onpointerdown = (e) => {
        if (blockClicks || completedSlide) return;
        isDragging = true;
        heldKey = null;
        if (window.AlfaAnimations && typeof window.AlfaAnimations.stopHoldSlide === 'function') {
            window.AlfaAnimations.stopHoldSlide();
        }
        boxEl.style.transition = 'none';
        fillEl.style.transition = 'none';
        startX = e.clientX - currentX;
        if (boxEl.setPointerCapture) { try { boxEl.setPointerCapture(e.pointerId); } catch (err) {} }
    };

    boxEl.onpointermove = (e) => {
        if (!isDragging || completedSlide) return;
        const m = getMaxSlide();
        applyX(e.clientX - startX);
        if (currentX >= m * 0.94) {
            triggerSlideCompletion(m);
        }
    };

    boxEl.onpointerup = () => { if (isDragging && !completedSlide) resetDragPosition(); };
    boxEl.onpointercancel = () => { if (isDragging && !completedSlide) resetDragPosition(); };

    const onKeyUpHold = (ev) => {
        if (!document.body.contains(trackEl)) {
            window.removeEventListener('keyup', onKeyUpHold);
            return;
        }
        if (ev.key === heldKey) {
            heldKey = null;
            if (window.AlfaAnimations && typeof window.AlfaAnimations.stopHoldSlide === 'function') {
                window.AlfaAnimations.stopHoldSlide();
            }
        }
    };

    if (window._alfaSliderKeyUpFn) {
        window.removeEventListener('keyup', window._alfaSliderKeyUpFn);
    }
    window._alfaSliderKeyUpFn = onKeyUpHold;
    window.addEventListener('keyup', onKeyUpHold);

    activeSliderKeyHandler = (key) => {
        if (blockClicks || completedSlide) return;
        if (heldKey === key) return;
        heldKey = key;

        boxEl.style.transition = 'none';
        fillEl.style.transition = 'none';

        const dir = key === 'ArrowRight' ? 1 : -1;
        if (window.AlfaAnimations && typeof window.AlfaAnimations.startHoldSlide === 'function') {
            window.AlfaAnimations.startHoldSlide(
                dir,
                () => ({ currentX, maxSlide: getMaxSlide(), durationMs: 900, threshold: 0.94 }),
                (nextX) => applyX(nextX),
                (endX) => triggerSlideCompletion(endX)
            );
        }
    };
}

/* CONTROLADOR DO SLIDE SILÁBICO INTELIGENTE (FUSÃO C -> V -> CV + SEGURAR SETA ~1s + ECO 300ms) */
function bindSyllableFusionSlider(trackId, consId, vowId, fillId, resultId, sylStr) {
    const trackEl = document.getElementById(trackId);
    const consEl = document.getElementById(consId);
    const vowEl = document.getElementById(vowId);
    const fillEl = document.getElementById(fillId);
    const resultEl = document.getElementById(resultId);
    const replayBtn = document.getElementById('btn-syl-fusion-replay');
    if (!trackEl || !consEl || !vowEl || !fillEl || !resultEl) return;

    let isDragging = false, startX = 0, currentX = 0, fused = false;
    let heldKey = null;
    const trialToken = `${session.phase}_${session.currentCycle}_${session.currentTrialIdx}`;

    const getMaxSlide = () => {
        const vowWidth = vowEl.offsetWidth || 96;
        return Math.max(80, trackEl.clientWidth - consEl.offsetWidth - vowWidth - 12);
    };

    const applyX = (x) => {
        const m = getMaxSlide();
        currentX = Math.max(0, Math.min(m, x));
        consEl.style.transform = `translateX(${currentX}px)`;
        fillEl.style.width = `${currentX > 0 ? currentX + (consEl.offsetWidth / 2) : 0}px`;
    };

    const resetFusion = () => {
        fused = false;
        isDragging = false;
        heldKey = null;
        if (window.AlfaAnimations && typeof window.AlfaAnimations.stopHoldSlide === 'function') {
            window.AlfaAnimations.stopHoldSlide();
        }
        currentX = 0;
        consEl.style.display = 'flex';
        vowEl.style.display = 'flex';
        resultEl.style.display = 'none';
        trackEl.classList.remove('fused-state');
        consEl.style.transition = 'transform 0.24s ease';
        fillEl.style.transition = 'width 0.24s ease';
        consEl.style.transform = 'translateX(0px)';
        fillEl.style.width = '0px';
    };

    const completeFusion = () => {
        if (fused) return;
        fused = true;
        isDragging = false;
        heldKey = null;
        if (window.AlfaAnimations && typeof window.AlfaAnimations.stopHoldSlide === 'function') {
            window.AlfaAnimations.stopHoldSlide();
        }
        fillEl.style.transition = 'width 0.18s ease';
        fillEl.style.width = '100%';
        consEl.style.display = 'none';
        vowEl.style.display = 'none';
        resultEl.style.display = 'flex';
        trackEl.classList.add('fused-state');
        if (window.AlfaAnimations && typeof window.AlfaAnimations.pulseTarget === 'function') {
            window.AlfaAnimations.pulseTarget(resultEl);
        }
        playSound('win');

        setTimeout(() => {
            const nowToken = `${session.phase}_${session.currentCycle}_${session.currentTrialIdx}`;
            if (fused && nowToken === trialToken) {
                speakTTS(sylStr);
            }
        }, 300);
    };

    if (replayBtn) {
        replayBtn.onclick = (e) => {
            e.stopPropagation();
            playSound('click');
            resetFusion();
        };
    }

    consEl.onpointerdown = (e) => {
        if (blockClicks || fused) return;
        isDragging = true;
        heldKey = null;
        if (window.AlfaAnimations && typeof window.AlfaAnimations.stopHoldSlide === 'function') {
            window.AlfaAnimations.stopHoldSlide();
        }
        consEl.style.transition = 'none';
        fillEl.style.transition = 'none';
        startX = e.clientX - currentX;
        if (consEl.setPointerCapture) { try { consEl.setPointerCapture(e.pointerId); } catch (err) {} }
    };

    consEl.onpointermove = (e) => {
        if (!isDragging || fused) return;
        const maxSlide = getMaxSlide();
        applyX(e.clientX - startX);
        if (currentX >= maxSlide * 0.88) {
            completeFusion();
        }
    };

    const endPointer = () => {
        if (!isDragging || fused) return;
        isDragging = false;
        currentX = 0;
        consEl.style.transition = 'transform 0.24s ease';
        fillEl.style.transition = 'width 0.24s ease';
        consEl.style.transform = 'translateX(0px)';
        fillEl.style.width = '0px';
    };

    consEl.onpointerup = endPointer;
    consEl.onpointercancel = endPointer;

    const onKeyUpHold = (ev) => {
        if (!document.body.contains(trackEl)) {
            window.removeEventListener('keyup', onKeyUpHold);
            return;
        }
        if (ev.key === heldKey) {
            heldKey = null;
            if (window.AlfaAnimations && typeof window.AlfaAnimations.stopHoldSlide === 'function') {
                window.AlfaAnimations.stopHoldSlide();
            }
        }
    };

    if (window._alfaSliderKeyUpFn) {
        window.removeEventListener('keyup', window._alfaSliderKeyUpFn);
    }
    window._alfaSliderKeyUpFn = onKeyUpHold;
    window.addEventListener('keyup', onKeyUpHold);

    activeSliderKeyHandler = (key) => {
        if (blockClicks) return;
        if (fused) {
            if (key === 'ArrowLeft') resetFusion();
            return;
        }
        if (heldKey === key) return;
        heldKey = key;

        consEl.style.transition = 'none';
        fillEl.style.transition = 'none';

        const dir = key === 'ArrowRight' ? 1 : -1;
        if (window.AlfaAnimations && typeof window.AlfaAnimations.startHoldSlide === 'function') {
            window.AlfaAnimations.startHoldSlide(
                dir,
                () => ({ currentX, maxSlide: getMaxSlide(), durationMs: 900, threshold: 0.88 }),
                (nextX) => applyX(nextX),
                () => completeFusion()
            );
        }
    };
}

/* ============================================================================
   13.5 RENDERIZADORES DO PACOTE 4 (HOTFIX: NOMES REAIS + LIBERAÇÃO DE CLIQUES)
   5 MECÂNICAS FONÊMICAS • ESCADA CRMTS 6 DEGRAUS • 5.2 AGLUTINADA SEM DICA
   ============================================================================ */
let activePhonemeSeqToken = 0;

function stopActivePhonemeSequence() {
    activePhonemeSeqToken++;
}

function playIsolatedPhonemeAudio(phonemeSym, onFinished = null) {
    const mapEntry = (typeof PHONEME_TO_AUDIO_KEY !== 'undefined' && PHONEME_TO_AUDIO_KEY[phonemeSym])
        ? PHONEME_TO_AUDIO_KEY[phonemeSym]
        : null;

    if (mapEntry && typeof FONEMAS_AUDIO_MAP !== 'undefined' && FONEMAS_AUDIO_MAP[mapEntry.key]) {
        const fileName = FONEMAS_AUDIO_MAP[mapEntry.key][mapEntry.varIdx] || FONEMAS_AUDIO_MAP[mapEntry.key]['1'];
        if (fileName) {
            const audio = new Audio(`assets/audio/fonemas/${fileName}`);
            let done = false;
            const finishOnce = () => {
                if (done) return;
                done = true;
                if (typeof onFinished === 'function') onFinished();
            };
            audio.onended = finishOnce;
            audio.onerror = () => {
                speakTTS(mapEntry.key.toLowerCase());
                setTimeout(finishOnce, 450);
            };
            audio.play().catch(() => {
                speakTTS(mapEntry.key.toLowerCase());
                setTimeout(finishOnce, 450);
            });
            setTimeout(finishOnce, 1400);
            return;
        }
    }
    speakTTS(String(phonemeSym || ''));
    setTimeout(() => { if (typeof onFinished === 'function') onFinished(); }, 450);
}

function playPhonemeSequenceWithPulses(phonemesArr, pulseContainerEl) {
    stopActivePhonemeSequence();
    const myToken = activePhonemeSeqToken;
    const list = Array.isArray(phonemesArr) ? phonemesArr : [];
    const dots = pulseContainerEl ? Array.from(pulseContainerEl.querySelectorAll('.phoneme-pulse-dot')) : [];
    dots.forEach(d => d.classList.remove('active', 'done'));

    let idx = 0;
    const stepNext = () => {
        if (myToken !== activePhonemeSeqToken) return;
        if (idx > 0 && dots[idx - 1]) {
            dots[idx - 1].classList.remove('active');
            dots[idx - 1].classList.add('done');
        }
        if (idx >= list.length) return;
        if (dots[idx]) dots[idx].classList.add('active');

        const curPh = list[idx];
        idx++;
        playIsolatedPhonemeAudio(curPh, () => {
            if (myToken !== activePhonemeSeqToken) return;
            setTimeout(stepNext, 320);
        });
    };
    stepNext();
}

function renderCrmtsStepPillHTML(stepNum) {
    const activeSteps = Array.isArray(session.activeCycles) ? session.activeCycles : [stepNum];
    const stepNames = {
        1: 'Degrau 1 • Com Modelo',
        2: 'Degrau 2 • Sem Modelo',
        3: 'Degrau 3 • Leitura Própria',
        4: 'Degrau 4 • Palavra Inédita',
        5: 'Degrau 5 • Pseudopalavra',
        6: 'Degrau 6 • Em Frase'
    };
    const dots = activeSteps.map(s => {
        const cls = s < stepNum ? 'done' : (s === stepNum ? 'current' : '');
        return `<span class="crmts-step-dot ${cls}"></span>`;
    }).join('');
    return `<div class="crmts-step-pill"><span>${stepNames[stepNum] || ('Degrau ' + stepNum)}</span><span class="crmts-step-dots">${dots}</span></div>`;
}

/* 1) 2.5 — FONEMA INICIAL E FINAL (PHON_ID) */
function renderPhonIdTrial(trialObj, modelArea, compArea, badge) {
    const isFinal = (trialObj.mode === 'FINAL' || session.currentCycle === 2);
    badge.innerText = isFinal ? 'Fonema Final' : 'Fonema Inicial';

    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'model-audio-btn';
    playBtn.style.cssText = 'width:auto; padding:14px 24px; border-radius:20px; gap:10px;';
    playBtn.innerHTML = `${UI_SVGS.volumeSm} <span style="font-size:1.05rem; font-weight:900;">${isFinal ? 'Termina com este som' : 'Começa com este som'}</span>`;
    playBtn.onclick = () => playIsolatedPhonemeAudio(trialObj.targetPhoneme);
    modelArea.appendChild(playBtn);

    setTimeout(() => playIsolatedPhonemeAudio(trialObj.targetPhoneme), 280);

    const opts = shuffleArray([trialObj.target, ...(trialObj.distractors || [])]);
    opts.forEach(word => {
        const card = document.createElement('div');
        card.className = 'comp-card img-only';
        card.dataset.correct = (word === trialObj.target) ? 'true' : 'false';
        card.innerHTML = getWordVisualRepresentationHTML(word, 3.6);
        card.onclick = () => {
            if (blockClicks) return;
            stopActivePhonemeSequence();
            handleAnswer(word === trialObj.target, card);
        };
        compArea.appendChild(card);
    });
}

/* 2) 2.6 — SÍNTESE FONÊMICA (PHON_SYNTH) */
function renderPhonSynthTrial(targetWord, modelArea, compArea, badge) {
    const key = getNormalizedWordKey(targetWord);
    const entry = WORD_BANK[key];
    const phonemes = (entry && Array.isArray(entry.phonemes) && entry.phonemes.length > 0)
        ? entry.phonemes
        : key.toLowerCase().split('');
    const isTextCycle = (session.currentCycle === 2);
    badge.innerText = isTextCycle ? 'Síntese Fonêmica • Palavra' : 'Síntese Fonêmica • Figura';

    const wrap = document.createElement('div');
    wrap.style.cssText = 'display:flex; flex-direction:column; align-items:center;';

    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'model-audio-btn';
    playBtn.style.cssText = 'width:auto; padding:14px 24px; border-radius:20px; gap:10px;';
    playBtn.innerHTML = `${UI_SVGS.volumeSm} <span style="font-size:1.05rem; font-weight:900;">Ouvir Fonemas</span>`;

    const pulseRow = document.createElement('div');
    pulseRow.className = 'phoneme-pulse-row';
    pulseRow.innerHTML = phonemes.map(() => `<span class="phoneme-pulse-dot"></span>`).join('');

    playBtn.onclick = () => playPhonemeSequenceWithPulses(phonemes, pulseRow);
    wrap.appendChild(playBtn);
    wrap.appendChild(pulseRow);
    modelArea.appendChild(wrap);

    setTimeout(() => playPhonemeSequenceWithPulses(phonemes, pulseRow), 300);

    const opts = generateComparisons(key);
    opts.forEach(opt => {
        const cleanOpt = getNormalizedWordKey(opt);
        const card = document.createElement('div');
        card.className = isTextCycle ? `comp-card ${getTopographicClasses()}` : 'comp-card img-only';
        card.dataset.correct = (cleanOpt === key) ? 'true' : 'false';
        card.innerHTML = isTextCycle ? formatStimulusTextHTML(cleanOpt) : getWordVisualRepresentationHTML(cleanOpt, 3.6);
        card.onclick = () => {
            if (blockClicks) return;
            stopActivePhonemeSequence();
            handleAnswer(cleanOpt === key, card);
        };
        compArea.appendChild(card);
    });
}

/* 3) 2.7 — SEGMENTAÇÃO FONÊMICA: CAIXAS DE ELKONIN (ELKONIN_BOXES) */
function renderElkoninTrial(targetWord, modelArea, compArea, badge) {
    const key = getNormalizedWordKey(targetWord);
    const entry = WORD_BANK[key];
    const phonemes = (entry && Array.isArray(entry.phonemes)) ? entry.phonemes : key.toLowerCase().split('');
    const graphemes = (typeof extractGraphemeUnits === 'function') ? extractGraphemeUnits(key) : key.split('');
    const isStep2 = (session.currentCycle === 2);

    badge.innerText = isStep2 ? 'Elkonin • Grafemas' : 'Elkonin • Contar Fonemas';

    const topWrap = document.createElement('div');
    topWrap.style.cssText = 'display:flex; align-items:center; gap:14px; flex-wrap:wrap; justify-content:center;';
    const figBox = document.createElement('div');
    figBox.className = 'model-card';
    figBox.style.cssText = 'padding:10px 16px; min-height:auto;';
    figBox.innerHTML = getWordVisualRepresentationHTML(key, 3.2);
    figBox.onclick = () => speakTTS(key);

    const audioBtn = document.createElement('button');
    audioBtn.type = 'button';
    audioBtn.className = 'model-audio-btn';
    audioBtn.style.cssText = 'width:76px; height:76px;';
    audioBtn.innerHTML = `${UI_SVGS.volumeSm}`;
    audioBtn.onclick = () => speakTTS(key);

    topWrap.appendChild(figBox);
    topWrap.appendChild(audioBtn);
    modelArea.appendChild(topWrap);
    setTimeout(() => speakTTS(key), 250);

    const board = document.createElement('div');
    board.className = 'elkonin-board';
    compArea.appendChild(board);

    if (!isStep2) {
        const totalBoxes = Math.max(6, phonemes.length);
        let filledCount = 0;

        const boxesRow = document.createElement('div');
        boxesRow.className = 'elkonin-boxes-row';
        const boxesEls = [];

        const redrawBoxes = () => {
            boxesEls.forEach((bx, i) => {
                bx.classList.toggle('filled', i < filledCount);
                bx.innerHTML = i < filledCount ? `<div class="elkonin-token"></div>` : '';
            });
        };

        for (let i = 0; i < totalBoxes; i++) {
            const bx = document.createElement('div');
            bx.className = 'elkonin-box';
            bx.onclick = () => {
                if (blockClicks) return;
                playSound('click');
                if (i < filledCount) filledCount = i;
                else filledCount = i + 1;
                redrawBoxes();
            };
            boxesEls.push(bx);
            boxesRow.appendChild(bx);
        }

        const actionsRow = document.createElement('div');
        actionsRow.style.cssText = 'display:flex; gap:10px; align-items:center;';
        const btnAdd = document.createElement('button');
        btnAdd.type = 'button';
        btnAdd.className = 'btn-action btn-cancel';
        btnAdd.innerText = '+ Ficha';
        btnAdd.onclick = () => {
            if (blockClicks || filledCount >= totalBoxes) return;
            playSound('click');
            filledCount++;
            redrawBoxes();
        };

        const btnCheck = document.createElement('button');
        btnCheck.type = 'button';
        btnCheck.className = 'btn-action';
        btnCheck.innerHTML = `${UI_SVGS.check} Confirmar`;
        btnCheck.onclick = () => {
            if (blockClicks) return;
            if (filledCount === phonemes.length) {
                handleAnswer(true, boxesRow);
            } else {
                playSound('click');
                boxesRow.classList.add('feedback-error');
                setTimeout(() => boxesRow.classList.remove('feedback-error'), 380);
                session.attemptsOnCurrent++;
                if (session.attemptsOnCurrent >= 2) handleAnswer(false, boxesRow);
            }
        };

        actionsRow.appendChild(btnAdd);
        actionsRow.appendChild(btnCheck);
        board.appendChild(boxesRow);
        board.appendChild(actionsRow);
        return;
    }

    const colsRow = document.createElement('div');
    colsRow.className = 'elkonin-boxes-row';
    const slotsEls = [];
    let currentSlot = 0;

    graphemes.forEach((g, idx) => {
        const col = document.createElement('div');
        col.className = 'elkonin-col';
        col.innerHTML = `<div class="elkonin-box filled"><div class="elkonin-token"></div></div>`;
        const slot = document.createElement('div');
        slot.className = `elkonin-letter-slot ${idx === 0 ? 'active-slot' : ''}`;
        slot.innerText = '';
        slotsEls.push(slot);
        col.appendChild(slot);
        colsRow.appendChild(col);
    });

    const tray = document.createElement('div');
    tray.className = 'elkonin-tokens-tray';
    const distractorLetters = shuffleArray(['B', 'D', 'F', 'L', 'M', 'P', 'R', 'S', 'T', 'V', 'A', 'E', 'O'].filter(x => !graphemes.includes(x))).slice(0, 3);
    const poolTokens = shuffleArray([...graphemes, ...distractorLetters]);

    poolTokens.forEach(tok => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'comp-card';
        btn.style.cssText = 'min-width:62px; min-height:62px; padding:8px 14px; font-size:1.75rem;';
        btn.innerText = tok;
        btn.onclick = () => {
            if (blockClicks || currentSlot >= graphemes.length) return;
            if (tok === graphemes[currentSlot]) {
                playSound('win');
                slotsEls[currentSlot].innerText = tok;
                slotsEls[currentSlot].classList.remove('active-slot');
                slotsEls[currentSlot].classList.add('filled');
                btn.style.opacity = '0.28';
                btn.disabled = true;
                currentSlot++;
                if (currentSlot < graphemes.length) {
                    slotsEls[currentSlot].classList.add('active-slot');
                } else {
                    handleAnswer(true, colsRow);
                }
            } else {
                playSound('click');
                btn.classList.add('feedback-error');
                setTimeout(() => btn.classList.remove('feedback-error'), 350);
                session.attemptsOnCurrent++;
                if (session.attemptsOnCurrent >= 2) handleAnswer(false, btn);
            }
        };
        tray.appendChild(btn);
    });

    board.appendChild(colsRow);
    board.appendChild(tray);
}

/* 4) 2.8 — OMISSÃO FONÊMICA (PHON_OMISSION) */
function renderPhonOmissionTrial(trialObj, modelArea, compArea, badge) {
    const isFading = (session.currentCycle === 2);
    badge.innerText = isFading ? 'Omissão Fonêmica • Fading' : 'Omissão Fonêmica';

    const w = String(trialObj.baseWord || '');
    const isInit = (trialObj.position !== 'FINAL');
    const targetChar = isInit ? w.charAt(0) : w.charAt(w.length - 1);
    const restText = isInit ? w.slice(1) : w.slice(0, -1);

    const wrap = document.createElement('div');
    wrap.style.cssText = 'display:flex; flex-direction:column; align-items:center; gap:10px;';

    const cutBadge = document.createElement('div');
    cutBadge.className = 'omission-cut-badge';
    cutBadge.innerText = `Tirar o som ${isInit ? 'inicial' : 'final'} "${trialObj.removeGrapheme}"`;

    const wordBox = document.createElement('div');
    wordBox.className = 'omission-word-box';
    const targetSpan = `<span class="omission-target-char ${isFading ? 'faded' : ''}">${targetChar}</span>`;
    wordBox.innerHTML = isInit ? `${targetSpan}<span>${restText}</span>` : `<span>${restText}</span>${targetSpan}`;
    wordBox.onclick = () => speakTTS(w);

    wrap.appendChild(cutBadge);
    wrap.appendChild(wordBox);
    modelArea.appendChild(wrap);

    setTimeout(() => {
        speakTTS(w);
        setTimeout(() => playIsolatedPhonemeAudio(trialObj.removePhoneme), 750);
    }, 250);

    const opts = shuffleArray([trialObj.result, ...(trialObj.distractors || []).slice(0, 2)]);
    opts.forEach(opt => {
        const card = document.createElement('div');
        card.className = `comp-card ${getTopographicClasses()}`;
        card.dataset.correct = (opt === trialObj.result) ? 'true' : 'false';
        card.innerHTML = formatStimulusTextHTML(opt);
        card.onclick = () => {
            if (blockClicks) return;
            handleAnswer(opt === trialObj.result, card);
        };
        compArea.appendChild(card);
    });
}

/* 5) 2.9 — FORMADOR DE PALAVRAS DIGITAL (WORD_FORMER) */
function renderWordFormerTrial(trialObj, modelArea, compArea, badge, abaDock) {
    badge.innerText = 'Formador de Palavras';
    const base = String(trialObj.base || 'PATO');
    const target = String(trialObj.target || 'MATO');
    const slotIdx = typeof trialObj.slotIdx === 'number' ? trialObj.slotIdx : 0;

    const topWrap = document.createElement('div');
    topWrap.style.cssText = 'display:flex; flex-direction:column; align-items:center; gap:10px;';

    const promptRow = document.createElement('div');
    promptRow.style.cssText = 'display:flex; align-items:center; gap:12px;';
    const figPreview = document.createElement('div');
    figPreview.className = 'model-card';
    figPreview.style.cssText = 'padding:8px 14px; min-height:auto;';
    figPreview.innerHTML = getWordVisualRepresentationHTML(target, 3.0);
    figPreview.onclick = () => speakTTS(target);

    const audioBtn = document.createElement('button');
    audioBtn.type = 'button';
    audioBtn.className = 'model-audio-btn';
    audioBtn.style.cssText = 'width:74px; height:74px;';
    audioBtn.innerHTML = `${UI_SVGS.volumeSm}`;
    audioBtn.onclick = () => speakTTS(target);
    promptRow.appendChild(figPreview);
    promptRow.appendChild(audioBtn);

    const slotsRow = document.createElement('div');
    slotsRow.className = 'word-former-slots';
    let targetSlotEl = null;

    base.split('').forEach((ch, idx) => {
        const slot = document.createElement('div');
        slot.className = `word-former-slot ${idx === slotIdx ? 'target-slot' : ''}`;
        slot.innerText = idx === slotIdx ? '?' : ch;
        if (idx === slotIdx) targetSlotEl = slot;
        slotsRow.appendChild(slot);
    });

    topWrap.appendChild(promptRow);
    topWrap.appendChild(slotsRow);
    modelArea.appendChild(topWrap);
    setTimeout(() => speakTTS(target), 250);

    const letters = shuffleArray([trialObj.targetLetter, ...(trialObj.distractors || ['B', 'L', 'S']).slice(0, 3)]);
    letters.forEach(lt => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'comp-card';
        btn.style.cssText = 'min-width:74px; min-height:74px; font-size:2.1rem;';
        btn.innerText = lt;
        btn.onclick = () => {
            if (blockClicks) return;
            if (lt === trialObj.targetLetter) {
                playSound('win');
                if (targetSlotEl) {
                    targetSlotEl.innerText = lt;
                    targetSlotEl.classList.remove('target-slot');
                    targetSlotEl.classList.add('filled-slot');
                }
                session.currentCrmtsOutcome = (session.attemptsOnCurrent === 0) ? 'I' : 'D';
                session.attemptsOnCurrent = 0;
                trialStartTime = Date.now();
                promptRow.style.display = 'none';
                compArea.innerHTML = `<div style="font-size:0.95rem; font-weight:800; color:var(--text-light);">Agora leia a palavra formada em voz alta</div>`;
                if (abaDock) abaDock.style.display = 'flex';
            } else {
                playSound('click');
                btn.classList.add('feedback-error');
                setTimeout(() => btn.classList.remove('feedback-error'), 350);
                session.attemptsOnCurrent++;
            }
        };
        compArea.appendChild(btn);
    });
}

/* 6) ESCADA DE TRANSFERÊNCIA CRMTS EM 6 DEGRAUS (E3_1 & DEGRAUS OPCIONAIS DO PALAVRÁRIO) */
function renderCrmtsTransferLadderTrial(curTrial, stepNum, modelArea, compArea, badge, abaDock) {
    const stepBadges = {
        1: 'CRMTS • Degrau 1 (Modelo)',
        2: 'CRMTS • Degrau 2 (Sem Modelo)',
        3: 'CRMTS • Degrau 3 (Leitura Própria)',
        4: 'CRMTS • Degrau 4 (Palavra Inédita)',
        5: 'CRMTS • Degrau 5 (Pseudopalavra)',
        6: 'CRMTS • Degrau 6 (Em Frase)'
    };
    badge.innerText = stepBadges[stepNum] || 'CRMTS';

    if (stepNum === 1 || stepNum === 2) {
        const rawStr = String(curTrial || 'BO-LA');
        const cleanWord = rawStr.replace(/-/g, '').trim().toUpperCase();
        const bankEntry = WORD_BANK[cleanWord];
        const targetSyls = rawStr.includes('-')
            ? rawStr.split('-').map(s => s.trim().toUpperCase()).filter(Boolean)
            : (bankEntry && Array.isArray(bankEntry.syllables) ? [...bankEntry.syllables] : [cleanWord]);

        const topWrap = document.createElement('div');
        topWrap.style.cssText = 'display:flex; flex-direction:column; align-items:center; width:100%;';
        topWrap.innerHTML = renderCrmtsStepPillHTML(stepNum);

        const promptBox = document.createElement('div');
        promptBox.id = 'crmts-top-prompt-box';
        promptBox.style.cssText = 'display:flex; align-items:center; gap:14px; justify-content:center; flex-wrap:wrap;';

        const figCard = document.createElement('div');
        figCard.className = 'model-card';
        figCard.style.cssText = 'padding:10px 18px; min-height:auto; display:flex; align-items:center; gap:14px;';
        figCard.innerHTML = `${getWordVisualRepresentationHTML(cleanWord, 3.2)}${stepNum === 1 ? `<span style="font-size:2.3rem; font-weight:900;">${cleanWord}</span>` : ''}`;
        figCard.onclick = () => speakTTS(cleanWord);

        const audioBtn = document.createElement('button');
        audioBtn.type = 'button';
        audioBtn.className = 'model-audio-btn';
        audioBtn.style.cssText = 'width:76px; height:76px;';
        audioBtn.innerHTML = `${UI_SVGS.volumeSm}`;
        audioBtn.onclick = () => speakTTS(cleanWord);

        promptBox.appendChild(figCard);
        promptBox.appendChild(audioBtn);
        topWrap.appendChild(promptBox);

        const slotsWrap = document.createElement('div');
        slotsWrap.style.cssText = 'display:flex; gap:10px; justify-content:center; margin-top:14px; flex-wrap:wrap;';
        const slotEls = [];
        targetSyls.forEach((_, idx) => {
            const sl = document.createElement('div');
            sl.className = `word-former-slot ${idx === 0 ? 'target-slot' : ''}`;
            sl.style.minWidth = '82px';
            sl.innerText = '';
            slotEls.push(sl);
            slotsWrap.appendChild(sl);
        });
        topWrap.appendChild(slotsWrap);
        modelArea.appendChild(topWrap);

        setTimeout(() => speakTTS(cleanWord), 250);

        const distSyls = shuffleArray(['BA', 'LA', 'MA', 'PA', 'SA', 'TA', 'BO', 'LO', 'TO', 'CA', 'GA', 'FA'].filter(s => !targetSyls.includes(s))).slice(0, 2);
        const sylPool = shuffleArray([...targetSyls, ...distSyls]);
        let curIdx = 0;

        sylPool.forEach(syl => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'comp-card';
            btn.style.cssText = 'min-width:86px; min-height:68px; font-size:1.85rem;';
            btn.innerText = syl;
            btn.onclick = () => {
                if (blockClicks || curIdx >= targetSyls.length) return;
                if (syl === targetSyls[curIdx]) {
                    playSound('win');
                    slotEls[curIdx].innerText = syl;
                    slotEls[curIdx].classList.remove('target-slot');
                    slotEls[curIdx].classList.add('filled-slot');
                    btn.style.opacity = '0.28';
                    btn.disabled = true;
                    curIdx++;
                    if (curIdx < targetSyls.length) {
                        slotEls[curIdx].classList.add('target-slot');
                    } else {
                        handleAnswer(true, slotsWrap);
                    }
                } else {
                    playSound('click');
                    btn.classList.add('feedback-error');
                    setTimeout(() => btn.classList.remove('feedback-error'), 350);
                    session.attemptsOnCurrent++;
                    if (session.attemptsOnCurrent >= 2) handleAnswer(false, btn);
                }
            };
            compArea.appendChild(btn);
        });
        return;
    }

    const wrap = document.createElement('div');
    wrap.style.cssText = 'display:flex; flex-direction:column; align-items:center; gap:14px;';
    wrap.innerHTML = renderCrmtsStepPillHTML(stepNum);

    const card = document.createElement('div');
    card.className = `model-card ${getTopographicClasses()}`;
    if (stepNum === 6 && typeof curTrial === 'object' && curTrial.sentence) {
        const tw = String(curTrial.targetWord || '');
        const regex = tw ? new RegExp(`(${tw})`, 'i') : null;
        const formatted = regex
            ? curTrial.sentence.replace(regex, `<span style="color:var(--primary-dark); text-decoration:underline; text-underline-offset:5px;">$1</span>`)
            : curTrial.sentence;
        card.style.cssText = 'font-size:1.85rem; padding:24px 30px; max-width:90vw; line-height:1.45;';
        card.innerHTML = formatted;
    } else {
        const displayWord = String(curTrial || '').replace(/-/g, '').trim().toUpperCase();
        card.style.cssText = 'font-size:3.2rem; padding:26px 46px; color:#0F172A;';
        card.innerHTML = formatStimulusTextHTML(displayWord, session.phase, false, true);
    }

    wrap.appendChild(card);
    modelArea.appendChild(wrap);

    compArea.innerHTML = `<div style="font-size:0.95rem; font-weight:800; color:var(--text-light);">Leia em voz alta • Registre no painel abaixo</div>`;
    if (abaDock) abaDock.style.display = 'flex';
}

/* 7) 5.2 SEGMENTAÇÃO LEXICAL EM 2 CICLOS (CICLO 1 MODELAGEM • CICLO 2 AGLUTINADA SEM DICA) */
function renderWordSpaceTwoCyclesTrial(sentenceStr, modelArea, compArea, badge) {
    const rawText = Array.isArray(sentenceStr) ? sentenceStr.join(' ') : String(sentenceStr || 'A BOLA ROLOU');
    const cleanSentence = rawText.trim().toUpperCase();
    const words = cleanSentence.split(/\s+/).filter(Boolean);
    const isAgglutinated = (session.currentCycle === 2 || session.isProbeMode);

    badge.innerText = isAgglutinated ? '5.2 Segmentação • Sem Dica' : '5.2 Segmentação • Com Apoio';

    if (!isAgglutinated) {
        const strip = document.createElement('div');
        strip.className = 'agglutinated-word-strip';
        strip.style.gap = '6px';
        let remaining = Math.max(0, words.length - 1);

        words.forEach((w, idx) => {
            const span = document.createElement('span');
            span.className = 'aggl-letter-cell';
            span.innerText = w;
            strip.appendChild(span);

            if (idx < words.length - 1) {
                const gapBtn = document.createElement('button');
                gapBtn.type = 'button';
                gapBtn.className = 'letter-cut-hotspot';
                gapBtn.style.cssText = 'width:34px; margin:0 4px; border:2px dashed #CBD5E1; background:#F8FAFC;';
                gapBtn.onclick = () => {
                    if (blockClicks || gapBtn.classList.contains('cut')) return;
                    playSound('win');
                    gapBtn.classList.add('cut');
                    gapBtn.style.border = '';
                    gapBtn.style.background = '';
                    gapBtn.innerText = '|';
                    remaining--;
                    if (remaining <= 0) handleAnswer(true, strip);
                };
                strip.appendChild(gapBtn);
            }
        });
        modelArea.appendChild(strip);
        compArea.innerHTML = `<div style="font-size:0.9rem; font-weight:800; color:var(--text-light);">Toque nos espaços para separar as palavras</div>`;
        return;
    }

    const joined = words.join('');
    const boundaryIndices = new Set();
    let acc = 0;
    for (let i = 0; i < words.length - 1; i++) {
        acc += words[i].length;
        boundaryIndices.add(acc - 1);
    }

    let remainingCuts = boundaryIndices.size;
    const strip = document.createElement('div');
    strip.className = 'agglutinated-word-strip';

    for (let i = 0; i < joined.length; i++) {
        const chSpan = document.createElement('span');
        chSpan.className = 'aggl-letter-cell';
        chSpan.innerText = joined[i];
        strip.appendChild(chSpan);

        if (i < joined.length - 1) {
            const hotspot = document.createElement('button');
            hotspot.type = 'button';
            hotspot.className = 'letter-cut-hotspot';
            hotspot.setAttribute('aria-label', 'Separar aqui');
            const isCorrectBoundary = boundaryIndices.has(i);
            hotspot.onclick = () => {
                if (blockClicks || hotspot.classList.contains('cut')) return;
                if (isCorrectBoundary) {
                    playSound('win');
                    hotspot.classList.add('cut');
                    hotspot.innerText = '|';
                    remainingCuts--;
                    if (remainingCuts <= 0) handleAnswer(true, strip);
                } else {
                    playSound('click');
                    hotspot.classList.add('wrong-cut');
                    setTimeout(() => hotspot.classList.remove('wrong-cut'), 380);
                    session.attemptsOnCurrent++;
                    if (session.attemptsOnCurrent >= 2) handleAnswer(false, hotspot);
                }
            };
            strip.appendChild(hotspot);
        }
    }

    modelArea.appendChild(strip);
    compArea.innerHTML = `<div style="font-size:0.9rem; font-weight:800; color:var(--text-light);">Toque exatamente entre as palavras para separar a frase</div>`;
}

/* ROTEADOR ÚNICO CHAMADO POR renderTrial() — COM COUNTER E LIBERAÇÃO DE CLIQUES */
function dispatchPacote4Renderer(modelArea, compArea, badge, abaDock) {
    stopActivePhonemeSequence();
    const curTrial = session.trials[session.currentTrialIdx];
    const counterPill = document.getElementById('trial-counter-pill');

    const finalizeDispatch = () => {
        if (counterPill) counterPill.innerText = `${session.currentTrialIdx + 1} / ${session.trials.length}`;
        setTimeout(() => { blockClicks = false; }, state.settings.latency || 400);
        return true;
    };

    if (session.isPalavrarioDrawer && !session.isProbeMode && session.currentCycle >= 4) {
        renderCrmtsTransferLadderTrial(curTrial, session.currentCycle, modelArea, compArea, badge, abaDock);
        return finalizeDispatch();
    }

    if (!session.eidosMod) return false;
    const st = session.eidosMod.subType;

    if (st === 'PHON_ID') {
        renderPhonIdTrial(curTrial, modelArea, compArea, badge);
        return finalizeDispatch();
    }
    if (st === 'PHON_SYNTH') {
        renderPhonSynthTrial(curTrial, modelArea, compArea, badge);
        return finalizeDispatch();
    }
    if (st === 'ELKONIN_BOXES') {
        renderElkoninTrial(curTrial, modelArea, compArea, badge);
        return finalizeDispatch();
    }
    if (st === 'PHON_OMISSION') {
        renderPhonOmissionTrial(curTrial, modelArea, compArea, badge);
        return finalizeDispatch();
    }
    if (st === 'WORD_FORMER') {
        renderWordFormerTrial(curTrial, modelArea, compArea, badge, abaDock);
        return finalizeDispatch();
    }
    if (st === 'SYL_WORD_BUILD') {
        renderCrmtsTransferLadderTrial(curTrial, session.currentCycle, modelArea, compArea, badge, abaDock);
        return finalizeDispatch();
    }
    if (st === 'WORD_SPACE') {
        renderWordSpaceTwoCyclesTrial(curTrial, modelArea, compArea, badge);
        return finalizeDispatch();
    }
    return false;
}

/* ============================================================================
   13.6 PACOTES 5 E 6 (v3.7.0)
   FLUÊNCIA 2 CAMADAS (PCPM/PROSÓDIA) • ORAL VS. LEITORA • ROTEAMENTO CAA
   ============================================================================ */
let fluencyLayerBState = null;

function stopFluencyLayerBRuntime() {
    if (fluencyLayerBState && fluencyLayerBState.timerId) {
        clearInterval(fluencyLayerBState.timerId);
    }
    if (window._alfaFluencyKeyHandler) {
        window.removeEventListener('keydown', window._alfaFluencyKeyHandler, true);
        window._alfaFluencyKeyHandler = null;
    }
    fluencyLayerBState = null;
}

/* GERADORES DE ITENS PARA E5_1 (2 CAMADAS) E E5_7 (ORAL VS. LEITORA) */
function buildFluencyLayerATrials(gearId) {
    const gearNum = Number(String(gearId || 'GEAR_1').replace(/\D+/g, '')) || 1;
    const trainedSet = new Set();

    Object.keys(state.moduleProgress || {}).forEach(mId => {
        const p = state.moduleProgress[mId];
        if (!p || (!isModuleMasteredStatus(p.status) && (p.acquisitionSessions || 0) === 0)) return;
        (getPhasePool(mId) || []).forEach(it => {
            if (typeof it !== 'string') return;
            const k = getNormalizedWordKey(it);
            if (k && WORD_BANK[k] && !k.includes(' ')) trainedSet.add(k);
        });
    });

    const fallbackTrained = ['BOLA', 'GATO', 'PATO', 'SAPO', 'MALA', 'FACA', 'CAMA', 'BOLO'];
    const trainedPick = shuffleArray(trainedSet.size >= 3 ? Array.from(trainedSet) : fallbackTrained).slice(0, 3);

    const regCriteria = gearNum === 1
        ? { syllableStructure: ['CV'], regularity: ['REGULAR'], familiarityMax: 2 }
        : (gearNum <= 3 ? { syllableStructure: ['CVC', 'CVVC'], familiarityMax: 2 } : { syllableStructure: ['CCV', 'CCVC'], familiarityMax: 2 });
    const novelPool = (typeof queryWordBank === 'function')
        ? queryWordBank(regCriteria).map(e => e.word).filter(w => !trainedPick.includes(w))
        : [];
    const novelPick = shuffleArray(novelPool.length >= 3 ? novelPool : ['VELA', 'LATA', 'MOLA', 'TELA', 'FITA']).slice(0, 3);

    const pseudoPick = (typeof generatePseudowords === 'function')
        ? generatePseudowords({ gear: gearNum, targetPosition: 'MIXED', count: 3 })
        : ['BATO', 'LOME', 'FIPA'];

    const combined = [
        ...trainedPick.map(w => ({ word: w, lexCategory: 'TRAINED', catLabel: 'Treinada' })),
        ...novelPick.map(w => ({ word: w, lexCategory: 'NOVEL_REGULAR', catLabel: 'Inédita' })),
        ...pseudoPick.map(w => ({ word: w, lexCategory: 'PSEUDOWORD', catLabel: 'Pseudopalavra' }))
    ];
    return shuffleArray(combined);
}

function pickFluencyPassageForGear(gearId, activeVar = 1) {
    const list = (typeof FLUENCY_PASSAGES_DB !== 'undefined' && Array.isArray(FLUENCY_PASSAGES_DB)) ? FLUENCY_PASSAGES_DB : [];
    const byGear = list.filter(p => p.gear === gearId);
    const pool = byGear.length > 0 ? byGear : list;
    if (pool.length === 0) {
        return { id: 'FL_FALLBACK', gear: 'GEAR_1', title: 'Leitura Curta', text: 'O gato viu a bola na sala e pulou no tapete.' };
    }
    const idx = Math.max(0, (activeVar - 1) % pool.length);
    return pool[idx] || pool[0];
}

function buildOralVsReadingCompData(gearId) {
    const db = (typeof COMPREHENSION_PASSAGES_DB !== 'undefined' && Array.isArray(COMPREHENSION_PASSAGES_DB)) ? COMPREHENSION_PASSAGES_DB : [];
    const match = db.find(p => p.gear === gearId) || db[0];
    if (!match) return { pairId: 'COMP_FALLBACK', oralTrials: [], readingTrials: [] };

    const mapBlock = (block, mode) => (block.questions || []).map(q => ({
        pairId: match.pairId,
        mode,
        passageTitle: block.title,
        passageText: block.text,
        qType: q.type,
        question: q.question,
        correct: q.correct,
        distractors: q.distractors || []
    }));

    return {
        pairId: match.pairId,
        oralTrials: mapBlock(match.oral, 'ORAL'),
        readingTrials: mapBlock(match.reading, 'READING')
    };
}

/* ============================================================================
   ROTEAMENTO AUTOMÁTICO NÃO-VOCAL / CAA (SEM PENALIZAR PROGRESSÃO)
   ============================================================================ */
function isCurrentTrialOralDemand() {
    if (!session) return false;
    const st = session.eidosMod ? session.eidosMod.subType : null;
    if (st === 'RECOMB_STT' || st === 'SYNTACTIC_GROUP') return true;
    if (st === 'SYL_WORD_BUILD' && session.currentCycle >= 3) return true;
    if (session.isPalavrarioDrawer && !session.isProbeMode && session.currentCycle >= 4) return true;
    if (st === 'EQUIV_4STEPS_MM' && session.currentCycle === 5) return true;
    if (st === 'SYL_BUILD_SLIDER' && session.currentCycle === 3) return true;
    if (session.currentCycle === 3 && !session.isStructuredSyllabary && !session.isPalavrarioDrawer) {
        if (!st || ['VOWELS_PURE', 'VOCAL_ENCOUNTERS', 'SYL_RECOG_CV', 'WORDS_EQ', 'CG_ALL_SOUNDS', 'QU_GU_SOUNDS'].includes(st)) {
            return true;
        }
    }
    return false;
}

function renderCaaNonVocalAdaptedTrial(curTrial, modelArea, compArea, badge, abaDock) {
    session.caaAdaptedTrial = true;
    const topoClass = getTopographicClasses();
    const rawStr = (typeof curTrial === 'object' && curTrial !== null)
        ? (curTrial.targetWord || curTrial.word || curTrial.sentence || (Array.isArray(curTrial) ? curTrial[0] : ''))
        : String(curTrial || '');
    const cleanWord = getNormalizedWordKey(rawStr);
    const hasWordImage = !!(cleanWord && WORD_BANK[cleanWord] && hasValidVisualRepresentation(cleanWord));

    // 1) Se há figura para a palavra: converte C -> D em seleção Palavra -> Figura (C -> B)
    if (hasWordImage) {
        badge.innerText = 'CAA • Palavra → Figura (C → B)';
        modelArea.innerHTML = `<div class="model-card ${topoClass}" style="font-size:3.1rem;">${formatStimulusTextHTML(cleanWord, session.phase, false, true)}</div>`;

        const bankPool = Object.keys(WORD_BANK).filter(w => w !== cleanWord && WORD_BANK[w].familiarity <= 2);
        const dists = shuffleArray(bankPool).slice(0, Math.max(2, getEffectiveOptsForCurrentSession() - 1));
        const opts = shuffleArray([cleanWord, ...dists]);

        opts.forEach(opt => {
            const btn = document.createElement('div');
            btn.className = 'comp-card img-only';
            btn.dataset.correct = (opt === cleanWord) ? 'true' : 'false';
            btn.innerHTML = getWordVisualRepresentationHTML(opt, 3.6);
            bindMTSCardInteraction(btn, opt === cleanWord);
            compArea.appendChild(btn);
        });
        return;
    }

    // 2) Se for sílaba/vogal/pseudopalavra sem figura: converte em associação Auditivo -> Escrita (A -> C)
    if (cleanWord && !cleanWord.includes(' ') && cleanWord.length <= 9) {
        badge.innerText = 'CAA • Auditivo → Escrita (A → C)';
        modelArea.innerHTML = `<button type="button" class="model-audio-btn" onclick="speakTTS('${cleanWord}')">${UI_SVGS.volume}</button>`;
        setTimeout(() => speakTTS(cleanWord), 250);

        const opts = generateComparisons(cleanWord);
        opts.forEach(opt => {
            const cleanOpt = getNormalizedWordKey(opt);
            const btn = document.createElement('div');
            btn.className = `comp-card ${topoClass}`;
            btn.dataset.correct = (cleanOpt === cleanWord) ? 'true' : 'false';
            btn.innerHTML = formatStimulusTextHTML(cleanOpt, session.phase, false, true);
            bindMTSCardInteraction(btn, cleanOpt === cleanWord);
            compArea.appendChild(btn);
        });
        return;
    }

    // 3) Frases / textos: confirmação via Prancha CAA no Bottom Sheet ABA
    badge.innerText = 'CAA • Confirmação via Prancha';
    modelArea.innerHTML = `<div class="model-card sentence-mode ${topoClass}">${formatStimulusTextHTML(rawStr)}</div>`;
    compArea.innerHTML = `<div style="font-size:0.92rem; font-weight:800; color:var(--text-light);">Aguardando resposta na prancha CAA ou sinal manual</div>`;
    if (abaDock) abaDock.style.display = 'flex';
}

/* ============================================================================
   E5_1 CAMADA A — AUTOMATICIDADE LEXICAL COMPARATIVA (SEM PUNIÇÃO POR TEMPO)
   ============================================================================ */
function renderFluencyLayerATrial(trialObj, modelArea, compArea, badge, abaDock, fluencyPill) {
    const word = (typeof trialObj === 'object' && trialObj.word) ? trialObj.word : String(trialObj || 'BOLA');
    const catLabel = (typeof trialObj === 'object' && trialObj.catLabel) ? trialObj.catLabel : 'Palavra';
    const topoClass = getTopographicClasses();

    badge.innerText = `5.1 Automaticidade • ${catLabel}`;

    if (state.expressiveProfile === 'NAO_VOCAL_CAA') {
        renderCaaNonVocalAdaptedTrial(word, modelArea, compArea, badge, abaDock);
        return;
    }

    if (fluencyPill) fluencyPill.style.display = 'inline-flex';
    modelArea.innerHTML = `<div class="model-card ${topoClass}" style="font-size:4.2rem;">${formatStimulusTextHTML(word, session.phase, false, true)}</div>`;
    compArea.innerHTML = `<div style="font-size:0.9rem; font-weight:800; color:var(--text-light);">Tempo informativo • Registre precisão no painel abaixo</div>`;
    if (abaDock) abaDock.style.display = 'flex';

    const msSpan = document.getElementById('fluency-ms-text');
    fluencyTimerInterval = setInterval(() => {
        const elapsed = ((Date.now() - trialStartTime) / 1000).toFixed(1);
        if (msSpan) msSpan.innerText = `${elapsed}s`;
    }, 100);
}

/* ============================================================================
   E5_1 CAMADA B — LEITURA CONECTADA (60s) • ARENA LIMPA + PAINEL SEPARADO
   ============================================================================ */
function renderFluencyLayerBTrial(passageObj, modelArea, compArea, badge, abaDock) {
    stopFluencyLayerBRuntime();
    if (abaDock) abaDock.style.display = 'none';

    // Desliga timeout genérico de resposta para não interromper os 60s
    setTimeout(() => {
        if (responseTimeoutTimer) { clearTimeout(responseTimeoutTimer); responseTimeoutTimer = null; }
        if (responseCountdownInterval) { clearInterval(responseCountdownInterval); responseCountdownInterval = null; }
        const latPill = document.getElementById('latency-countdown-pill');
        if (latPill) latPill.style.display = 'none';
    }, 30);

    const tCfg = getTaskConfig('E5_1');
    const useUnderline = (tCfg.trackingUnderline !== false);
    const words = String(passageObj.text || '').trim().split(/\s+/).filter(Boolean);
    const km = getFluencyKeymap();

    badge.innerText = `5.1 Leitura Conectada (60s) • ${passageObj.title || ''}`;

    fluencyLayerBState = {
        passage: passageObj,
        words,
        marks: [], // 'NORMAL' | 'OMISSION' | 'SUB_INV' | 'SELF_CORR'
        activeIdx: 0,
        started: false,
        finished: false,
        startTimeMs: 0,
        elapsedSec: 0,
        remainingSec: 60,
        timerId: null
    };

    // Cartão Superior de Texto (100% limpo durante a leitura)
    const passageCard = document.createElement('div');
    passageCard.className = 'fluency-passage-card';
    passageCard.innerHTML = `
        <div class="fluency-passage-title">${passageObj.title || 'Texto Graduado'}</div>
        <div class="fluency-passage-text" id="fluency-passage-text-el"></div>
    `;
    modelArea.appendChild(passageCard);

    const textEl = passageCard.querySelector('#fluency-passage-text-el');
    const wordSpans = words.map((w, i) => {
        const sp = document.createElement('span');
        sp.className = 'fluency-word';
        sp.innerText = w;
        textEl.appendChild(sp);
        if (i < words.length - 1) textEl.appendChild(document.createTextNode(' '));
        return sp;
    });

    // Painel Inferior Separado de Aferição
    const ctrlBar = document.createElement('div');
    ctrlBar.className = 'fluency-control-bar';
    ctrlBar.id = 'fluency-control-bar';
    ctrlBar.innerHTML = `
        <div class="fluency-timer-row">
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                <span class="fluency-clock-pill" id="fl-clock-pill">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                    <span id="fl-clock-text">00:60</span>
                </span>
                <span class="fluency-active-word-pill" id="fl-active-word-pill">#1: ${words[0] || ''}</span>
            </div>
            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                <button type="button" class="btn-action" id="fl-btn-start" style="padding:7px 14px; font-size:0.82rem;">Iniciar 60s</button>
                <button type="button" class="btn-action btn-cancel" id="fl-btn-undo" style="padding:7px 12px; font-size:0.82rem;">
                    ${UI_SVGS.undoMini} <span class="fl-kbd-badge">${formatKeyBadgeLabel(km.undo)}</span>
                </button>
                <button type="button" class="btn-action" id="fl-btn-finish" style="padding:7px 14px; font-size:0.82rem; background:var(--success); border-bottom-color:var(--success-dark);">
                    Concluir <span class="fl-kbd-badge">${formatKeyBadgeLabel(km.finish)}</span>
                </button>
                <button type="button" class="btn-action btn-cancel" id="fl-btn-invalid" style="padding:7px 12px; font-size:0.82rem; color:var(--danger);">Inválida</button>
            </div>
        </div>
        <div class="fluency-score-btns">
            <button type="button" class="fl-score-btn fl-btn-normal" data-fl-act="NORMAL">
                <span>Normal</span>
                <span class="fl-kbd-badge">${formatKeyBadgeLabel(km.normal)}</span>
            </button>
            <button type="button" class="fl-score-btn fl-btn-omission" data-fl-act="OMISSION">
                <span>Omissão</span>
                <span class="fl-kbd-badge">${formatKeyBadgeLabel(km.omission)}</span>
            </button>
            <button type="button" class="fl-score-btn fl-btn-subinv" data-fl-act="SUB_INV">
                <span>Troca / Inv.</span>
                <span class="fl-kbd-badge">${formatKeyBadgeLabel(km.subInv)}</span>
            </button>
            <button type="button" class="fl-score-btn fl-btn-selfcorr" data-fl-act="SELF_CORR">
                <span>Autocorreção</span>
                <span class="fl-kbd-badge">${formatKeyBadgeLabel(km.selfCorr)}</span>
            </button>
        </div>
    `;
    compArea.appendChild(ctrlBar);

    const clockText = ctrlBar.querySelector('#fl-clock-text');
    const activeWordPill = ctrlBar.querySelector('#fl-active-word-pill');
    const startBtn = ctrlBar.querySelector('#fl-btn-start');

    const updateTrackingVisuals = () => {
        const st = fluencyLayerBState;
        if (!st) return;
        wordSpans.forEach((sp, idx) => {
            sp.classList.toggle('active-underline', useUnderline && !st.finished && idx === st.activeIdx);
        });
        if (st.activeIdx < st.words.length) {
            activeWordPill.innerText = `#${st.activeIdx + 1}/${st.words.length}: ${st.words[st.activeIdx]}`;
            if (useUnderline && wordSpans[st.activeIdx]) {
                wordSpans[st.activeIdx].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
            }
        } else {
            activeWordPill.innerText = `Fim do texto (${st.words.length}/${st.words.length})`;
        }
    };

    const ensureTimerStarted = () => {
        const st = fluencyLayerBState;
        if (!st || st.started || st.finished) return;
        st.started = true;
        st.startTimeMs = Date.now();
        if (startBtn) startBtn.style.display = 'none';
        st.timerId = setInterval(() => {
            if (!fluencyLayerBState || fluencyLayerBState.finished) return;
            const elapsed = Math.floor((Date.now() - fluencyLayerBState.startTimeMs) / 1000);
            fluencyLayerBState.elapsedSec = Math.min(60, elapsed);
            fluencyLayerBState.remainingSec = Math.max(0, 60 - elapsed);
            if (clockText) clockText.innerText = `00:${String(fluencyLayerBState.remainingSec).padStart(2, '0')}`;
            if (fluencyLayerBState.remainingSec <= 0) {
                finalizeReadingAndShowProsody();
            }
        }, 250);
    };

    const markCurrentWord = (markType) => {
        const st = fluencyLayerBState;
        if (!st || st.finished || st.activeIdx >= st.words.length) return;
        ensureTimerStarted();
        playSound('click');
        st.marks[st.activeIdx] = markType;
        st.activeIdx++;
        updateTrackingVisuals();
        if (st.activeIdx >= st.words.length) {
            finalizeReadingAndShowProsody();
        }
    };

    const undoWordMark = () => {
        const st = fluencyLayerBState;
        if (!st || st.finished || st.activeIdx <= 0) return;
        playSound('click');
        st.activeIdx--;
        st.marks.pop();
        updateTrackingVisuals();
    };

    const finalizeReadingAndShowProsody = () => {
        const st = fluencyLayerBState;
        if (!st || st.finished) return;
        st.finished = true;
        if (st.timerId) { clearInterval(st.timerId); st.timerId = null; }
        if (window._alfaFluencyKeyHandler) {
            window.removeEventListener('keydown', window._alfaFluencyKeyHandler, true);
            window._alfaFluencyKeyHandler = null;
        }

        const rawElapsed = st.started ? Math.max(1, Math.round((Date.now() - st.startTimeMs) / 1000)) : 60;
        st.elapsedSec = Math.min(60, rawElapsed);

        const wordsRead = st.activeIdx;
        let omissions = 0, subInvs = 0, selfCorrs = 0;

        // Revela o mapa colorido palavra por palavra somente após encerrar os 60s / Concluir
        wordSpans.forEach((sp, idx) => {
            sp.classList.remove('active-underline');
            if (idx >= wordsRead) {
                sp.classList.add('post-unread');
                return;
            }
            const mk = st.marks[idx] || 'NORMAL';
            if (mk === 'OMISSION') { omissions++; sp.classList.add('post-omission'); }
            else if (mk === 'SUB_INV') { subInvs++; sp.classList.add('post-subinv'); }
            else if (mk === 'SELF_CORR') { selfCorrs++; sp.classList.add('post-selfcorr'); }
            else { sp.classList.add('post-normal'); }
        });

        const realErrors = omissions + subInvs; // Autocorreção NÃO penaliza precisão
        const correctWords = Math.max(0, wordsRead - realErrors);
        const pcpm = wordsRead > 0 ? Math.round((correctWords / Math.max(1, st.elapsedSec)) * 60) : 0;
        const precisionPct = wordsRead > 0 ? Math.round((correctWords / wordsRead) * 100) : 0;

        compArea.innerHTML = `
            <div class="prosody-rubric-card">
                <div class="fluency-kpi-strip">
                    <div class="fluency-kpi-box"><span>PCPM</span><strong style="color:var(--primary-dark);">${pcpm}</strong></div>
                    <div class="fluency-kpi-box"><span>Precisão</span><strong style="color:var(--success);">${precisionPct}%</strong></div>
                    <div class="fluency-kpi-box"><span>Erros Reais</span><strong style="color:var(--danger);">${realErrors}</strong></div>
                    <div class="fluency-kpi-box"><span>Autocorreções</span><strong style="color:#059669;">${selfCorrs}</strong></div>
                </div>
                <strong style="font-size:0.84rem; color:var(--text); text-transform:uppercase;">Rubrica de Prosódia (0 a 3 pontos)</strong>
                <div class="prosody-checks-grid">
                    <label class="prosody-check-item"><input type="checkbox" id="pros-chk-group" style="width:18px; height:18px;"> Agrupamento Sintático</label>
                    <label class="prosody-check-item"><input type="checkbox" id="pros-chk-pause" style="width:18px; height:18px;"> Pausas na Pontuação</label>
                    <label class="prosody-check-item"><input type="checkbox" id="pros-chk-inton" style="width:18px; height:18px;"> Entonação Expressiva</label>
                </div>
                <div style="display:flex; justify-content:flex-end; gap:10px;">
                    <button type="button" class="btn-action" id="btn-save-fluency-b" style="padding:10px 22px;">
                        ${UI_SVGS.check} Salvar e Concluir
                    </button>
                </div>
            </div>
        `;

        compArea.querySelector('#btn-save-fluency-b').onclick = () => {
            const pGroup = !!document.getElementById('pros-chk-group')?.checked;
            const pPause = !!document.getElementById('pros-chk-pause')?.checked;
            const pInton = !!document.getElementById('pros-chk-inton')?.checked;
            const prosodyScore = (pGroup ? 1 : 0) + (pPause ? 1 : 0) + (pInton ? 1 : 0);

            session.fluencyLayerBResult = {
                passageId: st.passage.id,
                passageTitle: st.passage.title,
                gear: st.passage.gear,
                wordsRead,
                correctWords,
                elapsedSec: st.elapsedSec,
                pcpm,
                precisionPct,
                omissions,
                subInvs,
                selfCorrs,
                prosodyScore,
                prosodyDetails: { grouping: pGroup, pauses: pPause, intonation: pInton }
            };

            const crit = state.settings.crit || 90;
            const passed = (wordsRead > 0 && precisionPct >= crit);
            const cat = getCurrentStatCat();
            if (!session.stats[cat]) session.stats[cat] = { indep: 0, dica: 0, erro: 0, nr: 0, total: 1 };
            if (passed) session.stats[cat].indep++;
            else session.stats[cat].erro++;

            logCurrentTrialOutcome(passed ? 'I' : 'N', {
                latencySec: st.elapsedSec,
                responseModality: 'CONNECTED_READING'
            });
            stopFluencyLayerBRuntime();
            advanceTrial();
        };
    };

    startBtn.onclick = () => { playSound('click'); ensureTimerStarted(); };
    ctrlBar.querySelector('#fl-btn-undo').onclick = undoWordMark;
    ctrlBar.querySelector('#fl-btn-finish').onclick = finalizeReadingAndShowProsody;
    ctrlBar.querySelector('#fl-btn-invalid').onclick = () => {
        stopFluencyLayerBRuntime();
        recordInvalidTrial();
    };
    ctrlBar.querySelectorAll('.fl-score-btn').forEach(btn => {
        btn.onclick = () => markCurrentWord(btn.dataset.flAct);
    });

    // Detecção Dinâmica de Teclado Físico (revela badges e processa atalhos do fluencyKeymap)
    window._alfaFluencyKeyHandler = (e) => {
        if (!fluencyLayerBState || fluencyLayerBState.finished) return;
        if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
        const k = String(e.key || '').toLowerCase();
        const curKm = getFluencyKeymap();

        const matches = (targetKey) => String(targetKey || '').toLowerCase() === k;
        if (matches(curKm.normal) || matches(curKm.omission) || matches(curKm.subInv) || matches(curKm.selfCorr) || matches(curKm.undo) || matches(curKm.finish)) {
            e.preventDefault();
            e.stopPropagation();
            ctrlBar.classList.add('keyboard-detected');

            if (matches(curKm.normal)) markCurrentWord('NORMAL');
            else if (matches(curKm.omission)) markCurrentWord('OMISSION');
            else if (matches(curKm.subInv)) markCurrentWord('SUB_INV');
            else if (matches(curKm.selfCorr)) markCurrentWord('SELF_CORR');
            else if (matches(curKm.undo)) undoWordMark();
            else if (matches(curKm.finish)) finalizeReadingAndShowProsody();
        }
    };
    window.addEventListener('keydown', window._alfaFluencyKeyHandler, true);
    updateTrackingVisuals();
}

/* ============================================================================
   E5_7 — COMPREENSÃO ORAL (MODO A) VS. COMPREENSÃO LEITORA (MODO B)
   ============================================================================ */
function renderOralVsReadingCompTrial(trialObj, modelArea, compArea, badge) {
    const isOral = (trialObj.mode === 'ORAL');
    const topoClass = getTopographicClasses();
    const qTypeMap = { LITERAL: 'Literal', INFERENTIAL: 'Inferencial', SEQUENCE: 'Sequência' };
    const qLabel = qTypeMap[trialObj.qType] || 'Pergunta';

    badge.innerText = isOral
        ? `5.7 Modo A • Compreensão Oral (${qLabel})`
        : `5.7 Modo B • Compreensão Leitora (${qLabel})`;

    const wrap = document.createElement('div');
    wrap.style.cssText = 'display:flex; flex-direction:column; align-items:center; width:100%; max-width:840px; gap:10px;';

    if (isOral) {
        // Modo A: Exclusivamente áudio (sem texto escrito da passagem)
        const playRow = document.createElement('div');
        playRow.style.cssText = 'display:flex; align-items:center; gap:12px; flex-wrap:wrap; justify-content:center;';
        const playPassageBtn = document.createElement('button');
        playPassageBtn.type = 'button';
        playPassageBtn.className = 'model-audio-btn';
        playPassageBtn.style.cssText = 'width:auto; padding:12px 22px; border-radius:18px; gap:10px;';
        playPassageBtn.innerHTML = `${UI_SVGS.volumeSm} <span style="font-size:0.98rem; font-weight:900;">Ouvir História</span>`;
        playPassageBtn.onclick = () => speakTTS(trialObj.passageText);

        const playQBtn = document.createElement('button');
        playQBtn.type = 'button';
        playQBtn.className = 'btn-action btn-cancel';
        playQBtn.style.padding = '12px 18px';
        playQBtn.innerHTML = `${UI_SVGS.volumeSm} Ouvir Pergunta`;
        playQBtn.onclick = () => speakTTS(trialObj.question);

        playRow.appendChild(playPassageBtn);
        playRow.appendChild(playQBtn);
        wrap.appendChild(playRow);

        const qCard = document.createElement('div');
        qCard.className = `model-card sentence-mode ${topoClass}`;
        qCard.style.cssText = 'font-size:1.35rem; padding:14px 20px; width:100%;';
        qCard.innerText = trialObj.question;
        wrap.appendChild(qCard);

        if (session.currentTrialIdx === 0) {
            setTimeout(() => speakTTS(trialObj.passageText), 250);
        } else {
            setTimeout(() => speakTTS(trialObj.question), 250);
        }
    } else {
        // Modo B: Leitura silenciosa estrita (áudio desativado + aviso de protocolo)
        if (window.speechSynthesis) window.speechSynthesis.cancel();
        const banner = document.createElement('div');
        banner.className = 'comp-silent-protocol-banner';
        banner.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg> Modo Leitura Silenciosa — Não ler o texto em voz alta`;
        wrap.appendChild(banner);

        const pCard = document.createElement('div');
        pCard.className = 'comp-passage-card';
        pCard.innerHTML = `
            <strong style="display:block; font-size:0.82rem; color:var(--primary-dark); text-transform:uppercase; margin-bottom:6px;">${trialObj.passageTitle || ''}</strong>
            <p class="comp-passage-text ${topoClass}">${trialObj.passageText}</p>
            <div style="margin-top:12px; padding-top:10px; border-top:1.5px dashed var(--border); font-size:1.15rem; font-weight:900; color:var(--primary-dark);">${trialObj.question}</div>
        `;
        wrap.appendChild(pCard);
    }

    modelArea.appendChild(wrap);

    const opts = shuffleArray([trialObj.correct, ...(trialObj.distractors || []).slice(0, 3)]);
    opts.forEach(opt => {
        const btn = document.createElement('div');
        btn.className = `comp-card ${topoClass}`;
        btn.style.cssText = 'font-size:1.05rem; padding:12px 16px; min-height:66px; max-width:340px;';
        btn.dataset.correct = (opt === trialObj.correct) ? 'true' : 'false';
        btn.innerHTML = formatStimulusTextHTML(opt, session.phase, false, true);
        bindMTSCardInteraction(btn, opt === trialObj.correct);
        compArea.appendChild(btn);
    });
}

/* ============================================================================
   HOOKS SEGUROS DA v3.7.0 (SEM DUPLICAR SEÇÕES 5, 11 E 12)
   ============================================================================ */
(function installV37EngineHooks() {
    // 1. Limpar timer/teclado da Fluência 60s ao encerrar ou sair da tela
    if (typeof clearAllTrialTimers === 'function' && !clearAllTrialTimers._v37Hooked) {
        const origClear = clearAllTrialTimers;
        clearAllTrialTimers = function () {
            stopFluencyLayerBRuntime();
            origClear();
        };
        clearAllTrialTimers._v37Hooked = true;
    }

    // 2. Capacidades de E5_1 (2 Camadas) e E5_7 (Oral vs. Leitora)
    if (typeof getTaskCapabilities === 'function' && !getTaskCapabilities._v37Hooked) {
        const origCap = getTaskCapabilities;
        getTaskCapabilities = function (modId) {
            const cap = origCap(modId);
            if (modId === 'E5_1') {
                cap.cyclesLabels = [
                    { key: 'c1', label: 'Camada A: Automaticidade Lexical Comparativa' },
                    { key: 'c2', label: 'Camada B: Leitura Conectada 60s (PCPM & Prosódia)' }
                ];
            } else if (modId === 'E5_7') {
                cap.canColorCV = false; cap.canSylBox = false; cap.canChangeOpts = false; cap.canUseDMTS = false;
                cap.cyclesLabels = [
                    { key: 'c1', label: 'Modo A: Compreensão Oral (Áudio)' },
                    { key: 'c2', label: 'Modo B: Compreensão Leitora (Texto Silencioso)' }
                ];
            }
            return cap;
        };
        getTaskCapabilities._v37Hooked = true;
    }

    // 3. Inicialização especializada de E5_1 (2 Camadas) e E5_7 (Oral vs. Leitora)
    if (typeof startEidosModule === 'function' && !startEidosModule._v37Hooked) {
        const origStart = startEidosModule;
        startEidosModule = function (modId, forcePreTest = false) {
            ensureV37StateFields(state);
            const mod = getEffectiveEidosModules().find(m => m.id === modId);
            if (mod && mod.subType === 'SPRINT_3S') {
                if (!ensureSessionTimerStarted()) return;
                const activeGearId = getActiveSyllabaryGearId();
                const activeVar = getActiveVariationForModule(modId);
                const isCaa = (state.expressiveProfile === 'NAO_VOCAL_CAA');
                const activeCycles = isCaa ? [1] : filterCyclesByTaskConfig(modId, [1, 2]);
                const layerATrials = buildFluencyLayerATrials(activeGearId);
                const passageObj = pickFluencyPassageForGear(activeGearId, activeVar);
                const firstCycle = activeCycles[0];

                undoSnapshot = null;
                session = {
                    phase: modId,
                    eidosMod: mod,
                    activeVar,
                    activeGear: activeGearId,
                    isProbeMode: forcePreTest || isModuleInProbeMode(modId),
                    oneShotProbe: false,
                    isFastTrackEntryProbe: false,
                    isPreTestChain: false,
                    preTestErrorsCount: 0,
                    probeGateFailed: false,
                    isStructuredSyllabary: false,
                    isPalavrarioDrawer: false,
                    isPhonemeCheckpoint: false,
                    inWarmup: false,
                    warmupQueue: [],
                    warmupIdx: 0,
                    activeReinforcementSchedule: 'BLOCK',
                    consecIndepForToken: 0,
                    nextVrTarget: 3,
                    scheduleTokensEarned: 0,
                    crmtsStepStats: null,
                    fluencyPassageObj: passageObj,
                    fluencyLayerAStats: {
                        TRAINED: { indep: 0, total: 0, latencies: [] },
                        NOVEL_REGULAR: { indep: 0, total: 0, latencies: [] },
                        PSEUDOWORD: { indep: 0, total: 0, latencies: [] }
                    },
                    fluencyLayerBResult: null,
                    sylData: null,
                    phonData: null,
                    pool: layerATrials.map(x => x.word),
                    trials: firstCycle === 2 ? [passageObj] : layerATrials,
                    activeCycles,
                    currentCycleIdx: 0,
                    currentCycle: firstCycle,
                    isOnlyCycle3: false,
                    isPreReq: false,
                    currentTrialIdx: 0,
                    attemptsOnCurrent: 0,
                    currentCrmtsOutcome: null,
                    currentRenderedOptions: null,
                    isRepeating: false,
                    latencies: [],
                    itemsLog: [],
                    stats: {
                        c0: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
                        c1: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(1) ? layerATrials.length : 0 },
                        c2: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(2) ? 1 : 0 },
                        c3: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
                        c4: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
                        c5: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
                        c6: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 }
                    }
                };
                openGame();
                renderTrial();
                return;
            }

            if (mod && mod.subType === 'ORAL_VS_READING_COMP') {
                if (!ensureSessionTimerStarted()) return;
                const activeGearId = getActiveSyllabaryGearId();
                const activeVar = getActiveVariationForModule(modId);
                const compData = buildOralVsReadingCompData(activeGearId);
                const activeCycles = filterCyclesByTaskConfig(modId, [1, 2]);
                const firstCycle = activeCycles[0];
                const firstTrials = firstCycle === 2 ? compData.readingTrials : compData.oralTrials;

                undoSnapshot = null;
                session = {
                    phase: modId,
                    eidosMod: mod,
                    activeVar,
                    activeGear: activeGearId,
                    isProbeMode: forcePreTest || isModuleInProbeMode(modId),
                    oneShotProbe: false,
                    isFastTrackEntryProbe: false,
                    isPreTestChain: false,
                    preTestErrorsCount: 0,
                    probeGateFailed: false,
                    isStructuredSyllabary: false,
                    isPalavrarioDrawer: false,
                    isPhonemeCheckpoint: false,
                    inWarmup: false,
                    warmupQueue: [],
                    warmupIdx: 0,
                    activeReinforcementSchedule: 'BLOCK',
                    consecIndepForToken: 0,
                    nextVrTarget: 3,
                    scheduleTokensEarned: 0,
                    crmtsStepStats: null,
                    compPairData: compData,
                    compCompareStats: {
                        ORAL: { indep: 0, total: 0 },
                        READING: { indep: 0, total: 0 }
                    },
                    sylData: null,
                    phonData: null,
                    pool: [],
                    trials: [...firstTrials],
                    activeCycles,
                    currentCycleIdx: 0,
                    currentCycle: firstCycle,
                    isOnlyCycle3: false,
                    isPreReq: false,
                    currentTrialIdx: 0,
                    attemptsOnCurrent: 0,
                    currentCrmtsOutcome: null,
                    currentRenderedOptions: null,
                    isRepeating: false,
                    latencies: [],
                    itemsLog: [],
                    stats: {
                        c0: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
                        c1: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(1) ? compData.oralTrials.length : 0 },
                        c2: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(2) ? compData.readingTrials.length : 0 },
                        c3: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
                        c4: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
                        c5: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
                        c6: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 }
                    }
                };
                openGame();
                renderTrial();
                return;
            }

            return origStart(modId, forcePreTest);
        };
        startEidosModule._v37Hooked = true;
    }

    // 4. Transição de ciclo para E5_1 (Camada A -> Camada B) e E5_7 (Oral -> Leitora)
    if (typeof finishCycle === 'function' && !finishCycle._v37Hooked) {
        const origFinish = finishCycle;
        finishCycle = function () {
            if (session && session.eidosMod && (session.eidosMod.subType === 'SPRINT_3S' || session.eidosMod.subType === 'ORAL_VS_READING_COMP')) {
                stopFluencyLayerBRuntime();
                session.currentTrialIdx = 0;
                session.currentCycleIdx++;
                if (session.currentCycleIdx >= session.activeCycles.length) {
                    checkBlockMastery();
                    return;
                }
                session.currentCycle = session.activeCycles[session.currentCycleIdx];
                if (session.eidosMod.subType === 'SPRINT_3S' && session.currentCycle === 2) {
                    session.trials = [session.fluencyPassageObj];
                } else if (session.eidosMod.subType === 'ORAL_VS_READING_COMP' && session.compPairData) {
                    session.trials = session.currentCycle === 2
                        ? [...session.compPairData.readingTrials]
                        : [...session.compPairData.oralTrials];
                }
                renderTrial();
                return;
            }
            return origFinish();
        };
        finishCycle._v37Hooked = true;
    }

    // 5. Roteamento unificado em dispatchPacote4Renderer (E5_1, E5_7 e NAO_VOCAL_CAA)
    if (typeof dispatchPacote4Renderer === 'function' && !dispatchPacote4Renderer._v37Hooked) {
        const origDispatch = dispatchPacote4Renderer;
        dispatchPacote4Renderer = function (modelArea, compArea, badge, abaDock) {
            ensureV37StateFields(state);
            session.caaAdaptedTrial = false;
            const curTrial = session.trials[session.currentTrialIdx];
            const counterPill = document.getElementById('trial-counter-pill');
            const fluencyPill = document.getElementById('fluency-timer-pill');

            const done = () => {
                if (counterPill) counterPill.innerText = `${session.currentTrialIdx + 1} / ${session.trials.length}`;
                setTimeout(() => { blockClicks = false; }, state.settings.latency || 400);
                return true;
            };

            if (session.eidosMod && session.eidosMod.subType === 'SPRINT_3S') {
                if (session.currentCycle === 2) {
                    renderFluencyLayerBTrial(curTrial, modelArea, compArea, badge, abaDock);
                } else {
                    renderFluencyLayerATrial(curTrial, modelArea, compArea, badge, abaDock, fluencyPill);
                }
                return done();
            }

            if (session.eidosMod && session.eidosMod.subType === 'ORAL_VS_READING_COMP') {
                renderOralVsReadingCompTrial(curTrial, modelArea, compArea, badge);
                return done();
            }

            if (state.expressiveProfile === 'NAO_VOCAL_CAA' && isCurrentTrialOralDemand()) {
                renderCaaNonVocalAdaptedTrial(curTrial, modelArea, compArea, badge, abaDock);
                return done();
            }

            return origDispatch(modelArea, compArea, badge, abaDock);
        };
        dispatchPacote4Renderer._v37Hooked = true;
    }
})();


/* ============================================================================
   ALFAMTS - MOTOR PRINCIPAL (app.js - PARTE 3 DE 3: SEÇÕES 14 A 19)
   RESPOSTAS • TRAVA DO DOCK • TELEMETRIA CLÍNICA (JANELA RECENTE) • ESTÚDIO A4
   ============================================================================ */

/* ============================================================================
   14. RESPOSTAS, BOTTOM SHEET ABA, APRAXIA, CAA, TENTATIVA INVÁLIDA E ITI (v3.7.0)
   ============================================================================ */
function generateComparisons(target) {
    const desiredCount = getEffectiveOptsForCurrentSession();
    const cleanTarget = getNormalizedWordKey(target);
    let opts = [target];
    let available = session.pool.filter(x => getNormalizedWordKey(x) !== cleanTarget);
    available = shuffleArray(available);
    while (opts.length < desiredCount) {
        if (available.length > 0) opts.push(available.pop());
        else {
            const fallback = ['BA','CA','DA','FA','LA','MA','PA','SA','BOLA','GATO'].filter(x => !opts.includes(x));
            opts.push(fallback[Math.floor(Math.random() * fallback.length)] || 'TA');
        }
    }
    return shuffleArray(opts);
}

function extractStimulusKeysFromTrial(trialVal) {
    if (trialVal === undefined || trialVal === null) return [];
    if (Array.isArray(trialVal)) {
        return trialVal.map(it => getNormalizedWordKey(typeof it === 'object' ? (it.target || it.word || it.letter || '') : it)).filter(Boolean);
    }
    if (typeof trialVal === 'object') {
        if (trialVal.word && trialVal.lexCategory) return [getNormalizedWordKey(trialVal.word)];
        if (trialVal.targetWord) return [getNormalizedWordKey(trialVal.targetWord)];
        if (trialVal.question && trialVal.mode) return [`${trialVal.mode}_${trialVal.qType || 'Q'}`];
        if (Array.isArray(trialVal.words)) {
            return trialVal.words.map(w => getNormalizedWordKey(w)).filter(Boolean);
        }
        const raw = trialVal.target || trialVal.word || trialVal.letter || trialVal.shortSpoken || '';
        const k = getNormalizedWordKey(raw);
        return k ? [k] : [];
    }
    const str = String(trialVal).trim();
    if (!str) return [];
    if (str.includes(' ')) {
        const tokens = str.replace(/[.!?,;:\/]/g, '').split(/\s+/).map(w => getNormalizedWordKey(w)).filter(Boolean);
        const bankMatches = tokens.filter(w => typeof WORD_BANK !== 'undefined' && WORD_BANK[w]);
        return bankMatches.length > 0 ? bankMatches : [getNormalizedWordKey(str)];
    }
    const clean = getNormalizedWordKey(str);
    return clean ? [clean] : [];
}

let abaDockPinned = false;

function setAbaDockExpanded(expanded) {
    const dock = document.getElementById('aba-dock');
    const handle = document.getElementById('aba-dock-handle');
    if (!dock) return;
    dock.classList.toggle('collapsed', !expanded);
    if (handle) handle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
}

function toggleAbaDockPin() {
    abaDockPinned = !abaDockPinned;
    const btn = document.getElementById('btn-aba-pin');
    if (btn) {
        btn.classList.toggle('pinned', abaDockPinned);
        btn.setAttribute('aria-pressed', abaDockPinned ? 'true' : 'false');
    }
    if (abaDockPinned) setAbaDockExpanded(true);
    playSound('click');
}

function syncApraxiaIntelligibilityChip() {
    ensureV37StateFields(state);
    const chip = document.getElementById('apraxia-intelligibility-chip');
    if (chip) {
        chip.style.display = (state.expressiveProfile === 'VOCAL_APRAXIA') ? 'inline-flex' : 'none';
    }
}

function readAbaDockModifiers() {
    const accEl = document.getElementById('toggle-prompt-accidental');
    const repEl = document.getElementById('toggle-instruction-repeated');
    const apxEl = document.getElementById('toggle-apraxia-intelligibility');
    return {
        promptPlanned: !(accEl && accEl.checked),
        instructionRepeated: !!(repEl && repEl.checked),
        intelligibilityCompromised: (state.expressiveProfile === 'VOCAL_APRAXIA') ? !!(apxEl && apxEl.checked) : false
    };
}

function resetAbaDockModifiers() {
    const accEl = document.getElementById('toggle-prompt-accidental');
    const repEl = document.getElementById('toggle-instruction-repeated');
    const apxEl = document.getElementById('toggle-apraxia-intelligibility');
    if (accEl) accEl.checked = false;
    if (repEl) repEl.checked = false;
    if (apxEl) apxEl.checked = false;
    syncApraxiaIntelligibilityChip();
}

function setupAbaBottomSheetGestures() {
    const handle = document.getElementById('aba-dock-handle');
    if (!handle || handle.dataset.sheetBound) return;
    handle.dataset.sheetBound = '1';

    let holdTimer = null;
    let startY = 0;
    let triggeredByGesture = false;

    const clearHold = () => {
        if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }
        handle.classList.remove('dock-btn-armed');
    };

    handle.addEventListener('pointerdown', (e) => {
        const dock = document.getElementById('aba-dock');
        if (!dock) return;
        const isCollapsed = dock.classList.contains('collapsed');
        const locked = !!(state && state.settings && state.settings.dockSafetyLock);
        startY = e.clientY;
        triggeredByGesture = false;

        if (!isCollapsed || !locked) return;

        handle.classList.add('dock-btn-armed');
        holdTimer = setTimeout(() => {
            triggeredByGesture = true;
            clearHold();
            playSound('click');
            setAbaDockExpanded(true);
        }, 350);
    });

    handle.addEventListener('pointermove', (e) => {
        const dock = document.getElementById('aba-dock');
        if (!dock || !dock.classList.contains('collapsed')) return;
        if (startY - e.clientY > 24) {
            triggeredByGesture = true;
            clearHold();
            playSound('click');
            setAbaDockExpanded(true);
        }
    });

    handle.addEventListener('pointerup', clearHold);
    handle.addEventListener('pointercancel', clearHold);

    handle.addEventListener('click', () => {
        if (triggeredByGesture) { triggeredByGesture = false; return; }
        const dock = document.getElementById('aba-dock');
        if (!dock) return;
        const isCollapsed = dock.classList.contains('collapsed');
        const locked = !!(state && state.settings && state.settings.dockSafetyLock);
        if (isCollapsed && locked) return;
        playSound('click');
        setAbaDockExpanded(isCollapsed);
    });
}

function inferCurrentResponseModality() {
    ensureV37StateFields(state);
    if (state.expressiveProfile === 'NAO_VOCAL_CAA') {
        if (session && session.caaAdaptedTrial) return 'CAA_NON_VOCAL';
    }
    if (session && session.eidosMod) {
        const st = session.eidosMod.subType;
        if (['SPRINT_3S', 'RECOMB_STT', 'SYNTACTIC_GROUP'].includes(st)) return 'ORAL';
        if (['COPY_CRMTS', 'DICT_CRMTS', 'SYL_WORD_BUILD', 'SENTENCE_BUILD', 'ELKONIN_BOXES', 'WORD_FORMER'].includes(st)) return 'CRMTS';
    }
    if (session && session.currentCycle === 3 && !session.isStructuredSyllabary) return 'ORAL';
    return 'TOUCH';
}

/* BOTÃO INV: TENTATIVA INVÁLIDA (EXCLUI DO DENOMINADOR SEM CONTAR COMO ERRO) */
function recordInvalidTrial() {
    if (blockClicks) return;
    blockClicks = true;
    clearAllTrialTimers();
    playSound('click');

    const curTrial = session.trials[session.currentTrialIdx];
    const keys = extractStimulusKeysFromTrial(curTrial);
    const cyc = (session.currentCycle !== undefined && session.currentCycle !== null) ? session.currentCycle : 1;
    const cat = getCurrentStatCat();

    if (!Array.isArray(session.itemsLog)) session.itemsLog = [];
    keys.forEach(itemKey => {
        session.itemsLog.push({
            item: itemKey,
            cycle: cyc,
            outcome: 'INVALID',
            excludedFromDenominator: true,
            latencySec: Number(((Date.now() - trialStartTime) / 1000).toFixed(2)),
            responseModality: inferCurrentResponseModality(),
            isProbe: !!session.isProbeMode
        });
    });

    // Reduz o denominador daquele ciclo para que a tentativa inválida não prejudique a acurácia
    if (!session.isRepeating && session.stats[cat] && session.stats[cat].total > 0) {
        session.stats[cat].total = Math.max(0, session.stats[cat].total - 1);
    }

    if (!abaDockPinned) setAbaDockExpanded(false);
    resetAbaDockModifiers();
    advanceTrial();
}

function logCurrentTrialOutcome(outcomeCode, meta = {}) {
    if (session.isRepeating) return;
    if (!Array.isArray(session.itemsLog)) session.itemsLog = [];
    if (!Array.isArray(session.progressSegments)) session.progressSegments = [];

    const barCode = (outcomeCode === 'NR') ? 'N' : outcomeCode;
    session.progressSegments.push(barCode);

    const totalCycles = Math.max(1, Array.isArray(session.activeCycles) ? session.activeCycles.length : 1);
    const curCycleIdx = Math.max(0, session.currentCycleIdx || 0);
    const totalTrialsInCycle = Math.max(1, Array.isArray(session.trials) ? session.trials.length : 1);
    const completedFraction = Math.min(1, ((session.currentTrialIdx || 0) + 1) / totalTrialsInCycle);
    const nextPct = Math.round(((curCycleIdx + completedFraction) / totalCycles) * 100);
    if (typeof updateGameProgressBar === 'function') {
        updateGameProgressBar(true, nextPct);
    }

    const curTrial = session.trials[session.currentTrialIdx];
    const keys = extractStimulusKeysFromTrial(curTrial);
    const isProbeFlag = !!(session.isProbeMode || session.isPreTestChain || session.isFastTrackEntryProbe || session.isPhonemeCheckpoint);
    const cyc = (session.currentCycle !== undefined && session.currentCycle !== null) ? session.currentCycle : 1;
    const elapsed = (typeof meta.latencySec === 'number')
        ? meta.latencySec
        : Number(((Date.now() - trialStartTime) / 1000).toFixed(2));

    const isCrmtsLadder = !!(session.crmtsStepStats && (
        (session.eidosMod && session.eidosMod.subType === 'SYL_WORD_BUILD') ||
        (session.isPalavrarioDrawer && !session.isProbeMode)
    ));

    if (isCrmtsLadder && session.crmtsStepStats[cyc]) {
        session.crmtsStepStats[cyc].t++;
        if (outcomeCode === 'I') session.crmtsStepStats[cyc].i++;
    }

    // Registra métricas da Camada A de Fluência (Automaticidade Lexical comparativa)
    if (curTrial && typeof curTrial === 'object' && curTrial.lexCategory && session.fluencyLayerAStats) {
        const bucket = session.fluencyLayerAStats[curTrial.lexCategory];
        if (bucket) {
            bucket.total++;
            if (outcomeCode === 'I') bucket.indep++;
            bucket.latencies.push(elapsed);
        }
    }

    // Registra métricas de Compreensão Oral vs. Leitora (E5_7)
    if (curTrial && typeof curTrial === 'object' && (curTrial.mode === 'ORAL' || curTrial.mode === 'READING') && session.compCompareStats) {
        const bucket = session.compCompareStats[curTrial.mode];
        if (bucket) {
            bucket.total++;
            if (outcomeCode === 'I') bucket.indep++;
        }
    }

    const entryMeta = {
        outcome: outcomeCode,
        promptLevel: (outcomeCode === 'D') ? (meta.promptLevel || null) : null,
        promptPlanned: (typeof meta.promptPlanned === 'boolean') ? meta.promptPlanned : true,
        instructionRepeated: !!meta.instructionRepeated,
        intelligibilityCompromised: !!meta.intelligibilityCompromised,
        latencySec: elapsed,
        responseModality: meta.responseModality || inferCurrentResponseModality(),
        fluencyTargetMet: (typeof meta.fluencyTargetMet === 'boolean') ? meta.fluencyTargetMet : true,
        isProbe: isProbeFlag
    };

    if (curTrial && typeof curTrial === 'object' && curTrial.lexCategory) {
        entryMeta.lexCategory = curTrial.lexCategory;
    }
    if (curTrial && typeof curTrial === 'object' && curTrial.mode && curTrial.qType) {
        entryMeta.compMode = curTrial.mode;
        entryMeta.compQType = curTrial.qType;
    }
    if (isCrmtsLadder) {
        entryMeta.crmtsStep = cyc;
    }
    if (session.currentCrmtsOutcome) {
        entryMeta.crmtsOutcome = session.currentCrmtsOutcome;
        entryMeta.readingOutcome = outcomeCode;
    }

    keys.forEach(itemKey => {
        session.itemsLog.push({
            item: itemKey,
            cycle: cyc,
            ...entryMeta
        });
    });

    session.currentCrmtsOutcome = null;
    if (typeof evaluateTrialReinforcement === 'function') {
        evaluateTrialReinforcement(outcomeCode);
    }
}

function saveUndoSnapshot() {
    undoSnapshot = JSON.parse(JSON.stringify({
        currentTrialIdx: session.currentTrialIdx,
        currentCycleIdx: session.currentCycleIdx,
        currentCycle: session.currentCycle,
        currentRenderedOptions: session.currentRenderedOptions,
        stats: session.stats,
        latencies: session.latencies,
        preTestErrorsCount: session.preTestErrorsCount || 0,
        itemsLogLength: Array.isArray(session.itemsLog) ? session.itemsLog.length : 0,
        progressSegmentsLength: Array.isArray(session.progressSegments) ? session.progressSegments.length : 0
    }));
}

function undoLastTrial() {
    if (!undoSnapshot) return;
    playSound('click');
    session.currentTrialIdx = undoSnapshot.currentTrialIdx;
    session.currentCycleIdx = undoSnapshot.currentCycleIdx;
    session.currentCycle = undoSnapshot.currentCycle;
    session.stats = undoSnapshot.stats;
    session.latencies = undoSnapshot.latencies;
    session.preTestErrorsCount = undoSnapshot.preTestErrorsCount || 0;
    if (Array.isArray(session.itemsLog) && typeof undoSnapshot.itemsLogLength === 'number') {
        session.itemsLog = session.itemsLog.slice(0, undoSnapshot.itemsLogLength);
    }
    if (Array.isArray(session.progressSegments) && typeof undoSnapshot.progressSegmentsLength === 'number') {
        session.progressSegments = session.progressSegments.slice(0, undoSnapshot.progressSegmentsLength);
    }
    const restoredOpts = undoSnapshot.currentRenderedOptions;
    undoSnapshot = null;
    renderTrial(restoredOpts);
}

function getCurrentStatCat() {
    const c = (session.currentCycle !== undefined && session.currentCycle !== null) ? session.currentCycle : 1;
    return `c${c}`;
}

function highlightCurrentTrialStimulusForReview() {
    if (!state.reviewHighlights) state.reviewHighlights = {};
    const cur = session.trials[session.currentTrialIdx];
    const keys = extractStimulusKeysFromTrial(cur);
    keys.forEach(k => {
        if (k) state.reviewHighlights[k] = true;
    });
}

function abortPreTestChainAndSwitchToTraining() {
    const modId = session.phase;
    const failedVar = session.activeVar || 1;
    const prog = getModuleProgress(modId);
    prog.mode = 'TRAIN';
    prog.activeVar = failedVar;
    prog.pendingVar = null;
    saveState();

    const tCfg = getTaskConfig(modId);
    const prevForce = tCfg.forceProbeMode;

    customAlert(
        `Pré-Teste Var ${failedVar} → Iniciando Treino`,
        `A variação ${failedVar} requer ensino assistido. Os itens com erro foram destacados e o Ciclo 1 do Modo Treino será aberto agora.`,
        () => {
            tCfg.forceProbeMode = 'TRAIN';
            repeatLesson();
            tCfg.forceProbeMode = prevForce;
        }
    );
}

function handleAnswer(isCorrect, element) {
    if (blockClicks) return;
    if (isListening) stopMicrophone();
    if (responseTimeoutTimer) { clearTimeout(responseTimeoutTimer); responseTimeoutTimer = null; }
    if (responseCountdownInterval) { clearInterval(responseCountdownInterval); responseCountdownInterval = null; }
    const pill = document.getElementById('latency-countdown-pill');
    if (pill) pill.style.display = 'none';

    const elapsedSec = Number(((Date.now() - trialStartTime) / 1000).toFixed(2));
    const modelCard = document.querySelector('.model-card') || document.querySelector('.model-audio-btn');
    const compArea = document.getElementById('comparisons-area');
    const cat = getCurrentStatCat();
    if (!session.stats[cat]) session.stats[cat] = { indep: 0, dica: 0, erro: 0, nr: 0, total: 1 };

    const isProbeNow = session.isProbeMode || session.isPreTestChain || (session.isStructuredSyllabary && session.currentCycle === 4);

    if (session.isPreTestChain || session.isFastTrackEntryProbe) {
        blockClicks = true;
        if (compArea) compArea.classList.add('locked-pointer');
        saveUndoSnapshot();
        session.latencies.push(elapsedSec);
        playSound('click');

        if (isCorrect) {
            session.preTestErrorsCount = 0;
            if (!session.isRepeating && session.stats[cat]) session.stats[cat].indep++;
            logCurrentTrialOutcome('I', { latencySec: elapsedSec });
        } else {
            session.preTestErrorsCount = (session.preTestErrorsCount || 0) + 1;
            highlightCurrentTrialStimulusForReview();
            if (!session.isRepeating && session.stats[cat]) session.stats[cat].erro++;
            logCurrentTrialOutcome('N', { latencySec: elapsedSec });
            saveState();

            if (session.preTestErrorsCount >= 3) {
                abortPreTestChainAndSwitchToTraining();
                return;
            }
        }
        advanceTrial();
        return;
    }

    if (isProbeNow) {
        blockClicks = true;
        if (compArea) compArea.classList.add('locked-pointer');
        saveUndoSnapshot();
        session.latencies.push(elapsedSec);
        playSound('click');

        if (!session.isRepeating && session.stats[cat]) {
            if (isCorrect) {
                session.stats[cat].indep++;
                logCurrentTrialOutcome('I', { latencySec: elapsedSec });
            } else {
                session.stats[cat].erro++;
                logCurrentTrialOutcome('N', { latencySec: elapsedSec });
                if (session.eidosMod && session.eidosMod.subType === 'EQUIV_4STEPS_MM' && session.currentCycle === 3) {
                    session.probeGateFailed = true;
                }
            }
        }
        advanceTrial();
        return;
    }

    if (isCorrect) {
        blockClicks = true;
        if (compArea) compArea.classList.add('locked-pointer');
        saveUndoSnapshot();
        session.latencies.push(elapsedSec);
        playSound('win');
        if (element) element.classList.add('feedback-success');
        if (modelCard) modelCard.classList.add('feedback-success');

        const outcome = session.attemptsOnCurrent === 0 ? 'I' : 'D';
        if (!session.isRepeating && session.stats[cat]) {
            if (outcome === 'I') session.stats[cat].indep++;
            else session.stats[cat].dica++;
        }
        logCurrentTrialOutcome(outcome, {
            latencySec: elapsedSec,
            promptLevel: outcome === 'D' ? 'PG' : null,
            promptPlanned: true
        });
        advanceTrial();
    } else {
        session.attemptsOnCurrent++;
        playSound('click');

        blockClicks = true;
        if (compArea) compArea.classList.add('locked-pointer');

        if (modelCard) {
            modelCard.classList.add('feedback-error');
            setTimeout(() => modelCard.classList.remove('feedback-error'), 380);
        }

        if (state.settings.errorless) {
            document.querySelectorAll('.comp-card').forEach(card => {
                if (card.dataset.correct === 'true') {
                    card.classList.add('errorless-prompt');
                } else {
                    card.style.opacity = '0.25';
                    card.style.pointerEvents = 'none';
                }
            });
        } else if (element && element.classList.contains('comp-card')) {
            element.style.visibility = 'hidden';
        }

        if (session.attemptsOnCurrent >= 2) {
            saveUndoSnapshot();
            if (!session.isRepeating && session.stats[cat]) session.stats[cat].erro++;
            logCurrentTrialOutcome('N', { latencySec: elapsedSec });
            advanceTrial();
        } else {
            setTimeout(() => {
                blockClicks = false;
                if (compArea) compArea.classList.remove('locked-pointer');
            }, 350);
        }
    }
}

function recordMediatedTrial(code, promptLevel = null) {
    if (blockClicks) return;
    blockClicks = true;
    if (responseTimeoutTimer) { clearTimeout(responseTimeoutTimer); responseTimeoutTimer = null; }
    if (responseCountdownInterval) { clearInterval(responseCountdownInterval); responseCountdownInterval = null; }
    const pill = document.getElementById('latency-countdown-pill');
    if (pill) pill.style.display = 'none';
    saveUndoSnapshot();

    const elapsedSec = Number(((Date.now() - trialStartTime) / 1000).toFixed(2));
    session.latencies.push(elapsedSec);
    const cat = getCurrentStatCat();
    if (!session.stats[cat]) session.stats[cat] = { indep: 0, dica: 0, erro: 0, nr: 0, total: 1 };

    const mods = readAbaDockModifiers();
    const isSprint = !!(session.eidosMod && session.eidosMod.subType === 'SPRINT_3S');
    const fluencyTargetMet = isSprint ? (code === 'I' && elapsedSec <= 3.0) : true;
    const trialMeta = {
        promptLevel: (code === 'D') ? (promptLevel || null) : null,
        promptPlanned: mods.promptPlanned,
        instructionRepeated: mods.instructionRepeated,
        intelligibilityCompromised: mods.intelligibilityCompromised,
        latencySec: elapsedSec,
        responseModality: inferCurrentResponseModality(),
        fluencyTargetMet
    };

    if (!abaDockPinned) setAbaDockExpanded(false);
    resetAbaDockModifiers();

    if (session.eidosMod && session.eidosMod.subType === 'PHON_MODELING') {
        const curTrial = session.trials[session.currentTrialIdx] || {};
        const letter = curTrial.letter || session.eidosMod.letter || 'A';
        const varIdx = curTrial.varIdx || session.eidosMod.varIdx || '1';

        if (!state.phonemeMastery) state.phonemeMastery = {};

        if (session.currentCycle === 0) {
            if (code === 'I') {
                playSound('win');
                state.phonemeMastery[session.phase] = 'RETIDO_SEM_MODELO';
                logCurrentTrialOutcome('I', trialMeta);

                if (session.stats.c1) session.stats.c1.total = 0;
                if (session.stats.c2) session.stats.c2.total = 0;
                if (session.stats.c3) session.stats.c3.total = 0;

                const jumpIdx = session.activeCycles.findIndex(c => c >= 4);
                if (jumpIdx >= 0) {
                    session.currentCycleIdx = jumpIdx - 1;
                    finishCycle();
                    return;
                } else {
                    session.phonemePreTestMastered = true;
                    checkBlockMastery();
                    return;
                }
            } else {
                playSound('click');
                state.phonemeMastery[session.phase] = 'EM_MODELAGEM';
                logCurrentTrialOutcome(code, trialMeta);
                finishCycle();
                return;
            }
        }

        if ((session.currentCycle === 3 || session.currentCycle === 4) && code !== 'I' && session.attemptsOnCurrent === 0) {
            session.attemptsOnCurrent++;
            playSound('click');
            state.phonemeMastery[session.phase] = 'DOMINADO_COM_MODELO';
            showPhonemeCorrectivePopup(letter, varIdx, () => {
                blockClicks = false;
                renderTrial();
            });
            return;
        }

        if (code === 'I') {
            if (session.currentCycle === 5) state.phonemeMastery[session.phase] = 'FUNDIDO_EM_SILABAS';
            else if (session.currentCycle >= 3) state.phonemeMastery[session.phase] = 'RETIDO_SEM_MODELO';
            else state.phonemeMastery[session.phase] = 'DOMINADO_COM_MODELO';
        }
    }

    if (session.isPreTestChain || session.isFastTrackEntryProbe) {
        if (code === 'I') {
            playSound('click');
            session.preTestErrorsCount = 0;
            if (!session.isRepeating && session.stats[cat]) session.stats[cat].indep++;
            logCurrentTrialOutcome('I', trialMeta);
        } else {
            playSound('click');
            session.preTestErrorsCount = (session.preTestErrorsCount || 0) + 1;
            highlightCurrentTrialStimulusForReview();
            if (!session.isRepeating && session.stats[cat]) {
                if (code === 'D') session.stats[cat].dica++;
                else if (code === 'NR') session.stats[cat].nr = (session.stats[cat].nr || 0) + 1;
                else session.stats[cat].erro++;
            }
            logCurrentTrialOutcome(code, trialMeta);
            saveState();

            if (session.preTestErrorsCount >= 3) {
                abortPreTestChainAndSwitchToTraining();
                return;
            }
        }
        advanceTrial();
        return;
    }

    if (!session.isRepeating && session.stats[cat]) {
        if (code === 'I') {
            playSound(session.isProbeMode ? 'click' : 'win');
            session.stats[cat].indep++;
            logCurrentTrialOutcome('I', trialMeta);
        } else if (code === 'D') {
            playSound('click');
            session.stats[cat].dica++;
            logCurrentTrialOutcome('D', trialMeta);
            if (session.isProbeMode && session.eidosMod && session.eidosMod.subType === 'EQUIV_4STEPS_MM' && session.currentCycle === 3) {
                session.probeGateFailed = true;
            }
        } else if (code === 'NR') {
            playSound('click');
            session.stats[cat].nr = (session.stats[cat].nr || 0) + 1;
            logCurrentTrialOutcome('NR', trialMeta);
            if (session.isProbeMode && session.eidosMod && session.eidosMod.subType === 'EQUIV_4STEPS_MM' && session.currentCycle === 3) {
                session.probeGateFailed = true;
            }
        } else {
            playSound('click');
            session.stats[cat].erro++;
            logCurrentTrialOutcome('N', trialMeta);
            if (session.isProbeMode && session.eidosMod && session.eidosMod.subType === 'EQUIV_4STEPS_MM' && session.currentCycle === 3) {
                session.probeGateFailed = true;
            }
        }
    }
    advanceTrial();
}

function advanceTrial() {
    ensureV37StateFields(state);
    const itiMs = Math.max(200, Math.min(5000, parseInt(state.settings.itiMs, 10) || 520));
    setTimeout(() => {
        session.currentTrialIdx++;
        if (session.currentTrialIdx >= session.trials.length) {
            finishCycle();
        } else {
            renderTrial();
        }
    }, itiMs);
}

function syncDockSafetyLockVisual() {
    const lockInd = document.getElementById('aba-dock-lock-indicator');
    const isLocked = !!(state && state.settings && state.settings.dockSafetyLock);
    if (lockInd) lockInd.style.display = isLocked ? 'inline-flex' : 'none';
    syncApraxiaIntelligibilityChip();
}

function setupDockSafetyLock() {
    setupAbaBottomSheetGestures();
    syncDockSafetyLockVisual();
    applyAccessibilityPreferences();
}

/* ============================================================================
   15. RECONHECIMENTO DE VOZ (PONTE KODULAR + WEB SPEECH FALLBACK)
   ============================================================================ */
let sttRecognition = null;
let isListening = false;

function removeAccents(str) {
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().trim();
}

function initSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return null;
    let rec = new SpeechRecognition();
    rec.lang = 'pt-BR';
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    rec.onresult = function(event) {
        let transcript = Array.from(event.results).map(r => r[0].transcript).join('');
        const ghost = document.getElementById('ghost-stt');
        if (ghost) ghost.value = transcript;
        const fb = document.getElementById('mic-feedback');
        if (fb) fb.innerText = transcript;
    };
    rec.onerror = function() {
        isListening = false;
        let btn = document.getElementById('mic-btn');
        if (btn) btn.classList.remove('listening');
    };
    rec.onend = function() {
        if (isListening) return;
        const g = document.getElementById('ghost-stt');
        processSpeech(g ? g.value : '');
    };
    return rec;
}

function startMicrophone() {
    if (isListening || !state.settings.useMic) return;
    isListening = true;
    const btn = document.getElementById('mic-btn');
    const ghostInput = document.getElementById('ghost-stt');
    if (btn) btn.classList.add('listening');
    if (ghostInput) ghostInput.value = "";
    playSound('click');
    if (window.AppInventor) {
        window.AppInventor.setWebViewString("Ouvir_Mic");
    } else {
        sttRecognition = initSpeechRecognition();
        if (sttRecognition) {
            try { sttRecognition.start(); } catch(err) {}
        }
    }
}

function stopMicrophone() {
    if (!isListening) return;
    isListening = false;
    const btn = document.getElementById('mic-btn');
    if (btn) btn.classList.remove('listening');
    if (window.AppInventor) {
        window.AppInventor.setWebViewString("Parar_Mic");
    } else {
        if (sttRecognition) {
            try { sttRecognition.stop(); } catch(err) {}
        }
    }
}

function processSpeech(transcript) {
    isListening = false;
    const btn = document.getElementById('mic-btn');
    if (btn) btn.classList.remove('listening');
    const rawTarget = session.trials[session.currentTrialIdx];
    const cleanTarget = getNormalizedWordKey(rawTarget);

    if (!transcript || transcript.trim() === "") return;

    let currentSpeech = removeAccents(transcript);
    let expectedTarget = session.isPreReq ? getCategory(cleanTarget) : cleanTarget;
    let targetClean = removeAccents(expectedTarget);
    let acceptedTerms = [targetClean];

    if (!session.isPreReq && phoneticsMap[targetClean]) acceptedTerms = acceptedTerms.concat(phoneticsMap[targetClean]);
    if (session.isPreReq && preReqTerms[targetClean]) acceptedTerms = acceptedTerms.concat(preReqTerms[targetClean]);

    const regexStr = '(^|\\s)(' + acceptedTerms.join('|') + ')($|\\s)';
    const regex = new RegExp(regexStr);

    if (regex.test(currentSpeech)) {
        blockClicks = false;
        setTimeout(() => { handleAnswer(true, null); }, 350);
    } else {
        session.attemptsOnCurrent++;
        const cat = getCurrentStatCat();
        if (session.isProbeMode || session.isPreTestChain || session.attemptsOnCurrent >= 2) {
            logCurrentTrialOutcome('N');
            if (session.isPreTestChain) {
                session.preTestErrorsCount = (session.preTestErrorsCount || 0) + 1;
                highlightCurrentTrialStimulusForReview();
                saveState();
                if (session.preTestErrorsCount >= 3) {
                    abortPreTestChainAndSwitchToTraining();
                    return;
                }
            }
            if (!session.isRepeating && session.stats[cat]) session.stats[cat].erro++;
            advanceTrial();
        }
    }
}
window.receberTextoDoKodular = function(transcript) { processSpeech(transcript); };

/* ============================================================================
   16. FECHAMENTO DE CICLO, MAESTRIA REAL, TRILHA VIVA E MODAL LÚDICO (v3.3.0)
   ============================================================================ */
function finishCycle() {
    if (typeof stopActivePhonemeSequence === 'function') stopActivePhonemeSequence();

    if (session.isPhonemeCheckpoint && session.phonData && !session.phonData.isRetrainingErrors) {
        const failed = session.phonData.failedPhonemes || [];
        if (failed.length > 0) {
            session.phonData.isRetrainingErrors = true;
            const allPhon = getEffectivePhonologicalModules().filter(m => !m.isCheckpoint);
            const strongDistractor = allPhon.find(m => !failed.some(f => f.id === m.id)) || failed[0];
            session.trials = shuffleArray([...failed, strongDistractor]);
            session.currentTrialIdx = 0;
            renderTrial();
            return;
        }
    }

    if (session.isProbeMode && session.eidosMod && session.eidosMod.subType === 'EQUIV_4STEPS_MM' && session.currentCycle === 3) {
        const c3Stats = session.stats.c3 || { indep: 0, total: 0, erro: 0, dica: 0, nr: 0 };
        if (session.probeGateFailed || c3Stats.erro > 0 || c3Stats.dica > 0 || (c3Stats.nr || 0) > 0 || c3Stats.indep < c3Stats.total) {
            session.probeGateFailed = true;
            if (session.stats.c4) session.stats.c4.total = 0;
            if (session.stats.c5) session.stats.c5.total = 0;
            if (session.stats.c6) session.stats.c6.total = 0;
            checkBlockMastery();
            return;
        }
    }

    session.currentTrialIdx = 0;
    session.currentCycleIdx++;
    if (session.currentCycleIdx >= session.activeCycles.length) {
        checkBlockMastery();
    } else {
        session.currentCycle = session.activeCycles[session.currentCycleIdx];

        if (session.eidosMod && session.eidosMod.subType === 'PHON_MODELING' && session.phonData) {
            session.trials = getPhonemeCycleTrials(
                session.phonData.targetPhoneme,
                session.currentCycle,
                session.phonData.overlearningList
            );
        } else if (session.eidosMod && session.eidosMod.subType === 'PHON_ID') {
            session.trials = buildPhonIdTrials(session.currentCycle === 2 ? 'FINAL' : 'INITIAL', 5);
            const cat = `c${session.currentCycle}`;
            if (session.stats[cat]) session.stats[cat].total = session.trials.length;
        } else if (session.eidosMod && session.eidosMod.subType === 'SYL_WORD_BUILD') {
            session.trials = buildE31StepTrials(session.currentCycle, session.pool, session.activeGear);
            const cat = `c${session.currentCycle}`;
            if (session.stats[cat]) session.stats[cat].total = session.trials.length;
        } else if (session.isStructuredSyllabary && session.sylData) {
            if (session.currentCycle === 1) {
                session.trials = [...session.sylData.syllables];
            } else if (session.currentCycle === 2 || session.currentCycle === 4) {
                session.trials = shuffleArray([...session.sylData.words]);
            } else if (session.currentCycle === 3) {
                const w = shuffleArray([...session.sylData.words]);
                session.trials = [w.slice(0, 3), w.slice(3, 6)].filter(g => g.length > 0);
            }
        } else if (session.isPalavrarioDrawer && !session.isProbeMode && session.sylData) {
            if (session.currentCycle === 2) {
                session.trials = shuffleArray([...session.sylData.words]);
            } else if (session.currentCycle >= 4) {
                session.trials = buildE31StepTrials(session.currentCycle, session.sylData.words, session.activeGear);
                const cat = `c${session.currentCycle}`;
                if (session.stats[cat]) session.stats[cat].total = session.trials.length;
            } else {
                const w = shuffleArray([...session.sylData.words]);
                session.trials = [w.slice(0, 3), w.slice(3, 6)].filter(g => g.length > 0);
            }
        }
        renderTrial();
    }
}

function checkBlockMastery() {
    if (typeof stopActivePhonemeSequence === 'function') stopActivePhonemeSequence();
    if (typeof stopFluencyLayerBRuntime === 'function') stopFluencyLayerBRuntime();
    clearAllTrialTimers();
    if (typeof updateGameProgressBar === 'function') {
        updateGameProgressBar(true, 100);
    }

    const s = session.stats;
    const c6 = s.c6 || { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 };
    const totalTrials = s.c1.total + s.c2.total + s.c3.total + s.c4.total + s.c5.total + c6.total;
    const totalIndep = s.c1.indep + s.c2.indep + s.c3.indep + s.c4.indep + s.c5.indep + c6.indep;
    const totalDica = s.c1.dica + s.c2.dica + s.c3.dica + s.c4.dica + s.c5.dica + c6.dica;
    const totalErro = s.c1.erro + s.c2.erro + s.c3.erro + s.c4.erro + s.c5.erro + c6.erro;
    const totalNR = (s.c1.nr || 0) + (s.c2.nr || 0) + (s.c3.nr || 0) + (s.c4.nr || 0) + (s.c5.nr || 0) + (c6.nr || 0);

    let accuracy = totalTrials > 0 ? Math.round((totalIndep / totalTrials) * 100) : 0;
    if (session.phonemePreTestMastered && totalTrials === 0) accuracy = 100;

    let crmtsTransferFailed = false;
    const crit = state.settings.crit || 90;
    if (session.eidosMod && session.eidosMod.subType === 'SYL_WORD_BUILD' && session.crmtsStepStats) {
        [4, 5].forEach(stepNum => {
            if (Array.isArray(session.activeCycles) && session.activeCycles.includes(stepNum)) {
                const st = session.crmtsStepStats[stepNum];
                if (st && st.t > 0) {
                    const stepAcc = Math.round((st.i / st.t) * 100);
                    if (stepAcc < crit) crmtsTransferFailed = true;
                }
            }
        });
    }

    const effectiveGateFailed = !!(session.probeGateFailed || crmtsTransferFailed);
    const avgLatency = session.latencies.length > 0
        ? Number((session.latencies.reduce((a, b) => a + b, 0) / session.latencies.length).toFixed(2))
        : 0;

    let prog = getModuleProgress(session.phase);
    const prevStreak = prog.streak || 0;
    const wasMasteredBefore = isModuleMasteredStatus(prog.status);
    const prevUnlockedSnapshot = new Set(state.unlocked || []);

    const usedVar = session.activeVar || 1;
    const hasExplicitVariations = getModuleVariationsMap(session.phase) !== null;
    const availVars = getAvailableVariationKeys(session.phase);
    const isOneShotProbe = !!session.oneShotProbe;
    const isProbeSession = !!(session.isProbeMode || isOneShotProbe || session.isPreTestChain || session.isFastTrackEntryProbe || session.isPhonemeCheckpoint || session.phonemePreTestMastered);

    // Resumo de Fluência (Camada A + Camada B) e Compreensão Oral vs. Leitora
    let fluencyMetrics = null;
    if (session.fluencyLayerAStats || session.fluencyLayerBResult) {
        const summarizeCat = (b) => {
            if (!b || b.total === 0) return null;
            const avgL = b.latencies.length > 0 ? Number((b.latencies.reduce((x, y) => x + y, 0) / b.latencies.length).toFixed(2)) : 0;
            return { acc: Math.round((b.indep / b.total) * 100), avgLatency: avgL, total: b.total };
        };
        fluencyMetrics = {
            layerA: session.fluencyLayerAStats ? {
                TRAINED: summarizeCat(session.fluencyLayerAStats.TRAINED),
                NOVEL_REGULAR: summarizeCat(session.fluencyLayerAStats.NOVEL_REGULAR),
                PSEUDOWORD: summarizeCat(session.fluencyLayerAStats.PSEUDOWORD)
            } : null,
            layerB: session.fluencyLayerBResult || null
        };
    }

    let compCompareSummary = null;
    if (session.compCompareStats) {
        const o = session.compCompareStats.ORAL;
        const r = session.compCompareStats.READING;
        compCompareSummary = {
            oralAcc: o.total > 0 ? Math.round((o.indep / o.total) * 100) : null,
            readingAcc: r.total > 0 ? Math.round((r.indep / r.total) * 100) : null,
            oralTotal: o.total,
            readingTotal: r.total
        };
    }

    if (!session.isRepeating) {
        if (isOneShotProbe) {
            if (accuracy > prog.bestAcc) prog.bestAcc = accuracy;
            if (avgLatency > 0) prog.avgLatency = avgLatency;
            if (prog.status === 'maintenance_due' || prog.maintenanceDue) {
                const passedMaint = (accuracy >= crit && !effectiveGateFailed);
                prog.maintenanceCheck = { date: new Date().toLocaleDateString('pt-BR'), acc: accuracy, passed: passedMaint };
                prog.maintenanceDue = false;
                if (passedMaint) {
                    prog.status = prog.masteryOrigin || 'mastered_trained';
                    prog.lastDate = new Date().toLocaleDateString('pt-BR');
                }
            }
            prog.lastEarnedTokens = 0;
            prog.revertedToTrain = false;
            prog.promotedToProbe = false;
            saveState();
        } else if (session.isPreTestChain || session.isFastTrackEntryProbe) {
            if (accuracy === 100 && !effectiveGateFailed) {
                if (!prog.preTestCompletedVars.includes(usedVar)) prog.preTestCompletedVars.push(usedVar);
                const curVarIdx = availVars.indexOf(usedVar);
                const nextVar = (hasExplicitVariations && curVarIdx >= 0 && curVarIdx < availVars.length - 1) ? availVars[curVarIdx + 1] : null;
                if (nextVar !== null && !String(session.phase).startsWith('FA_')) {
                    prog.activeVar = nextVar;
                    saveState();
                    playSound('win');
                    startFastTrackEntryProbe(session.phase, nextVar);
                    return;
                }
                prog.baselineAcc = 100;
                prog.status = 'mastered_pretest';
                prog.masteryOrigin = 'mastered_pretest';
                prog.maintenanceDue = false;
                prog.mode = 'PROBE';
                prog.bestAcc = 100;
                prog.lastDate = new Date().toLocaleDateString('pt-BR');
                if (!state.manualProgressionOverride) unlockNextInSequence(session.phase);
                saveState();
            } else {
                prog.baselineAcc = accuracy;
                saveState();
                abortPreTestChainAndSwitchToTraining();
                return;
            }
        } else if (session.phonemePreTestMastered) {
            prog.baselineAcc = 100;
            prog.status = 'mastered_pretest';
            prog.masteryOrigin = 'mastered_pretest';
            prog.maintenanceDue = false;
            prog.bestAcc = 100;
            prog.lastDate = new Date().toLocaleDateString('pt-BR');
            if (!state.manualProgressionOverride) unlockNextInSequence(session.phase);
            saveState();
        } else {
            prog = registerMasteryAttempt(session.phase, accuracy, avgLatency, effectiveGateFailed);
            if (session.isPhonemeCheckpoint && accuracy === 100 && !effectiveGateFailed && session.phonData && session.phonData.setObj) {
                const curSet = session.phonData.setObj;
                curSet.members.forEach(mId => {
                    const mp = getModuleProgress(mId);
                    if (!isModuleMasteredStatus(mp.status)) {
                        mp.status = 'mastered_trained';
                        mp.masteryOrigin = 'mastered_trained';
                    }
                    if (!state.unlocked.includes(mId)) state.unlocked.push(mId);
                });
                const nextSet = getPhonemeSetsCatalog().find(st => st.setNum === curSet.setNum + 1);
                if (nextSet) {
                    if (!state.unlocked.includes(nextSet.id)) state.unlocked.push(nextSet.id);
                    nextSet.members.forEach(mId => { if (!state.unlocked.includes(mId)) state.unlocked.push(mId); });
                }
                saveState();
            }
        }

        const newlyUnlockedIds = (state.unlocked || []).filter(id => !prevUnlockedSnapshot.has(id));
        const becameMastered = (!wasMasteredBefore && isModuleMasteredStatus(prog.status));
        const streakAdvanced = ((prog.streak || 0) > prevStreak);

        if (streakAdvanced || becameMastered || newlyUnlockedIds.length > 0) {
            pendingTrailAnimation = {
                modId: session.phase,
                prevStreak,
                newStreak: prog.streak || 0,
                targetDays: state.settings.consecDays || 2,
                wasMastered: wasMasteredBefore,
                becameMastered,
                newlyUnlockedIds
            };
        }

        const gearUsed = session.activeGear || (ALL_SYLLABARY_KEYS.includes(session.phase) ? getActiveSyllabaryGearId() : null);
        const gearLabelTag = gearUsed ? ` (${getEffectiveSyllabaryGears()[gearUsed]?.shortLabel || gearUsed})` : '';
        const modTitle = session.eidosMod ? `${session.eidosMod.code} ${session.eidosMod.title}` : `${session.phase}${gearLabelTag}`;
        const modeTag = (session.isPreTestChain || session.isFastTrackEntryProbe || session.phonemePreTestMastered) && !isOneShotProbe
            ? ' [PRÉ-TESTE]'
            : (isProbeSession ? ' [SONDA]' : ' [TREINO]');

        const itemsArr = Array.isArray(session.itemsLog) ? [...session.itemsLog] : [];
        const slowIndepCount = itemsArr.filter(it => it.outcome === 'I' && it.fluencyTargetMet === false).length;

        const statusLabel = crmtsTransferFailed
            ? 'Transferência Pendente'
            : (prog.revertedToTrain
                ? 'Retorno ao Treino'
                : (prog.status === 'mastered_pretest'
                    ? 'Domínio Prévio'
                    : (prog.status === 'mastered_trained'
                        ? 'Consolidado'
                        : (prog.status === 'maintenance_due'
                            ? 'Revisão Recomendada'
                            : (accuracy >= crit ? 'Meta Atingida' : 'Em Treino')))));

        const dataObj = {
            n: state.student || "ALUNO",
            d: new Date().toLocaleDateString('pt-BR'),
            h: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
            tipo: session.eidosMod ? session.eidosMod.engine : (session.isPreReq ? "PRE_REQUISITO" : "SILABARIO"),
            modId: session.phase,
            modLabel: modTitle,
            gear: gearUsed,
            eidosCode: session.eidosMod ? session.eidosMod.code : null,
            fase: modTitle + modeTag,
            isProbe: isProbeSession,
            itemsLog: itemsArr,
            slowIndepCount,
            crmtsStepStats: session.crmtsStepStats ? JSON.parse(JSON.stringify(session.crmtsStepStats)) : null,
            fluencyMetrics,
            compCompareStats: compCompareSummary,
            adaptationsSnapshot: (typeof buildAdaptationsSnapshot === 'function') ? buildAdaptationsSnapshot(session.phase) : null,
            sessionNote: '',
            variacao: usedVar,
            nv: (session.eidosMod && session.eidosMod.axis) ? session.eidosMod.axis : "EIXO_SILABAS",
            crit,
            acc: accuracy,
            lat: avgLatency,
            streak: prog.status === 'mastered_pretest' ? 'Pré-teste' : `${prog.streak}/${state.settings.consecDays}`,
            status: statusLabel,
            resumoABA: { I: totalIndep, D: totalDica, N: totalErro, NR: totalNR, T: totalTrials },
            ciclos: session.stats
        };

        if (session.scheduleTokensEarned > 0 && state.tokens && Array.isArray(state.tokens.ledger)) {
            state.tokens.ledger.unshift({
                date: new Date().toLocaleDateString('pt-BR') + ' ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
                delta: session.scheduleTokensEarned,
                reason: `Esquema ${session.activeReinforcementSchedule} • ${modTitle}`
            });
            if (state.tokens.ledger.length > 40) state.tokens.ledger.pop();
        }

        state.log.push(dataObj);
        saveState();
    }

    showResultModal(accuracy >= crit && !effectiveGateFailed, accuracy, avgLatency, prog);
}

function saveResultSessionNote() {
    const inp = document.getElementById('result-session-note');
    if (!inp || !Array.isArray(state.log) || state.log.length === 0) return;
    state.log[state.log.length - 1].sessionNote = inp.value.trim();
    saveState();
}

function showResultModal(isSuccess, accuracy, avgLatency, prog) {
    if (state.settings.timer.enabled && state.session.expired) {
        triggerTimeUp();
        return;
    }

    const modal = document.getElementById('modal-result');
    const avatarStage = document.getElementById('result-avatar-stage');
    const title = document.getElementById('result-title');
    const desc = document.getElementById('result-desc');
    const banner = document.getElementById('result-streak-banner');
    const actions = document.getElementById('result-actions');
    const noteInp = document.getElementById('result-session-note');
    const targetDays = state.settings.consecDays || 2;
    const firstName = getActiveFirstName();
    const isMasteredAny = isModuleMasteredStatus(prog.status);
    const isPretestMastery = (prog.status === 'mastered_pretest');

    if (noteInp) noteInp.value = '';

    if (avatarStage) {
        avatarStage.classList.remove('is-success', 'is-retry');
        avatarStage.classList.add(isSuccess ? 'is-success' : 'is-retry');
        if (window.AlfaAvatar && typeof window.AlfaAvatar.renderBadge === 'function') {
            window.AlfaAvatar.renderBadge(avatarStage, state.avatar, 'full');
        }
    }

    if (isSuccess) {
        title.innerText = isMasteredAny ? `Incrível, ${firstName}!` : `Muito bem, ${firstName}!`;
        desc.innerText = isPretestMastery
            ? 'Domínio prévio confirmado! Próximo módulo liberado.'
            : (isMasteredAny ? 'Você concluiu este desafio!' : 'Você mandou muito bem na atividade!');
    } else {
        title.innerText = `Quase lá, ${firstName}!`;
        desc.innerText = 'Vamos treinar mais um pouquinho juntos!';
    }

    const starSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
    let starsHTML = '';
    if (isPretestMastery) {
        starsHTML = `<span class="status-badge-pretest" style="font-size:0.86rem; padding:6px 14px;">Domínio Prévio (100% no Pré-Teste)</span>`;
    } else {
        const filledCount = isMasteredAny ? targetDays : Math.min(prog.streak || 0, targetDays);
        for (let i = 0; i < targetDays; i++) {
            starsHTML += `<span class="result-star-dot ${i < filledCount ? 'filled' : ''}">${starSvg}</span>`;
        }
    }

    const earnedBadge = (isSuccess && prog.lastEarnedTokens > 0)
        ? `<span class="token-balance-pill" style="height:34px; padding:4px 12px; font-size:0.88rem; cursor:default; box-shadow:none;">${UI_SVGS.coin} +${prog.lastEarnedTokens}</span>`
        : '';

    const extraChips = [];
    if (session.fluencyLayerBResult) {
        const fb = session.fluencyLayerBResult;
        extraChips.push(`<span class="meta-chip" style="background:var(--primary-light); color:var(--primary-dark);">${fb.pcpm} PCPM • Prosódia ${fb.prosodyScore}/3</span>`);
    }
    if (session.compCompareStats && (session.compCompareStats.ORAL.total > 0 || session.compCompareStats.READING.total > 0)) {
        const o = session.compCompareStats.ORAL;
        const r = session.compCompareStats.READING;
        const oPct = o.total > 0 ? Math.round((o.indep / o.total) * 100) + '%' : '-';
        const rPct = r.total > 0 ? Math.round((r.indep / r.total) * 100) + '%' : '-';
        extraChips.push(`<span class="meta-chip" style="background:#EDE9FE; color:#6D28D9;">Oral ${oPct} • Leitora ${rPct}</span>`);
    }

    banner.innerHTML = `${starsHTML}${earnedBadge}${extraChips.join('')}`;

    const immEnabled = isSuccess && state.tokens && state.tokens.rules && state.tokens.rules.enableImmediateMiniReward;
    const immSec = (state.tokens && state.tokens.rules && state.tokens.rules.immediateMiniRewardDurationSec) || 20;

    actions.innerHTML = `
        <button type="button" class="btn-action btn-cancel" style="flex:1;" onclick="closeResult(); repeatLesson()">
            ${UI_SVGS.replay} Repetir
        </button>
        ${immEnabled
            ? `<button type="button" class="btn-action" style="flex:1.4; background:var(--success); border-bottom-color:var(--success-dark);" onclick="closeResult(); openGrid(); redeemArcadeGame('baloes', true, ${immSec})">Jogar Agora</button>`
            : `<button type="button" class="btn-action" style="flex:1.4;" onclick="closeResult(); openGrid()">Continuar</button>`
        }
    `;

    if (modal) modal.style.display = 'flex';
}

function closeResult() {
    saveResultSessionNote();
    const modal = document.getElementById('modal-result');
    if (modal) modal.style.display = 'none';
}


/* ============================================================================
   17. TELEMETRIA (3 ABAS), REPERTÓRIO LEXICAL (JANELA RECENTE) E PDF FILTRADO
   ============================================================================ */
let telemetryActiveTab = 'DTT';       // 'DTT' | 'LEXICAL' | 'HISTORY'
let telemetryDttMode = 'TRAIN';       // 'TRAIN' | 'PROBE'
let telemetrySelectedTaskId = '';
let telemetryLexSort = 'APPEARANCE';  // 'APPEARANCE' | 'ACC_DESC' | 'ERR_DESC'

function normalizeLogEntryForTelemetry(entry) {
    if (!entry || typeof entry !== 'object') return null;
    const rawFase = String(entry.fase || entry.modId || 'Atividade');
    const cleanLabel = entry.modLabel
        ? String(entry.modLabel)
        : rawFase.replace(/\s*\[(TREINO|SONDA|SONDA ENTRADA|PRÉ-TESTE)\]\s*/gi, '').trim();

    let isProbe = false;
    if (typeof entry.isProbe === 'boolean') {
        isProbe = entry.isProbe;
    } else {
        isProbe = /\[(SONDA|SONDA ENTRADA|PRÉ-TESTE)\]|CHECK-POINT/i.test(rawFase) || String(entry.modId || '').startsWith('FA_CHK_');
    }

    const r = entry.resumoABA || { I: 0, D: 0, N: 0, T: 0 };
    const total = r.T || (r.I + r.D + r.N) || 0;
    const itemsLog = Array.isArray(entry.itemsLog) ? entry.itemsLog : [];
    const taskKey = entry.gear ? `${entry.modId}__${entry.gear}` : (entry.modId || cleanLabel);

    return {
        ...entry,
        taskKey,
        modId: entry.modId || cleanLabel,
        modLabel: cleanLabel,
        gear: entry.gear || null,
        isProbe,
        itemsLog,
        resumoABA: { I: r.I || 0, D: r.D || 0, N: r.N || 0, T: total }
    };
}

function getNormalizedTelemetryLogs() {
    return (state.log || []).map(normalizeLogEntryForTelemetry).filter(Boolean);
}

function switchTelemetryTab(tabKey) {
    playSound('click');
    telemetryActiveTab = tabKey;
    ['DTT', 'LEXICAL', 'HISTORY'].forEach(t => {
        const btn = document.getElementById(`tel-tab-btn-${t.toLowerCase()}`);
        const pane = document.getElementById(`tel-pane-${t.toLowerCase()}`);
        if (btn) btn.classList.toggle('active', tabKey === t);
        if (pane) pane.style.display = (tabKey === t) ? 'block' : 'none';
    });

    if (tabKey === 'DTT') renderTelemetryDttView();
    else if (tabKey === 'LEXICAL') renderTelemetryLexicalView();
    else renderTelemetryHistoryView();
}

function setTelemetryDttMode(mode) {
    playSound('click');
    telemetryDttMode = (mode === 'PROBE') ? 'PROBE' : 'TRAIN';
    const bTrain = document.getElementById('tel-mode-train');
    const bProbe = document.getElementById('tel-mode-probe');
    if (bTrain) bTrain.classList.toggle('active', telemetryDttMode === 'TRAIN');
    if (bProbe) bProbe.classList.toggle('active', telemetryDttMode === 'PROBE');
    renderTelemetryDttView();
}

function onTelemetryTaskSelectChange(taskKey) {
    telemetrySelectedTaskId = taskKey;
    renderTelemetryDttView();
}

function onTelemetryLexSortChange(sortKey) {
    telemetryLexSort = sortKey || 'APPEARANCE';
    renderTelemetryLexicalView();
}

function renderDashboard() {
    const logs = getNormalizedTelemetryLogs();
    const taskSel = document.getElementById('tel-task-select');

    if (taskSel) {
        const taskMap = new Map();
        logs.forEach(l => {
            if (!taskMap.has(l.taskKey)) {
                taskMap.set(l.taskKey, l.modLabel);
            }
        });

        taskSel.innerHTML = '';
        if (taskMap.size === 0) {
            const opt = document.createElement('option');
            opt.value = '';
            opt.innerText = 'Nenhuma tarefa registrada ainda';
            taskSel.appendChild(opt);
            telemetrySelectedTaskId = '';
        } else {
            taskMap.forEach((label, id) => {
                const opt = document.createElement('option');
                opt.value = id;
                opt.innerText = label;
                taskSel.appendChild(opt);
            });
            if (!telemetrySelectedTaskId || !taskMap.has(telemetrySelectedTaskId)) {
                telemetrySelectedTaskId = logs[logs.length - 1].taskKey;
            }
            taskSel.value = telemetrySelectedTaskId;
        }
    }

    const bTrain = document.getElementById('tel-mode-train');
    const bProbe = document.getElementById('tel-mode-probe');
    if (bTrain) bTrain.classList.toggle('active', telemetryDttMode === 'TRAIN');
    if (bProbe) bProbe.classList.toggle('active', telemetryDttMode === 'PROBE');

    switchTelemetryTab(telemetryActiveTab || 'DTT');
}

/* ABA 1: POR TAREFA (DTT) — DATAS NAS COLUNAS DA ESQUERDA PARA A DIREITA */
function renderTelemetryDttView() {
    const tableWrap = document.getElementById('tel-dtt-table-wrap');
    const critLabel = document.getElementById('chart-crit-label');
    if (critLabel) critLabel.innerText = `--- Meta: ${state.settings.crit}%`;
    if (!tableWrap) return;

    const logs = getNormalizedTelemetryLogs();
    const wantProbe = (telemetryDttMode === 'PROBE');
    const filtered = logs.filter(l => l.taskKey === telemetrySelectedTaskId && l.isProbe === wantProbe);

    if (!telemetrySelectedTaskId || filtered.length === 0) {
        tableWrap.innerHTML = `
            <div style="text-align:center; padding:34px 16px; color:var(--text-light); font-weight:800; font-size:0.92rem;">
                Nenhum registro de <strong>${wantProbe ? 'Sondagem' : 'Treino'}</strong> para esta tarefa ainda.
            </div>
        `;
        drawProgressChart([]);
        return;
    }

    const pct = (part, tot) => (tot > 0 ? Math.round((part / tot) * 100) : 0);

    const colHeadersHTML = filtered.map((e, idx) => `
        <th class="dtt-date-col">
            <div style="font-size:0.78rem; font-weight:900; color:var(--text);">${e.d}</div>
            <div style="font-size:0.68rem; font-weight:700; color:var(--text-light);">S${idx + 1} ${e.h || ''}</div>
        </th>
    `).join('');

    let rowsHTML = '';
    if (!wantProbe) {
        rowsHTML = `
            <tr>
                <th class="dtt-metric-sticky">Var</th>
                ${filtered.map(e => `<td>Var ${e.variacao || 1}</td>`).join('')}
            </tr>
            <tr>
                <th class="dtt-metric-sticky">Tentativas</th>
                ${filtered.map(e => `<td><strong>${e.resumoABA.T}</strong></td>`).join('')}
            </tr>
            <tr>
                <th class="dtt-metric-sticky" style="color:var(--success);">Indep. (I)</th>
                ${filtered.map(e => `<td style="color:#065F46; font-weight:800;">${e.resumoABA.I} (${pct(e.resumoABA.I, e.resumoABA.T)}%)</td>`).join('')}
            </tr>
            <tr>
                <th class="dtt-metric-sticky" style="color:#B45309;">Dica (D)</th>
                ${filtered.map(e => `<td style="color:#B45309; font-weight:800;">${e.resumoABA.D} (${pct(e.resumoABA.D, e.resumoABA.T)}%)</td>`).join('')}
            </tr>
            <tr>
                <th class="dtt-metric-sticky" style="color:var(--danger);">Erro (N)</th>
                ${filtered.map(e => `<td style="color:#B91C1C; font-weight:800;">${e.resumoABA.N} (${pct(e.resumoABA.N, e.resumoABA.T)}%)</td>`).join('')}
            </tr>
            <tr>
                <th class="dtt-metric-sticky">Status</th>
                ${filtered.map(e => {
                    const ok = e.acc >= (e.crit || state.settings.crit);
                    return `<td><span class="tel-status-pill ${ok ? 'ok' : 'warn'}">${e.status || (ok ? 'Meta Atingida' : 'Em Treino')}</span></td>`;
                }).join('')}
            </tr>
        `;
    } else {
        rowsHTML = `
            <tr>
                <th class="dtt-metric-sticky">Var</th>
                ${filtered.map(e => `<td>Var ${e.variacao || 1}</td>`).join('')}
            </tr>
            <tr>
                <th class="dtt-metric-sticky">Tentativas</th>
                ${filtered.map(e => `<td><strong>${e.resumoABA.T}</strong></td>`).join('')}
            </tr>
            <tr>
                <th class="dtt-metric-sticky" style="color:var(--success);">Acerto (I)</th>
                ${filtered.map(e => `<td style="color:#065F46; font-weight:800;">${e.resumoABA.I}</td>`).join('')}
            </tr>
            <tr>
                <th class="dtt-metric-sticky" style="color:var(--danger);">Erro (N)</th>
                ${filtered.map(e => `<td style="color:#B91C1C; font-weight:800;">${e.resumoABA.N}</td>`).join('')}
            </tr>
            <tr>
                <th class="dtt-metric-sticky">Precisão (%)</th>
                ${filtered.map(e => `<td><strong>${e.acc}%</strong></td>`).join('')}
            </tr>
            <tr>
                <th class="dtt-metric-sticky">Resultado</th>
                ${filtered.map(e => {
                    const isRev = (e.status === 'Retorno ao Treino');
                    const isPass = !isRev && e.acc >= (e.crit || state.settings.crit);
                    const label = isRev ? 'Retorno ao Treino' : (isPass ? 'Aprovado' : 'Reprovado');
                    return `<td><span class="tel-status-pill ${isPass ? 'ok' : 'err'}">${label}</span></td>`;
                }).join('')}
            </tr>
        `;
    }

    tableWrap.innerHTML = `
        <div class="dtt-table-scroll">
            <table class="dtt-matrix-table">
                <thead>
                    <tr>
                        <th class="dtt-metric-sticky">Data / Sessão</th>
                        ${colHeadersHTML}
                    </tr>
                </thead>
                <tbody>
                    ${rowsHTML}
                </tbody>
            </table>
        </div>
    `;

    drawProgressChart(filtered);
}

/* ABA 2: REPERTÓRIO LEXICAL — JANELA RECENTE (ÚLTIMAS 5) + MÍNIMO DE 3 EXPOSIÇÕES */
function buildLexicalTelemetryMap() {
    const logs = getNormalizedTelemetryLogs();
    const wordStats = new Map();
    let appearanceCounter = 0;

    logs.forEach(entry => {
        (entry.itemsLog || []).forEach(rec => {
            const key = getNormalizedWordKey(rec.item);
            if (!key || typeof WORD_BANK === 'undefined' || !WORD_BANK[key]) return;
            if (!wordStats.has(key)) {
                wordStats.set(key, {
                    word: key,
                    firstOrder: appearanceCounter++,
                    total: 0,
                    I: 0,
                    D: 0,
                    N: 0,
                    history: []
                });
            }
            const st = wordStats.get(key);
            st.total++;
            if (rec.outcome === 'I') st.I++;
            else if (rec.outcome === 'D') st.D++;
            else st.N++;

            st.history.push({
                date: entry.d,
                hour: entry.h || '',
                task: entry.modLabel,
                cycle: rec.cycle || 1,
                outcome: rec.outcome,
                isProbe: !!rec.isProbe
            });
        });
    });

    return wordStats;
}

function evaluateLexicalClinicalStatus(item) {
    const crit = state.settings.crit || 90;
    const recentWindow = item.history.slice(-5);
    const recentI = recentWindow.filter(h => h.outcome === 'I').length;
    const recentAcc = recentWindow.length > 0 ? Math.round((recentI / recentWindow.length) * 100) : 0;

    const last3 = item.history.slice(-3);
    const has3ConsecI = (last3.length === 3 && last3.every(h => h.outcome === 'I'));

    if (item.total >= 3 && (recentAcc >= crit || has3ConsecI)) {
        return { acc: recentAcc, statusClass: 'status-mastered', statusText: 'Consolidada' };
    }
    if (item.total < 3) {
        if (recentAcc < 50 && item.N >= 2) {
            return { acc: recentAcc, statusClass: 'status-attention', statusText: 'Atenção' };
        }
        return { acc: recentAcc, statusClass: 'status-learning', statusText: 'Em Aquisição' };
    }
    if (recentAcc < 60) {
        return { acc: recentAcc, statusClass: 'status-attention', statusText: 'Atenção' };
    }
    return { acc: recentAcc, statusClass: 'status-learning', statusText: 'Em Aquisição' };
}

function getSortedLexicalList() {
    const map = buildLexicalTelemetryMap();
    const list = Array.from(map.values()).map(item => {
        const evalRes = evaluateLexicalClinicalStatus(item);
        return {
            ...item,
            acc: evalRes.acc,
            statusClass: evalRes.statusClass,
            statusText: evalRes.statusText
        };
    });

    if (telemetryLexSort === 'ACC_DESC') {
        list.sort((a, b) => (b.acc - a.acc) || (b.total - a.total));
    } else if (telemetryLexSort === 'ERR_DESC') {
        list.sort((a, b) => (b.N - a.N) || (a.acc - b.acc));
    } else {
        list.sort((a, b) => a.firstOrder - b.firstOrder);
    }
    return list;
}

function renderTelemetryLexicalView() {
    const countEl = document.getElementById('tel-lex-count');
    const gridEl = document.getElementById('tel-lexical-grid');
    const sortSel = document.getElementById('tel-lex-sort');
    if (sortSel) sortSel.value = telemetryLexSort;
    if (!gridEl) return;

    const list = getSortedLexicalList();

    if (countEl) {
        countEl.innerText = `${list.length} ${list.length === 1 ? 'palavra trabalhada' : 'palavras trabalhadas'}`;
    }

    if (list.length === 0) {
        gridEl.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:42px 16px; color:var(--text-light); font-weight:800;">Nenhuma palavra do banco lexical foi apresentada ao aluno ainda.</div>`;
        return;
    }

    gridEl.innerHTML = '';

    list.forEach(item => {
        const card = document.createElement('div');
        card.className = `lex-word-card ${item.statusClass}`;
        card.onclick = () => openWordTelemetryModal(item.word);
        card.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; width:100%; gap:8px;">
                <span class="lex-word-title-wrap">
                    <span class="lex-status-dot"></span>
                    <strong class="lex-word-title">${item.word}</strong>
                </span>
                <span class="lex-acc-badge">${item.acc}%</span>
            </div>
            <div class="lex-progress-bar">
                <div class="lex-progress-fill" style="width:${item.acc}%;"></div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; width:100%; font-size:0.72rem; font-weight:800; color:var(--text-light);">
                <span>${item.statusText}</span>
                <span>${item.total}x</span>
            </div>
        `;
        gridEl.appendChild(card);
    });
}

function openWordTelemetryModal(wordKey) {
    playSound('click');
    const map = buildLexicalTelemetryMap();
    const item = map.get(wordKey);
    if (!item) return;

    const modal = document.getElementById('modal-word-telemetry');
    if (!modal) return;

    document.getElementById('wt-word-title').innerText = item.word;
    document.getElementById('wt-kpi-total').innerText = item.total;
    document.getElementById('wt-kpi-i').innerText = item.I;
    document.getElementById('wt-kpi-d').innerText = item.D;
    document.getElementById('wt-kpi-n').innerText = item.N;

    const listEl = document.getElementById('wt-history-list');
    if (listEl) {
        listEl.innerHTML = '';
        [...item.history].reverse().forEach(h => {
            const pillColor = h.outcome === 'I' ? 'var(--success)' : (h.outcome === 'D' ? 'var(--warning)' : 'var(--danger)');
            const outcomeLabel = h.outcome === 'I' ? 'Independente (I)' : (h.outcome === 'D' ? 'Com Dica (D)' : 'Erro (N)');
            const row = document.createElement('div');
            row.className = 'wt-history-row';
            row.innerHTML = `
                <div style="text-align:left;">
                    <strong style="font-size:0.88rem; color:var(--text); display:block;">${h.task} • Ciclo ${h.cycle}${h.isProbe ? ' (Sonda)' : ''}</strong>
                    <span style="font-size:0.74rem; color:var(--text-light); font-weight:700;">${h.date} ${h.hour}</span>
                </div>
                <span class="log-badge" style="background:${pillColor}; font-size:0.74rem; padding:4px 10px;">${outcomeLabel}</span>
            `;
            listEl.appendChild(row);
        });
    }

    modal.style.display = 'flex';
}

/* ABA 3: HISTÓRICO ENXUTO */
function getFilteredHistoryLogs() {
    const queryEl = document.getElementById('tel-history-filter');
    const q = queryEl ? queryEl.value.trim().toLowerCase() : '';
    return getNormalizedTelemetryLogs().filter(e => {
        if (!q) return true;
        return String(e.fase || '').toLowerCase().includes(q) || String(e.d || '').toLowerCase().includes(q);
    });
}

function renderTelemetryHistoryView() {
    const container = document.getElementById('dashboard-content');
    if (!container) return;
    container.innerHTML = '';

    const logs = getFilteredHistoryLogs();

    if (logs.length === 0) {
        container.innerHTML = `<div style="text-align:center; padding:44px 0; color:var(--text-light); font-weight:800;">Nenhuma sessão encontrada.</div>`;
        return;
    }

    [...logs].reverse().forEach(entry => {
        const card = document.createElement('div');
        const isSuccess = entry.acc >= (entry.crit || state.settings.crit);
        card.className = 'log-card';
        card.style.borderLeftColor = isSuccess ? 'var(--success)' : 'var(--danger)';

        const r = entry.resumoABA || { I: 0, D: 0, N: 0 };
        const varLabel = entry.variacao ? ` (Var ${entry.variacao})` : '';
        card.innerHTML = `
            <div class="log-card-top">
                <div>
                    <h3 style="font-size:1.08rem; font-weight:900;">${entry.fase}${varLabel}</h3>
                    <span style="font-size:0.82rem; color:var(--text-light); font-weight:700;">Data: ${entry.d} ${entry.h || ''} | Latência: ${entry.lat || 0}s</span>
                </div>
                <span class="log-badge" style="background:${isSuccess ? 'var(--success)' : 'var(--danger)'}">${entry.acc}%</span>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; font-size:0.86rem; font-weight:800;">
                <div>
                    <span style="color:var(--success);">[I] ${r.I}</span> &nbsp;|&nbsp;
                    ${entry.isProbe ? '' : `<span style="color:#D97706;">[D] ${r.D}</span> &nbsp;|&nbsp;`}
                    <span style="color:var(--danger);">[N] ${r.N}</span>
                </div>
                <div style="color:var(--primary-dark);">${entry.streak || '-'} (${entry.status || '-'})</div>
            </div>
        `;
        container.appendChild(card);
    });
}

function drawProgressChart(filteredSeries = null) {
    const canvas = document.getElementById('aba-progress-chart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = rect.width || 700;
    const h = 170;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const padL = 40, padR = 20, padT = 18, padB = 28;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1;
    [0, 50, 100].forEach(val => {
        const y = padT + plotH - (val / 100) * plotH;
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(w - padR, y);
        ctx.stroke();
        ctx.fillStyle = '#64748B';
        ctx.font = 'bold 11px Inter, sans-serif';
        ctx.fillText(`${val}%`, 6, y + 4);
    });

    const crit = state.settings.crit || 90;
    const critY = padT + plotH - (crit / 100) * plotH;
    ctx.save();
    ctx.strokeStyle = '#EF4444';
    ctx.setLineDash([6, 4]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padL, critY);
    ctx.lineTo(w - padR, critY);
    ctx.stroke();
    ctx.restore();

    const series = Array.isArray(filteredSeries) ? filteredSeries : state.log.slice(-15);
    if (series.length === 0) return;

    ctx.strokeStyle = state.settings.themeColor || '#3B82F6';
    ctx.lineWidth = 3;
    ctx.beginPath();
    series.forEach((item, idx) => {
        const x = padL + (series.length === 1 ? plotW / 2 : (idx / (series.length - 1)) * plotW);
        const y = padT + plotH - ((item.acc || 0) / 100) * plotH;
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    });
    ctx.stroke();

    series.forEach((item, idx) => {
        const x = padL + (series.length === 1 ? plotW / 2 : (idx / (series.length - 1)) * plotW);
        const y = padT + plotH - ((item.acc || 0) / 100) * plotH;
        ctx.fillStyle = item.acc >= crit ? '#10B981' : '#EF4444';
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#64748B';
        ctx.font = 'bold 10px Inter, sans-serif';
        const shortDate = String(item.d || '').slice(0, 5);
        ctx.fillText(shortDate, x - 14, h - 8);
    });
}

function copyWhatsAppSummary() {
    closeModals();
    if (state.log.length === 0) {
        customAlert("Sem Dados", "Realize pelo menos uma sessão para gerar o resumo.");
        return;
    }
    const today = new Date().toLocaleDateString('pt-BR');
    const todayLogs = state.log.filter(l => l.d === today);
    const listToUse = todayLogs.length > 0 ? todayLogs : state.log.slice(-5);

    let text = `*RELATÓRIO DE DESEMPENHO - ALFAMTS*\n*Aluno(a):* ${state.student || 'Não informado'}\n*Data:* ${today}\n\n`;
    listToUse.forEach(item => {
        const statusMark = item.acc >= item.crit ? '[META ATINGIDA]' : '[EM TREINO]';
        const vInfo = item.variacao ? ` (Var ${item.variacao})` : '';
        text += `- *${item.fase}${vInfo}:* ${item.acc}% Independente | ${item.streak || '1/2'} ${statusMark}\n`;
    });

    document.getElementById('report-modal-title').innerText = "Resumo em Texto";
    document.getElementById('report-modal-desc').innerText = "Copie o texto abaixo para enviar.";
    document.getElementById('json-output').value = text;
    document.getElementById('modal-report').style.display = 'flex';
}

/* PDF DA TELEMETRIA ALINHADO EXATAMENTE À ABA, TAREFA E MODALIDADE ATIVAS */
function exportSessionLogPDF() {
    closeModals();
    const { jsPDF } = window.jspdf;
    const studentSafe = (state.student || 'Aluno').replace(/\s+/g, '_');
    const todayStr = new Date().toLocaleDateString('pt-BR');

    if (telemetryActiveTab === 'DTT') {
        const logs = getNormalizedTelemetryLogs();
        const wantProbe = (telemetryDttMode === 'PROBE');
        const filtered = logs.filter(l => l.taskKey === telemetrySelectedTaskId && l.isProbe === wantProbe);

        if (!telemetrySelectedTaskId || filtered.length === 0) {
            customAlert("Sem Dados no Filtro", `Não há registros de ${wantProbe ? 'Sondagem' : 'Treino'} para a tarefa selecionada.`);
            return;
        }

        const taskTitle = filtered[0].modLabel || telemetrySelectedTaskId;
        const modeLabel = wantProbe ? 'Sondagem' : 'Treino';
        const doc = new jsPDF({ orientation: filtered.length > 5 ? 'landscape' : 'portrait' });
        doc.setFontSize(15);
        doc.setTextColor(59, 130, 246);
        doc.text(`Telemetria DTT — ${taskTitle} (${modeLabel})`, 14, 18);
        doc.setFontSize(10);
        doc.setTextColor(50, 50, 50);
        doc.text(`Aluno(a): ${state.student || 'NÃO INFORMADO'}   |   Critério: ${state.settings.crit}%   |   Emissão: ${todayStr}`, 14, 26);

        const pct = (part, tot) => (tot > 0 ? Math.round((part / tot) * 100) : 0);
        const headRow = ['Métrica', ...filtered.map((e, idx) => `${e.d} (S${idx + 1})`)];

        let bodyRows = [];
        if (!wantProbe) {
            bodyRows = [
                ['Variação', ...filtered.map(e => `Var ${e.variacao || 1}`)],
                ['Tentativas', ...filtered.map(e => String(e.resumoABA.T))],
                ['Indep. (I)', ...filtered.map(e => `${e.resumoABA.I} (${pct(e.resumoABA.I, e.resumoABA.T)}%)`)],
                ['Dica (D)', ...filtered.map(e => `${e.resumoABA.D} (${pct(e.resumoABA.D, e.resumoABA.T)}%)`)],
                ['Erro (N)', ...filtered.map(e => `${e.resumoABA.N} (${pct(e.resumoABA.N, e.resumoABA.T)}%)`)],
                ['Status', ...filtered.map(e => e.status || '-')]
            ];
        } else {
            bodyRows = [
                ['Variação', ...filtered.map(e => `Var ${e.variacao || 1}`)],
                ['Tentativas', ...filtered.map(e => String(e.resumoABA.T))],
                ['Acerto (I)', ...filtered.map(e => String(e.resumoABA.I))],
                ['Erro (N)', ...filtered.map(e => String(e.resumoABA.N))],
                ['Precisão (%)', ...filtered.map(e => `${e.acc}%`)],
                ['Resultado', ...filtered.map(e => {
                    const isRev = (e.status === 'Retorno ao Treino');
                    const isPass = !isRev && e.acc >= (e.crit || state.settings.crit);
                    return isRev ? 'Retorno ao Treino' : (isPass ? 'Aprovado' : 'Reprovado');
                })]
            ];
        }

        doc.autoTable({
            startY: 32,
            head: [headRow],
            body: bodyRows,
            theme: 'grid',
            headStyles: { fillColor: [59, 130, 246] },
            styles: { fontSize: 8.5, halign: 'center' },
            columnStyles: { 0: { halign: 'left', fontStyle: 'bold', fillColor: [248, 250, 252] } }
        });

        const fileName = `DTT_${studentSafe}_${toCleanSlug(taskTitle)}_${modeLabel}.pdf`;
        if (window.AppInventor) {
            window.AppInventor.setWebViewString("SALVAR_PDF:" + fileName + "|" + doc.output('datauristring'));
        } else {
            doc.save(fileName);
        }
        return;
    }

    if (telemetryActiveTab === 'LEXICAL') {
        const list = getSortedLexicalList();
        if (list.length === 0) {
            customAlert("Sem Dados", "Nenhuma palavra do Repertório Lexical foi registrada ainda.");
            return;
        }
        const doc = new jsPDF();
        doc.setFontSize(15);
        doc.setTextColor(59, 130, 246);
        doc.text("Repertório Lexical — AlfaMTS", 14, 18);
        doc.setFontSize(10);
        doc.setTextColor(50, 50, 50);
        doc.text(`Aluno(a): ${state.student || 'NÃO INFORMADO'}   |   Palavras trabalhadas: ${list.length}   |   Janela Recente (Últimas 5)   |   Emissão: ${todayStr}`, 14, 26);

        const rows = list.map(it => [
            it.word,
            String(it.total),
            String(it.I),
            String(it.D),
            String(it.N),
            `${it.acc}%`,
            it.statusText
        ]);

        doc.autoTable({
            startY: 32,
            head: [['Palavra', 'Alvos', 'Indep. (I)', 'Dica (D)', 'Erro (N)', 'Recente', 'Status']],
            body: rows,
            theme: 'grid',
            headStyles: { fillColor: [15, 23, 42] },
            styles: { fontSize: 8.5 }
        });

        const fileName = `Repertorio_Lexical_${studentSafe}_AlfaMTS.pdf`;
        if (window.AppInventor) {
            window.AppInventor.setWebViewString("SALVAR_PDF:" + fileName + "|" + doc.output('datauristring'));
        } else {
            doc.save(fileName);
        }
        return;
    }

    const filteredHistory = getFilteredHistoryLogs();
    if (filteredHistory.length === 0) {
        customAlert("Aviso", "Nenhum dado encontrado no filtro atual para exportar.");
        return;
    }
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.setTextColor(59, 130, 246);
    doc.text("Histórico de Sessões — AlfaMTS", 14, 20);
    doc.setFontSize(10);
    doc.setTextColor(50, 50, 50);
    const filterQ = (document.getElementById('tel-history-filter')?.value || '').trim();
    doc.text(`Aluno(a): ${state.student || 'NÃO INFORMADO'} | Emissão: ${todayStr}${filterQ ? ' | Filtro: ' + filterQ : ''}`, 14, 28);

    const rows = [...filteredHistory].reverse().map(e => [
        e.d,
        `${e.fase}${e.variacao ? ' (Var ' + e.variacao + ')' : ''}`,
        `${e.acc}%`,
        `${e.lat || 0}s`,
        e.streak || '-',
        e.status || '-'
    ]);
    doc.autoTable({
        startY: 35,
        head: [['Data', 'Atividade', 'Precisão (I)', 'Latência', 'Progresso', 'Status']],
        body: rows,
        theme: 'grid',
        headStyles: { fillColor: [59, 130, 246] },
        styles: { fontSize: 8.5 }
    });

    const fileName = `Historico_${studentSafe}_AlfaMTS.pdf`;
    if (window.AppInventor) {
        window.AppInventor.setWebViewString("SALVAR_PDF:" + fileName + "|" + doc.output('datauristring'));
    } else {
        doc.save(fileName);
    }
}

function exportEidosChecklistPDF() {
    closeModals();
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.setFontSize(15);
    doc.setTextColor(59, 130, 246);
    doc.text("PROTOCOLO DE AVALIAÇÃO E LINHA DE BASE", 14, 18);
    doc.setFontSize(10);
    doc.setTextColor(40, 40, 40);
    doc.text(`Aluno(a): ${state.student || 'NÃO INFORMADO'}   |   Data: ${new Date().toLocaleDateString('pt-BR')}   |   Critério: ${state.settings.crit}% (${state.settings.consecDays}x)`, 14, 26);

    const validModules = getEffectiveEidosModules().filter(m => m.engine !== 'REWARD_PORTAL');
    const tableRows = validModules.map(m => {
        const prog = getModuleProgress(m.id);
        let mark = '[   ] I   [   ] D   [   ] N';
        if (prog.bestAcc >= state.settings.crit) mark = '[ X ] I   [   ] D   [   ] N';
        else if (prog.bestAcc > 0) mark = '[   ] I   [ X ] D   [   ] N';

        return [
            m.code,
            m.title,
            mark,
            prog.bestAcc > 0 ? `${prog.bestAcc}% (${prog.streak}/${state.settings.consecDays} - Var ${prog.activeVar})` : 'Não avaliado',
            prog.avgLatency > 0 ? `${prog.avgLatency}s` : '-'
        ];
    });

    doc.autoTable({
        startY: 32,
        head: [['Código', 'Habilidade', 'Linha de Base', 'Desempenho', 'Latência']],
        body: tableRows,
        theme: 'grid',
        headStyles: { fillColor: [15, 23, 42] },
        styles: { fontSize: 8 }
    });

    const swaps = state.minimalPairSwaps || {};
    const finalY = doc.lastAutoTable.finalY + 10;
    doc.setFontSize(9.5);
    doc.text(
        `Rastreio de Pares Mínimos: [${swaps['F/V'] > 0 ? 'X' : ' '}] F/V (${swaps['F/V'] || 0})   [${swaps['P/B'] > 0 ? 'X' : ' '}] P/B (${swaps['P/B'] || 0})   [${swaps['T/D'] > 0 ? 'X' : ' '}] T/D (${swaps['T/D'] || 0})   [${swaps['C/G'] > 0 ? 'X' : ' '}] C/G (${swaps['C/G'] || 0})`,
        14,
        finalY
    );

    const fileName = `Laudo_${(state.student || 'Aluno').replace(/\s+/g, '_')}.pdf`;
    if (window.AppInventor) {
        window.AppInventor.setWebViewString("SALVAR_PDF:" + fileName + "|" + doc.output('datauristring'));
    } else {
        doc.save(fileName);
    }
}

/* ============================================================================
   17.5 TELEMETRIA AVANÇADA (v3.7.0)
   ALERTA ADAPTATIONS SNAPSHOT • GRÁFICO ORAL VS. LEITORA • COMPARADOR IOA
   ============================================================================ */
function drawCompCompareChart(compSessions) {
    const card = document.getElementById('tel-comp-compare-card');
    const canvas = document.getElementById('comp-compare-chart');
    const diagPill = document.getElementById('tel-comp-diag-pill');
    if (!card || !canvas) return;

    const valid = (compSessions || []).filter(s => s.compCompareStats && (s.compCompareStats.oralAcc !== null || s.compCompareStats.readingAcc !== null));
    if (valid.length === 0) {
        card.style.display = 'none';
        return;
    }

    card.style.display = 'block';
    const last = valid[valid.length - 1].compCompareStats;
    if (diagPill) {
        if (last.oralAcc !== null && last.readingAcc !== null) {
            const diff = last.oralAcc - last.readingAcc;
            if (diff >= 20) diagPill.innerText = 'Gargalo em Decodificação (Oral > Leitora)';
            else if (last.oralAcc < 70 && last.readingAcc < 70) diagPill.innerText = 'Atenção em Linguagem Receptiva';
            else diagPill.innerText = `Equilibrado (Oral ${last.oralAcc}% • Leitora ${last.readingAcc}%)`;
        } else {
            diagPill.innerText = 'Comparativo Parcial';
        }
    }

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = rect.width || 640;
    const h = 160;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const padL = 36, padR = 16, padT = 22, padB = 28;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const recent = valid.slice(-6);
    const groupW = plotW / Math.max(1, recent.length);
    const barW = Math.min(28, groupW * 0.28);

    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1;
    [0, 50, 100].forEach(v => {
        const y = padT + plotH - (v / 100) * plotH;
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(w - padR, y);
        ctx.stroke();
        ctx.fillStyle = '#64748B';
        ctx.font = 'bold 10px Inter, sans-serif';
        ctx.fillText(`${v}%`, 4, y + 4);
    });

    recent.forEach((sess, idx) => {
        const cx = padL + groupW * idx + groupW / 2;
        const oVal = sess.compCompareStats.oralAcc ?? 0;
        const rVal = sess.compCompareStats.readingAcc ?? 0;

        const oH = (oVal / 100) * plotH;
        const rH = (rVal / 100) * plotH;

        ctx.fillStyle = '#8B5CF6';
        ctx.fillRect(cx - barW - 3, padT + plotH - oH, barW, oH);
        ctx.fillStyle = '#10B981';
        ctx.fillRect(cx + 3, padT + plotH - rH, barW, rH);

        ctx.fillStyle = '#475569';
        ctx.font = 'bold 10px Inter, sans-serif';
        ctx.fillText(String(sess.d || '').slice(0, 5), cx - 14, h - 8);
    });

    // Legenda compacta no topo
    ctx.fillStyle = '#8B5CF6';
    ctx.fillRect(padL, 4, 10, 10);
    ctx.fillStyle = '#334155';
    ctx.font = 'bold 10px Inter, sans-serif';
    ctx.fillText('Oral (Modo A)', padL + 14, 13);

    ctx.fillStyle = '#10B981';
    ctx.fillRect(padL + 106, 4, 10, 10);
    ctx.fillStyle = '#334155';
    ctx.fillText('Leitora (Modo B)', padL + 120, 13);
}

/* Hooks de Telemetria para adaptationsSnapshot, Oral vs. Leitora e Observação no Histórico */
(function installV37TelemetryHooks() {
    if (typeof renderTelemetryDttView === 'function' && !renderTelemetryDttView._v37Hooked) {
        const origDtt = renderTelemetryDttView;
        renderTelemetryDttView = function () {
            origDtt();

            const logs = getNormalizedTelemetryLogs();
            const wantProbe = (telemetryDttMode === 'PROBE');
            const filtered = logs.filter(l => l.taskKey === telemetrySelectedTaskId && l.isProbe === wantProbe);

            const alertEl = document.getElementById('tel-adaptations-alert');
            if (alertEl) {
                const changeMessages = [];
                for (let i = 1; i < filtered.length; i++) {
                    const diffs = (typeof describeAdaptationsChanges === 'function')
                        ? describeAdaptationsChanges(filtered[i - 1].adaptationsSnapshot, filtered[i].adaptationsSnapshot)
                        : [];
                    if (diffs.length > 0) {
                        changeMessages.push(`S${i} → S${i + 1} (${filtered[i].d}): ${diffs.join(', ')}`);
                    }
                }
                if (changeMessages.length > 0) {
                    alertEl.style.display = 'block';
                    alertEl.innerHTML = `<strong>Mudança nas condições de aplicação detectada:</strong><br>${changeMessages.join('<br>')}`;
                } else {
                    alertEl.style.display = 'none';
                }
            }

            const compSessions = logs.filter(l => l.modId === 'E5_7' && l.compCompareStats);
            drawCompCompareChart(compSessions);
        };
        renderTelemetryDttView._v37Hooked = true;
    }

    if (typeof renderTelemetryHistoryView === 'function' && !renderTelemetryHistoryView._v37Hooked) {
        const origHist = renderTelemetryHistoryView;
        renderTelemetryHistoryView = function () {
            origHist();
            const container = document.getElementById('dashboard-content');
            if (!container) return;
            const logs = [...getFilteredHistoryLogs()].reverse();
            const cards = Array.from(container.querySelectorAll('.log-card'));

            cards.forEach((card, idx) => {
                const entry = logs[idx];
                if (!entry) return;
                const extras = [];
                if (entry.fluencyMetrics && entry.fluencyMetrics.layerB) {
                    const fb = entry.fluencyMetrics.layerB;
                    extras.push(`PCPM: ${fb.pcpm} • Precisão: ${fb.precisionPct}% • Prosódia: ${fb.prosodyScore}/3`);
                }
                if (entry.compCompareStats) {
                    const cc = entry.compCompareStats;
                    extras.push(`Oral: ${cc.oralAcc ?? '-'}% | Leitora: ${cc.readingAcc ?? '-'}%`);
                }
                if (entry.adaptationsSnapshot && entry.adaptationsSnapshot.expressiveProfile !== 'VOCAL_PADRAO') {
                    extras.push(`Perfil: ${entry.adaptationsSnapshot.expressiveProfile}`);
                }
                if (extras.length > 0) {
                    const div = document.createElement('div');
                    div.style.cssText = 'margin-top:6px; font-size:0.78rem; font-weight:800; color:var(--primary-dark);';
                    div.innerText = extras.join('  •  ');
                    card.appendChild(div);
                }
                if (entry.sessionNote) {
                    const noteDiv = document.createElement('div');
                    noteDiv.style.cssText = 'margin-top:6px; padding:6px 10px; background:#F8FAFC; border-radius:8px; font-size:0.78rem; font-weight:700; color:var(--text-light);';
                    noteDiv.innerText = `Obs.: ${entry.sessionNote}`;
                    card.appendChild(noteDiv);
                }
            });
        };
        renderTelemetryHistoryView._v37Hooked = true;
    }
})();

/* ============================================================================
   COMPARADOR IOA (CONCORDÂNCIA ENTRE OBSERVADORES — TENTATIVA A TENTATIVA)
   ============================================================================ */
function openIOAComparatorModal() {
    closeModals();
    playSound('click');
    const sel = document.getElementById('ioa-local-session-select');
    const resBox = document.getElementById('ioa-result-box');
    const fileInp = document.getElementById('ioa-file-input');
    if (resBox) { resBox.style.display = 'none'; resBox.innerHTML = ''; }
    if (fileInp) fileInp.value = '';

    const logs = getNormalizedTelemetryLogs().filter(l => Array.isArray(l.itemsLog) && l.itemsLog.length > 0);
    if (sel) {
        if (logs.length === 0) {
            sel.innerHTML = `<option value="">Nenhuma sessão com tentativas registradas</option>`;
        } else {
            sel.innerHTML = [...logs].reverse().map((l, revIdx) => {
                const origIdx = logs.length - 1 - revIdx;
                return `<option value="${origIdx}">${l.d} ${l.h || ''} — ${l.fase} (${l.itemsLog.length} itens)</option>`;
            }).join('');
        }
    }

    const modal = document.getElementById('modal-ioa-comparator');
    if (modal) modal.style.display = 'flex';
}

function handleIOASecondObserverFile(fileList) {
    if (!fileList || fileList.length === 0) return;
    const sel = document.getElementById('ioa-local-session-select');
    const resBox = document.getElementById('ioa-result-box');
    const logs = getNormalizedTelemetryLogs().filter(l => Array.isArray(l.itemsLog) && l.itemsLog.length > 0);
    const chosenIdx = parseInt(sel ? sel.value : '-1', 10);
    const obs1Session = logs[chosenIdx];

    if (!obs1Session) {
        customAlert('Sessão Local Necessária', 'Selecione uma sessão do Observador 1 antes de importar o JSON.');
        return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
        try {
            const parsed = JSON.parse(ev.target.result);
            let obs2Logs = [];
            if (parsed && parsed.studentProfile && Array.isArray(parsed.studentProfile.log)) {
                obs2Logs = parsed.studentProfile.log;
            } else if (Array.isArray(parsed)) {
                obs2Logs = parsed;
            } else if (parsed && Array.isArray(parsed.itemsLog)) {
                obs2Logs = [parsed];
            }

            const candidates = obs2Logs.filter(l => l && Array.isArray(l.itemsLog) && l.itemsLog.length > 0);
            const obs2Session = [...candidates].reverse().find(l => l.modId === obs1Session.modId) || candidates[candidates.length - 1];

            if (!obs2Session) {
                customAlert('Sem Tentativas no Arquivo', 'O JSON importado não contém registros de tentativas (itemsLog).');
                return;
            }

            const list1 = obs1Session.itemsLog.filter(it => !it.isWarmup);
            const list2 = obs2Session.itemsLog.filter(it => !it.isWarmup);
            const pairCount = Math.min(list1.length, list2.length);

            if (pairCount === 0) {
                customAlert('Comparação Vazia', 'Não há tentativas válidas suficientes para calcular IOA.');
                return;
            }

            let agreements = 0;
            let itemMismatches = 0;
            const diffs = [];

            for (let i = 0; i < pairCount; i++) {
                const a = list1[i];
                const b = list2[i];
                if (String(a.item || '') !== String(b.item || '')) itemMismatches++;
                if (a.outcome === b.outcome) {
                    agreements++;
                } else {
                    diffs.push({
                        trialNum: i + 1,
                        item: a.item || b.item || '-',
                        o1: a.outcome,
                        o2: b.outcome
                    });
                }
            }

            const ioaPct = Math.round((agreements / pairCount) * 100);
            const warnMismatch = (obs1Session.modId !== obs2Session.modId || itemMismatches > 0 || list1.length !== list2.length)
                ? `<div style="background:#FEF3C7; color:#92400E; padding:8px 10px; border-radius:10px; font-size:0.76rem; font-weight:800; margin-bottom:10px;">Atenção: houve diferença no nº de tentativas ou na ordem de estímulos (${itemMismatches} divergência(s) de item). Verifique se ambos os arquivos pertencem à mesma aplicação.</div>`
                : '';

            const diffsTable = diffs.length > 0
                ? `<table class="ioa-diff-table"><thead><tr><th>#</th><th>Estímulo</th><th>Obs. 1</th><th>Obs. 2</th></tr></thead><tbody>${diffs.map(d => `<tr><td>${d.trialNum}</td><td>${d.item}</td><td>${d.o1}</td><td>${d.o2}</td></tr>`).join('')}</tbody></table>`
                : `<div style="color:#065F46; font-weight:800; font-size:0.86rem;">Concordância total — nenhuma discordância encontrada.</div>`;

            if (resBox) {
                resBox.style.display = 'block';
                resBox.innerHTML = `
                    ${warnMismatch}
                    <div class="ioa-score-hero">
                        <div>
                            <strong style="font-size:0.95rem; color:var(--text); display:block;">IOA Tentativa a Tentativa</strong>
                            <span style="font-size:0.78rem; color:var(--text-light); font-weight:700;">${agreements} concordâncias em ${pairCount} tentativas</span>
                        </div>
                        <span class="log-badge" style="background:${ioaPct >= 80 ? 'var(--success)' : 'var(--danger)'}; font-size:1.1rem; padding:6px 14px;">${ioaPct}%</span>
                    </div>
                    ${diffsTable}
                `;
            }
            playSound('win');
        } catch (err) {
            customAlert('Erro no JSON', 'Não foi possível ler o arquivo do Observador 2.');
        }
    };
    reader.readAsText(fileList[0]);
}

/* ============================================================================
   18. CONFIGURAÇÕES GLOBAIS (CONTROLE MOTOR, IMPULSIVIDADE E UPDATE PWA)
   ============================================================================ */
function togglePasswordField() {
    const chk = document.getElementById('set-sec-enable');
    const pinGrp = document.getElementById('pin-group');
    if (!chk || !pinGrp) return;
    const isEnabled = chk.checked;
    pinGrp.style.display = isEnabled ? 'block' : 'none';
    if (!isEnabled && document.getElementById('set-timer-enable') && document.getElementById('set-timer-enable').checked) {
        document.getElementById('set-timer-enable').checked = false;
        toggleTimerField();
    }
}

function toggleTimerField() {
    const chk = document.getElementById('set-timer-enable');
    const tGrp = document.getElementById('timer-group');
    if (!chk || !tGrp) return;
    const isEnabled = chk.checked;
    tGrp.style.display = isEnabled ? 'block' : 'none';
    if (isEnabled && document.getElementById('set-sec-enable') && !document.getElementById('set-sec-enable').checked) {
        document.getElementById('set-sec-enable').checked = true;
        togglePasswordField();
    }
}

function syncHoldCRMTSVisibility() {
    const holdSel = document.getElementById('set-hold-ms');
    const wrap = document.getElementById('set-hold-crmts-wrap');
    if (!holdSel || !wrap) return;
    const active = (parseInt(holdSel.value) || 0) > 0;
    wrap.style.display = active ? 'flex' : 'none';
}

function applyClinicalPresetToSettingsUI(presetKey) {
    if (presetKey === 'INTENSIVO') {
        document.getElementById('set-consec-days').value = '3';
        document.getElementById('set-opts').value = '2';
        document.getElementById('set-errorless').checked = true;
        document.getElementById('set-strict-day').checked = true;
    } else if (presetKey === 'REGULAR') {
        document.getElementById('set-consec-days').value = '2';
        document.getElementById('set-opts').value = '3';
        document.getElementById('set-errorless').checked = true;
        document.getElementById('set-strict-day').checked = true;
    } else if (presetKey === 'AVANCADO') {
        document.getElementById('set-consec-days').value = '1';
        document.getElementById('set-opts').value = '4';
        document.getElementById('set-errorless').checked = false;
        document.getElementById('set-strict-day').checked = false;
    }
}

function ensureTactileControlsInSettingsUI() {
    const holdSel = document.getElementById('set-hold-ms');
    if (holdSel) {
        holdSel.onchange = syncHoldCRMTSVisibility;
    }

    // Garante botão "Verificar Atualizações" sem perda de dados no card Sistema e Memória Local
    if (!document.getElementById('btn-check-pwa-updates')) {
        const resetBtn = document.querySelector('#screen-settings button[onclick*="hardResetAppCache"]');
        if (resetBtn && resetBtn.parentElement) {
            const updBtn = document.createElement('button');
            updBtn.type = 'button';
            updBtn.id = 'btn-check-pwa-updates';
            updBtn.className = 'btn-action';
            updBtn.style.cssText = 'flex:1; background:var(--primary);';
            updBtn.onclick = checkAppUpdatesWithoutDataLoss;
            updBtn.innerHTML = `${UI_SVGS.replay} Verificar Atualizações`;
            resetBtn.parentElement.insertBefore(updBtn, resetBtn);
        }
    }
}

function openSettings() {
    ensureTactileControlsInSettingsUI();
    ensureV37StateFields(state);

    document.getElementById('set-name').value = getActiveFirstName();
    if (document.getElementById('set-entry-route')) {
        document.getElementById('set-entry-route').value = state.entryRoute || 'FONICA';
    }
    if (document.getElementById('set-warmup-enable')) {
        document.getElementById('set-warmup-enable').checked = state.settings.warmupEnabled !== false;
    }

    // Acessibilidade Clínica (Pacote 6) + Atalhos de Fluência (Pacote 5)
    if (document.getElementById('set-expressive-profile')) {
        document.getElementById('set-expressive-profile').value = state.expressiveProfile || 'VOCAL_PADRAO';
    }
    if (document.getElementById('set-font-scale')) {
        document.getElementById('set-font-scale').value = String(state.settings.fontScale || 1);
    }
    if (document.getElementById('set-iti-ms')) {
        document.getElementById('set-iti-ms').value = state.settings.itiMs || 520;
    }
    if (document.getElementById('set-high-contrast')) {
        document.getElementById('set-high-contrast').checked = !!state.settings.highContrast;
    }
    capturingFluencyKeyAction = null;
    renderFluencyKeymapButtons();

    document.getElementById('set-crit').value = state.settings.crit;
    document.getElementById('set-consec-days').value = state.settings.consecDays || 2;
    if (document.getElementById('set-maintenance-days')) {
        document.getElementById('set-maintenance-days').value = state.settings.maintenanceDays || 14;
    }
    document.getElementById('set-strict-day').checked = state.settings.strictDay !== false;
    document.getElementById('set-errorless').checked = state.settings.errorless !== false;
    document.getElementById('set-topo-mode').value = state.settings.topoMode || 'AUTO';
    document.getElementById('set-opts').value = state.settings.opts || 3;
    document.getElementById('set-latency').value = state.settings.latency;

    if (document.getElementById('set-clinical-preset')) {
        document.getElementById('set-clinical-preset').value = state.settings.clinicalPreset || 'REGULAR';
    }
    if (document.getElementById('set-hold-ms')) {
        document.getElementById('set-hold-ms').value = String(state.settings.holdToSelectMs || 0);
    }
    if (document.getElementById('set-hold-crmts')) {
        document.getElementById('set-hold-crmts').checked = !!state.settings.holdOnCRMTS;
    }
    if (document.getElementById('set-dock-lock')) {
        document.getElementById('set-dock-lock').checked = !!state.settings.dockSafetyLock;
    }
    if (document.getElementById('set-drag-mts')) {
        document.getElementById('set-drag-mts').checked = !!state.settings.dragToModelMTS;
    }
    if (document.getElementById('set-drag-multimts')) {
        document.getElementById('set-drag-multimts').checked = !!state.settings.dragToModelMultiMTS;
    }
    if (document.getElementById('set-drag-crmts')) {
        document.getElementById('set-drag-crmts').checked = !!state.settings.dragToModelCRMTS;
    }
    syncHoldCRMTSVisibility();

    const colorInp = document.getElementById('set-theme-color');
    if (colorInp) colorInp.value = state.settings.themeColor || '#1CB0F6';

    const sc = state.settings.sylComplex || {};
    if (document.getElementById('set-syl-ccv')) document.getElementById('set-syl-ccv').checked = !!sc.ccv;
    if (document.getElementById('set-syl-cvcl')) document.getElementById('set-syl-cvcl').checked = !!sc.cvcL;
    if (document.getElementById('set-syl-cvcs')) document.getElementById('set-syl-cvcs').checked = !!sc.cvcS;
    if (document.getElementById('set-syl-cvcm')) document.getElementById('set-syl-cvcm').checked = !!sc.cvcM;

    document.getElementById('set-stg-c1').checked = state.settings.stages.c1 !== false;
    document.getElementById('set-stg-c2').checked = state.settings.stages.c2 !== false;
    document.getElementById('set-stg-c3').checked = state.settings.stages.c3 !== false;
    document.getElementById('set-use-mic').checked = state.settings.useMic !== false;

    const analystPinVal = (tenantsIndex && tenantsIndex.analystPin) ? tenantsIndex.analystPin : (state.settings.security.pin || '');
    const applicatorPinVal = (tenantsIndex && tenantsIndex.applicatorPin) ? tenantsIndex.applicatorPin : '';
    const lockExitVal = (tenantsIndex && typeof tenantsIndex.lockExit === 'boolean') ? tenantsIndex.lockExit : !!state.settings.security.lockExit;

    const elAnalystPin = document.getElementById('set-analyst-pin');
    const elApplicatorPin = document.getElementById('set-applicator-pin');
    const elSecEnable = document.getElementById('set-sec-enable');

    if (elAnalystPin) elAnalystPin.value = analystPinVal;
    if (elApplicatorPin) elApplicatorPin.value = applicatorPinVal;
    if (elSecEnable) elSecEnable.checked = !!(analystPinVal || applicatorPinVal);

    const elKioskExit = document.getElementById('set-kiosk-exit');
    if (elKioskExit) elKioskExit.checked = lockExitVal;
    togglePasswordField();

    document.getElementById('set-timer-enable').checked = state.settings.timer.enabled;
    document.getElementById('set-timer-min').value = state.settings.timer.min;
    toggleTimerField();

    hideAllScreens();
    document.getElementById('screen-settings').classList.add('active');
}

function saveSettings() {
    ensureV37StateFields(state);
    capturingFluencyKeyAction = null;

    const elAnalystPin = document.getElementById('set-analyst-pin');
    const elApplicatorPin = document.getElementById('set-applicator-pin');
    const elSecEnable = document.getElementById('set-sec-enable');
    const isTimerEnabled = document.getElementById('set-timer-enable').checked;

    let analystPin = '';
    let applicatorPin = '';

    if (elSecEnable && elSecEnable.checked) {
        analystPin = elAnalystPin ? elAnalystPin.value.trim() : '';
        applicatorPin = elApplicatorPin ? elApplicatorPin.value.trim() : '';
        if (!analystPin && !applicatorPin) {
            customAlert("PIN Obrigatório", "Informe o código PIN do Analista para ativar a proteção por senha.");
            return;
        }
    }

    if (isTimerEnabled && !analystPin) {
        document.getElementById('set-sec-enable').checked = true;
        togglePasswordField();
        customAlert("Senha Obrigatória", "Para usar o Timer de Sessão, defina um PIN para o Analista.");
        if (elAnalystPin) setTimeout(() => elAnalystPin.focus(), 200);
        return;
    }

    let c1 = document.getElementById('set-stg-c1').checked;
    let c2 = document.getElementById('set-stg-c2').checked;
    let c3 = document.getElementById('set-stg-c3').checked;
    if (!c1 && !c2 && !c3) c1 = true;

    const firstName = String(document.getElementById('set-name').value || "ALUNO").trim().split(/\s+/)[0].toUpperCase() || "ALUNO";
    state.student = firstName;
    if (document.getElementById('set-entry-route')) {
        state.entryRoute = document.getElementById('set-entry-route').value === 'EQUIVALENCIA' ? 'EQUIVALENCIA' : 'FONICA';
    }
    if (document.getElementById('set-warmup-enable')) {
        state.settings.warmupEnabled = document.getElementById('set-warmup-enable').checked;
    }

    // Acessibilidade Clínica (Pacote 6)
    const expSel = document.getElementById('set-expressive-profile');
    if (expSel && ['VOCAL_PADRAO', 'VOCAL_APRAXIA', 'NAO_VOCAL_CAA'].includes(expSel.value)) {
        state.expressiveProfile = expSel.value;
    }
    const fontScaleSel = document.getElementById('set-font-scale');
    if (fontScaleSel) {
        const scVal = parseFloat(fontScaleSel.value);
        state.settings.fontScale = [1, 1.15, 1.3].includes(scVal) ? scVal : 1;
    }
    const itiInp = document.getElementById('set-iti-ms');
    if (itiInp) {
        state.settings.itiMs = Math.max(200, Math.min(5000, parseInt(itiInp.value, 10) || 520));
    }
    const hcChk = document.getElementById('set-high-contrast');
    if (hcChk) {
        state.settings.highContrast = !!hcChk.checked;
    }

    state.settings.crit = parseInt(document.getElementById('set-crit').value) || 90;
    state.settings.consecDays = parseInt(document.getElementById('set-consec-days').value) || 2;
    if (document.getElementById('set-maintenance-days')) {
        state.settings.maintenanceDays = Math.max(3, Math.min(90, parseInt(document.getElementById('set-maintenance-days').value) || 14));
    }
    state.settings.strictDay = document.getElementById('set-strict-day').checked;
    state.settings.errorless = document.getElementById('set-errorless').checked;
    state.settings.topoMode = document.getElementById('set-topo-mode').value || 'AUTO';
    state.settings.opts = parseInt(document.getElementById('set-opts').value) || 3;
    state.settings.clinicalPreset = document.getElementById('set-clinical-preset') ? document.getElementById('set-clinical-preset').value : 'REGULAR';
    state.settings.holdToSelectMs = document.getElementById('set-hold-ms') ? (parseInt(document.getElementById('set-hold-ms').value) || 0) : 0;
    state.settings.holdOnCRMTS = document.getElementById('set-hold-crmts') ? document.getElementById('set-hold-crmts').checked : false;
    state.settings.dockSafetyLock = document.getElementById('set-dock-lock') ? document.getElementById('set-dock-lock').checked : false;
    state.settings.dragToModelMTS = document.getElementById('set-drag-mts') ? document.getElementById('set-drag-mts').checked : false;
    state.settings.dragToModelMultiMTS = document.getElementById('set-drag-multimts') ? document.getElementById('set-drag-multimts').checked : false;
    state.settings.dragToModelCRMTS = document.getElementById('set-drag-crmts') ? document.getElementById('set-drag-crmts').checked : false;

    state.settings.sylComplex = {
        ccv: document.getElementById('set-syl-ccv') ? document.getElementById('set-syl-ccv').checked : false,
        cvcL: document.getElementById('set-syl-cvcl') ? document.getElementById('set-syl-cvcl').checked : false,
        cvcS: document.getElementById('set-syl-cvcs') ? document.getElementById('set-syl-cvcs').checked : false,
        cvcM: document.getElementById('set-syl-cvcm') ? document.getElementById('set-syl-cvcm').checked : false
    };

    const colorInp = document.getElementById('set-theme-color');
    state.settings.themeColor = (colorInp && colorInp.value) ? colorInp.value : '#1CB0F6';
    state.settings.latency = parseInt(document.getElementById('set-latency').value) || 400;
    state.settings.stages = { c1, c2, c3, c4: true };
    state.settings.useMic = document.getElementById('set-use-mic').checked;

    const lockExit = document.getElementById('set-kiosk-exit') ? document.getElementById('set-kiosk-exit').checked : false;
    state.settings.security = {
        enabled: !!(analystPin || applicatorPin),
        pin: analystPin,
        analystPin,
        applicatorPin,
        lockExit
    };
    if (tenantsIndex) {
        tenantsIndex.analystPin = analystPin;
        tenantsIndex.applicatorPin = applicatorPin;
        tenantsIndex.lockExit = lockExit;
    }

    const newTimerMin = Math.max(1, parseInt(document.getElementById('set-timer-min').value) || 30);
    const wasTimerEnabled = state.settings.timer.enabled;
    const oldTimerMin = state.settings.timer.min;

    state.settings.timer = {
        enabled: isTimerEnabled,
        min: newTimerMin
    };

    if (!isTimerEnabled) {
        state.session.expired = false;
        state.session.endTime = null;
        if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
        const clock = document.getElementById('header-timer-icon');
        if (clock) clock.style.display = 'none';
    } else if (!wasTimerEnabled || oldTimerMin !== newTimerMin || state.session.expired || !state.session.endTime) {
        state.session.expired = false;
        state.session.endTime = Date.now() + (newTimerMin * 60000);
        state.session.configuredMin = newTimerMin;
        if (!timerInterval) timerInterval = setInterval(checkTimer, 1000);
        checkTimer();
    }

    state.setupDone = true;
    saveState();
    applyTheme();
    applyAccessibilityPreferences();
    syncDockSafetyLockVisual();
    goSplash();
}

function openReview(phaseId) {
    let pool = getPhasePool(phaseId);
    if (ALL_SYLLABARY_KEYS.includes(phaseId) && !['VOGAIS', 'ENCONTROS'].includes(phaseId)) {
        pool = [...generateSyllables(phaseId), ...getCumulativeWordsForSyllableFamily(phaseId)];
    }
    const mod = getEffectiveEidosModules().find(m => m.id === phaseId)
        || getEffectivePhonologicalModules().find(m => m.id === phaseId)
        || getEffectivePalavrarioDrawers().find(d => d.id === phaseId)
        || (state.customModules || []).find(m => m.id === phaseId);
    document.getElementById('review-title').innerText = mod ? `Revisão: ${mod.title}` : `Revisão: ${phaseId}`;
    const grid = document.getElementById('review-grid');
    grid.innerHTML = '';

    pool.forEach(item => {
        const rawLabel = typeof item === 'object' ? (item.sentence || item.text || JSON.stringify(item)) : String(item);
        const cleanKey = getNormalizedWordKey(rawLabel);
        const isMarked = state.reviewHighlights && state.reviewHighlights[cleanKey];
        const chip = document.createElement('div');
        chip.innerHTML = formatStimulusTextHTML(rawLabel, phaseId);
        chip.style.padding = "12px 20px";
        chip.style.borderRadius = "14px";
        chip.style.fontSize = "1.15rem";
        chip.style.fontWeight = "900";
        chip.style.cursor = "pointer";
        chip.style.border = "2.5px solid " + (isMarked ? "var(--warning)" : "var(--border)");
        chip.style.background = isMarked ? "var(--warning-light)" : "#fff";
        chip.onclick = () => {
            playSound('click');
            if (state.reviewHighlights[cleanKey]) delete state.reviewHighlights[cleanKey];
            else state.reviewHighlights[cleanKey] = true;
            saveState();
            openReview(phaseId);
        };
        grid.appendChild(chip);
    });
    document.getElementById('modal-review').style.display = 'flex';
}

function openModulesManager() {
    const modal = document.getElementById('modal-modules');
    const container = document.getElementById('modules-list-container');
    if (!modal || !container) return;

    container.innerHTML = '';
    const axes = getEffectiveFunctionalAxes();
    const allItems = [];

    axes.forEach(ax => {
        const list = (typeof getModulesListForAxis === 'function') ? getModulesListForAxis(ax.id) : [];
        if (list.length === 0) return;

        const hdr = document.createElement('div');
        hdr.style.cssText = 'font-size:0.78rem; font-weight:900; text-transform:uppercase; color:var(--primary-dark); background:var(--primary-light); padding:8px 12px; border-radius:10px; margin-top:6px;';
        hdr.innerText = `Eixo ${ax.num} — ${ax.title}`;
        container.appendChild(hdr);

        list.forEach(it => {
            allItems.push(it.id);
            const isChecked = Array.isArray(state.unlocked) && state.unlocked.includes(it.id);
            const lbl = document.createElement('label');
            lbl.style.cssText = 'display:flex; justify-content:space-between; align-items:center; padding:11px 14px; border:1.5px solid var(--border); border-radius:12px; cursor:pointer; background:#FFFFFF;';
            lbl.innerHTML = `<span style="font-weight:800; font-size:0.9rem;">${it.label}</span><input type="checkbox" class="mod-checkbox" value="${it.id}" ${isChecked ? 'checked' : ''} style="width:22px; height:22px; flex-shrink:0;">`;
            container.appendChild(lbl);
        });
    });

    const selectAllEl = document.getElementById('mod-select-all-chk');
    if (selectAllEl) {
        selectAllEl.checked = allItems.length > 0 && allItems.every(id => state.unlocked.includes(id));
    }
    modal.style.display = 'flex';
}

function toggleSelectAllModules(checked) {
    playSound('click');
    document.querySelectorAll('#modules-list-container .mod-checkbox').forEach(c => {
        c.checked = !!checked;
    });
}

function confirmSaveModulesManager() {
    const chks = document.querySelectorAll('#modules-list-container .mod-checkbox');
    const unlocked = [];
    chks.forEach(c => { if (c.checked) unlocked.push(c.value); });
    if (unlocked.length === 0) unlocked.push('E1_1');

    closeModals();
    customAlert(
        "Controle Manual de Progressão",
        "A liberação manual de módulos desativará a progressão automática da trilha deste aluno. Deseja aplicar?",
        () => {
            state.unlocked = [...new Set(unlocked)];
            state.manualProgressionOverride = true;
            saveState();
            playSound('win');
            renderGrid();
        },
        true
    );
}

function initPrintStudioCascades() {
    ensureDetailedReinforcementControlsInSidebar();
    const catSel = document.getElementById('pk-cat-select');
    if (!catSel) return;
    if (!catSel.value || !catSel.value.startsWith('EIXO_')) {
        catSel.value = 'EIXO_BASE';
    }
    onPrintStudioCategoryChange();
}

function onPrintStudioCategoryChange() {
    const catSel = document.getElementById('pk-cat-select');
    const modSel = document.getElementById('pk-mod-select');
    if (!catSel || !modSel) return;

    const axisId = catSel.value;
    modSel.innerHTML = '';
    const options = getModulesListForAxis(axisId);

    if (options.length === 0) {
        const opt = document.createElement('option');
        opt.value = '';
        opt.innerText = 'Nenhuma tarefa neste eixo';
        modSel.appendChild(opt);
    } else {
        options.forEach(o => {
            const opt = document.createElement('option');
            opt.value = o.id;
            opt.innerText = o.label;
            modSel.appendChild(opt);
        });
    }

    onPrintStudioModuleChange();
}


function checkWordsInput() {
    const val = document.getElementById('custom-words-input').value.trim();
    document.getElementById('btn-start-words').disabled = val.length === 0;
}

function startCustomWords() {
    const val = document.getElementById('custom-words-input').value.trim();
    if (!val) return;
    state.customWords = val;
    saveState();
    closeModals();
    if (!ensureSessionTimerStarted()) return;

    let pool = val.split(',').map(w => w.trim().toUpperCase()).filter(w => w.length > 0);
    pool.forEach(w => extractExplicitSyllables(w));
    pool = [...new Set(pool)];
    const targets = shuffleArray(pool);
    const activeCycles = filterCyclesByTaskConfig('PALAVRAS', [1, 2, 3], false);

    undoSnapshot = null;
    session = {
        phase: 'PALAVRAS',
        eidosMod: null,
        activeVar: 1,
        activeGear: null,
        isProbeMode: isModuleInProbeMode('PALAVRAS'),
        isFastTrackEntryProbe: false,
        isPreTestChain: false,
        preTestErrorsCount: 0,
        probeGateFailed: false,
        isStructuredSyllabary: false,
        isPalavrarioDrawer: false,
        isPhonemeCheckpoint: false,
        sylData: null,
        phonData: null,
        pool,
        trials: targets,
        activeCycles,
        currentCycleIdx: 0,
        currentCycle: activeCycles[0],
        isOnlyCycle3: false,
        isPreReq: false,
        currentTrialIdx: 0,
        attemptsOnCurrent: 0,
        currentRenderedOptions: null,
        isRepeating: false,
        latencies: [],
        itemsLog: [],
        stats: resetSessionStats(activeCycles, targets.length)
    };
    openGame();
    renderTrial();
}

function openReport() {
    closeModals();
    document.getElementById('report-modal-title').innerText = "Dados Estruturados";
    document.getElementById('report-modal-desc').innerText = `Histórico completo do aluno: ${getActiveFirstName()}`;
    document.getElementById('json-output').value = state.log.length === 0
        ? "Nenhum dado registrado."
        : JSON.stringify(state.log, null, 2);
    document.getElementById('modal-report').style.display = 'flex';
}

function copyJSON() {
    const txt = document.getElementById('json-output');
    txt.select();
    document.execCommand('copy');
    customAlert("Copiado!", "Conteúdo copiado para a área de transferência.");
}

function customAlert(title, desc, confirmCallback = null, isConfirm = false) {
    document.getElementById('alert-title').innerText = title;
    document.getElementById('alert-desc').innerText = desc;
    alertCallback = confirmCallback;
    const actions = document.getElementById('alert-actions');
    if (isConfirm) {
        actions.innerHTML = `
            <button type="button" class="btn-action btn-cancel" style="flex:1" onclick="closeAlert(false)">Cancelar</button>
            <button type="button" class="btn-action" style="flex:1; background:var(--danger);" onclick="closeAlert(true)">Confirmar</button>
        `;
    } else {
        actions.innerHTML = `<button type="button" class="btn-action" style="width:100%" onclick="closeAlert(true)">Entendido</button>`;
    }
    document.getElementById('modal-alert').style.display = 'flex';
}

function closeAlert(confirmed) {
    document.getElementById('modal-alert').style.display = 'none';
    if (confirmed && typeof alertCallback === 'function') alertCallback();
    alertCallback = null;
}

function resetApp() {
    hardResetAppCache();
}

/* ============================================================================
   19. ESTÚDIO DE MATERIAIS CONCRETOS (ESQUEMA DE REFORÇAMENTO DETALHADO A4)
   ============================================================================ */
let printStudioExcludedCards = new Set();

function ensureDetailedReinforcementControlsInSidebar() {
    const reinfModeSel = document.getElementById('pk-reinf-mode');
    if (!reinfModeSel) return;
    const section3 = reinfModeSel.closest('.print-sidebar-section');
    if (section3 && !document.getElementById('pk-reinf-social-input')) {
        const extraDiv = document.createElement('div');
        extraDiv.style.cssText = 'display:flex; flex-direction:column; gap:8px; margin-top:6px; border-top:1px dashed var(--border); padding-top:8px;';
        extraDiv.innerHTML = `
            <div class="input-group" style="margin-bottom:0;">
                <label style="font-size:0.78rem;">Reforço Contínuo (Social / Imediato):</label>
                <input type="text" id="pk-reinf-social-input" value="Elogio social descritivo ('Muito bem!')" oninput="renderLivePrintStudioPreview()" style="padding:8px 10px; font-size:0.82rem;">
            </div>
            <div class="input-group" style="margin-bottom:0;">
                <label style="font-size:0.78rem;">Intermitente (Frequência e Duração):</label>
                <input type="text" id="pk-reinf-interm-input" value="VR-3 (1 ficha a cada 3 acertos) | 45s de jogo" oninput="renderLivePrintStudioPreview()" style="padding:8px 10px; font-size:0.82rem;">
            </div>
            <div class="input-group" style="margin-bottom:0;">
                <label style="font-size:0.78rem;">Momento de Entrega:</label>
                <select id="pk-reinf-moment-select" class="compact-select" style="width:100%; padding:8px; font-size:0.82rem;" onchange="renderLivePrintStudioPreview()">
                    <option value="ITEM">A cada item / tentativa correta</option>
                    <option value="CYCLE" selected>Ao final de cada ciclo concluído</option>
                    <option value="TASK">Ao concluir a tarefa completa</option>
                </select>
            </div>
        `;
        section3.appendChild(extraDiv);
    }
}

function onPrintStudioModuleChange() {
    const modSel = document.getElementById('pk-mod-select');
    const varSel = document.getElementById('pk-var-select');
    const waitInp = document.getElementById('pk-wait-sec');
    const sdInp = document.getElementById('pk-custom-sd');
    if (!modSel || !varSel) return;

    printStudioExcludedCards.clear();
    const modId = modSel.value;
    varSel.innerHTML = '';

    if (!modId) {
        renderLivePrintStudioPreview();
        return;
    }

    const availVars = getAvailableVariationKeys(modId);
    const activeV = getActiveVariationForModule(modId);
    availVars.forEach(vk => {
        const opt = document.createElement('option');
        opt.value = String(vk);
        opt.innerText = `Variação ${vk}`;
        if (vk === activeV) opt.selected = true;
        varSel.appendChild(opt);
    });

    const tCfg = getTaskConfig(modId);
    if (waitInp) {
        waitInp.value = (tCfg && tCfg.responseTimeout > 0) ? tCfg.responseTimeout : 5;
    }
    if (sdInp) {
        sdInp.value = '';
    }

    renderLivePrintStudioPreview();
}

function mapStudioChannelToCode(ch) {
    if (ch === 'AUDIO') return 'A';
    if (ch === 'IMAGE') return 'B';
    return 'C';
}

function parseStudioCycleToFormula(cyc) {
    let sdCode = mapStudioChannelToCode(cyc.sdChannel1);
    if (cyc.sdMode === 'COMPOUND') {
        const sd2 = mapStudioChannelToCode(cyc.sdChannel2);
        if (sd2 !== sdCode) sdCode = `${sdCode}${sd2}`;
    }

    let rCode = 'C';
    if (cyc.mechanic === 'EXPRESSIVE') {
        rCode = 'D';
    } else if (cyc.mechanic === 'CRMTS') {
        rCode = 'E';
    } else {
        rCode = mapStudioChannelToCode(cyc.compChannel || 'TEXT');
    }

    return {
        formula: `${sdCode} → ${rCode}`,
        sdCode,
        rCode,
        mechanic: cyc.mechanic,
        customCommand: cyc.commandText || ''
    };
}

function extractModuleFormulasForStudent(modId) {
    const customMod = (state.customModules || []).find(m => m.id === modId);
    const palDrawer = getEffectivePalavrarioDrawers().find(d => d.id === modId);
    const isSyl = ALL_SYLLABARY_KEYS.includes(modId);
    const stg = getEffectiveStagesForModule(modId, isSyl);

    if (customMod) {
        const rawCycles = Array.isArray(customMod.cyclesConfig) && customMod.cyclesConfig.length > 0
            ? customMod.cyclesConfig
            : [{ mechanic: 'MTS', sdMode: 'SIMPLE', sdChannel1: 'TEXT', compChannel: 'TEXT' }];

        return rawCycles
            .map((c, idx) => ({ idx: idx + 1, ...parseStudioCycleToFormula(c) }))
            .filter(item => {
                if (item.idx === 1) return stg.c1 !== false;
                if (item.idx === 2) return stg.c2 !== false;
                if (item.idx === 3) return stg.c3 !== false;
                return stg.c4 !== false;
            });
    }

    if (palDrawer) {
        return [
            { idx: 1, formula: 'Treino: BC → C', sdCode: 'BC', rCode: 'C', customCommand: 'Ensino direto: nomear a figura (B → D), revelar a palavra do modelo composto para observação e parear com a palavra igual (BC → C).' },
            { idx: 2, formula: 'Treino: AB → E', sdCode: 'AB', rCode: 'E', customCommand: 'Construção silábica: apresentar a figura, ditar a palavra e entregar as sílabas móveis para montagem e leitura.' },
            { idx: 3, formula: 'Desmame: C(Cor)→C', sdCode: 'C', rCode: 'C', customCommand: 'Generalização tipográfica: parear a palavra estruturada colorida com a palavra em texto preto puro.' },
            { idx: 4, formula: 'Sonda: B→C | C→D', sdCode: 'B', rCode: 'C', customCommand: 'Sondagem sem ajuda: testar B → C (exige 100%), Simetria (C → B), Leitura Oral (C → D, antes do áudio) e Ditado (A → C).' }
        ];
    }

    if (isSyl && !['VOGAIS', 'ENCONTROS'].includes(modId)) {
        const listSyl = [];
        if (stg.c1 !== false) listSyl.push({ idx: 1, formula: 'C → C (Sílabas)', sdCode: 'C', rCode: 'C', customCommand: 'Apresentar as sílabas com apoio visual intrassilábico para leitura e pareamento.' });
        if (stg.c2 !== false) listSyl.push({ idx: 2, formula: 'C → D (Palavras)', sdCode: 'C', rCode: 'D', customCommand: 'Apresentar as palavras cumulativas estruturadas e fornecer modelo fluente após leitura silabada.' });
        if (stg.c3 !== false) listSyl.push({ idx: 3, formula: 'C(Cor) → C(Preto)', sdCode: 'C', rCode: 'C', customCommand: 'Dispor as palavras estruturadas coloridas de um lado e parear com as palavras em texto preto puro.' });
        if (stg.c4 !== false) listSyl.push({ idx: 4, formula: 'C → B / C → D', sdCode: 'C', rCode: 'B', customCommand: 'Sondagem sem dica visual: leitura da palavra em preto puro e pareamento com a figura correspondente.' });
        return listSyl.length > 0 ? listSyl : [{ idx: 1, formula: 'C → C', sdCode: 'C', rCode: 'C' }];
    }

    const eMod = getEffectiveEidosModules().find(m => m.id === modId);
    const subType = eMod ? eMod.subType : (modId === 'PSEUDOPALAVRAS' ? 'RECOMB_STT' : 'SYLLABARY_STD');
    const list = [];

    switch (subType) {
        case 'TRACKING':
        case 'SPRINT_3S':
        case 'RECOMB_STT':
        case 'SYNTACTIC_GROUP':
            list.push({ idx: 1, formula: 'C → D', sdCode: 'C', rCode: 'D' });
            break;
        case 'FADEOUT_COLOR_MM':
            list.push({ idx: 1, formula: 'C(Cor) → C(Preto)', sdCode: 'C', rCode: 'C', customCommand: 'Dispor 3 palavras estruturadas e solicitar o pareamento com as palavras em texto preto puro.' });
            break;
        case 'CASE_GEN_MM':
            list.push({ idx: 1, formula: 'C(MAIÚSC) → C(minúsc)', sdCode: 'C', rCode: 'C', customCommand: 'Dispor 3 palavras em CAIXA ALTA e solicitar o pareamento com suas correspondentes em minúscula.' });
            break;
        case 'TYPO_GEN_MM':
            list.push({ idx: 1, formula: 'Bastão/minúsc → Cursiva', sdCode: 'C', rCode: 'C', customCommand: 'Dispor 3 palavras em letra de imprensa (maiúscula ou minúscula) e parear com suas correspondentes em letra cursiva escolar.' });
            break;
        case 'COPY_CRMTS':
        case 'WORD_SPACE':
        case 'INTRUDER_WORD':
        case 'CHRONO_SEQ':
        case 'NARRATIVE_COHERENCE':
            list.push({ idx: 1, formula: 'C → E', sdCode: 'C', rCode: 'E' });
            break;
        case 'DICT_CRMTS':
        case 'SENTENCE_BUILD':
            list.push({ idx: 1, formula: 'A → E', sdCode: 'A', rCode: 'E' });
            break;
        case 'MIN_PAIRS':
            list.push({ idx: 1, formula: 'A → C', sdCode: 'A', rCode: 'C' });
            break;
        case 'RHYME':
        case 'ALLITERATION':
            list.push({ idx: 1, formula: 'A → B', sdCode: 'A', rCode: 'B' });
            break;
        case 'SYL_COUNT':
            list.push({ idx: 1, formula: 'A → D', sdCode: 'A', rCode: 'D' });
            break;
        case 'SYL_WORD_BUILD':
            if (stg.c1 !== false) list.push({ idx: 1, formula: 'AB → E', sdCode: 'AB', rCode: 'E' });
            if (stg.c2 !== false) list.push({ idx: 2, formula: 'C → D', sdCode: 'C', rCode: 'D' });
            break;
        case 'EQUIV_4STEPS_MM':
            list.push({ idx: 1, formula: 'Treino: B → D / BC → C', sdCode: 'BC', rCode: 'C', customCommand: 'Ensino direto: solicitar nomeação da figura (B → D), revelar palavra modelo para observação e parear com a palavra igual (BC → C).' });
            list.push({ idx: 2, formula: 'Sonda Gate: B → C', sdCode: 'B', rCode: 'C', customCommand: 'Porta de entrada da Sondagem (exige 100% sem ajuda): parear Figura com Palavra escrita.' });
            list.push({ idx: 3, formula: 'Sondas: C→B | C→D | A→C', sdCode: 'C', rCode: 'D', customCommand: 'Se B → C = 100%, aplicar em ordem: Simetria (C → B), Leitura Oral pura (C → D) e Ditado (A → C).' });
            break;
        case 'SYL_BUILD_SLIDER':
            if (stg.c1 !== false) list.push({ idx: 1, formula: 'C → E', sdCode: 'C', rCode: 'E' });
            if (stg.c2 !== false) list.push({ idx: 2, formula: 'A → C', sdCode: 'A', rCode: 'C' });
            if (stg.c3 !== false) list.push({ idx: 3, formula: 'C → D', sdCode: 'C', rCode: 'D' });
            break;
        case 'CLASS_VC':
        case 'CLASS_SP':
            if (stg.c1 !== false) list.push({ idx: 1, formula: 'C → C', sdCode: 'C', rCode: 'C' });
            if (stg.c2 !== false) list.push({ idx: 2, formula: 'A → C', sdCode: 'A', rCode: 'C' });
            break;
        case 'WORDS_EQ':
            if (stg.c1 !== false) list.push({ idx: 1, formula: 'C → C', sdCode: 'C', rCode: 'C' });
            if (stg.c3 !== false) list.push({ idx: 2, formula: 'C → D', sdCode: 'C', rCode: 'D' });
            if (stg.c2 !== false) list.push({ idx: 3, formula: 'A → C', sdCode: 'A', rCode: 'C' });
            if (stg.c4 !== false) {
                list.push({ idx: 4, formula: 'B → C', sdCode: 'B', rCode: 'C' });
                list.push({ idx: 5, formula: 'C → B', sdCode: 'C', rCode: 'B' });
            }
            break;
        default:
            if (stg.c1 !== false) list.push({ idx: 1, formula: 'C → C', sdCode: 'C', rCode: 'C' });
            if (stg.c3 !== false) list.push({ idx: 2, formula: 'C → D', sdCode: 'C', rCode: 'D' });
            if (stg.c2 !== false) list.push({ idx: 3, formula: 'A → C', sdCode: 'A', rCode: 'C' });
            break;
    }

    if (list.length === 0) {
        list.push({ idx: 1, formula: 'C → C', sdCode: 'C', rCode: 'C' });
    }
    return list;
}

function synthesizeProcedureFromFormula(sdCode, rCode, numOpts, customCmd = '') {
    if (customCmd && customCmd.trim()) {
        return customCmd.trim();
    }
    let leftPart = '';
    if (sdCode === 'A') leftPart = 'Ditar o estímulo em voz alta (sem mostrar cartão).';
    else if (sdCode === 'B') leftPart = 'Apresentar o cartão da Figura no topo da mesa.';
    else if (sdCode === 'C') leftPart = 'Apresentar o cartão da Palavra/Texto no topo da mesa.';
    else if (sdCode === 'BC' || sdCode === 'CB') leftPart = 'Apresentar Figura + Palavra juntas como modelo.';
    else if (sdCode === 'AB' || sdCode === 'BA') leftPart = 'Apresentar a Figura e ditar o estímulo em voz alta.';
    else leftPart = 'Apresentar o estímulo modelo ao aluno.';

    let rightPart = '';
    if (rCode === 'BD') {
        rightPart = `Dispor ${numOpts} figuras na mesa para pareamento e solicitar a nomeação oral.`;
    } else if (rCode === 'B') {
        rightPart = `Dispor ${numOpts} cartões de figuras na mesa e solicitar que aponte ou pareie a correspondente.`;
    } else if (rCode === 'C') {
        rightPart = `Dispor ${numOpts} cartões de texto na mesa e solicitar que aponte ou pareie o correspondente.`;
    } else if (rCode === 'D') {
        rightPart = 'Sem opções na mesa. Solicitar leitura ou nomeação oral.';
    } else if (rCode === 'E') {
        rightPart = 'Entregar as peças móveis e solicitar a montagem na ordem correta.';
    }

    return `${leftPart} ${rightPart}`;
}

function removeCardFromPrintPreview(cardKey) {
    playSound('click');
    printStudioExcludedCards.add(cardKey);
    renderLivePrintStudioPreview();
}

function renderLivePrintStudioPreview() {
    const printRoot = document.getElementById('print-root');
    const modSel = document.getElementById('pk-mod-select');
    const varSel = document.getElementById('pk-var-select');
    if (!printRoot || !modSel) return;

    printRoot.innerHTML = '';
    const modId = modSel.value;
    if (!modId) {
        printRoot.innerHTML = `<div style="color:#E2E8F0; font-weight:800; padding:60px 20px; text-align:center;">Selecione uma tarefa na barra lateral esquerda para gerar o documento A4.</div>`;
        return;
    }

    const chosenVar = parseInt(varSel ? varSel.value : '1') || 1;
    const showProto = document.getElementById('pk-page-proto')?.checked !== false;
    const showSheet = document.getElementById('pk-page-sheet')?.checked !== false;
    const showBoard = document.getElementById('pk-page-board')?.checked !== false;
    const showCards = document.getElementById('pk-page-cards')?.checked !== false;

    const customSD = (document.getElementById('pk-custom-sd')?.value || '').trim();
    const waitSec = parseInt(document.getElementById('pk-wait-sec')?.value) || 5;
    const reinfSocial = (document.getElementById('pk-reinf-social-input')?.value || "Elogio social descritivo ('Muito bem!')").trim();
    const reinfInterm = (document.getElementById('pk-reinf-interm-input')?.value || "VR-3 (1 ficha a cada 3 acertos) | 45s de jogo").trim();
    const reinfMoment = document.getElementById('pk-reinf-moment-select')?.value || 'CYCLE';

    const selectedTips = [];
    if (document.getElementById('pk-tip-gestural')?.checked) selectedTips.push('Dica Gestual (Apontar)');
    if (document.getElementById('pk-tip-verbal')?.checked) selectedTips.push('Dica Verbal / Ecoica');
    if (document.getElementById('pk-tip-partial')?.checked) selectedTips.push('Dica Física Parcial');
    if (document.getElementById('pk-tip-full')?.checked) selectedTips.push('Dica Física Total');

    const customMod = (state.customModules || []).find(m => m.id === modId);
    const palDrawer = getEffectivePalavrarioDrawers().find(d => d.id === modId);
    const eMod = getEffectiveEidosModules().find(m => m.id === modId);
    const isSylFamily = ALL_SYLLABARY_KEYS.includes(modId) && !['VOGAIS', 'ENCONTROS'].includes(modId);
    const isPalDrawer = !!palDrawer;

    const modCode = eMod ? eMod.code : (palDrawer ? palDrawer.code : (customMod ? 'PERS' : 'SIL'));
    const modTitle = eMod ? eMod.title : (palDrawer ? palDrawer.title : (customMod ? customMod.title : `Família ${modId} (${getActiveSyllabaryGearObj().shortLabel})`));

    const tCfg = getTaskConfig(modId);
    const numOpts = ALL_SYLLABARY_KEYS.includes(modId)
        ? (parseInt(state.settings.opts) || 3)
        : ((tCfg && tCfg.opts >= 2) ? parseInt(tCfg.opts) : (parseInt(state.settings.opts) || 3));

    const studentName = getActiveFirstName();
    let rawPool = getPhasePool(modId, chosenVar);
    if (isSylFamily) {
        rawPool = [...generateSyllables(modId), ...getCumulativeWordsForSyllableFamily(modId, chosenVar)];
    }
    const cleanPool = rawPool.map(it => {
        if (typeof it === 'object') return it.target || it.sentence || JSON.stringify(it);
        return String(it).trim();
    }).filter(Boolean);

    const formulas = extractModuleFormulasForStudent(modId);

    if (showProto) {
        const page1 = document.createElement('div');
        page1.className = 'a4-sheet';

        const cyclesRowsHTML = formulas.map((f, i) => {
            const procText = synthesizeProcedureFromFormula(
                f.sdCode,
                f.rCode,
                numOpts,
                customSD || f.customCommand || ''
            );
            return `
                <tr>
                    <td style="font-weight:900; width:75px; text-align:center;">Etapa ${i + 1}</td>
                    <td style="font-weight:900; width:130px; text-align:center; color:#1E293B;">${f.formula}</td>
                    <td contenteditable="true">${procText}</td>
                </tr>
            `;
        }).join('');

        const tipsHTML = selectedTips.length > 0
            ? selectedTips.map(tp => `
                <div class="print-chk-line">
                    <span class="print-square"></span>
                    <span contenteditable="true">${tp}</span>
                </div>
            `).join('')
            : `<div style="font-size:0.8rem; font-weight:700; color:#475569;">Apenas Resposta Independente (Sondagem sem dicas)</div>`;

        page1.innerHTML = `
            <div>
                <div class="doc-header">
                    <div>
                        <span style="font-size:0.72rem; font-weight:900; color:#475569; text-transform:uppercase;">AlfaMTS • Protocolo de Instrução em Mesa</span>
                        <h2 contenteditable="true" style="font-size:1.35rem; font-weight:900; color:#0F172A; margin-top:2px;">${modCode} — ${modTitle} (Var ${chosenVar})</h2>
                    </div>
                    <div style="text-align:right; font-size:0.8rem; font-weight:800; color:#0F172A;">
                        <div>Aluno(a): <strong>${studentName}</strong></div>
                        <div style="margin-top:3px;">Critério: ${state.settings.crit}% (${state.settings.consecDays} sessões)</div>
                    </div>
                </div>

                <div class="doc-legend-strip">
                    <span><strong>A:</strong> Auditivo / Ditado</span>
                    <span><strong>B:</strong> Figura</span>
                    <span><strong>C:</strong> Palavra / Texto</span>
                    <span><strong>D:</strong> Resposta Oral</span>
                    <span><strong>E:</strong> Escrita / Montagem</span>
                </div>

                <table class="doc-table">
                    <thead>
                        <tr>
                            <th style="text-align:center;">Etapa</th>
                            <th style="text-align:center;">Relação (SD → R)</th>
                            <th>Procedimento na Mesa</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${cyclesRowsHTML}
                    </tbody>
                </table>

                <div class="doc-box-grid">
                    <div class="doc-panel">
                        <h4>Parâmetros da Tentativa</h4>
                        <div class="print-chk-line">
                            <span class="print-square filled"></span>
                            <span contenteditable="true">Tempo de Espera (Latência): ${waitSec} segundos</span>
                        </div>
                        <div class="print-chk-line">
                            <span class="print-square filled"></span>
                            <span contenteditable="true">Alternativas dispostas na mesa: ${numOpts} opções</span>
                        </div>
                        <div class="print-chk-line" style="margin-bottom:0;">
                            <span class="print-square"></span>
                            <span contenteditable="true">Em Sonda: registrar de forma neutra sem dica</span>
                        </div>
                    </div>

                    <div class="doc-panel">
                        <h4>Hierarquia de Dicas Autorizadas</h4>
                        ${tipsHTML}
                    </div>
                </div>

                <div class="doc-panel" style="margin-bottom:12px;">
                    <h4>Esquema de Reforçamento (Contínuo, Intermitente e Momento de Entrega)</h4>
                    <div class="print-chk-line">
                        <span class="print-square filled"></span>
                        <span contenteditable="true"><strong>Contínuo (CRF / Social):</strong> ${reinfSocial}</span>
                    </div>
                    <div class="print-chk-line">
                        <span class="print-square filled"></span>
                        <span contenteditable="true"><strong>Intermitente / Tangível (Frequência e Duração):</strong> ${reinfInterm}</span>
                    </div>
                    <div style="display:flex; align-items:center; gap:14px; flex-wrap:wrap; margin-top:6px; padding-top:6px; border-top:1px dashed #CBD5E1; font-size:0.78rem; font-weight:800;">
                        <span>Entregar Fichas / Acesso ao Reforçador:</span>
                        <span style="display:inline-flex; align-items:center; gap:5px;"><span class="print-square ${reinfMoment === 'ITEM' ? 'filled' : ''}"></span> Por item/tentativa</span>
                        <span style="display:inline-flex; align-items:center; gap:5px;"><span class="print-square ${reinfMoment === 'CYCLE' ? 'filled' : ''}"></span> Ao final de cada ciclo</span>
                        <span style="display:inline-flex; align-items:center; gap:5px;"><span class="print-square ${reinfMoment === 'TASK' ? 'filled' : ''}"></span> Ao fim da tarefa completa</span>
                    </div>
                </div>

                <div class="doc-panel">
                    <h4>Estímulos Alvo (${modTitle})</h4>
                    <div contenteditable="true" style="font-size:0.86rem; font-weight:800; color:#0F172A; line-height:1.5;">
                        ${cleanPool.map(s => getNormalizedWordKey(s)).join('  •  ')}
                    </div>
                </div>
            </div>

            <div style="border-top:1.5px solid #0F172A; padding-top:6px; display:flex; justify-content:space-between; font-size:0.7rem; font-weight:800; color:#334155;">
                <span>AlfaMTS • Material Concreto</span>
                <span>Aluno: ${studentName} • ${modCode} (Var ${chosenVar}) • Página 1: Protocolo</span>
            </div>
        `;
        printRoot.appendChild(page1);
    }

    if (showSheet) {
        const page2 = document.createElement('div');
        page2.className = 'a4-sheet';

        const rows10 = [];
        for (let i = 0; i < 10; i++) {
            const targetItem = getNormalizedWordKey(cleanPool[i % Math.max(1, cleanPool.length)] || '');
            rows10.push(`
                <tr>
                    <td style="width:42px; font-weight:900;">${String(i + 1).padStart(2, '0')}</td>
                    <td contenteditable="true" style="font-weight:900; width:170px;">${targetItem}</td>
                    <td style="width:155px;">
                        <div style="display:inline-flex; align-items:center; gap:10px;">
                            <span class="print-square"></span> + &nbsp;
                            <span class="print-square"></span> - &nbsp;
                            <span class="print-square"></span> 0
                        </div>
                    </td>
                    <td style="width:140px;"></td>
                    <td></td>
                </tr>
            `);
        }

        page2.innerHTML = `
            <div>
                <div class="doc-header">
                    <div>
                        <span style="font-size:0.72rem; font-weight:900; color:#475569; text-transform:uppercase;">Folha de Registro em Mesa</span>
                        <h2 contenteditable="true" style="font-size:1.3rem; font-weight:900; color:#0F172A; margin-top:2px;">${modCode} — ${modTitle} (Var ${chosenVar})</h2>
                    </div>
                    <div style="text-align:right; font-size:0.8rem; font-weight:800; color:#0F172A;">
                        <div>Aluno(a): <strong>${studentName}</strong></div>
                        <div style="margin-top:4px;">Data: ____/____/202___</div>
                    </div>
                </div>

                <div style="display:flex; justify-content:space-between; font-size:0.8rem; font-weight:800; margin-bottom:10px; padding:6px 10px; border:1.5px solid #0F172A; border-radius:8px;">
                    <span>Aplicador(a): ____________________________________</span>
                    <span>Modalidade: [ &nbsp; ] Treino &nbsp; [ &nbsp; ] Sondagem</span>
                </div>

                <table class="doc-table doc-datasheet-table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Modelo (Alvo)</th>
                            <th>Resposta (+ / - / 0)</th>
                            <th>Dica Utilizada</th>
                            <th>Observações</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rows10.join('')}
                    </tbody>
                </table>

                <div class="doc-panel" style="margin-top:10px;">
                    <h4>Fechamento da Sessão</h4>
                    <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:10px; font-size:0.82rem; font-weight:800;">
                        <div>Acertos Independentes (+): ____ / 10</div>
                        <div>Precisão Final: ______ %</div>
                        <div style="display:flex; align-items:center; gap:8px;">
                            Meta Atingida: <span class="print-square"></span> Sim &nbsp; <span class="print-square"></span> Não
                        </div>
                    </div>
                </div>
            </div>

            <div style="border-top:1.5px solid #0F172A; padding-top:6px; display:flex; justify-content:space-between; font-size:0.7rem; font-weight:800; color:#334155;">
                <span>AlfaMTS • Folha de Registro</span>
                <span>Aluno: ${studentName} • ${modCode} (Var ${chosenVar}) • Página 2: Registro</span>
            </div>
        `;
        printRoot.appendChild(page2);
    }

    if (showBoard) {
        const page3 = document.createElement('div');
        page3.className = 'a4-sheet';

        let compZonesHTML = '';
        for (let c = 0; c < numOpts; c++) {
            compZonesHTML += `
                <div class="workboard-comp-zone">
                    <span style="font-size:0.78rem; font-weight:900; color:#64748B; text-transform:uppercase;">Comparação ${c + 1}</span>
                </div>
            `;
        }

        page3.innerHTML = `
            <div>
                <div class="doc-header">
                    <div>
                        <span style="font-size:0.72rem; font-weight:900; color:#475569; text-transform:uppercase;">Prancha de Trabalho em Mesa</span>
                        <h2 contenteditable="true" style="font-size:1.25rem; font-weight:900; color:#0F172A;">${modCode} — ${modTitle} (${numOpts} Alternativas)</h2>
                    </div>
                    <span style="font-size:0.75rem; font-weight:800; color:#475569;">Base para Plastificação</span>
                </div>

                <div style="margin-top:8mm;">
                    <span style="font-size:0.8rem; font-weight:900; text-transform:uppercase; color:#0F172A; display:block; margin-bottom:3mm; text-align:center;">Zona do Estímulo Modelo</span>
                    <div class="workboard-model-zone">
                        <span style="font-size:0.85rem; font-weight:900; color:#64748B; text-transform:uppercase;">Posicione o Estímulo Modelo Aqui</span>
                    </div>

                    <span style="font-size:0.8rem; font-weight:900; text-transform:uppercase; color:#0F172A; display:block; margin-bottom:3mm; text-align:center;">Zona das Comparações</span>
                    <div class="workboard-comp-grid" style="grid-template-columns: repeat(${numOpts}, 1fr);">
                        ${compZonesHTML}
                    </div>
                </div>
            </div>

            <div style="border-top:1.5px solid #0F172A; padding-top:6px; display:flex; justify-content:space-between; font-size:0.7rem; font-weight:800; color:#334155;">
                <span>AlfaMTS • Prancha de Trabalho</span>
                <span>Aluno: ${studentName} • ${modCode} • Página 3: Prancha</span>
            </div>
        `;
        printRoot.appendChild(page3);
    }

    if (showCards) {
        const allCards = [];
        const uniqueStimuli = [...new Set(cleanPool)];
        const needsImageCards = isSylFamily || isPalDrawer || formulas.some(f => f.sdCode.includes('B') || f.rCode.includes('B'));
        const needsFragments = isPalDrawer || formulas.some(f => f.rCode === 'E');
        const isCaseGen = (eMod && eMod.subType === 'CASE_GEN_MM');
        const isTypoGen = (eMod && eMod.subType === 'TYPO_GEN_MM');
        const isFadeoutColor = (eMod && eMod.subType === 'FADEOUT_COLOR_MM');

        uniqueStimuli.forEach((stim, sIdx) => {
            const cleanW = getNormalizedWordKey(stim);
            const isLongSentence = cleanW.length > 18 || cleanW.includes(' ');

            if ((isSylFamily || isPalDrawer || isFadeoutColor) && cleanW.length >= 3 && !isLongSentence) {
                const structKey = `struct_${sIdx}_${cleanW}`;
                if (!printStudioExcludedCards.has(structKey)) {
                    allCards.push({
                        key: structKey,
                        sizeClass: '',
                        label: `${cleanW} [Estruturada]`,
                        html: `<span contenteditable="true">${formatStimulusTextHTML(stim, modId, true, false)}</span>`
                    });
                }
                const plainKey = `plain_${sIdx}_${cleanW}`;
                if (!printStudioExcludedCards.has(plainKey)) {
                    allCards.push({
                        key: plainKey,
                        sizeClass: '',
                        label: `${cleanW} [Preto]`,
                        html: `<span contenteditable="true">${formatStimulusTextHTML(cleanW, modId, false, true)}</span>`
                    });
                }
            } else if (isCaseGen) {
                const upKey = `up_${sIdx}_${cleanW}`;
                if (!printStudioExcludedCards.has(upKey)) {
                    allCards.push({
                        key: upKey,
                        sizeClass: '',
                        label: `${cleanW} [MAIÚSC]`,
                        html: `<span contenteditable="true">${cleanW.toUpperCase()}</span>`
                    });
                }
                const lowKey = `low_${sIdx}_${cleanW}`;
                if (!printStudioExcludedCards.has(lowKey)) {
                    allCards.push({
                        key: lowKey,
                        sizeClass: '',
                        label: `${cleanW.toLowerCase()} [minúsc]`,
                        html: `<span contenteditable="true" class="topo-lower">${cleanW.toLowerCase()}</span>`
                    });
                }
            } else if (isTypoGen) {
                const upKey = `t_up_${sIdx}_${cleanW}`;
                if (!printStudioExcludedCards.has(upKey)) {
                    allCards.push({
                        key: upKey,
                        sizeClass: '',
                        label: `${cleanW} [Bastão]`,
                        html: `<span contenteditable="true">${cleanW.toUpperCase()}</span>`
                    });
                }
                const curKey = `t_cur_${sIdx}_${cleanW}`;
                if (!printStudioExcludedCards.has(curKey)) {
                    allCards.push({
                        key: curKey,
                        sizeClass: '',
                        label: `${cleanW} [Cursiva]`,
                        html: `<span contenteditable="true" class="topo-school">${formatTextForFontCase(cleanW, 'SCHOOL')}</span>`
                    });
                }
            } else {
                const textKey = `txt_${sIdx}_${cleanW}`;
                if (!printStudioExcludedCards.has(textKey)) {
                    allCards.push({
                        key: textKey,
                        sizeClass: isLongSentence ? 'wide-sentence-card' : '',
                        label: cleanW,
                        html: `<span contenteditable="true">${formatStimulusTextHTML(stim, modId, isSylFamily, false)}</span>`
                    });
                }
            }

            if ((needsImageCards || hasValidVisualRepresentation(cleanW)) && !isLongSentence && !isTypoGen && cleanW.length >= 3 && hasValidVisualRepresentation(cleanW)) {
                const imgKey = `img_${sIdx}_${cleanW}`;
                if (!printStudioExcludedCards.has(imgKey)) {
                    allCards.push({
                        key: imgKey,
                        sizeClass: '',
                        label: `${cleanW} (Fig)`,
                        html: getWordVisualRepresentationHTML(cleanW, 3.2)
                    });
                }
            }

            if (needsFragments && !isLongSentence) {
                const explicitSyls = extractExplicitSyllables(stim);
                const frags = explicitSyls.length > 1
                    ? explicitSyls
                    : (cleanW.length <= 8 ? cleanW.split('') : []);

                frags.forEach((fg, fIdx) => {
                    const fgKey = `frag_${sIdx}_${fIdx}_${fg}`;
                    if (!printStudioExcludedCards.has(fgKey)) {
                        allCards.push({
                            key: fgKey,
                            sizeClass: '',
                            label: `${cleanW} [${fg}]`,
                            html: `<span contenteditable="true">${formatStimulusTextHTML(fg, modId)}</span>`
                        });
                    }
                });
            }
        });

        const pagesBuckets = [];
        let currentBucket = [];
        let currentWeight = 0;

        allCards.forEach(card => {
            const weight = card.sizeClass === 'wide-sentence-card' ? 3 : 1;
            if (currentWeight + weight > 9 && currentBucket.length > 0) {
                pagesBuckets.push(currentBucket);
                currentBucket = [];
                currentWeight = 0;
            }
            currentBucket.push(card);
            currentWeight += weight;
        });
        if (currentBucket.length > 0) pagesBuckets.push(currentBucket);

        pagesBuckets.forEach((bucket, bIdx) => {
            const cardSheet = document.createElement('div');
            cardSheet.className = 'a4-sheet';

            cardSheet.innerHTML = `
                <div>
                    <div class="doc-header">
                        <div>
                            <span style="font-size:0.72rem; font-weight:900; color:#475569; text-transform:uppercase;">Cartões de Estímulos e Fichas Móveis</span>
                            <h2 contenteditable="true" style="font-size:1.2rem; font-weight:900; color:#0F172A;">${modCode} — ${modTitle} (Var ${chosenVar})</h2>
                        </div>
                        <span style="font-size:0.75rem; font-weight:800; color:#475569;">Folha de Recorte ${bIdx + 1}/${pagesBuckets.length}</span>
                    </div>

                    <div class="cutout-cards-flex" style="margin-top:4mm;">
                        ${bucket.map(c => `
                            <div class="cutout-card ${c.sizeClass}">
                                <button type="button" class="card-remove-preview-btn" title="Remover este cartão" onclick="removeCardFromPrintPreview('${c.key}')">×</button>
                                <div class="cutout-card-main ${getTopographicClasses(modId)}">
                                    ${c.html}
                                </div>
                                <div class="cutout-card-footer">
                                    ${modCode} • Var ${chosenVar} • ${c.label}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div style="border-top:1.5px solid #0F172A; padding-top:6px; display:flex; justify-content:space-between; font-size:0.7rem; font-weight:800; color:#334155;">
                    <span>AlfaMTS • Cartões para Plastificação</span>
                    <span>Aluno: ${studentName} • ${modCode} (Var ${chosenVar})</span>
                </div>
            `;
            printRoot.appendChild(cardSheet);
        });
    }
}

window.handleAndroidBack = function() {
    const arcadeModal = document.getElementById('modal-reward-arcade');
    if (arcadeModal && arcadeModal.style.display === 'flex') {
        closeArcadeSandbox();
        return;
    }
    let modalOpen = false;
    document.querySelectorAll('.modal-overlay').forEach(m => { if (m.style.display === 'flex') modalOpen = true; });
    if (modalOpen) { closeModals(); return; }
    if (document.getElementById('screen-game').classList.contains('active')) { requestAbortGame(); return; }
    if (document.getElementById('screen-home').classList.contains('active')) { handleGridBackNavigation(); return; }
    if (document.getElementById('screen-complements') && document.getElementById('screen-complements').classList.contains('active')) {
        handleComplementsBack();
        return;
    }
    if (
        document.getElementById('screen-dashboard').classList.contains('active') ||
        document.getElementById('screen-settings').classList.contains('active')
    ) {
        goSplash();
        return;
    }
    if (document.getElementById('screen-splash').classList.contains('active')) {
        const gk = document.getElementById('screen-gatekeeper');
        if (gk) { openGatekeeper(); return; }
    }
    if (window.AppInventor) window.AppInventor.setWebViewString("VOLTAR_MENU");
};

/* ============================================================================
   20. SUPER PATCH v4.0.0 — BLOCO A
   ÁUDIO SILÁBICO ANTI-VAZAMENTO • PRÉ-CACHE SPLASH + SKIP • OAUTH 2 OPÇÕES
   PIN PBKDF2 ASSÍNCRONO • LGPD + MULTI-CONTA • BOTÃO VERIFICAR ATUALIZAÇÕES
   ============================================================================ */
const ALFAMTS_CACHE_VERSION = 'alfamts-offline-v19';
const activeAudioRegistry = new Set();
let activeAudioFallbackTimer = null;
let audioPlaybackSessionToken = 0;
let precacheAborted = false;
let isOfflinePrecacheRunning = false;

/* ----------------------------------------------------------------------------
   20.1 CONTROLADOR GLOBAL DE ÁUDIO ANTI-VAZAMENTO & ÁUDIOS .OGG DE SÍLABAS
   ---------------------------------------------------------------------------- */
function stopAllActiveAudios() {
    audioPlaybackSessionToken++;
    if (activeAudioFallbackTimer) {
        clearTimeout(activeAudioFallbackTimer);
        activeAudioFallbackTimer = null;
    }
    if (phonemeDoublePlayTimer) {
        clearTimeout(phonemeDoublePlayTimer);
        phonemeDoublePlayTimer = null;
    }
    if (typeof stopActivePhonemeSequence === 'function') {
        stopActivePhonemeSequence();
    }
    activeAudioRegistry.forEach(aud => {
        try {
            aud.oncanplaythrough = null;
            aud.onplaying = null;
            aud.onended = null;
            aud.onerror = null;
            aud.pause();
            aud.currentTime = 0;
            aud.src = '';
        } catch (e) {}
    });
    activeAudioRegistry.clear();
    if (activePhonemeAudioObj) {
        try {
            activePhonemeAudioObj.pause();
            activePhonemeAudioObj.currentTime = 0;
            activePhonemeAudioObj.src = '';
        } catch (e) {}
        activePhonemeAudioObj = null;
    }
    try {
        if (window.speechSynthesis) window.speechSynthesis.cancel();
    } catch (e) {}
}

function playSyllableAudioFile(rawSyllable, timbreHint = '1', onFinished = null) {
    stopAllActiveAudios();
    const myToken = audioPlaybackSessionToken;
    const raw = String(rawSyllable || '').trim();
    const finishOnce = (() => {
        let called = false;
        return () => {
            if (called || myToken !== audioPlaybackSessionToken) return;
            called = true;
            if (typeof onFinished === 'function') onFinished();
        };
    })();

    if (!raw) {
        finishOnce();
        return;
    }

    const src = (typeof resolveSyllableAudioPath === 'function')
        ? resolveSyllableAudioPath(raw, timbreHint)
        : null;

    if (!src) {
        speakTTS(raw, true);
        setTimeout(finishOnce, 450);
        return;
    }

    if (window.AlfaAnimations && typeof window.AlfaAnimations.triggerAudioWave === 'function') {
        window.AlfaAnimations.triggerAudioWave(null, 950);
    }

    let startedPlaying = false;
    const aud = new Audio(src);
    activeAudioRegistry.add(aud);

    const triggerFallback = () => {
        if (myToken !== audioPlaybackSessionToken || startedPlaying) return;
        startedPlaying = true;
        if (activeAudioFallbackTimer) {
            clearTimeout(activeAudioFallbackTimer);
            activeAudioFallbackTimer = null;
        }
        activeAudioRegistry.delete(aud);
        try { aud.pause(); aud.src = ''; } catch (e) {}
        speakTTS(raw, true);
        setTimeout(finishOnce, 450);
    };

    const markStarted = () => {
        if (myToken !== audioPlaybackSessionToken) {
            try { aud.pause(); aud.src = ''; } catch (e) {}
            return;
        }
        startedPlaying = true;
        if (activeAudioFallbackTimer) {
            clearTimeout(activeAudioFallbackTimer);
            activeAudioFallbackTimer = null;
        }
    };

    aud.oncanplaythrough = markStarted;
    aud.onplaying = markStarted;
    aud.onended = () => {
        activeAudioRegistry.delete(aud);
        finishOnce();
    };
    aud.onerror = triggerFallback;

    activeAudioFallbackTimer = setTimeout(triggerFallback, 1400);

    try {
        const p = aud.play();
        if (p && typeof p.catch === 'function') {
            p.catch(() => triggerFallback());
        }
    } catch (e) {
        triggerFallback();
    }
}

/* Override seguro de playPhonemeAudioFile com registro global anti-vazamento */
playPhonemeAudioFile = function (letter, varIdx = '1', playTwice = false) {
    stopAllActiveAudios();
    const myToken = audioPlaybackSessionToken;
    if (window.AlfaAnimations && typeof window.AlfaAnimations.triggerAudioWave === 'function') {
        window.AlfaAnimations.triggerAudioWave(null, playTwice ? 1800 : 1000);
    }

    const src = getPhonemeAudioPath(letter, varIdx);
    const playOnce = (onFinishCallback) => {
        if (myToken !== audioPlaybackSessionToken) return;
        let started = false;
        const aud = new Audio(src);
        activePhonemeAudioObj = aud;
        activeAudioRegistry.add(aud);

        const fallback = () => {
            if (myToken !== audioPlaybackSessionToken || started) return;
            started = true;
            activeAudioRegistry.delete(aud);
            speakTTS(getPhoneticAudioModel(letter), true);
            if (typeof onFinishCallback === 'function') {
                setTimeout(() => {
                    if (myToken === audioPlaybackSessionToken) onFinishCallback();
                }, 420);
            }
        };

        const markOk = () => {
            if (myToken !== audioPlaybackSessionToken) {
                try { aud.pause(); aud.src = ''; } catch (e) {}
                return;
            }
            started = true;
            if (activeAudioFallbackTimer) { clearTimeout(activeAudioFallbackTimer); activeAudioFallbackTimer = null; }
        };

        aud.oncanplaythrough = markOk;
        aud.onplaying = markOk;
        aud.onended = () => {
            activeAudioRegistry.delete(aud);
            if (myToken === audioPlaybackSessionToken && typeof onFinishCallback === 'function') {
                onFinishCallback();
            }
        };
        aud.onerror = fallback;
        activeAudioFallbackTimer = setTimeout(fallback, 1400);

        try {
            const pr = aud.play();
            if (pr && typeof pr.catch === 'function') pr.catch(fallback);
        } catch (e) {
            fallback();
        }
    };

    if (playTwice) {
        playOnce(() => {
            if (myToken !== audioPlaybackSessionToken) return;
            phonemeDoublePlayTimer = setTimeout(() => {
                if (myToken === audioPlaybackSessionToken) playOnce(null);
            }, 600);
        });
    } else {
        playOnce(null);
    }
};

/* Interceptador inteligente de speakTTS para sílabas/vogais/encontros + proteção de vazamento */
(function installV40AudioHooks() {
    if (typeof speakTTS === 'function' && !speakTTS._v40Hooked) {
        const origSpeakTTS = speakTTS;
        speakTTS = function (text, skipSyllableIntercept = false) {
            const raw = String(text || '').trim();
            if (!skipSyllableIntercept && raw && !raw.includes(' ') && raw.length <= 5 && session) {
                const st = session.eidosMod ? session.eidosMod.subType : null;
                const isSylCtx = (
                    session.phase === 'VOGAIS' ||
                    session.phase === 'ENCONTROS' ||
                    (session.isStructuredSyllabary && session.currentCycle === 1) ||
                    ['VOWELS_PURE', 'VOCAL_ENCOUNTERS', 'SYL_RECOG_CV', 'SYL_BUILD_SLIDER'].includes(st) ||
                    (st === 'PHON_MODELING' && session.currentCycle === 5)
                );
                if (isSylCtx && typeof resolveSyllableAudioPath === 'function' && resolveSyllableAudioPath(raw)) {
                    playSyllableAudioFile(raw);
                    return;
                }
            }
            return origSpeakTTS(text);
        };
        speakTTS._v40Hooked = true;
    }

    if (typeof clearAllTrialTimers === 'function' && !clearAllTrialTimers._v40AudioHooked) {
        const origClear = clearAllTrialTimers;
        clearAllTrialTimers = function () {
            stopAllActiveAudios();
            origClear();
        };
        clearAllTrialTimers._v40AudioHooked = true;
    }

    if (typeof abortGame === 'function' && !abortGame._v40AudioHooked) {
        const origAbort = abortGame;
        abortGame = function () {
            stopAllActiveAudios();
            origAbort();
        };
        abortGame._v40AudioHooked = true;
    }

    // Fusão silábica (E2_2, E2_3 e Ciclo 5 do Fonológico): tocar consoante + vogal + sílaba fundida
    if (typeof bindSyllableFusionSlider === 'function' && !bindSyllableFusionSlider._v40Hooked) {
        const origBindFusion = bindSyllableFusionSlider;
        bindSyllableFusionSlider = function (trackId, consId, vowId, fillId, resultId, sylStr) {
            origBindFusion(trackId, consId, vowId, fillId, resultId, sylStr);
            const consEl = document.getElementById(consId);
            const vowEl = document.getElementById(vowId);
            const cleanSyl = String(sylStr || '').trim().toUpperCase();
            if (consEl && cleanSyl.length >= 2) {
                consEl.addEventListener('pointerdown', () => {
                    if (!blockClicks) playPhonemeAudioFile(cleanSyl.charAt(0), '1', false);
                });
            }
            if (vowEl && cleanSyl.length >= 2) {
                vowEl.onclick = () => {
                    if (!blockClicks) playSyllableAudioFile(cleanSyl.slice(1));
                };
            }
        };
        bindSyllableFusionSlider._v40Hooked = true;
    }
})();

/* ----------------------------------------------------------------------------
   20.2 PRÉ-CARREGADOR OFFLINE NA SPLASH SCREEN + BOTÃO SKIP + ANIMATIONS.JS
   ---------------------------------------------------------------------------- */
dismissSplashScreen = function (force = false) {
    if (isOfflinePrecacheRunning && !force) return;
    const splash = document.getElementById('splash-screen');
    if (splash && !splash.classList.contains('fade-out')) {
        splash.classList.add('fade-out');
        setTimeout(() => {
            if (splash && splash.parentNode) splash.remove();
        }, 450);
    }
};

function updatePrecacheProgressUI(percent, statusLabel) {
    if (window.AlfaAnimations && typeof window.AlfaAnimations.updatePrecacheProgress === 'function') {
        window.AlfaAnimations.updatePrecacheProgress(percent, statusLabel);
    } else {
        const fillEl = document.getElementById('splash-precache-fill');
        const pctEl = document.getElementById('splash-precache-pct');
        const lblEl = document.getElementById('splash-precache-label');
        if (fillEl) fillEl.style.width = `${percent}%`;
        if (pctEl) pctEl.innerText = `${percent}%`;
        if (lblEl && statusLabel) lblEl.innerText = statusLabel;
    }
}

function skipOfflinePrecache() {
    precacheAborted = true;
    isOfflinePrecacheRunning = false;
    sessionStorage.setItem('alfamts_precache_skipped', '1');
    const box = document.getElementById('splash-precache-box');
    if (box) box.style.display = 'none';
    if (typeof window._v40PendingBootEnter === 'function') {
        const fn = window._v40PendingBootEnter;
        window._v40PendingBootEnter = null;
        fn();
    } else {
        dismissSplashScreen(true);
    }
}

async function fetchWithTimeout(url, timeoutMs = 5000) {
    const controller = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    const tid = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
    try {
        const res = await fetch(url, controller ? { signal: controller.signal } : undefined);
        if (tid) clearTimeout(tid);
        return res;
    } catch (e) {
        if (tid) clearTimeout(tid);
        return null;
    }
}

async function runFullOfflinePrecache(onCompleteCallback) {
    const hasOAuthCode = new URLSearchParams(window.location.search).has('code');
    const alreadyDone = localStorage.getItem('alfamts_precache_done_v') === ALFAMTS_CACHE_VERSION;
    const wasSkipped = sessionStorage.getItem('alfamts_precache_skipped') === '1';

    if (hasOAuthCode || alreadyDone || wasSkipped || !navigator.onLine || !('caches' in window) || typeof getFullOfflineAssetsManifest !== 'function') {
        setTimeout(() => {
            if (typeof onCompleteCallback === 'function') onCompleteCallback();
        }, hasOAuthCode ? 120 : 600);
        return;
    }

    const box = document.getElementById('splash-precache-box');
    if (box) box.style.display = 'flex';

    isOfflinePrecacheRunning = true;
    precacheAborted = false;
    window._v40PendingBootEnter = onCompleteCallback;

    try {
        const manifest = getFullOfflineAssetsManifest();
        const seen = new Set();
        const queue = [];
        (manifest.groups || []).forEach(grp => {
            (grp.urls || []).forEach(u => {
                if (!seen.has(u)) {
                    seen.add(u);
                    queue.push({ url: u, label: grp.label });
                }
            });
        });

        const total = Math.max(1, queue.length);
        const cache = await caches.open(ALFAMTS_CACHE_VERSION);
        const batchSize = 6;
        let processed = 0;

        updatePrecacheProgressUI(0, queue[0] ? queue[0].label : 'Preparando recursos offline...');

        for (let i = 0; i < queue.length; i += batchSize) {
            if (precacheAborted) return;
            const batch = queue.slice(i, i + batchSize);
            const curLabel = batch[0] ? batch[0].label : 'Preparando recursos offline...';

            await Promise.allSettled(batch.map(async (item) => {
                if (precacheAborted) return;
                try {
                    const existing = await cache.match(item.url, { ignoreSearch: true });
                    if (!existing) {
                        const res = await fetchWithTimeout(item.url, 5000);
                        if (res && res.ok) {
                            await cache.put(item.url, res.clone());
                        }
                    }
                } catch (e) {}
            }));

            if (precacheAborted) return;
            processed = Math.min(total, i + batch.length);
            const pct = Math.round((processed / total) * 100);
            updatePrecacheProgressUI(pct, curLabel);
        }

        if (precacheAborted) return;
        localStorage.setItem('alfamts_precache_done_v', ALFAMTS_CACHE_VERSION);
        isOfflinePrecacheRunning = false;
        window._v40PendingBootEnter = null;

        if (window.AlfaAnimations && typeof window.AlfaAnimations.completePrecacheSplash === 'function') {
            window.AlfaAnimations.completePrecacheSplash(onCompleteCallback);
        } else {
            updatePrecacheProgressUI(100, 'Recursos offline prontos!');
            setTimeout(() => {
                if (typeof onCompleteCallback === 'function') onCompleteCallback();
            }, 350);
        }
    } catch (err) {
        isOfflinePrecacheRunning = false;
        window._v40PendingBootEnter = null;
        if (typeof onCompleteCallback === 'function') onCompleteCallback();
    }
}

/* ----------------------------------------------------------------------------
   20.3 BOTÃO "VERIFICAR ATUALIZAÇÕES" SEM PERDA DE DADOS (RELOAD DIRETO)
   ---------------------------------------------------------------------------- */
async function checkAppUpdatesWithoutDataLoss() {
    playSound('click');
    const btn = document.getElementById('btn-check-pwa-updates');
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = `${UI_SVGS.replay} Atualizando...`;
    }

    saveState();
    localStorage.removeItem('alfamts_precache_done_v');
    sessionStorage.removeItem('alfamts_precache_skipped');

    try {
        if ('caches' in window) {
            const keys = await caches.keys();
            await Promise.all(keys.map(k => caches.delete(k).catch(() => {})));
        }
        if ('serviceWorker' in navigator) {
            const regs = await navigator.serviceWorker.getRegistrations();
            await Promise.all(regs.map(async (r) => {
                try { await r.update(); } catch (e) {}
                try { await r.unregister(); } catch (e) {}
            }));
        }
    } catch (e) {}

    window.location.replace(window.location.pathname + '?v=' + Date.now());
}

/* ----------------------------------------------------------------------------
   20.4 PADRÕES CLÍNICOS v4.0.0 (warmupEnabled: false & autoEntryProbe: true)
   ---------------------------------------------------------------------------- */
(function patchV40ClinicalDefaults() {
    if (typeof createFreshStudentState === 'function' && !createFreshStudentState._v40Patched) {
        const origCreate = createFreshStudentState;
        createFreshStudentState = function (firstName = 'ALUNO', entryRoute = 'FONICA') {
            const st = origCreate(firstName, entryRoute);
            st.birthYear = null;
            st.lgpdConsent = { accepted: false, timestamp: null, policyVersion: '1.0' };
            st.v4DefaultsMigrated = true;
            if (st.settings) {
                st.settings.warmupEnabled = false;
                st.settings.autoEntryProbe = true;
            }
            if (st.tokens && st.tokens.rules) {
                st.tokens.rules.schedule = 'BLOCK';
            }
            return st;
        };
        createFreshStudentState._v40Patched = true;
    }

    if (typeof normalizeStudentState === 'function' && !normalizeStudentState._v40Patched) {
        const origNorm = normalizeStudentState;
        normalizeStudentState = function (st) {
            origNorm(st);
            if (!st.lgpdConsent || typeof st.lgpdConsent !== 'object') {
                st.lgpdConsent = { accepted: false, timestamp: null, policyVersion: '1.0' };
            }
            if (!st.v4DefaultsMigrated) {
                st.v4DefaultsMigrated = true;
                if (st.settings) {
                    st.settings.warmupEnabled = false;
                    st.settings.autoEntryProbe = true;
                }
                if (st.tokens && st.tokens.rules && st.tokens.rules.schedule === 'AUTO') {
                    st.tokens.rules.schedule = 'BLOCK';
                }
            }
        };
        normalizeStudentState._v40Patched = true;
    }

    if (state) {
        normalizeStudentState(state);
        saveState();
    }
})();

/* ----------------------------------------------------------------------------
   20.5 TELA DE ACESSO (2 OPÇÕES LIMPAS), PINS PBKDF2 E LGPD MULTI-CONTA
   ---------------------------------------------------------------------------- */
function openCloudAccessScreen() {
    stopAllActiveAudios();
    clearAllTrialTimers();
    hideAllScreens();
    const scr = document.getElementById('screen-cloud-access');
    if (scr) scr.classList.add('active');
    else openGatekeeper();
}
window.openCloudAccessScreen = openCloudAccessScreen;


async function handleCloudGoogleSignInClick(includeSheetsScope = false) {
    playSound('click');
    if (!window.AlfaAuth) return;
    if (!window.AlfaAuth.isCloudConfigured()) {
        customAlert('Configuração Pendente', 'O serviço de sincronização em nuvem não está disponível no momento.');
        return;
    }

    const googleBtn = document.querySelector('#screen-cloud-access .cloud-google-btn');
    const prevHTML = googleBtn ? googleBtn.innerHTML : '';
    if (googleBtn) {
        googleBtn.disabled = true;
        googleBtn.innerHTML = `<span>Conectando ao Google...</span>`;
    }

    const res = await window.AlfaAuth.signInWithGooglePKCE({ includeSheetsScope });
    if (res && !res.ok) {
        if (googleBtn) {
            googleBtn.disabled = false;
            googleBtn.innerHTML = prevHTML;
        }
        customAlert('Login Google', 'Não foi possível iniciar a autenticação com o Google.');
    }
}


function enterLocalOfflineMode() {
    playSound('click');
    if (window.AlfaAuth) window.AlfaAuth.setLocalModeChosen(true);
    openGatekeeper();
}

/* Override assíncrono de PIN (PBKDF2/SHA-256) e Sessão Delegada */
getEffectiveMasterPin = function () {
    if (tenantsIndex && window.AlfaAuth && window.AlfaAuth.isPinConfigured(tenantsIndex.analystPin)) {
        return tenantsIndex.analystPin;
    }
    if (state.settings && state.settings.security) {
        const s = state.settings.security;
        if (window.AlfaAuth && window.AlfaAuth.isPinConfigured(s.analystPin)) return s.analystPin;
        if (window.AlfaAuth && window.AlfaAuth.isPinConfigured(s.pin)) return s.pin;
    }
    return null;
};

requireAuth = function (callback) {
    const masterPin = getEffectiveMasterPin();
    if (!masterPin || !(window.AlfaAuth && window.AlfaAuth.isPinConfigured(masterPin))) {
        callback();
    } else {
        promptPinWithExpected(masterPin, callback);
    }
};

selectRoleProfile = function (role) {
    playSound('click');
    const analystPin = getEffectiveMasterPin();
    const applicatorPin = (tenantsIndex && window.AlfaAuth && window.AlfaAuth.isPinConfigured(tenantsIndex.applicatorPin))
        ? tenantsIndex.applicatorPin
        : null;

    if (role === 'ANALYST') {
        const proceedAnalyst = () => {
            activeRole = 'ANALYST';
            syncRoleUIElements();
            goSplash();
        };
        if (analystPin) promptPinWithExpected(analystPin, proceedAnalyst);
        else proceedAnalyst();
    } else {
        const proceedApplicator = () => {
            activeRole = 'APPLICATOR';
            isConfigMode = false;
            isReviewMode = false;
            syncRoleUIElements();
            openGrid();
        };
        if (applicatorPin) promptPinWithExpected(applicatorPin, proceedApplicator);
        else proceedApplicator();
    }
};

confirmAuth = async function () {
    const input = document.getElementById('auth-pin-input');
    const pinToMatch = expectedAuthPin || getEffectiveMasterPin();
    const ok = (window.AlfaAuth && typeof window.AlfaAuth.verifyPin === 'function')
        ? await window.AlfaAuth.verifyPin(input.value, pinToMatch)
        : (input.value === pinToMatch);

    if (ok) {
        playSound('win');
        const fn = authCallback;
        closeAuth();
        if (typeof fn === 'function') fn();
    } else {
        document.getElementById('auth-error').innerText = 'PIN Incorreto.';
        input.value = '';
        playSound('click');
        const box = document.getElementById('auth-content');
        box.classList.add('shake');
        setTimeout(() => box.classList.remove('shake'), 400);
    }
};

requestAbortGame = function () {
    const lockExit = (tenantsIndex && tenantsIndex.lockExit) || (state.settings.security.enabled && state.settings.security.lockExit);
    const activePin = getEffectiveMasterPin() || (tenantsIndex && tenantsIndex.applicatorPin) || null;
    if (lockExit && activePin && window.AlfaAuth && window.AlfaAuth.isPinConfigured(activePin)) {
        promptPinWithExpected(activePin, abortGame);
    } else {
        abortGame();
    }
};

/* Pílula de Nuvem: informativa no Aplicador, abre #modal-cloud-account no Analista */
(function patchRoleSyncForCloudPill() {
    if (typeof syncRoleUIElements === 'function' && !syncRoleUIElements._v40Patched) {
        const origSyncRole = syncRoleUIElements;
        syncRoleUIElements = function () {
            origSyncRole();
            const isApp = (activeRole === 'APPLICATOR');
            document.querySelectorAll('.cloud-sync-pill').forEach(p => {
                p.classList.toggle('readonly-pill', isApp);
            });
        };
        syncRoleUIElements._v40Patched = true;
    }
})();

/* Isolamento Multi-Conta + Validação LGPD no Switcher de Alunos */
function getVisibleStudentsForActiveAccount() {
    if (!tenantsIndex || !Array.isArray(tenantsIndex.students)) return [];
    const user = (window.AlfaAuth && window.AlfaAuth.getCurrentCloudUser) ? window.AlfaAuth.getCurrentCloudUser() : null;
    if (!user) return tenantsIndex.students;
    return tenantsIndex.students.filter(stu => !stu.cloudOwnerId || stu.cloudOwnerId === user.id);
}

renderStudentSwitcherModalList = function () {
    const listEl = document.getElementById('tenant-students-list');
    if (!listEl || !tenantsIndex) return;
    listEl.innerHTML = '';

    const visibleStudents = getVisibleStudentsForActiveAccount();
    visibleStudents.forEach(stu => {
        const isCurrent = (stu.id === tenantsIndex.activeStudentId);
        let stuAvatar = null;
        if (isCurrent) {
            stuAvatar = state.avatar;
        } else {
            try {
                const raw = localStorage.getItem('alfamts_student_' + stu.id);
                if (raw) {
                    const parsed = JSON.parse(raw);
                    stuAvatar = parsed && parsed.avatar ? parsed.avatar : null;
                }
            } catch (e) {}
        }

        const row = document.createElement('div');
        row.className = `tenant-list-item ${isCurrent ? 'active' : ''}`;
        row.onclick = () => {
            playSound('click');
            switchActiveStudent(stu.id);
            closeModals();
        };

        const left = document.createElement('div');
        left.style.cssText = 'display:flex; align-items:center; gap:10px;';

        const avBox = document.createElement('div');
        avBox.className = 'tenant-avatar-mini';
        if (window.AlfaAvatar && typeof window.AlfaAvatar.renderBadge === 'function') {
            window.AlfaAvatar.renderBadge(avBox, stuAvatar || getDefaultAvatarClone(), 'badge');
        } else {
            avBox.innerText = (stu.firstName || 'A').charAt(0);
        }

        const yearTag = stu.birthYear ? ` • ${stu.birthYear}` : '';
        const labelWrap = document.createElement('div');
        labelWrap.style.textAlign = 'left';
        labelWrap.innerHTML = `
            <strong style="display:block; font-size:0.98rem; color:var(--text);">${stu.firstName}</strong>
            <span style="font-size:0.74rem; color:var(--text-light); font-weight:600;">Perfil do Aluno${yearTag}</span>
        `;

        left.appendChild(avBox);
        left.appendChild(labelWrap);

        const right = document.createElement('div');
        right.style.cssText = 'display:flex; align-items:center; gap:8px;';
        if (isCurrent) right.innerHTML += `<span class="meta-chip" style="background:var(--primary); color:#fff;">Ativo</span>`;

        if (activeRole === 'ANALYST' && visibleStudents.length > 1) {
            const delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.className = 'btn-icon-del';
            delBtn.title = 'Excluir Definitivamente (LGPD)';
            delBtn.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`;
            delBtn.onclick = (e) => {
                e.stopPropagation();
                playSound('click');
                if (typeof requestDefinitiveStudentDeletion === 'function') {
                    requestDefinitiveStudentDeletion(stu.id);
                } else {
                    deleteStudentTenant(stu.id);
                }
            };
            right.appendChild(delBtn);
        }

        row.appendChild(left);
        row.appendChild(right);
        listEl.appendChild(row);
    });

    const birthInp = document.getElementById('new-tenant-birth-year');
    const consentChk = document.getElementById('new-tenant-lgpd-consent');
    if (birthInp) birthInp.value = '';
    if (consentChk) consentChk.checked = false;
};

handleAddStudentFromModal = function () {
    const inp = document.getElementById('new-tenant-name-input');
    const yearInp = document.getElementById('new-tenant-birth-year');
    const consentChk = document.getElementById('new-tenant-lgpd-consent');
    const routeInp = document.getElementById('new-tenant-route-input');

    const chosenRoute = routeInp ? routeInp.value : '';
    if (chosenRoute !== 'EQUIVALENCIA' && chosenRoute !== 'FONICA') {
        customAlert('Rota Obrigatória', 'Selecione a Rota de Entrada (Equivalência ou Fônica Sistemática) antes de criar o perfil.');
        return;
    }

    const isCloud = !!(window.AlfaAuth && window.AlfaAuth.isAuthenticatedCloud());
    const lgpdRes = (window.AlfaAuth && typeof window.AlfaAuth.validateStudentLGPDInput === 'function')
        ? window.AlfaAuth.validateStudentLGPDInput({
            firstName: inp ? inp.value : '',
            birthYear: yearInp ? yearInp.value : '',
            lgpdConsentAccepted: !!(consentChk && consentChk.checked),
            cloudSyncEnabled: isCloud
        })
        : { ok: true, firstName: String(inp ? inp.value : '').trim().split(/\s+/)[0].toUpperCase(), birthYear: null, lgpdConsent: { accepted: false, timestamp: null, policyVersion: '1.0' } };

    if (!lgpdRes.ok) {
        customAlert('Validação LGPD', lgpdRes.error);
        return;
    }

    const user = (window.AlfaAuth && window.AlfaAuth.getCurrentCloudUser) ? window.AlfaAuth.getCurrentCloudUser() : null;
    const newId = 'stu_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
    const fresh = createFreshStudentState(lgpdRes.firstName, chosenRoute);
    fresh.birthYear = lgpdRes.birthYear;
    fresh.lgpdConsent = lgpdRes.lgpdConsent;
    fresh.settings.themeColor = state.settings.themeColor || '#1CB0F6';

    tenantsIndex.students.push({
        id: newId,
        firstName: lgpdRes.firstName,
        birthYear: lgpdRes.birthYear,
        entryRoute: chosenRoute,
        cloudOwnerId: user ? user.id : null,
        createdAt: new Date().toLocaleDateString('pt-BR')
    });
    localStorage.setItem('alfamts_student_' + newId, JSON.stringify(fresh));
    switchActiveStudent(newId);

    if (window.AlfaSync && typeof window.AlfaSync.enqueueSyncItem === 'function') {
        window.AlfaSync.enqueueSyncItem('STUDENT', newId, {
            first_name: fresh.student,
            birth_year: fresh.birthYear,
            entry_route: fresh.entryRoute,
            lgpd_consent: fresh.lgpdConsent,
            state_snapshot: fresh
        });
    }

    playSound('win');
    if (inp) inp.value = '';
    if (yearInp) yearInp.value = '';
    if (consentChk) consentChk.checked = false;
    closeModals();
};

/* Patch de openSettings / saveSettings para Nuvem, Auto Pré-Teste e PINs em Hash */
(function patchSettingsForV40() {
    if (typeof openSettings === 'function' && !openSettings._v40Patched) {
        const origOpenSettings = openSettings;
        openSettings = function () {
            origOpenSettings();
            const elAutoProbe = document.getElementById('set-auto-entry-probe');
            if (elAutoProbe) elAutoProbe.checked = state.settings.autoEntryProbe !== false;

            const user = (window.AlfaAuth && window.AlfaAuth.getCurrentCloudUser) ? window.AlfaAuth.getCurrentCloudUser() : null;
            const stLbl = document.getElementById('set-cloud-status-label');
            const emLbl = document.getElementById('set-cloud-email-label');
            if (stLbl) stLbl.innerText = user ? 'Conectado à Nuvem' : 'Modo Offline Local';
            if (emLbl) emLbl.innerText = user ? (user.email || user.id) : 'Nenhuma conta Google conectada';

            const elAnalystPin = document.getElementById('set-analyst-pin');
            const elApplicatorPin = document.getElementById('set-applicator-pin');
            const elSecEnable = document.getElementById('set-sec-enable');
            const hasAnalyst = !!(window.AlfaAuth && window.AlfaAuth.isPinConfigured(tenantsIndex && tenantsIndex.analystPin));
            const hasApplicator = !!(window.AlfaAuth && window.AlfaAuth.isPinConfigured(tenantsIndex && tenantsIndex.applicatorPin));
            if (elAnalystPin) {
                elAnalystPin.value = '';
                elAnalystPin.placeholder = hasAnalyst ? 'Configurado (digite para alterar)' : '****';
            }
            if (elApplicatorPin) {
                elApplicatorPin.value = '';
                elApplicatorPin.placeholder = hasApplicator ? 'Configurado (digite para alterar)' : 'Opcional';
            }
            if (elSecEnable) elSecEnable.checked = (hasAnalyst || hasApplicator);
            togglePasswordField();
        };
        openSettings._v40Patched = true;
    }

    if (typeof saveSettings === 'function' && !saveSettings._v40Patched) {
        const origSaveSettings = saveSettings;
        saveSettings = async function () {
            const elAnalystPin = document.getElementById('set-analyst-pin');
            const elApplicatorPin = document.getElementById('set-applicator-pin');
            const elSecEnable = document.getElementById('set-sec-enable');
            const isSecChecked = !!(elSecEnable && elSecEnable.checked);

            const prevAnalystHash = (tenantsIndex && window.AlfaAuth && window.AlfaAuth.isPinConfigured(tenantsIndex.analystPin))
                ? tenantsIndex.analystPin
                : null;
            const prevApplicatorHash = (tenantsIndex && window.AlfaAuth && window.AlfaAuth.isPinConfigured(tenantsIndex.applicatorPin))
                ? tenantsIndex.applicatorPin
                : null;

            const typedAnalyst = elAnalystPin ? elAnalystPin.value.trim() : '';
            const typedApplicator = elApplicatorPin ? elApplicatorPin.value.trim() : '';

            let finalAnalystPin = '';
            let finalApplicatorPin = '';

            if (isSecChecked) {
                if (!typedAnalyst && !prevAnalystHash && !typedApplicator && !prevApplicatorHash) {
                    customAlert('PIN Obrigatório', 'Informe o código PIN do Analista para ativar a proteção por senha.');
                    return;
                }
                finalAnalystPin = typedAnalyst ? await window.AlfaAuth.hashPin(typedAnalyst) : (prevAnalystHash || '');
                finalApplicatorPin = typedApplicator ? await window.AlfaAuth.hashPin(typedApplicator) : (prevApplicatorHash || '');
            }

            const elAutoProbe = document.getElementById('set-auto-entry-probe');
            if (elAutoProbe) state.settings.autoEntryProbe = !!elAutoProbe.checked;

            if (isSecChecked && !typedAnalyst && elAnalystPin && prevAnalystHash) elAnalystPin.value = '__KEEP__';
            origSaveSettings();
            if (elAnalystPin && elAnalystPin.value === '__KEEP__') elAnalystPin.value = '';

            const lockExit = document.getElementById('set-kiosk-exit') ? document.getElementById('set-kiosk-exit').checked : false;
            state.settings.security = {
                enabled: !!(finalAnalystPin || finalApplicatorPin),
                pin: finalAnalystPin,
                analystPin: finalAnalystPin,
                applicatorPin: finalApplicatorPin,
                lockExit
            };
            if (tenantsIndex) {
                tenantsIndex.analystPin = finalAnalystPin;
                tenantsIndex.applicatorPin = finalApplicatorPin;
                tenantsIndex.lockExit = lockExit;
            }
            saveState();

            if (window.AlfaSync && typeof window.AlfaSync.enqueueSyncItem === 'function' && tenantsIndex && tenantsIndex.activeStudentId) {
                window.AlfaSync.enqueueSyncItem('STUDENT', tenantsIndex.activeStudentId, {
                    first_name: state.student,
                    birth_year: state.birthYear || null,
                    entry_route: state.entryRoute || 'FONICA',
                    lgpd_consent: state.lgpdConsent || { accepted: false, timestamp: null, policyVersion: '1.0' },
                    state_snapshot: state
                });
            }
        };
        saveSettings._v40Patched = true;
    }
})();


/* ----------------------------------------------------------------------------
   20.6 BOOT UNIFICADO v4.0.0 (MIGRAÇÃO PIN -> OAUTH CALLBACK -> PRÉ-CACHE)
   ---------------------------------------------------------------------------- */
window.onload = async function () {
    setupBackdropClosing();
    setupDockSafetyLock();

    if (window.AlfaAuth && typeof window.AlfaAuth.migrateLegacyPinsToHash === 'function') {
        const migrated = await window.AlfaAuth.migrateLegacyPinsToHash(tenantsIndex, state);
        if (migrated) saveState();
    }

    await loadAllCustomImagesIntoCache();
    await loadRepoWordsCatalog();
    await loadArcadeManifest();
    applyTheme();
    applyAccessibilityPreferences();

    if (state.settings.timer && state.settings.timer.enabled && !state.session.expired && state.session.endTime) {
        if (!timerInterval) timerInterval = setInterval(checkTimer, 1000);
        checkTimer();
    }
    updateLobbyButton();

    const oauthRes = (window.AlfaAuth && typeof window.AlfaAuth.handleOAuthCallbackOnBoot === 'function')
        ? await window.AlfaAuth.handleOAuthCallbackOnBoot()
        : { handled: false, ok: true };

    const enterAppAfterSplash = async () => {
        dismissSplashScreen(true);

        if (window.AlfaSync && typeof window.AlfaSync.updateSyncStatusUI === 'function') {
            await window.AlfaSync.updateSyncStatusUI();
        }

        const isCloud = !!(window.AlfaAuth && window.AlfaAuth.isAuthenticatedCloud());
        const isLocal = !!(window.AlfaAuth && window.AlfaAuth.isLocalModeChosen());

        if (isCloud) {
            openGatekeeper();
            if (navigator.onLine && window.AlfaSync && typeof window.AlfaSync.flushSyncQueue === 'function') {
                window.AlfaSync.flushSyncQueue({ silent: true });
            }
        } else if (isLocal) {
            openGatekeeper();
        } else {
            openCloudAccessScreen();
        }

        if (oauthRes && oauthRes.handled && !oauthRes.ok && oauthRes.error) {
            setTimeout(() => customAlert('Autenticação Google', oauthRes.error), 250);
        }
    };

    runFullOfflinePrecache(enterAppAfterSplash);
};

/* ============================================================================
   21. SUPER PATCH v4.0.0 — BLOCO B (FINAL)
   E4_1..E4_6 NO PALAVRARIO_ENGINE • DOMÍNIO PRÉVIO • REPETIR • SYNC HOOKS
   GESTÃO CONTA GOOGLE (#modal-cloud-account) • GOOGLE SHEETS • DIREITOS LGPD
   ============================================================================ */
const ORTHO_PALAVRARIO_IDS = ['E4_1', 'E4_2', 'E4_3', 'E4_4', 'E4_5', 'E4_6'];
let lastFinishedSessionMeta = null;
let sheetsImportTargetMode = 'STUDIO'; // 'STUDIO' | 'EDITOR'

function isPalavrarioEngineModule(modId) {
    const id = String(modId || '');
    if (id.startsWith('PAL_') || ORTHO_PALAVRARIO_IDS.includes(id)) return true;
    const eMod = getEffectiveEidosModules().find(m => m.id === id);
    return !!(eMod && eMod.engine === 'PALAVRARIO_ENGINE');
}

/* ----------------------------------------------------------------------------
   21.1 MIGRAÇÃO DE E4_1..E4_6 PARA PALAVRARIO_ENGINE (CICLO COMPLETO)
   ---------------------------------------------------------------------------- */
(function patchPalavrarioEngineForOrthoModules() {
    if (typeof getDefaultStagesForModule === 'function' && !getDefaultStagesForModule._v40Patched) {
        const origDefStages = getDefaultStagesForModule;
        getDefaultStagesForModule = function (modId) {
            if (isPalavrarioEngineModule(modId)) {
                return { c1: true, c2: true, c3: true, c4: false, c5: false, c6: false };
            }
            return origDefStages(modId);
        };
        getDefaultStagesForModule._v40Patched = true;
    }

    if (typeof getTaskCapabilities === 'function' && !getTaskCapabilities._v40OrthoPatched) {
        const origCap = getTaskCapabilities;
        getTaskCapabilities = function (modId) {
            if (ORTHO_PALAVRARIO_IDS.includes(String(modId || ''))) {
                return {
                    canEditStimuli: true,
                    canChangeFont: true,
                    canColorCV: false,
                    canSylBox: false,
                    canChangeOpts: true,
                    canUseDMTS: false,
                    canUseProbeMode: true,
                    cyclesLabels: [
                        { key: 'c1', label: 'Etapa 1: Pareamento Composto (BC → C)' },
                        { key: 'c2', label: 'Etapa 2: Construção por Sílabas (CRMTS)' },
                        { key: 'c3', label: 'Etapa 3: Desmame para Texto Preto (3x3)' },
                        { key: 'c4', label: 'Opcional 4: Leitura de Palavra Inédita' },
                        { key: 'c5', label: 'Opcional 5: Leitura de Pseudopalavra' },
                        { key: 'c6', label: 'Opcional 6: Palavra em Frase Contextualizada' }
                    ]
                };
            }
            return origCap(modId);
        };
        getTaskCapabilities._v40OrthoPatched = true;
    }
})();

startPalavrarioDrawer = function (drawerId, forcePreTest = false) {
    const palDrawer = getEffectivePalavrarioDrawers().find(d => d.id === drawerId);
    const eidosMod = getEffectiveEidosModules().find(m => m.id === drawerId);
    const descriptor = palDrawer || eidosMod;
    if (!descriptor || !ensureSessionTimerStarted()) return;

    const autoPreTest = forcePreTest || shouldAutoStartPreTestChain(drawerId);
    const inProbe = autoPreTest || isModuleInProbeMode(drawerId);
    const activeVar = getActiveVariationForModule(drawerId);
    const activeGearId = getActiveSyllabaryGearId();

    let rawItems = getModuleVariationItems(drawerId, activeVar);
    if (!Array.isArray(rawItems) || rawItems.length === 0) {
        rawItems = getPhasePool(drawerId, activeVar) || [];
    }
    const words = shuffleArray(rawItems).slice(0, 6);
    if (words.length === 0) return;

    const groups3x3 = [words.slice(0, 3), words.slice(3, 6)].filter(g => g.length > 0);
    const activeCycles = autoPreTest
        ? [5]
        : (inProbe ? [3, 4, 5, 6] : filterCyclesByTaskConfig(drawerId, [1, 2, 3, 4, 5, 6]));
    const firstCycle = activeCycles[0];

    let initialTrials = groups3x3;
    if (!inProbe && firstCycle === 2) initialTrials = [...words];
    else if (!inProbe && firstCycle >= 4) initialTrials = buildE31StepTrials(firstCycle, words, activeGearId);

    undoSnapshot = null;
    session = {
        phase: drawerId,
        eidosMod: {
            id: drawerId,
            code: descriptor.code || 'PAL',
            axis: descriptor.axis || 'EIXO_PALAVRAS',
            title: descriptor.title,
            desc: descriptor.desc || '',
            engine: 'PALAVRARIO_ENGINE',
            subType: inProbe ? 'EQUIV_4STEPS_MM' : 'PALAVRARIO_TRAIN'
        },
        activeVar,
        activeGear: activeGearId,
        isProbeMode: inProbe,
        oneShotProbe: false,
        isFastTrackEntryProbe: autoPreTest,
        isPreTestChain: autoPreTest,
        preTestErrorsCount: 0,
        probeGateFailed: false,
        isStructuredSyllabary: false,
        isPalavrarioDrawer: true,
        isPhonemeCheckpoint: false,
        inWarmup: false,
        warmupQueue: [],
        warmupIdx: 0,
        activeReinforcementSchedule: 'BLOCK',
        consecIndepForToken: 0,
        nextVrTarget: 3,
        scheduleTokensEarned: 0,
        crmtsStepStats: { 1: { i: 0, t: 0 }, 2: { i: 0, t: 0 }, 3: { i: 0, t: 0 }, 4: { i: 0, t: 0 }, 5: { i: 0, t: 0 }, 6: { i: 0, t: 0 } },
        sylData: { words, groups: groups3x3 },
        phonData: null,
        pool: [...words],
        trials: initialTrials,
        activeCycles,
        currentCycleIdx: 0,
        currentCycle: firstCycle,
        isOnlyCycle3: false,
        isPreReq: false,
        currentTrialIdx: 0,
        attemptsOnCurrent: 0,
        currentCrmtsOutcome: null,
        currentRenderedOptions: null,
        isRepeating: false,
        latencies: [],
        itemsLog: [],
        stats: inProbe
            ? resetSessionStats(activeCycles, initialTrials.length)
            : {
                c0: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
                c1: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(1) ? groups3x3.length : 0 },
                c2: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(2) ? words.length : 0 },
                c3: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(3) ? groups3x3.length : 0 },
                c4: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(4) ? 5 : 0 },
                c5: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(5) ? 5 : 0 },
                c6: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(6) ? 5 : 0 }
            }
    };
    openGame();
    renderTrial();
};

triggerCardPlay = function (id, isEidos, forceDirectPlay = false) {
    playSound('click');
    if (String(id).startsWith('FA_')) {
        startPhonologicalModelingModule(id);
    } else if (String(id).startsWith('CUST_')) {
        startCustomStudioModule(id);
    } else if (isPalavrarioEngineModule(id)) {
        startPalavrarioDrawer(id);
    } else if (isSyllabaryPivotId(id)) {
        if (typeof startSyllabaryPivot === 'function') startSyllabaryPivot(id);
    } else if (getEffectiveThematicUnits().some(t => t.id === id)) {
        if (typeof startThematicUnit === 'function') startThematicUnit(id);
    } else if (isEidos || getEffectiveEidosModules().some(m => m.id === id)) {
        startEidosModule(id);
    } else {
        startStructuredSyllabary(id);
    }
};

/* ----------------------------------------------------------------------------
   21.2 PRÉ-TESTE AUTOMÁTICO, CARIMBO "DOMÍNIO PRÉVIO" E BOTÃO "REPETIR"
   ---------------------------------------------------------------------------- */
const AUTO_PRETEST_ELIGIBLE_EIDOS = new Set([
    'E1_4', 'E1_5', 'E1_6',
    'E2_1', 'E2_2', 'E2_3', 'E2_4',
    'E4_1', 'E4_2', 'E4_3', 'E4_4', 'E4_5', 'E4_6',
    'E5_1', 'E5_2', 'E5_3', 'E5_4', 'E5_5'
]);

shouldAutoStartPreTestChain = function (modId) {
    if (!state || !state.settings || state.settings.autoEntryProbe === false) return false;
    const id = String(modId || '');
    const tCfg = getTaskConfig(id);
    if (tCfg && tCfg.forceProbeMode === 'TRAIN') return false;
    if (tCfg && tCfg.forceProbeMode === 'PROBE') return true;

    const isEligible = AUTO_PRETEST_ELIGIBLE_EIDOS.has(id)
        || isPalavrarioEngineModule(id)
        || (ALL_SYLLABARY_KEYS.includes(id) && !['VOGAIS', 'ENCONTROS'].includes(id) && !isSyllabaryPivotId(id));
    if (!isEligible) return false;

    const prog = getModuleProgress(id);
    return !isModuleMasteredStatus(prog.status) && (prog.streak || 0) === 0 && (prog.acquisitionSessions || 0) === 0;
};

runOneShotProbe = function (modId, isEidos) {
    closeTaskActionSheet();
    const tCfg = getTaskConfig(modId);
    const prevForce = tCfg.forceProbeMode;
    tCfg.forceProbeMode = 'PROBE';

    if (String(modId).startsWith('FA_')) {
        startPhonologicalModelingModule(modId, true);
    } else if (String(modId).startsWith('CUST_')) {
        startCustomStudioModule(modId);
    } else if (isPalavrarioEngineModule(modId)) {
        startPalavrarioDrawer(modId, true);
    } else if (isSyllabaryPivotId(modId)) {
        startSyllabaryPivot(modId, true);
    } else if (isEidos || getEffectiveEidosModules().some(m => m.id === modId)) {
        startEidosModule(modId, true);
    } else {
        startStructuredSyllabary(modId, true);
    }

    if (session) {
        session.oneShotProbe = true;
        session.isPreTestChain = true;
        session.isFastTrackEntryProbe = true;
    }
    tCfg.forceProbeMode = prevForce;
};

/* Patch em checkBlockMastery para: Domínio Prévio (>= crit), sessionUUID, Sync e Repetir */
(function patchMasteryAndSyncHooks() {
    if (typeof checkBlockMastery === 'function' && !checkBlockMastery._v40Patched) {
        const origCheckMastery = checkBlockMastery;
        checkBlockMastery = function () {
            const finishedPhaseId = session ? session.phase : '';
            const finishedIsEidos = !!(session && session.eidosMod);
            lastFinishedSessionMeta = { phaseId: finishedPhaseId, isEidos: finishedIsEidos };

            const wasOneShot = !!(session && session.oneShotProbe);
            const wasPreTest = !!(session && (session.isPreTestChain || session.isFastTrackEntryProbe));
            const prevLogLen = Array.isArray(state.log) ? state.log.length : 0;

            origCheckMastery();

            const newLogEntry = (Array.isArray(state.log) && state.log.length > prevLogLen)
                ? state.log[state.log.length - 1]
                : null;

            // Garante carimbo 'Domínio Prévio' (mastered_pretest) na Sondagem Avulsa e Pré-Teste >= crit
            if (newLogEntry && (wasOneShot || wasPreTest)) {
                const crit = newLogEntry.crit || state.settings.crit || 90;
                const passedGate = !session.probeGateFailed;
                if (newLogEntry.acc >= crit && passedGate) {
                    const prog = getModuleProgress(finishedPhaseId);
                    prog.status = 'mastered_pretest';
                    prog.masteryOrigin = 'mastered_pretest';
                    prog.baselineAcc = newLogEntry.acc;
                    prog.mode = 'PROBE';
                    prog.maintenanceDue = false;
                    prog.lastDate = new Date().toLocaleDateString('pt-BR');
                    if (!state.manualProgressionOverride) unlockNextInSequence(finishedPhaseId);

                    newLogEntry.status = 'Domínio Prévio';
                    newLogEntry.streak = 'Pré-teste';
                    saveState();

                    // Atualiza badge no modal de resultado já aberto
                    const banner = document.getElementById('result-streak-banner');
                    const desc = document.getElementById('result-desc');
                    if (desc) desc.innerText = 'Domínio prévio confirmado! Próximo módulo liberado.';
                    if (banner && !banner.querySelector('.status-badge-pretest')) {
                        banner.innerHTML = `<span class="status-badge-pretest" style="font-size:0.86rem; padding:6px 14px;">Domínio Prévio (${newLogEntry.acc}% na Sondagem)</span>` + banner.innerHTML;
                    }
                }
            }

            // Anexa sessionUUID append-only e enfileira na sync_queue (IndexedDB)
            if (newLogEntry && window.AlfaSync) {
                if (!newLogEntry.sessionUUID) {
                    newLogEntry.sessionUUID = window.AlfaSync.generateSessionUUID();
                }
                saveState();

                const activeStuId = (tenantsIndex && tenantsIndex.activeStudentId) ? tenantsIndex.activeStudentId : null;
                if (activeStuId) {
                    window.AlfaSync.enqueueSyncItem('SESSION_LOG', newLogEntry.sessionUUID, {
                        session_uuid: newLogEntry.sessionUUID,
                        student_id: activeStuId,
                        module_id: newLogEntry.modId || finishedPhaseId,
                        session_date: newLogEntry.d,
                        payload: newLogEntry
                    });
                    window.AlfaSync.enqueueSyncItem('STUDENT', activeStuId, {
                        first_name: state.student,
                        birth_year: state.birthYear || null,
                        entry_route: state.entryRoute || 'FONICA',
                        lgpd_consent: state.lgpdConsent || { accepted: false, timestamp: null, policyVersion: '1.0' },
                        state_snapshot: state
                    });
                }
            }
        };
        checkBlockMastery._v40Patched = true;
    }

    // Hook da Fila PEI -> sync_queue
    if (typeof saveDailyQueueChanges === 'function' && !saveDailyQueueChanges._v40Patched) {
        const origSaveDQ = saveDailyQueueChanges;
        saveDailyQueueChanges = function () {
            origSaveDQ();
            const activeStuId = (tenantsIndex && tenantsIndex.activeStudentId) ? tenantsIndex.activeStudentId : null;
            if (activeStuId && window.AlfaSync) {
                window.AlfaSync.enqueueSyncItem('PEI_QUEUE', activeStuId, {
                    student_id: activeStuId,
                    queue_ids: Array.isArray(state.dailyQueue) ? [...state.dailyQueue] : []
                });
            }
        };
        saveDailyQueueChanges._v40Patched = true;
    }

    if (typeof toggleModuleInDailyQueue === 'function' && !toggleModuleInDailyQueue._v40Patched) {
        const origToggleDQ = toggleModuleInDailyQueue;
        toggleModuleInDailyQueue = function (modId) {
            const res = origToggleDQ(modId);
            const activeStuId = (tenantsIndex && tenantsIndex.activeStudentId) ? tenantsIndex.activeStudentId : null;
            if (activeStuId && window.AlfaSync) {
                window.AlfaSync.enqueueSyncItem('PEI_QUEUE', activeStuId, {
                    student_id: activeStuId,
                    queue_ids: Array.isArray(state.dailyQueue) ? [...state.dailyQueue] : []
                });
            }
            return res;
        };
        toggleModuleInDailyQueue._v40Patched = true;
    }

    // Hook de upload de figuras WebP -> sync_queue
    if (typeof saveCustomImageToIndexedDB === 'function' && !saveCustomImageToIndexedDB._v40Patched) {
        const origSaveImg = saveCustomImageToIndexedDB;
        saveCustomImageToIndexedDB = async function (record) {
            const saved = await origSaveImg(record);
            const activeStuId = (tenantsIndex && tenantsIndex.activeStudentId) ? tenantsIndex.activeStudentId : null;
            if (activeStuId && record && record.id && record.dataUrl && window.AlfaSync) {
                window.AlfaSync.enqueueSyncItem('MEDIA_WEBP', record.id, {
                    studentId: activeStuId,
                    imgId: record.id,
                    dataUrl: record.dataUrl
                });
            }
            return saved;
        };
        saveCustomImageToIndexedDB._v40Patched = true;
    }
})();

/* Botão Repetir corrigido para TODOS os tipos de tarefa (Eidos, Silabário, Pivôs, E4_*, Temas, Oficina) */
repeatLesson = function () {
    const resModal = document.getElementById('modal-result');
    if (resModal) resModal.style.display = 'none';
    const meta = lastFinishedSessionMeta || { phaseId: session.phase, isEidos: !!session.eidosMod };
    if (!meta || !meta.phaseId) {
        openGrid();
        return;
    }
    triggerCardPlay(meta.phaseId, meta.isEidos, true);
};

/* ----------------------------------------------------------------------------
   21.3 GESTÃO DA CONTA GOOGLE (#modal-cloud-account)
   ---------------------------------------------------------------------------- */
function handleCloudSyncPillClick() {
    if (activeRole === 'APPLICATOR') return; // Apenas informativa no Aplicador
    playSound('click');
    openCloudAccountModal();
}

async function openCloudAccountModal() {
    const modal = document.getElementById('modal-cloud-account');
    if (!modal) return;

    const user = (window.AlfaAuth && window.AlfaAuth.getCurrentCloudUser) ? window.AlfaAuth.getCurrentCloudUser() : null;
    const isAuth = !!user;
    const pending = (window.AlfaSync && window.AlfaSync.getPendingCount) ? await window.AlfaSync.getPendingCount() : 0;

    const emailEl = document.getElementById('cloud-account-email');
    const pendEl = document.getElementById('cloud-account-pending-count');
    const btnSync = document.getElementById('btn-cloud-sync-now');
    const btnSwitch = document.getElementById('btn-cloud-switch-google');
    const btnSignout = document.getElementById('btn-cloud-signout');

    if (emailEl) emailEl.innerText = isAuth ? (user.email || user.id) : 'Modo Offline Local (Sem conta conectada)';
    if (pendEl) pendEl.innerText = String(pending);

    if (btnSync) {
        btnSync.style.display = isAuth ? 'inline-flex' : 'none';
        btnSync.disabled = !navigator.onLine;
    }
    if (btnSwitch) {
        btnSwitch.innerHTML = isAuth
            ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg> Trocar Conta Google`
            : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg> Conectar com Google`;
    }
    if (btnSignout) {
        btnSignout.style.display = isAuth ? 'inline-flex' : 'none';
    }

    modal.style.display = 'flex';
}

async function handleManualCloudSync() {
    playSound('click');
    if (!window.AlfaSync) return;
    const btn = document.getElementById('btn-cloud-sync-now');
    if (btn) btn.disabled = true;
    const res = await window.AlfaSync.flushSyncQueue({ silent: false });
    if (btn) btn.disabled = false;
    await openCloudAccountModal();

    if (res && res.ok) {
        playSound('win');
        customAlert('Sincronização Concluída', `${res.syncedCount || 0} registro(s) enviado(s) com segurança para a nuvem.`);
    } else if (res && res.reason === 'OFFLINE') {
        customAlert('Sem Conexão', 'Os dados permanecem salvos localmente e serão enviados automaticamente assim que a internet voltar.');
    }
}

async function handleSwitchGoogleAccount() {
    playSound('click');
    closeModals();
    if (!window.AlfaAuth) return;
    if (window.AlfaAuth.isAuthenticatedCloud()) {
        await window.AlfaAuth.switchGoogleAccount();
    } else {
        await handleCloudGoogleSignInClick();
    }
}

async function handleSignOutCloud() {
    playSound('click');
    closeModals();
    if (!window.AlfaAuth) return;
    await window.AlfaAuth.signOutCloud();
}

/* ----------------------------------------------------------------------------
   21.4 IMPORTADOR GOOGLE SHEETS (OFICINA & EDITOR DE ESTÍMULOS)
   ---------------------------------------------------------------------------- */
function openGoogleSheetsImportModal(mode = 'STUDIO') {
    playSound('click');
    sheetsImportTargetMode = mode === 'EDITOR' ? 'EDITOR' : 'STUDIO';
    const statusEl = document.getElementById('sheets-import-status');
    if (statusEl) statusEl.innerText = '';
    const modal = document.getElementById('modal-sheets-import');
    if (modal) modal.style.display = 'flex';
}

async function confirmGoogleSheetsImport() {
    const urlInp = document.getElementById('sheets-url-input');
    const rangeInp = document.getElementById('sheets-range-input');
    const statusEl = document.getElementById('sheets-import-status');
    if (!window.AlfaSync) return;

    if (statusEl) statusEl.innerText = 'Lendo planilha...';
    const res = await window.AlfaSync.importStimuliFromGoogleSheet(
        urlInp ? urlInp.value : '',
        rangeInp ? rangeInp.value : 'A1:B30'
    );

    if (!res.ok) {
        if (statusEl) statusEl.innerText = res.error || 'Falha ao importar.';
        if (res.needsReauth) {
            customAlert(
                'Reconectar Google',
                'Para ler planilhas do Google Sheets, conecte ou renove sua sessão Google. Seus dados locais não serão apagados.',
                () => handleCloudGoogleSignInClick(),
                true
            );
        }
        return;
    }

    if (sheetsImportTargetMode === 'STUDIO') {
        const tgInp = document.getElementById('studio-targets-input');
        if (tgInp) {
            const existing = tgInp.value.split(',').map(s => s.trim().toUpperCase()).filter(Boolean);
            const merged = [...new Set([...existing, ...res.items])];
            tgInp.value = merged.join(', ');
            renderStudioTargetsMediaChips();
        }
    } else if (editorSession && editorSession.hasEditableStimuli) {
        const curList = editorSession.tempMap[editorSession.activeVarKey] || [];
        const meta = (typeof DEFAULT_MODULE_VARIATIONS !== 'undefined' && DEFAULT_MODULE_VARIATIONS[editorSession.modId])
            ? DEFAULT_MODULE_VARIATIONS[editorSession.modId]
            : { min: 3, max: 20 };
        const merged = [...new Set([...curList, ...res.items])].slice(0, meta.max);
        editorSession.tempMap[editorSession.activeVarKey] = merged;
        renderStimuliEditorUI();
    }

    playSound('win');
    closeModals();
    customAlert('Estímulos Importados', `${res.items.length} estímulo(s) carregado(s) do Google Sheets.`);
}

/* ----------------------------------------------------------------------------
   21.5 DIREITOS DO TITULAR LGPD (PORTABILIDADE & EXCLUSÃO DEFINITIVA)
   ---------------------------------------------------------------------------- */
function handleExportPortabilityClick() {
    closeModals();
    playSound('click');
    if (!window.AlfaSync || typeof window.AlfaSync.exportStudentPortabilityPackage !== 'function') {
        exportStudentProfileJSON();
        return;
    }
    const activeId = (tenantsIndex && tenantsIndex.activeStudentId) ? tenantsIndex.activeStudentId : null;
    const res = window.AlfaSync.exportStudentPortabilityPackage(activeId);
    if (!res || !res.ok) {
        customAlert('Erro na Portabilidade', (res && res.error) || 'Não foi possível gerar o pacote.');
        return;
    }
    if (res.fallbackModal) {
        document.getElementById('report-modal-title').innerText = 'Portabilidade LGPD (.json)';
        document.getElementById('report-modal-desc').innerText = 'Copie o pacote completo abaixo:';
        document.getElementById('json-output').value = res.jsonStr;
        document.getElementById('modal-report').style.display = 'flex';
    } else {
        playSound('win');
    }
}

function requestDefinitiveStudentDeletion(targetStudentId = null) {
    if (activeRole === 'APPLICATOR') {
        customAlert('Acesso Restrito', 'Apenas o Analista Titular pode excluir perfis definitivamente.');
        return;
    }
    const stuId = targetStudentId || (tenantsIndex && tenantsIndex.activeStudentId);
    if (!stuId || !tenantsIndex) return;
    const meta = tenantsIndex.students.find(s => s.id === stuId);
    const stuName = meta ? meta.firstName : getActiveFirstName();

    closeModals();
    customAlert(
        `Excluir "${stuName}" Definitivamente?`,
        'Esta ação apaga todo o histórico, imagens associadas e dados sincronizados deste aluno (LGPD Art. 18, VI).',
        () => {
            customAlert(
                'Confirmação Final (Irreversível)',
                `Confirma a eliminação definitiva e irreversível de todos os dados de "${stuName}" neste dispositivo e na nuvem?`,
                async () => {
                    const receipt = (window.AlfaSync && typeof window.AlfaSync.deleteStudentDefinitively === 'function')
                        ? await window.AlfaSync.deleteStudentDefinitively(stuId)
                        : { ok: true, firstName: stuName, deletedAt: new Date().toLocaleString('pt-BR'), cloudDeleted: false, receiptCode: 'DEL-LOCAL' };

                    tenantsIndex.students = tenantsIndex.students.filter(s => s.id !== stuId);
                    if (tenantsIndex.students.length === 0) {
                        const fallbackId = 'stu_' + Date.now();
                        const fresh = createFreshStudentState('ALUNO', 'FONICA');
                        tenantsIndex.students.push({ id: fallbackId, firstName: 'ALUNO', entryRoute: 'FONICA', cloudOwnerId: null, createdAt: new Date().toLocaleDateString('pt-BR') });
                        localStorage.setItem('alfamts_student_' + fallbackId, JSON.stringify(fresh));
                        tenantsIndex.activeStudentId = fallbackId;
                    }
                    if (tenantsIndex.activeStudentId === stuId || !tenantsIndex.students.some(s => s.id === tenantsIndex.activeStudentId)) {
                        switchActiveStudent(tenantsIndex.students[0].id);
                    } else {
                        localStorage.setItem('alfamts_tenants_index', JSON.stringify(tenantsIndex));
                    }

                    playSound('win');
                    customAlert(
                        'Comprovante de Exclusão (LGPD)',
                        `Perfil "${receipt.firstName}" excluído definitivamente.\nProtocolo: ${receipt.receiptCode}\nData/Hora: ${receipt.deletedAt}\nEscopo: Armazenamento local${receipt.cloudDeleted ? ' + Nuvem (Supabase DB & Storage)' : ' (Modo Offline)'}.`
                    );
                },
                true
            );
        },
        true
    );
}

/* ============================================================================
   22. PACOTES 1 + 2 CONSOLIDADOS (v4.2.0)
   CAMILA_CYCLE_ENGINE (6 ITENS EM BLOCOS DE 3) • SIL_W_G1..G4 • VOGAL VERMELHA
   PLAYER DE TIRAS .WEBP (2-4 QUADROS, QUADRO 1 CONGELADO, PLAY SVG MÁX. 3x)
   ============================================================================ */
const REMOVED_LEGACY_IDS_V41 = new Set([
    'PAL_1', 'PAL_2', 'PAL_3', 'PAL_4', 'PAL_5', 'PAL_6', 'PAL_7', 'PAL_8',
    'E1_6', 'EX_FIG_WORD', 'E3_1', 'E3_2',
    'E2_1', 'E2_2', 'E2_3', 'E2_4'
]);

const LEGACY_TO_V41_MIGRATION_MAP = {
    'PAL_1': 'CAM_1', 'PAL_2': 'CAM_2', 'PAL_3': 'CAM_3', 'PAL_4': 'CAM_4',
    'PAL_5': 'CAM_5', 'PAL_6': 'CAM_6', 'PAL_7': 'E4_3',  'PAL_8': 'E4_4',
    'E1_6': 'CAM_1',  'EX_FIG_WORD': 'CAM_1',
    'E3_1': 'SIL_W_G1', 'E3_2': 'SIL_W_G1',
    'E2_1': 'ENCONTROS', 'E2_2': 'T', 'E2_3': 'P', 'E2_4': 'T'
};

const VERB_PLAY_SVG = `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>`;

function isCamilaCycleModule(modId) {
    const id = String(modId || '');
    const mod = getEffectiveEidosModules().find(m => m.id === id);
    return !!(mod && mod.engine === 'CAMILA_CYCLE_ENGINE');
}

function isSilWordTrainModule(modId) {
    const id = String(modId || '');
    const mod = getEffectiveEidosModules().find(m => m.id === id);
    return !!(mod && mod.engine === 'SIL_WORD_TRAIN');
}

/* 22.1 Saneamento de saves legados */
function sanitizeStateForV41(st) {
    if (!st || typeof st !== 'object') return;

    if (Array.isArray(st.dailyQueue)) {
        const migratedQueue = [];
        st.dailyQueue.forEach(id => {
            const mapped = REMOVED_LEGACY_IDS_V41.has(id) ? LEGACY_TO_V41_MIGRATION_MAP[id] : id;
            if (mapped && !migratedQueue.includes(mapped)) migratedQueue.push(mapped);
        });
        st.dailyQueue = migratedQueue.slice(0, 5);
    }

    if (Array.isArray(st.unlocked)) {
        const nextUnlocked = new Set();
        st.unlocked.forEach(id => {
            if (REMOVED_LEGACY_IDS_V41.has(id)) {
                const mapped = LEGACY_TO_V41_MIGRATION_MAP[id];
                if (mapped) nextUnlocked.add(mapped);
            } else {
                nextUnlocked.add(id);
            }
        });
        nextUnlocked.add('CAM_1');
        st.unlocked = Array.from(nextUnlocked);
    }

    if (st.moduleProgress && typeof st.moduleProgress === 'object') {
        Object.keys(st.moduleProgress).forEach(k => {
            const p = st.moduleProgress[k];
            if (p && typeof p.prereqMastered !== 'boolean') {
                p.prereqMastered = false;
            }
        });
    }
}

(function installV41StateMigrationHook() {
    if (typeof normalizeStudentState === 'function' && !normalizeStudentState._v41Patched) {
        const origNorm = normalizeStudentState;
        normalizeStudentState = function (st) {
            origNorm(st);
            sanitizeStateForV41(st);
        };
        normalizeStudentState._v41Patched = true;
    }
    if (state) {
        sanitizeStateForV41(state);
        saveState();
    }
})();

/* 22.2 Player de Tiras .webp (2 a 4 quadros • Quadro 1 congelado • Play SVG máx. 3x) */
function triggerVerbStripPlay(imgEl) {
    if (!imgEl) return;
    imgEl.classList.remove('playing');
    void imgEl.offsetWidth;
    imgEl.classList.add('playing');
}

function attachVerbStripAutoFreeze(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll('.verb-strip-img').forEach(img => {
        if (img._v42FreezeBound) return;
        img._v42FreezeBound = true;
        img.addEventListener('animationend', () => {
            img.classList.remove('playing');
        });
    });
}

function buildVerbStripHTML(word, sizePx = 96, role = 'static') {
    const cleanKey = String(word || '').replace(/-/g, '').trim().toUpperCase();
    const meta = (typeof getVerbStripMeta === 'function') ? getVerbStripMeta(cleanKey) : null;
    if (!meta) return null;

    const isModel = (role === 'model');
    const frameCount = Math.max(2, Math.min(4, Number(meta.frameCount || 4)));
    const srcUrl = (meta.dataUrl || (String(meta.stripPath || '').startsWith('data:') ? meta.stripPath : `./${meta.stripPath}`));
    const fallbackUrl = meta.fallbackStripPath ? `./${meta.fallbackStripPath}` : '';
    const isNeg = !!meta.isNegative;

    const hintBadge = isModel
        ? `<span class="verb-strip-model-hint" aria-hidden="true">${VERB_PLAY_SVG}</span>`
        : '';

    const onErrJS = fallbackUrl
        ? `if(!this.dataset.fbUsed){this.dataset.fbUsed='1';this.src='${fallbackUrl}';var x=this.parentElement.querySelector('.negation-x-overlay');if(x)x.style.display='flex';}else{this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='flex';}`
        : `this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='flex';`;

    const negOverlay = isNeg
        ? `<div class="negation-x-overlay" style="display:${fallbackUrl ? 'none' : 'flex'};">${typeof NEGATION_X_SVG !== 'undefined' ? NEGATION_X_SVG : ''}</div>`
        : '';

    return `
        <div class="verb-strip-wrap" data-verb-slug="${meta.slug}" data-verb-role="${role}">
            <div class="verb-strip-viewport ${isModel ? 'is-model-trigger' : ''}" style="--verb-strip-size:${sizePx}px;">
                <img
                    src="${srcUrl}"
                    alt="${meta.word}"
                    class="verb-strip-img frames-${frameCount}"
                    draggable="false"
                    onerror="${onErrJS}"
                >
                <div style="display:none; position:absolute; inset:0; align-items:center; justify-content:center; font-size:0.75rem; font-weight:900; color:var(--text-light); background:#F1F5F9; padding:4px; text-align:center;">${meta.word}</div>
                ${negOverlay}
                ${hintBadge}
            </div>
        </div>
    `;
}

function attachComparisonVerbPlayButton(cardEl, word, maxPlays = 3) {
    if (!cardEl) return;
    const cleanKey = String(word || '').replace(/-/g, '').trim().toUpperCase();
    const meta = (typeof getVerbStripMeta === 'function') ? getVerbStripMeta(cleanKey) : null;
    if (!meta) return;

    attachVerbStripAutoFreeze(cardEl);
    cardEl.classList.add('has-verb-play');

    let remaining = maxPlays;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'verb-strip-play-btn';
    btn.title = 'Ver ação';
    btn.innerHTML = `${VERB_PLAY_SVG}<span>${remaining}</span>`;

    const stopCardSelection = (ev) => {
        ev.stopPropagation();
        ev.preventDefault();
    };

    btn.addEventListener('pointerdown', stopCardSelection);
    btn.addEventListener('mousedown', stopCardSelection);
    btn.addEventListener('touchstart', stopCardSelection, { passive: false });
    btn.addEventListener('click', (ev) => {
        stopCardSelection(ev);
        if (remaining <= 0) return;
        remaining--;
        const img = cardEl.querySelector('.verb-strip-img');
        triggerVerbStripPlay(img);
        const countEl = btn.querySelector('span');
        if (countEl) countEl.innerText = String(remaining);
        if (remaining <= 0) {
            btn.disabled = true;
            btn.classList.add('exhausted');
        }
    });

    cardEl.appendChild(btn);
}

(function installVerbVisualHook() {
    if (typeof getWordVisualRepresentationHTML === 'function' && !getWordVisualRepresentationHTML._v42VerbPatched) {
        const origVisual = getWordVisualRepresentationHTML;
        getWordVisualRepresentationHTML = function (word, sizeRem = 3.2) {
            const meta = (typeof getVerbStripMeta === 'function') ? getVerbStripMeta(word) : null;
            if (meta) {
                const px = Math.max(68, Math.min(148, Math.round(Number(sizeRem || 3.2) * 30)));
                return buildVerbStripHTML(word, px, 'static');
            }
            return origVisual(word, sizeRem);
        };
        getWordVisualRepresentationHTML._v42VerbPatched = true;
    }
})();

/* 22.3 CAMILA_CYCLE_ENGINE (6 itens -> 2 blocos de 3 • Pré-teste, Pré-treino, Treino, Sonda) */
function getCamilaFixedWords(modId, activeVar = 1) {
    let items = getModuleVariationItems(modId, activeVar);
    if (!Array.isArray(items) || items.length === 0) {
        items = getPhasePool(modId, activeVar) || [];
    }
    return items
        .map(w => String(w || '').replace(/-/g, '').trim().toUpperCase())
        .filter(Boolean)
        .slice(0, 6);
}

function chunkIntoGroupsOfThree(words) {
    const groups = [];
    for (let i = 0; i < words.length; i += 3) {
        groups.push(words.slice(i, i + 3));
    }
    return groups;
}

function getDerangedOrder(items) {
    const arr = [...items];
    if (arr.length <= 1) return arr;
    let out = shuffleArray(arr);
    let guard = 0;
    while (out.every((w, i) => w === arr[i]) && guard < 10) {
        out = shuffleArray(arr);
        guard++;
    }
    if (out.every((w, i) => w === arr[i])) {
        out.push(out.shift());
    }
    return out;
}

function resolveNextCamilaStage(modId, forcedStage = null) {
    if (forcedStage) return forcedStage;
    const prog = getModuleProgress(modId);
    const tCfg = getTaskConfig(modId);

    if (tCfg && tCfg.forceCamilaPretrain) return 'PRETRAIN';
    if (tCfg && tCfg.forceProbeMode === 'PROBE') return 'PROBE';
    if (tCfg && tCfg.forceProbeMode === 'TRAIN') {
        return prog.prereqMastered ? 'TRAIN' : 'PRETRAIN';
    }

    if (
        state && state.settings && state.settings.autoEntryProbe !== false &&
        !isModuleMasteredStatus(prog.status) &&
        prog.baselineAcc === null &&
        (prog.acquisitionSessions || 0) === 0 &&
        !prog.prereqMastered
    ) {
        return 'PRETEST';
    }

    if (prog.mode === 'PROBE' || isModuleMasteredStatus(prog.status)) {
        return 'PROBE';
    }

    if (!prog.prereqMastered) {
        return 'PRETRAIN';
    }

    return 'TRAIN';
}

function getCamilaTrialsForCycle(stage, cycleNum, wordsList) {
    const words = Array.isArray(wordsList) ? wordsList : [];
    const groups = chunkIntoGroupsOfThree(words);

    if (stage === 'PRETEST') {
        return cycleNum === 1 ? groups.map(g => g.join(' • ')) : groups;
    }
    if (stage === 'PRETRAIN') {
        return cycleNum === 1 ? [...words] : groups;
    }
    if (stage === 'TRAIN') {
        return groups;
    }
    if (cycleNum === 1 || cycleNum === 2) return groups;
    if (cycleNum === 3) return [...words];
    return groups.map(g => g.join(' • '));
}

function startCamilaCycleModule(modId, forcedStage = null) {
    const mod = getEffectiveEidosModules().find(m => m.id === modId);
    if (!mod || !ensureSessionTimerStarted()) return;

    const stage = resolveNextCamilaStage(modId, forcedStage);
    const activeVar = getActiveVariationForModule(modId);
    const words = getCamilaFixedWords(modId, activeVar);
    if (words.length === 0) return;

    const groups = chunkIntoGroupsOfThree(words);
    const groupByWord = {};
    groups.forEach(g => g.forEach(w => { groupByWord[w] = g; }));

    const isCaa = (state.expressiveProfile === 'NAO_VOCAL_CAA');
    let activeCycles = [1, 2];
    let statsObj = resetSessionStats([1, 2], 1);

    if (stage === 'PRETEST') {
        activeCycles = isCaa ? [2] : [1, 2];
        statsObj = {
            c0: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
            c1: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(1) ? groups.length : 0 },
            c2: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(2) ? words.length : 0 },
            c3: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
            c4: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
            c5: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
            c6: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 }
        };
    } else if (stage === 'PRETRAIN' || stage === 'TRAIN') {
        activeCycles = [1, 2];
        statsObj = {
            c0: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
            c1: { indep: 0, dica: 0, erro: 0, nr: 0, total: words.length },
            c2: { indep: 0, dica: 0, erro: 0, nr: 0, total: words.length },
            c3: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
            c4: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
            c5: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
            c6: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 }
        };
    } else {
        activeCycles = isCaa ? [1, 2, 3] : [1, 2, 3, 4];
        statsObj = {
            c0: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
            c1: { indep: 0, dica: 0, erro: 0, nr: 0, total: words.length },
            c2: { indep: 0, dica: 0, erro: 0, nr: 0, total: words.length },
            c3: { indep: 0, dica: 0, erro: 0, nr: 0, total: words.length },
            c4: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(4) ? groups.length : 0 },
            c5: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
            c6: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 }
        };
    }

    const firstTrials = getCamilaTrialsForCycle(stage, activeCycles[0], words);

    undoSnapshot = null;
    session = {
        phase: modId,
        eidosMod: mod,
        camilaStage: stage,
        camilaTrio: [...words],
        camilaGroups: groups,
        camilaGroupByWord: groupByWord,
        activeVar,
        activeGear: null,
        isProbeMode: (stage === 'PRETEST' || stage === 'PROBE'),
        oneShotProbe: false,
        isFastTrackEntryProbe: (stage === 'PRETEST'),
        isPreTestChain: (stage === 'PRETEST'),
        preTestErrorsCount: 0,
        probeGateFailed: false,
        isStructuredSyllabary: false,
        isPalavrarioDrawer: false,
        isPhonemeCheckpoint: false,
        inWarmup: false,
        warmupQueue: [],
        warmupIdx: 0,
        activeReinforcementSchedule: 'BLOCK',
        consecIndepForToken: 0,
        nextVrTarget: 3,
        scheduleTokensEarned: 0,
        crmtsStepStats: null,
        sylData: null,
        phonData: null,
        pool: [...words],
        trials: firstTrials,
        activeCycles,
        currentCycleIdx: 0,
        currentCycle: activeCycles[0],
        isOnlyCycle3: false,
        isPreReq: false,
        currentTrialIdx: 0,
        attemptsOnCurrent: 0,
        currentCrmtsOutcome: null,
        currentRenderedOptions: null,
        isRepeating: false,
        latencies: [],
        itemsLog: [],
        stats: statsObj
    };
    openGame();
    renderTrial();
}

function renderCamilaMultiMTSBoard(groupWords, mode, modelArea, compArea, badge, badgeText) {
    badge.innerText = badgeText;
    modelArea.innerHTML = '';
    compArea.innerHTML = '';

    const leftOrder = Array.isArray(groupWords) ? [...groupWords] : [];
    const rightOrder = getDerangedOrder(leftOrder);
    const topoClass = getTopographicClasses();
    const isEvalStage = (session.camilaStage === 'PRETEST' || session.camilaStage === 'PROBE');
    const isColorDesmame = (mode === 'COLOR_BLACK');

    const board = document.createElement('div');
    board.className = 'multimts-board';
    board.style.cssText = 'display:grid; grid-template-columns:1fr 1fr; gap:18px; width:100%; max-width:780px; align-items:stretch;';

    const leftCol = document.createElement('div');
    leftCol.style.cssText = 'display:flex; flex-direction:column; gap:12px;';
    const rightCol = document.createElement('div');
    rightCol.style.cssText = 'display:flex; flex-direction:column; gap:12px;';

    let selectedLeft = null;
    let matchedCount = 0;
    const pairAttempts = {};
    leftOrder.forEach(w => { pairAttempts[w] = 0; });

    const renderVisualForRole = (clean, sizePx, role) => {
        const verbHtml = buildVerbStripHTML(clean, sizePx, role);
        if (verbHtml) return verbHtml;
        return getWordVisualRepresentationHTML(clean, sizePx / 30);
    };

    const renderCellContent = (word, side) => {
        const clean = String(word).replace(/-/g, '').trim().toUpperCase();
        if (mode === 'BB') return renderVisualForRole(clean, 86, side === 'LEFT' ? 'model' : 'comparison');
        if (mode === 'BCC') {
            if (side === 'LEFT') {
                return `<div style="display:flex; align-items:center; justify-content:center; gap:12px; width:100%;">${renderVisualForRole(clean, 76, 'model')}<span style="font-size:1.5rem; font-weight:900;">${formatStimulusTextHTML(clean, session.phase, false, true)}</span></div>`;
            }
            return `<span style="font-size:1.7rem; font-weight:900;">${formatStimulusTextHTML(clean, session.phase, false, true)}</span>`;
        }
        if (mode === 'BC') {
            if (side === 'LEFT') return renderVisualForRole(clean, 86, 'model');
            return `<span style="font-size:1.7rem; font-weight:900;">${formatStimulusTextHTML(clean, session.phase, false, true)}</span>`;
        }
        if (mode === 'CB') {
            if (side === 'LEFT') return `<span style="font-size:1.7rem; font-weight:900;">${formatStimulusTextHTML(clean, session.phase, false, true)}</span>`;
            return renderVisualForRole(clean, 86, 'comparison');
        }
        if (isColorDesmame) {
            if (side === 'LEFT') return `<span style="font-size:1.7rem; font-weight:900;">${formatStimulusTextHTML(clean, session.phase, true, false)}</span>`;
            return `<span style="font-size:1.7rem; font-weight:900; color:#0F172A;">${clean}</span>`;
        }
        return clean;
    };

    const leftCards = [];
    const rightCards = [];

    leftOrder.forEach(w => {
        const clean = String(w).replace(/-/g, '').trim().toUpperCase();
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `comp-card ${topoClass}`;
        card.style.cssText = 'width:100%; min-height:92px; padding:10px 14px; display:flex; align-items:center; justify-content:center;';
        card.dataset.word = clean;
        card.innerHTML = renderCellContent(clean, 'LEFT');
        attachVerbStripAutoFreeze(card);

        card.onclick = () => {
            if (blockClicks || card.dataset.matched === 'true') return;
            playSound('click');
            leftCards.forEach(c => c.classList.remove('selected-model'));
            card.classList.add('selected-model');
            selectedLeft = card;

            const stripImg = card.querySelector('.verb-strip-img');
            if (stripImg) triggerVerbStripPlay(stripImg);
        };
        leftCards.push(card);
        leftCol.appendChild(card);
    });

    rightOrder.forEach(w => {
        const clean = String(w).replace(/-/g, '').trim().toUpperCase();
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `comp-card ${topoClass}`;
        card.style.cssText = 'width:100%; min-height:92px; padding:10px 14px; display:flex; align-items:center; justify-content:center;';
        card.dataset.word = clean;
        card.innerHTML = renderCellContent(clean, 'RIGHT');

        if ((mode === 'CB' || mode === 'BB') && typeof getVerbStripMeta === 'function' && getVerbStripMeta(clean)) {
            attachComparisonVerbPlayButton(card, clean, 3);
        } else {
            attachVerbStripAutoFreeze(card);
        }

        card.onclick = () => {
            if (blockClicks || !selectedLeft || card.dataset.matched === 'true') return;
            const targetWord = selectedLeft.dataset.word;
            const cat = getCurrentStatCat();
            const isMatch = (targetWord === clean);

            if (isMatch) {
                playSound('win');
                selectedLeft.dataset.matched = 'true';
                card.dataset.matched = 'true';
                selectedLeft.classList.remove('selected-model');
                selectedLeft.classList.add('feedback-correct');
                card.classList.add('feedback-correct');
                selectedLeft.style.opacity = '0.45';
                card.style.opacity = '0.45';

                const hadErr = (pairAttempts[targetWord] || 0) > 0;
                const outcome = hadErr ? (isEvalStage ? 'N' : 'D') : 'I';
                if (session.stats[cat]) {
                    if (outcome === 'I') session.stats[cat].indep++;
                    else if (outcome === 'D') session.stats[cat].dica++;
                    else session.stats[cat].erro++;
                }
                logCurrentTrialOutcome(outcome, { itemOverride: targetWord });

                selectedLeft = null;
                matchedCount++;
                if (matchedCount >= leftOrder.length) {
                    blockClicks = true;
                    setTimeout(() => advanceTrial(), state.settings.itiMs || 520);
                }
            } else {
                playSound('click');
                pairAttempts[targetWord] = (pairAttempts[targetWord] || 0) + 1;
                card.classList.add('feedback-error');
                setTimeout(() => card.classList.remove('feedback-error'), 380);

                if (session.camilaStage === 'PRETEST') {
                    session.preTestErrorsCount = (session.preTestErrorsCount || 0) + 1;
                    if (session.stats[cat]) session.stats[cat].erro++;
                    logCurrentTrialOutcome('N', { itemOverride: targetWord });
                    if (session.preTestErrorsCount >= 3) {
                        blockClicks = true;
                        setTimeout(() => abortCamilaPretestToTraining(), 420);
                    }
                } else if (session.camilaStage === 'PROBE') {
                    selectedLeft.dataset.matched = 'true';
                    selectedLeft.classList.remove('selected-model');
                    selectedLeft.style.opacity = '0.35';
                    const trueRight = rightCards.find(rc => rc.dataset.word === targetWord);
                    if (trueRight) {
                        trueRight.dataset.matched = 'true';
                        trueRight.style.opacity = '0.35';
                    }
                    if (session.stats[cat]) session.stats[cat].erro++;
                    logCurrentTrialOutcome('N', { itemOverride: targetWord });
                    selectedLeft = null;
                    matchedCount++;
                    if (matchedCount >= leftOrder.length) {
                        blockClicks = true;
                        setTimeout(() => advanceTrial(), state.settings.itiMs || 520);
                    }
                }
            }
        };
        rightCards.push(card);
        rightCol.appendChild(card);
    });

    board.appendChild(leftCol);
    board.appendChild(rightCol);
    compArea.appendChild(board);
}

function renderCamilaThreeWordReadingCard(joinedWordsStr, modelArea, compArea, badge, badgeText, abaDock) {
    badge.innerText = badgeText;
    const words = String(joinedWordsStr || '').split('•').map(s => s.trim()).filter(Boolean);
    const topoClass = getTopographicClasses();

    const cardsHTML = words.map(w =>
        `<div class="model-card ${topoClass}" style="font-size:2.35rem; padding:20px 28px; color:#0F172A; min-width:170px; text-align:center;">${formatStimulusTextHTML(w, session.phase, false, true)}</div>`
    ).join('');

    modelArea.innerHTML = `<div style="display:flex; flex-wrap:wrap; gap:14px; justify-content:center; align-items:center; width:100%;">${cardsHTML}</div>`;
    compArea.innerHTML = `<div style="font-size:0.9rem; font-weight:800; color:var(--text-light);">Leia as 3 palavras em voz alta • Valide no painel abaixo</div>`;
    if (abaDock) abaDock.style.display = 'flex';
}

function renderCamilaCycleTrial(modelArea, compArea, badge, abaDock) {
    const stage = session.camilaStage;
    const cycle = session.currentCycle;
    const curTrial = session.trials[session.currentTrialIdx];
    const topoClass = getTopographicClasses();

    if (stage === 'PRETEST') {
        if (cycle === 1) {
            renderCamilaThreeWordReadingCard(curTrial, modelArea, compArea, badge, 'Pré-teste • Leitura (C → D)', abaDock);
            return;
        }
        renderCamilaMultiMTSBoard(curTrial, 'BC', modelArea, compArea, badge, 'Pré-teste • Significado (B → C)');
        return;
    }

    if (stage === 'PRETRAIN') {
        if (cycle === 1) {
            badge.innerText = 'Pré-treino • Auditivo → Figura (A → B)';
            const target = String(curTrial || '').toUpperCase();
            const group = (session.camilaGroupByWord && session.camilaGroupByWord[target])
                ? session.camilaGroupByWord[target]
                : (session.camilaTrio || []).slice(0, 3);

            modelArea.innerHTML = `<button type="button" class="model-audio-btn" onclick="speakTTS('${target}')">${UI_SVGS.volume}</button>`;
            setTimeout(() => speakTTS(target), 260);

            const opts = shuffleArray([...group]);
            opts.forEach(opt => {
                const btn = document.createElement('div');
                btn.className = 'comp-card img-only';
                btn.dataset.correct = (opt === target) ? 'true' : 'false';
                const verbHtml = buildVerbStripHTML(opt, 112, 'comparison');
                btn.innerHTML = verbHtml || getWordVisualRepresentationHTML(opt, 3.6);
                if (verbHtml) attachComparisonVerbPlayButton(btn, opt, 3);
                bindMTSCardInteraction(btn, opt === target);
                compArea.appendChild(btn);
            });
            return;
        }
        renderCamilaMultiMTSBoard(curTrial, 'BB', modelArea, compArea, badge, 'Pré-treino • Identidade (B → B)');
        return;
    }

    if (stage === 'TRAIN') {
        if (cycle === 1) {
            renderCamilaMultiMTSBoard(curTrial, 'BCC', modelArea, compArea, badge, 'Treino • Composto (BC → C)');
        } else {
            renderCamilaMultiMTSBoard(curTrial, 'BC', modelArea, compArea, badge, 'Treino • Significado (B → C)');
        }
        return;
    }

    if (cycle === 1) {
        renderCamilaMultiMTSBoard(curTrial, 'BC', modelArea, compArea, badge, 'Sonda 1/4 • Compreensão (B → C)');
    } else if (cycle === 2) {
        renderCamilaMultiMTSBoard(curTrial, 'CB', modelArea, compArea, badge, 'Sonda 2/4 • Simetria (C → B)');
    } else if (cycle === 3) {
        badge.innerText = 'Sonda 3/4 • Transitividade (A → C)';
        const target = String(curTrial || '').toUpperCase();
        const group = (session.camilaGroupByWord && session.camilaGroupByWord[target])
            ? session.camilaGroupByWord[target]
            : (session.camilaTrio || []).slice(0, 3);

        modelArea.innerHTML = `<button type="button" class="model-audio-btn" onclick="speakTTS('${target}')">${UI_SVGS.volume}</button>`;
        setTimeout(() => speakTTS(target), 260);

        const opts = shuffleArray([...group]);
        opts.forEach(opt => {
            const btn = document.createElement('div');
            btn.className = `comp-card ${topoClass}`;
            btn.dataset.correct = (opt === target) ? 'true' : 'false';
            btn.innerHTML = formatStimulusTextHTML(opt, session.phase, false, true);
            bindMTSCardInteraction(btn, opt === target);
            compArea.appendChild(btn);
        });
    } else {
        renderCamilaThreeWordReadingCard(curTrial, modelArea, compArea, badge, 'Sonda 4/4 • Comportamento Textual (C → D)', abaDock);
    }
}

function abortCamilaPretestToTraining() {
    if (!session || !session.eidosMod) return;
    stopAllActiveAudios();
    clearAllTrialTimers();
    const modId = session.phase;
    const prog = getModuleProgress(modId);
    prog.baselineAcc = 0;
    prog.mode = 'TRAIN';
    saveState();

    const nextStage = prog.prereqMastered ? 'TRAIN' : 'PRETRAIN';
    customAlert(
        'Pré-teste Encerrado',
        nextStage === 'PRETRAIN'
            ? 'Foram registrados erros no Pré-teste. Vamos iniciar pelo Pré-treino de figuras (A→B / B→B).'
            : 'Foram registrados erros no Pré-teste. Vamos iniciar o Treino completo (BC→C e B→C).',
        () => startCamilaCycleModule(modId, nextStage),
        false
    );
}

function finalizeCamilaCycleBlock() {
    stopAllActiveAudios();
    clearAllTrialTimers();
    if (typeof updateGameProgressBar === 'function') updateGameProgressBar(true, 100);

    const modId = session.phase;
    const stage = session.camilaStage;
    const prog = getModuleProgress(modId);
    const tCfg = getTaskConfig(modId);
    const crit = state.settings.crit || 90;
    const targetDays = state.settings.consecDays || 2;
    const todayStr = new Date().toLocaleDateString('pt-BR');

    const s = session.stats;
    const totalTrials = s.c1.total + s.c2.total + s.c3.total + s.c4.total;
    const totalIndep = s.c1.indep + s.c2.indep + s.c3.indep + s.c4.indep;
    const totalDica = s.c1.dica + s.c2.dica + s.c3.dica + s.c4.dica;
    const totalErro = s.c1.erro + s.c2.erro + s.c3.erro + s.c4.erro;
    const totalNR = (s.c1.nr || 0) + (s.c2.nr || 0) + (s.c3.nr || 0) + (s.c4.nr || 0);
    const accuracy = totalTrials > 0 ? Math.round((totalIndep / totalTrials) * 100) : 0;
    const avgLatency = session.latencies.length > 0
        ? Number((session.latencies.reduce((a, b) => a + b, 0) / session.latencies.length).toFixed(2))
        : 0;

    if (stage === 'PRETRAIN') {
        prog.prereqMastered = true;
        if (tCfg) tCfg.forceCamilaPretrain = false;
        saveState();

        const modal = document.getElementById('modal-result');
        const title = document.getElementById('result-title');
        const desc = document.getElementById('result-desc');
        const banner = document.getElementById('result-streak-banner');
        const actions = document.getElementById('result-actions');
        if (title) title.innerText = 'Pré-treino Concluído!';
        if (desc) desc.innerText = 'Reconhecimento de figuras (A→B) e identidade (B→B) verificados. Pronto para iniciar o Treino.';
        if (banner) banner.innerHTML = `<span class="meta-chip" style="background:var(--primary-light); color:var(--primary-dark);">Pré-treino Concluído • Não altera ofensiva</span>`;
        if (actions) {
            actions.innerHTML = `
                <button type="button" class="btn-action btn-cancel" style="flex:1;" onclick="closeResult(); openGrid()">Voltar</button>
                <button type="button" class="btn-action" style="flex:1.5;" onclick="closeResult(); startCamilaCycleModule('${modId}', 'TRAIN')">Iniciar Treino</button>
            `;
        }
        if (modal) modal.style.display = 'flex';
        return;
    }

    let isSuccess = false;
    let statusLabel = 'Em Treino';
    let earnedTokens = 0;

    if (stage === 'PRETEST') {
        prog.baselineAcc = accuracy;
        if (accuracy === 100) {
            isSuccess = true;
            prog.status = 'mastered_pretest';
            prog.masteryOrigin = 'mastered_pretest';
            prog.mode = 'PROBE';
            prog.bestAcc = 100;
            prog.lastDate = todayStr;
            if (!state.manualProgressionOverride) unlockNextInSequence(modId);
            statusLabel = 'Domínio Prévio';
        } else {
            prog.mode = 'TRAIN';
            prog.streak = 0;
            statusLabel = 'Encaminhado ao Treino';
        }
    } else if (stage === 'TRAIN') {
        prog.acquisitionSessions = (prog.acquisitionSessions || 0) + 1;
        if (accuracy > (prog.bestAcc || 0)) prog.bestAcc = accuracy;
        if (accuracy >= crit) {
            isSuccess = true;
            const strictDay = state.settings.strictDay !== false;
            const alreadyCountedToday = strictDay && prog.lastDate === todayStr && (prog.streak || 0) > 0;
            if (!alreadyCountedToday) {
                prog.streak = (prog.streak || 0) + 1;
                prog.lastDate = todayStr;
            }
            const blockTokens = (tCfg && typeof tCfg.rewardTokens === 'number' && tCfg.rewardTokens >= 0)
                ? tCfg.rewardTokens
                : ((state.tokens && state.tokens.rules && state.tokens.rules.enabled) ? (state.tokens.rules.pointsPerMasteryBlock ?? 2) : 0);
            if (blockTokens > 0 && state.tokens) {
                state.tokens.balance = (state.tokens.balance || 0) + blockTokens;
                state.tokens.totalEarned = (state.tokens.totalEarned || 0) + blockTokens;
                earnedTokens = blockTokens;
                if (Array.isArray(state.tokens.ledger)) {
                    state.tokens.ledger.unshift({ date: todayStr, delta: blockTokens, reason: `Critério Treino • ${session.eidosMod.title}` });
                }
            }
            if (prog.streak >= targetDays) {
                prog.mode = 'PROBE';
                statusLabel = 'Sonda Liberada';
            } else {
                statusLabel = 'Meta Atingida';
            }
        } else {
            prog.streak = 0;
            statusLabel = 'Em Treino';
        }
    } else if (stage === 'PROBE') {
        if (accuracy >= crit) {
            isSuccess = true;
            prog.status = 'mastered_trained';
            prog.masteryOrigin = 'mastered_trained';
            prog.mode = 'PROBE';
            prog.bestAcc = Math.max(prog.bestAcc || 0, accuracy);
            prog.lastDate = todayStr;
            if (!state.manualProgressionOverride) unlockNextInSequence(modId);

            const masteryTokens = (state.tokens && state.tokens.rules && state.tokens.rules.enabled) ? 7 : 0;
            if (masteryTokens > 0 && state.tokens) {
                state.tokens.balance = (state.tokens.balance || 0) + masteryTokens;
                state.tokens.totalEarned = (state.tokens.totalEarned || 0) + masteryTokens;
                earnedTokens = masteryTokens;
                if (Array.isArray(state.tokens.ledger)) {
                    state.tokens.ledger.unshift({ date: todayStr, delta: masteryTokens, reason: `Maestria (Sonda) • ${session.eidosMod.title}` });
                }
            }
            statusLabel = 'Consolidado';
        } else {
            prog.streak = 0;
            prog.mode = 'TRAIN';
            prog.revertedToTrain = true;
            statusLabel = 'Retorno ao Treino';
        }
    }

    prog.lastEarnedTokens = earnedTokens;
    updateTokenBalanceUI();

    const modeTagMap = { PRETEST: ' [PRÉ-TESTE]', TRAIN: ' [TREINO]', PROBE: ' [SONDA]' };
    const logEntry = {
        sessionUUID: (window.AlfaSync && window.AlfaSync.generateSessionUUID) ? window.AlfaSync.generateSessionUUID() : undefined,
        n: state.student || 'ALUNO',
        d: todayStr,
        h: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        tipo: 'CAMILA_CYCLE_ENGINE',
        modId,
        modLabel: `${session.eidosMod.code} ${session.eidosMod.title}`,
        eidosCode: session.eidosMod.code,
        fase: `${session.eidosMod.code} ${session.eidosMod.title}${modeTagMap[stage] || ''}`,
        isProbe: (stage === 'PRETEST' || stage === 'PROBE'),
        itemsLog: Array.isArray(session.itemsLog) ? [...session.itemsLog] : [],
        adaptationsSnapshot: (typeof buildAdaptationsSnapshot === 'function') ? buildAdaptationsSnapshot(modId) : null,
        sessionNote: '',
        variacao: session.activeVar || 1,
        nv: 'EIXO_PALAVRAS',
        crit,
        acc: accuracy,
        lat: avgLatency,
        streak: prog.status === 'mastered_pretest' ? 'Pré-teste' : `${prog.streak}/${targetDays}`,
        status: statusLabel,
        resumoABA: { I: totalIndep, D: totalDica, N: totalErro, NR: totalNR, T: totalTrials },
        ciclos: session.stats
    };

    state.log.push(logEntry);
    saveState();

    if (window.AlfaSync && tenantsIndex && tenantsIndex.activeStudentId) {
        window.AlfaSync.enqueueSyncItem('SESSION_LOG', logEntry.sessionUUID || ('cam_' + Date.now()), {
            session_uuid: logEntry.sessionUUID,
            student_id: tenantsIndex.activeStudentId,
            module_id: modId,
            session_date: todayStr,
            payload: logEntry
        });
        window.AlfaSync.enqueueSyncItem('STUDENT', tenantsIndex.activeStudentId, {
            first_name: state.student,
            birth_year: state.birthYear || null,
            entry_route: state.entryRoute || 'FONICA',
            lgpd_consent: state.lgpdConsent || { accepted: false, timestamp: null, policyVersion: '1.0' },
            state_snapshot: state
        });
    }

    showResultModal(isSuccess, accuracy, avgLatency, prog);

    const desc = document.getElementById('result-desc');
    const actions = document.getElementById('result-actions');
    if (stage === 'PRETEST' && accuracy < 100) {
        const nextSt = prog.prereqMastered ? 'TRAIN' : 'PRETRAIN';
        if (desc) desc.innerText = `Pré-teste com ${accuracy}% — é necessário passar pelo treino completo.`;
        if (actions) {
            actions.innerHTML = `
                <button type="button" class="btn-action btn-cancel" style="flex:1;" onclick="closeResult(); openGrid()">Depois</button>
                <button type="button" class="btn-action" style="flex:1.5;" onclick="closeResult(); startCamilaCycleModule('${modId}', '${nextSt}')">${nextSt === 'PRETRAIN' ? 'Ir ao Pré-treino' : 'Iniciar Treino'}</button>
            `;
        }
    } else if (stage === 'TRAIN' && prog.mode === 'PROBE') {
        if (desc) desc.innerText = 'Ofensiva do Treino completa! A Sonda de 4 ciclos está liberada para validar a maestria.';
        if (actions) {
            actions.innerHTML = `
                <button type="button" class="btn-action btn-cancel" style="flex:1;" onclick="closeResult(); openGrid()">Depois</button>
                <button type="button" class="btn-action" style="flex:1.5; background:var(--success); border-bottom-color:var(--success-dark);" onclick="closeResult(); startCamilaCycleModule('${modId}', 'PROBE')">Iniciar Sonda</button>
            `;
        }
    } else if (stage === 'PROBE' && !isSuccess) {
        if (desc) desc.innerText = `Sonda em ${accuracy}% (meta ${crit}%). A ofensiva foi zerada para retomar o Treino.`;
    }
}

/* 22.4 Motor SIL_WORD_TRAIN (4 ciclos opcionais de palavras por Gear) */
function startSilWordTrainModule(modId, forceProbe = false) {
    const mod = getEffectiveEidosModules().find(m => m.id === modId);
    if (!mod || !ensureSessionTimerStarted()) return;

    const activeVar = getActiveVariationForModule(modId);
    const rawItems = getModuleVariationItems(modId, activeVar) || [];
    const fixedItems = rawItems.slice(0, 6);
    if (fixedItems.length === 0) return;

    const cleanWords = fixedItems.map(w => String(w).replace(/-/g, '').trim().toUpperCase());
    const groups3x3 = chunkIntoGroupsOfThree(cleanWords);
    const inProbe = forceProbe || isModuleInProbeMode(modId);
    const activeCycles = inProbe ? [4] : filterCyclesByTaskConfig(modId, [1, 2, 3, 4]);
    const firstCycle = activeCycles[0];

    const initialTrials = (firstCycle === 1 || firstCycle === 3)
        ? [...groups3x3]
        : (firstCycle === 2 ? [...fixedItems] : [...cleanWords]);

    undoSnapshot = null;
    session = {
        phase: modId,
        eidosMod: mod,
        activeVar,
        activeGear: mod.gear || getActiveSyllabaryGearId(),
        isProbeMode: inProbe,
        oneShotProbe: false,
        isFastTrackEntryProbe: false,
        isPreTestChain: false,
        preTestErrorsCount: 0,
        probeGateFailed: false,
        isStructuredSyllabary: false,
        isPalavrarioDrawer: false,
        isPhonemeCheckpoint: false,
        silWordData: { hyphenated: [...fixedItems], clean: [...cleanWords], groups: groups3x3 },
        inWarmup: false,
        warmupQueue: [],
        warmupIdx: 0,
        activeReinforcementSchedule: 'BLOCK',
        consecIndepForToken: 0,
        nextVrTarget: 3,
        scheduleTokensEarned: 0,
        crmtsStepStats: null,
        sylData: null,
        phonData: null,
        pool: [...cleanWords],
        trials: initialTrials,
        activeCycles,
        currentCycleIdx: 0,
        currentCycle: firstCycle,
        isOnlyCycle3: false,
        isPreReq: false,
        currentTrialIdx: 0,
        attemptsOnCurrent: 0,
        currentCrmtsOutcome: null,
        currentRenderedOptions: null,
        isRepeating: false,
        latencies: [],
        itemsLog: [],
        stats: {
            c0: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
            c1: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(1) ? cleanWords.length : 0 },
            c2: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(2) ? fixedItems.length : 0 },
            c3: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(3) ? cleanWords.length : 0 },
            c4: { indep: 0, dica: 0, erro: 0, nr: 0, total: activeCycles.includes(4) ? cleanWords.length : 0 },
            c5: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 },
            c6: { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 }
        }
    };
    openGame();
    renderTrial();
}

function renderSilWordTrainTrial(modelArea, compArea, badge, abaDock) {
    const cycle = session.currentCycle;
    const curTrial = session.trials[session.currentTrialIdx];

    if (cycle === 1) {
        renderCamilaMultiMTSBoard(curTrial, 'BCC', modelArea, compArea, badge, 'Palavras da Gear • Pré-treino (BC → C)');
        return;
    }
    if (cycle === 2) {
        renderCrmtsTransferLadderTrial(curTrial, 1, modelArea, compArea, badge, abaDock);
        badge.innerText = 'Palavras da Gear • Construção CRMTS';
        return;
    }
    if (cycle === 3) {
        renderCamilaMultiMTSBoard(curTrial, 'COLOR_BLACK', modelArea, compArea, badge, 'Palavras da Gear • Desmame Cor → Preto');
        return;
    }
    if (state.expressiveProfile === 'NAO_VOCAL_CAA') {
        renderCaaNonVocalAdaptedTrial(curTrial, modelArea, compArea, badge, abaDock);
        return;
    }
    const w = String(curTrial || '').toUpperCase();
    badge.innerText = 'Palavras da Gear • Sonda de Leitura';
    modelArea.innerHTML = `<div class="model-card ${getTopographicClasses()}" style="font-size:3.2rem; padding:26px 46px; color:#0F172A;">${formatStimulusTextHTML(w, session.phase, false, true)}</div>`;
    compArea.innerHTML = `<div style="font-size:0.92rem; font-weight:800; color:var(--text-light);">Leia em voz alta • Registre no painel abaixo</div>`;
    if (abaDock) abaDock.style.display = 'flex';
}

/* 22.5 Vogal em vermelho (#EF4444) no Ciclo 5 do Alfabeto Fonológico */
function highlightRedVowelHTML(syllableText) {
    return String(syllableText || '').replace(/([AEIOUÁÉÍÓÚÂÊÔÃÕaeiouáéíóúâêôãõ])/g, '<span style="color:#EF4444;">$1</span>');
}

(function installPhonologicalRedVowelHook() {
    if (typeof bindSyllableFusionSlider === 'function' && !bindSyllableFusionSlider._v41RedVowelHooked) {
        const origBind = bindSyllableFusionSlider;
        bindSyllableFusionSlider = function (trackId, consId, vowId, fillId, resultId, sylStr) {
            origBind(trackId, consId, vowId, fillId, resultId, sylStr);
            const vowEl = document.getElementById(vowId);
            const resEl = document.getElementById(resultId);
            if (vowEl) {
                vowEl.style.color = '#EF4444';
                vowEl.style.borderColor = '#FCA5A5';
            }
            if (resEl) {
                const applyRed = () => {
                    const txt = resEl.textContent ? resEl.textContent.trim() : '';
                    if (txt && !resEl.querySelector('span[style*="EF4444"]')) {
                        const firstSpan = resEl.querySelector('span');
                        if (firstSpan) firstSpan.innerHTML = highlightRedVowelHTML(firstSpan.textContent);
                    }
                };
                applyRed();
                if (typeof MutationObserver !== 'undefined') {
                    const obs = new MutationObserver(() => {
                        obs.disconnect();
                        applyRed();
                        obs.observe(resEl, { childList: true, characterData: true, subtree: true });
                    });
                    obs.observe(resEl, { childList: true, characterData: true, subtree: true });
                }
            }
        };
        bindSyllableFusionSlider._v41RedVowelHooked = true;
    }
})();

/* 22.6 Hooks unificados (Play, Sonda, Render, Ciclo, Pré-teste e Toggle Pré-treino) */
(function installV42EngineHooks() {
    if (typeof triggerCardPlay === 'function' && !triggerCardPlay._v42Patched) {
        const origPlay = triggerCardPlay;
        triggerCardPlay = function (id, isEidos, forceDirectPlay = false) {
            if (isCamilaCycleModule(id)) {
                playSound('click');
                startCamilaCycleModule(id);
                return;
            }
            if (isSilWordTrainModule(id)) {
                playSound('click');
                startSilWordTrainModule(id);
                return;
            }
            return origPlay(id, isEidos, forceDirectPlay);
        };
        triggerCardPlay._v42Patched = true;
    }

    if (typeof runOneShotProbe === 'function' && !runOneShotProbe._v42Patched) {
        const origProbe = runOneShotProbe;
        runOneShotProbe = function (modId, isEidos) {
            if (isCamilaCycleModule(modId)) {
                closeTaskActionSheet();
                startCamilaCycleModule(modId, 'PROBE');
                return;
            }
            if (isSilWordTrainModule(modId)) {
                closeTaskActionSheet();
                startSilWordTrainModule(modId, true);
                return;
            }
            return origProbe(modId, isEidos);
        };
        runOneShotProbe._v42Patched = true;
    }

    if (typeof dispatchPacote4Renderer === 'function' && !dispatchPacote4Renderer._v42Patched) {
        const origDisp = dispatchPacote4Renderer;
        dispatchPacote4Renderer = function (modelArea, compArea, badge, abaDock) {
            const counterPill = document.getElementById('trial-counter-pill');
            const done = () => {
                if (counterPill) counterPill.innerText = `${session.currentTrialIdx + 1} / ${session.trials.length}`;
                setTimeout(() => { blockClicks = false; }, state.settings.latency || 400);
                return true;
            };
            if (session && session.eidosMod && session.eidosMod.engine === 'CAMILA_CYCLE_ENGINE') {
                renderCamilaCycleTrial(modelArea, compArea, badge, abaDock);
                return done();
            }
            if (session && session.eidosMod && session.eidosMod.engine === 'SIL_WORD_TRAIN') {
                renderSilWordTrainTrial(modelArea, compArea, badge, abaDock);
                return done();
            }
            return origDisp(modelArea, compArea, badge, abaDock);
        };
        dispatchPacote4Renderer._v42Patched = true;
    }

    if (typeof finishCycle === 'function' && !finishCycle._v42Patched) {
        const origFinish = finishCycle;
        finishCycle = function () {
            if (session && session.eidosMod && session.eidosMod.engine === 'CAMILA_CYCLE_ENGINE') {
                session.currentTrialIdx = 0;
                session.currentCycleIdx++;
                if (session.currentCycleIdx >= session.activeCycles.length) {
                    finalizeCamilaCycleBlock();
                    return;
                }
                session.currentCycle = session.activeCycles[session.currentCycleIdx];
                session.trials = getCamilaTrialsForCycle(session.camilaStage, session.currentCycle, session.camilaTrio);
                renderTrial();
                return;
            }
            if (session && session.eidosMod && session.eidosMod.engine === 'SIL_WORD_TRAIN' && session.silWordData) {
                session.currentTrialIdx = 0;
                session.currentCycleIdx++;
                if (session.currentCycleIdx >= session.activeCycles.length) {
                    checkBlockMastery();
                    return;
                }
                session.currentCycle = session.activeCycles[session.currentCycleIdx];
                const c = session.currentCycle;
                if (c === 1 || c === 3) session.trials = [...session.silWordData.groups];
                else if (c === 2) session.trials = [...session.silWordData.hyphenated];
                else session.trials = [...session.silWordData.clean];
                renderTrial();
                return;
            }
            return origFinish();
        };
        finishCycle._v42Patched = true;
    }

    if (typeof recordMediatedTrial === 'function' && !recordMediatedTrial._v42Patched) {
        const origRec = recordMediatedTrial;
        recordMediatedTrial = function (outcomeCode, promptType = null) {
            if (session && session.eidosMod && session.eidosMod.engine === 'CAMILA_CYCLE_ENGINE' && session.camilaStage === 'PRETEST') {
                if (outcomeCode !== 'I') {
                    session.preTestErrorsCount = (session.preTestErrorsCount || 0) + 1;
                    if (session.preTestErrorsCount >= 3) {
                        origRec(outcomeCode, promptType);
                        setTimeout(() => abortCamilaPretestToTraining(), 350);
                        return;
                    }
                }
            }
            return origRec(outcomeCode, promptType);
        };
        recordMediatedTrial._v42Patched = true;
    }

    if (typeof openStimuliEditor === 'function' && !openStimuliEditor._v42Patched) {
        const origOpenEd = openStimuliEditor;
        openStimuliEditor = function (modId) {
            origOpenEd(modId);
            const row = document.getElementById('task-camila-pretrain-row');
            const chk = document.getElementById('task-cfg-camila-pretrain');
            const isCam = isCamilaCycleModule(modId);
            if (row) row.style.display = isCam ? 'flex' : 'none';
            if (chk && isCam) {
                const tCfg = getTaskConfig(modId);
                const prog = getModuleProgress(modId);
                chk.checked = !!(tCfg && tCfg.forceCamilaPretrain) || !prog.prereqMastered;
            }
        };
        openStimuliEditor._v42Patched = true;
    }

    if (typeof saveStimuliEditorChanges === 'function' && !saveStimuliEditorChanges._v42Patched) {
        const origSaveEd = saveStimuliEditorChanges;
        saveStimuliEditorChanges = function () {
            const modId = editorSession ? editorSession.modId : null;
            origSaveEd();
            if (modId && isCamilaCycleModule(modId)) {
                const chk = document.getElementById('task-cfg-camila-pretrain');
                const tCfg = getTaskConfig(modId);
                if (chk && tCfg) {
                    tCfg.forceCamilaPretrain = !!chk.checked;
                    saveState();
                }
            }
        };
        saveStimuliEditorChanges._v42Patched = true;
    }
})();

/* ============================================================================
   23. PACOTE 3 CONSOLIDADO (v4.3.0)
   POSSE (ETAPA 0 + AVATARES + TTS) • ATRIBUTOS • ESPAÇO • NEGAÇÃO • MICROFRASES
   TRAVA isDigitalOnly NO ESTÚDIO A4 • MULTI-FRAME (2-4) • PONTE FATIADOR IFRAME
   ============================================================================ */
const PACKAGE_3_MODULE_IDS = new Set(['E4_P1', 'E4_A1', 'E4_E1', 'E4_N1']);
let posseSequenceTimers = [];

const APPLICATOR_AVATAR_SVG = {
    M: `<svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
            <rect width="64" height="64" rx="32" fill="#DBEAFE"/>
            <path d="M12 62c2-13 10-19 20-19s18 6 20 19" fill="#2563EB"/>
            <circle cx="32" cy="27" r="13" fill="#FDE68A"/>
            <path d="M19 25c1-9 7-14 13-14 7 0 12 4 13 14-4-4-8-5-13-5s-9 1-13 5z" fill="#334155"/>
            <circle cx="27" cy="27" r="1.8" fill="#0F172A"/>
            <circle cx="37" cy="27" r="1.8" fill="#0F172A"/>
            <path d="M28 33c2 2 6 2 8 0" fill="none" stroke="#0F172A" stroke-width="2" stroke-linecap="round"/>
        </svg>`,
    F: `<svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
            <rect width="64" height="64" rx="32" fill="#FCE7F3"/>
            <path d="M16 32c0-13 7-21 16-21s16 8 16 21v14H16V32z" fill="#475569"/>
            <path d="M12 62c2-13 10-19 20-19s18 6 20 19" fill="#DB2777"/>
            <circle cx="32" cy="28" r="12.5" fill="#FDE68A"/>
            <path d="M20 25c3-7 8-10 12-10s9 3 12 10c-4-3-8-4-12-4s-8 1-12 4z" fill="#475569"/>
            <circle cx="27.5" cy="28" r="1.8" fill="#0F172A"/>
            <circle cx="36.5" cy="28" r="1.8" fill="#0F172A"/>
            <path d="M28 33.5c2 2 6 2 8 0" fill="none" stroke="#0F172A" stroke-width="2" stroke-linecap="round"/>
        </svg>`
};

const STUDENT_FALLBACK_AVATAR_SVG = `<svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
    <rect width="64" height="64" rx="32" fill="#DCFCE7"/>
    <path d="M14 62c2-12 9-18 18-18s16 6 18 18" fill="#10B981"/>
    <circle cx="32" cy="28" r="12" fill="#FDE68A"/>
    <circle cx="27.5" cy="27.5" r="1.8" fill="#0F172A"/>
    <circle cx="36.5" cy="27.5" r="1.8" fill="#0F172A"/>
    <path d="M28 33c2 2.2 6 2.2 8 0" fill="none" stroke="#0F172A" stroke-width="2" stroke-linecap="round"/>
</svg>`;

const NEGATION_X_SVG = `<svg viewBox="0 0 64 64" fill="none" stroke="#EF4444" stroke-width="7" stroke-linecap="round" aria-hidden="true">
    <line x1="12" y1="12" x2="52" y2="52"/>
    <line x1="52" y1="12" x2="12" y2="52"/>
</svg>`;

function clearPosseSequenceTimers() {
    posseSequenceTimers.forEach(t => clearTimeout(t));
    posseSequenceTimers = [];
}

function getActiveApplicatorGender() {
    return (state && state.settings && state.settings.applicatorGender === 'F') ? 'F' : 'M';
}

function getApplicatorAvatarSVG() {
    return APPLICATOR_AVATAR_SVG[getActiveApplicatorGender()] || APPLICATOR_AVATAR_SVG.M;
}

function hydrateStudentAvatarIntoElement(el) {
    if (!el) return;
    if (window.AlfaAvatar && typeof window.AlfaAvatar.renderBadge === 'function' && state && state.avatar) {
        window.AlfaAvatar.renderBadge(el, state.avatar, 'badge');
    } else {
        el.innerHTML = STUDENT_FALLBACK_AVATAR_SVG;
    }
}

function hydrateAllStudentMiniAvatars(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll('[data-student-avatar="1"]').forEach(el => hydrateStudentAvatarIntoElement(el));
}

(function installV43SettingsAndTimerHooks() {
    if (typeof openSettings === 'function' && !openSettings._v43Patched) {
        const origOpen = openSettings;
        openSettings = function () {
            origOpen();
            const sel = document.getElementById('set-applicator-gender');
            if (sel) sel.value = getActiveApplicatorGender();
        };
        openSettings._v43Patched = true;
    }

    if (typeof saveSettings === 'function' && !saveSettings._v43Patched) {
        const origSave = saveSettings;
        saveSettings = async function () {
            const sel = document.getElementById('set-applicator-gender');
            if (sel && state && state.settings) {
                state.settings.applicatorGender = sel.value === 'F' ? 'F' : 'M';
            }
            return origSave();
        };
        saveSettings._v43Patched = true;
    }

    if (typeof clearAllTrialTimers === 'function' && !clearAllTrialTimers._v43Patched) {
        const origClear = clearAllTrialTimers;
        clearAllTrialTimers = function () {
            clearPosseSequenceTimers();
            origClear();
        };
        clearAllTrialTimers._v43Patched = true;
    }
})();

/* 23.1 Visuais de Posse, Atributos, Espaço e Negação */
function getMasteredNounsByGender(gender = 'M') {
    const mastered = [];
    if (state && state.moduleProgress) {
        Object.keys(state.moduleProgress).forEach(modId => {
            const p = state.moduleProgress[modId];
            if (!p || !isModuleMasteredStatus(p.status)) return;
            const items = getModuleVariationItems(modId, 1) || [];
            items.forEach(raw => {
                const w = String(raw || '').replace(/-/g, '').trim().toUpperCase();
                const entry = WORD_BANK[w];
                if (entry && ['OBJETO', 'ANIMAL', 'COMIDA'].includes(entry.cat) && getWordGender(w) === gender) {
                    if (!mastered.includes(w)) mastered.push(w);
                }
            });
        });
    }
    const fallbacks = (typeof POSSESSION_FALLBACK_NOUNS !== 'undefined' && POSSESSION_FALLBACK_NOUNS[gender])
        ? POSSESSION_FALLBACK_NOUNS[gender]
        : (gender === 'F' ? ['BOLA', 'MEIA', 'CASA'] : ['BOLO', 'CARRO', 'DADO']);
    return [...new Set([...mastered, ...fallbacks])].slice(0, 3);
}

function getAllMasteredConcreteWords() {
    const out = [];
    if (state && state.moduleProgress) {
        Object.keys(state.moduleProgress).forEach(modId => {
            const p = state.moduleProgress[modId];
            if (!p || !isModuleMasteredStatus(p.status)) return;
            const items = getModuleVariationItems(modId, 1) || [];
            items.forEach(raw => {
                const w = String(raw || '').replace(/-/g, '').trim().toUpperCase();
                if (WORD_BANK[w] && !out.includes(w)) out.push(w);
            });
        });
    }
    return out;
}

function buildPossessionCompositeHTML(pronounWord) {
    const clean = String(pronounWord || '').replace(/-/g, '').trim().toUpperCase();
    const map = (session && session.posseSetup && session.posseSetup.map) ? session.posseSetup.map : {};
    const noun = map[clean] || (clean.endsWith('A') ? 'BOLA' : 'BOLO');
    const isMe = (clean === 'MEU' || clean === 'MINHA');
    const isYou = (clean === 'SEU' || clean === 'SUA');
    const isUs = (clean === 'NOSSO' || clean === 'NOSSA');

    let avatarsHTML = '';
    if (isMe) {
        avatarsHTML = `<span class="posse-mini-avatar" data-student-avatar="1">${STUDENT_FALLBACK_AVATAR_SVG}</span>`;
    } else if (isYou) {
        avatarsHTML = `<span class="posse-mini-avatar">${getApplicatorAvatarSVG()}</span>`;
    } else if (isUs) {
        avatarsHTML = `<span class="posse-mini-avatar" data-student-avatar="1">${STUDENT_FALLBACK_AVATAR_SVG}</span><span class="posse-mini-avatar">${getApplicatorAvatarSVG()}</span>`;
    }

    const objVisual = getWordVisualRepresentationHTML(noun, 2.2);
    return `
        <div class="posse-composite-scene" title="${clean} ${noun}">
            <div class="posse-composite-avatars">${avatarsHTML}</div>
            <span class="posse-plus-dot">+</span>
            <div>${objVisual}</div>
        </div>
    `;
}

function buildAttributeFallbackSVG(itemMeta) {
    const st = itemMeta ? itemMeta.state : 'BIG';
    if (st === 'BIG' || st === 'SMALL') {
        const r = st === 'BIG' ? 24 : 11;
        return `<svg viewBox="0 0 64 64" width="76" height="76" aria-hidden="true">
            <rect x="4" y="4" width="56" height="56" rx="12" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="2"/>
            <circle cx="32" cy="34" r="${r}" fill="#38BDF8" stroke="#0284C7" stroke-width="2.5"/>
        </svg>`;
    }
    if (st === 'CLEAN' || st === 'DIRTY') {
        const spots = st === 'DIRTY'
            ? `<circle cx="26" cy="34" r="5" fill="#92400E" opacity="0.85"/><circle cx="38" cy="29" r="4" fill="#78350F" opacity="0.8"/><circle cx="35" cy="40" r="3.5" fill="#92400E" opacity="0.8"/>`
            : `<path d="M46 14l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FBBF24"/>`;
        return `<svg viewBox="0 0 64 64" width="76" height="76" aria-hidden="true">
            <rect x="4" y="4" width="56" height="56" rx="12" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="2"/>
            <circle cx="32" cy="34" r="18" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3"/>
            <circle cx="32" cy="34" r="12" fill="#F1F5F9"/>
            ${spots}
        </svg>`;
    }
    const isHot = (st === 'HOT');
    return `<svg viewBox="0 0 64 64" width="76" height="76" aria-hidden="true">
        <rect x="4" y="4" width="56" height="56" rx="12" fill="${isHot ? '#FEF2F2' : '#EFF6FF'}" stroke="#E2E8F0" stroke-width="2"/>
        <rect x="20" y="26" width="24" height="26" rx="5" fill="${isHot ? '#FB923C' : '#38BDF8'}" stroke="${isHot ? '#C2410C' : '#0284C7'}" stroke-width="2.2"/>
        ${isHot
            ? `<path d="M26 22c0-4 4-4 4-8M34 22c0-4 4-4 4-8" fill="none" stroke="#EF4444" stroke-width="2.5" stroke-linecap="round"/>`
            : `<path d="M32 10v12M26 16h12M28 12l8 8M36 12l-8 8" stroke="#0284C7" stroke-width="2" stroke-linecap="round"/>`}
    </svg>`;
}

function buildSpaceFallbackSVG(pos, isCatVariant = false) {
    const figColor = isCatVariant ? '#F59E0B' : '#EF4444';
    const boxColor = isCatVariant ? '#D97706' : '#94A3B8';
    const drawFigure = (cx, cy) => isCatVariant
        ? `<circle cx="${cx}" cy="${cy}" r="8" fill="${figColor}"/><polygon points="${cx - 7},${cy - 4} ${cx - 4},${cy - 12} ${cx - 1},${cy - 6}" fill="${figColor}"/><polygon points="${cx + 7},${cy - 4} ${cx + 4},${cy - 12} ${cx + 1},${cy - 6}" fill="${figColor}"/>`
        : `<circle cx="${cx}" cy="${cy}" r="8.5" fill="${figColor}" stroke="#B91C1C" stroke-width="1.5"/>`;

    let bx = 22, by = 24, bw = 24, bh = 22, fx = 34, fy = 35;
    if (pos === 'IN')    { bx = 20; by = 26; bw = 26; bh = 24; fx = 33; fy = 35; }
    if (pos === 'OUT')   { bx = 12; by = 28; bw = 24; bh = 22; fx = 48; fy = 40; }
    if (pos === 'ON')    { bx = 20; by = 32; bw = 24; bh = 22; fx = 32; fy = 22; }
    if (pos === 'UNDER') { bx = 20; by = 14; bw = 24; bh = 20; fx = 32; fy = 45; }
    if (pos === 'NEAR')  { bx = 18; by = 28; bw = 22; bh = 22; fx = 46; fy = 39; }
    if (pos === 'FAR')   { bx = 8;  by = 30; bw = 18; bh = 20; fx = 54; fy = 40; }

    return `<svg viewBox="0 0 64 64" width="84" height="84" aria-hidden="true">
        <rect x="3" y="3" width="58" height="58" rx="12" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="2"/>
        ${pos === 'IN' ? drawFigure(fx, fy) : ''}
        <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="4" fill="${pos === 'IN' ? 'rgba(148,163,184,0.35)' : boxColor}" stroke="#475569" stroke-width="2"/>
        ${pos !== 'IN' ? drawFigure(fx, fy) : ''}
    </svg>`;
}

function buildPackage3VisualHTML(word, sizePx = 86, role = 'static') {
    const clean = String(word || '').replace(/-/g, '').trim().toUpperCase();
    const modId = session ? session.phase : '';
    const activeVar = (session && session.activeVar) ? Number(session.activeVar) : 1;

    if (modId === 'E4_P1') return buildPossessionCompositeHTML(clean);

    if (modId === 'E4_A1' && typeof ATTRIBUTE_ANCHORS !== 'undefined') {
        const varMeta = ATTRIBUTE_ANCHORS[activeVar] || ATTRIBUTE_ANCHORS[1];
        const item = varMeta.items[clean];
        if (item) {
            const imgPath = `./assets/img/atributos/${item.slug}.webp`;
            const fbSvg = buildAttributeFallbackSVG(item);
            return `<div style="position:relative; width:${sizePx}px; height:${sizePx}px; display:flex; align-items:center; justify-content:center;">
                <img src="${imgPath}" alt="${clean}" style="max-width:100%; max-height:100%; object-fit:contain;" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <div style="display:none; align-items:center; justify-content:center;">${fbSvg}</div>
            </div>`;
        }
    }

    if (modId === 'E4_E1' && typeof SPACE_ANCHORS !== 'undefined') {
        const varMeta = SPACE_ANCHORS[activeVar] || SPACE_ANCHORS[1];
        const item = varMeta.items[clean];
        if (item) {
            const imgPath = `./assets/img/espaco/${item.slug}.webp`;
            const fbSvg = buildSpaceFallbackSVG(item.pos, activeVar === 2);
            return `<div style="position:relative; width:${sizePx}px; height:${sizePx}px; display:flex; align-items:center; justify-content:center;">
                <img src="${imgPath}" alt="${clean}" style="max-width:100%; max-height:100%; object-fit:contain;" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <div style="display:none; align-items:center; justify-content:center;">${fbSvg}</div>
            </div>`;
        }
    }

    if (modId === 'E4_N1' && typeof NEGATION_ITEMS_META !== 'undefined') {
        const nMeta = NEGATION_ITEMS_META[clean];
        if (nMeta && nMeta.mode === 'IDENTITY') {
            const baseVisual = getWordVisualRepresentationHTML(nMeta.noun, sizePx / 30);
            if (!nMeta.isNegative) return baseVisual;
            return `<div class="negation-visual-wrap">${baseVisual}<div class="negation-x-overlay">${NEGATION_X_SVG}</div></div>`;
        }
    }

    const verbHtml = buildVerbStripHTML(clean, sizePx, role);
    if (verbHtml) return verbHtml;
    return getWordVisualRepresentationHTML(clean, sizePx / 30);
}

/* 23.2 Etapa 0 Observacional de Posse (E4_P1) */
function renderPosseStage0Observational(modelArea, compArea, badge, abaDock) {
    clearPosseSequenceTimers();
    if (abaDock) abaDock.style.display = 'none';
    badge.innerText = 'Etapa 0 • Pareamento de Posse';
    modelArea.innerHTML = '';
    compArea.innerHTML = '';

    const setup = session.posseSetup;
    const isF = (setup.gender === 'F');
    const pMe = isF ? 'MINHA' : 'MEU';
    const pYou = isF ? 'SUA' : 'SEU';
    const pUs = isF ? 'NOSSA' : 'NOSSO';
    const nouns = setup.nouns || (isF ? ['BOLA', 'MEIA', 'CASA'] : ['BOLO', 'CARRO', 'DADO']);

    const stageEl = document.createElement('div');
    stageEl.className = 'posse-stage';
    stageEl.innerHTML = `
        <div id="posse-prompt-banner" class="posse-prompt-banner">Qual você quer para você?</div>
        <div class="posse-zones-grid">
            <div id="posse-zone-me" class="posse-zone">
                <span class="posse-zone-label">${pMe}</span>
                <div class="posse-avatars-row">
                    <div class="posse-avatar-slot" data-student-avatar="1">${STUDENT_FALLBACK_AVATAR_SVG}</div>
                </div>
                <div id="posse-slot-me" class="posse-assigned-slot"></div>
            </div>
            <div id="posse-zone-you" class="posse-zone">
                <span class="posse-zone-label">${pYou}</span>
                <div class="posse-avatars-row">
                    <div class="posse-avatar-slot">${getApplicatorAvatarSVG()}</div>
                </div>
                <div id="posse-slot-you" class="posse-assigned-slot"></div>
            </div>
            <div id="posse-zone-us" class="posse-zone">
                <span class="posse-zone-label">${pUs}</span>
                <div class="posse-avatars-row">
                    <div class="posse-avatar-slot" data-student-avatar="1">${STUDENT_FALLBACK_AVATAR_SVG}</div>
                    <div class="posse-avatar-slot">${getApplicatorAvatarSVG()}</div>
                </div>
                <div id="posse-slot-us" class="posse-assigned-slot"></div>
            </div>
        </div>
        <div id="posse-pick-row" class="posse-pick-row"></div>
    `;

    compArea.appendChild(stageEl);
    hydrateAllStudentMiniAvatars(stageEl);

    const pickRow = stageEl.querySelector('#posse-pick-row');
    const banner = stageEl.querySelector('#posse-prompt-banner');
    let picked = false;

    const assignToZone = (zoneKey, pronoun, noun) => {
        const zoneEl = stageEl.querySelector(`#posse-zone-${zoneKey}`);
        const slotEl = stageEl.querySelector(`#posse-slot-${zoneKey}`);
        stageEl.querySelectorAll('.posse-zone').forEach(z => z.classList.remove('zone-active'));
        if (zoneEl) zoneEl.classList.add('zone-active');
        if (slotEl) {
            slotEl.innerHTML = `<div class="posse-assigned-slot">${getWordVisualRepresentationHTML(noun, 2.3)}</div>`;
        }
        setup.map[pronoun] = noun;
        const phrase = `${pronoun.toLowerCase()} ${noun.toLowerCase()}`;
        if (banner) banner.innerText = `${pronoun} ${noun}`;
        speakTTS(phrase, true);
    };

    nouns.forEach(noun => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'posse-pick-card';
        card.dataset.noun = noun;
        card.innerHTML = `${getWordVisualRepresentationHTML(noun, 2.8)}<span style="font-size:0.86rem; font-weight:900; color:var(--text);">${noun}</span>`;
        card.onclick = () => {
            if (picked) return;
            picked = true;
            playSound('win');
            card.classList.add('picked');

            const rest = nouns.filter(n => n !== noun);
            const secondNoun = rest[0] || nouns[1] || noun;
            const thirdNoun = rest[1] || nouns[2] || noun;

            assignToZone('me', pMe, noun);

            const t1 = setTimeout(() => {
                const c2 = pickRow.querySelector(`[data-noun="${secondNoun}"]`);
                if (c2) c2.classList.add('picked');
                assignToZone('you', pYou, secondNoun);
            }, 2000);

            const t2 = setTimeout(() => {
                const c3 = pickRow.querySelector(`[data-noun="${thirdNoun}"]`);
                if (c3) c3.classList.add('picked');
                assignToZone('us', pUs, thirdNoun);
            }, 4000);

            const t3 = setTimeout(() => {
                setup.completed = true;
                renderTrial();
            }, 6000);

            posseSequenceTimers.push(t1, t2, t3);
        };
        pickRow.appendChild(card);
    });

    const tIntro = setTimeout(() => speakTTS('Qual você quer para você?', true), 300);
    posseSequenceTimers.push(tIntro);
}

/* 23.3 Sondagem Final de Microfrases (C -> D Vocal ou CRMTS no perfil NAO_VOCAL_CAA) */
function renderMicrophraseTrial(curTrial, modelArea, compArea, badge, abaDock) {
    const isCaa = (state.expressiveProfile === 'NAO_VOCAL_CAA');
    modelArea.innerHTML = '';
    compArea.innerHTML = '';

    if (isCaa) {
        if (abaDock) abaDock.style.display = 'none';
        badge.innerText = 'Sondagem Final • Microfrase (CAA • Montagem)';

        const phrase = String(curTrial || '').trim().toUpperCase();
        const targetWords = phrase.split(/\s+/).filter(Boolean);
        let built = [];
        let hadErr = false;

        modelArea.innerHTML = `<button type="button" class="model-audio-btn" onclick="speakTTS('${phrase.toLowerCase()}', true)">${UI_SVGS.volume}</button>`;
        setTimeout(() => speakTTS(phrase.toLowerCase(), true), 260);

        const wrap = document.createElement('div');
        wrap.style.cssText = 'display:flex; flex-direction:column; align-items:center; gap:16px; width:100%; max-width:640px;';

        const slotsRow = document.createElement('div');
        slotsRow.style.cssText = 'display:flex; gap:10px; flex-wrap:wrap; justify-content:center; min-height:58px; width:100%; padding:10px; background:#F8FAFC; border:2px dashed #CBD5E1; border-radius:16px;';

        const renderSlots = () => {
            slotsRow.innerHTML = '';
            for (let i = 0; i < targetWords.length; i++) {
                const slot = document.createElement('div');
                slot.style.cssText = 'min-width:92px; padding:10px 16px; border-radius:12px; font-size:1.35rem; font-weight:900; text-align:center; '
                    + (built[i] ? 'background:#EFF6FF; border:2px solid var(--primary); color:#0F172A;' : 'background:#FFFFFF; border:2px solid #E2E8F0; color:#94A3B8;');
                slot.innerText = built[i] || '___';
                slotsRow.appendChild(slot);
            }
        };
        renderSlots();

        const bankRow = document.createElement('div');
        bankRow.style.cssText = 'display:flex; gap:12px; flex-wrap:wrap; justify-content:center;';

        shuffleArray([...targetWords]).forEach(w => {
            const tile = document.createElement('button');
            tile.type = 'button';
            tile.className = 'comp-card';
            tile.style.cssText = 'min-width:110px; padding:14px 20px; font-size:1.35rem; font-weight:900; color:#0F172A;';
            tile.innerText = w;
            tile.onclick = () => {
                if (blockClicks || tile.disabled) return;
                if (w === targetWords[built.length]) {
                    playSound('click');
                    built.push(w);
                    tile.disabled = true;
                    tile.style.opacity = '0.35';
                    renderSlots();
                    if (built.length >= targetWords.length) {
                        playSound('win');
                        const cat = getCurrentStatCat();
                        if (session.stats[cat]) {
                            if (hadErr) session.stats[cat].erro++;
                            else session.stats[cat].indep++;
                        }
                        logCurrentTrialOutcome(hadErr ? 'N' : 'I', { itemOverride: phrase });
                        blockClicks = true;
                        setTimeout(() => advanceTrial(), state.settings.itiMs || 520);
                    }
                } else {
                    hadErr = true;
                    playSound('click');
                    tile.classList.add('feedback-error');
                    setTimeout(() => tile.classList.remove('feedback-error'), 360);
                }
            };
            bankRow.appendChild(tile);
        });

        wrap.appendChild(slotsRow);
        wrap.appendChild(bankRow);
        compArea.appendChild(wrap);
        return;
    }

    badge.innerText = 'Sondagem Final • Microfrases (C → D)';
    const phrases = Array.isArray(curTrial) ? curTrial : [String(curTrial || '')];
    modelArea.innerHTML = `<div class="microphrase-grid">${phrases.map(p => `<div class="microphrase-card">${p}</div>`).join('')}</div>`;
    compArea.innerHTML = `<div style="font-size:0.9rem; font-weight:800; color:var(--text-light);">Leia as microfrases em voz alta • Valide no painel abaixo</div>`;
    if (abaDock) abaDock.style.display = 'flex';
}

/* 23.4 Integração do Pacote 3 no CAMILA_CYCLE_ENGINE */
(function installPackage3CamilaHooks() {
    const origStartCamila = startCamilaCycleModule;
    startCamilaCycleModule = function (modId, forcedStage = null) {
        origStartCamila(modId, forcedStage);
        if (!session || session.phase !== modId) return;

        if (modId === 'E4_P1') {
            const gender = Number(session.activeVar) === 2 ? 'F' : 'M';
            session.posseSetup = {
                completed: false,
                gender,
                nouns: getMasteredNounsByGender(gender),
                map: {}
            };
            renderTrial();
        }

        if (PACKAGE_3_MODULE_IDS.has(modId) && session.camilaStage === 'PROBE') {
            const mastered = getAllMasteredConcreteWords();
            const phrases = (typeof generateMicrophrasesForPackage3 === 'function')
                ? generateMicrophrasesForPackage3(modId, mastered, session.activeVar || 1)
                : [];
            if (phrases.length > 0) {
                const isCaa = (state.expressiveProfile === 'NAO_VOCAL_CAA');
                const microTrials = isCaa ? phrases : chunkIntoGroupsOfThree(phrases);
                session.microphraseTrials = microTrials;
                if (!session.activeCycles.includes(5)) {
                    session.activeCycles.push(5);
                    if (session.stats && session.stats.c5) session.stats.c5.total = microTrials.length;
                }
            }
        }
    };

    const origGetTrials = getCamilaTrialsForCycle;
    getCamilaTrialsForCycle = function (stage, cycleNum, wordsList) {
        if (stage === 'PROBE' && cycleNum === 5 && session && Array.isArray(session.microphraseTrials)) {
            return [...session.microphraseTrials];
        }
        return origGetTrials(stage, cycleNum, wordsList);
    };

    const origFinalize = finalizeCamilaCycleBlock;
    finalizeCamilaCycleBlock = function () {
        if (session && session.stats && session.stats.c5 && session.stats.c5.total > 0) {
            session.stats.c4.total += session.stats.c5.total;
            session.stats.c4.indep += session.stats.c5.indep;
            session.stats.c4.dica += session.stats.c5.dica;
            session.stats.c4.erro += session.stats.c5.erro;
            session.stats.c4.nr = (session.stats.c4.nr || 0) + (session.stats.c5.nr || 0);
            session.stats.c5 = { indep: 0, dica: 0, erro: 0, nr: 0, total: 0 };
        }
        return origFinalize();
    };

    const origMulti = renderCamilaMultiMTSBoard;
    renderCamilaMultiMTSBoard = function (groupWords, mode, modelArea, compArea, badge, badgeText) {
        if (!session || !PACKAGE_3_MODULE_IDS.has(session.phase)) {
            return origMulti(groupWords, mode, modelArea, compArea, badge, badgeText);
        }
        const origBuildVerb = buildVerbStripHTML;
        buildVerbStripHTML = (word, sizePx, role) => buildPackage3VisualHTML(word, sizePx, role);
        try {
            origMulti(groupWords, mode, modelArea, compArea, badge, badgeText);
        } finally {
            buildVerbStripHTML = origBuildVerb;
        }
        hydrateAllStudentMiniAvatars(compArea);
    };

    const origRenderCamila = renderCamilaCycleTrial;
    renderCamilaCycleTrial = function (modelArea, compArea, badge, abaDock) {
        if (session && session.phase === 'E4_P1' && session.posseSetup && !session.posseSetup.completed) {
            renderPosseStage0Observational(modelArea, compArea, badge, abaDock);
            return;
        }
        if (session && session.camilaStage === 'PROBE' && session.currentCycle === 5) {
            renderMicrophraseTrial(session.trials[session.currentTrialIdx], modelArea, compArea, badge, abaDock);
            return;
        }
        if (session && PACKAGE_3_MODULE_IDS.has(session.phase)) {
            const origBuildVerb = buildVerbStripHTML;
            buildVerbStripHTML = (word, sizePx, role) => buildPackage3VisualHTML(word, sizePx, role);
            try {
                origRenderCamila(modelArea, compArea, badge, abaDock);
            } finally {
                buildVerbStripHTML = origBuildVerb;
            }
            hydrateAllStudentMiniAvatars(compArea);
            return;
        }
        return origRenderCamila(modelArea, compArea, badge, abaDock);
    };
})();

/* 23.5 Trava isDigitalOnly: true no Estúdio A4 (PDF Físico) */
(function installPrintStudioDigitalGuard() {
    if (typeof onPrintStudioCategoryChange === 'function' && !onPrintStudioCategoryChange._v43PrintGuarded) {
        onPrintStudioCategoryChange = function () {
            const catSel = document.getElementById('pk-cat-select');
            const modSel = document.getElementById('pk-mod-select');
            if (!catSel || !modSel) return;

            const axisId = catSel.value;
            modSel.innerHTML = '';
            const options = getModulesListForAxis(axisId, true); // excludeDigitalOnly = true

            if (options.length === 0) {
                const opt = document.createElement('option');
                opt.value = '';
                opt.innerText = 'Nenhuma tarefa imprimível neste eixo';
                modSel.appendChild(opt);
            } else {
                options.forEach(o => {
                    const opt = document.createElement('option');
                    opt.value = o.id;
                    opt.innerText = o.label;
                    modSel.appendChild(opt);
                });
            }
            onPrintStudioModuleChange();
        };
        onPrintStudioCategoryChange._v43PrintGuarded = true;
    }
})();

/* 23.6 Oficina: Construtor Multi-Frame (2-4 quadros) & Ponte Fatiador 4x4 (postMessage) */
let mfDraftState = { dataUrl: null, frameCount: 0, thumbs: [] };

function registerCustomStripInMemory(label, dataUrl, frameCount = 4) {
    const cleanWord = String(label || '').trim().toUpperCase();
    const slug = (typeof toCleanWordSlug === 'function') ? toCleanWordSlug(cleanWord) : cleanWord.toLowerCase();
    if (!cleanWord || !dataUrl) return;
    VERB_STRIPS_DB[cleanWord] = {
        word: cleanWord,
        slug,
        stripPath: dataUrl,
        dataUrl,
        frameCount: Math.max(2, Math.min(4, Number(frameCount || 4))),
        baseVerb: cleanWord,
        tense: 'CUSTOM',
        moduleId: 'CUSTOM_STUDIO'
    };
}

function openMultiFrameBuilderModal() {
    playSound('click');
    mfDraftState = { dataUrl: null, frameCount: 0, thumbs: [] };
    const nameInp = document.getElementById('mf-name-input');
    const host = document.getElementById('mf-player-host');
    const grid = document.getElementById('mf-thumbs-grid');
    const msg = document.getElementById('mf-status-msg');
    const btnTest = document.getElementById('mf-btn-test');
    const btnSave = document.getElementById('mf-btn-save');
    const fileInp = document.getElementById('mf-files-input');

    if (nameInp) nameInp.value = '';
    if (fileInp) fileInp.value = '';
    if (host) host.innerHTML = `<span style="font-size:0.78rem; font-weight:800; color:var(--text-light); text-align:center;">Selecione 2 a 4 imagens<br>em ordem sequencial</span>`;
    if (grid) grid.innerHTML = '';
    if (msg) msg.innerText = '';
    if (btnTest) btnTest.disabled = true;
    if (btnSave) btnSave.disabled = true;

    const modal = document.getElementById('modal-multiframe-builder');
    if (modal) modal.style.display = 'flex';
}

function closeMultiFrameBuilderModal() {
    const modal = document.getElementById('modal-multiframe-builder');
    if (modal) modal.style.display = 'none';
}

async function handleMultiFrameFilesSelected(fileList) {
    const files = Array.from(fileList || []).filter(f => f.type && f.type.startsWith('image/')).slice(0, 4);
    const msg = document.getElementById('mf-status-msg');
    if (files.length < 2) {
        if (msg) msg.innerText = 'Selecione entre 2 e 4 imagens para montar a animação.';
        return;
    }

    const loadImg = (file) => new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (ev) => {
            const img = new Image();
            img.onload = () => resolve({ img, src: ev.target.result });
            img.onerror = reject;
            img.src = ev.target.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });

    try {
        const loaded = await Promise.all(files.map(loadImg));
        const n = loaded.length;
        const frameSize = 160;
        const canvas = document.createElement('canvas');
        canvas.width = frameSize * n;
        canvas.height = frameSize;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        loaded.forEach((item, idx) => {
            const scale = Math.min(frameSize / item.img.naturalWidth, frameSize / item.img.naturalHeight);
            const dw = item.img.naturalWidth * scale;
            const dh = item.img.naturalHeight * scale;
            const dx = idx * frameSize + (frameSize - dw) / 2;
            const dy = (frameSize - dh) / 2;
            ctx.drawImage(item.img, dx, dy, dw, dh);
        });

        const dataUrl = canvas.toDataURL('image/webp', 0.9);
        mfDraftState = { dataUrl, frameCount: n, thumbs: loaded.map(l => l.src) };

        const grid = document.getElementById('mf-thumbs-grid');
        if (grid) {
            grid.innerHTML = mfDraftState.thumbs.map((src, idx) => `
                <div class="multiframe-thumb">
                    <span class="multiframe-thumb-num">Q${idx + 1}</span>
                    <img src="${src}" alt="Quadro ${idx + 1}">
                </div>
            `).join('');
        }

        const host = document.getElementById('mf-player-host');
        if (host) {
            host.innerHTML = `
                <div class="verb-strip-viewport" style="--verb-strip-size:100px;">
                    <img id="mf-preview-strip-img" src="${dataUrl}" class="verb-strip-img frames-${n}" alt="Preview">
                </div>
            `;
            attachVerbStripAutoFreeze(host);
        }

        if (msg) msg.innerText = `Tira montada (${frameSize * n}×${frameSize}px • ${n} quadros .webp).`;
        const btnTest = document.getElementById('mf-btn-test');
        const btnSave = document.getElementById('mf-btn-save');
        if (btnTest) btnTest.disabled = false;
        if (btnSave) btnSave.disabled = false;
    } catch (e) {
        if (msg) msg.innerText = 'Erro ao processar os quadros selecionados.';
    }
}

function previewMultiFrameStrip() {
    const img = document.getElementById('mf-preview-strip-img');
    if (img) triggerVerbStripPlay(img);
}

async function saveMultiFrameStripToLibrary() {
    const nameInp = document.getElementById('mf-name-input');
    const cleanWord = String(nameInp ? nameInp.value : '').trim().toUpperCase();
    if (!cleanWord) {
        customAlert('Nome Obrigatório', 'Informe o nome do estímulo ou ação antes de salvar.');
        return;
    }
    if (!mfDraftState.dataUrl) return;

    const slug = (typeof toCleanWordSlug === 'function') ? toCleanWordSlug(cleanWord) : cleanWord.toLowerCase();
    const record = {
        id: `strip_${slug}_${Date.now()}`,
        name: cleanWord,
        word: cleanWord,
        label: cleanWord,
        dataUrl: mfDraftState.dataUrl,
        width: 160 * mfDraftState.frameCount,
        height: 160,
        isStrip: true,
        frameCount: mfDraftState.frameCount
    };

    if (typeof saveCustomImageToIndexedDB === 'function') {
        await saveCustomImageToIndexedDB(record);
    }
    registerCustomStripInMemory(cleanWord, mfDraftState.dataUrl, mfDraftState.frameCount);

    playSound('win');
    closeMultiFrameBuilderModal();
    if (typeof renderStudioTargetsMediaChips === 'function') renderStudioTargetsMediaChips();
    customAlert('Animação Salva', `"${cleanWord}" (${mfDraftState.frameCount} quadros) disponível para uso offline.`);
}

function openFatiadorIframeModal() {
    playSound('click');
    const modal = document.getElementById('modal-fatiador-iframe');
    const iframe = document.getElementById('fatiador-iframe');
    if (iframe) iframe.src = './tools/fatiador-4x4.html';
    if (modal) modal.style.display = 'flex';
}

function closeFatiadorIframeModal() {
    const modal = document.getElementById('modal-fatiador-iframe');
    const iframe = document.getElementById('fatiador-iframe');
    if (modal) modal.style.display = 'none';
    if (iframe) iframe.src = 'about:blank';
}

window.addEventListener('message', async (ev) => {
    const data = ev && ev.data;
    if (!data || data.type !== 'ALFAMTS_FATIADOR_IMPORT' || !Array.isArray(data.strips)) return;

    let importedCount = 0;
    for (const item of data.strips) {
        if (!item || !item.dataUrl || !item.label) continue;
        const cleanWord = String(item.label).trim().toUpperCase();
        const record = {
            id: `strip_${item.slug || Date.now()}_${importedCount}`,
            name: cleanWord,
            word: cleanWord,
            label: cleanWord,
            dataUrl: item.dataUrl,
            width: 640,
            height: 160,
            isStrip: true,
            frameCount: Number(item.frameCount || 4)
        };
        if (typeof saveCustomImageToIndexedDB === 'function') {
            await saveCustomImageToIndexedDB(record);
        }
        registerCustomStripInMemory(cleanWord, item.dataUrl, record.frameCount);
        importedCount++;
    }

    if (importedCount > 0) {
        playSound('win');
        closeFatiadorIframeModal();
        if (typeof renderStudioTargetsMediaChips === 'function') renderStudioTargetsMediaChips();
        customAlert('Tiras Importadas', `${importedCount} animação(ões) do Fatiador 4×4 salvas na biblioteca offline.`);
    }
});

(function hydrateCustomStripsOnBoot() {
    if (typeof loadAllCustomImagesIntoCache === 'function' && !loadAllCustomImagesIntoCache._v43Patched) {
        const origLoad = loadAllCustomImagesIntoCache;
        loadAllCustomImagesIntoCache = async function () {
            const res = await origLoad();
            if (typeof customImagesCache !== 'undefined' && customImagesCache) {
                Object.values(customImagesCache).forEach(rec => {
                    if (rec && rec.isStrip && rec.dataUrl && (rec.word || rec.label || rec.name)) {
                        registerCustomStripInMemory(rec.word || rec.label || rec.name, rec.dataUrl, rec.frameCount || 4);
                    }
                });
            }
            return res;
        };
        loadAllCustomImagesIntoCache._v43Patched = true;
    }
})();

/* ============================================================================
   24. PATCH CONSOLIDADO (v4.4.0) — 12 HOTFIXES
   LOJA • CAMILA MULTI-MTS HORIZONTAL + ARRASTE + AUTOCORREÇÃO • PLAY RETANGULAR
   AVATAR CELEBRANDO + CONFETE + APLICADOR VOXEL • PRÉ-CACHE v22 (BGs + RETRY)
   PEI MULTI-METAS (+5 MOEDAS + AUTO-SWITCH) • PROGRESSÃO LIVRE • REFORMA EIXO 5
   ============================================================================ */

/* ----------------------------------------------------------------------------
   24.1 HOTFIX 1 — BOTÃO DA LOJA (CORRIGE null.length EM getEffectiveMasterPin)
   ---------------------------------------------------------------------------- */
handleRocketRewardClick = function () {
    playSound('click');
    const masterPin = (typeof getEffectiveMasterPin === 'function') ? getEffectiveMasterPin() : null;
    const hasPin = !!(masterPin && (
        (window.AlfaAuth && typeof window.AlfaAuth.isPinConfigured === 'function')
            ? window.AlfaAuth.isPinConfigured(masterPin)
            : String(masterPin).trim().length > 0
    ));
    const needPin = !!(
        state && state.tokens && state.tokens.rules &&
        state.tokens.rules.requirePinOnRocket &&
        hasPin &&
        activeRole === 'APPLICATOR'
    );
    if (needPin) {
        requireAuth(openRewardStoreCheckoutModal);
    } else {
        openRewardStoreCheckoutModal();
    }
};

/* ----------------------------------------------------------------------------
   24.2 HOTFIX 9 — DESBLOQUEIO MANUAL SEM DESATIVAR A PROGRESSÃO AUTOMÁTICA
   ---------------------------------------------------------------------------- */
confirmSaveModulesManager = function () {
    const chks = document.querySelectorAll('#modules-list-container .mod-checkbox');
    const unlocked = [];
    chks.forEach(c => { if (c.checked) unlocked.push(c.value); });
    if (unlocked.length === 0) unlocked.push('E1_1');

    state.unlocked = [...new Set(unlocked)];
    state.manualProgressionOverride = false;
    saveState();
    closeModals();
    playSound('win');
    renderGrid();
};

if (state && state.manualProgressionOverride) {
    state.manualProgressionOverride = false;
    saveState();
}

/* ----------------------------------------------------------------------------
   24.3 HOTFIX 4A — AVATAR VOXEL DO APLICADOR (MESMO PADRÃO DO AlfaAvatar)
   ---------------------------------------------------------------------------- */
const APPLICATOR_AVATAR_PRESETS = {
    M: {
        skin: '#eab890',
        hairColor: '#3b2f2f',
        hatColor: '#4a6fa5',
        shirtColor: '#f8f9fa',
        jacketColor: '#3b5b8c',
        pantsColor: '#2f4160',
        shoesColor: '#343a40',
        bg: '#b6e3f4',
        eyes: 'open',
        eyebrows: 'flat',
        mouth: 'smile',
        cheeks: 'none',
        nose: 'small',
        glasses: 'round',
        outfit: 'suit',
        hair: 'short',
        headgear: 'none'
    },
    F: {
        skin: '#f5d0b0',
        hairColor: '#533629',
        hatColor: '#4a6fa5',
        shirtColor: '#f8f9fa',
        jacketColor: '#5ba8a0',
        pantsColor: '#495057',
        shoesColor: '#343a40',
        bg: '#ffd5dc',
        eyes: 'open',
        eyebrows: 'soft',
        mouth: 'smile',
        cheeks: 'blush',
        nose: 'small',
        glasses: 'none',
        outfit: 'coat',
        hair: 'longWavy',
        headgear: 'none'
    }
};

function getActiveApplicatorAvatarConfig() {
    const g = (typeof getActiveApplicatorGender === 'function') ? getActiveApplicatorGender() : 'M';
    return APPLICATOR_AVATAR_PRESETS[g] || APPLICATOR_AVATAR_PRESETS.M;
}

function hydrateApplicatorAvatarIntoElement(el) {
    if (!el) return;
    if (window.AlfaAvatar && typeof window.AlfaAvatar.renderBadge === 'function') {
        window.AlfaAvatar.renderBadge(el, getActiveApplicatorAvatarConfig(), 'badge');
    } else if (typeof STUDENT_FALLBACK_AVATAR_SVG !== 'undefined') {
        el.innerHTML = STUDENT_FALLBACK_AVATAR_SVG;
    }
}

hydrateAllStudentMiniAvatars = function (rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll('[data-student-avatar="1"]').forEach(el => hydrateStudentAvatarIntoElement(el));
    rootEl.querySelectorAll('[data-applicator-avatar="1"]').forEach(el => hydrateApplicatorAvatarIntoElement(el));
};

buildPossessionCompositeHTML = function (pronounWord) {
    const clean = String(pronounWord || '').replace(/-/g, '').trim().toUpperCase();
    const map = (session && session.posseSetup && session.posseSetup.map) ? session.posseSetup.map : {};
    const noun = map[clean] || (clean.endsWith('A') ? 'BOLA' : 'BOLO');
    const isMe = (clean === 'MEU' || clean === 'MINHA');
    const isYou = (clean === 'SEU' || clean === 'SUA');
    const isUs = (clean === 'NOSSO' || clean === 'NOSSA');

    let avatarsHTML = '';
    if (isMe) {
        avatarsHTML = `<span class="posse-mini-avatar" data-student-avatar="1"></span>`;
    } else if (isYou) {
        avatarsHTML = `<span class="posse-mini-avatar" data-applicator-avatar="1"></span>`;
    } else if (isUs) {
        avatarsHTML = `<span class="posse-mini-avatar" data-student-avatar="1"></span><span class="posse-mini-avatar" data-applicator-avatar="1"></span>`;
    }

    const objVisual = getWordVisualRepresentationHTML(noun, 2.2);
    return `
        <div class="posse-composite-scene" title="${clean} ${noun}">
            <div class="posse-composite-avatars">${avatarsHTML}</div>
            <span class="posse-plus-dot">+</span>
            <div>${objVisual}</div>
        </div>
    `;
};

renderPosseStage0Observational = function (modelArea, compArea, badge, abaDock) {
    clearPosseSequenceTimers();
    if (abaDock) abaDock.style.display = 'none';
    badge.innerText = 'Etapa 0 • Pareamento de Posse';
    modelArea.innerHTML = '';
    compArea.innerHTML = '';

    const setup = session.posseSetup;
    const isF = (setup.gender === 'F');
    const pMe = isF ? 'MINHA' : 'MEU';
    const pYou = isF ? 'SUA' : 'SEU';
    const pUs = isF ? 'NOSSA' : 'NOSSO';
    const nouns = setup.nouns || (isF ? ['BOLA', 'MEIA', 'CASA'] : ['BOLO', 'CARRO', 'DADO']);

    const stageEl = document.createElement('div');
    stageEl.className = 'posse-stage';
    stageEl.innerHTML = `
        <div id="posse-prompt-banner" class="posse-prompt-banner">Qual você quer para você?</div>
        <div class="posse-zones-grid">
            <div id="posse-zone-me" class="posse-zone">
                <span class="posse-zone-label">${pMe}</span>
                <div class="posse-avatars-row">
                    <div class="posse-avatar-slot" data-student-avatar="1"></div>
                </div>
                <div id="posse-slot-me" class="posse-assigned-slot"></div>
            </div>
            <div id="posse-zone-you" class="posse-zone">
                <span class="posse-zone-label">${pYou}</span>
                <div class="posse-avatars-row">
                    <div class="posse-avatar-slot" data-applicator-avatar="1"></div>
                </div>
                <div id="posse-slot-you" class="posse-assigned-slot"></div>
            </div>
            <div id="posse-zone-us" class="posse-zone">
                <span class="posse-zone-label">${pUs}</span>
                <div class="posse-avatars-row">
                    <div class="posse-avatar-slot" data-student-avatar="1"></div>
                    <div class="posse-avatar-slot" data-applicator-avatar="1"></div>
                </div>
                <div id="posse-slot-us" class="posse-assigned-slot"></div>
            </div>
        </div>
        <div id="posse-pick-row" class="posse-pick-row"></div>
    `;

    compArea.appendChild(stageEl);
    hydrateAllStudentMiniAvatars(stageEl);

    const pickRow = stageEl.querySelector('#posse-pick-row');
    const banner = stageEl.querySelector('#posse-prompt-banner');
    let picked = false;

    const assignToZone = (zoneKey, pronoun, noun) => {
        const zoneEl = stageEl.querySelector(`#posse-zone-${zoneKey}`);
        const slotEl = stageEl.querySelector(`#posse-slot-${zoneKey}`);
        stageEl.querySelectorAll('.posse-zone').forEach(z => z.classList.remove('zone-active'));
        if (zoneEl) zoneEl.classList.add('zone-active');
        if (slotEl) {
            slotEl.innerHTML = `<div class="posse-assigned-slot">${getWordVisualRepresentationHTML(noun, 2.3)}</div>`;
        }
        setup.map[pronoun] = noun;
        const phrase = `${pronoun.toLowerCase()} ${noun.toLowerCase()}`;
        if (banner) banner.innerText = `${pronoun} ${noun}`;
        speakTTS(phrase, true);
    };

    nouns.forEach(noun => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'posse-pick-card';
        card.dataset.noun = noun;
        card.innerHTML = `${getWordVisualRepresentationHTML(noun, 2.8)}<span style="font-size:0.86rem; font-weight:900; color:var(--text);">${noun}</span>`;
        card.onclick = () => {
            if (picked) return;
            picked = true;
            playSound('win');
            card.classList.add('picked');

            const rest = nouns.filter(n => n !== noun);
            const secondNoun = rest[0] || nouns[1] || noun;
            const thirdNoun = rest[1] || nouns[2] || noun;

            assignToZone('me', pMe, noun);

            const t1 = setTimeout(() => {
                const c2 = pickRow.querySelector(`[data-noun="${secondNoun}"]`);
                if (c2) c2.classList.add('picked');
                assignToZone('you', pYou, secondNoun);
            }, 2000);

            const t2 = setTimeout(() => {
                const c3 = pickRow.querySelector(`[data-noun="${thirdNoun}"]`);
                if (c3) c3.classList.add('picked');
                assignToZone('us', pUs, thirdNoun);
            }, 4000);

            const t3 = setTimeout(() => {
                setup.completed = true;
                renderTrial();
            }, 6000);

            posseSequenceTimers.push(t1, t2, t3);
        };
        pickRow.appendChild(card);
    });

    const tIntro = setTimeout(() => speakTTS('Qual você quer para você?', true), 300);
    posseSequenceTimers.push(tIntro);
};

/* ----------------------------------------------------------------------------
   24.4 HOTFIX 6 — BOTÃO RETANGULAR DE ANIMAÇÃO ABAIXO DE CADA CARTÃO DE VERBO
   ---------------------------------------------------------------------------- */
function wrapCardWithRectangularVerbPlayButton(cardEl, maxPlays = 3) {
    if (!cardEl || !cardEl.parentNode) return cardEl;
    const stripImg = cardEl.querySelector('.verb-strip-img');
    if (!stripImg) return cardEl;

    attachVerbStripAutoFreeze(cardEl);
    if (cardEl.parentNode.classList && cardEl.parentNode.classList.contains('verb-card-stack')) {
        return cardEl.parentNode;
    }

    const stack = document.createElement('div');
    stack.className = 'verb-card-stack';
    cardEl.parentNode.insertBefore(stack, cardEl);
    stack.appendChild(cardEl);

    const limited = (typeof maxPlays === 'number' && maxPlays > 0);
    let remaining = limited ? maxPlays : Infinity;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'verb-play-rect-btn';
    btn.title = 'Reproduzir ação';
    btn.innerHTML = limited
        ? `${VERB_PLAY_SVG}<span>Ver ação</span><span class="verb-play-count-pill">${remaining}</span>`
        : `${VERB_PLAY_SVG}<span>Ver ação</span>`;

    const stopEv = (ev) => {
        ev.stopPropagation();
    };
    btn.addEventListener('pointerdown', stopEv);
    btn.addEventListener('mousedown', stopEv);
    btn.addEventListener('touchstart', stopEv, { passive: true });
    btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        ev.preventDefault();
        if (limited && remaining <= 0) return;
        const imgNow = cardEl.querySelector('.verb-strip-img');
        if (!imgNow) return;
        playSound('click');
        triggerVerbStripPlay(imgNow);
        if (limited) {
            remaining--;
            const pill = btn.querySelector('.verb-play-count-pill');
            if (pill) pill.innerText = String(remaining);
            if (remaining <= 0) {
                btn.disabled = true;
                btn.classList.add('exhausted');
            }
        }
    });

    stack.appendChild(btn);
    return stack;
}

attachComparisonVerbPlayButton = function (cardEl, word, maxPlays = 3) {
    if (!cardEl) return;
    const cleanKey = String(word || '').replace(/-/g, '').trim().toUpperCase();
    const meta = (typeof getVerbStripMeta === 'function') ? getVerbStripMeta(cleanKey) : null;
    if (!meta) return;
    // Aguarda estar inserido no DOM antes de embrulhar
    setTimeout(() => wrapCardWithRectangularVerbPlayButton(cardEl, maxPlays), 0);
};

/* ----------------------------------------------------------------------------
   24.5 HOTFIX 2 & 3 — CAMILA MULTI-MTS HORIZONTAL + ARRASTE + AUTOCORREÇÃO
   ---------------------------------------------------------------------------- */
(function fixCamilaMultiMtsStatsTotals() {
    const origStartCamila = startCamilaCycleModule;
    startCamilaCycleModule = function (modId, forcedStage = null) {
        origStartCamila(modId, forcedStage);
        if (!session || session.phase !== modId || !session.camilaGroups) return;
        const gLen = session.camilaGroups.length;
        const wLen = (session.camilaTrio || []).length;
        const stg = session.camilaStage;

        if (stg === 'PRETEST') {
            if (session.stats.c1) session.stats.c1.total = session.activeCycles.includes(1) ? gLen : 0;
            if (session.stats.c2) session.stats.c2.total = session.activeCycles.includes(2) ? gLen : 0;
        } else if (stg === 'PRETRAIN') {
            if (session.stats.c1) session.stats.c1.total = wLen;
            if (session.stats.c2) session.stats.c2.total = gLen;
        } else if (stg === 'TRAIN') {
            if (session.stats.c1) session.stats.c1.total = gLen;
            if (session.stats.c2) session.stats.c2.total = gLen;
        } else if (stg === 'PROBE') {
            if (session.stats.c1) session.stats.c1.total = gLen;
            if (session.stats.c2) session.stats.c2.total = gLen;
            if (session.stats.c3) session.stats.c3.total = wLen;
            if (session.stats.c4) session.stats.c4.total = session.activeCycles.includes(4) ? gLen : 0;
        }
    };
})();

renderCamilaMultiMTSBoard = function (groupWords, mode, modelArea, compArea, badge, badgeText) {
    badge.innerText = badgeText;
    modelArea.innerHTML = '';
    modelArea.style.minHeight = '0px';
    compArea.innerHTML = '';

    const words = Array.isArray(groupWords) ? [...groupWords] : [];
    const topoClass = getTopographicClasses();
    const isP3 = !!(session && typeof PACKAGE_3_MODULE_IDS !== 'undefined' && PACKAGE_3_MODULE_IDS.has(session.phase));
    const isColorDesmame = (mode === 'COLOR_BLACK');

    const renderVisual = (clean, sizePx, role) => {
        if (isP3 && typeof buildPackage3VisualHTML === 'function') {
            return buildPackage3VisualHTML(clean, sizePx, role);
        }
        const verbHtml = buildVerbStripHTML(clean, sizePx, role);
        if (verbHtml) return verbHtml;
        return getWordVisualRepresentationHTML(clean, sizePx / 30);
    };

    const pairs = words.map(raw => {
        const clean = String(raw).replace(/-/g, '').trim().toUpperCase();
        let leftHTML = clean;
        let rightHTML = clean;

        if (mode === 'BB') {
            leftHTML = renderVisual(clean, 86, 'model');
            rightHTML = renderVisual(clean, 86, 'comparison');
        } else if (mode === 'BCC') {
            leftHTML = `<div style="display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px;">
                ${renderVisual(clean, 78, 'model')}
                <span style="font-size:1.35rem; font-weight:900; color:#0F172A;">${formatStimulusTextHTML(clean, session.phase, false, true)}</span>
            </div>`;
            rightHTML = `<span style="font-size:1.65rem; font-weight:900;">${formatStimulusTextHTML(clean, session.phase, false, true)}</span>`;
        } else if (mode === 'BC') {
            leftHTML = renderVisual(clean, 86, 'model');
            rightHTML = `<span style="font-size:1.65rem; font-weight:900;">${formatStimulusTextHTML(clean, session.phase, false, true)}</span>`;
        } else if (mode === 'CB') {
            leftHTML = `<span style="font-size:1.65rem; font-weight:900;">${formatStimulusTextHTML(clean, session.phase, false, true)}</span>`;
            rightHTML = renderVisual(clean, 86, 'comparison');
        } else if (isColorDesmame) {
            leftHTML = `<span style="font-size:1.65rem; font-weight:900;">${formatStimulusTextHTML(clean, session.phase, true, false)}</span>`;
            rightHTML = `<span style="font-size:1.65rem; font-weight:900; color:#0F172A;">${clean}</span>`;
        }

        return { id: clean, leftHTML, rightHTML, speak: clean };
    });

    const board = renderHorizontalMultiMTSBoard(compArea, pairs, {
        topoClass,
        onModelTap: (p, cardM) => {
            const img = cardM.querySelector('.verb-strip-img');
            if (img) triggerVerbStripPlay(img);
        },
        onPairError: (cardC, boardEl) => {
            if (session.camilaStage === 'PRETEST') {
                session.preTestErrorsCount = (session.preTestErrorsCount || 0) + 1;
                if (session.preTestErrorsCount >= 3) {
                    blockClicks = true;
                    setTimeout(() => abortCamilaPretestToTraining(), 380);
                    return;
                }
            }
            if (session.camilaStage === 'PROBE' || session.attemptsOnCurrent >= 3) {
                handleAnswer(false, boardEl);
            }
        }
    });

    // Botões retangulares de animação abaixo de cada cartão que tiver tira de verbo
    const rowModels = board.querySelector('.mm-row-models');
    const rowComps = board.querySelector('.mm-row-comps');
    if (rowModels) {
        rowModels.querySelectorAll('.mm-card').forEach(c => {
            if (c.querySelector('.verb-strip-img')) wrapCardWithRectangularVerbPlayButton(c, 0);
        });
    }
    if (rowComps) {
        rowComps.querySelectorAll('.mm-card').forEach(c => {
            if (c.querySelector('.verb-strip-img')) wrapCardWithRectangularVerbPlayButton(c, 3);
        });
    }

    if (isP3) hydrateAllStudentMiniAvatars(compArea);

    // Mantém o Bottom Sheet ABA disponível para mediação/validação no modo Arraste com autocorreção
    const abaDock = document.getElementById('aba-dock');
    if (abaDock) abaDock.style.display = 'flex';
};

/* ----------------------------------------------------------------------------
   24.6 HOTFIX 5 — PRÉ-CACHE OFFLINE v22 (BGs, RETRY E PRÉ-DECODIFICAÇÃO)
   ---------------------------------------------------------------------------- */
const ALFAMTS_OFFLINE_PKG_VERSION = 'alfamts-offline-v22';

runFullOfflinePrecache = async function (onCompleteCallback) {
    const hasOAuthCode = new URLSearchParams(window.location.search).has('code');
    const alreadyDone = localStorage.getItem('alfamts_precache_done_v') === ALFAMTS_OFFLINE_PKG_VERSION;
    const wasSkipped = sessionStorage.getItem('alfamts_precache_skipped') === '1';

    if (hasOAuthCode || alreadyDone || wasSkipped || !navigator.onLine || !('caches' in window) || typeof getFullOfflineAssetsManifest !== 'function') {
        setTimeout(() => {
            if (typeof onCompleteCallback === 'function') onCompleteCallback();
        }, hasOAuthCode ? 120 : 450);
        return;
    }

    const box = document.getElementById('splash-precache-box');
    if (box) box.style.display = 'flex';

    isOfflinePrecacheRunning = true;
    precacheAborted = false;
    window._v40PendingBootEnter = onCompleteCallback;

    const cacheUrlWithRetry = async (cache, url, attempts = 2) => {
        const existing = await cache.match(url, { ignoreSearch: true });
        if (existing) return true;
        for (let a = 0; a < attempts; a++) {
            if (precacheAborted) return false;
            const res = await fetchWithTimeout(url, 8000);
            if (res && res.ok) {
                try {
                    await cache.put(url, res.clone());
                    return true;
                } catch (e) {}
            }
        }
        return false;
    };

    try {
        const manifest = getFullOfflineAssetsManifest();
        const seen = new Set();
        const queue = [];
        (manifest.groups || []).forEach(grp => {
            (grp.urls || []).forEach(u => {
                if (!seen.has(u)) {
                    seen.add(u);
                    queue.push({ url: u, label: grp.label });
                }
            });
        });

        const total = Math.max(1, queue.length);
        const cache = await caches.open(ALFAMTS_OFFLINE_PKG_VERSION);
        const batchSize = 6;
        let processed = 0;
        let coreAndBgFailed = 0;

        updatePrecacheProgressUI(0, `Baixando pacote offline (0/${total})...`);

        for (let i = 0; i < queue.length; i += batchSize) {
            if (precacheAborted) return;
            const batch = queue.slice(i, i + batchSize);
            const curLabel = batch[0] ? batch[0].label : 'Baixando recursos offline...';

            await Promise.allSettled(batch.map(async (item) => {
                const ok = await cacheUrlWithRetry(cache, item.url, 2);
                if (!ok && (item.url.includes('/bg/') || item.url.endsWith('.js') || item.url.endsWith('.css'))) {
                    coreAndBgFailed++;
                }
            }));

            if (precacheAborted) return;
            processed = Math.min(total, i + batch.length);
            const pct = Math.round((processed / total) * 100);
            updatePrecacheProgressUI(pct, `${curLabel} (${processed}/${total})`);
        }

        // Pré-decodifica os BGs principais na memória para abertura instantânea
        [
            './assets/img/bg/bg-gatekeeper.webp',
            './assets/img/bg/bg-lobby.webp',
            './assets/img/bg/bg-home.webp',
            './assets/img/bg/bg-game-default.webp'
        ].forEach(bgUrl => {
            const im = new Image();
            im.src = bgUrl;
        });

        if (precacheAborted) return;
        if (coreAndBgFailed === 0) {
            localStorage.setItem('alfamts_precache_done_v', ALFAMTS_OFFLINE_PKG_VERSION);
        }
        isOfflinePrecacheRunning = false;
        window._v40PendingBootEnter = null;

        if (window.AlfaAnimations && typeof window.AlfaAnimations.completePrecacheSplash === 'function') {
            window.AlfaAnimations.completePrecacheSplash(onCompleteCallback);
        } else {
            updatePrecacheProgressUI(100, 'Pacote offline pronto!');
            setTimeout(() => {
                if (typeof onCompleteCallback === 'function') onCompleteCallback();
            }, 350);
        }
    } catch (err) {
        isOfflinePrecacheRunning = false;
        window._v40PendingBootEnter = null;
        if (typeof onCompleteCallback === 'function') onCompleteCallback();
    }
};

/* ----------------------------------------------------------------------------
   24.7 HOTFIX 7 & 4B — PEI MULTI-METAS (+5 MOEDAS + DANCINHA + CONFETE + SWITCH)
   ---------------------------------------------------------------------------- */
let peiGoalsDraft = [];
let peiActiveDraftIdx = 0;
let pendingPeiGoalCelebration = null;
let pendingPeiSwitchAnim = false;

function ensurePeiGoalsState(st) {
    if (!st || typeof st !== 'object') return;
    if (!Array.isArray(st.peiGoals) || st.peiGoals.length === 0) {
        const initialItems = Array.isArray(st.dailyQueue) ? [...st.dailyQueue].slice(0, 5) : [];
        st.peiGoals = [{ id: 'goal_1', title: 'Meta 1', items: initialItems, completed: false }];
        st.activePeiGoalIdx = 0;
    }
    if (typeof st.activePeiGoalIdx !== 'number' || st.activePeiGoalIdx < 0 || st.activePeiGoalIdx >= st.peiGoals.length) {
        st.activePeiGoalIdx = 0;
    }
    const activeGoal = st.peiGoals[st.activePeiGoalIdx];
    st.dailyQueue = Array.isArray(activeGoal.items) ? [...activeGoal.items].slice(0, 5) : [];
}

if (state) ensurePeiGoalsState(state);

(function installPeiGoalsNormalizationHook() {
    if (typeof normalizeStudentState === 'function' && !normalizeStudentState._v44PeiPatched) {
        const origNorm = normalizeStudentState;
        normalizeStudentState = function (st) {
            origNorm(st);
            ensurePeiGoalsState(st);
        };
        normalizeStudentState._v44PeiPatched = true;
    }
})();

function renderPeiGoalsTabsDraft() {
    const bar = document.getElementById('pei-goals-tabs-bar');
    const titleInp = document.getElementById('pei-goal-title-input');
    const delBtn = document.getElementById('btn-pei-delete-goal');
    if (!bar) return;

    bar.innerHTML = '';
    peiGoalsDraft.forEach((g, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `pei-goal-tab-btn ${idx === peiActiveDraftIdx ? 'active' : ''} ${g.completed ? 'goal-done' : ''}`;
        btn.innerHTML = `<span>${g.title || ('Meta ' + (idx + 1))}</span>${g.completed ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>' : ''}`;
        btn.onclick = () => {
            playSound('click');
            peiGoalsDraft[peiActiveDraftIdx].items = [...dailyQueueDraft];
            peiActiveDraftIdx = idx;
            dailyQueueDraft = [...(peiGoalsDraft[idx].items || [])];
            renderPeiGoalsTabsDraft();
            renderDailyQueueDraftList();
        };
        bar.appendChild(btn);
    });

    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'pei-goal-add-btn';
    addBtn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> Nova Meta`;
    addBtn.onclick = () => {
        playSound('click');
        peiGoalsDraft[peiActiveDraftIdx].items = [...dailyQueueDraft];
        const nextNum = peiGoalsDraft.length + 1;
        peiGoalsDraft.push({ id: 'goal_' + Date.now(), title: `Meta ${nextNum}`, items: [], completed: false });
        peiActiveDraftIdx = peiGoalsDraft.length - 1;
        dailyQueueDraft = [];
        renderPeiGoalsTabsDraft();
        renderDailyQueueDraftList();
    };
    bar.appendChild(addBtn);

    if (titleInp && peiGoalsDraft[peiActiveDraftIdx]) {
        titleInp.value = peiGoalsDraft[peiActiveDraftIdx].title || `Meta ${peiActiveDraftIdx + 1}`;
    }
    if (delBtn) delBtn.disabled = peiGoalsDraft.length <= 1;
}

function updateActivePeiGoalDraftTitle(val) {
    if (!peiGoalsDraft[peiActiveDraftIdx]) return;
    peiGoalsDraft[peiActiveDraftIdx].title = String(val || '').trim() || `Meta ${peiActiveDraftIdx + 1}`;
    const tabs = document.querySelectorAll('#pei-goals-tabs-bar .pei-goal-tab-btn');
    if (tabs[peiActiveDraftIdx]) {
        const sp = tabs[peiActiveDraftIdx].querySelector('span');
        if (sp) sp.innerText = peiGoalsDraft[peiActiveDraftIdx].title;
    }
}

function deleteActivePeiGoalDraft() {
    if (peiGoalsDraft.length <= 1) return;
    playSound('click');
    peiGoalsDraft.splice(peiActiveDraftIdx, 1);
    peiActiveDraftIdx = Math.max(0, peiActiveDraftIdx - 1);
    dailyQueueDraft = [...(peiGoalsDraft[peiActiveDraftIdx].items || [])];
    renderPeiGoalsTabsDraft();
    renderDailyQueueDraftList();
}

openDailyQueueModal = function () {
    playSound('click');
    ensurePeiGoalsState(state);
    peiGoalsDraft = JSON.parse(JSON.stringify(state.peiGoals));
    peiActiveDraftIdx = state.activePeiGoalIdx || 0;
    dailyQueueDraft = [...(peiGoalsDraft[peiActiveDraftIdx].items || [])];

    const axisSel = document.getElementById('dq-axis-select');
    if (axisSel && !axisSel.value) axisSel.value = 'EIXO_BASE';
    onDailyQueueAxisChange();
    renderPeiGoalsTabsDraft();
    renderDailyQueueDraftList();

    const modal = document.getElementById('modal-daily-queue');
    if (modal) modal.style.display = 'flex';
};

saveDailyQueueChanges = function () {
    if (peiGoalsDraft[peiActiveDraftIdx]) {
        peiGoalsDraft[peiActiveDraftIdx].items = [...dailyQueueDraft].slice(0, 5);
    }
    state.peiGoals = JSON.parse(JSON.stringify(peiGoalsDraft));
    state.activePeiGoalIdx = peiActiveDraftIdx;
    state.dailyQueue = [...(state.peiGoals[state.activePeiGoalIdx].items || [])];
    saveState();
    playSound('win');
    closeDailyQueueModal();
    renderGrid();
};

const _origToggleDQ_v44 = toggleModuleInDailyQueue;
toggleModuleInDailyQueue = function (modId) {
    ensurePeiGoalsState(state);
    const res = _origToggleDQ_v44(modId);
    if (state.peiGoals[state.activePeiGoalIdx]) {
        state.peiGoals[state.activePeiGoalIdx].items = [...state.dailyQueue];
        saveState();
    }
    return res;
};

function checkAndAdvancePeiGoalMastery() {
    ensurePeiGoalsState(state);
    const curIdx = state.activePeiGoalIdx || 0;
    const goal = state.peiGoals[curIdx];
    if (!goal || goal.completed || !Array.isArray(goal.items) || goal.items.length === 0) return null;

    const allMastered = goal.items.every(id => isModuleMasteredStatus(getModuleProgress(id).status));
    if (!allMastered) return null;

    goal.completed = true;
    awardTokensToActiveStudent(5, `Meta do PEI concluída: ${goal.title}`);

    const nextIdx = state.peiGoals.findIndex((g, idx) => idx > curIdx && !g.completed && Array.isArray(g.items) && g.items.length > 0);
    let nextTitle = null;
    if (nextIdx >= 0) {
        state.activePeiGoalIdx = nextIdx;
        state.dailyQueue = [...state.peiGoals[nextIdx].items];
        nextTitle = state.peiGoals[nextIdx].title;
        pendingPeiSwitchAnim = true;
    }
    saveState();
    return { completedTitle: goal.title, nextTitle };
}

/* Hook no Modal de Resultado: Avatar Celebrando + Confete + Banner da Meta PEI */
(function installV44CelebrationAndPeiHooks() {
    if (typeof showResultModal === 'function' && !showResultModal._v44Patched) {
        const origShowResult = showResultModal;
        showResultModal = function (isSuccess, accuracy, avgLatency, prog) {
            pendingPeiGoalCelebration = isSuccess ? checkAndAdvancePeiGoalMastery() : null;
            origShowResult(isSuccess, accuracy, avgLatency, prog);

            const avatarStage = document.getElementById('result-avatar-stage');
            const banner = document.getElementById('result-streak-banner');

            if (isSuccess) {
                if (avatarStage && window.AlfaAvatar && typeof window.AlfaAvatar.renderBadge === 'function') {
                    window.AlfaAvatar.renderBadge(avatarStage, state.avatar, 'celebrate');
                }
                if (window.AlfaAnimations && typeof window.AlfaAnimations.playConfettiBurst === 'function') {
                    window.AlfaAnimations.playConfettiBurst(pendingPeiGoalCelebration ? 2500 : 1900, pendingPeiGoalCelebration ? 72 : 48);
                }
            }

            if (pendingPeiGoalCelebration && banner && banner.parentNode) {
                const oldBanner = document.getElementById('pei-goal-celebration-banner');
                if (oldBanner) oldBanner.remove();
                const div = document.createElement('div');
                div.id = 'pei-goal-celebration-banner';
                div.className = 'pei-celebration-banner';
                div.innerHTML = pendingPeiGoalCelebration.nextTitle
                    ? `${pendingPeiGoalCelebration.completedTitle} concluída! +5 moedas • Avançando para ${pendingPeiGoalCelebration.nextTitle}`
                    : `${pendingPeiGoalCelebration.completedTitle} concluída! +5 moedas • Todas as metas do PEI finalizadas!`;
                banner.parentNode.insertBefore(div, banner);
            } else {
                const oldBanner = document.getElementById('pei-goal-celebration-banner');
                if (oldBanner) oldBanner.remove();
            }
        };
        showResultModal._v44Patched = true;
    }

    if (typeof renderGrid === 'function' && !renderGrid._v44PeiHeaderPatched) {
        const origRenderGrid = renderGrid;
        renderGrid = function () {
            ensurePeiGoalsState(state);
            origRenderGrid();
            const peiPage = document.querySelector('#carousel-track .carousel-page[data-axis="DAILY_QUEUE"]');
            if (peiPage) {
                const divider = peiPage.querySelector('.axis-section-divider');
                const activeGoal = state.peiGoals[state.activePeiGoalIdx];
                if (divider && activeGoal) {
                    const totalG = state.peiGoals.length;
                    const idxLabel = totalG > 1 ? ` (${state.activePeiGoalIdx + 1}/${totalG})` : '';
                    divider.innerText = `${activeGoal.title}${idxLabel} • ${divider.innerText}`;
                }
                if (pendingPeiSwitchAnim && window.AlfaAnimations && typeof window.AlfaAnimations.animatePeiGoalSwitch === 'function') {
                    pendingPeiSwitchAnim = false;
                    window.AlfaAnimations.animatePeiGoalSwitch(peiPage);
                }
            }
        };
        renderGrid._v44PeiHeaderPatched = true;
    }
})();

/* ----------------------------------------------------------------------------
   24.8 HOTFIX 10, 11 & 12 — REFORMA DO EIXO 5 (E5_3, E5_5 WH e E5_7 ORAL/LEITORA)
   ---------------------------------------------------------------------------- */
function splitSentenceIntoSyntacticChunks(sentenceStr) {
    const clean = String(sentenceStr || '').trim();
    if (!clean) return ['O gato', 'bebeu o leite.'];
    if (clean.includes('/')) {
        return clean.split('/').map(s => s.trim()).filter(Boolean);
    }
    const words = clean.split(/\s+/).filter(Boolean);
    if (words.length <= 3) return [clean];
    // Agrupa sujeito (2 palavras: artigo + substantivo), verbo + objeto e locativo
    if (words.length === 4) {
        return [words.slice(0, 2).join(' '), words.slice(2).join(' ')];
    }
    if (words.length === 5) {
        return [words.slice(0, 2).join(' '), words.slice(2, 4).join(' '), words.slice(4).join(' ')];
    }
    return [words.slice(0, 2).join(' '), words.slice(2, 4).join(' '), words.slice(4).join(' ')];
}

function renderSyntacticGroupingFixed(sentenceStr, modelArea, compArea, badge, abaDock) {
    badge.innerText = '5.3 Agrupamento Sintático';
    modelArea.innerHTML = '';
    compArea.innerHTML = '';

    const chunks = splitSentenceIntoSyntacticChunks(sentenceStr);
    const topoClass = getTopographicClasses();
    let activeChunkIdx = 0;

    const wrap = document.createElement('div');
    wrap.className = 'syntactic-phrase-wrap';
    const chunkEls = [];

    chunks.forEach((txt, idx) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `syntactic-chunk-card ${topoClass} ${idx === 0 ? 'active-chunk' : ''}`;
        card.innerHTML = formatStimulusTextHTML(txt, session.phase, false, true);
        card.onclick = () => {
            if (blockClicks) return;
            playSound('click');
            card.classList.remove('active-chunk');
            card.classList.add('done-chunk');
            activeChunkIdx = Math.min(chunks.length, idx + 1);
            chunkEls.forEach((el, j) => {
                el.classList.toggle('active-chunk', j === activeChunkIdx);
            });
        };
        chunkEls.push(card);
        wrap.appendChild(card);

        if (idx < chunks.length - 1) {
            const sep = document.createElement('span');
            sep.className = 'syntactic-pause-bar';
            sep.innerText = '/';
            wrap.appendChild(sep);
        }
    });

    modelArea.appendChild(wrap);
    compArea.innerHTML = `<div style="font-size:0.9rem; font-weight:800; color:var(--text-light);">Leia em blocos com pausa natural • Toque cada bloco ao ler e valide abaixo</div>`;
    if (abaDock) abaDock.style.display = 'flex';
}

function renderSyntacticWHFixed(target, modelArea, compArea, badge) {
    const topoClass = getTopographicClasses();
    const numOpts = getEffectiveOptsForCurrentSession();
    badge.innerText = '5.5 Compreensão (WH)';

    modelArea.innerHTML = `
        <div class="model-card sentence-mode ${topoClass}" style="margin-bottom:8px;">
            <div>${formatStimulusTextHTML(target.sentence, session.phase, false, true)}</div>
            <div style="font-size:1.35rem; color:var(--primary-dark); margin-top:10px;">${target.question}</div>
        </div>
    `;

    const opts = shuffleArray([target.correct, ...(target.distractors || []).slice(0, numOpts - 1)]);
    opts.forEach(opt => {
        const btn = document.createElement('div');
        btn.className = `comp-card ${topoClass}`;
        btn.style.fontSize = '1.45rem';
        btn.innerHTML = formatStimulusTextHTML(opt, session.phase, false, true);
        const isCorrect = (opt === target.correct);
        btn.dataset.correct = String(isCorrect);
        // Toque direto (respeita holdToSelectMs, nunca exige drag sobre o texto)
        attachHoldToSelectBehavior(btn, () => handleAnswer(isCorrect, btn));
        compArea.appendChild(btn);
    });
}

renderOralVsReadingCompTrial = function (trialObj, modelArea, compArea, badge) {
    const isOral = (trialObj.mode === 'ORAL');
    const topoClass = getTopographicClasses();
    const qTypeMap = { LITERAL: 'Literal', INFERENTIAL: 'Inferencial', SEQUENCE: 'Sequência' };
    const qLabel = qTypeMap[trialObj.qType] || 'Pergunta';

    badge.innerText = isOral
        ? `5.7 Modo A • Compreensão Oral (${qLabel})`
        : `5.7 Modo B • Compreensão Leitora (${qLabel})`;

    const wrap = document.createElement('div');
    wrap.style.cssText = 'display:flex; flex-direction:column; align-items:center; width:100%; max-width:840px; gap:10px;';

    if (isOral) {
        const playRow = document.createElement('div');
        playRow.style.cssText = 'display:flex; align-items:center; gap:12px; flex-wrap:wrap; justify-content:center;';
        const playPassageBtn = document.createElement('button');
        playPassageBtn.type = 'button';
        playPassageBtn.className = 'model-audio-btn';
        playPassageBtn.style.cssText = 'width:auto; padding:12px 22px; border-radius:18px; gap:10px;';
        playPassageBtn.innerHTML = `${UI_SVGS.volumeSm} <span style="font-size:0.98rem; font-weight:900;">Ouvir História</span>`;
        playPassageBtn.onclick = () => speakTTS(trialObj.passageText, true);

        const playQBtn = document.createElement('button');
        playQBtn.type = 'button';
        playQBtn.className = 'btn-action btn-cancel';
        playQBtn.style.padding = '12px 18px';
        playQBtn.innerHTML = `${UI_SVGS.volumeSm} Ouvir Pergunta`;
        playQBtn.onclick = () => speakTTS(trialObj.question, true);

        playRow.appendChild(playPassageBtn);
        playRow.appendChild(playQBtn);
        wrap.appendChild(playRow);

        const qCard = document.createElement('div');
        qCard.className = `model-card sentence-mode ${topoClass}`;
        qCard.style.cssText = 'font-size:1.35rem; padding:14px 20px; width:100%;';
        qCard.innerText = trialObj.question;
        wrap.appendChild(qCard);

        setTimeout(() => {
            speakTTS(session.currentTrialIdx === 0 ? trialObj.passageText : trialObj.question, true);
        }, 250);
    } else {
        stopAllActiveAudios();
        const banner = document.createElement('div');
        banner.className = 'comp-silent-protocol-banner';
        banner.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg> Modo Leitura Silenciosa — Não ler o texto em voz alta`;
        wrap.appendChild(banner);

        const pCard = document.createElement('div');
        pCard.className = 'comp-passage-card';
        pCard.innerHTML = `
            <strong style="display:block; font-size:0.82rem; color:var(--primary-dark); text-transform:uppercase; margin-bottom:6px;">${trialObj.passageTitle || ''}</strong>
            <p class="comp-passage-text ${topoClass}">${trialObj.passageText}</p>
            <div style="margin-top:12px; padding-top:10px; border-top:1.5px dashed var(--border); font-size:1.15rem; font-weight:900; color:var(--primary-dark);">${trialObj.question}</div>
        `;
        wrap.appendChild(pCard);
    }

    modelArea.appendChild(wrap);

    const opts = shuffleArray([trialObj.correct, ...(trialObj.distractors || []).slice(0, 3)]);
    opts.forEach(opt => {
        const btn = document.createElement('div');
        btn.className = `comp-card ${topoClass}`;
        btn.style.cssText = 'font-size:1.05rem; padding:12px 16px; min-height:66px; max-width:340px;';
        const isCorrect = (opt === trialObj.correct);
        btn.dataset.correct = String(isCorrect);
        btn.innerHTML = formatStimulusTextHTML(opt, session.phase, false, true);
        // Toque direto (nunca bloqueado por dragToModelMTS)
        attachHoldToSelectBehavior(btn, () => handleAnswer(isCorrect, btn));
        compArea.appendChild(btn);
    });
};

(function installAxis5FixedDispatchHook() {
    if (typeof dispatchPacote4Renderer === 'function' && !dispatchPacote4Renderer._v44Axis5Patched) {
        const origDisp = dispatchPacote4Renderer;
        dispatchPacote4Renderer = function (modelArea, compArea, badge, abaDock) {
            const curTrial = session.trials[session.currentTrialIdx];
            const counterPill = document.getElementById('trial-counter-pill');
            const done = () => {
                if (counterPill) counterPill.innerText = `${session.currentTrialIdx + 1} / ${session.trials.length}`;
                setTimeout(() => { blockClicks = false; }, state.settings.latency || 400);
                return true;
            };

            if (session && session.eidosMod && session.eidosMod.subType === 'SYNTACTIC_GROUP') {
                renderSyntacticGroupingFixed(curTrial, modelArea, compArea, badge, abaDock);
                return done();
            }
            if (session && session.eidosMod && session.eidosMod.subType === 'SYNTACTIC_WH') {
                renderSyntacticWHFixed(curTrial, modelArea, compArea, badge);
                return done();
            }
            return origDisp(modelArea, compArea, badge, abaDock);
        };
        dispatchPacote4Renderer._v44Axis5Patched = true;
    }
})();

/* ============================================================================
   25. PATCH v4.5.0 — SLIDE SILENCIOSO • OPÇÃO A (VER AÇÃO + TRAVA 3x)
       MODO "TREINAR MECÂNICA" (isMechanicsSandbox = true)
   ============================================================================ */

/* ----------------------------------------------------------------------------
   25.1 SLIDE DE FUSÃO SILÁBICA 100% SILENCIOSO (SEM FONEMA NEM TTS DA SÍLABA)
   ---------------------------------------------------------------------------- */
bindSyllableFusionSlider = function (trackId, consId, vowId, fillId, resultId, sylStr) {
    const trackEl = document.getElementById(trackId);
    const consEl = document.getElementById(consId);
    const vowEl = document.getElementById(vowId);
    const fillEl = document.getElementById(fillId);
    const resultEl = document.getElementById(resultId);
    const replayBtn = document.getElementById('btn-syl-fusion-replay');
    if (!trackEl || !consEl || !vowEl || !fillEl || !resultEl) return;

    vowEl.style.color = '#EF4444';
    vowEl.style.borderColor = '#FCA5A5';
    const firstSpan = resultEl.querySelector('span');
    if (firstSpan && typeof highlightRedVowelHTML === 'function') {
        firstSpan.innerHTML = highlightRedVowelHTML(firstSpan.textContent);
    }

    let isDragging = false, startX = 0, currentX = 0, fused = false;
    let heldKey = null;

    const getMaxSlide = () => {
        const vowWidth = vowEl.offsetWidth || 96;
        return Math.max(80, trackEl.clientWidth - consEl.offsetWidth - vowWidth - 12);
    };

    const applyX = (x) => {
        const m = getMaxSlide();
        currentX = Math.max(0, Math.min(m, x));
        consEl.style.transform = `translateX(${currentX}px)`;
        fillEl.style.width = `${currentX > 0 ? currentX + (consEl.offsetWidth / 2) : 0}px`;
    };

    const resetFusion = () => {
        fused = false;
        isDragging = false;
        heldKey = null;
        if (window.AlfaAnimations && typeof window.AlfaAnimations.stopHoldSlide === 'function') {
            window.AlfaAnimations.stopHoldSlide();
        }
        currentX = 0;
        consEl.style.display = 'flex';
        vowEl.style.display = 'flex';
        resultEl.style.display = 'none';
        trackEl.classList.remove('fused-state');
        consEl.style.transition = 'transform 0.24s ease';
        fillEl.style.transition = 'width 0.24s ease';
        consEl.style.transform = 'translateX(0px)';
        fillEl.style.width = '0px';
    };

    const completeFusion = () => {
        if (fused) return;
        fused = true;
        isDragging = false;
        heldKey = null;
        if (window.AlfaAnimations && typeof window.AlfaAnimations.stopHoldSlide === 'function') {
            window.AlfaAnimations.stopHoldSlide();
        }
        fillEl.style.transition = 'width 0.18s ease';
        fillEl.style.width = '100%';
        consEl.style.display = 'none';
        vowEl.style.display = 'none';
        resultEl.style.display = 'flex';
        trackEl.classList.add('fused-state');
        if (window.AlfaAnimations && typeof window.AlfaAnimations.pulseTarget === 'function') {
            window.AlfaAnimations.pulseTarget(resultEl);
        }
        playSound('win');

        if (session && session.isMechanicsSandbox) {
            setTimeout(() => advanceSandboxMechanic(), 650);
        }
    };

    if (replayBtn) {
        replayBtn.onclick = (e) => {
            e.stopPropagation();
            playSound('click');
            resetFusion();
        };
    }

    consEl.onpointerdown = (e) => {
        if (blockClicks || fused) return;
        isDragging = true;
        heldKey = null;
        if (window.AlfaAnimations && typeof window.AlfaAnimations.stopHoldSlide === 'function') {
            window.AlfaAnimations.stopHoldSlide();
        }
        consEl.style.transition = 'none';
        fillEl.style.transition = 'none';
        startX = e.clientX - currentX;
        if (consEl.setPointerCapture) { try { consEl.setPointerCapture(e.pointerId); } catch (err) {} }
    };

    consEl.onpointermove = (e) => {
        if (!isDragging || fused) return;
        const maxSlide = getMaxSlide();
        applyX(e.clientX - startX);
        if (currentX >= maxSlide * 0.88) completeFusion();
    };

    const endPointer = () => {
        if (!isDragging || fused) return;
        isDragging = false;
        currentX = 0;
        consEl.style.transition = 'transform 0.24s ease';
        fillEl.style.transition = 'width 0.24s ease';
        consEl.style.transform = 'translateX(0px)';
        fillEl.style.width = '0px';
    };

    consEl.onpointerup = endPointer;
    consEl.onpointercancel = endPointer;

    const onKeyUpHold = (ev) => {
        if (!document.body.contains(trackEl)) {
            window.removeEventListener('keyup', onKeyUpHold);
            return;
        }
        if (ev.key === heldKey) {
            heldKey = null;
            if (window.AlfaAnimations && typeof window.AlfaAnimations.stopHoldSlide === 'function') {
                window.AlfaAnimations.stopHoldSlide();
            }
        }
    };

    if (window._alfaSliderKeyUpFn) window.removeEventListener('keyup', window._alfaSliderKeyUpFn);
    window._alfaSliderKeyUpFn = onKeyUpHold;
    window.addEventListener('keyup', onKeyUpHold);

    activeSliderKeyHandler = (key) => {
        if (blockClicks) return;
        if (fused) {
            if (key === 'ArrowLeft') resetFusion();
            return;
        }
        if (heldKey === key) return;
        heldKey = key;
        consEl.style.transition = 'none';
        fillEl.style.transition = 'none';
        const dir = key === 'ArrowRight' ? 1 : -1;
        if (window.AlfaAnimations && typeof window.AlfaAnimations.startHoldSlide === 'function') {
            window.AlfaAnimations.startHoldSlide(
                dir,
                () => ({ currentX, maxSlide: getMaxSlide(), durationMs: 900, threshold: 0.88 }),
                (nextX) => applyX(nextX),
                () => completeFusion()
            );
        }
    };
};

/* ----------------------------------------------------------------------------
   25.2 CONTROLADOR DE REPRODUÇÃO (TRAVA 3x UNIFICADA) + OPÇÃO A ("VER AÇÃO")
   ---------------------------------------------------------------------------- */
function playVerbStripWithLimit(cardEl, maxPlays = 3) {
    if (!cardEl) return false;
    const imgNow = cardEl.querySelector('.verb-strip-img');
    if (!imgNow) return false;

    attachVerbStripAutoFreeze(cardEl);

    if (cardEl.dataset.verbPlaysLeft === undefined) {
        cardEl.dataset.verbPlaysLeft = String(maxPlays);
    }
    let left = parseInt(cardEl.dataset.verbPlaysLeft, 10);
    if (isNaN(left)) left = maxPlays;
    if (left <= 0) return false;

    left--;
    cardEl.dataset.verbPlaysLeft = String(left);
    triggerVerbStripPlay(imgNow);

    const stack = cardEl.parentNode && cardEl.parentNode.classList && cardEl.parentNode.classList.contains('verb-card-stack')
        ? cardEl.parentNode
        : null;
    const btn = stack ? stack.querySelector('.verb-play-rect-btn') : null;
    if (btn) {
        const pill = btn.querySelector('.verb-play-count-pill');
        if (pill) pill.innerText = String(left);
        if (left <= 0) {
            btn.disabled = true;
            btn.classList.add('exhausted');
        }
    }
    if (left <= 0) {
        cardEl.classList.add('verb-plays-exhausted');
    }
    return true;
}

wrapCardWithRectangularVerbPlayButton = function (cardEl, maxPlays = 3) {
    if (!cardEl || !cardEl.parentNode) return cardEl;
    if (!cardEl.querySelector('.verb-strip-img')) return cardEl;

    attachVerbStripAutoFreeze(cardEl);
    if (cardEl.parentNode.classList && cardEl.parentNode.classList.contains('verb-card-stack')) {
        return cardEl.parentNode;
    }

    cardEl.dataset.verbPlaysLeft = String(maxPlays);

    const stack = document.createElement('div');
    stack.className = 'verb-card-stack';
    cardEl.parentNode.insertBefore(stack, cardEl);
    stack.appendChild(cardEl);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'verb-play-rect-btn';
    btn.title = 'Reproduzir ação';
    btn.innerHTML = `${VERB_PLAY_SVG}<span>Ver ação</span><span class="verb-play-count-pill">${maxPlays}</span>`;

    const stopEv = (ev) => { ev.stopPropagation(); };
    btn.addEventListener('pointerdown', stopEv);
    btn.addEventListener('mousedown', stopEv);
    btn.addEventListener('touchstart', stopEv, { passive: true });
    btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        ev.preventDefault();
        if (playVerbStripWithLimit(cardEl, maxPlays)) {
            playSound('click');
        }
    });

    stack.appendChild(btn);
    return stack;
};

function attachShortTapVerbPlayForDragCard(cardEl, maxPlays = 3) {
    if (!cardEl || cardEl.dataset.verbTapBound) return;
    cardEl.dataset.verbTapBound = '1';
    cardEl.dataset.verbPlaysLeft = String(maxPlays);
    attachVerbStripAutoFreeze(cardEl);

    let sx = 0, sy = 0;
    cardEl.addEventListener('pointerdown', (e) => {
        sx = e.clientX;
        sy = e.clientY;
    });
    cardEl.addEventListener('pointerup', (e) => {
        if (blockClicks || cardEl.classList.contains('docked-hidden') || cardEl.classList.contains('paired')) return;
        if (Math.hypot(e.clientX - sx, e.clientY - sy) <= 8) {
            playVerbStripWithLimit(cardEl, maxPlays);
        }
    });
}

renderCamilaMultiMTSBoard = function (groupWords, mode, modelArea, compArea, badge, badgeText) {
    badge.innerText = badgeText;
    modelArea.innerHTML = '';
    modelArea.style.minHeight = '0px';
    compArea.innerHTML = '';

    const words = Array.isArray(groupWords) ? [...groupWords] : [];
    const topoClass = getTopographicClasses();
    const useDrag = !!(state.settings && state.settings.dragToModelMultiMTS);
    const isP3 = !!(session && typeof PACKAGE_3_MODULE_IDS !== 'undefined' && PACKAGE_3_MODULE_IDS.has(session.phase));
    const isColorDesmame = (mode === 'COLOR_BLACK');

    const renderVisual = (clean, sizePx, role) => {
        if (isP3 && typeof buildPackage3VisualHTML === 'function') {
            return buildPackage3VisualHTML(clean, sizePx, role);
        }
        const verbHtml = buildVerbStripHTML(clean, sizePx, role);
        if (verbHtml) return verbHtml;
        return getWordVisualRepresentationHTML(clean, sizePx / 30);
    };

    const pairs = words.map(raw => {
        const clean = String(raw).replace(/-/g, '').trim().toUpperCase();
        let leftHTML = clean;
        let rightHTML = clean;

        if (mode === 'BB') {
            leftHTML = renderVisual(clean, 86, 'model');
            rightHTML = renderVisual(clean, 86, 'comparison');
        } else if (mode === 'BCC') {
            leftHTML = `<div style="display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px;">
                ${renderVisual(clean, 78, 'model')}
                <span style="font-size:1.35rem; font-weight:900; color:#0F172A;">${formatStimulusTextHTML(clean, session.phase, false, true)}</span>
            </div>`;
            rightHTML = `<span style="font-size:1.65rem; font-weight:900;">${formatStimulusTextHTML(clean, session.phase, false, true)}</span>`;
        } else if (mode === 'BC') {
            leftHTML = renderVisual(clean, 86, 'model');
            rightHTML = `<span style="font-size:1.65rem; font-weight:900;">${formatStimulusTextHTML(clean, session.phase, false, true)}</span>`;
        } else if (mode === 'CB') {
            leftHTML = `<span style="font-size:1.65rem; font-weight:900;">${formatStimulusTextHTML(clean, session.phase, false, true)}</span>`;
            rightHTML = renderVisual(clean, 86, 'comparison');
        } else if (isColorDesmame) {
            leftHTML = `<span style="font-size:1.65rem; font-weight:900;">${formatStimulusTextHTML(clean, session.phase, true, false)}</span>`;
            rightHTML = `<span style="font-size:1.65rem; font-weight:900; color:#0F172A;">${clean}</span>`;
        }

        return { id: clean, leftHTML, rightHTML, speak: clean };
    });

    const board = renderHorizontalMultiMTSBoard(compArea, pairs, {
        topoClass,
        onModelTap: (p, cardM) => {
            if (cardM.querySelector('.verb-strip-img')) {
                playVerbStripWithLimit(cardM, 3);
            }
        },
        onPairError: (cardC, boardEl) => {
            if (session && session.isMechanicsSandbox) return;
            if (session.camilaStage === 'PRETEST') {
                session.preTestErrorsCount = (session.preTestErrorsCount || 0) + 1;
                if (session.preTestErrorsCount >= 3) {
                    blockClicks = true;
                    setTimeout(() => abortCamilaPretestToTraining(), 380);
                    return;
                }
            }
            if (session.camilaStage === 'PROBE' || session.attemptsOnCurrent >= 3) {
                handleAnswer(false, boardEl);
            }
        }
    });

    const rowModels = board.querySelector('.mm-row-models');
    const rowComps = board.querySelector('.mm-row-comps');

    // Modelos de cima: sem botão "Ver ação"; toque direto anima com trava de 3x
    if (rowModels) {
        rowModels.querySelectorAll('.mm-card').forEach(c => {
            if (c.querySelector('.verb-strip-img')) {
                c.dataset.verbPlaysLeft = '3';
                attachVerbStripAutoFreeze(c);
            }
        });
    }

    // Comparações de baixo: Opção A
    // Com arraste: sem botão, toque curto anima (trava 3x) e arraste encaixa
    // Sem arraste: botão retangular "Ver ação" abaixo de cada comparação (trava 3x)
    if (rowComps) {
        rowComps.querySelectorAll('.mm-card').forEach(c => {
            if (!c.querySelector('.verb-strip-img')) return;
            if (useDrag) {
                attachShortTapVerbPlayForDragCard(c, 3);
            } else {
                wrapCardWithRectangularVerbPlayButton(c, 3);
            }
        });
    }

    if (isP3) hydrateAllStudentMiniAvatars(compArea);

    const abaDock = document.getElementById('aba-dock');
    if (abaDock) abaDock.style.display = 'flex';
};

/* ----------------------------------------------------------------------------
   25.3 MODO "TREINAR MECÂNICA" (isMechanicsSandbox = true • ZERO CONTAMINAÇÃO)
   ---------------------------------------------------------------------------- */
function getTaskMechanics(modId) {
    const id = String(modId || '');
    const desc = getModuleDescriptorById(id);
    if (!desc) return [];

    const isCaa = (state && state.expressiveProfile === 'NAO_VOCAL_CAA');
    const dragMTS = !!(state && state.settings && state.settings.dragToModelMTS);
    const dragMM = !!(state && state.settings && state.settings.dragToModelMultiMTS);
    const dragCRMTS = !!(state && state.settings && state.settings.dragToModelCRMTS);
    const tCfg = getTaskConfig(id);
    const hasDMTS = !!(tCfg && tCfg.dmtsDelay > 0 && getTaskCapabilities(id).canUseDMTS);

    // Módulos puramente passivos para o aluno (sem botão de Treinar Mecânica)
    if (['E1_1', 'E3_6', 'PSEUDOPALAVRAS'].includes(id) || id.startsWith('FA_CHK_')) return [];
    if (id === 'E5_1' && !isCaa) return [];

    const mechs = [];
    const addUnique = (key) => { if (key && !mechs.includes(key)) mechs.push(key); };

    if (id.startsWith('FA_')) {
        addUnique('PHON_SLIDE');
        addUnique('MTS_AUDIO');
        addUnique('SYL_FUSION');
        return mechs;
    }

    if (id.startsWith('E4_V') || id === 'E4_N1') {
        addUnique('MTS_VERB');
        addUnique(dragMM ? 'MULTIMTS_VERB_DRAG' : 'MULTIMTS_VERB_TOUCH');
        return mechs;
    }

    if (id === 'E4_P1') {
        addUnique('POSSE_STAGE0');
        addUnique(dragMM ? 'MULTIMTS_DRAG' : 'MULTIMTS_TOUCH');
        return mechs;
    }

    if (isCamilaCycleModule(id)) {
        addUnique('MTS_AUDIO');
        addUnique(dragMM ? 'MULTIMTS_DRAG' : 'MULTIMTS_TOUCH');
        return mechs;
    }

    if (isSilWordTrainModule(id)) {
        addUnique(dragMM ? 'MULTIMTS_DRAG' : 'MULTIMTS_TOUCH');
        addUnique(dragCRMTS ? 'CRMTS_DRAG' : 'CRMTS_TOUCH');
        return mechs;
    }

    const eMod = getEffectiveEidosModules().find(m => m.id === id);
    if (eMod) {
        const st = eMod.subType;
        if (['WORD_IDENT_MM', 'CLASS_TOTAL_MM', 'CASE_GEN_MM', 'TYPO_GEN_MM', 'SEMANTIC_CAT_MM'].includes(st)) {
            if (st === 'WORD_IDENT_MM') addUnique(dragMTS ? 'MTS_DRAG' : 'MTS_TOUCH');
            addUnique(dragMM ? 'MULTIMTS_DRAG' : 'MULTIMTS_TOUCH');
        } else if (['COPY_CRMTS', 'DICT_CRMTS', 'SENTENCE_BUILD'].includes(st)) {
            addUnique(dragCRMTS ? 'CRMTS_DRAG' : 'CRMTS_TOUCH');
        } else if (st === 'ELKONIN_BOXES') {
            addUnique('ELKONIN_1');
            addUnique('ELKONIN_2');
        } else if (st === 'WORD_FORMER') {
            addUnique('WORD_FORMER');
        } else if (st === 'SYL_COUNT') {
            addUnique('SYL_COUNT');
        } else if (st === 'WORD_SPACE') {
            addUnique('WORD_SPACE');
        } else if (st === 'SYNTACTIC_GROUP') {
            addUnique('SYNTACTIC_GROUP');
        } else if (st === 'NARRATIVE_COHERENCE') {
            addUnique('INTRUDER_WORD');
        } else if (['SYNTACTIC_WH', 'ORAL_VS_READING_COMP'].includes(st)) {
            addUnique('MTS_TOUCH');
        } else {
            addUnique(hasDMTS ? 'DMTS' : (dragMTS ? 'MTS_DRAG' : 'MTS_TOUCH'));
        }
        return mechs;
    }

    if (ALL_SYLLABARY_KEYS.includes(id)) {
        addUnique(dragMTS ? 'MTS_DRAG' : 'MTS_TOUCH');
        if (!['VOGAIS', 'ENCONTROS'].includes(id)) {
            addUnique(dragMM ? 'MULTIMTS_DRAG' : 'MULTIMTS_TOUCH');
        }
        return mechs;
    }

    addUnique(dragMTS ? 'MTS_DRAG' : 'MTS_TOUCH');
    return mechs;
}

function pickParallelSandboxWords(excludeModId, count = 3) {
    const rawExcluded = (getPhasePool(excludeModId) || []).map(w => getNormalizedWordKey(typeof w === 'object' ? (w.target || w.word || '') : w));
    const excludedSet = new Set(rawExcluded.filter(Boolean));

    const candidates = Object.values(WORD_BANK).filter(e =>
        e && !e.isVerbStrip && e.familiarity <= 2 && e.count <= 2 &&
        !excludedSet.has(e.word) && hasValidVisualRepresentation(e.word)
    ).map(e => e.word);

    const picked = shuffleArray(candidates).slice(0, count);
    if (picked.length >= count) return picked;
    const fallback = ['BOLA', 'GATO', 'PATO', 'DADO', 'VELA', 'COPO'].filter(w => !excludedSet.has(w) && !picked.includes(w));
    return [...picked, ...fallback].slice(0, count);
}

function pickParallelSandboxVerbs(excludeModId, count = 3) {
    if (typeof VERB_MODULES_MATRIX === 'undefined') return ['COMER', 'BEBER', 'PULAR'].slice(0, count);
    const others = VERB_MODULES_MATRIX
        .filter(v => v.moduleId !== excludeModId)
        .map(v => v.infinitive);
    const picked = shuffleArray(others).slice(0, count);
    return picked.length >= count ? picked : ['COMER', 'BEBER', 'PULAR'].slice(0, count);
}

function ensureSandboxBadgePill() {
    let pill = document.getElementById('sandbox-indicator-pill');
    if (!pill) {
        const subBar = document.querySelector('#screen-game .game-sub-bar');
        if (subBar) {
            pill = document.createElement('div');
            pill.id = 'sandbox-indicator-pill';
            pill.className = 'sandbox-badge-pill';
            pill.innerText = 'TREINO DE MECÂNICA';
            pill.style.display = 'none';
            subBar.insertBefore(pill, subBar.firstChild);
        }
    }
    return pill;
}

function ensureSandboxDoneModal() {
    let modal = document.getElementById('modal-sandbox-done');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'modal-sandbox-done';
    modal.className = 'modal-overlay';
    modal.setAttribute('data-backdrop-close', 'true');
    modal.style.zIndex = '430';
    modal.innerHTML = `
        <div class="modal-content" style="max-width:440px; padding:26px;">
            <div style="display:flex; justify-content:center; margin-bottom:14px;">
                <div style="width:64px; height:64px; border-radius:50%; background:var(--success-light); color:var(--success); display:inline-flex; align-items:center; justify-content:center;">
                    ${UI_SVGS.checkCircle}
                </div>
            </div>
            <h2 class="modal-title" style="margin-bottom:8px;">Mecânica Praticada!</h2>
            <p class="modal-desc" style="margin-bottom:20px;">Pronto para começar a atividade real com os estímulos do módulo.</p>
            <div style="display:flex; gap:12px;">
                <button type="button" class="btn-action btn-cancel" style="flex:1;" onclick="closeSandboxDoneModal(false)">Voltar</button>
                <button type="button" class="btn-action" style="flex:1.4;" onclick="closeSandboxDoneModal(true)">Iniciar Tarefa</button>
            </div>
        </div>
    `;
    modal.addEventListener('mousedown', (e) => { backdropMouseDownTarget = e.target; });
    modal.addEventListener('mouseup', (e) => {
        if (e.target === modal && backdropMouseDownTarget === modal) closeSandboxDoneModal(false);
        backdropMouseDownTarget = null;
    });
    document.body.appendChild(modal);
    return modal;
}

function closeSandboxDoneModal(startRealTask = false) {
    const modal = document.getElementById('modal-sandbox-done');
    if (modal) modal.style.display = 'none';
    const originId = session ? session.sandboxOriginModId : null;
    const originIsEidos = !!(session && session.sandboxOriginIsEidos);
    if (session) session.isMechanicsSandbox = false;
    const pill = document.getElementById('sandbox-indicator-pill');
    if (pill) pill.style.display = 'none';

    if (startRealTask && originId) {
        triggerCardPlay(originId, originIsEidos, true);
    } else {
        openGrid();
    }
}

function startMechanicsSandbox(modId, isEidos = true) {
    const mechanics = getTaskMechanics(modId);
    if (mechanics.length === 0) return;

    closeTaskActionSheet();
    stopAllActiveAudios();
    clearAllTrialTimers();

    undoSnapshot = null;
    session = {
        phase: modId,
        eidosMod: null,
        isMechanicsSandbox: true,
        sandboxOriginModId: modId,
        sandboxOriginIsEidos: !!isEidos,
        sandboxQueue: mechanics,
        sandboxIdx: 0,
        activeVar: 1,
        activeGear: null,
        isProbeMode: false,
        oneShotProbe: false,
        isFastTrackEntryProbe: false,
        isPreTestChain: false,
        preTestErrorsCount: 0,
        probeGateFailed: false,
        isStructuredSyllabary: false,
        isPalavrarioDrawer: false,
        isPhonemeCheckpoint: false,
        inWarmup: false,
        warmupQueue: [],
        warmupIdx: 0,
        activeReinforcementSchedule: 'BLOCK',
        consecIndepForToken: 0,
        nextVrTarget: 3,
        scheduleTokensEarned: 0,
        pool: pickParallelSandboxWords(modId, 6),
        trials: mechanics,
        activeCycles: [1],
        currentCycleIdx: 0,
        currentCycle: 1,
        currentTrialIdx: 0,
        attemptsOnCurrent: 0,
        isRepeating: true,
        latencies: [],
        itemsLog: [],
        stats: resetSessionStats([1], mechanics.length)
    };

    openGame();
    renderSandboxMechanicTrial();
}

function advanceSandboxMechanic() {
    if (!session || !session.isMechanicsSandbox) return;
    clearAllTrialTimers();
    session.sandboxIdx++;
    session.currentTrialIdx = session.sandboxIdx;
    if (session.sandboxIdx >= session.sandboxQueue.length) {
        playSound('win');
        const modal = ensureSandboxDoneModal();
        modal.style.display = 'flex';
        return;
    }
    setTimeout(() => renderSandboxMechanicTrial(), 380);
}

function renderSandboxMechanicTrial() {
    if (!session || !session.isMechanicsSandbox) return;
    clearAllTrialTimers();
    blockClicks = false;
    trialStartTime = Date.now();
    applyGameStageBackground();

    const mech = session.sandboxQueue[session.sandboxIdx];
    const originId = session.sandboxOriginModId;
    const modelArea = document.getElementById('model-area');
    const compArea = document.getElementById('comparisons-area');
    const badge = document.getElementById('cycle-indicator');
    const counterPill = document.getElementById('trial-counter-pill');
    const abaDock = document.getElementById('aba-dock');
    const sPill = ensureSandboxBadgePill();

    modelArea.innerHTML = '';
    modelArea.style.minHeight = '135px';
    compArea.innerHTML = '';
    compArea.style.display = 'flex';
    compArea.classList.remove('locked-pointer');
    if (abaDock) abaDock.style.display = 'none';
    if (sPill) sPill.style.display = 'inline-flex';
    if (counterPill) counterPill.innerText = `${session.sandboxIdx + 1} / ${session.sandboxQueue.length}`;
    if (typeof updateGameProgressBar === 'function') {
        updateGameProgressBar(false, Math.round((session.sandboxIdx / session.sandboxQueue.length) * 100));
    }

    const words3 = pickParallelSandboxWords(originId, 3);
    const verbs3 = pickParallelSandboxVerbs(originId, 3);
    const targetW = words3[0];

    if (mech === 'MTS_TOUCH' || mech === 'MTS_DRAG' || mech === 'DMTS') {
        badge.innerText = mech === 'MTS_DRAG' ? 'Prática • Arrastar até o Modelo' : (mech === 'DMTS' ? 'Prática • Toque no Modelo e Aguarde' : 'Prática • Seleção Direta');
        modelArea.innerHTML = `<div class="model-card">${targetW}</div>`;
        shuffleArray(words3).forEach(opt => {
            const btn = document.createElement('div');
            btn.className = 'comp-card';
            btn.dataset.correct = String(opt === targetW);
            btn.innerHTML = opt;
            bindMTSCardInteraction(btn, opt === targetW);
            compArea.appendChild(btn);
        });
        if (mech === 'DMTS') applyDMTSWrapperIfEnabled(modelArea, compArea, true);
        return;
    }

    if (mech === 'MTS_AUDIO' || mech === 'MTS_VERB') {
        const isVerb = (mech === 'MTS_VERB');
        const items = isVerb ? verbs3 : words3;
        const tgt = items[0];
        badge.innerText = isVerb ? 'Prática • Ver Ação e Escolher' : 'Prática • Ouvir e Tocar';
        modelArea.innerHTML = `<button type="button" class="model-audio-btn" onclick="speakTTS('${tgt}')">${UI_SVGS.volume}</button>`;
        setTimeout(() => speakTTS(tgt), 260);
        shuffleArray(items).forEach(opt => {
            const btn = document.createElement('div');
            btn.className = 'comp-card img-only';
            btn.dataset.correct = String(opt === tgt);
            const vh = isVerb ? buildVerbStripHTML(opt, 108, 'comparison') : null;
            btn.innerHTML = vh || getWordVisualRepresentationHTML(opt, 3.5);
            bindMTSCardInteraction(btn, opt === tgt);
            compArea.appendChild(btn);
            if (vh) wrapCardWithRectangularVerbPlayButton(btn, 3);
        });
        return;
    }

    if (mech === 'MULTIMTS_TOUCH' || mech === 'MULTIMTS_DRAG' || mech === 'MULTIMTS_VERB_TOUCH' || mech === 'MULTIMTS_VERB_DRAG') {
        const isVerb = mech.includes('VERB');
        const list = isVerb ? verbs3 : words3;
        const label = mech.includes('DRAG') ? 'Prática • Arrastar e Encaixar (2 Linhas)' : 'Prática • Parear 2 Linhas';
        renderCamilaMultiMTSBoard(list, isVerb ? 'BB' : 'BC', modelArea, compArea, badge, label);
        return;
    }

    if (mech === 'CRMTS_TOUCH' || mech === 'CRMTS_DRAG') {
        const w = targetW.slice(0, 4);
        renderCrmtsTransferLadderTrial(w, 1, modelArea, compArea, badge, abaDock);
        badge.innerText = mech === 'CRMTS_DRAG' ? 'Prática • Arrastar Sílabas/Letras' : 'Prática • Montar na Ordem';
        return;
    }

    if (mech === 'PHON_SLIDE') {
        badge.innerText = 'Prática • Deslizar até o Final';
        modelArea.style.minHeight = '20px';
        compArea.innerHTML = `
            <div style="width:100%; max-width:640px; display:flex; flex-direction:column; align-items:center;">
                <div id="sb-drag-track" class="drag-track">
                    <div id="sb-drag-fill" style="position:absolute; left:0; top:0; bottom:0; width:0px; background:var(--primary-light); pointer-events:none;"></div>
                    <div style="position:absolute; right:22px; color:var(--text-light); pointer-events:none;">${UI_SVGS.checkCircle}</div>
                    <div id="sb-drag-box" class="drag-box" style="transform:translateX(0px);">A</div>
                </div>
            </div>
        `;
        bindPhonemeSliderEvents('sb-drag-track', 'sb-drag-box', 'sb-drag-fill');
        if (abaDock) abaDock.style.display = 'flex';
        return;
    }

    if (mech === 'SYL_FUSION') {
        badge.innerText = 'Prática • Juntar Letras no Trilho';
        modelArea.style.minHeight = '20px';
        compArea.innerHTML = `
            <div class="syl-fusion-wrapper">
                <div id="sb-fus-track" class="drag-track syl-fusion-track">
                    <div id="sb-fus-fill" class="syl-fusion-fill"></div>
                    <div id="sb-fus-cons" class="drag-box syl-fusion-cons" style="transform:translateX(0px);">M</div>
                    <div id="sb-fus-vow" class="syl-fusion-vow">A</div>
                    <div id="sb-fus-res" class="syl-fusion-result" style="display:none;"><span>MA</span></div>
                </div>
            </div>
        `;
        bindSyllableFusionSlider('sb-fus-track', 'sb-fus-cons', 'sb-fus-vow', 'sb-fus-fill', 'sb-fus-res', 'MA');
        return;
    }

    if (mech === 'ELKONIN_1' || mech === 'ELKONIN_2') {
        session.currentCycle = (mech === 'ELKONIN_2') ? 2 : 1;
        renderElkoninTrial(targetW, modelArea, compArea, badge);
        return;
    }

    if (mech === 'WORD_FORMER') {
        renderWordFormerTrial({ base: 'PATO', target: 'MATO', slotIdx: 0, targetLetter: 'M', distractors: ['B', 'L', 'S'] }, modelArea, compArea, badge, abaDock);
        return;
    }

    if (mech === 'SYL_COUNT') {
        renderSpecializedEidosTrial('SYL_COUNT', targetW, modelArea, compArea, badge, abaDock, document.getElementById('fluency-timer-pill'));
        return;
    }

    if (mech === 'WORD_SPACE') {
        session.currentCycle = 1;
        renderWordSpaceTwoCyclesTrial('A BOLA ROLOU', modelArea, compArea, badge);
        return;
    }

    if (mech === 'SYNTACTIC_GROUP') {
        renderSyntacticGroupingFixed('O gato bebeu o leite.', modelArea, compArea, badge, abaDock);
        return;
    }

    if (mech === 'INTRUDER_WORD') {
        renderSpecializedEidosTrial('INTRUDER_WORD', {
            words: ['O', 'GATO', 'BEBEU', 'O', 'SAPATO.'],
            intruder: 'SAPATO',
            fix: 'LEITE',
            distractors: ['PEDRA', 'MESA']
        }, modelArea, compArea, badge, abaDock, document.getElementById('fluency-timer-pill'));
        return;
    }

    if (mech === 'POSSE_STAGE0') {
        session.posseSetup = { completed: false, gender: 'M', nouns: words3, map: {} };
        const origRender = renderTrial;
        renderPosseStage0Observational(modelArea, compArea, badge, abaDock);
        const waitEnd = setInterval(() => {
            if (!session || !session.isMechanicsSandbox) { clearInterval(waitEnd); return; }
            if (session.posseSetup && session.posseSetup.completed) {
                clearInterval(waitEnd);
                advanceSandboxMechanic();
            }
        }, 300);
        return;
    }

    advanceSandboxMechanic();
}

/* Hooks de blindagem do Sandbox (zero dados, zero moedas, ensino sem erro contínuo e botão no Bottom Sheet) */
(function installV45SandboxHooks() {
    if (typeof openTaskActionSheet === 'function' && !openTaskActionSheet._v45Patched) {
        const origSheet = openTaskActionSheet;
        openTaskActionSheet = function (itemData) {
            origSheet(itemData);
            if (!itemData || !itemData.isUnlocked) return;
            const mechs = getTaskMechanics(itemData.id);
            if (!mechs || mechs.length === 0) return;

            const listEl = document.getElementById('task-sheet-actions-list');
            if (!listEl) return;

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'task-sheet-action-btn';
            btn.innerHTML = `
                <span class="tsa-left">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
                    <span>Treinar Mecânica</span>
                </span>
                <span class="meta-chip">${mechs.length} gesto(s)</span>
            `;
            btn.onclick = () => startMechanicsSandbox(itemData.id, itemData.isEidos);

            const firstBtn = listEl.firstElementChild;
            if (firstBtn && firstBtn.nextSibling) {
                listEl.insertBefore(btn, firstBtn.nextSibling);
            } else {
                listEl.appendChild(btn);
            }
        };
        openTaskActionSheet._v45Patched = true;
    }

    if (typeof handleAnswer === 'function' && !handleAnswer._v45SandboxPatched) {
        const origHandle = handleAnswer;
        handleAnswer = function (isCorrect, element) {
            if (session && session.isMechanicsSandbox) {
                if (blockClicks) return;
                if (isCorrect) {
                    blockClicks = true;
                    playSound('win');
                    if (element) element.classList.add('feedback-success');
                    advanceSandboxMechanic();
                } else {
                    playSound('click');
                    document.querySelectorAll('#comparisons-area .comp-card').forEach(c => {
                        if (c.dataset.correct === 'true') c.classList.add('errorless-prompt');
                    });
                }
                return;
            }
            return origHandle(isCorrect, element);
        };
        handleAnswer._v45SandboxPatched = true;
    }

    if (typeof recordMediatedTrial === 'function' && !recordMediatedTrial._v45SandboxPatched) {
        const origMed = recordMediatedTrial;
        recordMediatedTrial = function (code, promptLevel = null) {
            if (session && session.isMechanicsSandbox) {
                if (blockClicks) return;
                blockClicks = true;
                playSound(code === 'I' ? 'win' : 'click');
                if (!abaDockPinned) setAbaDockExpanded(false);
                advanceSandboxMechanic();
                return;
            }
            return origMed(code, promptLevel);
        };
        recordMediatedTrial._v45SandboxPatched = true;
    }

    if (typeof abortGame === 'function' && !abortGame._v45SandboxPatched) {
        const origAbort = abortGame;
        abortGame = function () {
            const pill = document.getElementById('sandbox-indicator-pill');
            if (pill) pill.style.display = 'none';
            if (session) session.isMechanicsSandbox = false;
            return origAbort();
        };
        abortGame._v45SandboxPatched = true;
    }
})();
