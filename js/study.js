/**
 * File: js/study.js
 * Engine Flashcard 3D lật thẻ (mặt trước từ gốc, mặt sau nghĩa & câu ví dụ thật từ data):
 * - Tự động gộp các cặp "từ gốc + (cụm từ)" và tách ví dụ thật trong data thành 1 thẻ duy nhất (không bịa ví dụ)
 * - Hỗ trợ 3 chiều học: Nhật ➔ Việt, Việt ➔ Nhật, Luyện Nghe + liên kết Chế độ Học Kanji Từ điển
 * - Điều khiển gọn: Trước • Hiện nghĩa / Lật lại • Tiếp tục • Thoát (không SRS)
 */

let currentVocab = {};
let studyCards = [];
let questions = [];
let currentIndex = 0;
let isShowingAnswer = false;
let currentChapterName = "";
let currentMode = "jp_to_vn";
const markedQuestions = new Set();
const kanjiLessonQuestionKeys = new Set();
let customRestartHandler = null;
let cardMouseDownPos = null;
let hadSelectionOnMouseDown = false;
let wordClickTimeout = null;

// ==========================================================================
// 1. PARSE & GỘP TỪ GỐC + VÍ DỤ THẬT TRONG DATA THÀNH 1 THẺ DUY NHẤT
// ==========================================================================

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function splitJpTermAndReading(jpRaw) {
    if (!jpRaw) return { term: '', reading: '' };
    const trimmed = String(jpRaw).trim();
    const m = trimmed.match(/^(.+?)\s*\(([^()]+)\)\s*$/);
    if (m) {
        const left = m[1].trim();
        const right = m[2].trim();
        if (left !== right) {
            return { term: left, reading: right };
        }
    }
    return { term: trimmed, reading: '' };
}

function extractInlineExampleFromVn(vnRaw) {
    if (!vnRaw) return { cleanVn: '', exampleJp: '' };
    const str = String(vnRaw).trim();
    const m = str.match(/[-,]\s*ví dụ:\s*([^)]+)\)/i);
    if (!m) {
        return { cleanVn: str, exampleJp: '' };
    }
    const exampleJp = m[1].trim();
    let cleanVn = str
        .replace(/\s*[-,]\s*ví dụ:\s*[^)]+/i, '')
        .replace(/\(\s*\)/g, '')
        .replace(/\s{2,}/g, ' ')
        .trim();
    return { cleanVn, exampleJp };
}

function extractGrammarTagFromVn(vnStr) {
    if (!vnStr) return { text: '', tag: '' };
    const m = vnStr.match(/\s*\[([^\]]+)\]\s*/);
    if (!m) return { text: vnStr.trim(), tag: '' };
    const tag = m[1].trim();
    const text = vnStr.replace(m[0], ' ').replace(/\s{2,}/g, ' ').trim();
    return { text, tag };
}

/**
 * Xây dựng bộ thẻ thống nhất từ vocabMap:
 * - Tự động gộp các dòng "(cụm từ)" ngay sau từ gốc (khi cụm từ thật sự chứa từ gốc) thành ví dụ ở mặt sau
 * - Tách các câu "ví dụ: ..." có sẵn trong key thành ví dụ ở mặt sau
 * - Không bao giờ tự bịa câu ví dụ cho các từ không có ví dụ trong data
 */
let cachedSingleKanjiReadingMap = null;
let cachedSingleKanjiCatalogMap = null;
let cachedNormalizedKanjiLessonMetaMap = null;

function normalizeHanVietLookupTerm(str) {
    return String(str || '')
        .replace(/\s*\([^()]*[A-Za-zÀ-ỹ][^()]*\)\s*$/g, '')
        .replace(/[？?！!。、\s]+/g, '')
        .replace(/[~〜]/g, '～')
        .trim();
}

function getNormalizedKanjiLessonMetaMap() {
    if (!cachedNormalizedKanjiLessonMetaMap) {
        cachedNormalizedKanjiLessonMetaMap = new Map();
        if (typeof KANJI_LESSON_META !== 'undefined' && KANJI_LESSON_META) {
            Object.entries(KANJI_LESSON_META).forEach(([key, meta]) => {
                if (!meta || !meta.hanViet) return;
                const hv = String(meta.hanViet).trim();
                if (!hv) return;
                const normKey = normalizeHanVietLookupTerm(key);
                if (normKey && !cachedNormalizedKanjiLessonMetaMap.has(normKey)) {
                    cachedNormalizedKanjiLessonMetaMap.set(normKey, hv);
                }
            });
        }
    }
    return cachedNormalizedKanjiLessonMetaMap;
}

function cleanSingleKanjiHanViet(rawHv) {
    let s = String(rawHv || '').trim().toUpperCase();
    if (!s) return '';
    if (/^(2|3|4|HAI)\s+CHẤM/i.test(s)) return '';
    s = s.replace(/^BỘ\s+/i, '').trim();
    s = s.split(/[\/,]/)[0].trim();
    return s;
}

function resolveHanVietSegment(segment) {
    const raw = String(segment || '').trim();
    if (!raw || !/[\u4e00-\u9faf\u3400-\u4dbf]/.test(raw)) return '';

    const cleanSeg = raw.replace(/\s*\([^()]*[A-Za-zÀ-ỹ][^()]*\)\s*$/g, '').trim();

    if (typeof KANJI_LESSON_META !== 'undefined' && KANJI_LESSON_META) {
        if (KANJI_LESSON_META[raw] && KANJI_LESSON_META[raw].hanViet) {
            return String(KANJI_LESSON_META[raw].hanViet).trim();
        }
        if (KANJI_LESSON_META[cleanSeg] && KANJI_LESSON_META[cleanSeg].hanViet) {
            return String(KANJI_LESSON_META[cleanSeg].hanViet).trim();
        }
    }

    const metaMap = getNormalizedKanjiLessonMetaMap();
    const normKey = normalizeHanVietLookupTerm(cleanSeg);
    if (normKey) {
        if (metaMap.has(normKey)) return metaMap.get(normKey);
        if (normKey.endsWith('する') && normKey.length > 2) {
            const stem = normKey.slice(0, -2);
            if (metaMap.has(stem)) return metaMap.get(stem);
        }
        if (metaMap.has(`${normKey}する`)) return metaMap.get(`${normKey}する`);
    }

    // Tránh tự ghép âm Hán Việt cho câu hội thoại dài, cụm chứa số đếm hoặc nhiều vế
    if (/[0-9０-９、。？?！!\/・\s　]/.test(cleanSeg)) return '';
    if (/(ですか|です|ます|ください|ましょう|ました|ません)$/.test(cleanSeg)) return '';

    const kanjiChars = cleanSeg.match(/[\u4e00-\u9faf\u3400-\u4dbf]/g);
    if (!kanjiChars || kanjiChars.length === 0) return '';

    const parts = [];
    for (let i = 0; i < kanjiChars.length; i++) {
        const entry = getSingleKanjiCatalogEntry(kanjiChars[i]);
        if (!entry || !entry.hanViet) return '';
        const hv = cleanSingleKanjiHanViet(entry.hanViet);
        if (!hv) return '';
        parts.push(hv);
    }
    return parts.join(' ');
}

function resolveVocabHanViet(term) {
    const raw = String(term || '').trim();
    if (!raw || !/[\u4e00-\u9faf\u3400-\u4dbf]/.test(raw)) return '';

    const direct = resolveHanVietSegment(raw);
    if (direct) return direct;

    if (/[\/・]/.test(raw)) {
        const segs = raw.split(/\s*[\/・]\s*/).filter(Boolean);
        if (segs.length > 1) {
            const resolved = [];
            for (let i = 0; i < segs.length; i++) {
                const stripped = segs[i].replace(/\s*\([^()]+\)\s*/g, '').trim();
                const hv = resolveHanVietSegment(stripped);
                if (!hv) return '';
                if (!resolved.includes(hv)) resolved.push(hv);
            }
            return resolved.join(' / ');
        }
    }
    return '';
}

function getSingleKanjiReading(kanjiChar) {
    if (!kanjiChar || kanjiChar.length !== 1) return '';
    if (!cachedSingleKanjiReadingMap) {
        cachedSingleKanjiReadingMap = new Map();
        if (typeof KANJI_LESSONS_CONFIG !== 'undefined') {
            KANJI_LESSONS_CONFIG.forEach(lesson => {
                const data = lesson.getData ? lesson.getData() : null;
                if (!data) return;
                Object.entries(data).forEach(([word, hira]) => {
                    const cleanW = String(word || '').trim();
                    if (cleanW.length === 1 && /[\u4e00-\u9faf\u3400-\u4dbf]/.test(cleanW) && hira && !cachedSingleKanjiReadingMap.has(cleanW)) {
                        cachedSingleKanjiReadingMap.set(cleanW, String(hira).trim());
                    }
                });
            });
        }
        if (typeof CHAPTERS_CONFIG !== 'undefined') {
            CHAPTERS_CONFIG.forEach(ch => {
                if (ch.isSpecial || !ch.getData) return;
                const data = ch.getData();
                if (!data) return;
                Object.values(data).forEach(rawJp => {
                    const { term, reading } = splitJpTermAndReading(rawJp);
                    if (term && term.length === 1 && /[\u4e00-\u9faf\u3400-\u4dbf]/.test(term) && reading && !cachedSingleKanjiReadingMap.has(term)) {
                        cachedSingleKanjiReadingMap.set(term, reading);
                    }
                });
            });
        }
    }
    return cachedSingleKanjiReadingMap.get(kanjiChar) || '';
}

function getSingleKanjiCatalogEntry(kanjiChar) {
    if (!kanjiChar || kanjiChar.length !== 1) return null;
    if (!cachedSingleKanjiCatalogMap) {
        cachedSingleKanjiCatalogMap = new Map();
        if (typeof getUnifiedKanjiCatalog === 'function') {
            getUnifiedKanjiCatalog().forEach(item => {
                if (item && item.char && !cachedSingleKanjiCatalogMap.has(item.char)) {
                    cachedSingleKanjiCatalogMap.set(item.char, item);
                }
            });
        }
    }
    return cachedSingleKanjiCatalogMap.get(kanjiChar) || null;
}

function buildUnifiedStudyCards(vocabMap, lessonKeysSet = new Set()) {
    const cards = [];
    const entries = Object.entries(vocabMap || {});

    for (let i = 0; i < entries.length; i++) {
        const [rawVn, rawJp] = entries[i];
        const isKanjiLesson = lessonKeysSet.has(rawVn);

        if (isKanjiLesson) {
            const meta = (typeof KANJI_LESSON_META !== 'undefined' && KANJI_LESSON_META[rawVn]) ? KANJI_LESSON_META[rawVn] : null;
            cards.push({
                id: rawVn,
                term: rawVn,
                reading: rawJp !== rawVn ? rawJp : '',
                jpFull: rawJp,
                meaning: meta ? meta.nghia : rawJp,
                hanViet: (meta && meta.hanViet) ? meta.hanViet : resolveVocabHanViet(rawVn),
                tag: 'Kanji từ vựng',
                speakText: rawJp,
                isKanjiLesson: true,
                isSingleKanji: false,
                isPhrase: false,
                examples: []
            });
            continue;
        }

        const trimmedJp = String(rawJp || '').trim();
        const isSingleKanji = trimmedJp.length === 1 && /[\u4e00-\u9faf\u3400-\u4dbf]/.test(trimmedJp);
        if (isSingleKanji) {
            const catEntry = getSingleKanjiCatalogEntry(trimmedJp);
            const parsedLbl = typeof parseKanjiLabel === 'function' ? parseKanjiLabel(rawVn) : { hanViet: '', meaning: rawVn };
            const hanViet = (catEntry && catEntry.hanViet) || parsedLbl.hanViet || '';
            const meaning = (catEntry && catEntry.meaning) || parsedLbl.meaning || hanViet || rawVn;
            const realReading = getSingleKanjiReading(trimmedJp);
            cards.push({
                id: rawVn,
                term: trimmedJp,
                reading: realReading,
                jpFull: realReading ? `${trimmedJp} (${realReading})` : trimmedJp,
                meaning,
                hanViet,
                tag: (catEntry && catEntry.level) ? `Kanji ${catEntry.level}` : 'Kanji',
                speakText: realReading || trimmedJp,
                isKanjiLesson: false,
                isSingleKanji: true,
                isPhrase: false,
                examples: []
            });
            continue;
        }

        const isPhrase = /\(cụm từ\)/i.test(rawVn);

        // Nếu dòng hiện tại là "(cụm từ)" đi ngay sau 1 từ gốc có chứa từ đó -> gộp vào mặt sau thẻ từ gốc
        if (isPhrase && cards.length > 0 && !cards[cards.length - 1].isPhrase && !cards[cards.length - 1].isKanjiLesson && !cards[cards.length - 1].isSingleKanji) {
            const prev = cards[cards.length - 1];
            const cleanTerm = (prev.term || '').replace(/^[～~]+|[～~]+$/g, '');
            const cleanRead = (prev.reading || '').replace(/^[～~]+|[～~]+$/g, '');
            const candidateTokens = [cleanTerm, cleanRead].filter(t => t && t.length >= 2);

            if (candidateTokens.some(tok => String(rawJp).includes(tok))) {
                const exVi = rawVn
                    .replace(/\s*\(cụm từ\)\s*/gi, ' ')
                    .replace(/\s*\[[^\]]+\]\s*/g, ' ')
                    .replace(/\s{2,}/g, ' ')
                    .trim();
                prev.examples.push({ jp: rawJp, vi: exVi });
                continue;
            }
        }

        const { cleanVn, exampleJp } = extractInlineExampleFromVn(rawVn);
        const { text: meaningText, tag } = extractGrammarTagFromVn(cleanVn);
        const { term, reading } = splitJpTermAndReading(rawJp);
        const examples = exampleJp ? [{ jp: exampleJp, vi: '' }] : [];

        cards.push({
            id: rawVn,
            term,
            reading,
            jpFull: rawJp,
            meaning: meaningText.replace(/\s*\(cụm từ\)\s*/gi, '').trim() || rawVn,
            hanViet: resolveVocabHanViet(term),
            tag: tag || '',
            speakText: rawJp,
            isKanjiLesson: false,
            isSingleKanji: false,
            isPhrase,
            examples
        });
    }

    return cards;
}

// ==========================================================================
// 2. KHỞI CHẠY PHIÊN ÔN TẬP TỪ CÁC BÀI ĐÃ CHỌN HOẶC HỌC NHANH 1 MỤC
// ==========================================================================

function startReview() {
    customRestartHandler = null;
    currentVocab = {};
    kanjiLessonQuestionKeys.clear();
    const selectedNames = [];

    const selectedModeInput = document.querySelector('input[name="studyMode"]:checked');
    if (selectedModeInput) {
        currentMode = selectedModeInput.value;
    } else {
        currentMode = 'jp_to_vn';
    }

    CHAPTERS_CONFIG.forEach(chapter => {
        const chk = document.getElementById(`chk-${chapter.id}`);
        const hasGroupSelection =
            (chapter.isKanjiPageGroup && chapter.selectedPages && chapter.selectedPages.size > 0) ||
            (chapter.isKanjiRadicalGroup && chapter.selectedRadicals && chapter.selectedRadicals.size > 0) ||
            (chapter.isKanjiLessonGroup && typeof selectedKanjiLessons !== 'undefined' && selectedKanjiLessons.size > 0) ||
            (chapter.isKataGroup && chapter.selectedGroups && chapter.selectedGroups.size > 0) ||
            (chapter.isThaDongTuGroup && chapter.selectedGroups && chapter.selectedGroups.size > 0) ||
            (chapter.isKhacGroup && chapter.selectedGroups && chapter.selectedGroups.size > 0) ||
            (chapter.isCounterGroup && chapter.selectedGroups && chapter.selectedGroups.size > 0);

        if ((chk && chk.checked) || hasGroupSelection) {
            const data = chapter.getData();
            if (data && Object.keys(data).length > 0) {
                Object.assign(currentVocab, data);
                if (chapter.isKanjiLessonGroup) {
                    Object.keys(data).forEach(key => kanjiLessonQuestionKeys.add(key));
                }
                if (chapter.isKanjiPageGroup && Array.isArray(chapter.pagesConfig) && chapter.selectedPages) {
                    if (chapter.selectedPages.size === chapter.pagesConfig.length) {
                        selectedNames.push(`${chapter.shortName} (${chapter.pagesConfig.length} Trang)`);
                    } else {
                        const pageShorts = [];
                        chapter.pagesConfig.forEach(p => {
                            if (chapter.selectedPages.has(p.id)) pageShorts.push(p.label);
                        });
                        selectedNames.push(`${chapter.shortName} (${pageShorts.join(', ')})`);
                    }
                } else if (chapter.isKanjiRadicalGroup && chapter.selectedRadicals) {
                    const radList = Array.from(chapter.selectedRadicals);
                    selectedNames.push(radList.length <= 2 ? `Bộ Kanji (${radList.join(', ')})` : `Bộ Kanji (${radList.length} bộ)`);
                } else if (chapter.isKanjiLessonGroup && typeof selectedKanjiLessons !== 'undefined') {
                    if (selectedKanjiLessons.size === KANJI_LESSONS_CONFIG.length) {
                        selectedNames.push(`Kanji Bài (${KANJI_LESSONS_CONFIG.length} Bài)`);
                    } else {
                        const lessonShorts = [];
                        KANJI_LESSONS_CONFIG.forEach(l => {
                            if (selectedKanjiLessons.has(l.id)) lessonShorts.push(l.label);
                        });
                        selectedNames.push(`Kanji Bài (${lessonShorts.join(', ')})`);
                    }
                } else if (chapter.isKataGroup && Array.isArray(chapter.groupsConfig) && chapter.selectedGroups) {
                    if (chapter.selectedGroups.size === chapter.groupsConfig.length) {
                        selectedNames.push(`Katakana`);
                    } else {
                        const topicLabels = [];
                        chapter.groupsConfig.forEach(g => {
                            if (chapter.selectedGroups.has(g.id)) topicLabels.push(g.label);
                        });
                        selectedNames.push(`Katakana (${topicLabels.join(', ')})`);
                    }
                } else if (chapter.isThaDongTuGroup && Array.isArray(chapter.groupsConfig) && chapter.selectedGroups) {
                    if (chapter.selectedGroups.size === chapter.groupsConfig.length) {
                        selectedNames.push(`Tự & Tha động từ`);
                    } else {
                        const partLabels = [];
                        chapter.groupsConfig.forEach(g => {
                            if (chapter.selectedGroups.has(g.id)) partLabels.push(g.shortName || g.label);
                        });
                        selectedNames.push(`Tự & Tha động từ (${partLabels.join(', ')})`);
                    }
                } else if (chapter.isKhacGroup && Array.isArray(chapter.groupsConfig) && chapter.selectedGroups) {
                    if (chapter.selectedGroups.size === chapter.groupsConfig.length) {
                        selectedNames.push(chapter.groupsConfig.length === 1 ? `Khác (${chapter.groupsConfig[0].label})` : `Khác`);
                    } else {
                        const partLabels = [];
                        chapter.groupsConfig.forEach(g => {
                            if (chapter.selectedGroups.has(g.id)) partLabels.push(g.label);
                        });
                        selectedNames.push(`Khác (${partLabels.join(', ')})`);
                    }
                } else if (chapter.isCounterGroup && Array.isArray(chapter.groupsConfig) && chapter.selectedGroups) {
                    if (chapter.selectedGroups.size === chapter.groupsConfig.length) {
                        selectedNames.push(`Số đếm & Thời gian`);
                    } else {
                        const counterLabels = [];
                        chapter.groupsConfig.forEach(g => {
                            if (chapter.selectedGroups.has(g.id)) counterLabels.push(g.shortName);
                        });
                        selectedNames.push(counterLabels.join(', '));
                    }
                } else {
                    selectedNames.push(chapter.shortName);
                }
            }
        }
    });

    if (selectedNames.length === 0) {
        alert("Vui lòng chọn ít nhất 1 bài học để bắt đầu!");
        return;
    }

    currentChapterName = selectedNames.join(" + ");

    // Nếu đang ở chế độ Học Kanji Từ điển
    if (currentMode === 'kanji_dict' && typeof openKanjiDictionarySession === 'function') {
        openKanjiDictionarySession(currentVocab, currentChapterName, {
            lessonKeys: new Set(kanjiLessonQuestionKeys)
        });
        return;
    }

    studyCards = buildUnifiedStudyCards(currentVocab, kanjiLessonQuestionKeys);
    questions = studyCards.map(c => c.id);
    markedQuestions.clear();

    const kanjiDictEl = document.getElementById('kanji-dict-view');
    if (kanjiDictEl) kanjiDictEl.style.display = 'none';
    document.getElementById('menu').style.display = 'none';
    document.getElementById('flashcard').style.display = 'block';
    if (typeof syncHomeBackdropState === 'function') syncHomeBackdropState();

    initRound();
}

function startFlashcardSession(vocabMap, sessionTitle, restartFn = null, opts = {}) {
    const keys = vocabMap ? Object.keys(vocabMap) : [];
    if (keys.length === 0) {
        alert("Không có dữ liệu từ vựng trong lựa chọn hiện tại!");
        return;
    }

    customRestartHandler = typeof restartFn === 'function' ? restartFn : null;
    kanjiLessonQuestionKeys.clear();
    if (opts && opts.isKanjiLesson) {
        keys.forEach(k => kanjiLessonQuestionKeys.add(k));
    } else if (opts && opts.lessonKeys) {
        opts.lessonKeys.forEach(k => kanjiLessonQuestionKeys.add(k));
    }
    currentVocab = Object.assign({}, vocabMap);
    currentChapterName = sessionTitle;

    const selectedModeInput = document.querySelector('input[name="studyMode"]:checked');
    if (selectedModeInput) {
        currentMode = selectedModeInput.value;
    } else {
        currentMode = 'jp_to_vn';
    }

    // Nếu đang chọn chế độ Từ điển
    if (currentMode === 'kanji_dict') {
        if (typeof openKanjiDictionarySession === 'function' && (!opts || opts.allowKanjiDict !== false)) {
            openKanjiDictionarySession(vocabMap, sessionTitle, {
                isKanjiLesson: !!(opts && opts.isKanjiLesson)
            });
            return;
        }
        const fallbackScope = typeof resolveModeScope === 'function' ? resolveModeScope() : 'vocab';
        currentMode = typeof getFlashcardDirForScope === 'function'
            ? getFlashcardDirForScope(fallbackScope)
            : 'jp_to_vn';
    }

    studyCards = buildUnifiedStudyCards(currentVocab, kanjiLessonQuestionKeys);
    questions = studyCards.map(c => c.id);
    markedQuestions.clear();

    const menuEl = document.getElementById('menu');
    const flashcardEl = document.getElementById('flashcard');
    const kanjiDictEl = document.getElementById('kanji-dict-view');
    if (kanjiDictEl) kanjiDictEl.style.display = 'none';
    if (menuEl) menuEl.style.display = 'none';
    if (flashcardEl) flashcardEl.style.display = 'block';
    if (typeof syncHomeBackdropState === 'function') syncHomeBackdropState();

    initRound();
}

function initRound() {
    if (wordClickTimeout) {
        clearTimeout(wordClickTimeout);
        wordClickTimeout = null;
    }
    document.getElementById('flashcard-content').style.display = 'block';
    document.getElementById('flashcard-header').style.display = 'flex';
    const track = document.getElementById('fc-progress-track');
    if (track) track.style.display = 'block';
    document.getElementById('end-screen').style.display = 'none';

    shuffleArray(studyCards);
    questions = studyCards.map(c => c.id);
    currentIndex = 0;
    showQuestion();
}

// ==========================================================================
// 3. HIỂN THỊ THẺ 3D (STUDY COMPANION UI) + TƯƠNG THÍCH LEGACY (kanji.html)
// ==========================================================================

function is3DFlashcardUI() {
    return !!document.getElementById('sc-fc-3d-card');
}

function getCurrentCard() {
    return studyCards[currentIndex] || null;
}

function escapeStudyHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function formatStudyJpTermHtml(text) {
    const raw = String(text || '');
    const m = raw.match(/^(.*?)(\s*\([^()]*[A-Za-zÀ-ỹ][^()]*\))$/);
    if (m && /[\u3040-\u30ff\u4e00-\u9faf]/.test(m[1])) {
        return `${escapeStudyHtml(m[1])}<span class="jp-vn-hint">${escapeStudyHtml(m[2])}</span>`;
    }
    return escapeStudyHtml(raw);
}

function showQuestion() {
    isShowingAnswer = false;
    if (window.getSelection) {
        window.getSelection().removeAllRanges();
    }

    const card = getCurrentCard();
    if (!card) return;

    updateStarUI();

    if (!is3DFlashcardUI()) {
        renderLegacyFlashcardQuestion(card);
        return;
    }

    const total = studyCards.length;
    const progressEl = document.getElementById('progress');
    if (progressEl) progressEl.textContent = `Thẻ ${currentIndex + 1} / ${total}`;

    const chapterEl = document.getElementById('fc-chapter-label');
    if (chapterEl) chapterEl.textContent = currentChapterName;

    const fillEl = document.getElementById('fc-progress-fill');
    if (fillEl) fillEl.style.width = `${Math.round(((currentIndex + 1) / total) * 100)}%`;

    const card3d = document.getElementById('sc-fc-3d-card');
    if (card3d && card3d.classList.contains('is-flipped')) {
        card3d.style.transition = 'none';
        card3d.classList.remove('is-flipped');
        void card3d.offsetWidth;
        card3d.style.transition = '';
    }

    const frontBadge = document.getElementById('fc-front-badge');
    const backBadge = document.getElementById('fc-back-badge');
    const frontSpeak = document.getElementById('fc-front-speak-btn');
    const wordVnEl = document.getElementById('word-vn');
    const frontReadingEl = document.getElementById('fc-front-reading');
    const listenPromptEl = document.getElementById('listen-prompt');

    const isKanjiFlashcardMode = ['kanji_to_all', 'hira_to_kanji', 'vn_to_kanji'].includes(currentMode);
    const isAnyKanjiCard = isKanjiFlashcardMode || card.isKanjiLesson || card.isSingleKanji;

    let badgeText = card.tag || (currentMode === 'listening' ? 'Luyện Nghe' : 'Từ vựng');
    if (currentMode === 'kanji_to_all') {
        badgeText = 'Kanji ➔ Hán-Việt • Hira • Nghĩa';
    } else if (currentMode === 'hira_to_kanji') {
        badgeText = card.reading ? 'Hiragana ➔ Kanji • Hán-Việt' : 'Hán-Việt ➔ Kanji';
    } else if (currentMode === 'vn_to_kanji') {
        badgeText = 'Nghĩa Việt ➔ Kanji • Hira';
    }
    if (frontBadge) frontBadge.textContent = badgeText;
    if (backBadge) backBadge.textContent = card.tag || 'Đáp án';

    // 1. Render MẶT TRƯỚC (Front Face)
    if (currentMode === 'kanji_to_all') {
        wordVnEl.innerHTML = formatStudyJpTermHtml(card.term);
        wordVnEl.className = card.isSingleKanji ? 'sc-fc-word is-japanese is-kanji-hero' : 'sc-fc-word is-japanese';
        wordVnEl.style.display = 'block';
        if (frontReadingEl) frontReadingEl.style.display = 'none';
        if (listenPromptEl) listenPromptEl.style.display = 'none';
        if (frontSpeak) frontSpeak.style.display = 'none';
    } else if (currentMode === 'hira_to_kanji') {
        if (card.reading) {
            wordVnEl.innerHTML = formatStudyJpTermHtml(card.reading);
            wordVnEl.className = 'sc-fc-word is-japanese';
            if (frontSpeak) frontSpeak.style.display = 'inline-flex';
        } else {
            wordVnEl.textContent = card.hanViet || card.meaning;
            wordVnEl.className = 'sc-fc-word is-vietnamese';
            if (frontSpeak) frontSpeak.style.display = 'none';
        }
        wordVnEl.style.display = 'block';
        if (frontReadingEl) frontReadingEl.style.display = 'none';
        if (listenPromptEl) listenPromptEl.style.display = 'none';
    } else if (currentMode === 'vn_to_kanji') {
        wordVnEl.textContent = card.meaning;
        wordVnEl.className = 'sc-fc-word is-vietnamese';
        wordVnEl.style.display = 'block';
        if (frontReadingEl) frontReadingEl.style.display = 'none';
        if (listenPromptEl) listenPromptEl.style.display = 'none';
        if (frontSpeak) frontSpeak.style.display = 'none';
    } else if (currentMode === 'jp_to_vn') {
        // Từ gốc tiếng Nhật ở mặt trước (nếu có chữ Kanji thì ẩn phiên âm Hiragana ở mặt trước, chỉ hiện khi lật thẻ)
        wordVnEl.innerHTML = formatStudyJpTermHtml(card.term);
        wordVnEl.className = 'sc-fc-word is-japanese';
        wordVnEl.style.display = 'block';

        const hasKanjiInTerm = /[\u4e00-\u9faf\u3400-\u4dbf]/.test(card.term || '');
        if (frontReadingEl) {
            if (card.reading && !hasKanjiInTerm) {
                frontReadingEl.textContent = card.reading;
                frontReadingEl.style.display = 'block';
            } else {
                frontReadingEl.textContent = '';
                frontReadingEl.style.display = 'none';
            }
        }
        if (listenPromptEl) listenPromptEl.style.display = 'none';
        if (frontSpeak) frontSpeak.style.display = 'inline-flex';
    } else if (currentMode === 'flashcard') {
        // Nghĩa Việt ở mặt trước -> đoán tiếng Nhật
        if (card.isKanjiLesson) {
            wordVnEl.innerHTML = formatStudyJpTermHtml(card.term);
        } else {
            wordVnEl.textContent = card.meaning;
        }
        wordVnEl.className = card.isKanjiLesson ? 'sc-fc-word is-japanese' : 'sc-fc-word is-vietnamese';
        wordVnEl.style.display = 'block';

        if (frontReadingEl) frontReadingEl.style.display = 'none';
        if (listenPromptEl) listenPromptEl.style.display = 'none';
        if (frontSpeak) frontSpeak.style.display = 'none';
    } else {
        // Luyện nghe
        wordVnEl.style.display = 'none';
        if (frontReadingEl) frontReadingEl.style.display = 'none';
        if (listenPromptEl) listenPromptEl.style.display = 'inline-flex';
        if (frontSpeak) frontSpeak.style.display = 'none';
        setTimeout(() => playAudio(null), 160);
    }

    // 2. Render MẶT SAU (Back Face)
    const backBodyEl = document.querySelector('.sc-fc-back-body');
    if (backBodyEl) {
        backBodyEl.classList.toggle('is-kanji-back', isAnyKanjiCard);
    }
    const backTermEl = document.getElementById('word-jp');
    const backReadingEl = document.getElementById('fc-back-reading');
    const backHvEl = document.getElementById('fc-back-hanviet');
    const backMeaningEl = document.getElementById('fc-back-meaning');
    const examplesBox = document.getElementById('fc-examples-box');

    if (backTermEl) backTermEl.innerHTML = formatStudyJpTermHtml(card.term);
    if (backReadingEl) {
        if (card.reading) {
            backReadingEl.textContent = isAnyKanjiCard ? card.reading : `(${card.reading})`;
            backReadingEl.style.display = 'inline-flex';
        } else {
            backReadingEl.style.display = 'none';
        }
    }
    if (backHvEl) {
        if (card.hanViet) {
            backHvEl.textContent = card.hanViet;
            backHvEl.style.display = 'inline-flex';
        } else {
            backHvEl.style.display = 'none';
        }
    }
    if (backMeaningEl) {
        backMeaningEl.textContent = card.meaning;
    }

    // Tag bộ thủ cho chữ Kanji đơn
    renderKanjiRadicalAnswerTags(card.term);

    // Câu ví dụ thật từ data (KHÔNG hiển thị câu ví dụ cho tất cả mục Kanji!)
    if (examplesBox) {
        if (!isAnyKanjiCard && card.examples && card.examples.length > 0) {
            examplesBox.innerHTML = card.examples.map(ex => {
                const safeSpeak = escapeStudyHtml(ex.jp);
                return `
                    <div class="sc-fc-example-item">
                        <div class="sc-fc-example-top">
                            <p class="sc-fc-example-jp">${escapeStudyHtml(ex.jp)}</p>
                            <button type="button" class="sc-fc-ex-audio-btn" data-ex-speak="${safeSpeak}" onclick="playExampleAudio(this, event)" title="Nghe ví dụ">
                                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
                                </svg>
                            </button>
                        </div>
                        ${ex.vi ? `<p class="sc-fc-example-vi">${escapeStudyHtml(ex.vi)}</p>` : ''}
                    </div>
                `;
            }).join('');
            examplesBox.style.display = 'flex';
        } else {
            examplesBox.innerHTML = '';
            examplesBox.style.display = 'none';
        }
    }

    // 3. Cập nhật thanh nút Dock
    syncFlashcardDockButtons();
}

function syncFlashcardDockButtons() {
    const prevBtn = document.getElementById('prev-btn');
    const actionBtn = document.getElementById('action-btn');
    const nextBtn = document.getElementById('next-btn');

    if (prevBtn) {
        prevBtn.disabled = (currentIndex === 0 && !isShowingAnswer);
    }
    if (actionBtn) {
        actionBtn.textContent = isShowingAnswer ? 'Lật lại' : 'Hiện nghĩa';
        actionBtn.classList.toggle('is-flipped', isShowingAnswer);
    }
    if (nextBtn) {
        nextBtn.textContent = (currentIndex === studyCards.length - 1 && isShowingAnswer) ? 'Hoàn thành ✓' : 'Sau →';
    }
}

function toggleFlipCard(event) {
    if (event) event.stopPropagation();
    if (!is3DFlashcardUI()) {
        handleActionClick(event);
        return;
    }
    const card3d = document.getElementById('sc-fc-3d-card');
    if (!card3d) return;
    isShowingAnswer = !isShowingAnswer;
    card3d.classList.toggle('is-flipped', isShowingAnswer);
    syncFlashcardDockButtons();
}

function showAnswer() {
    if (!is3DFlashcardUI()) {
        renderLegacyFlashcardAnswer();
        return;
    }
    const card3d = document.getElementById('sc-fc-3d-card');
    isShowingAnswer = true;
    if (card3d) card3d.classList.add('is-flipped');
    syncFlashcardDockButtons();
}

function hideAnswer() {
    if (!is3DFlashcardUI()) {
        showQuestion();
        return;
    }
    const card3d = document.getElementById('sc-fc-3d-card');
    isShowingAnswer = false;
    if (card3d) card3d.classList.remove('is-flipped');
    syncFlashcardDockButtons();
}

function playAudio(event) {
    if (event) event.stopPropagation();
    const card = getCurrentCard();
    if (card && card.speakText && typeof speakJapanese === 'function') {
        speakJapanese(card.speakText);
    }
}

function playExampleAudio(btn, event) {
    if (event) event.stopPropagation();
    const txt = btn ? btn.getAttribute('data-ex-speak') : '';
    if (txt && typeof speakJapanese === 'function') {
        speakJapanese(txt);
    }
}

function nextQuestion(event) {
    if (event) event.stopPropagation();
    if (wordClickTimeout) {
        clearTimeout(wordClickTimeout);
        wordClickTimeout = null;
    }
    if (!isShowingAnswer) {
        showAnswer();
        return;
    }
    currentIndex++;
    if (currentIndex >= studyCards.length) {
        showEndScreen();
    } else {
        showQuestion();
    }
}

function prevQuestion(event) {
    if (event) event.stopPropagation();
    if (wordClickTimeout) {
        clearTimeout(wordClickTimeout);
        wordClickTimeout = null;
    }
    if (isShowingAnswer) {
        hideAnswer();
        return;
    }
    if (currentIndex > 0) {
        currentIndex--;
        showQuestion();
    }
}

function showEndScreen() {
    document.getElementById('flashcard-content').style.display = 'none';
    document.getElementById('flashcard-header').style.display = 'none';
    const track = document.getElementById('fc-progress-track');
    if (track) track.style.display = 'none';
    document.getElementById('end-screen').style.display = 'block';

    const sumEl = document.getElementById('sc-end-summary');
    if (sumEl) sumEl.textContent = `Bạn đã hoàn thành ${studyCards.length} thẻ (${currentChapterName}).`;

    const btnMarked = document.getElementById('btn-review-marked');
    if (markedQuestions.size > 0) {
        btnMarked.innerText = `⭐ Ôn câu đã đánh dấu (${markedQuestions.size})`;
        btnMarked.style.display = 'inline-flex';
    } else {
        btnMarked.style.display = 'none';
    }
}

function toggleMark(event) {
    if (event) event.stopPropagation();
    const card = getCurrentCard();
    if (!card) return;

    if (markedQuestions.has(card.id)) {
        markedQuestions.delete(card.id);
    } else {
        markedQuestions.add(card.id);
    }
    updateStarUI();
}

function updateStarUI() {
    const card = getCurrentCard();
    const starBtn = document.getElementById('star-btn');
    if (!starBtn || !card) return;

    if (markedQuestions.has(card.id)) {
        starBtn.innerText = '★';
        starBtn.classList.add('marked');
    } else {
        starBtn.innerText = '☆';
        starBtn.classList.remove('marked');
    }
}

function hideKanjiRadicalAnswerTags() {
    const el = document.getElementById('kanji-radical-tags');
    if (el) {
        el.style.display = 'none';
        el.innerHTML = '';
    }
}

function renderKanjiRadicalAnswerTags(kanjiChar) {
    if (typeof getKanjiRadicalTagInfo !== 'function') {
        hideKanjiRadicalAnswerTags();
        return;
    }
    const info = getKanjiRadicalTagInfo(kanjiChar);
    if (!info || !info.primaryRadical) {
        hideKanjiRadicalAnswerTags();
        return;
    }

    let container = document.getElementById('kanji-radical-tags');
    if (!container) {
        const answerBox = document.querySelector('.answer-box');
        if (!answerBox) return;
        container = document.createElement('div');
        container.id = 'kanji-radical-tags';
        container.className = 'kanji-radical-tags-row';
        const speakBtn = document.getElementById('speak-btn');
        if (speakBtn && speakBtn.parentNode === answerBox) {
            answerBox.insertBefore(container, speakBtn);
        } else {
            answerBox.appendChild(container);
        }
    }

    container.textContent = '';
    const primarySpan = document.createElement('span');
    primarySpan.className = 'krt-pill krt-primary';
    primarySpan.textContent = `📌 ${info.primaryRadical}`;
    container.appendChild(primarySpan);

    const comps = (info.radicals || []).filter(r => r !== info.primaryRadical);
    comps.forEach(rad => {
        const compSpan = document.createElement('span');
        compSpan.className = 'krt-pill krt-comp';
        compSpan.textContent = `🧩 ${rad}`;
        container.appendChild(compSpan);
    });

    container.style.display = 'flex';
}

function restartAll(event) {
    if (event) event.stopPropagation();
    if (typeof customRestartHandler === 'function') {
        customRestartHandler();
    } else if (typeof startReview === 'function') {
        startReview();
    }
}

function reviewMarked(event) {
    if (event) event.stopPropagation();
    if (markedQuestions.size === 0) return;

    studyCards = studyCards.filter(c => markedQuestions.has(c.id));
    questions = studyCards.map(c => c.id);
    currentChapterName = "⭐ Đã đánh dấu";
    initRound();
}

function handleCardMouseDown(event) {
    cardMouseDownPos = { x: event.clientX, y: event.clientY };
    const sel = window.getSelection();
    hadSelectionOnMouseDown = !!(sel && sel.toString().trim().length > 0);
}

function handleCardTouchStart(event) {
    if (event.touches && event.touches.length > 0) {
        cardMouseDownPos = { x: event.touches[0].clientX, y: event.touches[0].clientY };
        const sel = window.getSelection();
        hadSelectionOnMouseDown = !!(sel && sel.toString().trim().length > 0);
    }
}

function returnToMenu(event) {
    if (event) event.stopPropagation();
    if (wordClickTimeout) {
        clearTimeout(wordClickTimeout);
        wordClickTimeout = null;
    }
    const flashcardEl = document.getElementById('flashcard');
    const kanjiDictEl = document.getElementById('kanji-dict-view');
    const menuEl = document.getElementById('menu');
    if (flashcardEl) flashcardEl.style.display = 'none';
    if (kanjiDictEl) kanjiDictEl.style.display = 'none';
    if (menuEl) menuEl.style.display = 'block';
    if (typeof syncHomeBackdropState === 'function') syncHomeBackdropState();
    if (typeof stopAudio === 'function') stopAudio();
}

function handleActionClick(event) {
    if (event) event.stopPropagation();
    if (wordClickTimeout) {
        clearTimeout(wordClickTimeout);
        wordClickTimeout = null;
    }
    handleMainLogic();
}

function handleCardClick(event) {
    if (typeof isVocabSearchModalOpen === 'function' && isVocabSearchModalOpen()) return;
    const endScreen = document.getElementById('end-screen');
    if (endScreen && endScreen.style.display === 'block') return;
    if (event.target.closest('button') || event.target.closest('input') || event.target.closest('.listen-prompt')) return;

    if (hadSelectionOnMouseDown) {
        hadSelectionOnMouseDown = false;
        cardMouseDownPos = null;
        return;
    }

    if (cardMouseDownPos && event.clientX !== undefined && event.clientX !== 0) {
        const dx = Math.abs(event.clientX - cardMouseDownPos.x);
        const dy = Math.abs(event.clientY - cardMouseDownPos.y);
        cardMouseDownPos = null;
        if (dx > 6 || dy > 6) return;
    }
    cardMouseDownPos = null;

    const currentSel = window.getSelection();
    if (currentSel && currentSel.toString().trim().length > 0) return;

    if (is3DFlashcardUI()) {
        toggleFlipCard(null);
    } else {
        handleMainLogic();
    }
}

function handleMainLogic() {
    if (wordClickTimeout) {
        clearTimeout(wordClickTimeout);
        wordClickTimeout = null;
    }
    if (!isShowingAnswer) {
        showAnswer();
    } else {
        nextQuestion();
    }
}

// ==========================================================================
// 4. TƯƠNG THÍCH NGƯỢC CHO TRANG LEGACY (kanji.html)
// ==========================================================================

function renderLegacyFlashcardQuestion(card) {
    const progressEl = document.getElementById('progress');
    if (progressEl) progressEl.innerText = `${currentChapterName} | Câu ${currentIndex + 1}/${studyCards.length}`;

    const wordVnEl = document.getElementById('word-vn');
    const wordJpEl = document.getElementById('word-jp');
    const listenPromptEl = document.getElementById('listen-prompt');
    const speakBtnEl = document.getElementById('speak-btn');
    const actionBtnEl = document.getElementById('action-btn');
    const prevBtnEl = document.getElementById('prev-btn');

    if (wordJpEl) wordJpEl.style.display = 'none';
    if (speakBtnEl) speakBtnEl.style.display = 'none';
    hideKanjiRadicalAnswerTags();

    if (currentMode === 'flashcard') {
        if (wordVnEl) { wordVnEl.innerText = card.meaning; wordVnEl.style.display = 'flex'; }
        if (listenPromptEl) listenPromptEl.style.display = 'none';
    } else if (currentMode === 'jp_to_vn') {
        const hasKanjiInTerm = /[\u4e00-\u9faf\u3400-\u4dbf]/.test(card.term || '');
        if (wordVnEl) { wordVnEl.innerText = hasKanjiInTerm ? card.term : card.jpFull; wordVnEl.style.display = 'flex'; }
        if (listenPromptEl) listenPromptEl.style.display = 'none';
    } else {
        if (wordVnEl) wordVnEl.style.display = 'none';
        if (listenPromptEl) listenPromptEl.style.display = 'flex';
        setTimeout(() => playAudio(null), 150);
    }

    if (actionBtnEl) {
        actionBtnEl.innerText = 'Xem đáp án (Enter)';
        actionBtnEl.classList.remove('btn-finish');
    }
    if (prevBtnEl) prevBtnEl.style.display = (currentIndex === 0) ? 'none' : 'block';
}

function renderLegacyAnswerContent(answerElement, mainText, hanViet) {
    if (!answerElement) return;
    if (!hanViet) {
        answerElement.innerText = mainText;
        answerElement.style.display = 'block';
        return;
    }
    answerElement.textContent = '';

    const mainSpan = document.createElement('span');
    mainSpan.className = 'word-jp-main';
    mainSpan.textContent = mainText;
    answerElement.appendChild(mainSpan);

    const hvSpan = document.createElement('span');
    hvSpan.className = 'word-han-viet';
    hvSpan.textContent = hanViet;
    answerElement.appendChild(hvSpan);

    answerElement.style.display = 'block';
}

function renderLegacyFlashcardAnswer() {
    const card = getCurrentCard();
    if (!card) return;
    isShowingAnswer = true;

    const vnElement = document.getElementById('word-vn');
    const answerElement = document.getElementById('word-jp');
    if (currentMode === 'flashcard') {
        if (vnElement) { vnElement.innerText = card.meaning; vnElement.style.display = 'flex'; }
        renderLegacyAnswerContent(answerElement, card.jpFull, card.hanViet);
    } else if (currentMode === 'jp_to_vn') {
        if (vnElement) { vnElement.innerText = card.jpFull; vnElement.style.display = 'flex'; }
        renderLegacyAnswerContent(answerElement, card.meaning, card.hanViet);
    } else {
        if (vnElement) { vnElement.innerText = card.meaning; vnElement.style.display = 'flex'; }
        renderLegacyAnswerContent(answerElement, card.jpFull, card.hanViet);
    }
    const lp = document.getElementById('listen-prompt');
    const sb = document.getElementById('speak-btn');
    if (lp) lp.style.display = 'none';
    if (sb) sb.style.display = 'flex';
    renderKanjiRadicalAnswerTags(card.term);

    const prevBtn = document.getElementById('prev-btn');
    if (prevBtn) prevBtn.style.display = 'block';

    const actionBtn = document.getElementById('action-btn');
    if (actionBtn) {
        actionBtn.innerText = (currentIndex === studyCards.length - 1) ? 'Kết thúc' : 'Tiếp theo';
        actionBtn.classList.toggle('btn-finish', currentIndex === studyCards.length - 1);
    }
}
