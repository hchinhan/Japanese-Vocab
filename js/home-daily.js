/**
 * File: js/home-daily.js
 * Góc Nhật Hôm Nay trên Trang chủ:
 *   1. Câu nói / Tục ngữ tiếng Nhật mỗi ngày (名言・ことわざ) có Furigana, nghĩa & từ khóa
 *   2. Đố vui 1 chạm (Kanji dễ nhầm từ KANJI_NETWORK_DATA, Từ vựng N5–N4, Luyện nghe)
 *   3. Tin ngắn NHK Easy (nhkeasier.com RSS qua rss2json + cache localStorage + fallback offline)
 *      kèm trình đọc bài viết có bật/tắt Furigana & phát âm ngay trong app
 */

// ==========================================================================
// 1. KHO CÂU NÓI & TỤC NGỮ NHẬT CẤP ĐỘ N5–N4 (名言・ことわざ)
// ==========================================================================

const DAILY_JP_QUOTES = [
    {
        tag: 'Kiên trì',
        rubyHtml: '<ruby>継続<rt>けいぞく</rt></ruby>は<ruby>力<rt>ちから</rt></ruby>なり',
        plainJp: '継続は力なり',
        reading: 'けいぞくは ちからなり',
        vi: 'Kiên trì chính là sức mạnh.',
        vocab: [
            { jp: '継続', hira: 'けいぞく', vi: 'duy trì' },
            { jp: '力', hira: 'ちから', vi: 'sức mạnh' }
        ]
    },
    {
        tag: 'Ý chí',
        rubyHtml: '<ruby>七転<rt>ななころ</rt></ruby>び<ruby>八起<rt>やお</rt></ruby>き',
        plainJp: '七転び八起き',
        reading: 'ななころび やおき',
        vi: 'Bảy lần vấp ngã, tám lần đứng dậy.',
        vocab: [
            { jp: '七', hira: 'なな', vi: 'bảy' },
            { jp: '起きる', hira: 'おきる', vi: 'đứng dậy' }
        ]
    },
    {
        tag: 'Trân trọng',
        rubyHtml: '<ruby>一期一会<rt>いちごいちえ</rt></ruby>',
        plainJp: '一期一会',
        reading: 'いちご いちえ',
        vi: 'Mỗi cuộc gặp gỡ trong đời là duy nhất — hãy trân trọng hiện tại.',
        vocab: [
            { jp: '一', hira: 'いち', vi: 'một' },
            { jp: '会う', hira: 'あう', vi: 'gặp gỡ' }
        ]
    },
    {
        tag: 'Học tập',
        rubyHtml: '<ruby>失敗<rt>しっぱい</rt></ruby>は<ruby>成功<rt>せいこう</rt></ruby>の<ruby>母<rt>はは</rt></ruby>',
        plainJp: '失敗は成功の母',
        reading: 'しっぱいは せいこうの はは',
        vi: 'Thất bại là mẹ của thành công.',
        vocab: [
            { jp: '失敗', hira: 'しっぱい', vi: 'thất bại' },
            { jp: '成功', hira: 'せいこう', vi: 'thành công' },
            { jp: '母', hira: 'はは', vi: 'mẹ' }
        ]
    },
    {
        tag: 'Khởi đầu',
        rubyHtml: '<ruby>千里<rt>せんり</rt></ruby>の<ruby>道<rt>みち</rt></ruby>も<ruby>一歩<rt>いっぽ</rt></ruby>から',
        plainJp: '千里の道も一歩から',
        reading: 'せんりの みちも いっぽから',
        vi: 'Đường dài ngàn dặm cũng bắt đầu từ bước chân đầu tiên.',
        vocab: [
            { jp: '道', hira: 'みち', vi: 'con đường' },
            { jp: '一歩', hira: 'いっぽ', vi: 'một bước' }
        ]
    },
    {
        tag: 'Tích lũy',
        rubyHtml: '<ruby>塵<rt>ちり</rt></ruby>も<ruby>積<rt>つ</rt></ruby>もれば<ruby>山<rt>やま</rt></ruby>となる',
        plainJp: '塵も積もれば山となる',
        reading: 'ちりも つもれば やまとなる',
        vi: 'Tích tiểu thành đại — hạt bụi tích lại cũng thành ngọn núi.',
        vocab: [
            { jp: '積もる', hira: 'つもる', vi: 'tích tụ' },
            { jp: '山', hira: 'やま', vi: 'ngọn núi' }
        ]
    },
    {
        tag: 'Tích cực',
        rubyHtml: '<ruby>笑<rt>わら</rt></ruby>う<ruby>門<rt>かど</rt></ruby>には<ruby>福来<rt>ふくきた</rt></ruby>る',
        plainJp: '笑う門には福来る',
        reading: 'わらう かどには ふくきたる',
        vi: 'May mắn sẽ gõ cửa những ngôi nhà tràn ngập tiếng cười.',
        vocab: [
            { jp: '笑う', hira: 'わらう', vi: 'cười' },
            { jp: '門', hira: 'かど', vi: 'cổng nhà' }
        ]
    },
    {
        tag: 'Hành động',
        rubyHtml: '<ruby>思<rt>おも</rt></ruby>い<ruby>立<rt>た</rt></ruby>ったが<ruby>吉日<rt>きちじつ</rt></ruby>',
        plainJp: '思い立ったが吉日',
        reading: 'おもいたったが きちじつ',
        vi: 'Ngày tốt nhất để bắt đầu chính là ngay lúc bạn nảy ra ý định.',
        vocab: [
            { jp: '思う', hira: 'おもう', vi: 'nghĩ' },
            { jp: '立つ', hira: 'たつ', vi: 'đứng lên' }
        ]
    },
    {
        tag: 'Bền bỉ',
        rubyHtml: '<ruby>石<rt>いし</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>にも<ruby>三年<rt>さんねん</rt></ruby>',
        plainJp: '石の上にも三年',
        reading: 'いしの うえにも さんねん',
        vi: 'Ngồi trên tảng đá lạnh 3 năm đá cũng ấm — kiên nhẫn ắt thành công.',
        vocab: [
            { jp: '石', hira: 'いし', vi: 'hòn đá' },
            { jp: '三年', hira: 'さんねん', vi: '3 năm' }
        ]
    },
    {
        tag: 'Học ngoại ngữ',
        rubyHtml: '<ruby>習<rt>なら</rt></ruby>うより<ruby>慣<rt>な</rt></ruby>れろ',
        plainJp: '習うより慣れろ',
        reading: 'ならうより なれろ',
        vi: 'Thực hành cho quen tốt hơn là chỉ học lý thuyết suông.',
        vocab: [
            { jp: '習う', hira: 'ならう', vi: 'học' },
            { jp: '慣れる', hira: 'なれる', vi: 'làm quen' }
        ]
    },
    {
        tag: 'Đam mê',
        rubyHtml: '<ruby>好<rt>す</rt></ruby>きこそ<ruby>物<rt>もの</rt></ruby>の<ruby>上手<rt>じょうず</rt></ruby>なれ',
        plainJp: '好きこそ物の上手なれ',
        reading: 'すきこそ ものの じょうずなれ',
        vi: 'Yêu thích điều gì thì tự nhiên sẽ giỏi điều đó.',
        vocab: [
            { jp: '好き', hira: 'すき', vi: 'thích' },
            { jp: '上手', hira: 'じょうず', vi: 'giỏi' }
        ]
    },
    {
        tag: 'Bình tĩnh',
        rubyHtml: '<ruby>急<rt>いそ</rt></ruby>がば<ruby>回<rt>まわ</rt></ruby>れ',
        plainJp: '急がば回れ',
        reading: 'いそがば まわれ',
        vi: 'Dục tốc bất đạt — càng vội càng nên đi đường chắc chắn.',
        vocab: [
            { jp: '急ぐ', hira: 'いそぐ', vi: 'vội vàng' },
            { jp: '回る', hira: 'まわる', vi: 'đi vòng' }
        ]
    },
    {
        tag: 'Hòa thuận',
        rubyHtml: '<ruby>雨降<rt>あめふ</rt></ruby>って<ruby>地<rt>じ</rt></ruby><ruby>固<rt>かた</rt></ruby>まる',
        plainJp: '雨降って地固まる',
        reading: 'あめふって じかたまる',
        vi: 'Sau cơn mưa đất càng thêm chắc — qua khó khăn mọi thứ càng bền chặt.',
        vocab: [
            { jp: '雨', hira: 'あめ', vi: 'mưa' },
            { jp: '降る', hira: 'ふる', vi: 'rơi' }
        ]
    },
    {
        tag: 'Tự tin',
        rubyHtml: '<ruby>今日<rt>きょう</rt></ruby>できることを<ruby>明日<rt>あした</rt></ruby>に<ruby>延<rt>の</rt></ruby>ばすな',
        plainJp: '今日できることを明日に延ばすな',
        reading: 'きょう できることを あしたに のばすな',
        vi: 'Việc hôm nay làm được chớ để ngày mai.',
        vocab: [
            { jp: '今日', hira: 'きょう', vi: 'hôm nay' },
            { jp: '明日', hira: 'あした', vi: 'ngày mai' }
        ]
    },
    {
        tag: 'Cơ hội',
        rubyHtml: '<ruby>時間<rt>じかん</rt></ruby>は<ruby>金<rt>かね</rt></ruby>なり',
        plainJp: '時間は金なり',
        reading: 'じかんは かねなり',
        vi: 'Thời gian là vàng bạc.',
        vocab: [
            { jp: '時間', hira: 'じかん', vi: 'thời gian' },
            { jp: '金', hira: 'かね', vi: 'tiền bạc' }
        ]
    },
    {
        tag: 'Khiêm tốn',
        rubyHtml: '<ruby>実<rt>みの</rt></ruby>るほど<ruby>頭<rt>こうべ</rt></ruby>を<ruby>垂<rt>た</rt></ruby>れる<ruby>稲穂<rt>いなほ</rt></ruby>かな',
        plainJp: '実るほど頭を垂れる稲穂かな',
        reading: 'みのるほど こうべを たれる いなほかな',
        vi: 'Bông lúa càng chín càng cúi đầu — người càng giỏi càng khiêm nhường.',
        vocab: [
            { jp: '頭', hira: 'あたま / こうべ', vi: 'đầu' },
            { jp: '実る', hira: 'みのる', vi: 'kết trái' }
        ]
    }
];

let currentDailyQuoteIdx = -1;
let showDailyQuoteFurigana = true;

function getDayOfYearIndex(len) {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const dayOfYear = Math.floor((now - start) / 86400000);
    return dayOfYear % len;
}

function initDailyQuote() {
    if (currentDailyQuoteIdx < 0) {
        currentDailyQuoteIdx = getDayOfYearIndex(DAILY_JP_QUOTES.length);
    }
    renderDailyQuoteCard();
}

function nextDailyQuote() {
    currentDailyQuoteIdx = (currentDailyQuoteIdx + 1) % DAILY_JP_QUOTES.length;
    renderDailyQuoteCard(true);
}

function toggleDailyQuoteFurigana() {
    showDailyQuoteFurigana = !showDailyQuoteFurigana;
    renderDailyQuoteCard(false);
}

function speakDailyQuote() {
    const q = DAILY_JP_QUOTES[currentDailyQuoteIdx];
    if (q && typeof speakJapanese === 'function') {
        speakJapanese(q.plainJp);
    }
}

function renderDailyQuoteCard(animate = false) {
    const bodyEl = document.getElementById('hd-quote-body');
    const tagEl = document.getElementById('hd-quote-tag');
    const furiBtn = document.getElementById('hd-quote-furi-btn');
    if (!bodyEl) return;

    const q = DAILY_JP_QUOTES[currentDailyQuoteIdx] || DAILY_JP_QUOTES[0];
    if (tagEl) tagEl.textContent = q.tag;
    if (furiBtn) furiBtn.classList.toggle('active', showDailyQuoteFurigana);

    const vocabChips = (q.vocab || []).map(v => {
        const safeSpeak = String(v.hira || v.jp).replace(/'/g, "\\'");
        return `
            <button type="button" class="hdq-vocab-chip" onclick="if(typeof speakJapanese==='function') speakJapanese('${safeSpeak}')" title="Nghe phát âm">
                <span class="hdq-vc-jp">${v.jp}</span>
                <span class="hdq-vc-vi">${v.vi}</span>
            </button>
        `;
    }).join('');

    bodyEl.innerHTML = `
        <div class="hdq-jp ${showDailyQuoteFurigana ? '' : 'hide-furigana'}">${q.rubyHtml}</div>
        <div class="hdq-vi">${q.vi}</div>
        <div class="hdq-vocab-row">${vocabChips}</div>
    `;

    if (animate) {
        bodyEl.classList.remove('hd-fade');
        void bodyEl.offsetWidth;
        bodyEl.classList.add('hd-fade');
    }
}

// ==========================================================================
// 2. MINI ĐỐ VUI 1 CHẠM (KANJI DỄ NHẦM • TỪ VỰNG • NGHE)
// ==========================================================================

let homeQuizMode = 'kanji_sim';   // 'kanji_sim' | 'vocab' | 'listen'
let currentHomeQuiz = null;
let homeQuizAnswered = false;
let homeQuizStreak = 0;

function setHomeQuizMode(mode) {
    homeQuizMode = mode;
    ['kanji_sim', 'vocab', 'listen'].forEach(m => {
        document.getElementById(`hd-quiz-tab-${m}`)?.classList.toggle('active', m === mode);
    });
    generateHomeMiniQuiz();
}

function shuffleQuizArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function buildKanjiLookalikeQuiz() {
    if (typeof KANJI_NETWORK_DATA === 'undefined' || typeof getUnifiedKanjiCatalog !== 'function') {
        return null;
    }
    const catalog = getUnifiedKanjiCatalog();
    const byChar = new Map();
    catalog.forEach(it => {
        if (it && it.char && !it.isRadicalOnly && it.hanViet) byChar.set(it.char, it);
    });

    // Tìm các chữ có ít nhất 3 chữ tương đồng thị giác trong kho N5–N4
    const richChars = [];
    byChar.forEach((item, ch) => {
        const net = KANJI_NETWORK_DATA[ch];
        if (!net || !Array.isArray(net.sim)) return;
        const validSims = net.sim.filter(pair => byChar.has(pair[0]) && pair[0] !== ch);
        if (validSims.length >= 3) {
            richChars.push({ item, sims: validSims });
        }
    });

    if (richChars.length === 0) return null;
    const picked = richChars[Math.floor(Math.random() * richChars.length)];
    const distractors = shuffleQuizArr(picked.sims.slice(0, 6)).slice(0, 3).map(p => byChar.get(p[0]));

    const target = picked.item;
    const options = shuffleQuizArr([target, ...distractors]).map(it => ({
        label: it.char,
        sub: '',
        isCorrect: it.char === target.char,
        reveal: `${it.char} • ${it.hanViet}${it.meaning ? ' (' + it.meaning + ')' : ''}`
    }));

    const promptMean = target.meaning && target.meaning.toLowerCase() !== target.hanViet.toLowerCase()
        ? ` — ${target.meaning}`
        : '';

    return {
        type: 'kanji_sim',
        promptPrefix: 'Chọn chữ Kanji đúng:',
        promptMain: `${target.hanViet}${promptMean}`,
        speakText: target.char,
        optionStyle: 'kanji-grid',
        options,
        explanation: `${target.char} là ${target.hanViet}${promptMean} (${target.level || 'N5'})`
    };
}

function buildVocabOrListenQuiz(isListen = false) {
    if (typeof buildSpotlightPool !== 'function') return null;
    const rawPool = buildSpotlightPool().filter(it => it && it.jp && it.vn && it.vn.length <= 42);
    if (rawPool.length < 4) return null;

    const target = rawPool[Math.floor(Math.random() * rawPool.length)];
    const seenVn = new Set([target.vn.toLowerCase()]);
    const distractors = [];
    let tries = 0;
    while (distractors.length < 3 && tries < 60) {
        tries++;
        const cand = rawPool[Math.floor(Math.random() * rawPool.length)];
        const normVn = cand.vn.toLowerCase();
        if (!seenVn.has(normVn) && cand.jp !== target.jp) {
            seenVn.add(normVn);
            distractors.push(cand);
        }
    }
    if (distractors.length < 3) return null;

    const options = shuffleQuizArr([target, ...distractors]).map(it => ({
        label: isListen ? it.jp.replace(/\s*\([^)]*\)\s*$/, '') : it.vn,
        sub: isListen ? it.vn : '',
        isCorrect: it.jp === target.jp,
        reveal: `${it.jp} — ${it.vn}`
    }));

    return {
        type: isListen ? 'listen' : 'vocab',
        promptPrefix: isListen ? 'Nghe và chọn từ đúng:' : `Nghĩa của từ (${target.source}):`,
        promptMain: isListen ? '' : target.jp,
        speakText: target.speakText || target.jp,
        optionStyle: 'text-grid',
        options,
        explanation: `${target.jp} — ${target.vn}`
    };
}

function generateHomeMiniQuiz() {
    homeQuizAnswered = false;
    let quiz = null;
    if (homeQuizMode === 'kanji_sim') {
        quiz = buildKanjiLookalikeQuiz() || buildVocabOrListenQuiz(false);
    } else if (homeQuizMode === 'listen') {
        quiz = buildVocabOrListenQuiz(true);
    } else {
        quiz = buildVocabOrListenQuiz(false);
    }
    currentHomeQuiz = quiz;
    renderHomeMiniQuiz();
}

function playHomeQuizAudio(event) {
    if (event) event.stopPropagation();
    if (currentHomeQuiz && currentHomeQuiz.speakText && typeof speakJapanese === 'function') {
        speakJapanese(currentHomeQuiz.speakText);
    }
}

function answerHomeMiniQuiz(idx) {
    if (!currentHomeQuiz || homeQuizAnswered) return;
    homeQuizAnswered = true;
    const chosen = currentHomeQuiz.options[idx];
    if (!chosen) return;

    if (chosen.isCorrect) {
        homeQuizStreak++;
    } else {
        homeQuizStreak = 0;
    }

    const streakEl = document.getElementById('hd-quiz-streak');
    if (streakEl) {
        streakEl.textContent = homeQuizStreak > 0 ? `🔥 ${homeQuizStreak}` : '';
        streakEl.style.display = homeQuizStreak > 0 ? 'inline-flex' : 'none';
    }

    const btns = document.querySelectorAll('#hd-quiz-options .hd-quiz-opt');
    btns.forEach((btn, i) => {
        btn.disabled = true;
        const opt = currentHomeQuiz.options[i];
        if (opt.isCorrect) {
            btn.classList.add('is-correct');
        } else if (i === idx) {
            btn.classList.add('is-wrong');
        } else {
            btn.classList.add('is-dim');
        }
    });

    const feedbackEl = document.getElementById('hd-quiz-feedback');
    if (feedbackEl) {
        feedbackEl.innerHTML = `
            <span class="hdqf-msg ${chosen.isCorrect ? 'ok' : 'err'}">
                ${chosen.isCorrect ? '✓ Chính xác!' : '✕ Chưa đúng'} — ${escapeDailyHtml(currentHomeQuiz.explanation)}
            </span>
            <button type="button" class="hdqf-next-btn" onclick="generateHomeMiniQuiz()">Câu tiếp →</button>
        `;
        feedbackEl.style.display = 'flex';
    }
}

function renderHomeMiniQuiz() {
    const bodyEl = document.getElementById('hd-quiz-body');
    if (!bodyEl || !currentHomeQuiz) return;
    const q = currentHomeQuiz;

    const promptHtml = q.type === 'listen'
        ? `<div class="hdq-listen-row">
                <button type="button" class="hdq-listen-btn" onclick="playHomeQuizAudio(event)">🔊 Nghe từ vựng</button>
           </div>`
        : `<div class="hdq-prompt-row">
                <span class="hdq-prompt-main ${q.type === 'vocab' ? 'is-jp' : ''}">${escapeDailyHtml(q.promptMain)}</span>
                ${q.type === 'vocab' ? `<button type="button" class="hd-mini-audio" onclick="playHomeQuizAudio(event)" title="Nghe phát âm">🔊</button>` : ''}
           </div>`;

    const optsHtml = q.options.map((opt, idx) => `
        <button type="button" class="hd-quiz-opt ${q.optionStyle === 'kanji-grid' ? 'is-kanji-opt' : ''}" onclick="answerHomeMiniQuiz(${idx})">
            <span class="hdqo-main">${escapeDailyHtml(opt.label)}</span>
            ${opt.sub ? `<span class="hdqo-sub">${escapeDailyHtml(opt.sub)}</span>` : ''}
        </button>
    `).join('');

    bodyEl.innerHTML = `
        <div class="hdq-prompt-prefix">${escapeDailyHtml(q.promptPrefix)}</div>
        ${promptHtml}
        <div class="hd-quiz-options ${q.optionStyle === 'kanji-grid' ? 'cols-4' : 'cols-2'}" id="hd-quiz-options">
            ${optsHtml}
        </div>
        <div class="hd-quiz-feedback" id="hd-quiz-feedback" style="display: none;"></div>
    `;
}

// ==========================================================================
// 3. TIN NGẮN NHK EASY (LIVE FEED + CACHE + FALLBACK OFFLINE + READER MODAL)
// ==========================================================================

const NHK_RSS_ENDPOINT = 'https://api.rss2json.com/v1/api.json?rss_url=https://nhkeasier.com/feed/';
const NHK_CACHE_KEY = 'jp_vocab_nhk_easy_cache_v1';
const NHK_CACHE_TTL_MS = 3 * 60 * 60 * 1000; // 3 giờ

const NHK_OFFLINE_FALLBACK_STORIES = [
    {
        title: '日本のお正月と初詣',
        pubDate: 'Bài đọc mẫu • N5',
        link: 'https://nhkeasier.com/',
        thumbnail: '',
        bodyHtml: '<p><ruby>日本<rt>にほん</rt></ruby>では、1<ruby>月<rt>がつ</rt></ruby>1<ruby>日<rt>にち</rt></ruby>から3<ruby>日<rt>か</rt></ruby>まで「お<ruby>正月<rt>しょうがつ</rt></ruby>」を<ruby>祝<rt>いわ</rt></ruby>います。<ruby>多<rt>おお</rt></ruby>くの<ruby>人<rt>ひと</rt></ruby>が<ruby>家族<rt>かぞく</rt></ruby>といっしょに<ruby>神社<rt>じんじゃ</rt></ruby>や<ruby>お寺<rt>てら</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きます。</p><p>これを「<ruby>初詣<rt>はつもうで</rt></ruby>」と<ruby>言<rt>い</rt></ruby>います。<ruby>今年<rt>ことし</rt></ruby>も<ruby>元気<rt>げんき</rt></ruby>で<ruby>幸<rt>しあわ</rt></ruby>せに<ruby>暮<rt>く</rt></ruby>らせるように、お<ruby>願<rt>ねが</rt></ruby>いします。</p>',
        teaserHtml: '<ruby>日本<rt>にほん</rt></ruby>では、1<ruby>月<rt>がつ</rt></ruby>1<ruby>日<rt>にち</rt></ruby>から3<ruby>日<rt>か</rt></ruby>まで「お<ruby>正月<rt>しょうがつ</rt></ruby>」を<ruby>祝<rt>いわ</rt></ruby>います。',
        plainText: '日本では、1月1日から3日まで「お正月」を祝います。多くの人が家族といっしょに神社やお寺へ行きます。これを「初詣」と言います。今年も元気で幸せに暮らせるように、お願いします。'
    },
    {
        title: 'コンビニの便利なサービス',
        pubDate: 'Bài đọc mẫu • N5',
        link: 'https://nhkeasier.com/',
        thumbnail: '',
        bodyHtml: '<p><ruby>日本<rt>にほん</rt></ruby>の<ruby>町<rt>まち</rt></ruby>には、コンビニがたくさんあります。24<ruby>時間<rt>じかん</rt></ruby><ruby>開<rt>あ</rt></ruby>いている<ruby>店<rt>みせ</rt></ruby>が<ruby>多<rt>おお</rt></ruby>くて、とても<ruby>便利<rt>べんり</rt></ruby>です。</p><p>おにぎりやお<ruby>弁当<rt>べんとう</rt></ruby>を<ruby>買<rt>か</rt></ruby>うだけでなく、<ruby>電気代<rt>でんきだい</rt></ruby>を<ruby>払<rt>はら</rt></ruby>ったり、<ruby>荷物<rt>にもつ</rt></ruby>を<ruby>送<rt>おく</rt></ruby>ったりすることもできます。</p>',
        teaserHtml: '<ruby>日本<rt>にほん</rt></ruby>の<ruby>町<rt>まち</rt></ruby>には、コンビニがたくさんあります。24<ruby>時間<rt>じかん</rt></ruby><ruby>開<rt>あ</rt></ruby>いている<ruby>店<rt>みせ</rt></ruby>が<ruby>多<rt>おお</rt></ruby>いです。',
        plainText: '日本の町には、コンビニがたくさんあります。24時間開いている店が多くて、とても便利です。おにぎりやお弁当を買うだけでなく、電気代を払ったり、荷物を送ったりすることもできます。'
    },
    {
        title: '日本の四季と桜の季節',
        pubDate: 'Bài đọc mẫu • N4',
        link: 'https://nhkeasier.com/',
        thumbnail: '',
        bodyHtml: '<p><ruby>日本<rt>にほん</rt></ruby>には、<ruby>春<rt>はる</rt></ruby>・<ruby>夏<rt>なつ</rt></ruby>・<ruby>秋<rt>あき</rt></ruby>・<ruby>冬<rt>ふゆ</rt></ruby>の4つの<ruby>季節<rt>きせつ</rt></ruby>があります。<ruby>春<rt>はる</rt></ruby>になると、<ruby>暖<rt>あたた</rt></ruby>かくなって<ruby>桜<rt>さくら</rt></ruby>の<ruby>花<rt>はな</rt></ruby>が<ruby>咲<rt>さ</rt></ruby>きます。</p><p><ruby>公園<rt>こうえん</rt></ruby>で<ruby>友達<rt>ともだち</rt></ruby>や<ruby>家族<rt>かぞく</rt></ruby>と<ruby>桜<rt>さくら</rt></ruby>を<ruby>見<rt>み</rt></ruby>ながらごはんを<ruby>食<rt>た</rt></ruby>べることを「お<ruby>花見<rt>はなみ</rt></ruby>」と<ruby>言<rt>い</rt></ruby>います。</p>',
        teaserHtml: '<ruby>日本<rt>にほん</rt></ruby>には、<ruby>春<rt>はる</rt></ruby>・<ruby>夏<rt>なつ</rt></ruby>・<ruby>秋<rt>あき</rt></ruby>・<ruby>冬<rt>ふゆ</rt></ruby>の4つの<ruby>季節<rt>きせつ</rt></ruby>があります。',
        plainText: '日本には、春・夏・秋・冬の4つの季節があります。春になると、暖かくなって桜の花が咲きます。公園で友達や家族と桜を見ながらごはんを食べることを「お花見」と言います。'
    }
];

let currentNhkStories = [];
let activeNhkStoryIdx = -1;
let nhkReaderShowFurigana = true;

function escapeDailyHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

/**
 * Làm sạch HTML từ nguồn RSS NHK Easier: CHỈ giữ thẻ an toàn <p>, <ruby>, <rt>, <rp>, <br>
 */
function sanitizeNhkArticleHtml(rawHtml) {
    if (!rawHtml) return { bodyHtml: '', teaserHtml: '', plainText: '', thumbnail: '' };
    const parser = new DOMParser();
    const doc = parser.parseFromString(rawHtml, 'text/html');

    let thumbnail = '';
    const imgEl = doc.querySelector('img[src]');
    if (imgEl) {
        const src = imgEl.getAttribute('src') || '';
        if (/^https:\/\/nhkeasier\.com\/media\//i.test(src)) {
            thumbnail = src;
        }
    }

    const walk = (node) => {
        if (node.nodeType === Node.TEXT_NODE) {
            return escapeDailyHtml(node.textContent || '');
        }
        if (node.nodeType !== Node.ELEMENT_NODE) return '';
        const tag = node.tagName.toLowerCase();
        if (['script', 'style', 'iframe', 'object', 'embed', 'img', 'audio', 'video'].includes(tag)) {
            return '';
        }
        const inner = Array.from(node.childNodes).map(walk).join('');
        if (['p', 'ruby', 'rt', 'rp'].includes(tag)) {
            return `<${tag}>${inner}</${tag}>`;
        }
        if (tag === 'br') return '<br>';
        return inner;
    };

    const paragraphs = Array.from(doc.querySelectorAll('p'));
    let bodyHtml = '';
    let teaserHtml = '';
    if (paragraphs.length > 0) {
        const cleanParas = paragraphs.map(p => walk(p)).filter(s => s.replace(/<[^>]+>/g, '').trim().length > 0);
        bodyHtml = cleanParas.join('');
        teaserHtml = cleanParas[0] ? cleanParas[0].replace(/^<p>|<\/p>$/g, '') : '';
    } else {
        bodyHtml = `<p>${walk(doc.body)}</p>`;
        teaserHtml = walk(doc.body);
    }

    // Lấy plain text (bỏ <rt> để TTS không đọc lặp furigana)
    const clone = doc.body.cloneNode(true);
    clone.querySelectorAll('rt, rp, script, style').forEach(el => el.remove());
    const plainText = (clone.textContent || '').replace(/\s+/g, ' ').trim();

    return { bodyHtml, teaserHtml, plainText, thumbnail };
}

function formatNhkDate(pubDateStr) {
    if (!pubDateStr) return '';
    const m = String(pubDateStr).match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m) return `${m[3]}/${m[2]}/${m[1]}`;
    return pubDateStr;
}

function loadNhkEasyFeed(forceRefresh = false) {
    const grid = document.getElementById('hd-nhk-grid');
    const badge = document.getElementById('hd-nhk-live-badge');
    if (!grid) return;

    if (!forceRefresh) {
        try {
            const raw = localStorage.getItem(NHK_CACHE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && Array.isArray(parsed.stories) && parsed.stories.length > 0 && (Date.now() - parsed.ts) < NHK_CACHE_TTL_MS) {
                    currentNhkStories = parsed.stories;
                    renderNhkStoriesGrid(true);
                    return;
                }
            }
        } catch (e) { /* bỏ qua lỗi storage */ }
    }

    if (badge) badge.textContent = 'Đang tải...';

    fetch(NHK_RSS_ENDPOINT)
        .then(res => {
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            return res.json();
        })
        .then(data => {
            if (!data || data.status !== 'ok' || !Array.isArray(data.items) || data.items.length === 0) {
                throw new Error('Empty feed');
            }
            const stories = data.items.slice(0, 6).map(item => {
                const parsed = sanitizeNhkArticleHtml(item.description || item.content || '');
                const safeLink = /^https?:\/\//i.test(item.link || '') ? item.link : 'https://nhkeasier.com/';
                return {
                    title: String(item.title || '').trim(),
                    pubDate: formatNhkDate(item.pubDate),
                    link: safeLink,
                    thumbnail: parsed.thumbnail,
                    bodyHtml: parsed.bodyHtml,
                    teaserHtml: parsed.teaserHtml,
                    plainText: parsed.plainText || item.title || ''
                };
            }).filter(s => s.title);

            if (stories.length === 0) throw new Error('No valid stories');
            currentNhkStories = stories;
            try {
                localStorage.setItem(NHK_CACHE_KEY, JSON.stringify({ ts: Date.now(), stories }));
            } catch (e) { /* bỏ qua nếu hết quota */ }
            renderNhkStoriesGrid(true);
        })
        .catch(() => {
            currentNhkStories = NHK_OFFLINE_FALLBACK_STORIES.slice();
            renderNhkStoriesGrid(false);
        });
}

function renderNhkStoriesGrid(isLive) {
    const grid = document.getElementById('hd-nhk-grid');
    const badge = document.getElementById('hd-nhk-live-badge');
    if (!grid) return;

    if (badge) {
        badge.textContent = isLive ? 'LIVE • NHK Easier' : 'Bài đọc N5–N4';
        badge.classList.toggle('is-live', !!isLive);
    }

    const visible = currentNhkStories.slice(0, 3);
    grid.innerHTML = visible.map((st, idx) => {
        const thumbHtml = st.thumbnail
            ? `<div class="nhk-card-thumb"><img src="${escapeDailyHtml(st.thumbnail)}" alt="" loading="lazy" onerror="this.parentElement.classList.add('thumb-fallback'); this.remove();"></div>`
            : `<div class="nhk-card-thumb thumb-fallback"><span>📰</span></div>`;

        return `
            <article class="nhk-news-card" role="button" tabindex="0" onclick="openNhkStoryReader(${idx})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openNhkStoryReader(${idx});}">
                ${thumbHtml}
                <div class="nhk-card-body">
                    <div class="nhk-card-meta">${escapeDailyHtml(st.pubDate)}</div>
                    <h4 class="nhk-card-title">${escapeDailyHtml(st.title)}</h4>
                    <div class="nhk-card-teaser">${st.teaserHtml}</div>
                    <div class="nhk-card-foot">
                        <span class="nhk-read-cta">Đọc + Furigana <span class="nhk-read-arrow">➔</span></span>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

function ensureNhkReaderModalMounted() {
    let modal = document.getElementById('nhk-reader-modal');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'nhk-reader-modal';
    modal.className = 'modal-overlay nhk-reader-overlay';
    modal.style.display = 'none';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');

    modal.innerHTML = `
        <div class="nhk-reader-card" onclick="event.stopPropagation()" onmousedown="event.stopPropagation()" ontouchstart="event.stopPropagation()">
            <div class="nhk-reader-header">
                <div class="nhk-rh-left">
                    <span class="nhk-rh-badge">📰 NHK Easy</span>
                    <span class="nhk-rh-date" id="nhk-reader-date"></span>
                </div>
                <div class="nhk-rh-actions">
                    <button type="button" class="nhk-rh-btn active" id="nhk-reader-furi-btn" onclick="toggleNhkReaderFurigana()">あ Furigana</button>
                    <button type="button" class="nhk-rh-btn" onclick="speakActiveNhkStory()">🔊 Nghe đọc</button>
                    <button type="button" class="modal-close-btn" onclick="closeNhkStoryReader()" title="Đóng (Esc)">✕</button>
                </div>
            </div>

            <div class="nhk-reader-content">
                <h3 class="nhk-reader-title" id="nhk-reader-title"></h3>
                <div class="nhk-reader-body" id="nhk-reader-body"></div>
            </div>

            <div class="nhk-reader-footer">
                <span class="nhk-reader-hint">Bôi đen từ bất kỳ + bấm 🔍 góc phải để tra nghĩa</span>
                <a class="nhk-origin-link" id="nhk-reader-origin-link" href="https://nhkeasier.com/" target="_blank" rel="noopener noreferrer">Mở bài gốc ↗</a>
            </div>
        </div>
    `;

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeNhkStoryReader();
    });
    document.body.appendChild(modal);
    return modal;
}

function openNhkStoryReader(idx) {
    const story = currentNhkStories[idx];
    if (!story) return;
    ensureNhkReaderModalMounted();
    activeNhkStoryIdx = idx;

    const titleEl = document.getElementById('nhk-reader-title');
    const dateEl = document.getElementById('nhk-reader-date');
    const bodyEl = document.getElementById('nhk-reader-body');
    const linkEl = document.getElementById('nhk-reader-origin-link');
    const furiBtn = document.getElementById('nhk-reader-furi-btn');

    if (titleEl) titleEl.textContent = story.title;
    if (dateEl) dateEl.textContent = story.pubDate;
    if (bodyEl) {
        bodyEl.innerHTML = story.bodyHtml;
        bodyEl.classList.toggle('hide-furigana', !nhkReaderShowFurigana);
    }
    if (linkEl) linkEl.href = story.link || 'https://nhkeasier.com/';
    if (furiBtn) furiBtn.classList.toggle('active', nhkReaderShowFurigana);

    const modal = document.getElementById('nhk-reader-modal');
    if (modal) modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeNhkStoryReader() {
    if (typeof stopAudio === 'function') stopAudio();
    const modal = document.getElementById('nhk-reader-modal');
    if (modal) modal.style.display = 'none';
    document.body.style.overflow = '';
    activeNhkStoryIdx = -1;
}

function toggleNhkReaderFurigana() {
    nhkReaderShowFurigana = !nhkReaderShowFurigana;
    document.getElementById('nhk-reader-body')?.classList.toggle('hide-furigana', !nhkReaderShowFurigana);
    document.getElementById('nhk-reader-furi-btn')?.classList.toggle('active', nhkReaderShowFurigana);
}

function speakActiveNhkStory() {
    const story = currentNhkStories[activeNhkStoryIdx];
    if (story && story.plainText && typeof speakJapanese === 'function') {
        speakJapanese(story.plainText.slice(0, 420));
    }
}

window.addEventListener('keydown', (e) => {
    const modal = document.getElementById('nhk-reader-modal');
    if (e.key === 'Escape' && modal && modal.style.display !== 'none') {
        // Nếu Popup Từ điển đang mở phía trên thì để summary.js đóng Từ điển trước
        if (typeof isVocabSearchModalOpen === 'function' && isVocabSearchModalOpen()) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        closeNhkStoryReader();
    }
}, true);

// ==========================================================================
// 4. KHỞI TẠO & RENDER HTML CHO GÓC NHẬT HÔM NAY TRÊN TRANG CHỦ
// ==========================================================================

function getTodayDailyDateLabel() {
    const d = new Date();
    const weekdays = ['Chủ Nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    return `${weekdays[d.getDay()]} • ${dd}/${mm}`;
}

function renderHomeDailyHubHtml() {
    const todayLabel = getTodayDailyDateLabel();
    return `
        <section class="home-daily-hub" id="home-daily-hub" aria-label="Góc Nhật Hôm Nay">
            <!-- Header nổi bật biến toàn bộ khu vực này thành 1 Session riêng trên Trang chủ -->
            <div class="hd-session-banner">
                <div class="hd-sb-left">
                    <div class="hd-sb-emblem" aria-hidden="true">今日</div>
                    <div class="hd-sb-heading">
                        <div class="hd-sb-meta-row">
                            <span class="hd-sb-pill">Góc Hằng Ngày</span>
                            <span class="hd-sb-date">${todayLabel}</span>
                        </div>
                        <h3 class="hd-sb-title">Góc Nhật Hôm Nay <span class="hd-sb-jp">今日の日本語</span></h3>
                    </div>
                </div>
                <div class="hd-sb-right">
                    <button type="button" class="hd-sb-drill-btn" onclick="startQuickRandomDrill(20)" title="Ôn nhanh 20 thẻ ngẫu nhiên">
                        <span>⚡</span>
                        <span>Ôn nhanh 20 từ</span>
                    </button>
                </div>
            </div>

            <!-- Hàng 1: Câu nói mỗi ngày (trái) + Đố vui 1 chạm (phải) -->
            <div class="home-daily-grid">
                <!-- Thẻ trái: Câu nói / Tục ngữ tiếng Nhật -->
                <div class="hd-card hd-quote-card">
                    <div class="hd-card-head">
                        <div class="hd-head-left">
                            <span class="hd-dot"></span>
                            <span class="hd-label">Câu nói mỗi ngày</span>
                            <span class="hd-tag-pill" id="hd-quote-tag">Kiên trì</span>
                        </div>
                        <div class="hd-head-actions">
                            <button type="button" class="hd-pill-btn active" id="hd-quote-furi-btn" onclick="toggleDailyQuoteFurigana()" title="Bật/tắt Furigana">あ</button>
                            <button type="button" class="hd-icon-btn" onclick="speakDailyQuote()" title="Nghe phát âm">🔊</button>
                            <button type="button" class="hd-icon-btn" onclick="nextDailyQuote()" title="Đổi câu khác">↻</button>
                        </div>
                    </div>
                    <div class="hd-quote-body" id="hd-quote-body"></div>
                </div>

                <!-- Thẻ phải: Mini Đố vui 1 chạm -->
                <div class="hd-card hd-quiz-card">
                    <div class="hd-card-head">
                        <div class="hd-head-left">
                            <span class="hd-dot"></span>
                            <span class="hd-label">Đố vui nhanh</span>
                            <span class="hd-streak-pill" id="hd-quiz-streak" style="display: none;">🔥 1</span>
                        </div>
                        <div class="hd-head-actions">
                            <div class="hd-quiz-tabs" role="tablist">
                                <button type="button" class="hd-qtab active" id="hd-quiz-tab-kanji_sim" onclick="setHomeQuizMode('kanji_sim')">Kanji</button>
                                <button type="button" class="hd-qtab" id="hd-quiz-tab-vocab" onclick="setHomeQuizMode('vocab')">Từ vựng</button>
                                <button type="button" class="hd-qtab" id="hd-quiz-tab-listen" onclick="setHomeQuizMode('listen')">Nghe</button>
                            </div>
                        </div>
                    </div>
                    <div class="hd-quiz-body" id="hd-quiz-body"></div>
                </div>
            </div>

            <!-- Hàng 2: Tin ngắn NHK Easy (N5–N4 có Furigana) -->
            <div class="hd-card hd-nhk-card">
                <div class="hd-card-head">
                    <div class="hd-head-left">
                        <span class="hd-dot"></span>
                        <span class="hd-label">Tin ngắn NHK Easy</span>
                        <span class="hd-nhk-badge" id="hd-nhk-live-badge">Đang tải...</span>
                    </div>
                    <div class="hd-head-actions">
                        <button type="button" class="hd-icon-btn" onclick="loadNhkEasyFeed(true)" title="Cập nhật tin mới">↻</button>
                        <a class="hd-ext-pill" href="https://nhkeasier.com/" target="_blank" rel="noopener noreferrer">nhkeasier.com ↗</a>
                    </div>
                </div>
                <div class="hd-nhk-grid" id="hd-nhk-grid">
                    <div class="nhk-skeleton"></div>
                    <div class="nhk-skeleton"></div>
                    <div class="nhk-skeleton"></div>
                </div>
            </div>
        </section>
    `;
}

function initHomeDailyHub() {
    initDailyQuote();
    generateHomeMiniQuiz();
    loadNhkEasyFeed(false);
}
