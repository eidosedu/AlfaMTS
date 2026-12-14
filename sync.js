/* ============================================================================
   ALFAMTS - SINCRONIZAÇÃO HÍBRIDA OFFLINE-FIRST, GOOGLE SHEETS E LGPD (sync.js)
   v4.0.0 • FILA INDEXEDDB • LOGS APPEND-ONLY • MULTI-CONTA • DIREITOS LGPD
   ============================================================================ */
(function () {
    'use strict';

    const SYNC_DB_NAME = 'AlfaMTS_SyncDB';
    const SYNC_STORE_NAME = 'sync_queue';
    let syncDBInstance = null;
    let isFlushingQueue = false;

    /* ========================================================================
       1. UTILITÁRIOS (UUID v4 + INDEXEDDB sync_queue)
       ======================================================================== */
    function generateSessionUUID() {
        if (window.crypto && typeof window.crypto.randomUUID === 'function') {
            return window.crypto.randomUUID();
        }
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
            const r = (Math.random() * 16) | 0;
            const v = c === 'x' ? r : (r & 0x3) | 0x8;
            return v.toString(16);
        });
    }

    function openSyncDB() {
        return new Promise((resolve) => {
            if (syncDBInstance) return resolve(syncDBInstance);
            if (!window.indexedDB) return resolve(null);
            const req = indexedDB.open(SYNC_DB_NAME, 1);
            req.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains(SYNC_STORE_NAME)) {
                    db.createObjectStore(SYNC_STORE_NAME, { keyPath: 'queueId' });
                }
            };
            req.onsuccess = (e) => {
                syncDBInstance = e.target.result;
                resolve(syncDBInstance);
            };
            req.onerror = () => resolve(null);
        });
    }

    async function getAllPendingSyncItems() {
        const db = await openSyncDB();
        if (!db) return [];
        return new Promise((resolve) => {
            try {
                const tx = db.transaction(SYNC_STORE_NAME, 'readonly');
                const req = tx.objectStore(SYNC_STORE_NAME).getAll();
                req.onsuccess = () => {
                    const list = Array.isArray(req.result) ? req.result : [];
                    list.sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0));
                    resolve(list);
                };
                req.onerror = () => resolve([]);
            } catch (e) {
                resolve([]);
            }
        });
    }

    async function getPendingCount() {
        const items = await getAllPendingSyncItems();
        return items.length;
    }

    async function putSyncQueueItem(item) {
        const db = await openSyncDB();
        if (!db) return item;
        return new Promise((resolve) => {
            try {
                const tx = db.transaction(SYNC_STORE_NAME, 'readwrite');
                tx.objectStore(SYNC_STORE_NAME).put(item);
                tx.oncomplete = () => resolve(item);
                tx.onerror = () => resolve(item);
            } catch (e) {
                resolve(item);
            }
        });
    }

    async function removeSyncQueueItem(queueId) {
        const db = await openSyncDB();
        if (!db) return;
        return new Promise((resolve) => {
            try {
                const tx = db.transaction(SYNC_STORE_NAME, 'readwrite');
                tx.objectStore(SYNC_STORE_NAME).delete(queueId);
                tx.oncomplete = () => resolve();
                tx.onerror = () => resolve();
            } catch (e) {
                resolve();
            }
        });
    }

    async function removeSyncItemsByStudent(studentId) {
        const all = await getAllPendingSyncItems();
        const matches = all.filter(it =>
            it.entityId === studentId ||
            (it.payload && it.payload.student_id === studentId) ||
            (it.payload && it.payload.studentId === studentId)
        );
        for (const m of matches) {
            await removeSyncQueueItem(m.queueId);
        }
        await updateSyncStatusUI();
    }

    function getStudentOwnerId(studentId) {
        try {
            const idx = JSON.parse(localStorage.getItem('alfamts_tenants_index') || 'null');
            if (!idx || !Array.isArray(idx.students)) return null;
            const meta = idx.students.find(s => s.id === studentId);
            return (meta && meta.cloudOwnerId) ? meta.cloudOwnerId : null;
        } catch (e) {
            return null;
        }
    }

    function stampStudentOwnerIfEmpty(studentId, userId) {
        if (!studentId || !userId) return;
        try {
            const idx = JSON.parse(localStorage.getItem('alfamts_tenants_index') || 'null');
            if (!idx || !Array.isArray(idx.students)) return;
            const meta = idx.students.find(s => s.id === studentId);
            if (meta && !meta.cloudOwnerId) {
                meta.cloudOwnerId = userId;
                localStorage.setItem('alfamts_tenants_index', JSON.stringify(idx));
            }
        } catch (e) {}
    }

    async function enqueueSyncItem(entityType, entityId, payload) {
        if (!entityType || !entityId) return null;
        const user = (window.AlfaAuth && window.AlfaAuth.getCurrentCloudUser) ? window.AlfaAuth.getCurrentCloudUser() : null;
        const studentId = (entityType === 'STUDENT' || entityType === 'PEI_QUEUE')
            ? entityId
            : (payload && (payload.student_id || payload.studentId)) || null;

        // Isolamento multi-conta: se aluno pertence a outra conta, não enfileira para a conta atual
        if (user && studentId) {
            const ownerId = getStudentOwnerId(studentId);
            if (ownerId && ownerId !== user.id) {
                return null;
            }
        }

        const deterministicId = (entityType === 'STUDENT' || entityType === 'PEI_QUEUE')
            ? `${entityType}__${entityId}`
            : `${entityType}__${entityId}__${Date.now()}`;

        const rec = {
            queueId: deterministicId,
            entityType,
            entityId,
            studentId,
            ownerHint: user ? user.id : null,
            payload: JSON.parse(JSON.stringify(payload || {})),
            timestamp: Date.now(),
            status: 'PENDING',
            retryCount: 0
        };

        await putSyncQueueItem(rec);
        await updateSyncStatusUI();

        if (navigator.onLine && window.AlfaAuth && window.AlfaAuth.isAuthenticatedCloud()) {
            setTimeout(() => flushSyncQueue({ silent: true }), 400);
        }
        return rec;
    }

    /* ========================================================================
       2. ATUALIZAÇÃO DA PÍLULA DE STATUS NO CABEÇALHO
       ======================================================================== */
    async function updateSyncStatusUI(forcedState = null) {
        const pills = document.querySelectorAll('.cloud-sync-pill');
        if (!pills || pills.length === 0) return;

        const isAuth = !!(window.AlfaAuth && window.AlfaAuth.isAuthenticatedCloud());
        const pending = await getPendingCount();

        let label = 'Offline Local';
        let cssClass = 'sync-offline';

        if (forcedState === 'SYNCING' || isFlushingQueue) {
            label = 'Sincronizando...';
            cssClass = 'sync-working';
        } else if (!isAuth) {
            label = pending > 0 ? `Offline Local (${pending})` : 'Offline Local';
            cssClass = 'sync-offline';
        } else if (!navigator.onLine) {
            label = pending > 0 ? `Offline • Pendente (${pending})` : 'Offline';
            cssClass = 'sync-pending';
        } else if (pending > 0) {
            label = `Pendente (${pending})`;
            cssClass = 'sync-pending';
        } else {
            label = 'Sincronizado';
            cssClass = 'sync-ok';
        }

        pills.forEach(el => {
            el.classList.remove('sync-offline', 'sync-pending', 'sync-working', 'sync-ok');
            el.classList.add(cssClass);
            const txt = el.querySelector('.cloud-sync-label');
            if (txt) txt.innerText = label;
        });

        const modalPendingEl = document.getElementById('cloud-account-pending-count');
        if (modalPendingEl) modalPendingEl.innerText = String(pending);
    }

    /* ========================================================================
       3. ENVIO E DOWNLOAD SUPABASE (REST + STORAGE • APPEND-ONLY + MULTI-CONTA)
       ======================================================================== */
    function dataUrlToBlob(dataUrl) {
        const parts = String(dataUrl || '').split(',');
        const mimeMatch = parts[0] && parts[0].match(/:(.*?);/);
        const mime = mimeMatch ? mimeMatch[1] : 'image/webp';
        const bin = atob(parts[1] || '');
        const arr = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        return new Blob([arr], { type: mime });
    }

    async function pushSingleQueueItem(item, cfg, sess) {
        const userId = sess.user.id;
        const headersBase = {
            'apikey': cfg.supabaseAnonKey,
            'Authorization': `Bearer ${sess.access_token}`
        };

        if (item.entityType === 'STUDENT') {
            const p = item.payload || {};
            const body = {
                id: item.entityId,
                user_id: userId,
                first_name: p.first_name || 'ALUNO',
                birth_year: p.birth_year || null,
                entry_route: p.entry_route || 'FONICA',
                lgpd_consent: p.lgpd_consent || { accepted: false, timestamp: null, policyVersion: '1.0' },
                state_snapshot: p.state_snapshot || {},
                updated_at: new Date().toISOString()
            };
            const res = await fetch(`${cfg.supabaseUrl}/rest/v1/students`, {
                method: 'POST',
                headers: { ...headersBase, 'Content-Type': 'application/json', 'Prefer': 'resolution=merge-duplicates' },
                body: JSON.stringify(body)
            });
            return res.ok;
        }

        if (item.entityType === 'SESSION_LOG') {
            const p = item.payload || {};
            const body = {
                session_uuid: p.session_uuid || generateSessionUUID(),
                student_id: p.student_id || item.studentId,
                user_id: userId,
                module_id: p.module_id || 'UNKNOWN',
                session_date: p.session_date || new Date().toLocaleDateString('pt-BR'),
                payload: p.payload || {}
            };
            const res = await fetch(`${cfg.supabaseUrl}/rest/v1/session_logs`, {
                method: 'POST',
                headers: { ...headersBase, 'Content-Type': 'application/json', 'Prefer': 'resolution=ignore-duplicates' },
                body: JSON.stringify(body)
            });
            return res.ok;
        }

        if (item.entityType === 'PEI_QUEUE') {
            const p = item.payload || {};
            const body = {
                student_id: item.entityId,
                user_id: userId,
                queue_ids: Array.isArray(p.queue_ids) ? p.queue_ids : [],
                updated_at: new Date().toISOString()
            };
            const res = await fetch(`${cfg.supabaseUrl}/rest/v1/pei_queues`, {
                method: 'POST',
                headers: { ...headersBase, 'Content-Type': 'application/json', 'Prefer': 'resolution=merge-duplicates' },
                body: JSON.stringify(body)
            });
            return res.ok;
        }

        if (item.entityType === 'MEDIA_WEBP') {
            const p = item.payload || {};
            if (!p.dataUrl || !p.studentId || !p.imgId) return true;
            const blob = dataUrlToBlob(p.dataUrl);
            const path = `${userId}/${p.studentId}/${p.imgId}.webp`;
            const res = await fetch(`${cfg.supabaseUrl}/storage/v1/object/alfamts-media/${path}`, {
                method: 'POST',
                headers: {
                    ...headersBase,
                    'Content-Type': 'image/webp',
                    'x-upsert': 'true'
                },
                body: blob
            });
            return res.ok;
        }

        return true;
    }

    async function flushSyncQueue(options = {}) {
        if (isFlushingQueue) return { ok: false, reason: 'BUSY' };
        if (!navigator.onLine) {
            await updateSyncStatusUI();
            return { ok: false, reason: 'OFFLINE' };
        }
        if (!window.AlfaAuth || !window.AlfaAuth.isAuthenticatedCloud()) {
            await updateSyncStatusUI();
            return { ok: false, reason: 'NOT_AUTHENTICATED' };
        }

        const cfg = window.AlfaAuth.getCloudConfig();
        if (!cfg.supabaseUrl || !cfg.supabaseAnonKey) {
            await updateSyncStatusUI();
            return { ok: false, reason: 'NO_CONFIG' };
        }

        isFlushingQueue = true;
        await updateSyncStatusUI('SYNCING');

        let syncedCount = 0;
        let failedCount = 0;

        try {
            const sess = await window.AlfaAuth.refreshCloudSessionIfNeeded();
            if (!sess || !sess.access_token || !sess.user) {
                isFlushingQueue = false;
                await updateSyncStatusUI();
                return { ok: false, reason: 'SESSION_EXPIRED' };
            }

            const userId = sess.user.id;
            const items = await getAllPendingSyncItems();

            for (const item of items) {
                const targetStuId = item.studentId || item.entityId;
                const ownerId = getStudentOwnerId(targetStuId);
                // Isolamento multi-conta estrito: nunca envia perfil pertencente a outra conta
                if (ownerId && ownerId !== userId) {
                    continue;
                }

                try {
                    const ok = await pushSingleQueueItem(item, cfg, sess);
                    if (ok) {
                        if (targetStuId) stampStudentOwnerIfEmpty(targetStuId, userId);
                        await removeSyncQueueItem(item.queueId);
                        syncedCount++;
                    } else {
                        item.status = 'FAILED';
                        item.retryCount = (item.retryCount || 0) + 1;
                        await putSyncQueueItem(item);
                        failedCount++;
                    }
                } catch (e) {
                    item.status = 'FAILED';
                    item.retryCount = (item.retryCount || 0) + 1;
                    await putSyncQueueItem(item);
                    failedCount++;
                }
            }

            if (options.pullRemote !== false) {
                await pullCloudDataForActiveUser(cfg, sess);
            }
        } finally {
            isFlushingQueue = false;
            await updateSyncStatusUI();
        }

        return { ok: failedCount === 0, syncedCount, failedCount };
    }

    async function pullCloudDataForActiveUser(cfg, sess) {
        if (!navigator.onLine || !cfg || !sess || !sess.user) return;
        const userId = sess.user.id;
        const headers = {
            'apikey': cfg.supabaseAnonKey,
            'Authorization': `Bearer ${sess.access_token}`
        };

        try {
            const resStu = await fetch(`${cfg.supabaseUrl}/rest/v1/students?user_id=eq.${encodeURIComponent(userId)}&select=*`, { headers });
            if (!resStu.ok) return;
            const remoteStudents = await resStu.json();
            if (!Array.isArray(remoteStudents) || remoteStudents.length === 0) return;

            let idx = null;
            try { idx = JSON.parse(localStorage.getItem('alfamts_tenants_index') || 'null'); } catch (e) {}
            if (!idx || !Array.isArray(idx.students)) return;

            for (const rStu of remoteStudents) {
                if (!rStu || !rStu.id) continue;
                const existsMeta = idx.students.find(s => s.id === rStu.id);
                if (!existsMeta) {
                    idx.students.push({
                        id: rStu.id,
                        firstName: rStu.first_name || 'ALUNO',
                        birthYear: rStu.birth_year || null,
                        entryRoute: rStu.entry_route || 'FONICA',
                        cloudOwnerId: userId,
                        createdAt: new Date().toLocaleDateString('pt-BR')
                    });
                } else {
                    existsMeta.cloudOwnerId = userId;
                    if (rStu.birth_year) existsMeta.birthYear = rStu.birth_year;
                }

                const localRaw = localStorage.getItem('alfamts_student_' + rStu.id);
                let mergedState = null;
                if (localRaw) {
                    try { mergedState = JSON.parse(localRaw); } catch (e) {}
                }
                if (!mergedState && rStu.state_snapshot && typeof rStu.state_snapshot === 'object') {
                    mergedState = rStu.state_snapshot;
                }
                if (mergedState) {
                    if (rStu.lgpd_consent) mergedState.lgpdConsent = rStu.lgpd_consent;
                    if (rStu.birth_year) mergedState.birthYear = rStu.birth_year;

                    // Merge append-only de logs remotos por sessionUUID
                    const resLogs = await fetch(`${cfg.supabaseUrl}/rest/v1/session_logs?student_id=eq.${encodeURIComponent(rStu.id)}&select=session_uuid,payload`, { headers });
                    if (resLogs.ok) {
                        const remoteLogs = await resLogs.json();
                        if (Array.isArray(remoteLogs)) {
                            if (!Array.isArray(mergedState.log)) mergedState.log = [];
                            const existingUuids = new Set(mergedState.log.map(l => l && l.sessionUUID).filter(Boolean));
                            remoteLogs.forEach(rl => {
                                if (rl && rl.session_uuid && !existingUuids.has(rl.session_uuid) && rl.payload) {
                                    const entry = { ...rl.payload, sessionUUID: rl.session_uuid };
                                    mergedState.log.push(entry);
                                    existingUuids.add(rl.session_uuid);
                                }
                            });
                        }
                    }
                    localStorage.setItem('alfamts_student_' + rStu.id, JSON.stringify(mergedState));
                }
            }
            localStorage.setItem('alfamts_tenants_index', JSON.stringify(idx));
        } catch (e) {}
    }

    /* ========================================================================
       4. CONECTOR OPCIONAL GOOGLE SHEETS (SOMENTE LEITURA)
       ======================================================================== */
    function extractGoogleSheetId(urlOrId) {
        const raw = String(urlOrId || '').trim();
        if (!raw) return '';
        const m = raw.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
        return m ? m[1] : raw.replace(/[^a-zA-Z0-9-_]/g, '');
    }

    async function importStimuliFromGoogleSheet(sheetUrlOrId, rangeA1 = 'A1:B30') {
        if (!navigator.onLine) {
            return { ok: false, error: 'Sem conexão com a internet para acessar o Google Sheets.' };
        }
        const sess = (window.AlfaAuth && window.AlfaAuth.getAuthSession) ? window.AlfaAuth.getAuthSession() : null;
        if (!sess || !sess.provider_token) {
            return { ok: false, needsReauth: true, error: 'Conecte sua conta Google com permissão de leitura do Google Sheets.' };
        }

        const sheetId = extractGoogleSheetId(sheetUrlOrId);
        if (!sheetId) {
            return { ok: false, error: 'URL ou ID da planilha Google Sheets inválido.' };
        }

        const cleanRange = String(rangeA1 || 'A1:B30').trim() || 'A1:B30';
        const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(sheetId)}/values/${encodeURIComponent(cleanRange)}`;

        try {
            const res = await fetch(url, {
                method: 'GET',
                headers: { 'Authorization': `Bearer ${sess.provider_token}` }
            });

            if (res.status === 401) {
                return { ok: false, needsReauth: true, error: 'Token Google expirado. Reconecte com o Google para continuar.' };
            }
            if (!res.ok) {
                return { ok: false, error: `Erro ao ler planilha (HTTP ${res.status}). Verifique o ID e o intervalo.` };
            }

            const data = await res.json();
            const rows = Array.isArray(data.values) ? data.values : [];
            const items = [];
            rows.forEach(row => {
                if (!Array.isArray(row)) return;
                row.forEach(cell => {
                    const clean = String(cell || '').trim().toUpperCase();
                    if (clean && clean.length <= 60) items.push(clean);
                });
            });

            const unique = [...new Set(items)];
            if (unique.length === 0) {
                return { ok: false, error: 'Nenhum estímulo encontrado no intervalo informado.' };
            }
            return { ok: true, items: unique };
        } catch (err) {
            return { ok: false, error: 'Falha de rede ao consultar o Google Sheets.' };
        }
    }

    /* ========================================================================
       5. DIREITOS DO TITULAR LGPD (PORTABILIDADE E EXCLUSÃO DEFINITIVA)
       ======================================================================== */
    function exportStudentPortabilityPackage(studentId) {
        let idx = null;
        try { idx = JSON.parse(localStorage.getItem('alfamts_tenants_index') || 'null'); } catch (e) {}
        const targetId = studentId || (idx && idx.activeStudentId);
        if (!targetId) return { ok: false, error: 'Nenhum perfil ativo encontrado.' };

        const raw = localStorage.getItem('alfamts_student_' + targetId);
        if (!raw) return { ok: false, error: 'Dados do aluno não encontrados.' };

        let stuState = null;
        try { stuState = JSON.parse(raw); } catch (e) {}
        if (!stuState) return { ok: false, error: 'Erro ao ler perfil do aluno.' };

        const meta = (idx && Array.isArray(idx.students)) ? idx.students.find(s => s.id === targetId) : null;
        const pkg = {
            alfamtsPortabilityVersion: '4.0.0',
            lgpdArticle: 'Art. 18, V - Portabilidade de Dados',
            exportedAt: new Date().toISOString(),
            studentMeta: meta || { id: targetId, firstName: stuState.student },
            lgpdConsent: stuState.lgpdConsent || null,
            studentProfile: stuState
        };

        const jsonStr = JSON.stringify(pkg, null, 2);
        const safeName = String(stuState.student || 'ALUNO').replace(/[^A-Za-z0-9_-]/g, '_');
        const fileName = `LGPD_Portabilidade_${safeName}_AlfaMTS.json`;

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
            return { ok: true, fileName, jsonStr };
        } catch (e) {
            return { ok: true, fileName, jsonStr, fallbackModal: true };
        }
    }

    async function deleteStudentDefinitively(studentId) {
        if (!studentId) return { ok: false, error: 'ID de aluno inválido.' };

        let idx = null;
        try { idx = JSON.parse(localStorage.getItem('alfamts_tenants_index') || 'null'); } catch (e) {}
        const meta = (idx && Array.isArray(idx.students)) ? idx.students.find(s => s.id === studentId) : null;
        const firstName = (meta && meta.firstName) ? meta.firstName : 'ALUNO';

        // 1. Apagar imagens customizadas vinculadas ao aluno no AlfaMTS_MediaDB
        try {
            const rawStu = localStorage.getItem('alfamts_student_' + studentId);
            if (rawStu) {
                const parsedStu = JSON.parse(rawStu);
                const mediaMap = parsedStu && parsedStu.customWordMedia ? parsedStu.customWordMedia : {};
                const idbIds = Object.values(mediaMap).filter(m => m && m.type === 'IDB' && m.val).map(m => m.val);
                if (typeof window.deleteCustomImageFromIndexedDB === 'function') {
                    for (const imgId of idbIds) {
                        await window.deleteCustomImageFromIndexedDB(imgId);
                    }
                }
            }
        } catch (e) {}

        // 2. Remover pendências da sync_queue local
        await removeSyncItemsByStudent(studentId);

        // 3. Remover na nuvem (Supabase DB + Storage) se autenticado e online
        let cloudDeleted = false;
        if (navigator.onLine && window.AlfaAuth && window.AlfaAuth.isAuthenticatedCloud()) {
            const cfg = window.AlfaAuth.getCloudConfig();
            const sess = await window.AlfaAuth.refreshCloudSessionIfNeeded();
            if (cfg.supabaseUrl && cfg.supabaseAnonKey && sess && sess.access_token && sess.user) {
                const headers = {
                    'apikey': cfg.supabaseAnonKey,
                    'Authorization': `Bearer ${sess.access_token}`
                };
                try {
                    await fetch(`${cfg.supabaseUrl}/rest/v1/session_logs?student_id=eq.${encodeURIComponent(studentId)}`, { method: 'DELETE', headers });
                    await fetch(`${cfg.supabaseUrl}/rest/v1/pei_queues?student_id=eq.${encodeURIComponent(studentId)}`, { method: 'DELETE', headers });
                    const resDel = await fetch(`${cfg.supabaseUrl}/rest/v1/students?id=eq.${encodeURIComponent(studentId)}`, { method: 'DELETE', headers });
                    if (resDel.ok) cloudDeleted = true;

                    // Lista e remove arquivos do bucket alfamts-media/${user.id}/${studentId}
                    const prefix = `${sess.user.id}/${studentId}`;
                    const listRes = await fetch(`${cfg.supabaseUrl}/storage/v1/object/list/alfamts-media`, {
                        method: 'POST',
                        headers: { ...headers, 'Content-Type': 'application/json' },
                        body: JSON.stringify({ prefix, limit: 100 })
                    });
                    if (listRes.ok) {
                        const files = await listRes.json();
                        if (Array.isArray(files) && files.length > 0) {
                            const prefixes = files.map(f => `${prefix}/${f.name}`);
                            await fetch(`${cfg.supabaseUrl}/storage/v1/object/alfamts-media`, {
                                method: 'DELETE',
                                headers: { ...headers, 'Content-Type': 'application/json' },
                                body: JSON.stringify({ prefixes })
                            });
                        }
                    }
                } catch (e) {}
            }
        }

        // 4. Remover do localStorage local
        localStorage.removeItem('alfamts_student_' + studentId);

        const deletedAt = new Date().toLocaleString('pt-BR');
        const receiptCode = `DEL-${Date.now().toString(36).toUpperCase()}`;

        await updateSyncStatusUI();
        return {
            ok: true,
            studentId,
            firstName,
            deletedAt,
            cloudDeleted,
            receiptCode
        };
    }

    // Disparo automático ao retornar conexão
    window.addEventListener('online', () => {
        flushSyncQueue({ silent: true });
    });
    window.addEventListener('offline', () => {
        updateSyncStatusUI();
    });

    window.AlfaSync = {
        generateSessionUUID,
        enqueueSyncItem,
        getAllPendingSyncItems,
        getPendingCount,
        removeSyncItemsByStudent,
        flushSyncQueue,
        updateSyncStatusUI,
        importStimuliFromGoogleSheet,
        exportStudentPortabilityPackage,
        deleteStudentDefinitively
    };
})();
