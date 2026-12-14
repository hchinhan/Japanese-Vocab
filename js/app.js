/**
 * File: js/app.js
 * Điều hướng đa trang gọn gàng (Trang chủ 3 học phần -> Trang riêng từng Session với bố cục Sidebar + Stage trực quan):
 * - Hạn chế tối đa chữ thừa / note giải thích dài dòng
 * - Chế độ học đặt ngay trên đầu mỗi trang trước khi chọn bài
 * - Mỗi loại học liệu có kiểu trình bày trực quan riêng (Numbered Tiles, Phrase Strips, Calligraphy 2x2 Sheets, Radical Matrix)
 * - Chế độ Học Kanji Từ điển (xem mặt chữ, bộ thủ & lưới Hán tự liên quan)
 */

// Trạng thái điều hướng & chế độ học
let currentPage = 'home';              // 'home' | 'vocab' | 'kanji' | 'katakana'
let activeVocabCategory = 'stage_1';   // 'stage_1' | 'stage_2' | 'stage_3' | 'all' | 'thadongtu' | 'sodem' | 'thoigian' | 'khac'
let activeKanjiCategory = 'n5';        // 'n5' | 'n4' | 'lessons' | 'radicals'
let selectedVocabMode = 'jp_to_vn';       // Mặc định: Flashcard Nhật ➔ Việt
let selectedKanjiMode = 'kanji_to_all';   // Mặc định: Flashcard Kanji ➔ Hán-Việt • Hira • Nghĩa
let selectedKatakanaMode = 'jp_to_vn';    // Mặc định: Flashcard Nhật ➔ Việt
let homeRadicalStrokeFilter = 'all';
let isPreviewModalOverlayGesture = false;
let currentSpotlightItem = null;
let spotlightPoolCache = null;

// Trạng thái phiên Học Kanji kiểu Từ điển
let kanjiDictState = {
    active: false,
    sessionTitle: '',
    entries: [],
    originalEntries: [],
    index: 0,
    isShuffled: false,
    starredKeys: new Set(),
    inspectStack: [],
    searchQuery: ''
};

const VALID_PAGES = ['home', 'vocab', 'kanji', 'grammar', 'katakana', 'dictionary'];

// ==========================================================================
// 1. TIỆN ÍCH CƠ BẢN & THỐNG KÊ DỮ LIỆU ĐỘNG
// ==========================================================================

function escapeAppHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function escapeAppJsArg(str) {
    return String(str).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function removeVnTonesApp(str) {
    if (!str) return '';
    return str.normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd').replace(/Đ/g, 'D')
        .toLowerCase();
}

function getVocabChaptersList() {
    return CHAPTERS_CONFIG.filter(c => !c.isSpecial);
}

function getChapterWordCount(chapter) {
    if (!chapter || typeof chapter.getData !== 'function') return 0;
    const d = chapter.getData();
    if (!d) return 0;
    if (typeof buildUnifiedStudyCards === 'function') {
        return buildUnifiedStudyCards(d).length;
    }
    return Object.keys(d).length;
}

function getCounterGroupsByCategory(category) {
    return COUNTER_GROUPS_CONFIG.filter(g => g.category === category);
}

function getAppDatasetStats() {
    const vocabChapters = getVocabChaptersList();
    const minnaWords = vocabChapters.reduce((sum, ch) => sum + getChapterWordCount(ch), 0);
    const tdtPhrases = typeof vocabThaDongTu !== 'undefined' ? Object.keys(vocabThaDongTu).length : 68;
    const khacWords = typeof vocabKhac !== 'undefined' ? Object.keys(vocabKhac).length : 0;
    const n5Pages = KANJI_PARTS_CONFIG[0].pagesConfig;
    const n4Pages = KANJI_PARTS_CONFIG[1].pagesConfig;
    const n5Chars = n5Pages.reduce((s, p) => s + p.count, 0);
    const n4Chars = n4Pages.reduce((s, p) => s + p.count, 0);
    const kanjiLessonsCount = typeof KANJI_LESSONS_CONFIG !== 'undefined' ? KANJI_LESSONS_CONFIG.length : 21;
    const kanjiLessonWords = typeof KANJI_LESSONS_CONFIG !== 'undefined'
        ? KANJI_LESSONS_CONFIG.reduce((s, l) => s + l.count, 0) : 702;
    const totalRadicals = typeof KANJI_RADICALS_CONFIG !== 'undefined' ? KANJI_RADICALS_CONFIG.length : 214;
    const distinctKangxiRadicals = typeof KANJI_RADICALS_CONFIG !== 'undefined'
        ? new Set(KANJI_RADICALS_CONFIG.map(r => r.kangxi)).size : 214;
    const kataWords = typeof vocabKata !== 'undefined' ? Object.keys(vocabKata).length : 123;
    const kataTopics = KATA_GROUPS_CONFIG.length;
    const grammarCount = typeof getGrammarHandbookData === 'function' ? getGrammarHandbookData().length : 0;
    const grammarTopicsCount = typeof GRAMMAR_TOPICS_CONFIG !== 'undefined' ? GRAMMAR_TOPICS_CONFIG.length : 0;
    const numberCount = getCounterGroupsByCategory('number').length;
    const timeCount = getCounterGroupsByCategory('time').length;

    return {
        vocabChaptersCount: vocabChapters.length,
        minnaWords,
        tdtPhrases,
        tdtPartsCount: THA_DONG_TU_GROUPS_CONFIG.length,
        khacWords,
        khacPartsCount: typeof KHAC_GROUPS_CONFIG !== 'undefined' ? KHAC_GROUPS_CONFIG.length : 0,
        numberCount,
        timeCount,
        n5PagesCount: n5Pages.length,
        n4PagesCount: n4Pages.length,
        n5Chars,
        n4Chars,
        totalKanjiChars: n5Chars + n4Chars,
        kanjiLessonsCount,
        kanjiLessonWords,
        totalRadicals,
        distinctKangxiRadicals,
        kataWords,
        kataTopics,
        grammarCount,
        grammarTopicsCount
    };
}

// ==========================================================================
// 2. ĐIỀU HƯỚNG GIỮA TRANG CHỦ & TRANG RIÊNG CỦA TỪNG SESSION
// ==========================================================================

function getPageFromHash() {
    const raw = (window.location.hash || '').replace(/^#\/?/, '').trim().toLowerCase();
    return VALID_PAGES.includes(raw) ? raw : 'home';
}

function navigateToPage(pageId, opts = {}) {
    const target = VALID_PAGES.includes(pageId) ? pageId : 'home';
    const { updateHash = true, subCategory = null, query = null, chapter = null, viewMode = null, grammarId = null } = opts;

    const flashcardEl = document.getElementById('flashcard');
    const kanjiDictEl = document.getElementById('kanji-dict-view');
    const menuEl = document.getElementById('menu');
    if (flashcardEl && flashcardEl.style.display !== 'none') {
        flashcardEl.style.display = 'none';
        if (typeof stopAudio === 'function') stopAudio();
    }
    if (kanjiDictEl && kanjiDictEl.style.display !== 'none') {
        kanjiDictEl.style.display = 'none';
        kanjiDictState.active = false;
        if (typeof stopAudio === 'function') stopAudio();
    }
    if (menuEl) menuEl.style.display = 'block';

    currentPage = target;

    if (target === 'vocab' && subCategory) {
        activeVocabCategory = subCategory;
    } else if (target === 'kanji' && subCategory) {
        activeKanjiCategory = subCategory;
    }

    if (updateHash) {
        const nextHash = target === 'home' ? '#home' : `#${target}`;
        if (window.location.hash !== nextHash) {
            window.location.hash = nextHash;
        }
    }

    applyCurrentPageView({ subCategory, query, chapter, viewMode, grammarId });
    if (document.activeElement && document.activeElement.closest && document.activeElement.closest('.app-header')) {
        document.activeElement.blur();
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    resetSmartHeaderVisibility();
}

let smartHeaderLastY = 0;
let smartHeaderHoverRevealed = false;
let smartHeaderHideTimer = null;

function clearSmartHeaderHideTimer() {
    if (smartHeaderHideTimer) {
        clearTimeout(smartHeaderHideTimer);
        smartHeaderHideTimer = null;
    }
}

function resetSmartHeaderVisibility() {
    clearSmartHeaderHideTimer();
    smartHeaderLastY = 0;
    smartHeaderHoverRevealed = false;
    const header = document.querySelector('.app-header');
    if (header) {
        header.classList.remove('header-hidden', 'is-scrolled');
    }
}

function initSmartAutoHideHeader() {
    const header = document.querySelector('.app-header');
    if (!header) return;
    smartHeaderLastY = Math.max(0, window.scrollY || 0);

    const isAutoHideActive = () => {
        const dictModal = document.getElementById('vocab-summary-modal');
        return !dictModal || dictModal.style.display === 'none';
    };

    const handleScroll = () => {
        const currY = Math.max(0, window.scrollY || 0);
        header.classList.toggle('is-scrolled', currY > 12);

        if (!isAutoHideActive()) {
            clearSmartHeaderHideTimer();
            smartHeaderHoverRevealed = false;
            header.classList.remove('header-hidden');
            smartHeaderLastY = currY;
            return;
        }

        if (currY <= 12) {
            clearSmartHeaderHideTimer();
            smartHeaderHoverRevealed = false;
            header.classList.remove('header-hidden');
            smartHeaderLastY = currY;
            return;
        }

        const delta = currY - smartHeaderLastY;
        if (Math.abs(delta) < 3) return;

        if (delta > 0 && currY > 18) {
            if (!header.matches(':hover')) {
                clearSmartHeaderHideTimer();
                smartHeaderHoverRevealed = false;
                header.classList.add('header-hidden');
            }
        } else if (delta < 0) {
            clearSmartHeaderHideTimer();
            smartHeaderHoverRevealed = false;
            header.classList.remove('header-hidden');
        }
        smartHeaderLastY = currY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Đưa chuột lại gần mép trên màn hình -> tự thụt ra lại (áp dụng cho mọi trang)
    document.addEventListener('mousemove', (e) => {
        if (!isAutoHideActive()) return;
        const currY = Math.max(0, window.scrollY || 0);
        if (currY <= 12) return;

        if (e.clientY <= 26) {
            clearSmartHeaderHideTimer();
            if (header.classList.contains('header-hidden')) {
                smartHeaderHoverRevealed = true;
                header.classList.remove('header-hidden');
            }
        } else if (smartHeaderHoverRevealed && e.clientY > (header.offsetHeight || 62) + 28) {
            if (!header.matches(':hover') && !smartHeaderHideTimer) {
                smartHeaderHideTimer = setTimeout(() => {
                    smartHeaderHideTimer = null;
                    if (isAutoHideActive() && smartHeaderHoverRevealed && window.scrollY > 18 && !header.matches(':hover')) {
                        smartHeaderHoverRevealed = false;
                        header.classList.add('header-hidden');
                    }
                }, 180);
            }
        }
    }, { passive: true });

    header.addEventListener('mouseenter', () => {
        clearSmartHeaderHideTimer();
    });
}

function syncHomeBackdropState() {
    const menuEl = document.getElementById('menu');
    const menuVisible = !menuEl || menuEl.style.display !== 'none';
    const isHomeActive = (currentPage === 'home') && menuVisible;
    document.body.classList.toggle('is-home-page', isHomeActive);
    document.body.classList.toggle('is-session-page', !isHomeActive && menuVisible);
    if ((window.scrollY || 0) <= 20) {
        clearSmartHeaderHideTimer();
        smartHeaderHoverRevealed = false;
        document.querySelector('.app-header')?.classList.remove('header-hidden');
    }
}

function applyCurrentPageView(pageOpts = {}) {
    const homeView = document.getElementById('home-view');
    const pagesMount = document.getElementById('session-pages-mount');
    const dock = document.getElementById('session-review-dock');
    const isHome = currentPage === 'home';
    const isDictionaryPage = currentPage === 'dictionary';
    const isGrammarPage = currentPage === 'grammar';

    if (homeView) homeView.style.display = isHome ? 'block' : 'none';
    if (pagesMount) pagesMount.style.display = isHome ? 'none' : 'block';
    if (dock) dock.style.display = (isHome || isDictionaryPage || isGrammarPage) ? 'none' : 'flex';

    ['vocab', 'kanji', 'grammar', 'katakana', 'dictionary'].forEach(id => {
        const pageEl = document.getElementById(`page-${id}`);
        if (pageEl) {
            pageEl.style.display = (currentPage === id) ? 'block' : 'none';
        }
    });

    document.querySelectorAll('.header-nav-link[data-nav-page]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-nav-page') === currentPage);
    });

    if (currentPage === 'vocab') {
        applyVocabCategoryView();
    } else if (currentPage === 'kanji') {
        applyKanjiCategoryView();
    } else if (currentPage === 'grammar' && typeof initGrammarPage === 'function') {
        initGrammarPage(pageOpts);
    } else if (currentPage === 'dictionary' && typeof initDictionarySessionPage === 'function') {
        initDictionarySessionPage(pageOpts);
    }

    syncHomeBackdropState();
    document.body.classList.toggle('is-dictionary-page', isDictionaryPage);
    document.body.classList.toggle('is-grammar-page', isGrammarPage);
    closeKanjiDockPopover();
    syncActiveModeToRadios();
    updateSelectedCount();
}

function handleHeaderSelectedClick() {
    const countNum = parseInt(document.getElementById('count-num')?.textContent || '0', 10);
    if (countNum > 0) startReview();
}

function handleHeaderCtaClick() {
    const countNum = parseInt(document.getElementById('count-num')?.textContent || '0', 10);
    if (countNum > 0) {
        startReview();
    } else {
        startQuickRandomDrill(20);
    }
}

// ==========================================================================
// 3. CHẾ ĐỘ HỌC GỌN GÀNG (NGAY TRÊN ĐẦU MỖI TRANG, KHÔNG NOTE RƯỜM RÀ)
// ==========================================================================

let selectedKanjiFlashcardDir = 'kanji_to_all';
let selectedVocabFlashcardDir = 'jp_to_vn';
let selectedKatakanaFlashcardDir = 'jp_to_vn';
let isKanjiDockPopoverOpen = false;

const KANJI_DIR_SHORT_LABELS = {
    kanji_to_all: 'Kanji➔Nghĩa',
    hira_to_kanji: 'Hira➔Kanji',
    vn_to_kanji: 'Việt➔Kanji'
};

const VOCAB_DIR_SHORT_LABELS = {
    jp_to_vn: 'Nhật➔Việt',
    flashcard: 'Việt➔Nhật',
    listening: 'Nghe'
};

function resolveModeScope(pageOrScope = null) {
    const raw = pageOrScope || currentPage;
    if (raw === 'kanji') return 'kanji';
    if (raw === 'katakana') return 'katakana';
    return 'vocab';
}

function getSelectedModeForScope(scope) {
    if (scope === 'kanji') return selectedKanjiMode;
    if (scope === 'katakana') return selectedKatakanaMode;
    return selectedVocabMode;
}

function getFlashcardDirForScope(scope) {
    if (scope === 'kanji') return selectedKanjiFlashcardDir || 'kanji_to_all';
    if (scope === 'katakana') return selectedKatakanaFlashcardDir || 'jp_to_vn';
    return selectedVocabFlashcardDir || 'jp_to_vn';
}

function closeKanjiDockPopover() {
    isKanjiDockPopoverOpen = false;
    document.querySelectorAll('.top-mode-popover').forEach(pop => {
        pop.style.display = 'none';
    });
    document.querySelectorAll('.top-kmode-flashcard').forEach(btn => {
        btn.classList.remove('popover-open');
    });
}

function toggleKanjiDockPopover(event, pageId = null) {
    if (event) event.stopPropagation();
    const targetPage = pageId || currentPage;
    const scope = resolveModeScope(targetPage);
    const wasDict = (getSelectedModeForScope(scope) === 'kanji_dict');

    if (wasDict) {
        setStudyMode(getFlashcardDirForScope(scope), scope);
        isKanjiDockPopoverOpen = true;
    } else {
        isKanjiDockPopoverOpen = !isKanjiDockPopoverOpen;
    }

    document.querySelectorAll('.top-mode-popover').forEach(pop => {
        const match = (pop.getAttribute('data-page') === targetPage);
        pop.style.display = (match && isKanjiDockPopoverOpen) ? 'flex' : 'none';
    });
    document.querySelectorAll('.top-kmode-flashcard').forEach(btn => {
        const match = (btn.getAttribute('data-page') === targetPage);
        btn.classList.toggle('popover-open', match && isKanjiDockPopoverOpen);
    });
}

function pickKanjiDockDirection(dir, event) {
    if (event) event.stopPropagation();
    setKanjiFlashcardDirection(dir);
    closeKanjiDockPopover();
}

function pickVocabDockDirection(dir, event, scopeOverride = null) {
    if (event) event.stopPropagation();
    const scope = resolveModeScope(scopeOverride);
    const validDirs = ['jp_to_vn', 'flashcard', 'listening'];
    const nextDir = validDirs.includes(dir) ? dir : 'jp_to_vn';
    if (scope === 'katakana') {
        selectedKatakanaFlashcardDir = nextDir;
    } else {
        selectedVocabFlashcardDir = nextDir;
    }
    setStudyMode(nextDir, scope);
    closeKanjiDockPopover();
}

function setKanjiMainExperience(kind, event, scopeOverride = null) {
    if (event) event.stopPropagation();
    const scope = resolveModeScope(scopeOverride);
    if (kind === 'dict') {
        closeKanjiDockPopover();
        setStudyMode('kanji_dict', scope);
    } else {
        setStudyMode(getFlashcardDirForScope(scope), scope);
    }
}

function setKanjiFlashcardDirection(dir) {
    const validDirs = ['kanji_to_all', 'hira_to_kanji', 'vn_to_kanji'];
    selectedKanjiFlashcardDir = validDirs.includes(dir) ? dir : 'kanji_to_all';
    setStudyMode(selectedKanjiFlashcardDir, 'kanji');
}

function setStudyMode(mode, scope = null) {
    const effectiveScope = resolveModeScope(scope);

    if (effectiveScope === 'kanji') {
        const validKanji = ['kanji_dict', 'kanji_to_all', 'hira_to_kanji', 'vn_to_kanji'];
        selectedKanjiMode = validKanji.includes(mode) ? mode : 'kanji_to_all';
        if (selectedKanjiMode !== 'kanji_dict') {
            selectedKanjiFlashcardDir = selectedKanjiMode;
        }
    } else if (effectiveScope === 'katakana') {
        const validKata = ['kanji_dict', 'jp_to_vn', 'flashcard', 'listening'];
        selectedKatakanaMode = validKata.includes(mode) ? mode : 'jp_to_vn';
        if (selectedKatakanaMode !== 'kanji_dict') {
            selectedKatakanaFlashcardDir = selectedKatakanaMode;
        }
    } else {
        const validVocab = ['kanji_dict', 'jp_to_vn', 'flashcard', 'listening'];
        selectedVocabMode = validVocab.includes(mode) ? mode : 'jp_to_vn';
        if (selectedVocabMode !== 'kanji_dict') {
            selectedVocabFlashcardDir = selectedVocabMode;
        }
    }

    syncActiveModeToRadios();
}

function syncActiveModeToRadios() {
    const activeScope = resolveModeScope(currentPage);
    const rawActiveMode = getSelectedModeForScope(activeScope);
    const activeMode = (currentPage === 'home' && rawActiveMode === 'kanji_dict')
        ? getFlashcardDirForScope('vocab')
        : rawActiveMode;
    const isKanjiPage = (activeScope === 'kanji');
    const isDictMode = (activeMode === 'kanji_dict');

    const radio = document.getElementById(`mode-radio-${activeMode}`);
    if (radio) radio.checked = true;

    // Đồng bộ bộ chọn chế độ đặt ở góc phải thanh đầu trang cho từng học phần (Từ vựng, Kanji, Katakana)
    document.querySelectorAll('.top-mode-wrap').forEach(wrap => {
        const scope = resolveModeScope(wrap.getAttribute('data-scope'));
        const isKanjiScope = (scope === 'kanji');
        const scopeMode = getSelectedModeForScope(scope);
        const scopeDir = getFlashcardDirForScope(scope);
        const scopeDict = (scopeMode === 'kanji_dict');

        wrap.querySelector('.top-kmode-dict')?.classList.toggle('active', scopeDict);
        wrap.querySelector('.top-kmode-flashcard')?.classList.toggle('active', !scopeDict);

        const dirTag = wrap.querySelector('.top-kmode-dir-tag');
        if (dirTag) {
            dirTag.textContent = isKanjiScope
                ? (KANJI_DIR_SHORT_LABELS[scopeDir] || 'Kanji➔Nghĩa')
                : (VOCAB_DIR_SHORT_LABELS[scopeDir] || 'Nhật➔Việt');
            dirTag.style.display = 'inline-flex';
        }

        wrap.querySelectorAll('.kanji-dir-pill').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-dir') === scopeDir);
        });
        wrap.querySelectorAll('.vocab-dir-pill').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-dir') === scopeDir);
        });
    });

    const dockLabel = document.getElementById('dock-start-label');
    if (dockLabel) {
        if (isDictMode) {
            dockLabel.textContent = '📖 Mở Từ điển';
        } else if (!isKanjiPage && activeMode === 'listening') {
            dockLabel.textContent = '🎧 Luyện nghe';
        } else {
            dockLabel.textContent = '🃏 Ôn Flashcard';
        }
    }
}

document.addEventListener('click', (e) => {
    if (isKanjiDockPopoverOpen && !e.target.closest('.top-mode-wrap')) {
        closeKanjiDockPopover();
    }
});

function renderInlineModeStrip() {
    return '';
}

// ==========================================================================
// 4. KHỞI TẠO & RENDER GIAO DIỆN (TRANG CHỦ + 3 TRANG HỌC PHẦN)
// ==========================================================================

function renderChapterCards() {
    const homeView = document.getElementById('home-view');
    const pagesMount = document.getElementById('session-pages-mount');
    const legacyMount = document.getElementById('legacy-checkbox-mount');

    if (legacyMount) {
        legacyMount.innerHTML = `
            <input type="checkbox" id="chk-kanji">
            <input type="checkbox" id="chk-kanji800">
            <input type="checkbox" id="chk-kanji_radicals_group">
            <input type="checkbox" id="chk-kanji_lessons">
            <input type="checkbox" id="chk-kata">
            <input type="checkbox" id="chk-tha_dong_tu">
            <input type="checkbox" id="chk-khac">
            <input type="checkbox" id="chk-dem">
        `;
    }

    if (homeView) {
        homeView.innerHTML = renderHomeViewHtml();
    }

    if (pagesMount) {
        pagesMount.innerHTML = `
            ${renderVocabPageHtml()}
            ${renderKanjiPageHtml()}
            ${typeof renderGrammarPageHtml === 'function' ? renderGrammarPageHtml() : ''}
            ${renderKatakanaPageHtml()}
            ${typeof renderDictionaryPageHtml === 'function' ? renderDictionaryPageHtml() : ''}
        `;
    }

    renderHomeRadicalCards();
    if (typeof initHomeDailyHub === 'function') {
        initHomeDailyHub();
    } else {
        pickRandomSpotlightWord(false);
    }
    applyCurrentPageView();
}

// --------------------------------------------------------------------------
// 4.1 TRANG CHỦ (3 HỌC PHẦN CHÍNH + TRANG TRÍ GỌN NHẸ)
// --------------------------------------------------------------------------

function renderHomeViewHtml() {
    const stats = getAppDatasetStats();

    return `
        <section class="home-hero">
            <div class="home-hero-bg-kanji" aria-hidden="true">日本語</div>
            <div class="home-hero-content">
                <div class="home-hero-left">
                    <div class="home-hero-kicker">
                        <span class="kicker-dot"></span>
                        <span>日本語学習 • N5 – N4</span>
                    </div>
                    <h2 class="home-hero-title">Không gian học Tiếng Nhật</h2>
                    <div class="home-hero-stats">
                        <div class="hh-stat">
                            <span class="hh-stat-num">${stats.minnaWords + stats.tdtPhrases + stats.khacWords}+</span>
                            <span class="hh-stat-label">Từ vựng</span>
                        </div>
                        <div class="hh-stat">
                            <span class="hh-stat-num">${stats.totalKanjiChars}</span>
                            <span class="hh-stat-label">Kanji</span>
                        </div>
                        <div class="hh-stat">
                            <span class="hh-stat-num">${stats.kanjiLessonWords}</span>
                            <span class="hh-stat-label">Từ Hán tự</span>
                        </div>
                        <div class="hh-stat">
                            <span class="hh-stat-num">${stats.grammarCount}</span>
                            <span class="hh-stat-label">Ngữ pháp</span>
                        </div>
                        <div class="hh-stat">
                            <span class="hh-stat-num">${stats.kataWords}</span>
                            <span class="hh-stat-label">Katakana</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <div class="active-selection-bar home-selection-bar" id="active-selection-bar" style="display: none;">
            <div class="asb-left">
                <span class="asb-label">Đang chọn:</span>
                <div class="asb-chips" id="active-selection-chips"></div>
            </div>
            <div class="asb-right">
                <button type="button" class="asb-start-btn" onclick="startReview()">▶ Học ngay</button>
            </div>
        </div>

        <section class="home-sessions-section">
            <div class="home-sessions-grid">
                <article class="home-portal-card portal-vocab" role="button" tabindex="0" onclick="navigateToPage('vocab')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();navigateToPage('vocab');}">
                    <div class="hpc-watermark" aria-hidden="true">語</div>
                    <div class="hpc-top">
                        <div class="hpc-emblem emblem-vocab">語</div>
                        <span class="hpc-count-pill">${stats.vocabChaptersCount} bài</span>
                    </div>
                    <div class="hpc-body">
                        <div class="hpc-jp-sub">単語・語彙</div>
                        <h3 class="hpc-title">Từ Vựng</h3>
                        <div class="hpc-tags">
                            <span class="hpc-tag">Bài 01–29</span>
                            <span class="hpc-tag">Tự &amp; Tha ĐT</span>
                            <span class="hpc-tag">Số đếm</span>
                            <span class="hpc-tag">Thời gian</span>
                            <span class="hpc-tag">Khác</span>
                        </div>
                    </div>
                    <div class="hpc-footer">
                        <span class="hpc-status" id="home-status-vocab">7 nhóm</span>
                        <span class="hpc-cta">Vào học <span class="hpc-arrow">➔</span></span>
                    </div>
                </article>

                <article class="home-portal-card portal-kanji" role="button" tabindex="0" onclick="navigateToPage('kanji')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();navigateToPage('kanji');}">
                    <div class="hpc-watermark" aria-hidden="true">漢</div>
                    <div class="hpc-top">
                        <div class="hpc-emblem emblem-kanji">漢</div>
                        <span class="hpc-count-pill">${stats.n5PagesCount + stats.n4PagesCount} trang • ${stats.kanjiLessonsCount} bài</span>
                    </div>
                    <div class="hpc-body">
                        <div class="hpc-jp-sub">漢字・部首</div>
                        <h3 class="hpc-title">Kanji</h3>
                        <div class="hpc-tags">
                            <span class="hpc-tag">Trang N5</span>
                            <span class="hpc-tag">Trang N4</span>
                            <span class="hpc-tag">Từ vựng Kanji</span>
                            <span class="hpc-tag">Bộ thủ</span>
                        </div>
                    </div>
                    <div class="hpc-footer">
                        <span class="hpc-status" id="home-status-kanji">4 nhóm</span>
                        <span class="hpc-cta">Vào học <span class="hpc-arrow">➔</span></span>
                    </div>
                </article>

                <article class="home-portal-card portal-grammar" role="button" tabindex="0" onclick="navigateToPage('grammar')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();navigateToPage('grammar');}">
                    <div class="hpc-watermark" aria-hidden="true">文</div>
                    <div class="hpc-top">
                        <div class="hpc-emblem emblem-grammar">文</div>
                        <span class="hpc-count-pill">${stats.grammarCount} mẫu • Bài 13–29</span>
                    </div>
                    <div class="hpc-body">
                        <div class="hpc-jp-sub">文法ノート</div>
                        <h3 class="hpc-title">Ngữ Pháp</h3>
                        <div class="hpc-tags">
                            <span class="hpc-tag">11 chủ đề</span>
                            <span class="hpc-tag">So sánh mẫu</span>
                            <span class="hpc-tag">Lồng ghép</span>
                            <span class="hpc-tag">Sổ tay</span>
                        </div>
                    </div>
                    <div class="hpc-footer">
                        <span class="hpc-status">N5 – N4</span>
                        <span class="hpc-cta">Mở sổ tay <span class="hpc-arrow">➔</span></span>
                    </div>
                </article>

                <article class="home-portal-card portal-kata" role="button" tabindex="0" onclick="navigateToPage('katakana')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();navigateToPage('katakana');}">
                    <div class="hpc-watermark" aria-hidden="true">カ</div>
                    <div class="hpc-top">
                        <div class="hpc-emblem emblem-kata">カ</div>
                        <span class="hpc-count-pill">${stats.kataTopics} chủ đề</span>
                    </div>
                    <div class="hpc-body">
                        <div class="hpc-jp-sub">カタカナ</div>
                        <h3 class="hpc-title">Katakana</h3>
                        <div class="hpc-tags">
                            <span class="hpc-tag">Quốc gia</span>
                            <span class="hpc-tag">Thiết bị</span>
                            <span class="hpc-tag">Ẩm thực</span>
                            <span class="hpc-tag">Thể thao</span>
                        </div>
                    </div>
                    <div class="hpc-footer">
                        <span class="hpc-status" id="home-status-katakana">${stats.kataWords} từ</span>
                        <span class="hpc-cta">Vào học <span class="hpc-arrow">➔</span></span>
                    </div>
                </article>

                <article class="home-portal-card portal-dict" role="button" tabindex="0" onclick="navigateToPage('dictionary')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();navigateToPage('dictionary');}">
                    <div class="hpc-watermark" aria-hidden="true">辞</div>
                    <div class="hpc-top">
                        <div class="hpc-emblem emblem-dict">辞</div>
                        <span class="hpc-count-pill">Toàn bộ kho</span>
                    </div>
                    <div class="hpc-body">
                        <div class="hpc-jp-sub">辞書・検索</div>
                        <h3 class="hpc-title">Từ Điển</h3>
                        <div class="hpc-tags">
                            <span class="hpc-tag">Tra cứu</span>
                            <span class="hpc-tag">Phân tích Kanji</span>
                            <span class="hpc-tag">Bộ thủ</span>
                            <span class="hpc-tag">50 âm</span>
                        </div>
                    </div>
                    <div class="hpc-footer">
                        <span class="hpc-status">N5 – N4</span>
                        <span class="hpc-cta">Tra cứu <span class="hpc-arrow">➔</span></span>
                    </div>
                </article>
            </div>
        </section>

        ${typeof renderHomeDailyHubHtml === 'function' ? renderHomeDailyHubHtml() : ''}
    `;
}

// --------------------------------------------------------------------------
// 4.2 THANH TOP BAR GỌN CHO TỪNG TRANG SESSION (BAO GỒM CHẾ ĐỘ HỌC)
// --------------------------------------------------------------------------

function renderTopModeSwitcher(pageId, modeScope) {
    const scope = resolveModeScope(modeScope);
    const isKanji = (scope === 'kanji');
    const activeDir = getFlashcardDirForScope(scope);

    const pillsHtml = isKanji
        ? `
            <button type="button" class="dock-kmode-btn kanji-dir-pill ${activeDir === 'kanji_to_all' ? 'active' : ''}" data-dir="kanji_to_all" onclick="pickKanjiDockDirection('kanji_to_all', event)">Kanji➔Nghĩa</button>
            <button type="button" class="dock-kmode-btn kanji-dir-pill ${activeDir === 'hira_to_kanji' ? 'active' : ''}" data-dir="hira_to_kanji" onclick="pickKanjiDockDirection('hira_to_kanji', event)">Hira➔Kanji</button>
            <button type="button" class="dock-kmode-btn kanji-dir-pill ${activeDir === 'vn_to_kanji' ? 'active' : ''}" data-dir="vn_to_kanji" onclick="pickKanjiDockDirection('vn_to_kanji', event)">Việt➔Kanji</button>
        `
        : `
            <button type="button" class="dock-kmode-btn vocab-dir-pill ${activeDir === 'jp_to_vn' ? 'active' : ''}" data-dir="jp_to_vn" onclick="pickVocabDockDirection('jp_to_vn', event, '${scope}')">Nhật➔Việt</button>
            <button type="button" class="dock-kmode-btn vocab-dir-pill ${activeDir === 'flashcard' ? 'active' : ''}" data-dir="flashcard" onclick="pickVocabDockDirection('flashcard', event, '${scope}')">Việt➔Nhật</button>
            <button type="button" class="dock-kmode-btn vocab-dir-pill ${activeDir === 'listening' ? 'active' : ''}" data-dir="listening" onclick="pickVocabDockDirection('listening', event, '${scope}')">🎧 Nghe</button>
        `;

    return `
        <div class="dock-kanji-mode-wrap top-mode-wrap" data-page="${pageId}" data-scope="${scope}">
            <div class="dock-kmode-switch top-dir-switch" role="tablist" aria-label="Chiều thẻ Flashcard">
                ${pillsHtml}
            </div>
        </div>
    `;
}

function renderSessionTopBar(activeId, iconChar, titleText, modeScope) {
    return `
        <div class="session-top-shell">
            <div class="session-page-header">
                <div class="sph-left">
                    <button type="button" class="sp-back-btn" onclick="navigateToPage('home')" title="Về Trang chủ">⬅ Trang chủ</button>
                    <div class="sph-title-block">
                        <div class="sph-emblem">${iconChar}</div>
                        <h2 class="sph-title">${titleText}</h2>
                    </div>
                </div>
                <div class="sph-right">
                    ${renderTopModeSwitcher(activeId, modeScope)}
                </div>
            </div>
        </div>
    `;
}

// --------------------------------------------------------------------------
// 4.3 TRANG TỪ VỰNG (#page-vocab): SIDEBAR TRÁI + STAGE ĐA DẠNG BÊN PHẢI
// --------------------------------------------------------------------------

function renderVocabPageHtml() {
    const stats = getAppDatasetStats();
    const vocabChapters = getVocabChaptersList();
    const numberCounters = getCounterGroupsByCategory('number');
    const timeCounters = getCounterGroupsByCategory('time');
    const n5Stages = VOCAB_STAGES_CONFIG.filter(s => s.level === 'N5');
    const n4Stages = VOCAB_STAGES_CONFIG.filter(s => s.level === 'N4');

    // 1. Thẻ bài học hình vuông 3 cột — trang trí tinh tế, ít chữ, chọn là glow (bỏ tick box)
    const lessonTilesHtml = vocabChapters.map(ch => {
        const wordCount = getChapterWordCount(ch);
        const numCode = ch.label.replace(/^Bài\s*/i, '');
        const isN4 = ch.stageId === 'stage_3';
        const shortTitle = ch.title.replace(/\s*\([^)]*\)\s*/g, '').trim();
        return `
            <div class="lesson-sq-tile vocab-lesson-card ${isN4 ? 'is-n4' : 'is-n5'}" id="card-${ch.id}" data-stage="${ch.stageId || ''}" onclick="toggleVocabChapterCard('${ch.id}', event)">
                <input type="checkbox" id="chk-${ch.id}" class="hidden-item-chk" onchange="updateSelectedCount()">
                <div class="lsq-watermark" aria-hidden="true">${escapeAppHtml(numCode)}</div>
                <div class="lsq-top">
                    <span class="lsq-badge">${escapeAppHtml(ch.label)}</span>
                    <span class="lsq-icon">${ch.icon}</span>
                </div>
                <div class="lsq-title">${escapeAppHtml(shortTitle)}</div>
                <div class="lsq-foot">
                    <span class="lsq-count">${wordCount} thẻ</span>
                    <div class="lnt-quick" onclick="event.stopPropagation()">
                        <button type="button" class="lnt-icon-btn" onclick="previewVocabChapter('${ch.id}', event)" title="Xem danh sách">👁️</button>
                        <button type="button" class="lnt-play-btn" onclick="studySingleVocabChapter('${ch.id}', event)" title="Học ngay">▶</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    // 2. Tự & Tha động từ -> Chia 2 cụm trực quan (Tha động từ & Tự động từ), chọn là glow
    const renderTdtCard = (g) => {
        const isChecked = selectedThaDongTuGroups.has(g.id);
        const isTu = g.verbType === 'tu';
        return `
            <div class="phrase-strip-card ${isChecked ? 'active' : ''}" id="tdt-card-${g.id}" onclick="toggleThaDongTuGroupItem('${g.id}', event)">
                <input type="checkbox" id="chk-tdt-${g.id}" class="hidden-item-chk" ${isChecked ? 'checked' : ''} onchange="onThaDongTuGroupCheckboxChange('${g.id}', this.checked)">
                <div class="psc-left">
                    <span class="psc-part-pill ${isTu ? 'is-tu' : ''}">${escapeAppHtml(g.label)}</span>
                    <div>
                        <div class="psc-title">${escapeAppHtml(g.title)}</div>
                        <div class="psc-count">${g.count} cụm</div>
                    </div>
                </div>
                <div class="psc-samples">
                    ${g.samples.map(s => `<span class="psc-jp-chip">${escapeAppHtml(s)}</span>`).join('')}
                </div>
                <div class="psc-actions" onclick="event.stopPropagation()">
                    <button type="button" class="lnt-icon-btn" onclick="previewThaDongTuGroup('${g.id}', event)" title="Xem danh sách">👁️</button>
                    <button type="button" class="lnt-play-btn" onclick="studySingleThaDongTuGroup('${g.id}', event)" title="Học ngay">▶</button>
                </div>
            </div>
        `;
    };
    const thaGroups = THA_DONG_TU_GROUPS_CONFIG.filter(g => g.verbType !== 'tu');
    const tuGroups = THA_DONG_TU_GROUPS_CONFIG.filter(g => g.verbType === 'tu');
    const thaTotalCount = thaGroups.reduce((sum, g) => sum + g.count, 0);
    const tuTotalCount = tuGroups.reduce((sum, g) => sum + g.count, 0);
    const tdtStripsHtml = `
        <div class="phrase-group-head">
            <div class="pgh-title">
                <span>Tha động từ</span>
                <span class="pgh-jp">他動詞</span>
                <span class="pgh-count">${thaTotalCount} cụm</span>
            </div>
            <button type="button" class="mini-pill-btn pgh-btn" onclick="toggleThaDongTuByType('tha')">✓ Chọn Tha ĐT</button>
        </div>
        ${thaGroups.map(renderTdtCard).join('')}
        ${tuGroups.length > 0 ? `
        <div class="phrase-group-head is-tu">
            <div class="pgh-title">
                <span>Tự động từ</span>
                <span class="pgh-jp">自動詞</span>
                <span class="pgh-count">${tuTotalCount} cụm</span>
            </div>
            <button type="button" class="mini-pill-btn pgh-btn" onclick="toggleThaDongTuByType('tu')">✓ Chọn Tự ĐT</button>
        </div>
        ${tuGroups.map(renderTdtCard).join('')}
        ` : ''}
    `;

    // 2B. Khác (Phó từ & Từ vựng quen thuộc) -> Dải ngang trực quan đồng bộ với Tha động từ
    const khacStripsHtml = (typeof KHAC_GROUPS_CONFIG !== 'undefined' ? KHAC_GROUPS_CONFIG : []).map(g => {
        const isChecked = typeof selectedKhacGroups !== 'undefined' && selectedKhacGroups.has(g.id);
        return `
            <div class="phrase-strip-card ${isChecked ? 'active' : ''}" id="khac-card-${g.id}" onclick="toggleKhacGroupItem('${g.id}', event)">
                <input type="checkbox" id="chk-khac-${g.id}" class="hidden-item-chk" ${isChecked ? 'checked' : ''} onchange="onKhacGroupCheckboxChange('${g.id}', this.checked)">
                <div class="psc-left">
                    <span class="psc-part-pill">${escapeAppHtml(g.label)}</span>
                    <div>
                        <div class="psc-title">${escapeAppHtml(g.title)}</div>
                        <div class="psc-count">${g.count} từ</div>
                    </div>
                </div>
                <div class="psc-samples">
                    ${g.samples.map(s => `<span class="psc-jp-chip">${escapeAppHtml(s)}</span>`).join('')}
                </div>
                <div class="psc-actions" onclick="event.stopPropagation()">
                    <button type="button" class="lnt-icon-btn" onclick="previewKhacGroup('${g.id}', event)" title="Xem danh sách">👁️</button>
                    <button type="button" class="lnt-play-btn" onclick="studySingleKhacGroup('${g.id}', event)" title="Học ngay">▶</button>
                </div>
            </div>
        `;
    }).join('');

    // 3. Số đếm & Thời gian -> Showcase Tiles, chọn là glow (bỏ tick box)
    const renderCounterShowcaseTiles = (groups) => groups.map(g => {
        const isChecked = selectedCounterGroups.has(g.id);
        return `
            <div class="counter-show-tile ${isChecked ? 'active' : ''}" id="dem-card-${g.id}" onclick="toggleCounterGroupItem('${g.id}', event)">
                <input type="checkbox" id="chk-dem-${g.id}" class="hidden-item-chk" ${isChecked ? 'checked' : ''} onchange="onCounterGroupCheckboxChange('${g.id}', this.checked)">
                <div class="cst-top">
                    <div class="cst-head">
                        <span class="cst-icon">${g.icon}</span>
                        <span class="cst-title">${escapeAppHtml(g.label)}</span>
                    </div>
                </div>
                <div class="cst-samples">
                    ${g.samples.map(s => `<span class="cst-jp-pill">${escapeAppHtml(s)}</span>`).join('')}
                </div>
                <div class="cst-foot" onclick="event.stopPropagation()">
                    <button type="button" class="lnt-icon-btn" onclick="previewCounterGroup('${g.id}', event)" title="Xem mẫu">👁️</button>
                    <button type="button" class="cst-start-pill" onclick="studySingleCounterGroup('${g.id}', event)">▶ Luyện ngay</button>
                </div>
            </div>
        `;
    }).join('');

    return `
        <section class="session-page" id="page-vocab" style="display: none;">
            ${renderSessionTopBar('vocab', '語', 'Từ Vựng', 'vocab')}

            <div class="ws-layout">
                <!-- Sidebar trái phân cấp N5 / N4 / Chuyên đề nổi bật, không tick box -->
                <aside class="ws-sidebar">
                    <div class="ws-nav-item ws-nav-all ${activeVocabCategory === 'all' ? 'active' : ''}" id="vocab-cat-card-all" onclick="switchVocabCategory('all')">
                        <span class="ws-nav-icon">📚</span>
                        <span class="ws-nav-label">Tất cả bài</span>
                        <span class="ws-nav-count">${stats.vocabChaptersCount}</span>
                    </div>

                    <div class="ws-tier-block tier-n5">
                        <div class="ws-tier-head">
                            <span class="ws-tier-pill pill-n5">N5</span>
                            <span class="ws-tier-range">Bài 1–24</span>
                        </div>
                        <div class="ws-nav-group">
                            ${n5Stages.map(stage => `
                                <div class="ws-nav-item ${activeVocabCategory === stage.id ? 'active' : ''}" id="vocab-cat-card-${stage.id}" onclick="switchVocabCategory('${stage.id}')">
                                    <span class="ws-nav-icon">${stage.icon}</span>
                                    <span class="ws-nav-label">${escapeAppHtml(stage.shortLabel || stage.badge)}</span>
                                    <span class="ws-nav-count" id="stage-status-${stage.id}">${stage.chapterIds.length}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <div class="ws-tier-block tier-n4">
                        <div class="ws-tier-head">
                            <span class="ws-tier-pill pill-n4">N4</span>
                            <span class="ws-tier-range">Bài 25–29</span>
                        </div>
                        <div class="ws-nav-group">
                            ${n4Stages.map(stage => `
                                <div class="ws-nav-item is-n4-item ${activeVocabCategory === stage.id ? 'active' : ''}" id="vocab-cat-card-${stage.id}" onclick="switchVocabCategory('${stage.id}')">
                                    <span class="ws-nav-icon">${stage.icon}</span>
                                    <span class="ws-nav-label">${escapeAppHtml(stage.shortLabel || stage.badge)}</span>
                                    <span class="ws-nav-count" id="stage-status-${stage.id}">${stage.chapterIds.length}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <div class="ws-tier-block tier-topic">
                        <div class="ws-tier-head">
                            <span class="ws-tier-pill pill-topic">Chuyên đề</span>
                        </div>
                        <div class="ws-nav-group">
                            <div class="ws-nav-item ${activeVocabCategory === 'thadongtu' ? 'active' : ''}" id="vocab-cat-card-thadongtu" onclick="switchVocabCategory('thadongtu')">
                                <span class="ws-nav-icon">🔄</span>
                                <span class="ws-nav-label">Tự &amp; Tha ĐT</span>
                                <span class="ws-nav-count" id="vocab-status-thadongtu">${stats.tdtPartsCount}</span>
                            </div>
                            <div class="ws-nav-item ${activeVocabCategory === 'sodem' ? 'active' : ''}" id="vocab-cat-card-sodem" onclick="switchVocabCategory('sodem')">
                                <span class="ws-nav-icon">🔢</span>
                                <span class="ws-nav-label">Số đếm</span>
                                <span class="ws-nav-count" id="vocab-status-sodem">${numberCounters.length}</span>
                            </div>
                            <div class="ws-nav-item ${activeVocabCategory === 'thoigian' ? 'active' : ''}" id="vocab-cat-card-thoigian" onclick="switchVocabCategory('thoigian')">
                                <span class="ws-nav-icon">⏰</span>
                                <span class="ws-nav-label">Thời gian</span>
                                <span class="ws-nav-count" id="vocab-status-thoigian">${timeCounters.length}</span>
                            </div>
                            <div class="ws-nav-item ${activeVocabCategory === 'khac' ? 'active' : ''}" id="vocab-cat-card-khac" onclick="switchVocabCategory('khac')">
                                <span class="ws-nav-icon">✨</span>
                                <span class="ws-nav-label">Khác</span>
                                <span class="ws-nav-count" id="vocab-status-khac">${stats.khacPartsCount}</span>
                            </div>
                        </div>
                    </div>
                </aside>

                <!-- Nội dung bên phải -->
                <div class="ws-stage">
                    <!-- Panel Bài học 3 cột hình vuông -->
                    <div class="ws-stage-panel" id="vocab-panel-lessons">
                        <div class="ws-stage-bar">
                            <h3 class="ws-stage-title" id="vocab-stage-panel-title">Bài 01 – 12 <span class="ws-jp-sub">N5</span></h3>
                            <div class="ws-stage-actions">
                                <button type="button" class="mini-pill-btn" onclick="selectCurrentVocabLessonGroup(true)">✓ Chọn nhóm</button>
                                <button type="button" class="mini-pill-btn" onclick="selectCurrentVocabLessonGroup(false)">✕ Bỏ chọn</button>
                            </div>
                        </div>
                        <div class="lesson-sq-grid" id="chapter-options">
                            ${lessonTilesHtml}
                        </div>
                    </div>

                    <!-- Panel Tự & Tha động từ -->
                    <div class="ws-stage-panel" id="vocab-panel-thadongtu" style="display: none;">
                        <div class="ws-stage-bar">
                            <h3 class="ws-stage-title">Tự &amp; Tha Động Từ <span class="ws-jp-sub">自動詞・他動詞</span></h3>
                            <div class="ws-stage-actions">
                                <button type="button" class="mini-pill-btn" onclick="toggleEntireThaDongTuSession(true)">✓ Chọn cả ${stats.tdtPartsCount}</button>
                                <button type="button" class="mini-pill-btn" onclick="toggleEntireThaDongTuSession(false)">✕ Bỏ chọn</button>
                            </div>
                        </div>
                        <div class="phrase-strip-list">
                            ${tdtStripsHtml}
                        </div>
                    </div>

                    <!-- Panel Số đếm -->
                    <div class="ws-stage-panel" id="vocab-panel-sodem" style="display: none;">
                        <div class="ws-stage-bar">
                            <h3 class="ws-stage-title">Số Đếm</h3>
                            <div class="ws-stage-actions">
                                <button type="button" class="mini-pill-btn" onclick="toggleCounterCategory('number', true)">✓ Chọn cả ${numberCounters.length}</button>
                                <button type="button" class="mini-pill-btn" onclick="toggleCounterCategory('number', false)">✕ Bỏ chọn</button>
                            </div>
                        </div>
                        <div class="counter-show-grid counter-grid-2">
                            ${renderCounterShowcaseTiles(numberCounters)}
                        </div>
                    </div>

                    <!-- Panel Thời gian -->
                    <div class="ws-stage-panel" id="vocab-panel-thoigian" style="display: none;">
                        <div class="ws-stage-bar">
                            <h3 class="ws-stage-title">Thời Gian</h3>
                            <div class="ws-stage-actions">
                                <button type="button" class="mini-pill-btn" onclick="toggleCounterCategory('time', true)">✓ Chọn cả ${timeCounters.length}</button>
                                <button type="button" class="mini-pill-btn" onclick="toggleCounterCategory('time', false)">✕ Bỏ chọn</button>
                            </div>
                        </div>
                        <div class="counter-show-grid counter-grid-3">
                            ${renderCounterShowcaseTiles(timeCounters)}
                        </div>
                    </div>

                    <!-- Panel Khác (Phó từ & Từ vựng quen thuộc) -->
                    <div class="ws-stage-panel" id="vocab-panel-khac" style="display: none;">
                        <div class="ws-stage-bar">
                            <h3 class="ws-stage-title">Khác <span class="ws-jp-sub">${stats.khacWords} từ</span></h3>
                            <div class="ws-stage-actions">
                                <button type="button" class="mini-pill-btn" onclick="toggleEntireKhacSession(true)">${stats.khacPartsCount > 1 ? `✓ Chọn cả ${stats.khacPartsCount}` : '✓ Chọn tất cả'}</button>
                                <button type="button" class="mini-pill-btn" onclick="toggleEntireKhacSession(false)">✕ Bỏ chọn</button>
                            </div>
                        </div>
                        <div class="phrase-strip-list">
                            ${khacStripsHtml}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;
}

// --------------------------------------------------------------------------
// 4.4 TRANG KANJI (#page-kanji): SIDEBAR TRÁI + 3 KIỂU HIỂN THỊ TRỰC QUAN
// --------------------------------------------------------------------------

function renderKanjiPageHtml() {
    const stats = getAppDatasetStats();

    // 1. Kanji Trang N5 & N4 -> Thẻ Calligraphy 2x2 trực quan, chọn là glow (bỏ tick box)
    const renderKanjiSheetTiles = (part) => part.pagesConfig.map(p => {
        const isChecked = part.selectedPages.has(p.id);
        return `
            <div class="kanji-sheet-tile ${isChecked ? 'active' : ''}" id="home-kpc-${p.id}" onclick="toggleHomeKanjiPage('${part.id}', '${p.id}', event)">
                <input type="checkbox" id="chk-home-kpc-${p.id}" class="hidden-item-chk" ${isChecked ? 'checked' : ''} onchange="onHomeKanjiPageChange('${part.id}', '${p.id}', this.checked)">
                <div class="kst-glyph-grid">
                    ${p.samples.slice(0, 4).map(ch => `<span>${escapeAppHtml(ch)}</span>`).join('')}
                </div>
                <div class="kst-info">
                    <div class="kst-top-row">
                        <span class="kst-label">${escapeAppHtml(p.label)}</span>
                    </div>
                    <div class="kst-count">${p.count} chữ</div>
                    <div class="kst-actions" onclick="event.stopPropagation()">
                        <button type="button" class="lnt-icon-btn" onclick="previewHomeKanjiPage('${part.id}', '${p.id}', event)" title="Xem chữ">👁️</button>
                        <button type="button" class="lnt-play-btn" onclick="studySingleKanjiPage('${p.id}', event, '${part.id}')" title="Học ngay">▶</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    // 2. Kanji Theo Từ Vựng -> Lưới thẻ vuông 3 cột đồng bộ với Từ Vựng, chọn là glow (bỏ tick box)
    const kanjiLessonRowsHtml = (typeof KANJI_LESSONS_CONFIG !== 'undefined' ? KANJI_LESSONS_CONFIG : []).map(l => {
        const isChecked = typeof selectedKanjiLessons !== 'undefined' && selectedKanjiLessons.has(l.id);
        const numCode = l.label.replace(/^Bài\s*/i, '').replace(/\s*[•·]\s*/g, '·');
        const isN4 = parseInt(l.lesson, 10) >= 25;
        return `
            <div class="lesson-sq-tile kanji-lesson-sq ${isN4 ? 'is-n4' : 'is-n5'} ${isChecked ? 'active' : ''}" id="home-klc-${l.id}" onclick="toggleHomeKanjiLesson('${l.id}', event)">
                <input type="checkbox" id="chk-home-klc-${l.id}" class="hidden-item-chk" ${isChecked ? 'checked' : ''} onchange="onHomeKanjiLessonChange('${l.id}', this.checked)">
                <div class="lsq-watermark" aria-hidden="true">${escapeAppHtml(numCode.length > 4 ? numCode.split('·')[0] : numCode)}</div>
                <div class="lsq-top">
                    <span class="lsq-badge">${escapeAppHtml(l.label)}</span>
                    <span class="lsq-count">${l.count} từ</span>
                </div>
                <div class="klsq-samples">
                    ${l.samples.slice(0, 4).map(s => `<span class="klsq-chip">${escapeAppHtml(s)}</span>`).join('')}
                </div>
                <div class="lsq-foot">
                    <span class="klsq-sub" title="${escapeAppHtml(l.title)}">${escapeAppHtml(l.title)}</span>
                    <div class="lnt-quick" onclick="event.stopPropagation()">
                        <button type="button" class="lnt-icon-btn" onclick="previewHomeKanjiLesson('${l.id}', event)" title="Xem từ">👁️</button>
                        <button type="button" class="lnt-play-btn" onclick="studySingleKanjiLesson('${l.id}', event)" title="Học ngay">▶</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    return `
        <section class="session-page" id="page-kanji" style="display: none;">
            ${renderSessionTopBar('kanji', '漢', 'Kanji', 'kanji')}

            <div class="ws-layout">
                <aside class="ws-sidebar">
                    <div class="ws-tier-block tier-n5">
                        <div class="ws-tier-head">
                            <span class="ws-tier-pill pill-n5">Theo trang</span>
                        </div>
                        <div class="ws-nav-group">
                            <div class="ws-nav-item ${activeKanjiCategory === 'n5' ? 'active' : ''}" id="kanji-cat-card-n5" onclick="switchKanjiCategory('n5')">
                                <span class="ws-nav-icon">🈁</span>
                                <span class="ws-nav-label">Kanji N5</span>
                                <span class="ws-nav-count" id="kanji-status-n5">${stats.n5PagesCount}</span>
                            </div>
                            <div class="ws-nav-item is-n4-item ${activeKanjiCategory === 'n4' ? 'active' : ''}" id="kanji-cat-card-n4" onclick="switchKanjiCategory('n4')">
                                <span class="ws-nav-icon">🈯</span>
                                <span class="ws-nav-label">Kanji N4</span>
                                <span class="ws-nav-count" id="kanji-status-n4">${stats.n4PagesCount}</span>
                            </div>
                        </div>
                    </div>

                    <div class="ws-tier-block tier-topic">
                        <div class="ws-tier-head">
                            <span class="ws-tier-pill pill-topic">Phân loại</span>
                        </div>
                        <div class="ws-nav-group">
                            <div class="ws-nav-item ${activeKanjiCategory === 'lessons' ? 'active' : ''}" id="kanji-cat-card-lessons" onclick="switchKanjiCategory('lessons')">
                                <span class="ws-nav-icon">📗</span>
                                <span class="ws-nav-label">Kanji Từ vựng</span>
                                <span class="ws-nav-count" id="kanji-status-lessons">${stats.kanjiLessonsCount}</span>
                            </div>
                            <div class="ws-nav-item ${activeKanjiCategory === 'radicals' ? 'active' : ''}" id="kanji-cat-card-radicals" onclick="switchKanjiCategory('radicals')">
                                <span class="ws-nav-icon">🧩</span>
                                <span class="ws-nav-label">Theo Bộ thủ</span>
                                <span class="ws-nav-count" id="kanji-status-radicals">${stats.distinctKangxiRadicals}</span>
                            </div>
                        </div>
                    </div>
                </aside>

                <div class="ws-stage">
                    <!-- Panel Trang N5 -->
                    <div class="ws-stage-panel" id="kanji-panel-n5">
                        <div class="ws-stage-bar">
                            <h3 class="ws-stage-title">Kanji Trang N5 <span class="ws-jp-sub">HT400 • ${stats.n5Chars} chữ</span></h3>
                            <div class="ws-stage-actions">
                                <button type="button" class="mini-pill-btn" onclick="toggleHomeKanjiPartAllPages('kanji', true)">✓ Chọn cả ${stats.n5PagesCount}</button>
                                <button type="button" class="mini-pill-btn" onclick="toggleHomeKanjiPartAllPages('kanji', false)">✕ Bỏ chọn</button>
                            </div>
                        </div>
                        <div class="kanji-sheet-grid">
                            ${renderKanjiSheetTiles(KANJI_PARTS_CONFIG[0])}
                        </div>
                    </div>

                    <!-- Panel Trang N4 -->
                    <div class="ws-stage-panel" id="kanji-panel-n4" style="display: none;">
                        <div class="ws-stage-bar">
                            <h3 class="ws-stage-title">Kanji Trang N4 <span class="ws-jp-sub ws-sub-n4">HT800 • ${stats.n4Chars} chữ</span></h3>
                            <div class="ws-stage-actions">
                                <button type="button" class="mini-pill-btn" onclick="toggleHomeKanjiPartAllPages('kanji800', true)">✓ Chọn cả ${stats.n4PagesCount}</button>
                                <button type="button" class="mini-pill-btn" onclick="toggleHomeKanjiPartAllPages('kanji800', false)">✕ Bỏ chọn</button>
                            </div>
                        </div>
                        <div class="kanji-sheet-grid">
                            ${renderKanjiSheetTiles(KANJI_PARTS_CONFIG[1])}
                        </div>
                    </div>

                    <!-- Panel Kanji Theo Từ Vựng -->
                    <div class="ws-stage-panel" id="kanji-panel-lessons" style="display: none;">
                        <div class="ws-stage-bar">
                            <h3 class="ws-stage-title">Kanji Theo Từ Vựng <span class="ws-jp-sub">${stats.kanjiLessonWords} từ</span></h3>
                            <div class="ws-stage-actions">
                                <button type="button" class="mini-pill-btn" onclick="toggleAllHomeKanjiLessons(true)">✓ Chọn cả ${stats.kanjiLessonsCount}</button>
                                <button type="button" class="mini-pill-btn" onclick="toggleAllHomeKanjiLessons(false)">✕ Bỏ chọn</button>
                            </div>
                        </div>
                        <div class="lesson-sq-grid" id="home-kanji-lessons-grid">
                            ${kanjiLessonRowsHtml}
                        </div>
                    </div>

                    <!-- Panel Kanji Theo Bộ Thủ (Matrix nhỏ gọn, nhìn mặt bộ là biết ngay) -->
                    <div class="ws-stage-panel" id="kanji-panel-radicals" style="display: none;">
                        <div class="ws-stage-bar">
                            <h3 class="ws-stage-title">Theo Bộ Thủ <span class="ws-jp-sub">${stats.distinctKangxiRadicals} bộ Khang Hi</span></h3>
                            <div class="ws-stage-actions">
                                <div class="rad-inline-search">
                                    <input type="text" id="home-radical-search" placeholder="Lọc bộ (lực, thủy, 力...)" oninput="renderHomeRadicalCards()" autocomplete="off">
                                </div>
                                <button type="button" class="mini-pill-btn" onclick="selectHomeVisibleRadicals(true)">✓ Chọn lọc</button>
                                <button type="button" class="mini-pill-btn" onclick="selectHomeVisibleRadicals(false)">✕ Bỏ chọn</button>
                            </div>
                        </div>

                        <div class="rad-filter-row">
                            <div class="cfb-group">
                                <button type="button" class="cfb-pill active" id="home-rad-lvl-all" onclick="setHomeRadicalLevel('all')">Tất cả</button>
                                <button type="button" class="cfb-pill" id="home-rad-lvl-N5" onclick="setHomeRadicalLevel('N5')">N5</button>
                                <button type="button" class="cfb-pill" id="home-rad-lvl-N4" onclick="setHomeRadicalLevel('N4')">N4</button>
                            </div>
                            <div class="cfb-group">
                                <button type="button" class="cfb-pill active" data-home-stroke="all" onclick="setHomeRadicalStroke('all')">Mọi nét</button>
                                <button type="button" class="cfb-pill" data-home-stroke="1-2" onclick="setHomeRadicalStroke('1-2')">1–2</button>
                                <button type="button" class="cfb-pill" data-home-stroke="3" onclick="setHomeRadicalStroke('3')">3</button>
                                <button type="button" class="cfb-pill" data-home-stroke="4" onclick="setHomeRadicalStroke('4')">4</button>
                                <button type="button" class="cfb-pill" data-home-stroke="5-6" onclick="setHomeRadicalStroke('5-6')">5–6</button>
                                <button type="button" class="cfb-pill" data-home-stroke="7-9" onclick="setHomeRadicalStroke('7-9')">7–9</button>
                                <button type="button" class="cfb-pill" data-home-stroke="10+" onclick="setHomeRadicalStroke('10+')">10+</button>
                            </div>
                        </div>

                        <div class="radical-matrix-grid" id="home-radicals-grid"></div>
                    </div>
                </div>
            </div>
        </section>
    `;
}

// --------------------------------------------------------------------------
// 4.5 TRANG KATAKANA (#page-katakana): BENTO CHỦ ĐỀ SẠCH GỌN
// --------------------------------------------------------------------------

function renderKatakanaPageHtml() {
    const stats = getAppDatasetStats();

    const cardsHtml = KATA_GROUPS_CONFIG.map(g => {
        const isChecked = selectedKataGroups.has(g.id);
        return `
            <div class="kata-bento-tile ${isChecked ? 'active' : ''}" id="kata-card-${g.id}" onclick="toggleKataGroupItem('${g.id}', event)">
                <input type="checkbox" id="chk-kata-${g.id}" class="hidden-item-chk" ${isChecked ? 'checked' : ''} onchange="onKataGroupCheckboxChange('${g.id}', this.checked)">
                <div class="kbt-top">
                    <div class="kbt-head">
                        <span class="kbt-icon">${g.icon}</span>
                        <div>
                            <div class="kbt-title">${escapeAppHtml(g.title)}</div>
                            <div class="kbt-count">${g.count} từ</div>
                        </div>
                    </div>
                </div>
                <div class="kbt-samples">
                    ${g.samples.map(s => `<span class="kbt-jp-chip">${escapeAppHtml(s)}</span>`).join('')}
                </div>
                <div class="kbt-foot" onclick="event.stopPropagation()">
                    <button type="button" class="lnt-icon-btn" onclick="previewKataGroup('${g.id}', event)" title="Xem từ">👁️</button>
                    <button type="button" class="cst-start-pill" onclick="studySingleKataGroup('${g.id}', event)">▶ Học ngay</button>
                </div>
            </div>
        `;
    }).join('');

    return `
        <section class="session-page" id="page-katakana" style="display: none;">
            ${renderSessionTopBar('katakana', 'カ', 'Katakana', 'katakana')}

            <div class="ws-stage">
                <div class="ws-stage-bar">
                    <h3 class="ws-stage-title">Chủ đề Katakana <span class="ws-jp-sub">${stats.kataWords} từ</span></h3>
                    <div class="ws-stage-actions">
                        <button type="button" class="mini-pill-btn" onclick="toggleEntireKataSession(true)">✓ Chọn cả ${stats.kataTopics}</button>
                        <button type="button" class="mini-pill-btn" onclick="toggleEntireKataSession(false)">✕ Bỏ chọn</button>
                    </div>
                </div>
                <div class="kata-bento-grid" id="kata-topics-grid">
                    ${cardsHtml}
                </div>
            </div>
        </section>
    `;
}

// ==========================================================================
// 5. CHẾ ĐỘ HỌC KANJI KIỂU FLASHCARD TỪ ĐIỂN & LIÊN KẾT THÀNH PHẦN / BỘ THỦ
// ==========================================================================

function extractKanjiCharsFromText(str) {
    if (!str) return [];
    const matches = String(str).match(/[\u4E00-\u9FFF\u3400-\u4DBF]/g) || [];
    return Array.from(new Set(matches));
}

function buildKanjiDictCardFromChar(char, fallbackLabel = '') {
    const catalog = typeof getUnifiedKanjiCatalog === 'function' ? getUnifiedKanjiCatalog() : [];
    const found = catalog.find(it => it.char === char) || null;
    const radObj = typeof KANJI_RADICALS_CONFIG !== 'undefined'
        ? KANJI_RADICALS_CONFIG.find(r => r.char === char)
        : null;
    const tags = typeof getKanjiRadicalTagInfo === 'function' ? getKanjiRadicalTagInfo(char) : null;
    const parsedFallback = typeof parseKanjiLabel === 'function' ? parseKanjiLabel(fallbackLabel) : { hanViet: fallbackLabel, meaning: '' };

    return {
        kind: 'single',
        key: char,
        char,
        hanViet: (found && found.hanViet) || (radObj && radObj.hanViet) || parsedFallback.hanViet || char,
        meaning: (found && found.meaning) || (radObj && radObj.meaning) || parsedFallback.meaning || '',
        level: (found && found.level) || '',
        pages: (found && found.pages) ? found.pages : [],
        primaryRadical: (tags && tags.primaryRadical) || (found && found.primaryRadical) || (radObj ? radObj.name : ''),
        radicals: (tags && tags.radicals) || (found && found.radicals) || (radObj ? [radObj.name] : []),
        speakText: char
    };
}

function openKanjiDictionarySession(vocabMap, sessionTitle, opts = {}) {
    const rawEntries = vocabMap ? Object.entries(vocabMap) : [];
    if (rawEntries.length === 0) {
        alert('Không có dữ liệu trong lựa chọn hiện tại!');
        return;
    }

    const lessonKeySet = opts.lessonKeys instanceof Set ? opts.lessonKeys : new Set();
    const isAllKanjiLesson = !!opts.isKanjiLesson;
    const isKatakanaSession = !!(opts.isKatakana || currentPage === 'katakana' || /\bKatakana\b/i.test(sessionTitle || ''));
    const kataKeySet = new Set();
    if (!isKatakanaSession && typeof KATA_GROUPS_CONFIG !== 'undefined' && Array.isArray(KATA_GROUPS_CONFIG)) {
        KATA_GROUPS_CONFIG.forEach(g => {
            const d = typeof g.getData === 'function' ? g.getData() : null;
            if (d) Object.keys(d).forEach(kk => kataKeySet.add(kk));
        });
    }

    const entries = [];
    for (let i = 0; i < rawEntries.length; i++) {
        const [k, valRaw] = rawEntries[i];
        const val = String(valRaw || '').trim();
        const isLessonEntry = isAllKanjiLesson || lessonKeySet.has(k);

        if (isLessonEntry) {
            const meta = typeof KANJI_LESSON_META !== 'undefined' ? KANJI_LESSON_META[k] : null;
            const kanjiChars = extractKanjiCharsFromText(k);
            entries.push({
                kind: 'word',
                key: k,
                word: k,
                reading: val !== k ? val : '',
                hanViet: meta ? meta.hanViet : '',
                meaning: meta ? meta.nghia : val,
                kanjiChars,
                activeCharIdx: 0,
                speakText: val || k
            });
            continue;
        }

        // Chữ Kanji đơn / bộ thủ đơn (Trang N5, Trang N4, Theo Bộ thủ)
        const isSingleGlyph = Array.from(val).length === 1 || val === '~阝' || val === '阝~';
        if (isSingleGlyph) {
            entries.push(buildKanjiDictCardFromChar(val, k));
            continue;
        }

        // Từ vựng theo bài / Katakana / Tha động từ (tự gộp cụm từ đi kèm làm ví dụ)
        const isPhrase = /\(cụm từ\)/i.test(k);
        if (isPhrase && entries.length > 0 && entries[entries.length - 1].kind === 'vocab') {
            const prev = entries[entries.length - 1];
            const cleanTerm = (prev.word || '').replace(/^[～~]+|[～~]+$/g, '');
            const cleanRead = (prev.reading || '').replace(/^[～~]+|[～~]+$/g, '');
            const tokens = [cleanTerm, cleanRead].filter(t => t && t.length >= 2);
            if (tokens.some(tok => val.includes(tok))) {
                const exVi = k
                    .replace(/\s*\(cụm từ\)\s*/gi, ' ')
                    .replace(/\s*\[[^\]]+\]\s*/g, ' ')
                    .replace(/\s{2,}/g, ' ')
                    .trim();
                prev.examples.push({ jp: val, vi: exVi });
                continue;
            }
        }

        const inlineEx = typeof extractInlineExampleFromVn === 'function'
            ? extractInlineExampleFromVn(k)
            : { cleanVn: k, exampleJp: '' };
        const parsedTag = typeof extractGrammarTagFromVn === 'function'
            ? extractGrammarTagFromVn(inlineEx.cleanVn)
            : { text: inlineEx.cleanVn, tag: '' };
        const splitJp = typeof splitJpTermAndReading === 'function'
            ? splitJpTermAndReading(val)
            : { term: val, reading: '' };

        const meaningClean = parsedTag.text.replace(/\s*\(cụm từ\)\s*/gi, '').trim() || k;
        const isKatakanaEntry = isKatakanaSession || kataKeySet.has(k);
        const kanjiChars = isKatakanaEntry ? [] : extractKanjiCharsFromText(splitJp.term);
        entries.push({
            kind: 'vocab',
            key: k,
            word: splitJp.term,
            reading: splitJp.reading,
            hanViet: (!isKatakanaEntry && typeof resolveVocabHanViet === 'function') ? resolveVocabHanViet(splitJp.term) : '',
            tag: parsedTag.tag || '',
            meaning: meaningClean,
            examples: inlineEx.exampleJp ? [{ jp: inlineEx.exampleJp, vi: '' }] : [],
            kanjiChars,
            activeCharIdx: 0,
            speakText: val
        });
    }

    kanjiDictState = {
        active: true,
        sessionTitle: sessionTitle || 'Chế độ Từ điển',
        entries: entries.slice(),
        originalEntries: entries.slice(),
        index: 0,
        isShuffled: false,
        starredKeys: new Set(),
        inspectStack: [],
        searchQuery: ''
    };

    const menuEl = document.getElementById('menu');
    const flashcardEl = document.getElementById('flashcard');
    const dictView = document.getElementById('kanji-dict-view');
    if (menuEl) menuEl.style.display = 'none';
    if (flashcardEl) flashcardEl.style.display = 'none';
    if (dictView) dictView.style.display = 'flex';
    syncHomeBackdropState();

    renderKanjiDictionaryCard();
    window.scrollTo({ top: 0, behavior: 'instant' });
}

function getKanjiDictFilteredIndices() {
    const queryRaw = (kanjiDictState.searchQuery || '').trim();
    if (!queryRaw) {
        return kanjiDictState.entries.map((_, i) => i);
    }

    const qLower = queryRaw.toLowerCase();
    const qNorm = removeVnTonesApp(queryRaw);
    const qHiraRaw = typeof katakanaToHiragana === 'function' ? katakanaToHiragana(queryRaw) : queryRaw;
    const isAsciiAlpha = /^[a-zA-Z\s'-]+$/.test(queryRaw);
    const qFromRomaji = (isAsciiAlpha && typeof romajiToHiragana === 'function')
        ? romajiToHiragana(qLower.replace(/\s+/g, ''))
        : '';

    const matched = [];
    for (let i = 0; i < kanjiDictState.entries.length; i++) {
        const ent = kanjiDictState.entries[i];
        const parts = [];
        if (ent.char) parts.push(ent.char);
        if (ent.word) parts.push(ent.word);
        if (ent.reading) parts.push(ent.reading);
        if (ent.hanViet) parts.push(ent.hanViet);
        if (ent.meaning) parts.push(ent.meaning);
        if (ent.tag) parts.push(ent.tag);
        if (ent.primaryRadical) parts.push(ent.primaryRadical);
        if (Array.isArray(ent.radicals) && ent.radicals.length) parts.push(ent.radicals.join(' '));
        if (Array.isArray(ent.examples) && ent.examples.length) {
            ent.examples.forEach(ex => {
                if (ex.jp) parts.push(ex.jp);
                if (ex.vi) parts.push(ex.vi);
            });
        }
        const hayRaw = parts.join(' ');
        const hayLower = hayRaw.toLowerCase();
        const hayNorm = removeVnTonesApp(hayRaw);
        const hayHira = typeof katakanaToHiragana === 'function' ? katakanaToHiragana(hayRaw) : hayRaw;

        if (
            hayRaw.includes(queryRaw) ||
            hayLower.includes(qLower) ||
            (qNorm && hayNorm.includes(qNorm)) ||
            (qHiraRaw && hayHira.includes(qHiraRaw)) ||
            (qFromRomaji && qFromRomaji.length >= 1 && hayHira.includes(qFromRomaji))
        ) {
            matched.push(i);
        }
    }
    return matched;
}

function getKanjiDictGlobalMatches(queryRaw, excludeChars, limit = 10) {
    const q = (queryRaw || '').trim();
    if (!q || typeof getUnifiedKanjiCatalog !== 'function') return [];

    const qLower = q.toLowerCase();
    const qNorm = removeVnTonesApp(q);
    const catalog = getUnifiedKanjiCatalog();
    const scored = [];

    for (let i = 0; i < catalog.length; i++) {
        const it = catalog[i];
        if (!it || !it.char || excludeChars.has(it.char)) continue;
        const hvNorm = removeVnTonesApp(it.hanViet || '');
        const meanNorm = removeVnTonesApp(it.meaning || '');
        const radNorm = removeVnTonesApp((it.radicals || []).join(' '));
        let score = 0;
        if (it.char === q) score = 100;
        else if (hvNorm === qNorm) score = 90;
        else if (meanNorm === qNorm) score = 85;
        else if (hvNorm.startsWith(qNorm) || meanNorm.startsWith(qNorm)) score = 70;
        else if (hvNorm.includes(qNorm) || meanNorm.includes(qNorm) || (it.hanViet || '').toLowerCase().includes(qLower) || (it.meaning || '').toLowerCase().includes(qLower)) score = 50;
        else if (qNorm.length >= 2 && radNorm.includes(qNorm)) score = 30;
        if (score > 0) scored.push({ item: it, score });
    }

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, limit).map(s => s.item);
}

function renderKanjiDictTocListHtml() {
    const queryRaw = (kanjiDictState.searchQuery || '').trim();
    const filteredIndices = getKanjiDictFilteredIndices();
    const total = kanjiDictState.entries.length;

    const matchedChars = new Set();
    let html = filteredIndices.map(idx => {
        const ent = kanjiDictState.entries[idx];
        const isCurrent = (idx === kanjiDictState.index && kanjiDictState.inspectStack.length === 0);
        const isEntStarred = kanjiDictState.starredKeys.has(ent.key);
        const primaryText = ent.kind === 'single' ? ent.char : ent.word;
        if (ent.kind === 'single' && ent.char) matchedChars.add(ent.char);
        const subText = ent.kind === 'single'
            ? (ent.hanViet || ent.meaning || '')
            : (ent.meaning || ent.hanViet || '');
        return `
            <button type="button" class="kd-toc-item ${isCurrent ? 'active' : ''}" data-toc-idx="${idx}" onclick="kanjiDictJumpTo(${idx})">
                <span class="kdt-num">${idx + 1}</span>
                <span class="kdt-main">
                    <span class="kdt-term">${escapeAppHtml(primaryText)}</span>
                    <span class="kdt-sub">${escapeAppHtml(subText)}</span>
                </span>
                ${isEntStarred ? '<span class="kdt-star" aria-label="Đã đánh dấu">★</span>' : ''}
            </button>
        `;
    }).join('');

    let globalMatches = [];
    if (queryRaw) {
        globalMatches = getKanjiDictGlobalMatches(queryRaw, matchedChars, filteredIndices.length === 0 ? 14 : 6);
        if (globalMatches.length > 0) {
            const topInspect = kanjiDictState.inspectStack[kanjiDictState.inspectStack.length - 1];
            html += `<div class="kd-toc-section-label">Kho Kanji N5–N4</div>`;
            html += globalMatches.map(it => {
                const isAct = !!(topInspect && topInspect.char === it.char);
                const safeChar = escapeAppJsArg(it.char);
                const sub = it.meaning ? `${it.hanViet} • ${it.meaning}` : (it.hanViet || '');
                return `
                    <button type="button" class="kd-toc-item kd-toc-global-item ${isAct ? 'active' : ''}" data-global-char="${escapeAppHtml(it.char)}" onclick="inspectRelatedKanji('${safeChar}')">
                        <span class="kdt-num">${escapeAppHtml(it.level || '漢')}</span>
                        <span class="kdt-main">
                            <span class="kdt-term">${escapeAppHtml(it.char)}</span>
                            <span class="kdt-sub">${escapeAppHtml(sub)}</span>
                        </span>
                    </button>
                `;
            }).join('');
        }
    }

    if (!html) {
        html = `<div class="kd-toc-empty">Không tìm thấy</div>`;
    }

    const countLabel = queryRaw ? `${filteredIndices.length} / ${total}` : `${total}`;
    return { html, countLabel, filteredIndices, globalMatches };
}

function updateKanjiDictTocUI() {
    const listEl = document.getElementById('kd-toc-list');
    const countEl = document.getElementById('kd-toc-count');
    const clearBtn = document.getElementById('kd-toc-search-clear');
    const { html, countLabel } = renderKanjiDictTocListHtml();
    if (listEl) {
        listEl.innerHTML = html;
        listEl.scrollTop = 0;
    }
    if (countEl) countEl.textContent = countLabel;
    if (clearBtn) clearBtn.style.display = (kanjiDictState.searchQuery || '').length > 0 ? 'inline-flex' : 'none';
}

function handleKanjiDictSearchInput(val) {
    kanjiDictState.searchQuery = val || '';
    updateKanjiDictTocUI();
}

function clearKanjiDictSearch() {
    kanjiDictState.searchQuery = '';
    const input = document.getElementById('kd-toc-search-input');
    if (input) {
        input.value = '';
        input.focus();
    }
    updateKanjiDictTocUI();
}

function handleKanjiDictSearchKeydown(event) {
    if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        if (kanjiDictState.searchQuery) {
            clearKanjiDictSearch();
        } else {
            event.target?.blur();
        }
        return;
    }
    if (event.key === 'Enter') {
        event.preventDefault();
        event.stopPropagation();
        const { filteredIndices, globalMatches } = renderKanjiDictTocListHtml();
        if (filteredIndices.length > 0) {
            kanjiDictJumpTo(filteredIndices[0]);
        } else if (globalMatches.length > 0) {
            inspectRelatedKanji(globalMatches[0].char);
        }
    }
}

function kanjiDictJumpTo(targetIdx) {
    if (!kanjiDictState.active) return;
    if (targetIdx < 0 || targetIdx >= kanjiDictState.entries.length) return;
    kanjiDictState.inspectStack = [];
    kanjiDictState.index = targetIdx;
    renderKanjiDictionaryCard({ preserveTocScroll: true });
}

function closeKanjiDictionaryView() {
    kanjiDictState.active = false;
    kanjiDictState.inspectStack = [];
    kanjiDictState.searchQuery = '';
    if (typeof stopAudio === 'function') stopAudio();

    const dictView = document.getElementById('kanji-dict-view');
    const menuEl = document.getElementById('menu');
    if (dictView) dictView.style.display = 'none';
    if (menuEl) menuEl.style.display = 'block';
    syncHomeBackdropState();
}

function kanjiDictPrev() {
    if (!kanjiDictState.active) return;
    if (kanjiDictState.inspectStack.length > 0) {
        kanjiDictState.inspectStack.pop();
        renderKanjiDictionaryCard();
        return;
    }
    const queryRaw = (kanjiDictState.searchQuery || '').trim();
    if (queryRaw) {
        const filtered = getKanjiDictFilteredIndices();
        const pos = filtered.indexOf(kanjiDictState.index);
        if (pos > 0) {
            kanjiDictState.index = filtered[pos - 1];
            renderKanjiDictionaryCard();
            return;
        }
    }
    if (kanjiDictState.index > 0) {
        kanjiDictState.index--;
        renderKanjiDictionaryCard();
    }
}

function kanjiDictNext() {
    if (!kanjiDictState.active) return;
    if (kanjiDictState.inspectStack.length > 0) {
        kanjiDictState.inspectStack = [];
    }
    const queryRaw = (kanjiDictState.searchQuery || '').trim();
    if (queryRaw) {
        const filtered = getKanjiDictFilteredIndices();
        const pos = filtered.indexOf(kanjiDictState.index);
        if (pos >= 0 && pos < filtered.length - 1) {
            kanjiDictState.index = filtered[pos + 1];
            renderKanjiDictionaryCard();
            return;
        }
    }
    if (kanjiDictState.index < kanjiDictState.entries.length - 1) {
        kanjiDictState.index++;
        renderKanjiDictionaryCard();
    } else {
        showToast('🎉 Đã xem hết danh sách Kanji trong mục này!');
    }
}

function toggleKanjiDictShuffle() {
    if (!kanjiDictState.active) return;
    kanjiDictState.inspectStack = [];
    kanjiDictState.isShuffled = !kanjiDictState.isShuffled;

    if (kanjiDictState.isShuffled) {
        const copy = kanjiDictState.originalEntries.slice();
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        kanjiDictState.entries = copy;
    } else {
        kanjiDictState.entries = kanjiDictState.originalEntries.slice();
    }
    kanjiDictState.index = 0;
    renderKanjiDictionaryCard();
}

function toggleKanjiDictStar() {
    const entry = kanjiDictState.entries[kanjiDictState.index];
    if (!entry) return;
    if (kanjiDictState.starredKeys.has(entry.key)) {
        kanjiDictState.starredKeys.delete(entry.key);
    } else {
        kanjiDictState.starredKeys.add(entry.key);
    }
    renderKanjiDictionaryCard({ preserveTocScroll: true });
}

function selectKanjiDictWordChar(charIdx) {
    const entry = kanjiDictState.entries[kanjiDictState.index];
    if (!entry || (entry.kind !== 'word' && entry.kind !== 'vocab')) return;
    entry.activeCharIdx = charIdx;
    renderKanjiDictionaryCard({ preserveTocScroll: true });
}

function inspectRelatedKanji(char) {
    if (!char || !kanjiDictState.active) return;
    const card = buildKanjiDictCardFromChar(char, '');
    const top = kanjiDictState.inspectStack[kanjiDictState.inspectStack.length - 1];
    if (top && top.char === char) return;
    kanjiDictState.inspectStack.push(card);
    renderKanjiDictionaryCard();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function inspectRadicalByName(radicalName) {
    if (!radicalName || typeof KANJI_RADICAL_BY_NAME === 'undefined') return;
    const rad = KANJI_RADICAL_BY_NAME[radicalName];
    if (!rad || !rad.char) return;
    inspectRelatedKanji(rad.char);
}

function exitKanjiDictInspect(targetLevel = -1) {
    if (targetLevel < 0) {
        kanjiDictState.inspectStack = [];
    } else {
        kanjiDictState.inspectStack = kanjiDictState.inspectStack.slice(0, targetLevel + 1);
    }
    renderKanjiDictionaryCard();
}

function speakKanjiDictText(text) {
    if (text && typeof speakJapanese === 'function') {
        speakJapanese(text);
    }
}

function renderRelatedTilesGridHtml(itemsList, showPct = false) {
    return itemsList.map(entry => {
        const it = entry.item;
        const hvShort = (it.hanViet || it.char).split('/')[0].trim();
        const pct = entry.similarityPct ? Math.round(entry.similarityPct) : 0;
        const tooltip = `${it.char} • ${it.hanViet}${it.meaning ? ' — ' + it.meaning : ''}${pct ? ` • Giống ${pct}%` : ''} (${it.level})`;
        const safeChar = escapeAppJsArg(it.char);

        return `
            <button type="button" class="kd-rel-tile ${showPct ? 'has-pct' : ''}" onclick="inspectRelatedKanji('${safeChar}')" title="${escapeAppHtml(tooltip)}">
                <span class="kdr-top">${escapeAppHtml(it.char)}</span>
                <span class="kdr-bottom">
                    <span class="kdr-hv">${escapeAppHtml(hvShort)}</span>
                    ${showPct && pct ? `<span class="kdr-pct">Giống ${pct}%</span>` : ''}
                </span>
            </button>
        `;
    }).join('');
}

function renderKanjiDictionaryCard(renderOpts = {}) {
    const container = document.getElementById('kanji-dict-view');
    if (!container || !kanjiDictState.active) return;

    const prevTocList = container.querySelector('.kd-toc-list');
    const savedTocScrollTop = prevTocList ? prevTocList.scrollTop : 0;

    const baseEntry = kanjiDictState.entries[kanjiDictState.index];
    if (!baseEntry) return;

    const isInspecting = kanjiDictState.inspectStack.length > 0;
    const displayCard = isInspecting
        ? kanjiDictState.inspectStack[kanjiDictState.inspectStack.length - 1]
        : baseEntry;

    const total = kanjiDictState.entries.length;
    const currentPos = kanjiDictState.index + 1;
    const pct = Math.round((currentPos / total) * 100);
    const isStarred = kanjiDictState.starredKeys.has(baseEntry.key);

    let focusChar = '';
    if (displayCard.kind === 'single') {
        focusChar = displayCard.char;
    } else if ((displayCard.kind === 'word' || displayCard.kind === 'vocab') && displayCard.kanjiChars && displayCard.kanjiChars.length > 0) {
        focusChar = displayCard.kanjiChars[displayCard.activeCharIdx || 0] || displayCard.kanjiChars[0];
    }

    const focusInfo = focusChar ? buildKanjiDictCardFromChar(focusChar, '') : null;
    const relatedData = (focusChar && typeof getRelatedKanjiForChar === 'function')
        ? getRelatedKanjiForChar(focusChar)
        : { containedIn: [], similar: [] };
    const vocabExamples = (focusChar && displayCard.kind === 'single' && typeof getVocabExamplesForKanji === 'function')
        ? getVocabExamplesForKanji(focusChar, 6)
        : [];

    let breadcrumbHtml = '';
    if (isInspecting) {
        const baseLabel = baseEntry.kind === 'single'
            ? `${baseEntry.char} (${baseEntry.hanViet})`
            : baseEntry.word;
        const trail = kanjiDictState.inspectStack.map((item, idx) => {
            const isLast = idx === kanjiDictState.inspectStack.length - 1;
            if (isLast) {
                return `<span class="kdb-sep">➔</span><span class="kdb-current">${escapeAppHtml(item.char)} (${escapeAppHtml(item.hanViet)})</span>`;
            }
            return `<span class="kdb-sep">➔</span><button type="button" class="kdb-link" onclick="exitKanjiDictInspect(${idx})">${escapeAppHtml(item.char)}</button>`;
        }).join('');

        breadcrumbHtml = `
            <div class="kd-breadcrumb-bar">
                <div class="kdb-trail">
                    <button type="button" class="kdb-link kdb-origin" onclick="exitKanjiDictInspect(-1)">↩ ${escapeAppHtml(baseLabel)}</button>
                    ${trail}
                </div>
                <button type="button" class="kdb-reset-btn" onclick="exitKanjiDictInspect(-1)">Quay lại thẻ đang học</button>
            </div>
        `;
    }

    const radInfo = focusInfo || (displayCard.kind === 'single' ? displayCard : null);
    const primaryRad = (radInfo && radInfo.primaryRadical) || '';
    const secondaryRads = (radInfo && Array.isArray(radInfo.radicals) ? radInfo.radicals : []).filter(r => r !== primaryRad);

    const radicalsHtml = (primaryRad || secondaryRads.length > 0) ? `
        <div class="kd-meta-section">
            <div class="kd-meta-label">Bộ thủ</div>
            <div class="kd-radicals-row">
                ${primaryRad ? `<button type="button" class="kd-rad-chip kd-rad-primary" onclick="inspectRadicalByName('${escapeAppJsArg(primaryRad)}')">📌 ${escapeAppHtml(primaryRad)}</button>` : ''}
                ${secondaryRads.map(r => `<button type="button" class="kd-rad-chip kd-rad-comp" onclick="inspectRadicalByName('${escapeAppJsArg(r)}')">🧩 ${escapeAppHtml(r)}</button>`).join('')}
            </div>
        </div>
    ` : '';

    const vocabHtml = vocabExamples.length > 0 ? `
        <div class="kd-meta-section">
            <div class="kd-meta-label">Từ vựng chứa「${escapeAppHtml(focusChar)}」</div>
            <div class="kd-vocab-chips">
                ${vocabExamples.map(v => `
                    <button type="button" class="kd-vocab-chip" onclick="speakKanjiDictText('${escapeAppJsArg(v.reading)}')">
                        <span class="kdv-jp">${escapeAppHtml(v.word)}</span>
                        ${v.reading !== v.word ? `<span class="kdv-hira">${escapeAppHtml(v.reading)}</span>` : ''}
                        <span class="kdv-vn">${escapeAppHtml(v.meaning || v.hanViet)}</span>
                        <span class="kdv-audio">🔊</span>
                    </button>
                `).join('')}
            </div>
        </div>
    ` : '';

    let heroContentHtml = '';
    if (displayCard.kind === 'single') {
        const pageBadges = (displayCard.pages || []).slice(0, 3).map(p =>
            `<span class="kd-page-pill">${escapeAppHtml(p.shortName)}</span>`
        ).join('');

        heroContentHtml = `
            <div class="kd-hero-layout">
                <div class="kd-char-col">
                    <div class="kd-char-box">
                        ${displayCard.level ? `<span class="kd-level-badge">${escapeAppHtml(displayCard.level)}</span>` : ''}
                        <span class="kd-char-glyph">${escapeAppHtml(displayCard.char)}</span>
                    </div>
                    <button type="button" class="kd-speak-btn" onclick="speakKanjiDictText('${escapeAppJsArg(displayCard.speakText)}')">🔊 Phát âm</button>
                </div>

                <div class="kd-info-col">
                    <div class="kd-hv-row">
                        <span class="kd-hv-badge">${escapeAppHtml(displayCard.hanViet)}</span>
                        ${pageBadges}
                    </div>
                    <div class="kd-meaning">${escapeAppHtml(displayCard.meaning || displayCard.hanViet)}</div>
                    ${radicalsHtml}
                    ${vocabHtml}
                </div>
            </div>
        `;
    } else if (displayCard.kind === 'word') {
        const charTabsHtml = (displayCard.kanjiChars || []).map((ch, idx) => {
            const chInfo = buildKanjiDictCardFromChar(ch, '');
            const isAct = idx === (displayCard.activeCharIdx || 0);
            return `
                <button type="button" class="kd-word-char-tab ${isAct ? 'active' : ''}" onclick="selectKanjiDictWordChar(${idx})">
                    <span class="kdw-ch">${escapeAppHtml(ch)}</span>
                    <span class="kdw-hv">${escapeAppHtml(chInfo.hanViet)}</span>
                </button>
            `;
        }).join('');

        heroContentHtml = `
            <div class="kd-hero-layout kd-hero-word">
                <div class="kd-word-col">
                    <div class="kd-word-box">
                        <div class="kd-word-main">${escapeAppHtml(displayCard.word)}</div>
                        ${displayCard.reading ? `<div class="kd-word-reading">${escapeAppHtml(displayCard.reading)}</div>` : ''}
                    </div>
                    <button type="button" class="kd-speak-btn" onclick="speakKanjiDictText('${escapeAppJsArg(displayCard.speakText)}')">🔊 Phát âm</button>
                </div>

                <div class="kd-info-col">
                    <div class="kd-hv-row">
                        ${displayCard.hanViet ? `<span class="kd-hv-badge">${escapeAppHtml(displayCard.hanViet)}</span>` : ''}
                    </div>
                    <div class="kd-meaning">${escapeAppHtml(displayCard.meaning)}</div>

                    ${displayCard.kanjiChars.length > 0 ? `
                        <div class="kd-meta-section">
                            <div class="kd-meta-label">Phân tích chữ Hán</div>
                            <div class="kd-word-chars-bar">${charTabsHtml}</div>
                        </div>
                    ` : ''}
                    ${radicalsHtml}
                </div>
            </div>
        `;
    } else {
        // kind === 'vocab' (Từ vựng theo bài / Tha động từ / Katakana)
        const charTabsHtml = (displayCard.kanjiChars || []).map((ch, idx) => {
            const chInfo = buildKanjiDictCardFromChar(ch, '');
            const isAct = idx === (displayCard.activeCharIdx || 0);
            return `
                <button type="button" class="kd-word-char-tab ${isAct ? 'active' : ''}" onclick="selectKanjiDictWordChar(${idx})">
                    <span class="kdw-ch">${escapeAppHtml(ch)}</span>
                    <span class="kdw-hv">${escapeAppHtml(chInfo.hanViet)}</span>
                </button>
            `;
        }).join('');

        const exHtml = (displayCard.examples && displayCard.examples.length > 0) ? `
            <div class="kd-meta-section">
                <div class="kd-meta-label">Ví dụ</div>
                <div class="kd-vocab-chips">
                    ${displayCard.examples.map(ex => `
                        <button type="button" class="kd-vocab-chip" onclick="speakKanjiDictText('${escapeAppJsArg(ex.jp)}')">
                            <span class="kdv-jp">${escapeAppHtml(ex.jp)}</span>
                            ${ex.vi ? `<span class="kdv-vn">${escapeAppHtml(ex.vi)}</span>` : ''}
                            <span class="kdv-audio">🔊</span>
                        </button>
                    `).join('')}
                </div>
            </div>
        ` : '';

        heroContentHtml = `
            <div class="kd-hero-layout kd-hero-word">
                <div class="kd-word-col">
                    <div class="kd-word-box">
                        <div class="kd-word-main">${escapeAppHtml(displayCard.word)}</div>
                        ${displayCard.reading ? `<div class="kd-word-reading">${escapeAppHtml(displayCard.reading)}</div>` : ''}
                    </div>
                    <button type="button" class="kd-speak-btn" onclick="speakKanjiDictText('${escapeAppJsArg(displayCard.speakText)}')">🔊 Phát âm</button>
                </div>

                <div class="kd-info-col">
                    ${(displayCard.hanViet || displayCard.tag) ? `
                        <div class="kd-hv-row">
                            ${displayCard.hanViet ? `<span class="kd-hv-badge">${escapeAppHtml(displayCard.hanViet)}</span>` : ''}
                            ${displayCard.tag ? `<span class="kd-hv-badge">${escapeAppHtml(displayCard.tag)}</span>` : ''}
                        </div>
                    ` : ''}
                    <div class="kd-meaning">${escapeAppHtml(displayCard.meaning)}</div>
                    ${exHtml}
                    ${displayCard.kanjiChars && displayCard.kanjiChars.length > 0 ? `
                        <div class="kd-meta-section">
                            <div class="kd-meta-label">Phân tích chữ Hán</div>
                            <div class="kd-word-chars-bar">${charTabsHtml}</div>
                        </div>
                    ` : ''}
                    ${radicalsHtml}
                </div>
            </div>
        `;
    }

    const containedList = relatedData.containedIn || [];
    const similarList = relatedData.similar || [];
    let relatedSectionsHtml = '';

    if (containedList.length > 0) {
        const focusHv = focusInfo ? focusInfo.hanViet : '';
        relatedSectionsHtml += `
            <div class="kd-related-block">
                <div class="kd-related-heading">
                    <span class="kdr-accent-bar"></span>
                    <h4>Chữ Hán chứa thành phần「${escapeAppHtml(focusChar)}」${focusHv ? `(${escapeAppHtml(focusHv)})` : ''}</h4>
                    <span class="kdr-count-pill">${containedList.length}</span>
                </div>
                <div class="kd-related-grid">
                    ${renderRelatedTilesGridHtml(containedList)}
                </div>
            </div>
        `;
    }

    if (similarList.length > 0) {
        const headingText = relatedData.isVisualEnsemble
            ? 'Hán tự có nét tương đồng'
            : (primaryRad ? `Hán tự cùng bộ「${escapeAppHtml(primaryRad)}」& tương đồng` : 'Hán tự tương đồng');
        relatedSectionsHtml += `
            <div class="kd-related-block">
                <div class="kd-related-heading">
                    <span class="kdr-accent-bar"></span>
                    <h4>${headingText}</h4>
                    <span class="kdr-count-pill">${similarList.length}</span>
                </div>
                <div class="kd-related-grid">
                    ${renderRelatedTilesGridHtml(similarList, true)}
                </div>
            </div>
        `;
    }

    if (!relatedSectionsHtml && focusChar) {
        relatedSectionsHtml = `<div class="kd-related-empty">Chữ「${escapeAppHtml(focusChar)}」chưa có chữ liên quan trong kho N5–N4.</div>`;
    }

    const { html: tocItemsHtml, countLabel: tocCountLabel } = renderKanjiDictTocListHtml();
    const hasSearchQuery = (kanjiDictState.searchQuery || '').length > 0;

    container.innerHTML = `
        <div class="kd-topbar">
            <button type="button" class="back-menu-btn" onclick="closeKanjiDictionaryView()">✕ Thoát</button>
            <div class="kd-progress-wrap">
                <span class="kd-session-title">${escapeAppHtml(kanjiDictState.sessionTitle)}</span>
                <span class="kd-counter-pill">${currentPos} / ${total}</span>
            </div>
            <div class="kd-top-actions">
                <button type="button" class="kd-tool-btn ${kanjiDictState.isShuffled ? 'active' : ''}" onclick="toggleKanjiDictShuffle()">
                    ${kanjiDictState.isShuffled ? '🔀 Ngẫu nhiên' : '📋 Thứ tự'}
                </button>
                <button type="button" class="star-btn ${isStarred ? 'marked' : ''}" onclick="toggleKanjiDictStar()" title="Đánh dấu (M)">
                    ${isStarred ? '★' : '☆'}
                </button>
            </div>
        </div>

        <div class="kd-progress-track">
            <div class="kd-progress-fill" style="width: ${pct}%;"></div>
        </div>

        <div class="kd-workspace-layout">
            <aside class="kd-toc-sidebar" aria-label="Mục lục bài học">
                <div class="kd-toc-head">
                    <span class="kd-toc-title">📑 Mục lục</span>
                    <span class="kd-toc-count" id="kd-toc-count">${tocCountLabel}</span>
                </div>
                <div class="kd-toc-search">
                    <span class="kd-toc-search-ic" aria-hidden="true">🔍</span>
                    <input type="text"
                           id="kd-toc-search-input"
                           class="kd-toc-search-input"
                           placeholder="Tìm từ, Kanji, nghĩa..."
                           value="${escapeAppHtml(kanjiDictState.searchQuery || '')}"
                           oninput="handleKanjiDictSearchInput(this.value)"
                           onkeydown="handleKanjiDictSearchKeydown(event)"
                           autocomplete="off"
                           autocapitalize="off"
                           spellcheck="false">
                    <button type="button"
                            id="kd-toc-search-clear"
                            class="kd-toc-search-clear"
                            style="display: ${hasSearchQuery ? 'inline-flex' : 'none'};"
                            onclick="clearKanjiDictSearch()"
                            aria-label="Xóa">✕</button>
                </div>
                <div class="kd-toc-list" id="kd-toc-list">
                    ${tocItemsHtml}
                </div>
            </aside>

            <div class="kd-main-column">
                ${breadcrumbHtml}

                <div class="kd-main-card">
                    <div class="kd-card-body">
                        ${heroContentHtml}
                    </div>
                    <div class="kd-nav-row">
                        <button type="button" class="kd-nav-btn kd-nav-prev" onclick="kanjiDictPrev()" ${(!isInspecting && kanjiDictState.index === 0) ? 'disabled' : ''}>
                            ${isInspecting ? '↩ Quay lại' : '← Trước'}
                        </button>
                        <span class="kd-nav-index">${currentPos} / ${total}</span>
                        <button type="button" class="kd-nav-btn kd-nav-next" onclick="kanjiDictNext()">
                            ${kanjiDictState.index === total - 1 ? 'Hoàn thành ✓' : 'Tiếp tục →'}
                        </button>
                    </div>
                </div>

                ${relatedSectionsHtml ? `<div class="kd-related-panel">${relatedSectionsHtml}</div>` : ''}
            </div>
        </div>
    `;

    const newTocList = container.querySelector('.kd-toc-list');
    if (newTocList) {
        newTocList.scrollTop = savedTocScrollTop;
        const activeBtn = newTocList.querySelector('.kd-toc-item.active');
        if (activeBtn && !renderOpts.preserveTocScroll) {
            const top = activeBtn.offsetTop;
            const bottom = top + activeBtn.offsetHeight;
            if (top < newTocList.scrollTop || bottom > newTocList.scrollTop + newTocList.clientHeight) {
                newTocList.scrollTop = Math.max(0, top - Math.floor(newTocList.clientHeight / 2) + Math.floor(activeBtn.offsetHeight / 2));
            }
        }
    }
}

// ==========================================================================
// 6. GÓC TỪ VỰNG NGẪU NHIÊN & ÔN NHANH TRÊN TRANG CHỦ
// ==========================================================================

function buildSpotlightPool() {
    if (spotlightPoolCache && spotlightPoolCache.length > 0) return spotlightPoolCache;
    const pool = [];

    getVocabChaptersList().forEach(ch => {
        const d = ch.getData();
        if (!d) return;
        const cards = typeof buildUnifiedStudyCards === 'function' ? buildUnifiedStudyCards(d) : [];
        cards.forEach(c => {
            pool.push({ vn: c.meaning, jp: c.jpFull, source: ch.label, hanViet: c.hanViet || '', speakText: c.speakText });
        });
    });

    if (typeof vocabKata !== 'undefined' && vocabKata) {
        Object.entries(vocabKata).forEach(([vn, jp]) => {
            pool.push({ vn, jp, source: 'Katakana', hanViet: '', speakText: jp });
        });
    }

    if (typeof vocabThaDongTu !== 'undefined' && vocabThaDongTu) {
        Object.entries(vocabThaDongTu).forEach(([vn, jp]) => {
            const term = typeof splitJpTermAndReading === 'function' ? splitJpTermAndReading(jp).term : jp;
            const hv = typeof resolveVocabHanViet === 'function' ? resolveVocabHanViet(term) : '';
            const isTu = typeof vocabTuDongTu !== 'undefined' && vocabTuDongTu && Object.prototype.hasOwnProperty.call(vocabTuDongTu, vn);
            pool.push({ vn, jp, source: isTu ? 'Tự động từ' : 'Tha động từ', hanViet: hv, speakText: jp });
        });
    }

    if (typeof vocabKhac !== 'undefined' && vocabKhac) {
        const khacCards = typeof buildUnifiedStudyCards === 'function' ? buildUnifiedStudyCards(vocabKhac) : [];
        khacCards.forEach(c => {
            pool.push({ vn: c.meaning, jp: c.jpFull, source: 'Khác', hanViet: c.hanViet || '', speakText: c.speakText });
        });
    }

    spotlightPoolCache = pool;
    return pool;
}

function pickRandomSpotlightWord(animate = false) {
    const pool = buildSpotlightPool();
    if (!pool || pool.length === 0) return;

    let item = pool[Math.floor(Math.random() * pool.length)];
    if (currentSpotlightItem && pool.length > 1 && item.jp === currentSpotlightItem.jp) {
        item = pool[(Math.floor(Math.random() * pool.length) + 1) % pool.length];
    }
    currentSpotlightItem = item;

    const srcEl = document.getElementById('spotlight-source');
    const jpEl = document.getElementById('spotlight-jp');
    const hvEl = document.getElementById('spotlight-hv');
    const vnEl = document.getElementById('spotlight-vn');
    const cardEl = document.getElementById('home-spotlight-card');

    if (srcEl) srcEl.textContent = item.source;
    if (jpEl) jpEl.textContent = item.jp;
    if (hvEl) {
        if (item.hanViet) {
            hvEl.textContent = item.hanViet;
            hvEl.style.display = 'inline-flex';
        } else {
            hvEl.style.display = 'none';
        }
    }
    if (vnEl) vnEl.textContent = item.vn;

    if (animate && cardEl) {
        cardEl.classList.remove('hsc-pulse');
        void cardEl.offsetWidth;
        cardEl.classList.add('hsc-pulse');
    }
}

function speakSpotlightWord() {
    if (currentSpotlightItem && currentSpotlightItem.speakText && typeof speakJapanese === 'function') {
        speakJapanese(currentSpotlightItem.speakText);
    }
}

function startQuickRandomDrill(limit = 20) {
    const pool = [];
    getVocabChaptersList().forEach(ch => {
        const d = ch.getData();
        if (!d) return;
        const cards = typeof buildUnifiedStudyCards === 'function' ? buildUnifiedStudyCards(d) : [];
        cards.forEach(c => pool.push(c));
    });

    if (pool.length === 0) return;
    for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    // Tạo vocabMap giữ kèm cả cụm ví dụ nếu có
    const pickedMap = {};
    let count = 0;
    for (const c of pool) {
        if (count >= limit) break;
        if (Object.prototype.hasOwnProperty.call(pickedMap, c.id)) continue;
        pickedMap[c.id] = c.jpFull;
        if (c.examples && c.examples.length > 0 && c.examples[0].vi) {
            pickedMap[`${c.examples[0].vi} (cụm từ)`] = c.examples[0].jp;
        }
        count++;
    }

    startFlashcardSession(
        pickedMap,
        `Ôn nhanh (${count} thẻ)`,
        () => startQuickRandomDrill(limit),
        { allowKanjiDict: false }
    );
}

// ==========================================================================
// 7. ĐIỀU KHIỂN MỤC CON TRONG TRANG TỪ VỰNG
// ==========================================================================

function switchVocabCategory(catId) {
    activeVocabCategory = catId;
    applyVocabCategoryView();
}

function applyVocabCategoryView() {
    const allCategories = ['stage_1', 'stage_2', 'stage_3', 'all', 'thadongtu', 'sodem', 'thoigian', 'khac'];
    const isLessonCat = ['stage_1', 'stage_2', 'stage_3', 'all'].includes(activeVocabCategory);

    allCategories.forEach(cat => {
        const navItem = document.getElementById(`vocab-cat-card-${cat}`);
        if (navItem) navItem.classList.toggle('active', activeVocabCategory === cat);
    });

    const lessonsPanel = document.getElementById('vocab-panel-lessons');
    const tdtPanel = document.getElementById('vocab-panel-thadongtu');
    const sodemPanel = document.getElementById('vocab-panel-sodem');
    const thoigianPanel = document.getElementById('vocab-panel-thoigian');
    const khacPanel = document.getElementById('vocab-panel-khac');
    const titleEl = document.getElementById('vocab-stage-panel-title');

    if (lessonsPanel) lessonsPanel.style.display = isLessonCat ? 'flex' : 'none';
    if (tdtPanel) tdtPanel.style.display = (activeVocabCategory === 'thadongtu') ? 'flex' : 'none';
    if (sodemPanel) sodemPanel.style.display = (activeVocabCategory === 'sodem') ? 'flex' : 'none';
    if (thoigianPanel) thoigianPanel.style.display = (activeVocabCategory === 'thoigian') ? 'flex' : 'none';
    if (khacPanel) khacPanel.style.display = (activeVocabCategory === 'khac') ? 'flex' : 'none';

    if (isLessonCat) {
        if (activeVocabCategory === 'all') {
            if (titleEl) titleEl.innerHTML = `Tất cả ${getVocabChaptersList().length} bài <span class="ws-jp-sub">N5 • N4</span>`;
        } else {
            const stg = VOCAB_STAGES_CONFIG.find(s => s.id === activeVocabCategory);
            if (stg && titleEl) {
                const lvlCls = stg.level === 'N4' ? 'ws-jp-sub ws-sub-n4' : 'ws-jp-sub';
                titleEl.innerHTML = `${escapeAppHtml(stg.badge)} <span class="${lvlCls}">${escapeAppHtml(stg.level || 'N5')}</span>`;
            }
        }
        filterVocabStageLessons();
        const chOpts = document.getElementById('chapter-options');
        if (chOpts) chOpts.scrollTop = 0;
    } else {
        const activePanel = activeVocabCategory === 'thadongtu'
            ? tdtPanel
            : (activeVocabCategory === 'sodem'
                ? sodemPanel
                : (activeVocabCategory === 'khac' ? khacPanel : thoigianPanel));
        const scrollBox = activePanel?.querySelector('.phrase-strip-list, .counter-show-grid');
        if (scrollBox) scrollBox.scrollTop = 0;
    }
}

function filterVocabStageLessons() {
    document.querySelectorAll('#chapter-options .vocab-lesson-card').forEach(card => {
        const cardStage = card.getAttribute('data-stage');
        const matchesStage = (activeVocabCategory === 'all') || (cardStage === activeVocabCategory);
        card.style.display = matchesStage ? '' : 'none';
    });
}

function selectCurrentVocabLessonGroup(isChecked) {
    if (activeVocabCategory === 'all') {
        toggleEntireVocabSession(isChecked);
        return;
    }
    toggleVocabStageSelection(activeVocabCategory, isChecked);
}

function toggleVocabChapterCard(chapterId, event) {
    if (event && event.target.closest('.lnt-quick')) return;
    const chk = document.getElementById(`chk-${chapterId}`);
    if (chk) {
        chk.checked = !chk.checked;
        updateSelectedCount();
    }
}

function toggleVocabStageSelection(stageId, isChecked) {
    const stage = VOCAB_STAGES_CONFIG.find(s => s.id === stageId);
    if (!stage) return;
    stage.chapterIds.forEach(chId => {
        const chk = document.getElementById(`chk-${chId}`);
        if (chk) chk.checked = isChecked;
    });
    updateSelectedCount();
}

function toggleEntireVocabSession(isChecked) {
    getVocabChaptersList().forEach(ch => {
        const chk = document.getElementById(`chk-${ch.id}`);
        if (chk) chk.checked = isChecked;
    });
    updateSelectedCount();
}

function toggleCounterCategory(category, selectAll) {
    getCounterGroupsByCategory(category).forEach(g => {
        if (selectAll) selectedCounterGroups.add(g.id);
        else selectedCounterGroups.delete(g.id);

        const card = document.getElementById(`dem-card-${g.id}`);
        const chk = document.getElementById(`chk-dem-${g.id}`);
        if (card) card.classList.toggle('active', selectAll);
        if (chk) chk.checked = selectAll;
    });
    updateSelectedCount();
}

// ==========================================================================
// 8. ĐIỀU KHIỂN MỤC CON TRONG TRANG KANJI
// ==========================================================================

function switchKanjiCategory(catId) {
    activeKanjiCategory = catId;
    applyKanjiCategoryView();
}

function applyKanjiCategoryView() {
    ['n5', 'n4', 'lessons', 'radicals'].forEach(id => {
        const navItem = document.getElementById(`kanji-cat-card-${id}`);
        const panel = document.getElementById(`kanji-panel-${id}`);
        const isAct = (activeKanjiCategory === id);
        if (navItem) navItem.classList.toggle('active', isAct);
        if (panel) {
            panel.style.display = isAct ? 'flex' : 'none';
            if (isAct) {
                const scrollBox = panel.querySelector('.kanji-sheet-grid, .lesson-sq-grid, .radical-matrix-grid');
                if (scrollBox) scrollBox.scrollTop = 0;
            }
        }
    });

    if (activeKanjiCategory === 'radicals') {
        renderHomeRadicalCards();
    }
}

function matchesHomeStrokeFilter(strokes, range) {
    if (range === 'all') return true;
    if (range === '1-2') return strokes <= 2;
    if (range === '3') return strokes === 3;
    if (range === '4') return strokes === 4;
    if (range === '5-6') return strokes === 5 || strokes === 6;
    if (range === '7-9') return strokes >= 7 && strokes <= 9;
    if (range === '10+') return strokes >= 10;
    if (range === '7+') return strokes >= 7;
    return true;
}

function getHomeFilteredRadicalBuckets() {
    if (typeof getRadicalItemsMap !== 'function' || typeof KANJI_RADICALS_CONFIG === 'undefined') {
        return [];
    }
    const statsMap = getRadicalItemsMap({
        includeComponents: homeRadicalIncludeComponents,
        level: homeRadicalLevelFilter,
        includeRadicalEntry: true
    });

    const input = document.getElementById('home-radical-search');
    const queryRaw = input ? input.value.trim() : '';
    const qNorm = removeVnTonesApp(queryRaw);
    const qLower = queryRaw.toLowerCase();

    const buckets = [];
    KANJI_RADICALS_CONFIG.forEach(rad => {
        const bucket = statsMap.get(rad.name);
        if (!bucket) return;
        // Khi xem "Tất cả", hiển thị đủ 214 bộ thủ Khang Hi (+ biến thể); chỉ ẩn bộ 0 chữ khi đang lọc riêng N5 / N4
        if (homeRadicalLevelFilter !== 'all' && bucket.items.length === 0) return;
        if (!matchesHomeStrokeFilter(rad.strokes, homeRadicalStrokeFilter)) return;

        if (queryRaw) {
            const hay = removeVnTonesApp(`${rad.name} ${rad.hanViet} ${rad.meaning} ${rad.char} ${rad.kangxi} ${rad.strokes}`);
            if (!hay.includes(qNorm) && !rad.name.toLowerCase().includes(qLower) && !rad.char.includes(queryRaw)) {
                return;
            }
        }
        buckets.push(bucket);
    });
    return buckets;
}

function renderHomeRadicalCards() {
    const container = document.getElementById('home-radicals-grid');
    if (!container) return;

    const buckets = getHomeFilteredRadicalBuckets();
    if (buckets.length === 0) {
        container.innerHTML = `<div class="vocab-empty-view" style="grid-column: 1 / -1; padding: 24px;"><h4>Không tìm thấy bộ thủ phù hợp</h4></div>`;
        return;
    }

    container.innerHTML = buckets.map(b => {
        const r = b.radical;
        const isChecked = selectedHomeRadicals.has(r.name);
        const safeName = escapeAppJsArg(r.name);
        const shortName = r.name.replace(/\s*\([^)]+\)\s*$/, '');
        const countLabel = `${b.items.length}`;
        const countCls = b.items.length > 0 ? 'rmt-count' : 'rmt-count is-kangxi-only';

        return `
            <div class="radical-matrix-tile ${isChecked ? 'active' : ''}" id="home-rad-card-${r.id}" onclick="toggleHomeRadical('${safeName}', event)" title="Bộ #${r.kangxi} (${r.strokes} nét) • ${escapeAppHtml(r.name)} — ${escapeAppHtml(r.meaning)} • ${b.items.length} chữ">
                <input type="checkbox" id="chk-home-rad-${r.id}" class="hidden-item-chk" ${isChecked ? 'checked' : ''} onchange="onHomeRadicalChange('${safeName}', this.checked)">
                <div class="rmt-top">
                    <span class="${countCls}">${countLabel}</span>
                    <span class="rmt-strokes">${r.strokes}n</span>
                </div>
                <div class="rmt-glyph">${escapeAppHtml(r.char)}</div>
                <div class="rmt-name">${escapeAppHtml(shortName)}</div>
                <div class="rmt-actions" onclick="event.stopPropagation()">
                    <button type="button" class="lnt-icon-btn" onclick="previewHomeRadical('${safeName}', event)" title="Xem chi tiết">👁️</button>
                    <button type="button" class="lnt-play-btn" onclick="studySingleHomeRadical('${safeName}', event)" title="Học bộ ${escapeAppHtml(shortName)}">▶</button>
                </div>
            </div>
        `;
    }).join('');
}

function setHomeRadicalLevel(level) {
    homeRadicalLevelFilter = level;
    ['all', 'N5', 'N4'].forEach(lvl => {
        document.getElementById(`home-rad-lvl-${lvl}`)?.classList.toggle('active', lvl === level);
    });
    renderHomeRadicalCards();
    updateSelectedCount();
}

function setHomeRadicalStroke(range) {
    homeRadicalStrokeFilter = range;
    document.querySelectorAll('[data-home-stroke]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-home-stroke') === range);
    });
    renderHomeRadicalCards();
}

function toggleHomeRadical(radName, event) {
    if (event && event.target.closest('.rmt-actions')) return;
    if (!selectedHomeRadicals.has(radName) && typeof getKanjiByRadical === 'function') {
        const items = getKanjiByRadical(radName, {
            includeComponents: homeRadicalIncludeComponents,
            level: homeRadicalLevelFilter,
            includeRadicalEntry: true
        });
        if (items.length === 0) {
            showToast(`Bộ ${radName} hiện chưa có chữ Hán nào trong kho N5–N4!`);
            return;
        }
    }
    const next = !selectedHomeRadicals.has(radName);
    onHomeRadicalChange(radName, next);
}

function onHomeRadicalChange(radName, isChecked) {
    if (isChecked) selectedHomeRadicals.add(radName);
    else selectedHomeRadicals.delete(radName);

    const rad = typeof KANJI_RADICAL_BY_NAME !== 'undefined' ? KANJI_RADICAL_BY_NAME[radName] : null;
    if (rad) {
        const card = document.getElementById(`home-rad-card-${rad.id}`);
        const chk = document.getElementById(`chk-home-rad-${rad.id}`);
        if (card) card.classList.toggle('active', isChecked);
        if (chk) chk.checked = isChecked;
    }
    updateSelectedCount();
}

function selectHomeVisibleRadicals(selectAll) {
    if (!selectAll) {
        selectedHomeRadicals.clear();
    } else {
        const buckets = getHomeFilteredRadicalBuckets();
        buckets.forEach(b => {
            if (b.items.length > 0) selectedHomeRadicals.add(b.radical.name);
        });
    }
    renderHomeRadicalCards();
    updateSelectedCount();
}

function toggleHomeKanjiLesson(lessonId, event) {
    if (event && event.target.closest('.lnt-quick')) return;
    const next = !selectedKanjiLessons.has(lessonId);
    onHomeKanjiLessonChange(lessonId, next);
}

function onHomeKanjiLessonChange(lessonId, isChecked) {
    if (isChecked) selectedKanjiLessons.add(lessonId);
    else selectedKanjiLessons.delete(lessonId);

    const card = document.getElementById(`home-klc-${lessonId}`);
    const chk = document.getElementById(`chk-home-klc-${lessonId}`);
    if (card) card.classList.toggle('active', isChecked);
    if (chk) chk.checked = isChecked;

    updateSelectedCount();
}

function toggleAllHomeKanjiLessons(selectAll) {
    if (typeof KANJI_LESSONS_CONFIG === 'undefined') return;
    KANJI_LESSONS_CONFIG.forEach(l => {
        if (selectAll) selectedKanjiLessons.add(l.id);
        else selectedKanjiLessons.delete(l.id);

        const card = document.getElementById(`home-klc-${l.id}`);
        const chk = document.getElementById(`chk-home-klc-${l.id}`);
        if (card) card.classList.toggle('active', selectAll);
        if (chk) chk.checked = selectAll;
    });
    updateSelectedCount();
}

function toggleHomeKanjiPage(partId, pageId, event) {
    if (event && event.target.closest('.kst-actions')) return;
    const part = KANJI_PARTS_CONFIG.find(p => p.id === partId);
    if (!part) return;
    const next = !part.selectedPages.has(pageId);
    onHomeKanjiPageChange(partId, pageId, next);
}

function onHomeKanjiPageChange(partId, pageId, isChecked) {
    const part = KANJI_PARTS_CONFIG.find(p => p.id === partId);
    if (!part) return;

    if (isChecked) part.selectedPages.add(pageId);
    else part.selectedPages.delete(pageId);

    const card = document.getElementById(`home-kpc-${pageId}`);
    const chk = document.getElementById(`chk-home-kpc-${pageId}`);
    if (card) card.classList.toggle('active', isChecked);
    if (chk) chk.checked = isChecked;

    updateSelectedCount();
}

function toggleHomeKanjiPartAllPages(partId, selectAll) {
    const part = KANJI_PARTS_CONFIG.find(p => p.id === partId);
    if (!part) return;

    part.pagesConfig.forEach(p => {
        if (selectAll) part.selectedPages.add(p.id);
        else part.selectedPages.delete(p.id);

        const card = document.getElementById(`home-kpc-${p.id}`);
        const chk = document.getElementById(`chk-home-kpc-${p.id}`);
        if (card) card.classList.toggle('active', selectAll);
        if (chk) chk.checked = selectAll;
    });
    updateSelectedCount();
}

function toggleAllHomeKanjiPages(selectAll) {
    KANJI_PARTS_CONFIG.forEach(part => toggleHomeKanjiPartAllPages(part.id, selectAll));
}

// ==========================================================================
// 9. ĐIỀU KHIỂN KATAKANA, THA ĐỘNG TỪ & ĐẾM SỐ / THỜI GIAN
// ==========================================================================

function toggleKataGroupItem(groupId, event) {
    if (event && event.target.closest('.kbt-foot')) return;
    const next = !selectedKataGroups.has(groupId);
    onKataGroupCheckboxChange(groupId, next);
}

function onKataGroupCheckboxChange(groupId, isChecked) {
    if (isChecked) selectedKataGroups.add(groupId);
    else selectedKataGroups.delete(groupId);

    const card = document.getElementById(`kata-card-${groupId}`);
    const chk = document.getElementById(`chk-kata-${groupId}`);
    if (card) card.classList.toggle('active', isChecked);
    if (chk) chk.checked = isChecked;

    updateSelectedCount();
}

function toggleEntireKataSession(selectAll) {
    KATA_GROUPS_CONFIG.forEach(g => {
        if (selectAll) selectedKataGroups.add(g.id);
        else selectedKataGroups.delete(g.id);

        const card = document.getElementById(`kata-card-${g.id}`);
        const chk = document.getElementById(`chk-kata-${g.id}`);
        if (card) card.classList.toggle('active', selectAll);
        if (chk) chk.checked = selectAll;
    });
    updateSelectedCount();
}

function toggleThaDongTuGroupItem(groupId, event) {
    if (event && event.target.closest('.psc-actions')) return;
    const next = !selectedThaDongTuGroups.has(groupId);
    onThaDongTuGroupCheckboxChange(groupId, next);
}

function onThaDongTuGroupCheckboxChange(groupId, isChecked) {
    if (isChecked) selectedThaDongTuGroups.add(groupId);
    else selectedThaDongTuGroups.delete(groupId);

    const card = document.getElementById(`tdt-card-${groupId}`);
    const chk = document.getElementById(`chk-tdt-${groupId}`);
    if (card) card.classList.toggle('active', isChecked);
    if (chk) chk.checked = isChecked;

    updateSelectedCount();
}

function toggleEntireThaDongTuSession(selectAll) {
    THA_DONG_TU_GROUPS_CONFIG.forEach(g => {
        if (selectAll) selectedThaDongTuGroups.add(g.id);
        else selectedThaDongTuGroups.delete(g.id);

        const card = document.getElementById(`tdt-card-${g.id}`);
        const chk = document.getElementById(`chk-tdt-${g.id}`);
        if (card) card.classList.toggle('active', selectAll);
        if (chk) chk.checked = selectAll;
    });
    updateSelectedCount();
}

function toggleThaDongTuByType(verbType) {
    const targetGroups = THA_DONG_TU_GROUPS_CONFIG.filter(g => (g.verbType || 'tha') === verbType);
    if (!targetGroups.length) return;
    const allSelected = targetGroups.every(g => selectedThaDongTuGroups.has(g.id));
    const nextState = !allSelected;
    targetGroups.forEach(g => {
        if (nextState) selectedThaDongTuGroups.add(g.id);
        else selectedThaDongTuGroups.delete(g.id);

        const card = document.getElementById(`tdt-card-${g.id}`);
        const chk = document.getElementById(`chk-tdt-${g.id}`);
        if (card) card.classList.toggle('active', nextState);
        if (chk) chk.checked = nextState;
    });
    updateSelectedCount();
}

function toggleKhacGroupItem(groupId, event) {
    if (event && event.target.closest('.psc-actions')) return;
    const next = !selectedKhacGroups.has(groupId);
    onKhacGroupCheckboxChange(groupId, next);
}

function onKhacGroupCheckboxChange(groupId, isChecked) {
    if (isChecked) selectedKhacGroups.add(groupId);
    else selectedKhacGroups.delete(groupId);

    const card = document.getElementById(`khac-card-${groupId}`);
    const chk = document.getElementById(`chk-khac-${groupId}`);
    if (card) card.classList.toggle('active', isChecked);
    if (chk) chk.checked = isChecked;

    updateSelectedCount();
}

function toggleEntireKhacSession(selectAll) {
    if (typeof KHAC_GROUPS_CONFIG === 'undefined') return;
    KHAC_GROUPS_CONFIG.forEach(g => {
        if (selectAll) selectedKhacGroups.add(g.id);
        else selectedKhacGroups.delete(g.id);

        const card = document.getElementById(`khac-card-${g.id}`);
        const chk = document.getElementById(`chk-khac-${g.id}`);
        if (card) card.classList.toggle('active', selectAll);
        if (chk) chk.checked = selectAll;
    });
    updateSelectedCount();
}

function toggleCounterGroupItem(groupId, event) {
    if (event && event.target.closest('.cst-foot')) return;
    const next = !selectedCounterGroups.has(groupId);
    onCounterGroupCheckboxChange(groupId, next);
}

function onCounterGroupCheckboxChange(groupId, isChecked) {
    if (isChecked) selectedCounterGroups.add(groupId);
    else selectedCounterGroups.delete(groupId);

    const card = document.getElementById(`dem-card-${groupId}`);
    const chk = document.getElementById(`chk-dem-${groupId}`);
    if (card) card.classList.toggle('active', isChecked);
    if (chk) chk.checked = isChecked;

    updateSelectedCount();
}

function toggleEntireCounterSession(selectAll) {
    COUNTER_GROUPS_CONFIG.forEach(g => {
        if (selectAll) selectedCounterGroups.add(g.id);
        else selectedCounterGroups.delete(g.id);

        const card = document.getElementById(`dem-card-${g.id}`);
        const chk = document.getElementById(`chk-dem-${g.id}`);
        if (card) card.classList.toggle('active', selectAll);
        if (chk) chk.checked = selectAll;
    });
    updateSelectedCount();
}

// ==========================================================================
// 10. ĐỒNG BỘ TRẠNG THÁI ĐÃ CHỌN, SIDEBAR BADGE & THANH DOCK
// ==========================================================================

function updateSelectedCount() {
    // 1. Từ vựng Minna
    const vocabChapters = getVocabChaptersList();
    let selectedVocabCount = 0;
    vocabChapters.forEach(ch => {
        const chk = document.getElementById(`chk-${ch.id}`);
        const card = document.getElementById(`card-${ch.id}`);
        const checked = !!(chk && chk.checked);
        if (card) card.classList.toggle('active', checked);
        if (checked) selectedVocabCount++;
    });

    VOCAB_STAGES_CONFIG.forEach(stage => {
        let stageSelected = 0;
        stage.chapterIds.forEach(chId => {
            const chk = document.getElementById(`chk-${chId}`);
            if (chk && chk.checked) stageSelected++;
        });
        const stageNav = document.getElementById(`vocab-cat-card-${stage.id}`);
        const stageStatus = document.getElementById(`stage-status-${stage.id}`);
        if (stageNav) stageNav.classList.toggle('has-selection', stageSelected > 0);
        if (stageStatus) {
            stageStatus.textContent = stageSelected > 0 ? `${stageSelected}/${stage.chapterIds.length}` : `${stage.chapterIds.length}`;
            stageStatus.classList.toggle('has-selected', stageSelected > 0);
        }
    });

    // 2. Tha động từ
    const tdtSelected = selectedThaDongTuGroups.size;
    const tdtTotal = THA_DONG_TU_GROUPS_CONFIG.length;
    const legacyTdt = document.getElementById('chk-tha_dong_tu');
    if (legacyTdt) legacyTdt.checked = tdtSelected > 0;

    const tdtChk = document.getElementById('chk-session-thadongtu');
    const tdtStatus = document.getElementById('vocab-status-thadongtu');
    if (tdtChk) tdtChk.checked = (tdtSelected === tdtTotal && tdtTotal > 0);
    if (tdtStatus) {
        tdtStatus.textContent = tdtSelected > 0 ? `${tdtSelected}/${tdtTotal}` : `${tdtTotal}`;
        tdtStatus.classList.toggle('has-selected', tdtSelected > 0);
    }

    // 2B. Khác (Phó từ & Từ vựng quen thuộc)
    const khacSelected = typeof selectedKhacGroups !== 'undefined' ? selectedKhacGroups.size : 0;
    const khacTotal = typeof KHAC_GROUPS_CONFIG !== 'undefined' ? KHAC_GROUPS_CONFIG.length : 0;
    const legacyKhac = document.getElementById('chk-khac');
    if (legacyKhac) legacyKhac.checked = khacSelected > 0;

    const khacStatus = document.getElementById('vocab-status-khac');
    if (khacStatus) {
        khacStatus.textContent = khacSelected > 0 ? `${khacSelected}/${khacTotal}` : `${khacTotal}`;
        khacStatus.classList.toggle('has-selected', khacSelected > 0);
    }

    // 3. Số đếm & Thời gian
    const numberGroups = getCounterGroupsByCategory('number');
    const timeGroups = getCounterGroupsByCategory('time');
    const numberSelected = numberGroups.filter(g => selectedCounterGroups.has(g.id)).length;
    const timeSelected = timeGroups.filter(g => selectedCounterGroups.has(g.id)).length;
    const demSelected = selectedCounterGroups.size;
    const legacyDem = document.getElementById('chk-dem');
    if (legacyDem) legacyDem.checked = demSelected > 0;

    const sodemChk = document.getElementById('chk-vocab-sodem');
    const sodemStatus = document.getElementById('vocab-status-sodem');
    if (sodemChk) sodemChk.checked = (numberSelected === numberGroups.length && numberGroups.length > 0);
    if (sodemStatus) {
        sodemStatus.textContent = numberSelected > 0 ? `${numberSelected}/${numberGroups.length}` : `${numberGroups.length}`;
        sodemStatus.classList.toggle('has-selected', numberSelected > 0);
    }

    const thoigianChk = document.getElementById('chk-vocab-thoigian');
    const thoigianStatus = document.getElementById('vocab-status-thoigian');
    if (thoigianChk) thoigianChk.checked = (timeSelected === timeGroups.length && timeGroups.length > 0);
    if (thoigianStatus) {
        thoigianStatus.textContent = timeSelected > 0 ? `${timeSelected}/${timeGroups.length}` : `${timeGroups.length}`;
        thoigianStatus.classList.toggle('has-selected', timeSelected > 0);
    }

    // 4. Kanji
    const p1Selected = KANJI_PARTS_CONFIG[0].selectedPages.size;
    const p1Total = KANJI_PARTS_CONFIG[0].pagesConfig.length;
    const p2Selected = KANJI_PARTS_CONFIG[1].selectedPages.size;
    const p2Total = KANJI_PARTS_CONFIG[1].pagesConfig.length;
    const radSelected = selectedHomeRadicals.size;
    const totalRadicals = typeof KANJI_RADICALS_CONFIG !== 'undefined'
        ? new Set(KANJI_RADICALS_CONFIG.map(r => r.kangxi)).size : 214;
    const lessonSelected = typeof selectedKanjiLessons !== 'undefined' ? selectedKanjiLessons.size : 0;
    const totalLessons = typeof KANJI_LESSONS_CONFIG !== 'undefined' ? KANJI_LESSONS_CONFIG.length : 18;

    const legacyKanji1 = document.getElementById('chk-kanji');
    const legacyKanji2 = document.getElementById('chk-kanji800');
    const legacyRad = document.getElementById('chk-kanji_radicals_group');
    const legacyLes = document.getElementById('chk-kanji_lessons');
    if (legacyKanji1) legacyKanji1.checked = p1Selected > 0;
    if (legacyKanji2) legacyKanji2.checked = p2Selected > 0;
    if (legacyRad) legacyRad.checked = radSelected > 0;
    if (legacyLes) legacyLes.checked = lessonSelected > 0;

    const statusN5 = document.getElementById('kanji-status-n5');
    const statusN4 = document.getElementById('kanji-status-n4');
    const statusLes = document.getElementById('kanji-status-lessons');
    const statusRad = document.getElementById('kanji-status-radicals');

    if (statusN5) {
        statusN5.textContent = p1Selected > 0 ? `${p1Selected}/${p1Total}` : `${p1Total}`;
        statusN5.classList.toggle('has-selected', p1Selected > 0);
    }
    if (statusN4) {
        statusN4.textContent = p2Selected > 0 ? `${p2Selected}/${p2Total}` : `${p2Total}`;
        statusN4.classList.toggle('has-selected', p2Selected > 0);
    }
    if (statusLes) {
        statusLes.textContent = lessonSelected > 0 ? `${lessonSelected}/${totalLessons}` : `${totalLessons}`;
        statusLes.classList.toggle('has-selected', lessonSelected > 0);
    }
    if (statusRad) {
        statusRad.textContent = radSelected > 0 ? `${radSelected}` : `${totalRadicals}`;
        statusRad.classList.toggle('has-selected', radSelected > 0);
    }

    const chkN5 = document.getElementById('chk-kanji-cat-n5');
    const chkN4 = document.getElementById('chk-kanji-cat-n4');
    const chkLes = document.getElementById('chk-kanji-cat-lessons');
    const chkRad = document.getElementById('chk-kanji-cat-radicals');
    if (chkN5) chkN5.checked = (p1Selected === p1Total && p1Total > 0);
    if (chkN4) chkN4.checked = (p2Selected === p2Total && p2Total > 0);
    if (chkLes) chkLes.checked = (lessonSelected === totalLessons && totalLessons > 0);
    if (chkRad) chkRad.checked = radSelected > 0;

    // 5. Katakana
    const kataSelected = selectedKataGroups.size;
    const legacyKata = document.getElementById('chk-kata');
    if (legacyKata) legacyKata.checked = kataSelected > 0;

    // 6. Badge trên 3 thẻ Trang chủ
    const vocabTotalUnits = selectedVocabCount + tdtSelected + khacSelected + demSelected;
    const kanjiTotalUnits = p1Selected + p2Selected + lessonSelected + radSelected;

    const homeVocabStatus = document.getElementById('home-status-vocab');
    const homeKanjiStatus = document.getElementById('home-status-kanji');
    const homeKataStatus = document.getElementById('home-status-katakana');

    if (homeVocabStatus) {
        homeVocabStatus.textContent = vocabTotalUnits > 0 ? `✓ ${vocabTotalUnits} mục` : '7 nhóm';
        homeVocabStatus.classList.toggle('is-active', vocabTotalUnits > 0);
    }
    if (homeKanjiStatus) {
        homeKanjiStatus.textContent = kanjiTotalUnits > 0 ? `✓ ${kanjiTotalUnits} mục` : '4 nhóm';
        homeKanjiStatus.classList.toggle('is-active', kanjiTotalUnits > 0);
    }
    if (homeKataStatus) {
        homeKataStatus.textContent = kataSelected > 0 ? `✓ ${kataSelected}/${KATA_GROUPS_CONFIG.length} chủ đề` : `${typeof vocabKata !== 'undefined' ? Object.keys(vocabKata).length : 123} từ`;
        homeKataStatus.classList.toggle('is-active', kataSelected > 0);
    }

    // 7. Tổng số mục đang chọn trên Header & Dock
    const totalSelectedItems = vocabTotalUnits + kanjiTotalUnits + kataSelected;

    const countNum = document.getElementById('count-num');
    if (countNum) countNum.innerText = totalSelectedItems;

    const headerCtaText = document.getElementById('header-cta-text');
    if (headerCtaText) {
        headerCtaText.textContent = totalSelectedItems > 0 ? `Ôn tập (${totalSelectedItems})` : 'Ôn nhanh';
    }

    const headerBadge = document.getElementById('selected-count-badge');
    if (headerBadge) {
        headerBadge.style.display = totalSelectedItems > 0 ? 'flex' : 'none';
        headerBadge.classList.toggle('has-items', totalSelectedItems > 0);
    }

    const startBadge = document.getElementById('start-count-badge');
    if (startBadge) startBadge.innerText = `${totalSelectedItems} mục`;

    const dockSummary = document.getElementById('dock-selected-summary');
    const dockClearBtn = document.getElementById('dock-clear-btn');
    if (dockSummary) {
        if (totalSelectedItems === 0) {
            dockSummary.textContent = 'Chưa chọn mục nào';
            dockSummary.classList.remove('has-items');
        } else {
            const parts = [];
            if (selectedVocabCount > 0) parts.push(`${selectedVocabCount} bài TV`);
            if (tdtSelected > 0) parts.push(`${tdtSelected} Tự/Tha ĐT`);
            if (khacSelected > 0) parts.push(`${khacSelected} Khác`);
            if (demSelected > 0) parts.push(`${demSelected} Đếm/TG`);
            if (p1Selected > 0) parts.push(`${p1Selected} trang N5`);
            if (p2Selected > 0) parts.push(`${p2Selected} trang N4`);
            if (lessonSelected > 0) parts.push(`${lessonSelected} bài Kanji`);
            if (radSelected > 0) parts.push(`${radSelected} bộ thủ`);
            if (kataSelected > 0) parts.push(`${kataSelected} chủ đề Kata`);
            dockSummary.textContent = parts.join(' • ');
            dockSummary.classList.add('has-items');
        }
    }
    if (dockClearBtn) {
        dockClearBtn.style.display = totalSelectedItems > 0 ? 'inline-flex' : 'none';
    }

    renderActiveSelectionStrip(selectedVocabCount, radSelected, lessonSelected, p1Selected, p2Selected, kataSelected, tdtSelected, numberSelected, timeSelected, khacSelected);
}

function renderActiveSelectionStrip(vocabCount, radCount, kLessonCount, p1Count, p2Count, kataCount, tdtCount, numberCount, timeCount, khacCount = 0) {
    const bar = document.getElementById('active-selection-bar');
    const chipsContainer = document.getElementById('active-selection-chips');
    if (!bar || !chipsContainer) return;

    const chips = [];
    if (vocabCount > 0) chips.push(`<span class="asb-chip" onclick="navigateToPage('vocab', { subCategory: 'stage_1' })">Từ vựng: <b>${vocabCount}</b> <button type="button" onclick="event.stopPropagation(); toggleEntireVocabSession(false)">✕</button></span>`);
    if (tdtCount > 0) chips.push(`<span class="asb-chip" onclick="navigateToPage('vocab', { subCategory: 'thadongtu' })">Tự/Tha ĐT: <b>${tdtCount}</b> <button type="button" onclick="event.stopPropagation(); toggleEntireThaDongTuSession(false)">✕</button></span>`);
    if (numberCount > 0) chips.push(`<span class="asb-chip" onclick="navigateToPage('vocab', { subCategory: 'sodem' })">Số đếm: <b>${numberCount}</b> <button type="button" onclick="event.stopPropagation(); toggleCounterCategory('number', false)">✕</button></span>`);
    if (timeCount > 0) chips.push(`<span class="asb-chip" onclick="navigateToPage('vocab', { subCategory: 'thoigian' })">Thời gian: <b>${timeCount}</b> <button type="button" onclick="event.stopPropagation(); toggleCounterCategory('time', false)">✕</button></span>`);
    if (khacCount > 0) chips.push(`<span class="asb-chip" onclick="navigateToPage('vocab', { subCategory: 'khac' })">Khác: <b>${khacCount}</b> <button type="button" onclick="event.stopPropagation(); toggleEntireKhacSession(false)">✕</button></span>`);
    if (p1Count > 0) chips.push(`<span class="asb-chip" onclick="navigateToPage('kanji', { subCategory: 'n5' })">Kanji N5: <b>${p1Count}</b> <button type="button" onclick="event.stopPropagation(); toggleHomeKanjiPartAllPages('kanji', false)">✕</button></span>`);
    if (p2Count > 0) chips.push(`<span class="asb-chip" onclick="navigateToPage('kanji', { subCategory: 'n4' })">Kanji N4: <b>${p2Count}</b> <button type="button" onclick="event.stopPropagation(); toggleHomeKanjiPartAllPages('kanji800', false)">✕</button></span>`);
    if (kLessonCount > 0) chips.push(`<span class="asb-chip" onclick="navigateToPage('kanji', { subCategory: 'lessons' })">Kanji Bài: <b>${kLessonCount}</b> <button type="button" onclick="event.stopPropagation(); toggleAllHomeKanjiLessons(false)">✕</button></span>`);
    if (radCount > 0) chips.push(`<span class="asb-chip" onclick="navigateToPage('kanji', { subCategory: 'radicals' })">Bộ thủ: <b>${radCount}</b> <button type="button" onclick="event.stopPropagation(); selectHomeVisibleRadicals(false)">✕</button></span>`);
    if (kataCount > 0) chips.push(`<span class="asb-chip" onclick="navigateToPage('katakana')">Katakana: <b>${kataCount}</b> <button type="button" onclick="event.stopPropagation(); toggleEntireKataSession(false)">✕</button></span>`);

    if (chips.length === 0) {
        bar.style.display = 'none';
        chipsContainer.innerHTML = '';
    } else {
        bar.style.display = 'flex';
        chipsContainer.innerHTML = chips.join('');
    }
}

function toggleSelectAll(selectAll) {
    toggleEntireVocabSession(selectAll);
    if (!selectAll) {
        selectedHomeRadicals.clear();
        renderHomeRadicalCards();
    }
    toggleAllHomeKanjiLessons(selectAll);
    toggleAllHomeKanjiPages(selectAll);
    toggleEntireKataSession(selectAll);
    toggleEntireThaDongTuSession(selectAll);
    toggleEntireKhacSession(selectAll);
    toggleEntireCounterSession(selectAll);
    updateSelectedCount();
}

// ==========================================================================
// 11. HỌC NHANH 1 MỤC CON (▶) & XEM CHI TIẾT MỤC CON (👁️)
// ==========================================================================

function studySingleVocabChapter(chapterId, event) {
    if (event) { event.stopPropagation(); event.preventDefault(); }
    const ch = CHAPTERS_CONFIG.find(c => c.id === chapterId);
    if (!ch) return;
    const data = ch.getData();
    if (!data || Object.keys(data).length === 0) return;

    startFlashcardSession(
        data,
        `${ch.label} • ${ch.title}`,
        () => studySingleVocabChapter(chapterId, null),
        { allowKanjiDict: true }
    );
}

function studySingleHomeRadical(radicalName, event) {
    if (event) { event.stopPropagation(); event.preventDefault(); }
    if (typeof getKanjiByRadical !== 'function') return;
    const rad = typeof KANJI_RADICAL_BY_NAME !== 'undefined' ? KANJI_RADICAL_BY_NAME[radicalName] : null;
    const items = getKanjiByRadical(radicalName, {
        includeComponents: homeRadicalIncludeComponents,
        level: homeRadicalLevelFilter,
        includeRadicalEntry: true
    });
    if (items.length === 0) {
        showToast(`Bộ ${radicalName} hiện chưa có chữ Hán nào trong kho N5–N4!`);
        return;
    }

    const ordered = items.slice().sort((a, b) => {
        const aIsRoot = rad && a.char === rad.char ? 1 : 0;
        const bIsRoot = rad && b.char === rad.char ? 1 : 0;
        if (aIsRoot !== bIsRoot) return bIsRoot - aIsRoot;
        const aPrim = a.primaryRadical === radicalName ? 1 : 0;
        const bPrim = b.primaryRadical === radicalName ? 1 : 0;
        if (aPrim !== bPrim) return bPrim - aPrim;
        return 0;
    });

    const vocabMap = {};
    const usedKeys = new Set();
    ordered.forEach(item => {
        let key = item.label || item.hanViet || item.char;
        if (usedKeys.has(key) && vocabMap[key] !== item.char) {
            key = `${key} [${item.char}]`;
        }
        usedKeys.add(key);
        vocabMap[key] = item.char;
    });

    startFlashcardSession(
        vocabMap,
        `Bộ ${radicalName}`,
        () => studySingleHomeRadical(radicalName, null)
    );
}

function studySingleKataGroup(groupId, event) {
    if (event) { event.stopPropagation(); event.preventDefault(); }
    const g = KATA_GROUPS_CONFIG.find(item => item.id === groupId);
    if (!g) return;
    startFlashcardSession(
        g.getData(),
        `Katakana • ${g.title}`,
        () => studySingleKataGroup(groupId, null),
        { allowKanjiDict: true }
    );
}

function studySingleThaDongTuGroup(groupId, event) {
    if (event) { event.stopPropagation(); event.preventDefault(); }
    const g = THA_DONG_TU_GROUPS_CONFIG.find(item => item.id === groupId);
    if (!g) return;
    const typeLabel = g.verbTypeLabel || 'Tự & Tha động từ';
    const partText = g.partNum ? `Phần ${g.partNum}` : g.label;
    startFlashcardSession(
        g.getData(),
        `${typeLabel} • ${partText}`,
        () => studySingleThaDongTuGroup(groupId, null),
        { allowKanjiDict: true }
    );
}

function studySingleKhacGroup(groupId, event) {
    if (event) { event.stopPropagation(); event.preventDefault(); }
    if (typeof KHAC_GROUPS_CONFIG === 'undefined') return;
    const g = KHAC_GROUPS_CONFIG.find(item => item.id === groupId);
    if (!g) return;
    startFlashcardSession(
        g.getData(),
        `Khác • ${g.title}`,
        () => studySingleKhacGroup(groupId, null),
        { allowKanjiDict: true }
    );
}

function studySingleCounterGroup(groupId, event) {
    if (event) { event.stopPropagation(); event.preventDefault(); }
    const g = COUNTER_GROUPS_CONFIG.find(item => item.id === groupId);
    if (!g) return;
    startFlashcardSession(
        g.getData(g.defaultAmount || 8),
        g.title,
        () => studySingleCounterGroup(groupId, null),
        { allowKanjiDict: false }
    );
}

// --- Modal Xem trước ---

function initItemPreviewModalOverlay() {
    const modal = document.getElementById('item-preview-modal');
    if (!modal || modal._hasOverlayBound) return;
    modal._hasOverlayBound = true;
    modal.addEventListener('mousedown', e => { isPreviewModalOverlayGesture = (e.target === modal); });
    modal.addEventListener('touchstart', e => { isPreviewModalOverlayGesture = (e.target === modal); }, { passive: true });
}

function openItemPreviewModal({ icon, heading, subheading, entries, isKanji = false, onStart }) {
    const modal = document.getElementById('item-preview-modal');
    if (!modal) return;
    initItemPreviewModalOverlay();

    const iconEl = document.getElementById('ipm-icon');
    const headingEl = document.getElementById('ipm-heading');
    const subheadingEl = document.getElementById('ipm-subheading');
    const gridEl = document.getElementById('ipm-grid');
    const startBtn = document.getElementById('ipm-start-btn');

    if (iconEl) iconEl.textContent = icon || '📖';
    if (headingEl) headingEl.textContent = heading || 'Chi tiết';
    if (subheadingEl) subheadingEl.textContent = subheading || `${entries.length} mục`;

    if (gridEl) {
        if (entries.length === 0) {
            gridEl.innerHTML = `<div class="vocab-empty-view" style="grid-column: 1 / -1; padding: 28px;"><h4>Chưa có chữ Hán nào trong bộ này</h4><p>Bộ thủ này chưa có chữ nào xuất hiện trong tài liệu N5–N4 hiện tại.</p></div>`;
        } else {
            gridEl.innerHTML = entries.map((entry, idx) => {
            const safeSpeak = escapeAppHtml(entry.speakText || entry.jp);
            const radHtml = (isKanji && entry.primaryRadical) ? `<div class="pic-rad">📌 ${escapeAppHtml(entry.primaryRadical)}</div>` : '';
            const hvHtml = entry.hanViet ? `<span class="pic-hv">${escapeAppHtml(entry.hanViet)}</span>` : '';
            const exHtml = (entry.examples && entry.examples.length > 0)
                ? `<div class="pic-ex">${escapeAppHtml(entry.examples[0].jp)}${entry.examples[0].vi ? ` — ${escapeAppHtml(entry.examples[0].vi)}` : ''}</div>`
                : '';

            return `
                <div class="preview-item-card">
                    <div class="pic-top">
                        <span class="pic-idx">#${idx + 1}</span>
                        <button type="button" class="table-speak-btn pic-speak-btn" data-speak="${safeSpeak}" title="Nghe phát âm">🔊</button>
                    </div>
                    <div class="pic-jp">${escapeAppHtml(entry.jpDisplay)}</div>
                    ${hvHtml}
                    <div class="pic-vn">${escapeAppHtml(entry.vnDisplay)}</div>
                    ${exHtml}
                    ${radHtml}
                </div>
            `;
            }).join('');
        }

        if (!gridEl._hasAudioBound) {
            gridEl._hasAudioBound = true;
            gridEl.addEventListener('click', e => {
                const btn = e.target.closest('.pic-speak-btn');
                if (btn) {
                    e.stopPropagation();
                    const txt = btn.getAttribute('data-speak');
                    if (txt && typeof speakJapanese === 'function') speakJapanese(txt);
                }
            });
        }
    }

    if (startBtn) {
        startBtn.style.display = entries.length > 0 ? '' : 'none';
        startBtn.onclick = () => {
            closeItemPreviewModal();
            if (typeof onStart === 'function') onStart();
        };
    }

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeItemPreviewModal() {
    const modal = document.getElementById('item-preview-modal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
}

function closeItemPreviewModalOnOverlay(event) {
    if (isPreviewModalOverlayGesture && event && event.target && event.target.id === 'item-preview-modal') {
        closeItemPreviewModal();
    }
    isPreviewModalOverlayGesture = false;
}

function previewVocabChapter(chapterId, event) {
    if (event) event.stopPropagation();
    const ch = CHAPTERS_CONFIG.find(c => c.id === chapterId);
    if (!ch) return;
    const data = ch.getData() || {};
    const cards = typeof buildUnifiedStudyCards === 'function' ? buildUnifiedStudyCards(data) : [];
    const entries = cards.map(c => ({
        jpDisplay: c.jpFull,
        hanViet: c.hanViet || '',
        vnDisplay: c.meaning,
        speakText: c.speakText,
        examples: c.examples
    }));

    openItemPreviewModal({
        icon: ch.icon,
        heading: `${ch.label} — ${ch.title}`,
        subheading: `${entries.length} thẻ từ vựng`,
        entries,
        onStart: () => studySingleVocabChapter(chapterId, null)
    });
}

function previewHomeKanjiPage(partId, pageId, event) {
    if (event) event.stopPropagation();
    const part = KANJI_PARTS_CONFIG.find(p => p.id === partId);
    const page = part ? part.pagesConfig.find(p => p.id === pageId) : null;
    if (!page) return;
    const data = page.getData() || {};
    const entries = Object.entries(data).map(([vn, ch]) => {
        const tagInfo = typeof getKanjiRadicalTagInfo === 'function' ? getKanjiRadicalTagInfo(ch) : null;
        return { jpDisplay: ch, vnDisplay: vn, speakText: ch, primaryRadical: tagInfo ? tagInfo.primaryRadical : '' };
    });

    openItemPreviewModal({
        icon: part.icon,
        heading: `${page.shortName} — ${page.title}`,
        subheading: `${entries.length} chữ Hán`,
        entries,
        isKanji: true,
        onStart: () => studySingleKanjiPage(pageId, null, partId)
    });
}

function previewHomeKanjiLesson(lessonId, event) {
    if (event) event.stopPropagation();
    if (typeof KANJI_LESSONS_CONFIG === 'undefined') return;
    const lesson = KANJI_LESSONS_CONFIG.find(l => l.id === lessonId);
    if (!lesson) return;
    const data = lesson.getData() || {};
    const entries = Object.entries(data).map(([kanjiWord, hira]) => {
        const meta = typeof KANJI_LESSON_META !== 'undefined' ? KANJI_LESSON_META[kanjiWord] : null;
        return {
            jpDisplay: `${kanjiWord} (${hira})`,
            hanViet: meta ? meta.hanViet : '',
            vnDisplay: meta ? meta.nghia : hira,
            speakText: hira
        };
    });

    openItemPreviewModal({
        icon: '📗',
        heading: `${lesson.label} — ${lesson.title}`,
        subheading: `${entries.length} từ Hán tự`,
        entries,
        onStart: () => studySingleKanjiLesson(lessonId, null)
    });
}

function previewHomeRadical(radicalName, event) {
    if (event) event.stopPropagation();
    if (typeof getKanjiByRadical !== 'function') return;
    const rad = typeof KANJI_RADICAL_BY_NAME !== 'undefined' ? KANJI_RADICAL_BY_NAME[radicalName] : null;
    const items = getKanjiByRadical(radicalName, {
        includeComponents: homeRadicalIncludeComponents,
        level: homeRadicalLevelFilter,
        includeRadicalEntry: true
    });
    const entries = items.map(it => ({
        jpDisplay: it.char,
        vnDisplay: it.label,
        speakText: it.char,
        primaryRadical: it.primaryRadical
    }));

    openItemPreviewModal({
        icon: rad ? rad.char : '🧩',
        heading: `Bộ ${radicalName}`,
        subheading: items.length > 0
            ? `${items.length} chữ Hán (N5–N4)`
            : (rad ? `Bộ Khang Hi #${rad.kangxi} • ${rad.strokes} nét • ${rad.meaning} • 0 chữ` : '0 chữ'),
        entries,
        isKanji: true,
        onStart: () => studySingleHomeRadical(radicalName, null)
    });
}

function previewKataGroup(groupId, event) {
    if (event) event.stopPropagation();
    const g = KATA_GROUPS_CONFIG.find(item => item.id === groupId);
    if (!g) return;
    const data = g.getData() || {};
    const entries = Object.entries(data).map(([vn, jp]) => ({ jpDisplay: jp, vnDisplay: vn, speakText: jp }));

    openItemPreviewModal({
        icon: g.icon,
        heading: g.title,
        subheading: `${entries.length} từ Katakana`,
        entries,
        onStart: () => studySingleKataGroup(groupId, null)
    });
}

function previewThaDongTuGroup(groupId, event) {
    if (event) event.stopPropagation();
    const g = THA_DONG_TU_GROUPS_CONFIG.find(item => item.id === groupId);
    if (!g) return;
    const data = g.getData() || {};
    const entries = Object.entries(data).map(([vn, jp]) => ({ jpDisplay: jp, vnDisplay: vn, speakText: jp }));

    const typeLabel = g.verbTypeLabel || 'Tự & Tha động từ';
    const partText = g.partNum ? `Phần ${g.partNum}` : g.label;
    openItemPreviewModal({
        icon: '🔄',
        heading: `${typeLabel} • ${partText}`,
        subheading: `${entries.length} cụm`,
        entries,
        onStart: () => studySingleThaDongTuGroup(groupId, null)
    });
}

function previewKhacGroup(groupId, event) {
    if (event) event.stopPropagation();
    if (typeof KHAC_GROUPS_CONFIG === 'undefined') return;
    const g = KHAC_GROUPS_CONFIG.find(item => item.id === groupId);
    if (!g) return;
    const data = g.getData() || {};
    const cards = typeof buildUnifiedStudyCards === 'function' ? buildUnifiedStudyCards(data) : [];
    const entries = cards.map(c => ({
        jpDisplay: c.jpFull,
        hanViet: c.hanViet || '',
        vnDisplay: c.meaning,
        speakText: c.speakText,
        examples: c.examples
    }));

    openItemPreviewModal({
        icon: '✨',
        heading: `Khác — ${g.title}`,
        subheading: `${entries.length} từ`,
        entries,
        onStart: () => studySingleKhacGroup(groupId, null)
    });
}

function previewCounterGroup(groupId, event) {
    if (event) event.stopPropagation();
    const g = COUNTER_GROUPS_CONFIG.find(item => item.id === groupId);
    if (!g) return;
    const data = g.getData(10) || {};
    const entries = Object.entries(data).map(([vn, jp]) => ({ jpDisplay: jp.replace(/\n/g, ' '), vnDisplay: vn, speakText: jp }));

    openItemPreviewModal({
        icon: g.icon,
        heading: g.title,
        subheading: `${entries.length} mẫu câu`,
        entries,
        onStart: () => studySingleCounterGroup(groupId, null)
    });
}

// ==========================================================================
// 12. TOAST, HASH ROUTING & PHÍM TẮT TOÀN CỤC
// ==========================================================================

function renderChapterSelectOptions() {
    if (typeof populateVocabChapterFilterOptions === 'function') {
        populateVocabChapterFilterOptions();
    }
}

function showToast(message) {
    let toast = document.getElementById('app-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'app-toast';
        toast.className = 'app-toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toast._hideTimer);
    toast._hideTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, 2600);
}

window.addEventListener('hashchange', () => {
    const next = getPageFromHash();
    if (next !== currentPage) {
        navigateToPage(next, { updateHash: false });
    }
});

window.addEventListener('keydown', function(event) {
    if (typeof isVocabSearchModalOpen === 'function' && isVocabSearchModalOpen()) {
        return;
    }

    if (event.key === 'Escape') {
        const previewModal = document.getElementById('item-preview-modal');
        if (previewModal && previewModal.style.display !== 'none') {
            closeItemPreviewModal();
            return;
        }
        const kanjiModal = document.getElementById('kanji-selector-modal');
        if (kanjiModal && kanjiModal.style.display !== 'none') {
            closeKanjiModal();
            return;
        }
        const kanjiLessonModal = document.getElementById('kanji-lesson-modal');
        if (kanjiLessonModal && kanjiLessonModal.style.display !== 'none') {
            closeKanjiLessonModal();
            return;
        }
        if (kanjiDictState.active) {
            if (kanjiDictState.inspectStack.length > 0) {
                kanjiDictState.inspectStack.pop();
                renderKanjiDictionaryCard();
            } else {
                closeKanjiDictionaryView();
            }
            return;
        }
        if (currentPage === 'dictionary' && typeof dictPageState !== 'undefined' && dictPageState.inspectStack.length > 0) {
            dictPageState.inspectStack.pop();
            if (typeof renderDictPageDetail === 'function') renderDictPageDetail();
            return;
        }
        const flashcard = document.getElementById('flashcard');
        if (flashcard && flashcard.style.display !== 'none') {
            returnToMenu(null);
            return;
        }
    }

    const targetTag = event.target ? event.target.tagName : '';
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(targetTag)) return;

    const previewModal = document.getElementById('item-preview-modal');
    if (previewModal && previewModal.style.display !== 'none') return;
    const kanjiModal = document.getElementById('kanji-selector-modal');
    if (kanjiModal && kanjiModal.style.display !== 'none') return;
    const kanjiLessonModal = document.getElementById('kanji-lesson-modal');
    if (kanjiLessonModal && kanjiLessonModal.style.display !== 'none') return;

    if (kanjiDictState.active) {
        if (event.key === 'ArrowRight' || event.key === 'Enter') {
            event.preventDefault();
            kanjiDictNext();
        } else if (event.key === 'ArrowLeft') {
            event.preventDefault();
            kanjiDictPrev();
        } else if (event.key === 'm' || event.key === 'M') {
            event.preventDefault();
            toggleKanjiDictStar();
        }
        return;
    }

    const flashcard = document.getElementById('flashcard');
    const endScreen = document.getElementById('end-screen');
    if (flashcard && flashcard.style.display !== 'none' && (!endScreen || endScreen.style.display === 'none')) {
        if (event.key === ' ' || event.code === 'Space') {
            event.preventDefault();
            toggleFlipCard(null);
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            nextQuestion(null);
        } else if (event.key === 'Enter') {
            event.preventDefault();
            handleMainLogic();
        } else if (event.key === 'ArrowLeft') {
            event.preventDefault();
            prevQuestion(null);
        } else if (event.key === 'm' || event.key === 'M') {
            event.preventDefault();
            if (typeof toggleMark === 'function') toggleMark(null);
        }
        return;
    }

    if (currentPage === 'dictionary' && typeof stepDictPageSelection === 'function') {
        if (event.key === 'ArrowDown') {
            event.preventDefault();
            stepDictPageSelection(1);
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            stepDictPageSelection(-1);
        }
    }
});

document.addEventListener('DOMContentLoaded', () => {
    currentPage = getPageFromHash();
    renderChapterCards();
    renderChapterSelectOptions();
    updateSelectedCount();
    initSmartAutoHideHeader();
});
