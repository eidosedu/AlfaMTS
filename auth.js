/* ============================================================================
   ALFAMTS - AUTENTICAÇÃO OAUTH 2.0 (PKCE), HASH PBKDF2 DE PIN E LGPD (auth.js)
   v4.0.0 • COMPATÍVEL COM PWA (GITHUB PAGES) E WEBVIEW KODULAR (FALLBACK JS)
   ============================================================================ */
(function () {
    'use strict';

    const DEFAULT_CLOUD_CONFIG = {
        supabaseUrl: 'https://htqzreebxneyjzjnesrs.supabase.co',
        supabaseAnonKey: 'sb_publishable_MVoQAccJFm6eCJNKk2kaMg_MY74HfpN'
    };

    const LS_CLOUD_CFG = 'alfamts_cloud_cfg';
    const LS_AUTH_SESSION = 'alfamts_auth_session';
    const SS_PKCE_VERIFIER = 'alfamts_pkce_code_verifier';
    const SS_LOCAL_MODE = 'alfamts_local_mode_chosen';
    const LGPD_POLICY_VERSION = '1.0';

    /* ========================================================================
       1. CONFIGURAÇÃO DINÂMICA SUPABASE
       ======================================================================== */
    function getCloudConfig() {
        let saved = null;
        try {
            saved = JSON.parse(localStorage.getItem(LS_CLOUD_CFG));
        } catch (e) {}
        const url = String((saved && saved.supabaseUrl) || DEFAULT_CLOUD_CONFIG.supabaseUrl || '').trim().replace(/\/+$/, '');
        const anonKey = String((saved && saved.supabaseAnonKey) || DEFAULT_CLOUD_CONFIG.supabaseAnonKey || '').trim();
        return { supabaseUrl: url, supabaseAnonKey: anonKey };
    }

    function saveCloudConfig(supabaseUrl, supabaseAnonKey) {
        const cleanUrl = String(supabaseUrl || '').trim().replace(/\/+$/, '');
        const cleanKey = String(supabaseAnonKey || '').trim();
        localStorage.setItem(LS_CLOUD_CFG, JSON.stringify({
            supabaseUrl: cleanUrl || DEFAULT_CLOUD_CONFIG.supabaseUrl,
            supabaseAnonKey: cleanKey || DEFAULT_CLOUD_CONFIG.supabaseAnonKey
        }));
        return getCloudConfig();
    }

    function isCloudConfigured() {
        const cfg = getCloudConfig();
        return !!(cfg.supabaseUrl && cfg.supabaseAnonKey);
    }

    /* ========================================================================
       2. CRIPTOGRAFIA (WEB CRYPTO API + FALLBACK SHA-256 EM JS PURO)
       ======================================================================== */
    function hasSubtleCrypto() {
        return !!(window.crypto && window.crypto.subtle);
    }

    function bytesToHex(bytes) {
        return Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('');
    }

    function hexToBytes(hex) {
        const clean = String(hex || '').replace(/[^0-9a-f]/gi, '');
        const out = new Uint8Array(Math.floor(clean.length / 2));
        for (let i = 0; i < out.length; i++) {
            out[i] = parseInt(clean.substr(i * 2, 2), 16);
        }
        return out;
    }

    function bytesToBase64Url(bytes) {
        let bin = '';
        for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
        return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    }

    function getRandomBytes(len) {
        const arr = new Uint8Array(len);
        if (window.crypto && typeof window.crypto.getRandomValues === 'function') {
            window.crypto.getRandomValues(arr);
        } else {
            for (let i = 0; i < len; i++) arr[i] = Math.floor(Math.random() * 256);
        }
        return arr;
    }

    /* SHA-256 puro em JS para fallback caso crypto.subtle esteja indisponível em WebView local */
    function sha256FallbackBytes(asciiStr) {
        const rightRotate = (value, amount) => (value >>> amount) | (value << (32 - amount));
        const mathPow = Math.pow;
        const maxWord = mathPow(2, 32);
        const words = [];
        const ascii = unescape(encodeURIComponent(String(asciiStr || '')));
        const asciiBitLength = ascii.length * 8;
        const hash = [];
        const k = [];
        let primeCounter = 0;
        const isComposite = {};

        for (let candidate = 2; primeCounter < 64; candidate++) {
            if (!isComposite[candidate]) {
                for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
                hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
                k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
            }
        }

        let padded = ascii + '\x80';
        while ((padded.length % 64) - 56) padded += '\x00';
        for (let i = 0; i < padded.length; i++) {
            const j = padded.charCodeAt(i);
            words[i >> 2] |= j << ((3 - i) % 4) * 8;
        }
        words[words.length] = (asciiBitLength / maxWord) | 0;
        words[words.length] = asciiBitLength;

        for (let j = 0; j < words.length;) {
            const w = words.slice(j, j += 16);
            const oldHash = hash.slice(0);
            for (let i = 0; i < 64; i++) {
                const w15 = w[i - 15], w2 = w[i - 2];
                const a = hash[0], e = hash[4];
                const temp1 = hash[7]
                    + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25))
                    + ((e & hash[5]) ^ ((~e) & hash[6]))
                    + k[i]
                    + (w[i] = (i < 16) ? w[i] : (
                        w[i - 16]
                        + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3))
                        + w[i - 7]
                        + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))
                    ) | 0);
                const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22))
                    + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));

                hash.unshift((temp1 + temp2) | 0);
                hash[4] = (hash[4] + temp1) | 0;
                hash.pop();
            }
            for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
        }

        const out = new Uint8Array(32);
        for (let i = 0; i < 8; i++) {
            out[i * 4] = (hash[i] >>> 24) & 255;
            out[i * 4 + 1] = (hash[i] >>> 16) & 255;
            out[i * 4 + 2] = (hash[i] >>> 8) & 255;
            out[i * 4 + 3] = hash[i] & 255;
        }
        return out;
    }

    async function sha256Bytes(str) {
        if (hasSubtleCrypto()) {
            const encoded = new TextEncoder().encode(String(str || ''));
            const buf = await window.crypto.subtle.digest('SHA-256', encoded);
            return new Uint8Array(buf);
        }
        return sha256FallbackBytes(str);
    }

    /* ========================================================================
       3. HASH PBKDF2 / SHA-256 PARA PINS LOCAIS & MIGRAÇÃO LEGADA
       ======================================================================== */
    async function hashPin(rawPin, existingSaltHex = null, iterations = 100000) {
        const pin = String(rawPin || '').trim();
        if (!pin) return null;
        const saltBytes = existingSaltHex ? hexToBytes(existingSaltHex) : getRandomBytes(16);
        const saltHex = bytesToHex(saltBytes);

        if (hasSubtleCrypto()) {
            try {
                const keyMaterial = await window.crypto.subtle.importKey(
                    'raw',
                    new TextEncoder().encode(pin),
                    { name: 'PBKDF2' },
                    false,
                    ['deriveBits']
                );
                const derived = await window.crypto.subtle.deriveBits(
                    { name: 'PBKDF2', salt: saltBytes, iterations, hash: 'SHA-256' },
                    keyMaterial,
                    256
                );
                return {
                    hash: bytesToHex(new Uint8Array(derived)),
                    salt: saltHex,
                    iterations,
                    algo: 'PBKDF2-SHA256'
                };
            } catch (e) {}
        }

        // Fallback seguro para contextos sem crypto.subtle
        let acc = `${saltHex}:${pin}`;
        const rounds = 2000;
        for (let i = 0; i < rounds; i++) {
            acc = bytesToHex(sha256FallbackBytes(acc));
        }
        return {
            hash: acc,
            salt: saltHex,
            iterations: rounds,
            algo: 'JS-SHA256-ITER'
        };
    }

    function isPinHashObject(val) {
        return !!(val && typeof val === 'object' && typeof val.hash === 'string' && typeof val.salt === 'string' && val.hash.length >= 32);
    }

    function isPinConfigured(storedPin) {
        if (!storedPin) return false;
        if (isPinHashObject(storedPin)) return true;
        return typeof storedPin === 'string' && storedPin.trim().length > 0;
    }

    async function verifyPin(inputPin, storedPin) {
        const candidate = String(inputPin || '').trim();
        if (!candidate || !storedPin) return false;
        if (typeof storedPin === 'string') {
            return candidate === storedPin.trim();
        }
        if (isPinHashObject(storedPin)) {
            if (storedPin.algo === 'JS-SHA256-ITER') {
                let acc = `${storedPin.salt}:${candidate}`;
                const rounds = storedPin.iterations || 2000;
                for (let i = 0; i < rounds; i++) {
                    acc = bytesToHex(sha256FallbackBytes(acc));
                }
                return acc === storedPin.hash;
            }
            const computed = await hashPin(candidate, storedPin.salt, storedPin.iterations || 100000);
            return !!(computed && computed.hash === storedPin.hash);
        }
        return false;
    }

    async function migrateLegacyPinsToHash(tenantsIndexObj, activeStateObj = null) {
        let changed = false;
        if (tenantsIndexObj && typeof tenantsIndexObj === 'object') {
            if (typeof tenantsIndexObj.analystPin === 'string' && tenantsIndexObj.analystPin.trim().length > 0) {
                tenantsIndexObj.analystPin = await hashPin(tenantsIndexObj.analystPin.trim());
                changed = true;
            }
            if (typeof tenantsIndexObj.applicatorPin === 'string' && tenantsIndexObj.applicatorPin.trim().length > 0) {
                tenantsIndexObj.applicatorPin = await hashPin(tenantsIndexObj.applicatorPin.trim());
                changed = true;
            }
        }
        if (activeStateObj && activeStateObj.settings && activeStateObj.settings.security) {
            const sec = activeStateObj.settings.security;
            if (typeof sec.pin === 'string' && sec.pin.trim().length > 0) {
                sec.pin = await hashPin(sec.pin.trim());
                changed = true;
            }
            if (typeof sec.analystPin === 'string' && sec.analystPin.trim().length > 0) {
                sec.analystPin = await hashPin(sec.analystPin.trim());
                changed = true;
            }
            if (typeof sec.applicatorPin === 'string' && sec.applicatorPin.trim().length > 0) {
                sec.applicatorPin = await hashPin(sec.applicatorPin.trim());
                changed = true;
            }
        }
        return changed;
    }

    /* ========================================================================
       4. OAUTH 2.0 PKCE (GOOGLE SIGN-IN VIA SUPABASE AUTH)
       ======================================================================== */
    function generateCodeVerifier(length = 64) {
        const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~';
        const bytes = getRandomBytes(length);
        let out = '';
        for (let i = 0; i < length; i++) {
            out += charset[bytes[i] % charset.length];
        }
        return out;
    }

    function getAuthSession() {
        try {
            const raw = localStorage.getItem(LS_AUTH_SESSION);
            if (!raw) return null;
            const parsed = JSON.parse(raw);
            if (!parsed || !parsed.access_token || !parsed.user) return null;
            return parsed;
        } catch (e) {
            return null;
        }
    }

    function saveAuthSession(sessionPayload) {
        if (!sessionPayload || !sessionPayload.access_token) return null;
        const expiresIn = Number(sessionPayload.expires_in) || 3600;
        const normalized = {
            access_token: sessionPayload.access_token,
            refresh_token: sessionPayload.refresh_token || '',
            provider_token: sessionPayload.provider_token || '',
            provider_refresh_token: sessionPayload.provider_refresh_token || '',
            expires_at: sessionPayload.expires_at
                ? Number(sessionPayload.expires_at)
                : Math.floor(Date.now() / 1000) + expiresIn,
            user: sessionPayload.user || null
        };
        localStorage.setItem(LS_AUTH_SESSION, JSON.stringify(normalized));
        sessionStorage.removeItem(SS_LOCAL_MODE);
        return normalized;
    }

    function getCurrentCloudUser() {
        const sess = getAuthSession();
        return (sess && sess.user) ? sess.user : null;
    }

    function isAuthenticatedCloud() {
        return !!(getAuthSession() && getCurrentCloudUser());
    }

    function isLocalModeChosen() {
        return sessionStorage.getItem(SS_LOCAL_MODE) === '1';
    }

    function setLocalModeChosen(flag) {
        if (flag) sessionStorage.setItem(SS_LOCAL_MODE, '1');
        else sessionStorage.removeItem(SS_LOCAL_MODE);
    }

    async function signInWithGooglePKCE(options = {}) {
        const cfg = getCloudConfig();
        if (!cfg.supabaseUrl || !cfg.supabaseAnonKey) {
            return { ok: false, reason: 'MISSING_CONFIG' };
        }

        const verifier = generateCodeVerifier(64);
        const challengeBytes = await sha256Bytes(verifier);
        const challenge = bytesToBase64Url(challengeBytes);
        sessionStorage.setItem(SS_PKCE_VERIFIER, verifier);

        const redirectUri = window.location.origin + window.location.pathname;
        const scopes = options.includeSheetsScope
            ? 'email profile https://www.googleapis.com/auth/spreadsheets.readonly'
            : 'email profile';

        const authUrl = `${cfg.supabaseUrl}/auth/v1/authorize`
            + `?provider=google`
            + `&redirect_to=${encodeURIComponent(redirectUri)}`
            + `&code_challenge=${encodeURIComponent(challenge)}`
            + `&code_challenge_method=S256`
            + `&prompt=select_account`
            + `&scopes=${encodeURIComponent(scopes)}`;

        window.location.assign(authUrl);
        return { ok: true };
    }


    async function handleOAuthCallbackOnBoot() {
        const params = new URLSearchParams(window.location.search);
        const code = params.get('code');
        const errDesc = params.get('error_description') || params.get('error');

        if (errDesc) {
            try {
                window.history.replaceState({}, document.title, window.location.pathname);
            } catch (e) {}
            return { handled: true, ok: false, error: errDesc };
        }

        if (!code) {
            return { handled: false, ok: true };
        }

        const cfg = getCloudConfig();
        const verifier = sessionStorage.getItem(SS_PKCE_VERIFIER) || '';
        sessionStorage.removeItem(SS_PKCE_VERIFIER);

        try {
            window.history.replaceState({}, document.title, window.location.pathname);
        } catch (e) {}

        if (!cfg.supabaseUrl || !cfg.supabaseAnonKey || !verifier) {
            return { handled: true, ok: false, error: 'Sessão PKCE incompleta. Tente conectar novamente.' };
        }

        try {
            const res = await fetch(`${cfg.supabaseUrl}/auth/v1/token?grant_type=pkce`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'apikey': cfg.supabaseAnonKey
                },
                body: JSON.stringify({
                    auth_code: code,
                    code_verifier: verifier
                })
            });

            const data = await res.json();
            if (!res.ok || !data || !data.access_token) {
                return { handled: true, ok: false, error: (data && (data.error_description || data.msg)) || 'Falha na autenticação Google.' };
            }

            const saved = saveAuthSession(data);
            return { handled: true, ok: true, session: saved };
        } catch (err) {
            return { handled: true, ok: false, error: 'Sem conexão para concluir o login Google.' };
        }
    }

    async function refreshCloudSessionIfNeeded() {
        const sess = getAuthSession();
        if (!sess || !sess.refresh_token) return sess;
        const nowSec = Math.floor(Date.now() / 1000);
        if (sess.expires_at && (sess.expires_at - nowSec) > 120) {
            return sess;
        }
        if (!navigator.onLine) return sess;

        const cfg = getCloudConfig();
        if (!cfg.supabaseUrl || !cfg.supabaseAnonKey) return sess;

        try {
            const res = await fetch(`${cfg.supabaseUrl}/auth/v1/token?grant_type=refresh_token`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'apikey': cfg.supabaseAnonKey
                },
                body: JSON.stringify({ refresh_token: sess.refresh_token })
            });
            if (!res.ok) return sess;
            const data = await res.json();
            if (data && data.access_token) {
                if (!data.provider_token && sess.provider_token) {
                    data.provider_token = sess.provider_token;
                }
                return saveAuthSession(data);
            }
        } catch (e) {}
        return sess;
    }

    async function signOutCloud(options = {}) {
        const sess = getAuthSession();
        const cfg = getCloudConfig();

        // Tenta enviar pendências antes de desconectar, mantendo todos os dados locais intactos
        if (navigator.onLine && sess && window.AlfaSync && typeof window.AlfaSync.flushSyncQueue === 'function') {
            try {
                await window.AlfaSync.flushSyncQueue({ silent: true });
            } catch (e) {}
        }

        if (navigator.onLine && sess && sess.access_token && cfg.supabaseUrl && cfg.supabaseAnonKey) {
            try {
                await fetch(`${cfg.supabaseUrl}/auth/v1/logout`, {
                    method: 'POST',
                    headers: {
                        'apikey': cfg.supabaseAnonKey,
                        'Authorization': `Bearer ${sess.access_token}`
                    }
                });
            } catch (e) {}
        }

        localStorage.removeItem(LS_AUTH_SESSION);
        sessionStorage.removeItem(SS_PKCE_VERIFIER);

        if (window.AlfaSync && typeof window.AlfaSync.updateSyncStatusUI === 'function') {
            await window.AlfaSync.updateSyncStatusUI();
        }

        if (!options.skipNavigation) {
            setLocalModeChosen(false);
            if (typeof window.openCloudAccessScreen === 'function') {
                window.openCloudAccessScreen();
            } else if (typeof window.openGatekeeper === 'function') {
                window.openGatekeeper();
            }
        }
        return { ok: true };
    }

    async function switchGoogleAccount() {
        await signOutCloud({ skipNavigation: true });
        return signInWithGooglePKCE();
    }

    /* ========================================================================
       5. VALIDADOR LGPD (ART. 6º E ART. 14 — MINIMIZAÇÃO E CONSENTIMENTO)
       ======================================================================== */
    const SENSITIVE_DIAG_REGEX = /\b(autis\w*|tea|tdah|dislex\w*|discalc\w*|aprax\w*|sindrome|síndrome|deficien\w*|deficiên\w*|laudo|cid[\s\-]?\d*|esquizofren\w*|bipolar|down|t21|tod|di)\b/i;
    const CPF_REGEX = /\d{3}\.?\d{3}\.?\d{3}-?\d{2}/;
    const EMAIL_REGEX = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
    const PHONE_REGEX = /(\(?\d{2}\)?\s*)?\d{4,5}-?\d{4}/;

    function validateStudentLGPDInput({ firstName, birthYear, lgpdConsentAccepted, cloudSyncEnabled }) {
        const raw = String(firstName || '').trim();
        if (!raw) {
            return { ok: false, error: 'Informe o primeiro nome ou código clínico do aluno.' };
        }
        if (CPF_REGEX.test(raw)) {
            return { ok: false, error: 'LGPD: Não insira CPF no campo de nome do aluno.' };
        }
        if (EMAIL_REGEX.test(raw)) {
            return { ok: false, error: 'LGPD: Não insira e-mail no campo de nome do aluno.' };
        }
        if (PHONE_REGEX.test(raw)) {
            return { ok: false, error: 'LGPD: Não insira telefone no campo de nome do aluno.' };
        }
        if (SENSITIVE_DIAG_REGEX.test(raw)) {
            return { ok: false, error: 'LGPD: Não insira diagnósticos ou termos clínicos sensíveis no nome do aluno.' };
        }

        const firstToken = raw.split(/\s+/)[0].replace(/[^A-Za-zÀ-ÖØ-öø-ÿ0-9_\-]/g, '').slice(0, 24).toUpperCase();
        if (!firstToken) {
            return { ok: false, error: 'Use apenas letras, números ou código curto (máx. 24 caracteres).' };
        }

        let cleanYear = null;
        if (birthYear !== undefined && birthYear !== null && String(birthYear).trim() !== '') {
            const yr = parseInt(birthYear, 10);
            if (isNaN(yr) || yr < 2005 || yr > 2026) {
                return { ok: false, error: 'Ano de nascimento inválido (permitido entre 2005 e 2026).' };
            }
            cleanYear = yr;
        }

        if (cloudSyncEnabled && !lgpdConsentAccepted) {
            return {
                ok: false,
                error: 'LGPD (Art. 14): Marque a Ciência e Consentimento do Responsável Legal para sincronizar este perfil na nuvem.'
            };
        }

        return {
            ok: true,
            firstName: firstToken,
            birthYear: cleanYear,
            lgpdConsent: {
                accepted: !!lgpdConsentAccepted,
                timestamp: lgpdConsentAccepted ? new Date().toISOString() : null,
                policyVersion: LGPD_POLICY_VERSION
            }
        };
    }

    window.AlfaAuth = {
        getCloudConfig,
        saveCloudConfig,
        isCloudConfigured,
        hashPin,
        verifyPin,
        isPinHashObject,
        isPinConfigured,
        migrateLegacyPinsToHash,
        getAuthSession,
        getCurrentCloudUser,
        isAuthenticatedCloud,
        isLocalModeChosen,
        setLocalModeChosen,
        signInWithGooglePKCE,
        handleOAuthCallbackOnBoot,
        refreshCloudSessionIfNeeded,
        signOutCloud,
        switchGoogleAccount,
        validateStudentLGPDInput
    };
})();
