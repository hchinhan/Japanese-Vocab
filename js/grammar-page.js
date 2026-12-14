/**
 * File: js/grammar-page.js
 * Sổ Tay Ngữ Pháp (Bài 13–29 • Không chế độ ôn tập):
 * - Lọc & tra cứu theo 11 Chủ đề hoặc theo Bài (13–29) + tìm kiếm tức thì (Nhật / Romaji / Việt)
 * - 2 chế độ xem: Thẻ Xem Nhanh (lưới thẻ + Flashcard 2 mặt lật) & Từ Điển Xem Sâu (Master-Detail 2 cột)
 * - Dùng chung Modal Flashcard 2 mặt & trình render Từ điển sâu cho cả Tìm kiếm toàn cục (Ctrl+K) và #page-dictionary
 */

const grammarPageState = {
    groupBy: 'lesson',        // Mặc định: 'lesson' (Theo Bài 13–29) | 'topic' (Theo Chủ đề)
    activeTopic: 'all',       // 'all' | 'compound' | topicId
    activeLesson: 'all',      // 'all' | 'bai13'..'bai29'
    query: '',
    filteredIds: []
};

const grammarQuickCardState = {
    currentId: '',
    isFlipped: false,
    history: [],              // Stack lịch sử khi bấm nhảy sang mẫu so sánh / thành phần
    listIds: []               // Danh sách thẻ hiện tại để lướt ◀ ▶
};

// ==========================================================================
// 1. TIỆN ÍCH CHUẨN HÓA & TÌM KIẾM
// ==========================================================================

function escapeGramHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function escapeGramJsArg(str) {
    return String(str || '')
        .replace(/\\/g, '\\\\')
        .replace(/'/g, "\\'")
        .replace(/\r?\n/g, ' ');
}

function normalizeGramSearchText(str) {
    if (!str) return '';
    return String(str)
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/Đ/g, 'D')
        .replace(/[~〜]/g, '～')
        .toLowerCase()
        .trim();
}

function highlightExampleJpHtml(jpText, highlightRaw) {
    const safeFull = escapeGramHtml(jpText || '');
    if (!highlightRaw) return safeFull;
    const parts = String(highlightRaw)
        .split(/\s*\/\s*/)
        .map(s => s.trim())
        .filter(Boolean);
    if (parts.length === 0) return safeFull;

    let result = safeFull;
    parts.forEach(part => {
        // Hỗ trợ cú pháp "A ～ B" bằng cách tô sáng từng mảnh A và B
        const subParts = part.split(/\s*[～~〜]\s*/).map(s => s.trim()).filter(s => s.length >= 1);
        subParts.forEach(sp => {
            const safeSp = escapeGramHtml(sp);
            if (!safeSp) return;
            const escapedRegex = safeSp.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            result = result.replace(new RegExp(escapedRegex, 'g'), `<mark class="gh-hl">${safeSp}</mark>`);
        });
    });
    return result;
}

function getGrammarLessonLabels(entry) {
    if (!entry || !Array.isArray(entry.lessons)) return [];
    return entry.lessons.map(lid => {
        const cfg = typeof getGrammarLessonConfig === 'function' ? getGrammarLessonConfig(lid) : null;
        return cfg ? cfg.label : lid;
    });
}

function getGrammarKindBadgeHtml(entry) {
    if (!entry) return '';
    if (entry.kind === 'compound') {
        return `<span class="gh-pill gh-pill-compound">Lồng ghép</span>`;
    }
    if (entry.kind === 'variant_group') {
        return `<span class="gh-pill gh-pill-variant">Biến thể</span>`;
    }
    return '';
}

function grammarEntryMatchesQuery(entry, rawQuery) {
    const q = normalizeGramSearchText(rawQuery);
    if (!q) return true;

    const lessonLabels = getGrammarLessonLabels(entry).join(' ');
    const topicCfg = typeof getGrammarTopicConfig === 'function' ? getGrammarTopicConfig(entry.topic) : null;
    const haystack = normalizeGramSearchText([
        entry.pattern,
        entry.meaning,
        entry.quickNote,
        entry.level,
        lessonLabels,
        topicCfg ? `${topicCfg.label} ${topicCfg.shortLabel} ${topicCfg.jpTag}` : '',
        (entry.variants || []).join(' '),
        (entry.politeOrSpoken || []).join(' '),
        (entry.searchKeywords || []).join(' '),
        (entry.contexts || []).join(' '),
        (entry.examples || []).map(ex => `${ex.jp} ${ex.vn}`).join(' ')
    ].join(' '));

    const tokens = q.split(/\s+/).filter(Boolean);
    return tokens.every(tok => haystack.includes(tok));
}

function getFilteredGrammarEntries() {
    const all = typeof getGrammarHandbookData === 'function' ? getGrammarHandbookData() : [];
    return all.filter(entry => {
        if (grammarPageState.groupBy === 'topic') {
            if (grammarPageState.activeTopic === 'compound') {
                if (entry.kind !== 'compound') return false;
            } else if (grammarPageState.activeTopic !== 'all') {
                if (entry.topic !== grammarPageState.activeTopic) return false;
            }
        } else {
            if (grammarPageState.activeLesson !== 'all') {
                if (!Array.isArray(entry.lessons) || !entry.lessons.includes(grammarPageState.activeLesson)) {
                    return false;
                }
            }
        }
        return grammarEntryMatchesQuery(entry, grammarPageState.query);
    });
}

function speakGrammarText(text, event) {
    if (event) event.stopPropagation();
    if (!text) return;
    // Loại bỏ tiền tố hội thoại "A: " / "B: " để đọc tự nhiên
    const cleaned = String(text)
        .replace(/\b[AB]:\s*/g, '')
        .replace(/…/g, '。')
        .replace(/（[^）]*）/g, '')
        .trim();
    if (cleaned && typeof speakJapanese === 'function') {
        speakJapanese(cleaned);
    }
}

// ==========================================================================
// 2. RENDER CHI TIẾT DẠNG TỪ ĐIỂN XEM SÂU (DÙNG CHUNG CHO #page-grammar & #page-dictionary)
// ==========================================================================

function buildGrammarDeepDetailHtml(entry, opts = {}) {
    if (!entry) {
        return `<div class="dp-empty-detail">Chọn một mẫu ngữ pháp để xem chi tiết.</div>`;
    }

    const {
        onSelectGrammarFn = 'selectGrammarPageEntry',
        onOpenQuickCardFn = 'openGrammarQuickFlashcard',
        showHeaderBadges = true,
        compactHeader = false
    } = opts;

    const topicCfg = typeof getGrammarTopicConfig === 'function' ? getGrammarTopicConfig(entry.topic) : null;
    const lessonLabels = getGrammarLessonLabels(entry);
    const compareGroupInfo = (entry.compareGroup && typeof GRAMMAR_COMPARISON_GROUPS !== 'undefined')
        ? GRAMMAR_COMPARISON_GROUPS[entry.compareGroup]
        : null;
    const comparePeers = typeof getGrammarComparePeers === 'function' ? getGrammarComparePeers(entry) : [];
    const composedEntries = (entry.composedOf || [])
        .map(cid => typeof getGrammarEntryById === 'function' ? getGrammarEntryById(cid) : null)
        .filter(Boolean);
    const relatedCompounds = typeof getGrammarRelatedCompounds === 'function'
        ? getGrammarRelatedCompounds(entry.id)
        : [];
    const firstExJp = entry.examples && entry.examples[0] ? entry.examples[0].jp : '';

    // 1. Header Badges
    const badgesHtml = showHeaderBadges ? `
        <div class="gh-detail-badges">
            <span class="dfc-type-pill dfc-type-grammar">Ngữ pháp</span>
            <span class="gh-pill gh-pill-level ${entry.level === 'N4' ? 'is-n4' : 'is-n5'}">${escapeGramHtml(entry.level)}</span>
            ${lessonLabels.map(lbl => `<span class="dfc-lesson-pill">${escapeGramHtml(lbl)}</span>`).join('')}
            ${topicCfg ? `<span class="gh-pill gh-pill-topic">${topicCfg.icon} ${escapeGramHtml(topicCfg.shortLabel)}</span>` : ''}
            ${getGrammarKindBadgeHtml(entry)}
        </div>
    ` : '';

    // 2. Variants & Polite/Spoken chips
    const variantsHtml = (entry.variants && entry.variants.length > 0) ? `
        <div class="gh-chip-row">
            ${entry.variants.map(v => `<span class="gh-variant-chip">${escapeGramHtml(v)}</span>`).join('')}
        </div>
    ` : '';

    const spokenHtml = (entry.politeOrSpoken && entry.politeOrSpoken.length > 0) ? `
        <div class="gh-spoken-row">
            <span class="gh-spoken-label">Biến thể / Văn nói:</span>
            ${entry.politeOrSpoken.map(s => `<span class="gh-spoken-chip">${escapeGramHtml(s)}</span>`).join('')}
        </div>
    ` : '';

    // 3. Composed-of links (for compound patterns)
    const composedHtml = composedEntries.length > 0 ? `
        <div class="gh-composed-bar">
            <span class="gh-composed-label">Lồng ghép từ:</span>
            <div class="gh-composed-chips">
                ${composedEntries.map((ce, idx) => `
                    ${idx > 0 ? '<span class="gh-composed-plus">+</span>' : ''}
                    <button type="button" class="gh-jump-chip" onclick="${onSelectGrammarFn}('${escapeGramJsArg(ce.id)}')">
                        <span class="gh-jc-jp">${escapeGramHtml(ce.pattern)}</span>
                        <span class="gh-jc-vn">${escapeGramHtml(ce.meaning)}</span>
                    </button>
                `).join('')}
            </div>
        </div>
    ` : '';

    // 4. Formation table
    const formationHtml = (entry.formation && entry.formation.length > 0) ? `
        <section class="gh-section">
            <h4 class="gh-section-title">📐 Công thức &amp; Cách chia</h4>
            <div class="gh-formation-table">
                ${entry.formation.map(row => `
                    <div class="gh-form-row">
                        <div class="gh-form-label">${escapeGramHtml(row.label)}</div>
                        <div class="gh-form-rule">${escapeGramHtml(row.rule)}</div>
                    </div>
                `).join('')}
            </div>
        </section>
    ` : '';

    // 5. Contexts
    const contextsHtml = (entry.contexts && entry.contexts.length > 0) ? `
        <section class="gh-section">
            <h4 class="gh-section-title">🧭 Ngữ cảnh &amp; Cách dùng chi tiết</h4>
            <ul class="gh-context-list">
                ${entry.contexts.map(ctx => `<li>${escapeGramHtml(ctx)}</li>`).join('')}
            </ul>
        </section>
    ` : '';

    // 6. Examples (grouped if `group` property exists)
    let examplesHtml = '';
    if (entry.examples && entry.examples.length > 0) {
        const hasGroups = entry.examples.some(ex => ex.group);
        if (hasGroups) {
            const grouped = new Map();
            entry.examples.forEach(ex => {
                const gName = ex.group || 'Ví dụ';
                if (!grouped.has(gName)) grouped.set(gName, []);
                grouped.get(gName).push(ex);
            });
            const groupsMarkup = Array.from(grouped.entries()).map(([gName, list]) => `
                <div class="gh-ex-group">
                    <div class="gh-ex-group-title">${escapeGramHtml(gName)}</div>
                    <div class="gh-ex-list">
                        ${list.map(ex => `
                            <div class="gh-ex-item">
                                <div class="gh-ex-text">
                                    <div class="gh-ex-jp">${highlightExampleJpHtml(ex.jp, ex.highlight)}</div>
                                    <div class="gh-ex-vn">${escapeGramHtml(ex.vn)}</div>
                                </div>
                                <button type="button" class="gh-ex-audio-btn" onclick="speakGrammarText('${escapeGramJsArg(ex.jp)}', event)" title="Nghe phát âm" aria-label="Nghe phát âm">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `).join('');
            examplesHtml = `
                <section class="gh-section">
                    <h4 class="gh-section-title">📝 Mẫu câu ví dụ (${entry.examples.length})</h4>
                    ${groupsMarkup}
                </section>
            `;
        } else {
            examplesHtml = `
                <section class="gh-section">
                    <h4 class="gh-section-title">📝 Mẫu câu ví dụ (${entry.examples.length})</h4>
                    <div class="gh-ex-list">
                        ${entry.examples.map(ex => `
                            <div class="gh-ex-item">
                                <div class="gh-ex-text">
                                    <div class="gh-ex-jp">${highlightExampleJpHtml(ex.jp, ex.highlight)}</div>
                                    <div class="gh-ex-vn">${escapeGramHtml(ex.vn)}</div>
                                </div>
                                <button type="button" class="gh-ex-audio-btn" onclick="speakGrammarText('${escapeGramJsArg(ex.jp)}', event)" title="Nghe phát âm" aria-label="Nghe phát âm">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                </section>
            `;
        }
    }

    // 7. Symmetric Comparison Table
    let compareHtml = '';
    if (compareGroupInfo && comparePeers.length > 1) {
        compareHtml = `
            <section class="gh-section gh-compare-section">
                <div class="gh-compare-head">
                    <h4 class="gh-section-title">⇄ ${escapeGramHtml(compareGroupInfo.title)}</h4>
                    <p class="gh-compare-summary">${escapeGramHtml(compareGroupInfo.summary)}</p>
                </div>
                <div class="gh-compare-list">
                    ${comparePeers.map(peer => {
                        const isSelf = peer.id === entry.id;
                        const peerLessons = getGrammarLessonLabels(peer).join(' • ');
                        if (isSelf) {
                            return `
                                <div class="gh-compare-row is-current">
                                    <div class="gh-cr-left">
                                        <span class="gh-cr-pat">${escapeGramHtml(peer.pattern)}</span>
                                        <span class="gh-cr-tag">Đang xem</span>
                                    </div>
                                    <div class="gh-cr-brief">${escapeGramHtml(peer.compareBrief || peer.quickNote)}</div>
                                </div>
                            `;
                        }
                        return `
                            <button type="button" class="gh-compare-row is-peer" onclick="${onSelectGrammarFn}('${escapeGramJsArg(peer.id)}')">
                                <div class="gh-cr-left">
                                    <span class="gh-cr-pat">${escapeGramHtml(peer.pattern)}</span>
                                    <span class="gh-cr-lesson">${escapeGramHtml(peerLessons)}</span>
                                </div>
                                <div class="gh-cr-brief">${escapeGramHtml(peer.compareBrief || peer.quickNote)}</div>
                                <span class="gh-cr-arrow">➔</span>
                            </button>
                        `;
                    }).join('')}
                </div>
            </section>
        `;
    }

    // 8. Related Compounds (reverse links)
    const relatedCompoundsHtml = relatedCompounds.length > 0 ? `
        <section class="gh-section">
            <h4 class="gh-section-title">🔗 Cụm lồng ghép liên quan</h4>
            <div class="gh-related-compounds-grid">
                ${relatedCompounds.map(rc => `
                    <button type="button" class="gh-rc-card" onclick="${onSelectGrammarFn}('${escapeGramJsArg(rc.id)}')">
                        <div class="gh-rc-top">
                            <span class="gh-rc-pat">${escapeGramHtml(rc.pattern)}</span>
                            <span class="gh-pill gh-pill-compound">Lồng ghép</span>
                        </div>
                        <div class="gh-rc-vn">${escapeGramHtml(rc.meaning)}</div>
                    </button>
                `).join('')}
            </div>
        </section>
    ` : '';

    return `
        <div class="gh-deep-wrap ${compactHeader ? 'is-compact' : ''}">
            <div class="gh-deep-hero">
                <div class="gh-deep-hero-top">
                    ${badgesHtml}
                    <div class="gh-deep-actions">
                        ${firstExJp ? `<button type="button" class="gh-action-btn" onclick="speakGrammarText('${escapeGramJsArg(firstExJp)}', event)" title="Nghe câu ví dụ">🔊</button>` : ''}
                        <button type="button" class="gh-action-btn gh-action-flip" onclick="${onOpenQuickCardFn}('${escapeGramJsArg(entry.id)}')" title="Mở Flashcard xem nhanh">🃏 Thẻ nhanh</button>
                    </div>
                </div>
                <div class="gh-deep-pattern">${escapeGramHtml(entry.pattern)}</div>
                <div class="gh-deep-meaning">${escapeGramHtml(entry.meaning)}</div>
                <div class="gh-deep-quicknote ${entry.compareGroup ? 'has-compare' : ''}">${escapeGramHtml(entry.quickNote)}</div>
                ${variantsHtml}
                ${spokenHtml}
                ${composedHtml}
            </div>

            ${formationHtml}
            ${contextsHtml}
            ${examplesHtml}
            ${compareHtml}
            ${relatedCompoundsHtml}
        </div>
    `;
}

// ==========================================================================
// 3. FLASHCARD XEM NHANH 2 MẶT (MODAL LẬT THẺ — DÙNG CHUNG TÌM KIẾM & SỔ TAY)
// ==========================================================================

function ensureGrammarQuickModalMounted() {
    let modal = document.getElementById('grammar-quick-fc-modal');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'grammar-quick-fc-modal';
    modal.className = 'modal-overlay gh-qc-overlay';
    modal.style.display = 'none';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Thẻ xem nhanh Ngữ pháp');

    modal.innerHTML = `
        <div class="gh-qc-shell">
            <div class="gh-qc-topbar">
                <div class="gh-qc-top-left" id="gh-qc-top-left"></div>
                <div class="gh-qc-top-right">
                    <button type="button" class="gh-qc-deep-btn" id="gh-qc-deep-btn" onclick="openGrammarInDictionary(grammarQuickCardState.currentId)">📖 Xem trong Từ điển</button>
                    <button type="button" class="modal-close-btn" onclick="closeGrammarQuickFlashcard()" aria-label="Đóng">✕</button>
                </div>
            </div>

            <div class="gh-qc-breadcrumb" id="gh-qc-breadcrumb" style="display: none;"></div>

            <div class="gh-qc-stage" id="gh-qc-stage"></div>

            <div class="gh-qc-footer">
                <button type="button" class="gh-qc-nav-btn" id="gh-qc-prev-btn" onclick="stepGrammarQuickCard(-1)">◀ Trước</button>
                <button type="button" class="gh-qc-flip-btn" id="gh-qc-flip-btn" onclick="toggleGrammarQuickCardFlip()">🔄 Lật (Space)</button>
                <button type="button" class="gh-qc-nav-btn" id="gh-qc-next-btn" onclick="stepGrammarQuickCard(1)">Tiếp theo ▶</button>
            </div>
        </div>
    `;

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeGrammarQuickFlashcard();
    });

    document.body.appendChild(modal);
    return modal;
}

function isGrammarQuickFlashcardOpen() {
    const modal = document.getElementById('grammar-quick-fc-modal');
    return !!(modal && modal.style.display !== 'none');
}

function openGrammarQuickFlashcard(grammarId, opts = {}) {
    const entry = typeof getGrammarEntryById === 'function' ? getGrammarEntryById(grammarId) : null;
    if (!entry) return;

    ensureGrammarQuickModalMounted();

    if (opts.pushHistory && grammarQuickCardState.currentId && grammarQuickCardState.currentId !== grammarId) {
        grammarQuickCardState.history.push(grammarQuickCardState.currentId);
    } else if (!opts.preserveHistory) {
        grammarQuickCardState.history = [];
    }

    if (Array.isArray(opts.listIds)) {
        grammarQuickCardState.listIds = opts.listIds.slice();
    } else if (!opts.pushHistory && (!grammarQuickCardState.listIds || grammarQuickCardState.listIds.length === 0)) {
        const filtered = getFilteredGrammarEntries();
        grammarQuickCardState.listIds = filtered.length > 0
            ? filtered.map(it => it.id)
            : getGrammarHandbookData().map(it => it.id);
    }

    grammarQuickCardState.currentId = grammarId;
    grammarQuickCardState.isFlipped = !!opts.startFlipped;

    renderGrammarQuickFlashcard();
    const modal = document.getElementById('grammar-quick-fc-modal');
    if (modal) modal.style.display = 'flex';
}

function closeGrammarQuickFlashcard() {
    const modal = document.getElementById('grammar-quick-fc-modal');
    if (modal) modal.style.display = 'none';
    grammarQuickCardState.currentId = '';
    grammarQuickCardState.isFlipped = false;
    grammarQuickCardState.history = [];
    if (typeof stopAudio === 'function') stopAudio();
}

function toggleGrammarQuickCardFlip() {
    if (!isGrammarQuickFlashcardOpen()) return;
    grammarQuickCardState.isFlipped = !grammarQuickCardState.isFlipped;

    const card3d = document.getElementById('gh-qc-3d-card');
    if (card3d) {
        card3d.classList.toggle('is-flipped', grammarQuickCardState.isFlipped);
        if (grammarQuickCardState.isFlipped) {
            const backFace = card3d.querySelector('.gh-qc-face-back');
            if (backFace) backFace.scrollTop = 0;
        }
    } else {
        renderGrammarQuickFlashcard();
    }

    const flipBtn = document.getElementById('gh-qc-flip-btn');
    if (flipBtn) {
        flipBtn.textContent = grammarQuickCardState.isFlipped ? '🔄 Lật lại (Space)' : '🔄 Lật thẻ (Space)';
    }
}

function jumpGrammarQuickCard(targetId) {
    if (!targetId) return;
    openGrammarQuickFlashcard(targetId, { pushHistory: true, startFlipped: false });
}

function popGrammarQuickCardHistory(targetIdx = -1) {
    if (grammarQuickCardState.history.length === 0) return;
    if (targetIdx < 0) {
        const prevId = grammarQuickCardState.history.pop();
        openGrammarQuickFlashcard(prevId, { preserveHistory: true, startFlipped: false });
    } else {
        const targetId = grammarQuickCardState.history[targetIdx];
        grammarQuickCardState.history = grammarQuickCardState.history.slice(0, targetIdx);
        openGrammarQuickFlashcard(targetId, { preserveHistory: true, startFlipped: false });
    }
}

function stepGrammarQuickCard(delta) {
    if (document.activeElement && document.activeElement.blur) {
        document.activeElement.blur();
    }
    const ids = grammarQuickCardState.listIds || [];
    if (ids.length <= 1) return;
    const idx = ids.indexOf(grammarQuickCardState.currentId);
    if (idx < 0) return;
    const nextIdx = idx + delta;
    if (nextIdx < 0 || nextIdx >= ids.length) return;
    grammarQuickCardState.history = [];
    openGrammarQuickFlashcard(ids[nextIdx], { preserveHistory: false, startFlipped: false });
}

function openGrammarInDictionary(grammarId) {
    const id = grammarId || grammarQuickCardState.currentId;
    if (!id) return;
    closeGrammarQuickFlashcard();
    if (typeof closeVocabSummaryModal === 'function') closeVocabSummaryModal();
    if (typeof closeDictWordFlashcard === 'function') closeDictWordFlashcard();

    if (typeof navigateToPage === 'function') {
        navigateToPage('dictionary', { subCategory: 'grammar', grammarId: id });
    }
}

function openGrammarDeepFromQuickCard() {
    openGrammarInDictionary(grammarQuickCardState.currentId);
}

function renderGrammarQuickFlashcard() {
    const entry = typeof getGrammarEntryById === 'function'
        ? getGrammarEntryById(grammarQuickCardState.currentId)
        : null;
    if (!entry) return;

    const topLeft = document.getElementById('gh-qc-top-left');
    const breadEl = document.getElementById('gh-qc-breadcrumb');
    const stageEl = document.getElementById('gh-qc-stage');
    const flipBtn = document.getElementById('gh-qc-flip-btn');
    const prevBtn = document.getElementById('gh-qc-prev-btn');
    const nextBtn = document.getElementById('gh-qc-next-btn');

    const topicCfg = typeof getGrammarTopicConfig === 'function' ? getGrammarTopicConfig(entry.topic) : null;
    const lessonLabels = getGrammarLessonLabels(entry);
    const compareGroupInfo = (entry.compareGroup && typeof GRAMMAR_COMPARISON_GROUPS !== 'undefined')
        ? GRAMMAR_COMPARISON_GROUPS[entry.compareGroup]
        : null;
    const comparePeers = typeof getGrammarComparePeers === 'function' ? getGrammarComparePeers(entry) : [];
    const otherPeers = comparePeers.filter(p => p.id !== entry.id);

    if (topLeft) {
        topLeft.innerHTML = `
            <span class="dfc-type-pill dfc-type-grammar">Ngữ pháp</span>
            <span class="gh-pill gh-pill-level ${entry.level === 'N4' ? 'is-n4' : 'is-n5'}">${escapeGramHtml(entry.level)}</span>
            ${lessonLabels.map(lbl => `<span class="dfc-lesson-pill">${escapeGramHtml(lbl)}</span>`).join('')}
            ${topicCfg ? `<span class="gh-pill gh-pill-topic">${topicCfg.icon} ${escapeGramHtml(topicCfg.shortLabel)}</span>` : ''}
            ${getGrammarKindBadgeHtml(entry)}
        `;
    }

    if (breadEl) {
        if (grammarQuickCardState.history.length > 0) {
            const trail = grammarQuickCardState.history.map((hid, idx) => {
                const hItem = getGrammarEntryById(hid);
                const lbl = hItem ? hItem.pattern : hid;
                return `<button type="button" class="gh-qc-bread-link" onclick="popGrammarQuickCardHistory(${idx})">↩ ${escapeGramHtml(lbl)}</button><span class="kdb-sep">➔</span>`;
            }).join('');
            breadEl.innerHTML = `<div class="gh-qc-bread-trail">${trail}<span class="kdb-current">${escapeGramHtml(entry.pattern)}</span></div>`;
            breadEl.style.display = 'flex';
        } else {
            breadEl.style.display = 'none';
            breadEl.innerHTML = '';
        }
    }

    // Render ĐỒNG THỜI cả Mặt trước & Mặt sau bên trong khung 3D (.gh-qc-3d-card) để lật 3D mượt và mặt sau scroll độc lập
    const frontVariantsHtml = (entry.variants && entry.variants.length > 1) ? `
        <div class="gh-qf-variants">
            ${entry.variants.slice(0, 4).map(v => `<span class="gh-qf-var-chip">${escapeGramHtml(v)}</span>`).join('')}
        </div>
    ` : '';

    const frontCompareHintHtml = otherPeers.length > 0 ? `
        <div class="gh-qf-compare-hint">
            <span class="gh-qf-ch-label">⇄ So sánh cùng nhóm:</span>
            <span class="gh-qf-ch-items">${otherPeers.slice(0, 4).map(p => escapeGramHtml(p.pattern)).join(' • ')}${otherPeers.length > 4 ? ' …' : ''}</span>
        </div>
    ` : '';

    const composedEntries = (entry.composedOf || [])
        .map(cid => getGrammarEntryById(cid))
        .filter(Boolean);
    const relatedCompounds = getGrammarRelatedCompounds(entry.id);
    const allExamples = entry.examples || [];

    const formationCompactHtml = (entry.formation && entry.formation.length > 0) ? `
        <div class="gh-qb-block">
            <div class="gh-qb-label">📐 Cách chia</div>
            <div class="gh-qb-form-grid">
                ${entry.formation.map(f => `
                    <div class="gh-qb-form-row">
                        <span class="gh-qbf-k">${escapeGramHtml(f.label)}:</span>
                        <span class="gh-qbf-v">${escapeGramHtml(f.rule)}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    ` : '';

    const contextsBackHtml = (entry.contexts && entry.contexts.length > 0) ? `
        <div class="gh-qb-block">
            <div class="gh-qb-label">🧭 Context &amp; Cách sử dụng</div>
            <ul class="gh-qb-ctx-list">
                ${entry.contexts.map(c => `<li>${escapeGramHtml(c)}</li>`).join('')}
            </ul>
        </div>
    ` : '';

    const composedBackHtml = composedEntries.length > 0 ? `
        <div class="gh-qb-composed">
            <span class="gh-composed-label">Lồng ghép từ:</span>
            ${composedEntries.map((ce, idx) => `
                ${idx > 0 ? '<span class="gh-composed-plus">+</span>' : ''}
                <button type="button" class="gh-jump-chip" onclick="jumpGrammarQuickCard('${escapeGramJsArg(ce.id)}')">${escapeGramHtml(ce.pattern)}</button>
            `).join('')}
        </div>
    ` : '';

    const examplesBackHtml = allExamples.length > 0 ? `
        <div class="gh-qb-block">
            <div class="gh-qb-label">📝 Ví dụ trong sách (${allExamples.length})</div>
            <div class="gh-ex-list is-compact">
                ${allExamples.map(ex => `
                    <div class="gh-ex-item">
                        <div class="gh-ex-text">
                            ${ex.group ? `<div class="gh-ex-mini-group">${escapeGramHtml(ex.group)}</div>` : ''}
                            <div class="gh-ex-jp">${highlightExampleJpHtml(ex.jp, ex.highlight)}</div>
                            <div class="gh-ex-vn">${escapeGramHtml(ex.vn)}</div>
                        </div>
                        <button type="button" class="gh-ex-audio-btn" onclick="speakGrammarText('${escapeGramJsArg(ex.jp)}', event)" aria-label="Phát âm">🔊</button>
                    </div>
                `).join('')}
            </div>
        </div>
    ` : '';

    const compareBackHtml = (compareGroupInfo && otherPeers.length > 0) ? `
        <div class="gh-qb-block gh-qb-compare">
            <div class="gh-qb-label">⇄ ${escapeGramHtml(compareGroupInfo.title)}</div>
            <div class="gh-qb-compare-list">
                <div class="gh-qb-comp-row is-self">
                    <span class="gh-qbc-pat">${escapeGramHtml(entry.pattern)}</span>
                    <span class="gh-qbc-brief">${escapeGramHtml(entry.compareBrief || entry.quickNote)}</span>
                </div>
                ${otherPeers.map(peer => `
                    <button type="button" class="gh-qb-comp-row is-link" onclick="jumpGrammarQuickCard('${escapeGramJsArg(peer.id)}')">
                        <span class="gh-qbc-pat">${escapeGramHtml(peer.pattern)}</span>
                        <span class="gh-qbc-brief">${escapeGramHtml(peer.compareBrief || peer.quickNote)}</span>
                        <span class="gh-cr-arrow">➔</span>
                    </button>
                `).join('')}
            </div>
        </div>
    ` : '';

    const relatedBackHtml = (!compareBackHtml && relatedCompounds.length > 0) ? `
        <div class="gh-qb-block">
            <div class="gh-qb-label">🔗 Cụm lồng ghép liên quan</div>
            <div class="gh-composed-chips">
                ${relatedCompounds.map(rc => `
                    <button type="button" class="gh-jump-chip" onclick="jumpGrammarQuickCard('${escapeGramJsArg(rc.id)}')">
                        <span class="gh-jc-jp">${escapeGramHtml(rc.pattern)}</span>
                        <span class="gh-jc-vn">${escapeGramHtml(rc.meaning)}</span>
                    </button>
                `).join('')}
            </div>
        </div>
    ` : '';

    if (stageEl) {
        stageEl.innerHTML = `
            <div class="gh-qc-3d-card ${grammarQuickCardState.isFlipped ? 'is-flipped' : ''}" id="gh-qc-3d-card">
                <div class="gh-qc-face gh-qc-face-front gh-qf-card is-front" onclick="toggleGrammarQuickCardFlip()">
                    <div class="gh-qf-center">
                        <div class="gh-qf-pattern-box">
                            <div class="gh-qf-pattern">${escapeGramHtml(entry.pattern)}</div>
                            ${frontVariantsHtml}
                        </div>
                        <div class="gh-qf-meaning">${escapeGramHtml(entry.meaning)}</div>
                        <div class="gh-qf-quicknote ${otherPeers.length > 0 ? 'has-compare' : ''}">
                            ${escapeGramHtml(entry.quickNote)}
                        </div>
                        ${frontCompareHintHtml}
                    </div>
                </div>

                <div class="gh-qc-face gh-qc-face-back gh-qf-card is-back">
                    <div class="gh-qb-head">
                        <div class="gh-qb-pattern">${escapeGramHtml(entry.pattern)}</div>
                        <div class="gh-qb-meaning">${escapeGramHtml(entry.meaning)}</div>
                    </div>
                    ${composedBackHtml}
                    ${contextsBackHtml}
                    ${formationCompactHtml}
                    ${examplesBackHtml}
                    ${compareBackHtml}
                    ${relatedBackHtml}
                </div>
            </div>
        `;
    }

    if (flipBtn) {
        flipBtn.textContent = grammarQuickCardState.isFlipped ? '🔄 Lật lại (Space)' : '🔄 Lật thẻ (Space)';
    }

    const ids = grammarQuickCardState.listIds || [];
    const curIdx = ids.indexOf(entry.id);
    const canNav = ids.length > 1 && curIdx >= 0;
    if (prevBtn) {
        prevBtn.disabled = !canNav || curIdx <= 0;
        prevBtn.style.visibility = ids.length > 1 ? 'visible' : 'hidden';
    }
    if (nextBtn) {
        nextBtn.disabled = !canNav || curIdx >= ids.length - 1;
        nextBtn.style.visibility = ids.length > 1 ? 'visible' : 'hidden';
    }
}

// Phím tắt toàn cục cho Modal Flashcard Xem nhanh Ngữ pháp
document.addEventListener('keydown', (e) => {
    if (!isGrammarQuickFlashcardOpen()) return;
    if (e.key === 'Escape') {
        e.preventDefault();
        if (grammarQuickCardState.history.length > 0) {
            popGrammarQuickCardHistory(-1);
        } else {
            closeGrammarQuickFlashcard();
        }
        return;
    }
    if (e.key === ' ') {
        const tag = document.activeElement ? document.activeElement.tagName : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        e.preventDefault();
        if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
        toggleGrammarQuickCardFlip();
        return;
    }
    if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepGrammarQuickCard(-1);
    } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepGrammarQuickCard(1);
    }
});

// ==========================================================================
// 4. TRANG SỔ TAY NGỮ PHÁP (#page-grammar)
// ==========================================================================

function renderGrammarPageHtml() {
    const total = typeof getGrammarHandbookData === 'function' ? getGrammarHandbookData().length : 0;
    return `
        <section class="session-page grammar-handbook-page" id="page-grammar" style="display: none;">
            <div class="session-top-shell">
                <div class="session-page-header gh-page-header">
                    <div class="sph-left">
                        <button type="button" class="sp-back-btn" onclick="navigateToPage('home')" title="Về Trang chủ">⬅ Trang chủ</button>
                        <div class="sph-title-block">
                            <div class="sph-emblem sph-emblem-grammar">文</div>
                            <div>
                                <h2 class="sph-title">Ngữ Pháp</h2>
                                <span class="gh-head-meta">${total} mẫu • Bài 13–29 (N5 – N4)</span>
                            </div>
                        </div>
                    </div>

                    <div class="gh-head-controls">
                        <div class="gh-segmented" role="group" aria-label="Cách phân nhóm">
                            <button type="button" class="gh-seg-btn active" id="gh-group-lesson" onclick="setGrammarGroupBy('lesson')">📚 Bài 13–29</button>
                            <button type="button" class="gh-seg-btn" id="gh-group-topic" onclick="setGrammarGroupBy('topic')">🗂️ Chủ đề</button>
                        </div>
                    </div>
                </div>
            </div>

            <div class="gh-body-mount" id="gh-body-mount"></div>
        </section>
    `;
}

function initGrammarPage(opts = {}) {
    if (opts && opts.subCategory) {
        if (opts.subCategory === 'lesson' || opts.subCategory === 'lessons') {
            grammarPageState.groupBy = 'lesson';
            grammarPageState.activeLesson = 'all';
        } else if (opts.subCategory === 'topic' || opts.subCategory === 'all') {
            grammarPageState.groupBy = 'topic';
            grammarPageState.activeTopic = 'all';
        } else if (opts.subCategory === 'compound') {
            grammarPageState.groupBy = 'topic';
            grammarPageState.activeTopic = 'compound';
        } else if (/^bai\d+$/.test(opts.subCategory)) {
            grammarPageState.groupBy = 'lesson';
            grammarPageState.activeLesson = opts.subCategory;
        } else if (typeof GRAMMAR_TOPICS_CONFIG !== 'undefined' && GRAMMAR_TOPICS_CONFIG.some(t => t.id === opts.subCategory)) {
            grammarPageState.groupBy = 'topic';
            grammarPageState.activeTopic = opts.subCategory;
        }
    }

    if (opts && typeof opts.query === 'string') {
        grammarPageState.query = opts.query;
    }

    if (opts && opts.grammarId) {
        openGrammarInDictionary(opts.grammarId);
        return;
    }

    syncGrammarTopControlsUI();
    renderGrammarPageBody();
}

function syncGrammarTopControlsUI() {
    document.getElementById('gh-group-lesson')?.classList.toggle('active', grammarPageState.groupBy === 'lesson');
    document.getElementById('gh-group-topic')?.classList.toggle('active', grammarPageState.groupBy === 'topic');
}

function setGrammarGroupBy(mode) {
    if (mode !== 'topic' && mode !== 'lesson') return;
    grammarPageState.groupBy = mode;
    syncGrammarTopControlsUI();
    renderGrammarPageBody();
}

function setGrammarViewMode() {
    // Đã gộp đồng bộ: Sổ tay dùng thẻ xem nhanh, xem sâu chuyển sang Từ điển (#page-dictionary)
}

function selectGrammarTopicFilter(topicId) {
    grammarPageState.groupBy = 'topic';
    grammarPageState.activeTopic = topicId || 'all';
    syncGrammarTopControlsUI();
    renderGrammarPageBody();
}

function selectGrammarLessonFilter(lessonId) {
    grammarPageState.groupBy = 'lesson';
    grammarPageState.activeLesson = lessonId || 'all';
    syncGrammarTopControlsUI();
    renderGrammarPageBody();
}

function handleGrammarSearchInput(value) {
    grammarPageState.query = value || '';
    const clearBtn = document.getElementById('gh-search-clear');
    if (clearBtn) clearBtn.style.display = grammarPageState.query ? 'inline-flex' : 'none';
    renderGrammarFilteredResultsOnly();
}

function clearGrammarSearch() {
    grammarPageState.query = '';
    const input = document.getElementById('gh-search-input');
    if (input) {
        input.value = '';
        input.focus();
    }
    const clearBtn = document.getElementById('gh-search-clear');
    if (clearBtn) clearBtn.style.display = 'none';
    renderGrammarFilteredResultsOnly();
}

function selectGrammarPageEntry(grammarId) {
    openGrammarInDictionary(grammarId);
}

function buildGrammarSidebarHtml() {
    const all = getGrammarHandbookData();

    if (grammarPageState.groupBy === 'topic') {
        const compoundCount = all.filter(it => it.kind === 'compound').length;
        const topicBtns = GRAMMAR_TOPICS_CONFIG.map(t => {
            const cnt = all.filter(it => it.topic === t.id).length;
            const isAct = grammarPageState.activeTopic === t.id;
            return `
                <div class="ws-nav-item ${isAct ? 'active' : ''}" role="button" tabindex="0"
                    onclick="selectGrammarTopicFilter('${t.id}')"
                    onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();selectGrammarTopicFilter('${t.id}');}">
                    <span class="ws-nav-icon">${t.icon}</span>
                    <span class="ws-nav-label">${escapeGramHtml(t.shortLabel)}</span>
                    <span class="ws-nav-count">${cnt}</span>
                </div>
            `;
        }).join('');

        return `
            <aside class="ws-sidebar gh-sidebar">
                <div class="ws-nav-item ws-nav-all ${grammarPageState.activeTopic === 'all' ? 'active' : ''}" role="button" tabindex="0"
                    onclick="selectGrammarTopicFilter('all')"
                    onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();selectGrammarTopicFilter('all');}">
                    <span class="ws-nav-icon">📚</span>
                    <span class="ws-nav-label">Tất cả mẫu</span>
                    <span class="ws-nav-count">${all.length}</span>
                </div>

                <div class="ws-nav-item ${grammarPageState.activeTopic === 'compound' ? 'active' : ''}" role="button" tabindex="0"
                    onclick="selectGrammarTopicFilter('compound')"
                    onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();selectGrammarTopicFilter('compound');}">
                    <span class="ws-nav-icon">🔗</span>
                    <span class="ws-nav-label">Cụm lồng ghép</span>
                    <span class="ws-nav-count">${compoundCount}</span>
                </div>

                <div class="ws-tier-block tier-topic">
                    <div class="ws-tier-head">
                        <span class="ws-tier-pill pill-topic">11 Chủ đề</span>
                    </div>
                    <div class="ws-nav-group">
                        ${topicBtns}
                    </div>
                </div>
            </aside>
        `;
    }

    const n5Lessons = GRAMMAR_LESSONS_CONFIG.filter(l => l.level === 'N5');
    const n4Lessons = GRAMMAR_LESSONS_CONFIG.filter(l => l.level === 'N4');

    const renderLessonBtn = (l, isN4 = false) => {
        const cnt = all.filter(it => Array.isArray(it.lessons) && it.lessons.includes(l.id)).length;
        const isAct = grammarPageState.activeLesson === l.id;
        return `
            <div class="ws-nav-item ${isN4 ? 'is-n4-item' : ''} ${isAct ? 'active' : ''}" role="button" tabindex="0"
                onclick="selectGrammarLessonFilter('${l.id}')"
                onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();selectGrammarLessonFilter('${l.id}');}">
                <span class="ws-nav-icon">📘</span>
                <span class="ws-nav-label">${escapeGramHtml(l.label)}</span>
                <span class="ws-nav-count">${cnt}</span>
            </div>
        `;
    };

    return `
        <aside class="ws-sidebar gh-sidebar">
            <div class="ws-nav-item ws-nav-all ${grammarPageState.activeLesson === 'all' ? 'active' : ''}" role="button" tabindex="0"
                onclick="selectGrammarLessonFilter('all')"
                onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();selectGrammarLessonFilter('all');}">
                <span class="ws-nav-icon">📚</span>
                <span class="ws-nav-label">Tất cả (Bài 13–29)</span>
                <span class="ws-nav-count">${all.length}</span>
            </div>
            <div class="ws-tier-block tier-n5">
                <div class="ws-tier-head">
                    <span class="ws-tier-pill pill-n5">N5</span>
                    <span class="ws-tier-range">Bài 13–24</span>
                </div>
                <div class="ws-nav-group">
                    ${n5Lessons.map(l => renderLessonBtn(l, false)).join('')}
                </div>
            </div>
            <div class="ws-tier-block tier-n4">
                <div class="ws-tier-head">
                    <span class="ws-tier-pill pill-n4">N4</span>
                    <span class="ws-tier-range">Bài 25–29</span>
                </div>
                <div class="ws-nav-group">
                    ${n4Lessons.map(l => renderLessonBtn(l, true)).join('')}
                </div>
            </div>
        </aside>
    `;
}

function getActiveGrammarStageHeading() {
    if (grammarPageState.groupBy === 'topic') {
        if (grammarPageState.activeTopic === 'all') return { title: 'Tất cả mẫu ngữ pháp', sub: 'Bài 13–29 • Chuẩn hóa thể ngắn' };
        if (grammarPageState.activeTopic === 'compound') return { title: 'Cụm ngữ pháp lồng ghép', sub: 'Các mẫu kết hợp 2 cấu trúc thường gặp trong sách' };
        const t = getGrammarTopicConfig(grammarPageState.activeTopic);
        return { title: `${t.icon} ${t.label}`, sub: t.jpTag };
    }
    if (grammarPageState.activeLesson === 'all') return { title: 'Tất cả Bài 13–29', sub: 'Trích xuất từ giáo trình Đông Du & ghi chép' };
    const l = getGrammarLessonConfig(grammarPageState.activeLesson);
    return l ? { title: `${l.label} (${l.level})`, sub: l.title } : { title: 'Ngữ pháp', sub: '' };
}

function buildGrammarCardsGridHtml(entries) {
    if (!entries || entries.length === 0) {
        return `<div class="gh-empty-state">Không tìm thấy mẫu ngữ pháp phù hợp.</div>`;
    }

    const listIds = entries.map(it => it.id);
    grammarPageState.filteredIds = listIds;

    return `
        <div class="gh-cards-grid">
            ${entries.map(entry => {
                const topicCfg = getGrammarTopicConfig(entry.topic);
                const lessonLabels = getGrammarLessonLabels(entry);
                const hasCompare = !!(entry.compareGroup && GRAMMAR_COMPARISON_GROUPS[entry.compareGroup]);
                const safeId = escapeGramJsArg(entry.id);

                const variantsStrip = (entry.variants && entry.variants.length > 1) ? `
                    <div class="gh-card-variants">
                        ${entry.variants.slice(0, 4).map(v => `<span class="gh-card-var-chip">${escapeGramHtml(v)}</span>`).join('')}
                    </div>
                ` : '';

                return `
                    <article class="gh-card ${entry.kind === 'compound' ? 'is-compound' : ''}" role="button" tabindex="0"
                        onclick="openGrammarQuickFlashcard('${safeId}', { listIds: grammarPageState.filteredIds })"
                        onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openGrammarQuickFlashcard('${safeId}', { listIds: grammarPageState.filteredIds });}">
                        <div class="gh-card-top">
                            <div class="gh-card-pills">
                                ${lessonLabels.map(lbl => `<span class="gh-pill gh-pill-lesson">${escapeGramHtml(lbl)}</span>`).join('')}
                                ${grammarPageState.groupBy === 'lesson' && topicCfg ? `<span class="gh-pill gh-pill-topic">${escapeGramHtml(topicCfg.shortLabel)}</span>` : ''}
                                ${getGrammarKindBadgeHtml(entry)}
                                ${hasCompare ? `<span class="gh-pill gh-pill-compare">⇄ So sánh</span>` : ''}
                                <span class="gh-card-ex-cnt">• ${(entry.examples || []).length} ví dụ</span>
                            </div>
                            <div class="gh-card-foot-btns">
                                <button type="button" class="gh-mini-btn is-deep" onclick="event.stopPropagation(); openGrammarInDictionary('${safeId}')">📖 Xem trong Từ điển</button>
                            </div>
                        </div>

                        <div class="gh-card-hero-row">
                            <div class="gh-card-pattern">${escapeGramHtml(entry.pattern)}</div>
                            <div class="gh-card-meaning">${escapeGramHtml(entry.meaning)}</div>
                            ${variantsStrip}
                        </div>

                        <div class="gh-card-note">${escapeGramHtml(entry.quickNote)}</div>
                    </article>
                `;
            }).join('')}
        </div>
    `;
}

function buildGrammarDictListItemsHtml(entries) {
    if (!entries || entries.length === 0) {
        return `<div class="gh-empty-state">Không tìm thấy mẫu ngữ pháp phù hợp.</div>`;
    }

    return entries.map(entry => {
        const isAct = entry.id === grammarPageState.selectedId;
        const lessonLbl = getGrammarLessonLabels(entry).join(' • ');
        const safeId = escapeGramJsArg(entry.id);
        return `
            <button type="button" class="gh-dict-item ${isAct ? 'active' : ''}" data-gid="${escapeGramHtml(entry.id)}" onclick="selectGrammarPageEntry('${safeId}')">
                <div class="gh-di-top">
                    <span class="gh-di-pat">${escapeGramHtml(entry.pattern)}</span>
                    <span class="gh-di-lesson">${escapeGramHtml(lessonLbl)}</span>
                </div>
                <div class="gh-di-vn">${escapeGramHtml(entry.meaning)}</div>
                <div class="gh-di-meta">
                    ${entry.kind === 'compound' ? '<span class="gh-di-tag is-compound">Lồng ghép</span>' : ''}
                    ${entry.compareGroup ? '<span class="gh-di-tag is-compare">⇄ So sánh</span>' : ''}
                    <span class="gh-di-note">${escapeGramHtml(entry.quickNote)}</span>
                </div>
            </button>
        `;
    }).join('');
}

function renderGrammarFilteredResultsOnly() {
    const entries = getFilteredGrammarEntries();
    grammarPageState.filteredIds = entries.map(it => it.id);

    const cntEl = document.getElementById('gh-result-count');
    if (cntEl) cntEl.textContent = `${entries.length} mẫu`;

    const mount = document.getElementById('gh-cards-mount');
    if (mount) {
        mount.innerHTML = buildGrammarCardsGridHtml(entries);
        mount.scrollTop = 0;
    }
}

function renderGrammarPageBody() {
    const mount = document.getElementById('gh-body-mount');
    if (!mount) return;

    const entries = getFilteredGrammarEntries();
    grammarPageState.filteredIds = entries.map(it => it.id);

    const heading = getActiveGrammarStageHeading();
    mount.innerHTML = `
        <div class="ws-layout gh-layout">
            ${buildGrammarSidebarHtml()}
            <div class="ws-stage gh-stage">
                <div class="gh-stage-bar">
                    <div class="gh-stage-titles">
                        <h3>${escapeGramHtml(heading.title)}</h3>
                        ${heading.sub ? `<span class="gh-stage-sub">${escapeGramHtml(heading.sub)}</span>` : ''}
                    </div>
                    <div class="gh-search-wrap">
                        <input type="text" id="gh-search-input" class="gh-search-input"
                            placeholder="Tìm cấu trúc, Romaji (tara, hougaii), nghĩa..."
                            value="${escapeGramHtml(grammarPageState.query)}"
                            oninput="handleGrammarSearchInput(this.value)"
                            autocomplete="off" spellcheck="false">
                        <button type="button" id="gh-search-clear" class="gh-search-clear"
                            style="display: ${grammarPageState.query ? 'inline-flex' : 'none'};"
                            onclick="clearGrammarSearch()" aria-label="Xóa">✕</button>
                        <span class="gh-result-count" id="gh-result-count">${entries.length} mẫu</span>
                    </div>
                </div>
                <div class="gh-cards-scroll-box" id="gh-cards-mount">${buildGrammarCardsGridHtml(entries)}</div>
            </div>
        </div>
    `;
}
