/**
 * File: js/summary.js
 * Hệ thống Từ Điển & Tìm Kiếm Thông Minh (Deduplicated Dictionary, Grammar Classification & Word Flashcard):
 * - Gộp từ trùng giữa nhiều bài thành 1 mục duy nhất (hiện đủ Kanji, Hiragana, Hán-Việt, Nghĩa & các bài xuất hiện)
 * - Tách riêng Từ vựng / Ngữ pháp / Kanji; không liệt kê câu & (cụm từ) làm rác bảng tìm kiếm
 * - Tự động liên kết tất cả cụm từ & câu ví dụ thật trong dữ liệu vào từng từ gốc (không mất từ, không bịa ví dụ)
 * - Click vào bất kỳ mục nào để mở Flashcard chi tiết (Kanji, Hiragana, Nghĩa, Cụm từ & Ví dụ nếu có)
 */

let allVocabList = [];        // Danh sách từ điển đã gộp trùng (vocab + grammar + kanji)
let allPhrasePool = [];       // Kho cụm từ / câu ví dụ thật (cũng dùng khi lọc riêng Tha động từ)
let allCounterList = [];      // Kho đếm số (chỉ hiện khi chọn lọc Đếm số)
let currentFilteredList = [];
let currentDictFlashcardIndex = -1;
let dictInspectState = {
    baseItem: null,
    activeCharIdx: 0,
    inspectStack: []
};

// Trạng thái bộ lọc Tra nhanh (Quick Search Modal)
let currentDictCategory = 'all';          // 'all' | 'vocab' | 'grammar' | 'kanji'
let currentDictOrderMode = 'chapter';     // 'chapter' | 'vn_az' | 'jp_50' | 'hv_az'
let currentDictLetter = 'all';            // 'all' | 'A'..'Y' | 'あ'..'わ'
let currentDictSubKana = 'all';           // 'all' | 'か'..'こ'...
let searchPrecisionMode = 'exact';        // 'exact' | 'broad'
let isDictionaryFullscreen = false;

// Trạng thái Trang Từ điển độc lập (#page-dictionary)
let dictPageState = {
    query: '',
    category: 'all',        // 'all' | 'vocab' | 'kanji' | 'grammar'
    chapter: 'all',
    orderMode: 'chapter',   // 'chapter' | 'vn_az' | 'jp_50' | 'hv_az'
    letter: 'all',
    subKana: 'all',
    precision: 'exact',     // 'exact' | 'broad'
    items: [],
    renderedCount: 0,
    selectedIndex: 0,
    activeCharIdx: 0,
    inspectStack: [],
    debounceTimer: null
};
const DICT_PAGE_BATCH_SIZE = 60;

// ==========================================================================
// 1. BẢNG MÃ CHUYỂN ĐỔI KANA <-> ROMAJI & CHUẨN HÓA NGÔN NGỮ
// ==========================================================================

const KANA_TO_ROMAJI_MAP = {
    'きゃ': 'kya', 'きゅ': 'kyu', 'きょ': 'kyo',
    'しゃ': 'sha', 'しゅ': 'shu', 'しょ': 'sho', 'しぇ': 'she',
    'ちゃ': 'cha', 'ちゅ': 'chu', 'ちょ': 'cho', 'ちぇ': 'che',
    'にゃ': 'nya', 'にゅ': 'nyu', 'にょ': 'nyo',
    'ひゃ': 'hya', 'ひゅ': 'hyu', 'ひょ': 'hyo',
    'みゃ': 'mya', 'みゅ': 'myu', 'みょ': 'myo',
    'りゃ': 'rya', 'りゅ': 'ryu', 'りょ': 'ryo',
    'ぎゃ': 'gya', 'ぎゅ': 'gyu', 'ぎょ': 'gyo',
    'じゃ': 'ja', 'じゅ': 'ju', 'じょ': 'jo', 'じぇ': 'je',
    'ぢゃ': 'ja', 'ぢゅ': 'ju', 'ぢょ': 'jo',
    'びゃ': 'bya', 'びゅ': 'byu', 'びょ': 'byo',
    'ぴゃ': 'pya', 'ぴゅ': 'pyu', 'ぴょ': 'pyo',

    'キャ': 'kya', 'キュ': 'kyu', 'キョ': 'kyo',
    'シャ': 'sha', 'シュ': 'shu', 'ショ': 'sho', 'シェ': 'she',
    'チャ': 'cha', 'チュ': 'chu', 'チョ': 'cho', 'チェ': 'che',
    'ニャ': 'nya', 'ニュ': 'nyu', 'ニョ': 'nyo',
    'ヒャ': 'hya', 'ヒュ': 'hyu', 'ヒョ': 'hyo',
    'ミャ': 'mya', 'ミュ': 'myu', 'ミョ': 'myo',
    'リャ': 'rya', 'リュ': 'ryu', 'リョ': 'ryo',
    'ギャ': 'gya', 'ギュ': 'gyu', 'ギョ': 'gyo',
    'ジャ': 'ja', 'ジュ': 'ju', 'ジョ': 'jo', 'ジェ': 'je',
    'ビャ': 'bya', 'ビュ': 'byu', 'ビョ': 'byo',
    'ピャ': 'pya', 'ピュ': 'pyu', 'ピョ': 'pyo',
    'ファ': 'fa', 'フィ': 'fi', 'フェ': 'fe', 'フォ': 'fo', 'フュ': 'fyu',
    'ティ': 'ti', 'ディ': 'di', 'トゥ': 'tu', 'ドゥ': 'du',
    'ウィ': 'wi', 'ウェ': 'we', 'ウォ': 'wo',
    'ヴァ': 'va', 'ヴィ': 'vi', 'ヴ': 'vu', 'ヴェ': 've', 'ヴォ': 'vo',
    'ツァ': 'tsa', 'ツィ': 'tsi', 'ツェ': 'tse', 'ツォ': 'tso',

    'あ': 'a', 'い': 'i', 'う': 'u', 'え': 'e', 'お': 'o',
    'か': 'ka', 'き': 'ki', 'く': 'ku', 'け': 'ke', 'こ': 'ko',
    'さ': 'sa', 'し': 'shi', 'す': 'su', 'せ': 'se', 'そ': 'so',
    'た': 'ta', 'ち': 'chi', 'つ': 'tsu', 'て': 'te', 'と': 'to',
    'な': 'na', 'に': 'ni', 'ぬ': 'nu', 'ね': 'ne', 'の': 'no',
    'は': 'ha', 'ひ': 'hi', 'ふ': 'fu', 'へ': 'he', 'ほ': 'ho',
    'ま': 'ma', 'み': 'mi', 'む': 'mu', 'め': 'me', 'も': 'mo',
    'や': 'ya', 'ゆ': 'yu', 'よ': 'yo',
    'ら': 'ra', 'り': 'ri', 'る': 'ru', 'れ': 're', 'ろ': 'ro',
    'わ': 'wa', 'を': 'o', 'ん': 'n',
    'が': 'ga', 'ぎ': 'gi', 'ぐ': 'gu', 'げ': 'ge', 'ご': 'go',
    'ざ': 'za', 'じ': 'ji', 'ず': 'zu', 'ぜ': 'ze', 'ぞ': 'zo',
    'だ': 'da', 'ぢ': 'ji', 'づ': 'zu', 'で': 'de', 'ど': 'do',
    'ば': 'ba', 'び': 'bi', 'ぶ': 'bu', 'べ': 'be', 'ぼ': 'bo',
    'ぱ': 'pa', 'ぴ': 'pi', 'ぷ': 'pu', 'ぺ': 'pe', 'ぽ': 'po',

    'ア': 'a', 'イ': 'i', 'ウ': 'u', 'エ': 'e', 'オ': 'o',
    'カ': 'ka', 'キ': 'ki', 'ク': 'ku', 'ケ': 'ke', 'コ': 'ko',
    'サ': 'sa', 'シ': 'shi', 'ス': 'su', 'セ': 'se', 'ソ': 'so',
    'タ': 'ta', 'チ': 'chi', 'ツ': 'tsu', 'テ': 'te', 'ト': 'to',
    'ナ': 'na', 'ニ': 'ni', 'ヌ': 'nu', 'ネ': 'ne', 'ノ': 'no',
    'ハ': 'ha', 'ヒ': 'hi', 'フ': 'fu', 'ヘ': 'he', 'ホ': 'ho',
    'マ': 'ma', 'ミ': 'mi', 'ム': 'mu', 'メ': 'me', 'モ': 'mo',
    'ヤ': 'ya', 'ユ': 'yu', 'ヨ': 'yo',
    'ラ': 'ra', 'リ': 'ri', 'ル': 'ru', 'レ': 're', 'ロ': 'ro',
    'ワ': 'wa', 'ヲ': 'o', 'ン': 'n',
    'ガ': 'ga', 'ギ': 'gi', 'グ': 'gu', 'ゲ': 'ge', 'ゴ': 'go',
    'ザ': 'za', 'ジ': 'ji', 'ズ': 'zu', 'ゼ': 'ze', 'ゾ': 'zo',
    'ダ': 'da', 'ヂ': 'ji', 'ヅ': 'zu', 'デ': 'de', 'ド': 'do',
    'バ': 'ba', 'ビ': 'bi', 'ブ': 'bu', 'ベ': 'be', 'ボ': 'bo',
    'パ': 'pa', 'ピ': 'pi', 'プ': 'pu', 'ペ': 'pe', 'ポ': 'po'
};

const ROMAJI_TO_HIRAGANA_DICT = {
    'tsu': 'つ', 'kya': 'きゃ', 'kyu': 'きゅ', 'kyo': 'きょ',
    'sha': 'しゃ', 'shu': 'しゅ', 'sho': 'しょ', 'she': 'しぇ',
    'sya': 'しゃ', 'syu': 'しゅ', 'syo': 'しょ',
    'cha': 'ちゃ', 'chu': 'ちゅ', 'cho': 'ちょ', 'che': 'ちぇ',
    'tya': 'ちゃ', 'tyu': 'ちゅ', 'tyo': 'ちょ',
    'nya': 'にゃ', 'nyu': 'にゅ', 'nyo': 'にょ',
    'hya': 'ひゃ', 'hyu': 'ひゅ', 'hyo': 'ひょ',
    'mya': 'みゃ', 'myu': 'みゅ', 'myo': 'みょ',
    'rya': 'りゃ', 'ryu': 'りゅ', 'ryo': 'りょ',
    'gya': 'ぎゃ', 'gyu': 'ぎゅ', 'gyo': 'ぎょ',
    'zya': 'じゃ', 'zyu': 'じゅ', 'zyo': 'じょ',
    'dya': 'じゃ', 'dyu': 'じゅ', 'dyo': 'じょ',
    'bya': 'びゃ', 'byu': 'びゅ', 'byo': 'びょ',
    'pya': 'ぴゃ', 'pyu': 'ぴゅ', 'pyo': 'ぴょ',
    'shi': 'し', 'chi': 'ち',
    'ka': 'か', 'ki': 'き', 'ku': 'く', 'ke': 'け', 'ko': 'こ',
    'sa': 'さ', 'si': 'し', 'su': 'す', 'se': 'せ', 'so': 'そ',
    'ta': 'た', 'ti': 'ち', 'tu': 'つ', 'te': 'て', 'to': 'と',
    'na': 'な', 'ni': 'に', 'nu': 'ぬ', 'ne': 'ね', 'no': 'の',
    'ha': 'は', 'hi': 'ひ', 'fu': 'ふ', 'hu': 'ふ', 'he': 'へ', 'ho': 'ほ',
    'ma': 'ま', 'mi': 'み', 'mu': 'む', 'me': 'め', 'mo': 'も',
    'ya': 'や', 'yu': 'ゆ', 'yo': 'よ',
    'ra': 'ら', 'ri': 'り', 'ru': 'る', 're': 'れ', 'ro': 'ろ',
    'wa': 'わ', 'wo': 'を',
    'ga': 'が', 'gi': 'ぎ', 'gu': 'ぐ', 'ge': 'げ', 'go': 'ご',
    'za': 'ざ', 'zi': 'じ', 'ji': 'じ', 'zu': 'ず', 'ze': 'ぜ', 'zo': 'ぞ',
    'da': 'だ', 'di': 'ぢ', 'du': 'づ', 'de': 'で', 'do': 'ど',
    'ba': 'ば', 'bi': 'び', 'bu': 'ぶ', 'be': 'べ', 'bo': 'ぼ',
    'pa': 'ぱ', 'pi': 'ぴ', 'pu': 'ぷ', 'pe': 'ぺ', 'po': 'ぽ',
    'ja': 'じゃ', 'ju': 'じゅ', 'jo': 'じょ', 'je': 'じぇ',
    'fa': 'ふぁ', 'fi': 'ふぃ', 'fe': 'ふぇ', 'fo': 'ふぉ',
    'nn': 'ん',
    'a': 'あ', 'i': 'い', 'u': 'う', 'e': 'え', 'o': 'お', 'n': 'ん'
};

const SORTED_ROMAJI_KEYS = Object.keys(ROMAJI_TO_HIRAGANA_DICT).sort((a, b) => b.length - a.length);

const GOJUON_ROWS_CONFIG = [
    { row: 'あ', label: 'あ (A)', cols: ['あ', 'い', 'う', 'え', 'お'] },
    { row: 'か', label: 'か (Ka)', cols: ['か', 'き', 'く', 'け', 'こ'] },
    { row: 'さ', label: 'さ (Sa)', cols: ['さ', 'し', 'す', 'せ', 'そ'] },
    { row: 'た', label: 'た (Ta)', cols: ['た', 'ち', 'つ', 'て', 'と'] },
    { row: 'な', label: 'な (Na)', cols: ['な', 'に', 'ぬ', 'ね', 'の'] },
    { row: 'は', label: 'は (Ha)', cols: ['は', 'ひ', 'ふ', 'へ', 'ほ'] },
    { row: 'ま', label: 'ま (Ma)', cols: ['ま', 'み', 'む', 'め', 'も'] },
    { row: 'や', label: 'や (Ya)', cols: ['や', 'ゆ', 'よ'] },
    { row: 'ら', label: 'ら (Ra)', cols: ['ら', 'り', 'る', 'れ', 'ろ'] },
    { row: 'わ', label: 'わ (Wa)', cols: ['わ', 'を', 'ん'] }
];

const VN_ALPHABET_LIST = ['A', 'B', 'C', 'D', 'Đ', 'E', 'G', 'H', 'I', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'X', 'Y'];

const HIRA_BASE_CHAR_MAP = {
    'ぁ': 'あ', 'ぃ': 'い', 'ぅ': 'う', 'ぇ': 'え', 'ぉ': 'お', 'ゔ': 'う',
    'が': 'か', 'ぎ': 'き', 'ぐ': 'く', 'げ': 'け', 'ご': 'こ',
    'ざ': 'さ', 'じ': 'し', 'ず': 'す', 'ぜ': 'せ', 'ぞ': 'そ',
    'だ': 'た', 'ぢ': 'ち', 'づ': 'つ', 'っ': 'つ', 'で': 'て', 'ど': 'と',
    'ば': 'は', 'び': 'ひ', 'ぶ': 'ふ', 'べ': 'へ', 'ぼ': 'ほ',
    'ぱ': 'は', 'ぴ': 'ひ', 'ぷ': 'ふ', 'ぺ': 'へ', 'ぽ': 'ほ',
    'ゃ': 'や', 'ゅ': 'ゆ', 'ょ': 'よ', 'ゎ': 'わ'
};

const HIRA_CHAR_TO_ROW = {};
GOJUON_ROWS_CONFIG.forEach(r => {
    r.cols.forEach(c => {
        HIRA_CHAR_TO_ROW[c] = r.row;
    });
});

function kanaToRomaji(str) {
    if (!str) return '';
    let res = '';
    let i = 0;
    while (i < str.length) {
        const twoChar = str.slice(i, i + 2);
        if (KANA_TO_ROMAJI_MAP[twoChar]) {
            res += KANA_TO_ROMAJI_MAP[twoChar];
            i += 2;
            continue;
        }
        const oneChar = str[i];
        if (oneChar === 'っ' || oneChar === 'ッ') {
            const nextTwo = str.slice(i + 1, i + 3);
            const nextChar = str[i + 1];
            const nextRomaji = KANA_TO_ROMAJI_MAP[nextTwo] || KANA_TO_ROMAJI_MAP[nextChar];
            if (nextRomaji) res += nextRomaji[0];
            i++;
            continue;
        }
        if (oneChar === 'ー') {
            if (res.length > 0) {
                const last = res[res.length - 1];
                if (['a', 'i', 'u', 'e', 'o'].includes(last)) res += last;
            }
            i++;
            continue;
        }
        res += KANA_TO_ROMAJI_MAP[oneChar] || oneChar;
        i++;
    }
    return res;
}

function romajiToHiragana(text) {
    if (!text) return '';
    let str = text.toLowerCase();
    str = str.replace(/([bcdfghjklmpqrstvwxyz])\1/g, (m, p1) => (p1 === 'n' ? 'nn' : 'っ' + p1));
    str = str.replace(/tc(?=h[auoie])/g, 'っ');
    let result = '';
    let i = 0;
    while (i < str.length) {
        if (str[i] === 'っ') {
            result += 'っ';
            i++;
            continue;
        }
        let matched = false;
        for (const k of SORTED_ROMAJI_KEYS) {
            if (str.startsWith(k, i)) {
                if (k === 'n' && i + 1 < str.length && ['a', 'i', 'u', 'e', 'o', 'y'].includes(str[i + 1])) {
                    continue;
                }
                result += ROMAJI_TO_HIRAGANA_DICT[k];
                i += k.length;
                matched = true;
                break;
            }
        }
        if (!matched) {
            result += str[i];
            i++;
        }
    }
    return result;
}

function hiraganaToKatakana(str) {
    return str.replace(/[\u3041-\u3096]/g, ch => String.fromCharCode(ch.charCodeAt(0) + 0x60));
}

function katakanaToHiragana(str) {
    if (!str) return '';
    return str.replace(/[\u30a1-\u30f6]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));
}

function removeVietnameseTones(str) {
    if (!str) return '';
    return str.normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd').replace(/Đ/g, 'D')
        .toLowerCase();
}

function hasVietnameseDiacritics(str) {
    if (!str) return false;
    return /[àáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵđ]/i.test(str);
}

function hasJapaneseCharacters(str) {
    if (!str) return false;
    return /[\u3040-\u30ff\u3400-\u9faf]/.test(str);
}

function containsKanjiChar(str) {
    if (!str) return false;
    return /[\u4e00-\u9faf\u3400-\u4dbf]/.test(str);
}

function normalizeFuzzyRomaji(str) {
    if (!str) return '';
    return str.toLowerCase()
        .replace(/ou/g, 'o')
        .replace(/oo/g, 'o')
        .replace(/uu/g, 'u')
        .replace(/ii/g, 'i')
        .replace(/ee/g, 'e')
        .replace(/aa/g, 'a')
        .replace(/chi/g, 'ti')
        .replace(/shi/g, 'si')
        .replace(/tsu/g, 'tu')
        .replace(/fu/g, 'hu')
        .replace(/[^a-z0-9]/g, '');
}

function tokenizeVietnameseText(text) {
    if (!text) return { clean: '', segments: [], tokens: [] };
    const withoutParen = text.replace(/\([^)]*\)/g, ' ').replace(/\[[^\]]*\]/g, ' ');
    const clean = withoutParen
        .toLowerCase()
        .replace(/^[~～〜\-\s\d\.]+/, '')
        .replace(/\s+/g, ' ')
        .trim();

    const rawSegments = withoutParen
        .toLowerCase()
        .split(/[,;/・\n]+/)
        .map(s => s.replace(/^[~～〜\-\s]+|[~～〜\-\s\?\.!]+$/g, '').trim())
        .filter(Boolean);

    const tokenSet = new Set();
    text.toLowerCase()
        .split(/[\s,;/\(\)\[\]\.\-\?\!~～〜・"':]+/)
        .filter(Boolean)
        .forEach(t => tokenSet.add(t));

    return {
        clean: clean || text.toLowerCase().trim(),
        segments: rawSegments.length > 0 ? rawSegments : [clean],
        tokens: Array.from(tokenSet)
    };
}

function extractVietnameseInitial(str) {
    if (!str) return '#';
    const cleaned = str.replace(/^[^a-zA-ZÀ-ỹđĐ]+/, '').trim();
    if (!cleaned) return '#';
    const firstChar = cleaned[0].toUpperCase();
    if (firstChar === 'Đ' || firstChar === 'đ') return 'Đ';
    const base = firstChar.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
    if (base >= 'A' && base <= 'Z') return base;
    return '#';
}

function extractGojuonInfo(jpVal, isKanjiLesson, isKanji) {
    if (isKanji) {
        return { hiraReading: '', row: '', col: '', romaji: '' };
    }
    let rawKana = '';
    if (isKanjiLesson) {
        rawKana = jpVal || '';
    } else if (jpVal) {
        const parenMatch = jpVal.match(/\(([^)]+)\)/);
        rawKana = parenMatch ? parenMatch[1] : jpVal;
    }

    const hiraFull = katakanaToHiragana(rawKana)
        .replace(/^[~～〜\s・\(\)NVる]+/, '')
        .trim();

    const firstHiraMatch = hiraFull.match(/[\u3041-\u3096]/);
    if (!firstHiraMatch) {
        return { hiraReading: hiraFull, row: '', col: '', romaji: kanaToRomaji(hiraFull).trim() };
    }

    const firstChar = firstHiraMatch[0];
    const baseCol = HIRA_BASE_CHAR_MAP[firstChar] || firstChar;
    const row = HIRA_CHAR_TO_ROW[baseCol] || '';

    return {
        hiraReading: hiraFull,
        row,
        col: baseCol,
        romaji: kanaToRomaji(hiraFull).trim()
    };
}

// ==========================================================================
// 2. PHÂN LOẠI TỪ VỰNG / NGỮ PHÁP / CỤM TỪ, GỘP TRÙNG & LIÊN KẾT VÍ DỤ
// ==========================================================================

let renderedVocabCount = 0;
const VOCAB_PAGE_SIZE = 70;
let searchDebounceTimer = null;
let isOverlayGesture = false;

function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function formatDictJpSurfaceHtml(text) {
    const raw = String(text || '');
    const m = raw.match(/^(.*?)(\s*\([^()]*[A-Za-zÀ-ỹ][^()]*\))$/);
    if (m && /[\u3040-\u30ff\u4e00-\u9faf]/.test(m[1])) {
        return `${escapeHtml(m[1])}<span class="jp-vn-hint">${escapeHtml(m[2])}</span>`;
    }
    return escapeHtml(raw);
}

const KNOWN_MULTIWORD_PHRASES = new Set([
    '大学の先生',
    'FPTの社員',
    '私の先生',
    '先生と学生',
    'はい、そうです',
    'いいえ、違います',
    'お元気ですか',
    'はい、元気です',
    'もう一度 お願いします',
    '会社の人',
    'スポーツをする'
]);

/**
 * Tách ví dụ nội tuyến (- ví dụ: ...) & tag [Nhóm 1 / Tính từ...] khỏi chuỗi nghĩa tiếng Việt
 */
function parseMeaningAndInlineExamples(rawVn, sourceLabel) {
    let text = String(rawVn || '').trim();
    const inlineExamples = [];
    let wordTag = '';

    // 1. Tách [Nhóm 1], [Tính từ đuôi い]...
    const tagMatch = text.match(/\s*\[([^\]]+)\]\s*/);
    if (tagMatch) {
        wordTag = tagMatch[1].trim();
        text = text.replace(tagMatch[0], ' ').replace(/\s+/g, ' ').trim();
    }

    // 2. Tách (- ví dụ: ...) hoặc (ví dụ: ...) bên trong ngoặc đơn
    const exMatch = text.match(/\(([^)]*?(?:ví dụ|vd)\s*:\s*([^)]+))\)/i);
    if (exMatch) {
        const rawEx = exMatch[2].trim();
        rawEx.split(/\s*\/\s*/).forEach(part => {
            const cleaned = part.trim();
            if (!cleaned) return;
            const colonIdx = cleaned.indexOf(':');
            if (colonIdx > 0 && hasJapaneseCharacters(cleaned.slice(0, colonIdx))) {
                inlineExamples.push({
                    jp: cleaned.slice(0, colonIdx).trim(),
                    vi: cleaned.slice(colonIdx + 1).trim(),
                    sourceLabel,
                    isInline: true
                });
            } else {
                inlineExamples.push({
                    jp: cleaned,
                    vi: '',
                    sourceLabel,
                    isInline: true
                });
            }
        });

        const beforeVd = exMatch[1].replace(/[\s\-–—,;]*(?:ví dụ|vd)\s*:.*$/i, '').trim();
        if (beforeVd) {
            text = `${text.slice(0, exMatch.index)}(${beforeVd})${text.slice(exMatch.index + exMatch[0].length)}`;
        } else {
            text = `${text.slice(0, exMatch.index)} ${text.slice(exMatch.index + exMatch[0].length)}`;
        }
        text = text.replace(/\s+/g, ' ').trim();
    }

    // 3. Làm sạch đuôi (cụm từ) / (câu) nếu còn
    text = text.replace(/\s*\((?:cụm từ|câu|cụm)\)\s*/gi, ' ').replace(/\s+/g, ' ').trim();

    return { cleanMeaning: text || rawVn, wordTag, inlineExamples };
}

/**
 * Phân loại 1 mục dữ liệu thô thành: 'vocab' | 'grammar' | 'kanji' | 'phrase' | 'counter'
 */
function classifyRawDictEntry(chapterId, vnKey, jpVal, options = {}) {
    if (options.isKanji) return 'kanji';
    if (chapterId === 'dem') return 'counter';
    if (chapterId === 'tha_dong_tu') return 'phrase';
    if (options.isKanjiLesson) return 'vocab';

    const vnStr = String(vnKey || '').trim();
    const jpStr = String(jpVal || '').trim();
    const jpSurface = jpStr.replace(/\s*\([^)]*\)\s*$/, '').trim();

    // 1. Các mục ghi rõ (cụm từ) / (câu) -> luôn chuyển thành cụm từ liên kết (không hiện rác bảng từ vựng)
    if (/\((?:cụm từ|câu|cụm)\)/i.test(vnStr)) {
        return 'phrase';
    }

    // 2. Các mẫu ngữ pháp / đuôi chia / hậu tố / cấu trúc câu (VD: ～かった, ～かったです, ～だった, ～始める, ～について, Vる気がない...)
    if (
        /[～~〜]/.test(jpSurface) ||
        /^V[るたてないます]/.test(jpSurface) ||
        /^đuôi\s+/i.test(vnStr) ||
        /\(đứng trước danh từ/i.test(vnStr) ||
        ((jpSurface.endsWith('？') || jpSurface.endsWith('?') || jpSurface === 'どうですか') &&
            /(?:ですか|は)[？?]?$/.test(jpSurface) &&
            jpSurface !== 'お元気ですか')
    ) {
        return 'grammar';
    }

    // 3. Câu / cụm mệnh lệnh / câu trạng thái tiếp diễn / cụm danh từ mở rộng
    if (
        /\(trạng thái tiếp diễn\)/i.test(vnStr) ||
        /(?:てください|ましょう|ています)$/.test(jpSurface) ||
        KNOWN_MULTIWORD_PHRASES.has(jpSurface)
    ) {
        return 'phrase';
    }

    return 'vocab';
}

function normalizeHanVietSortKey(hvText) {
    if (!hvText) return '';
    return String(hvText)
        .toLowerCase()
        .trim()
        .replace(/^bộ\s+/i, '')
        .replace(/^(?:3|4|hai|ba)\s+chấm\s+/i, '')
        .trim();
}

function buildSearchMetricsOnItem(item) {
    const vnParsed = tokenizeVietnameseText(item.meaningText);
    const vnNoToneParsed = tokenizeVietnameseText(removeVietnameseTones(item.meaningText));

    const hanVietLower = (item.hanVietText || '').toLowerCase().trim();
    const hanVietSortKey = normalizeHanVietSortKey(item.hanVietText);
    const hanVietNoTone = removeVietnameseTones(hanVietLower);
    const hanVietTokens = hanVietNoTone.split(/[\s,;/・\-]+/).filter(Boolean);

    const readingForGojuon = item.hiraReading || '';
    const firstHiraMatch = readingForGojuon.replace(/^[~～〜\s・\(\)NVる]+/, '').match(/[\u3041-\u3096]/);
    let jpGojuonRow = '';
    let jpGojuonCol = '';
    if (firstHiraMatch) {
        const fc = firstHiraMatch[0];
        jpGojuonCol = HIRA_BASE_CHAR_MAP[fc] || fc;
        jpGojuonRow = HIRA_CHAR_TO_ROW[jpGojuonCol] || '';
    }

    const romaji = readingForGojuon ? kanaToRomaji(readingForGojuon).trim() : '';
    const romajiLower = romaji.toLowerCase();
    const romajiClean = romajiLower.replace(/[^a-z0-9]/g, '');
    const romajiTokens = romajiLower.split(/[\s,;/・\-\(\)\?\.!~～〜]+/).filter(Boolean);

    item.jpSurfaceLower = (item.jpSurface || '').toLowerCase();
    item.hanVietLower = hanVietLower;
    item.hanVietSortKey = hanVietSortKey;
    item.hanVietNoTone = hanVietNoTone;
    item.hanVietTokens = hanVietTokens;
    item.hanVietInitial = hanVietSortKey ? extractVietnameseInitial(hanVietSortKey) : '';
    item.vnMainLower = vnParsed.clean;
    item.vnMainNoTone = vnNoToneParsed.clean;
    item.vnSegmentsLower = vnParsed.segments;
    item.vnSegmentsNoTone = vnNoToneParsed.segments;
    item.vnTokensLower = vnParsed.tokens;
    item.vnTokensNoTone = vnNoToneParsed.tokens;
    item.vnFullLower = (item.meaningText || '').toLowerCase();
    item.vnFullNoTone = removeVietnameseTones(item.meaningText || '');
    item.vnInitial = extractVietnameseInitial(vnParsed.clean || item.meaningText);
    item.vnSortKey = (vnParsed.clean || item.meaningText || '').toLowerCase();
    item.jpGojuonRow = jpGojuonRow;
    item.jpGojuonCol = jpGojuonCol;
    item.romaji = romaji;
    item.romajiLower = romajiLower;
    item.romajiClean = romajiClean;
    item.romajiTokens = romajiTokens;
    item.romajiNorm = normalizeFuzzyRomaji(romaji);
}

function mergeVietnameseMeanings(existingList, candidate) {
    const clean = String(candidate || '').trim();
    if (!clean) return existingList;
    const normCand = removeVietnameseTones(clean).replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim();
    if (!normCand) return existingList;

    for (let i = 0; i < existingList.length; i++) {
        const cur = existingList[i];
        const normCur = removeVietnameseTones(cur).replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim();
        if (normCur === normCand) {
            // Giữ bản đầy đủ dấu / rõ nghĩa hơn
            if (clean.length > cur.length && cur.length < 28) {
                existingList[i] = clean;
            }
            return existingList;
        }
        // Nếu 1 nghĩa đã chứa trọn nghĩa kia (VD: "Xin lỗi (khi làm phiền)" và "Xin lỗi")
        if (normCur.includes(normCand)) {
            return existingList;
        }
        if (normCand.includes(normCur)) {
            existingList[i] = clean;
            return existingList;
        }
    }
    existingList.push(clean);
    return existingList;
}

function addSourceToItem(item, src) {
    const exists = item.sources.some(s => s.chapterId === src.chapterId);
    if (!exists) {
        item.sources.push(src);
    }
    if (src.kanjiGroupId && !item.kanjiGroupIds.includes(src.kanjiGroupId)) {
        item.kanjiGroupIds.push(src.kanjiGroupId);
    }
    if (src.isKanjiLesson) {
        item.hasKanjiLessonSource = true;
    }
    if (src.isKanji) {
        item.hasKanjiPageSource = true;
    }
    item.chapterLabel = item.sources.map(s => s.label).join(', ');
    item.chapterTitle = item.sources.map(s => s.label).join(' • ');
}

function addExampleUnique(item, ex) {
    if (!ex || !ex.jp) return;
    const normJp = ex.jp.replace(/\s*\([^)]*\)\s*/g, '').replace(/\s+/g, '').trim();
    if (!normJp) return;
    const already = item.examples.some(e => {
        const eNorm = e.jp.replace(/\s*\([^)]*\)\s*/g, '').replace(/\s+/g, '').trim();
        return eNorm === normJp;
    });
    if (!already) {
        item.examples.push(ex);
    }
}

/**
 * Kiểm tra xem 1 chữ Hán đơn (VD: 水, 木, 手, 雨, 歯) có đứng độc lập trong cụm từ không
 * (không liền kề Kanji khác để tránh khớp sai 水 trong 水曜日 hay 手 trong 手紙)
 */
function isStandaloneSingleKanjiInPhrase(phraseSurface, singleKanji) {
    const isK = ch => !!ch && /[\u4e00-\u9faf\u3400-\u4dbf]/.test(ch);
    let idx = phraseSurface.indexOf(singleKanji);
    while (idx !== -1) {
        const prev = idx > 0 ? phraseSurface[idx - 1] : '';
        const next = idx + 1 < phraseSurface.length ? phraseSurface[idx + 1] : '';
        if (!isK(prev) && !isK(next)) {
            return true;
        }
        idx = phraseSurface.indexOf(singleKanji, idx + 1);
    }
    return false;
}

/**
 * Kiểm tra cụm từ có chứa 1 từ vựng (kể cả dạng chia động từ như 立つ -> 立ってください, 降る -> 雨が降っています)
 */
function phraseMatchesWordItem(phraseSurface, item) {
    const surf = (item.jpSurface || '').replace(/\s+/g, '').trim();
    if (!surf || surf === phraseSurface) return false;

    const cleanPhrase = phraseSurface.replace(/\s+/g, '').trim();
    if (!cleanPhrase) return false;

    // 1. Từ có 2 ký tự trở lên (Kanji ghép, từ Katakana, từ Hiragana dài >= 3)
    if (surf.length >= 2) {
        if (containsKanjiChar(surf) || /[\u30a1-\u30f6]/.test(surf)) {
            if (cleanPhrase.includes(surf)) return true;
        } else if (surf.length >= 3) {
            if (cleanPhrase.includes(surf)) return true;
        }

        // 2. Động từ có Kanji (chia thể て/た/ます/ない/ましょう...): VD 立つ -> 立って, 読む -> 読んで, 始める -> 始めましょう
        if (containsKanjiChar(surf) && /[うくぐすつぬぶむる]$/.test(surf)) {
            const stem = surf.slice(0, -1);
            if (stem.length >= 1 && containsKanjiChar(stem)) {
                const isSingleKanjiStem = stem.length === 1;
                let idx = cleanPhrase.indexOf(stem);
                while (idx !== -1) {
                    const prev = idx > 0 ? cleanPhrase[idx - 1] : '';
                    const after = cleanPhrase.slice(idx + stem.length);
                    const prevIsKanji = /[\u4e00-\u9faf\u3400-\u4dbf]/.test(prev);
                    if (!isSingleKanjiStem || !prevIsKanji) {
                        if (/^(?:って|んで|いて|いで|して|て|た|だ|ます|まし|ません|ない|なかっ|ましょう|よう|れる|られ|き|ぎ|し|ち|に|び|み|り|い)/.test(after)) {
                            return true;
                        }
                    }
                    idx = cleanPhrase.indexOf(stem, idx + 1);
                }
            }
        }
    }

    // 3. Danh từ 1 chữ Kanji (VD: 水 -> 水を出す, 木 -> 木を倒す, 雨 -> 雨が降っています)
    if (surf.length === 1 && containsKanjiChar(surf)) {
        return isStandaloneSingleKanjiInPhrase(cleanPhrase, surf);
    }

    return false;
}

/**
 * Tạo kho Từ điển tổng hợp đã gộp trùng, phân loại Từ vựng / Ngữ pháp / Kanji và liên kết cụm từ & ví dụ thật
 */
function buildUnifiedDictionaryIndex() {
    const vocabMap = new Map();
    const grammarMap = new Map();
    const kanjiMap = new Map();
    const phrases = [];
    const counters = [];

    const ingestEntry = (chapterId, chapterLabel, chapterTitle, vnKey, jpVal, options = {}) => {
        const entryType = classifyRawDictEntry(chapterId, vnKey, jpVal, options);
        const isKanji = !!options.isKanji;
        const isKanjiLesson = !!options.isKanjiLesson;
        const meta = (isKanjiLesson && typeof KANJI_LESSON_META !== 'undefined') ? KANJI_LESSON_META[vnKey] : null;
        const radicalInfo = (isKanji && typeof getKanjiRadicalTagInfo === 'function') ? getKanjiRadicalTagInfo(jpVal) : null;

        let jpSurface = '';
        let hiraReading = '';
        let hanVietText = '';
        let rawMeaning = vnKey;
        let displayJp = jpVal;

        if (isKanjiLesson) {
            jpSurface = String(vnKey || '').trim();
            hiraReading = katakanaToHiragana(String(jpVal || '').trim());
            hanVietText = meta ? (meta.hanViet || '') : '';
            rawMeaning = meta ? (meta.nghia || jpVal) : jpVal;
            displayJp = jpSurface !== hiraReading ? `${jpSurface} (${jpVal})` : jpSurface;
        } else if (isKanji) {
            jpSurface = String(jpVal || '').trim();
            hiraReading = '';
            if (typeof parseKanjiLabel === 'function') {
                const parsed = parseKanjiLabel(vnKey);
                hanVietText = parsed.hanViet || '';
                rawMeaning = parsed.meaning || parsed.hanViet || vnKey;
            }
            displayJp = jpSurface;
        } else {
            const rawJp = String(jpVal || '').trim();
            const parenMatch = rawJp.match(/^(.+?)\s*\(([^)]+)\)\s*$/);
            if (parenMatch) {
                jpSurface = parenMatch[1].trim();
                hiraReading = parenMatch[2].trim();
            } else {
                jpSurface = rawJp;
                hiraReading = containsKanjiChar(rawJp) ? '' : rawJp;
            }
            displayJp = rawJp;
        }

        const parsedMeaning = parseMeaningAndInlineExamples(rawMeaning, chapterLabel);
        const cleanMeaning = parsedMeaning.cleanMeaning;

        // Cụm từ / câu ví dụ -> đưa vào kho phrases để liên kết vào các từ vựng gốc
        if (entryType === 'phrase') {
            phrases.push({
                chapterId,
                chapterLabel,
                chapterTitle,
                jp: displayJp,
                jpSurface,
                hiraReading: katakanaToHiragana(hiraReading || jpSurface).replace(/\s+/g, ''),
                meaning: cleanMeaning,
                vn: vnKey,
                speakText: hiraReading || jpSurface,
                isThaDongTu: chapterId === 'tha_dong_tu',
                isTuDongTu: chapterId === 'tha_dong_tu' && typeof vocabTuDongTu !== 'undefined' && vocabTuDongTu && Object.prototype.hasOwnProperty.call(vocabTuDongTu, vnKey)
            });
            return;
        }

        // Đếm số ngẫu nhiên -> giữ riêng cho lọc chapter === 'dem'
        if (entryType === 'counter') {
            const cItem = {
                entryType: 'counter',
                chapterId,
                chapterLabel,
                chapterTitle,
                sources: [{ chapterId, label: chapterLabel, isKanji: false, isKanjiLesson: false }],
                kanjiGroupIds: [],
                hasKanji: containsKanjiChar(jpSurface),
                isKanji: false,
                isKanjiLesson: false,
                jp: displayJp,
                jpSurface,
                readingDisplay: hiraReading && hiraReading !== jpSurface ? hiraReading : '',
                hiraReading: katakanaToHiragana(hiraReading || jpSurface),
                hanVietText: '',
                meaningList: [cleanMeaning],
                meaningText: cleanMeaning,
                wordTag: parsedMeaning.wordTag,
                radicalInfo: null,
                examples: parsedMeaning.inlineExamples.slice(),
                vn: cleanMeaning,
                speakText: hiraReading || jpSurface
            };
            buildSearchMetricsOnItem(cItem);
            counters.push(cItem);
            return;
        }

        // Khóa gộp trùng chuẩn hóa
        const surfKey = jpSurface.replace(/\s+/g, '').replace(/[~～〜]/g, '～').trim();
        if (entryType === 'grammar' && typeof GRAMMAR_DEDUPE_VOCAB_PATTERNS !== 'undefined' && GRAMMAR_DEDUPE_VOCAB_PATTERNS.has(surfKey)) {
            return;
        }
        const hiraNorm = katakanaToHiragana(hiraReading || jpSurface).replace(/\s+/g, '').replace(/[~～〜]/g, '～').trim();
        const targetMap = entryType === 'kanji' ? kanjiMap : (entryType === 'grammar' ? grammarMap : vocabMap);

        let dedupeKey = '';
        if (entryType === 'kanji') {
            dedupeKey = `kanji::${surfKey}`;
        } else if (entryType === 'grammar') {
            dedupeKey = `grammar::${surfKey}`;
        } else {
            // Từ vựng: gộp trùng chính xác theo bề mặt + cách đọc (学校|がっこう), giữ riêng từ đồng âm khác Kanji (熱い vs 暑い)
            dedupeKey = `vocab::${surfKey}|${hiraNorm}`;
        }

        const srcObj = {
            chapterId,
            label: chapterLabel,
            kanjiGroupId: options.kanjiGroupId || null,
            isKanji,
            isKanjiLesson
        };

        if (targetMap.has(dedupeKey)) {
            const existing = targetMap.get(dedupeKey);
            addSourceToItem(existing, srcObj);
            if (!existing.pageOrderMap) existing.pageOrderMap = {};
            if (typeof options.entrySeq === 'number' && existing.pageOrderMap[chapterId] === undefined) {
                existing.pageOrderMap[chapterId] = options.entrySeq;
            }
            if (options.kanjiGroupId && typeof options.groupSeq === 'number' && existing.pageOrderMap[options.kanjiGroupId] === undefined) {
                existing.pageOrderMap[options.kanjiGroupId] = options.groupSeq;
            }
            if (isKanjiLesson && typeof options.groupSeq === 'number' && existing.pageOrderMap.kanji_lessons === undefined) {
                existing.pageOrderMap.kanji_lessons = options.groupSeq;
            }
            mergeVietnameseMeanings(existing.meaningList, cleanMeaning);
            existing.meaningText = existing.meaningList.join(' • ');
            existing.vn = existing.meaningText;
            if (!existing.hanVietText && hanVietText) {
                existing.hanVietText = hanVietText;
            }
            if (!existing.wordTag && parsedMeaning.wordTag) {
                existing.wordTag = parsedMeaning.wordTag;
            }
            if (!existing.radicalInfo && radicalInfo) {
                existing.radicalInfo = radicalInfo;
            }
            if (!existing.readingDisplay && hiraReading && hiraReading !== jpSurface) {
                existing.readingDisplay = hiraReading;
                existing.hiraReading = katakanaToHiragana(hiraReading);
                existing.speakText = hiraReading;
            }
            parsedMeaning.inlineExamples.forEach(ex => addExampleUnique(existing, ex));
        } else {
            const readingDisplay = (hiraReading && hiraReading !== jpSurface && containsKanjiChar(jpSurface))
                ? hiraReading
                : '';
            const pageOrderMap = {};
            if (typeof options.entrySeq === 'number') {
                pageOrderMap[chapterId] = options.entrySeq;
            }
            if (options.kanjiGroupId && typeof options.groupSeq === 'number') {
                pageOrderMap[options.kanjiGroupId] = options.groupSeq;
            }
            if (isKanjiLesson && typeof options.groupSeq === 'number') {
                pageOrderMap.kanji_lessons = options.groupSeq;
            }
            const item = {
                entryType,
                chapterId,
                chapterLabel,
                chapterTitle,
                sources: [srcObj],
                kanjiGroupIds: options.kanjiGroupId ? [options.kanjiGroupId] : [],
                pageOrderMap,
                hasKanjiLessonSource: isKanjiLesson,
                hasKanjiPageSource: isKanji,
                hasKanji: containsKanjiChar(jpSurface),
                isKanji,
                isKanjiLesson,
                jp: readingDisplay ? `${jpSurface} (${readingDisplay})` : jpSurface,
                jpSurface,
                readingDisplay,
                hiraReading: isKanji ? '' : katakanaToHiragana(hiraReading || jpSurface),
                hanVietText: hanVietText || '',
                meaningList: [cleanMeaning],
                meaningText: cleanMeaning,
                wordTag: parsedMeaning.wordTag,
                radicalInfo: radicalInfo || null,
                examples: parsedMeaning.inlineExamples.slice(),
                vn: cleanMeaning,
                speakText: readingDisplay || jpSurface
            };
            targetMap.set(dedupeKey, item);
        }
    };

    if (typeof CHAPTERS_CONFIG !== 'undefined') {
        CHAPTERS_CONFIG.forEach(chapter => {
            if (chapter.skipInSummary) return;
            if (chapter.id === 'dem') {
                if (typeof generateMixedCounters === 'function') {
                    const cData = generateMixedCounters(10);
                    let seq = 0;
                    for (const vnKey in cData) {
                        ingestEntry('dem', 'Đếm số', 'Luyện đếm số', vnKey, cData[vnKey], { entrySeq: seq++ });
                    }
                }
            } else if (chapter.isKanjiPageGroup && Array.isArray(chapter.pagesConfig)) {
                let groupSeq = 0;
                chapter.pagesConfig.forEach(p => {
                    const pData = p.getData ? p.getData() : null;
                    if (pData) {
                        let pageSeq = 0;
                        for (const vnKey in pData) {
                            ingestEntry(p.id, p.shortName, `${p.shortName} - ${p.title}`, vnKey, pData[vnKey], {
                                isKanji: true,
                                kanjiGroupId: chapter.id,
                                entrySeq: pageSeq++,
                                groupSeq: groupSeq++
                            });
                        }
                    }
                });
            } else if (chapter.isKanjiLessonGroup && typeof KANJI_LESSONS_CONFIG !== 'undefined') {
                let groupSeq = 0;
                KANJI_LESSONS_CONFIG.forEach(l => {
                    const lData = l.getData ? l.getData() : null;
                    if (lData) {
                        let lessonSeq = 0;
                        for (const vnKey in lData) {
                            ingestEntry(l.id, l.shortName, `${l.shortName} - ${l.title}`, vnKey, lData[vnKey], {
                                isKanjiLesson: true,
                                entrySeq: lessonSeq++,
                                groupSeq: groupSeq++
                            });
                        }
                    }
                });
            } else {
                const data = chapter.getAllData
                    ? chapter.getAllData()
                    : (chapter.getData ? chapter.getData() : null);
                if (data) {
                    const chapterTitle = chapter.title.toLowerCase().startsWith(chapter.label.toLowerCase())
                        ? chapter.title
                        : `${chapter.label} - ${chapter.title}`;
                    let entrySeq = 0;
                    for (const vnKey in data) {
                        ingestEntry(chapter.id, chapter.label, chapterTitle, vnKey, data[vnKey], {
                            entrySeq: entrySeq++
                        });
                    }
                }
            }
        });
    }

    // Đồng bộ siêu dữ liệu Hán-Việt & bộ thủ cho các từ vựng đơn 1 chữ Kanji (VD: 水, 木, 力...)
    // Đồng thời bổ sung Hán-Việt cho các từ vựng chứa Kanji chưa có trong KANJI_LESSON_META
    // và đánh dấu để ở chế độ "Tất cả" chữ đó không bị lặp 2 lần!
    const singleKanjiVocabSet = new Set();
    vocabMap.forEach(item => {
        if (item.jpSurface.length === 1 && containsKanjiChar(item.jpSurface)) {
            const kItem = kanjiMap.get(`kanji::${item.jpSurface}`);
            if (kItem) {
                if (!item.hanVietText && kItem.hanVietText) item.hanVietText = kItem.hanVietText;
                if (!item.radicalInfo && kItem.radicalInfo) item.radicalInfo = kItem.radicalInfo;
                kItem.sources.forEach(src => addSourceToItem(item, src));
                item.alsoMatchesSingleKanji = true;
                singleKanjiVocabSet.add(item.jpSurface);
            }
        }
        if (!item.hanVietText && item.hasKanji && typeof resolveVocabHanViet === 'function') {
            item.hanVietText = resolveVocabHanViet(item.jpSurface);
        }
    });
    kanjiMap.forEach(kItem => {
        if (singleKanjiVocabSet.has(kItem.jpSurface)) {
            kItem.mergedIntoSingleVocab = true;
        }
    });

    // Liên kết tất cả cụm từ & câu ví dụ thật vào các mục Từ vựng & Ngữ pháp khớp
    const vocabAndGrammar = [...vocabMap.values(), ...grammarMap.values()];
    phrases.forEach(ph => {
        vocabAndGrammar.forEach(item => {
            if (phraseMatchesWordItem(ph.jpSurface, item)) {
                addExampleUnique(item, {
                    jp: ph.jp,
                    vi: ph.meaning,
                    sourceLabel: ph.chapterLabel,
                    isInline: false
                });
            }
        });
    });

    // Liên kết từ vựng ghép chứa chữ Kanji đơn (cho các chữ trên tab Kanji khi click xem flashcard)
    const vocabArray = Array.from(vocabMap.values());
    kanjiMap.forEach(kItem => {
        const ch = kItem.jpSurface;
        if (!ch || ch.length !== 1) return;
        let attached = 0;
        for (let i = 0; i < vocabArray.length && attached < 6; i++) {
            const v = vocabArray[i];
            if (v.jpSurface.length >= 2 && v.jpSurface.includes(ch)) {
                addExampleUnique(kItem, {
                    jp: v.jp,
                    vi: v.meaningText,
                    sourceLabel: v.sources[0]?.label || '',
                    isInline: false
                });
                attached++;
            }
        }
    });

    // Nạp 102 mẫu Sổ tay Ngữ pháp (Bài 13–32) vào đầu danh sách Ngữ pháp để tìm kiếm toàn cục & Từ điển xem sâu
    const handbookGrammarItems = [];
    if (typeof getGrammarHandbookData === 'function') {
        const handbookList = getGrammarHandbookData();
        const mapLessonToChapterId = (lid) => {
            if (lid === 'bai13') return 'chuong13a';
            const m = String(lid || '').match(/^bai(\d+)$/);
            if (m && m[1] !== '20') return `chuong${m[1]}`;
            return lid;
        };
        handbookList.forEach((g, idx) => {
            const topicCfg = typeof getGrammarTopicConfig === 'function' ? getGrammarTopicConfig(g.topic) : null;
            const sources = (g.lessons || []).map(lid => {
                const lCfg = typeof getGrammarLessonConfig === 'function' ? getGrammarLessonConfig(lid) : null;
                return {
                    chapterId: mapLessonToChapterId(lid),
                    label: lCfg ? lCfg.label : lid,
                    isKanji: false,
                    isKanjiLesson: false
                };
            });
            const pageOrderMap = {};
            sources.forEach(s => { pageOrderMap[s.chapterId] = idx; });

            const firstExJp = g.examples && g.examples[0] ? g.examples[0].jp : g.pattern;
            const kwList = [
                g.pattern,
                g.meaning,
                g.quickNote,
                topicCfg ? `${topicCfg.label} ${topicCfg.shortLabel}` : '',
                ...(g.variants || []),
                ...(g.politeOrSpoken || []),
                ...(g.searchKeywords || [])
            ].filter(Boolean);

            const gItem = {
                entryType: 'grammar',
                isHandbookGrammar: true,
                grammarId: g.id,
                grammarData: g,
                chapterId: sources[0] ? sources[0].chapterId : 'grammar',
                chapterLabel: sources.map(s => s.label).join(', '),
                chapterTitle: sources.map(s => s.label).join(' • '),
                sources,
                kanjiGroupIds: [],
                pageOrderMap,
                hasKanjiLessonSource: false,
                hasKanjiPageSource: false,
                hasKanji: containsKanjiChar(g.pattern),
                isKanji: false,
                isKanjiLesson: false,
                jp: g.pattern,
                jpSurface: g.pattern,
                readingDisplay: topicCfg ? topicCfg.shortLabel : '',
                hiraReading: katakanaToHiragana(g.pattern).replace(/\s+/g, ''),
                hanVietText: '',
                meaningList: [g.meaning],
                meaningText: g.meaning,
                wordTag: g.kind === 'compound' ? 'Lồng ghép' : (g.level || ''),
                radicalInfo: null,
                examples: (g.examples || []).map(ex => ({
                    jp: ex.jp,
                    vi: ex.vn,
                    sourceLabel: sources[0] ? sources[0].label : 'Ngữ pháp',
                    isInline: false
                })),
                vn: g.meaning,
                speakText: firstExJp,
                grammarKeywordsLower: kwList.join(' ').toLowerCase(),
                grammarKeywordsNoTone: removeVietnameseTones(kwList.join(' ')),
                grammarKeywordsTokens: removeVietnameseTones(kwList.join(' ')).split(/[\s,;/・\-\(\)\[\]「」【】～~〜]+/).filter(Boolean)
            };
            handbookGrammarItems.push(gItem);
        });
    }

    const unified = [...vocabMap.values(), ...handbookGrammarItems, ...grammarMap.values(), ...kanjiMap.values()];
    unified.forEach(buildSearchMetricsOnItem);

    // Chuyển phrases thành định dạng tương thích bảng nếu user chọn lọc riêng "Tha động từ"
    const phraseTableItems = phrases.map(ph => {
        const pItem = {
            entryType: 'phrase',
            chapterId: ph.chapterId,
            chapterLabel: ph.chapterLabel,
            chapterTitle: ph.chapterTitle,
            sources: [{ chapterId: ph.chapterId, label: ph.chapterLabel, isKanji: false, isKanjiLesson: false }],
            kanjiGroupIds: [],
            hasKanji: containsKanjiChar(ph.jpSurface),
            isKanji: false,
            isKanjiLesson: false,
            jp: ph.jp,
            jpSurface: ph.jpSurface,
            readingDisplay: ph.jp.match(/\(([^)]+)\)/)?.[1] || '',
            hiraReading: ph.hiraReading,
            hanVietText: '',
            meaningList: [ph.meaning],
            meaningText: ph.meaning,
            wordTag: ph.isThaDongTu ? (ph.isTuDongTu ? 'Tự động từ' : 'Tha động từ') : 'Cụm từ',
            radicalInfo: null,
            examples: [],
            vn: ph.meaning,
            speakText: ph.speakText
        };
        buildSearchMetricsOnItem(pItem);
        return pItem;
    });

    return { unified, phraseTableItems, counters };
}

function getAggregateVocabData() {
    const built = buildUnifiedDictionaryIndex();
    allPhrasePool = built.phraseTableItems;
    allCounterList = built.counters;
    return built.unified;
}

function ensureDictionaryIndexed() {
    if (allVocabList.length === 0) {
        allVocabList = getAggregateVocabData();
    }
    updateDictCategoryCountsUI();
}

function updateDictCategoryCountsUI() {
    const vocabCount = allVocabList.filter(i => i.entryType === 'vocab').length;
    const grammarCount = allVocabList.filter(i => i.entryType === 'grammar').length;
    const kanjiCount = allVocabList.filter(i => i.entryType === 'kanji').length;
    const allCount = allVocabList.filter(i => !i.mergedIntoSingleVocab).length;

    const setC = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
    };
    setC('dict-cat-count-vocab', vocabCount);
    setC('dict-cat-count-grammar', grammarCount);
    setC('dict-cat-count-kanji', kanjiCount);
    setC('dict-cat-count-all', allCount);

    setC('dp-cat-count-vocab', vocabCount);
    setC('dp-cat-count-grammar', grammarCount);
    setC('dp-cat-count-kanji', kanjiCount);
    setC('dp-cat-count-all', allCount);
}

// ==========================================================================
// 3. THUẬT TOÁN CHẤM ĐIỂM ĐỘ KHỚP 5 BẬC & CẮT NHIỄU TỰ ĐỘNG
// ==========================================================================

function hasWholePhraseMatch(targetText, queryPhrase) {
    if (!targetText || !queryPhrase) return false;
    if (targetText === queryPhrase) return true;
    const escaped = queryPhrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(?:^|[\\s,;/\\(\\)\\[\\]\\.\\-\\?\\!~～〜・"':])${escaped}(?:$|[\\s,;/\\(\\)\\[\\]\\.\\-\\?\\!~～〜・"':])`, 'i');
    return regex.test(targetText);
}

function scoreVocabSearchMatch(item, qCtx) {
    const {
        qRaw, qLower, qNoSpaces, qNoTone, qNoToneWords, qWords,
        hasDiacritics, isJapanese, qHira, qKata, qRomajiNorm, isBroad
    } = qCtx;

    const lenPenalty = Math.min(40, Math.floor((item.vnMainLower.length || 0) * 0.8));

    // TRƯỜNG HỢP 1: Gõ trực tiếp chữ Nhật (Kanji / Hiragana / Katakana)
    if (isJapanese) {
        const qNormKana = katakanaToHiragana(qRaw).replace(/\s+/g, '');
        if (item.jpSurface === qRaw || item.hiraReading === qRaw || item.hiraReading === qNormKana || item.jp === qRaw) {
            return 1000;
        }
        if (item.jpSurface.startsWith(qRaw) || item.hiraReading.startsWith(qNormKana)) {
            return 880 - Math.min(30, item.jpSurface.length * 2);
        }
        if (item.jp.includes(qRaw) || (qNormKana && item.hiraReading.includes(qNormKana))) {
            return 680 - Math.min(30, item.jp.length);
        }
        if (item.isHandbookGrammar && item.grammarKeywordsLower && item.grammarKeywordsLower.includes(qRaw.toLowerCase())) {
            return 640;
        }
        return 0;
    }

    // TRƯỜNG HỢP 2: Tiếng Việt CÓ DẤU
    if (hasDiacritics) {
        if (item.vnMainLower === qLower || item.hanVietLower === qLower || item.vnFullLower === qLower) {
            return 1000;
        }
        if (item.vnSegmentsLower.includes(qLower)) {
            return 930 - lenPenalty;
        }
        for (const seg of item.vnSegmentsLower) {
            if (seg.startsWith(qLower + ' ')) {
                return 820 - lenPenalty;
            }
        }
        if (item.hanVietLower && (item.hanVietLower === qLower || item.hanVietLower.startsWith(qLower + ' '))) {
            return 810 - lenPenalty;
        }
        const allTokensMatched = qWords.every(w => item.vnTokensLower.includes(w));
        if (allTokensMatched && hasWholePhraseMatch(item.vnFullLower, qLower)) {
            return 660 - lenPenalty;
        }
        if (item.hanVietLower && hasWholePhraseMatch(item.hanVietLower, qLower)) {
            return 650 - lenPenalty;
        }
        if (allTokensMatched && qWords.length > 1) {
            return 560 - lenPenalty;
        }
        if (item.isHandbookGrammar && item.grammarKeywordsLower && item.grammarKeywordsLower.includes(qLower)) {
            return 580 - lenPenalty;
        }
        if (isBroad && (item.vnFullLower.includes(qLower) || item.hanVietLower.includes(qLower))) {
            return 300 - lenPenalty;
        }
        return 0;
    }

    // TRƯỜNG HỢP 3: Chữ cái Latin KHÔNG DẤU (Romaji hoặc Tiếng Việt không dấu)
    let bestScore = 0;

    if (item.isHandbookGrammar && item.grammarKeywordsNoTone) {
        if (item.grammarKeywordsTokens && item.grammarKeywordsTokens.includes(qNoSpaces)) {
            bestScore = Math.max(bestScore, 960);
        } else if (qNoTone.length >= 2 && hasWholePhraseMatch(item.grammarKeywordsNoTone, qNoTone)) {
            bestScore = Math.max(bestScore, 840);
        } else if (qNoToneWords.length > 1 && qNoToneWords.every(w => item.grammarKeywordsNoTone.includes(w))) {
            bestScore = Math.max(bestScore, 720);
        } else if (qNoSpaces.length >= 3 && item.grammarKeywordsNoTone.includes(qNoSpaces)) {
            bestScore = Math.max(bestScore, 620);
        }
    }

    if (qNoSpaces.length >= 2) {
        if (item.romajiClean === qNoSpaces || item.romajiLower === qLower) {
            bestScore = Math.max(bestScore, 1000);
        } else if (item.romajiTokens.includes(qNoSpaces)) {
            bestScore = Math.max(bestScore, 910 - Math.min(30, item.romajiClean.length));
        } else if (qHira && (item.hiraReading === qHira || item.jpSurface === qHira || item.jpSurface === qKata)) {
            bestScore = Math.max(bestScore, 980);
        } else if (qNoSpaces.length >= 3 && item.romajiClean.startsWith(qNoSpaces)) {
            bestScore = Math.max(bestScore, 790 - Math.min(35, item.romajiClean.length));
        } else if (isBroad && qNoSpaces.length >= 3 && (item.romajiClean.includes(qNoSpaces) || (qRomajiNorm && item.romajiNorm.includes(qRomajiNorm)))) {
            bestScore = Math.max(bestScore, 340 - Math.min(30, item.romajiClean.length));
        }
    }

    if (item.vnMainNoTone === qNoTone || (item.hanVietNoTone && item.hanVietNoTone === qNoTone)) {
        bestScore = Math.max(bestScore, 990);
    } else if (item.vnSegmentsNoTone.includes(qNoTone) || item.hanVietTokens.includes(qNoTone)) {
        bestScore = Math.max(bestScore, 915 - lenPenalty);
    } else {
        for (const seg of item.vnSegmentsNoTone) {
            if (seg.startsWith(qNoTone + ' ')) {
                bestScore = Math.max(bestScore, 800 - lenPenalty);
                break;
            }
        }
        if (item.hanVietNoTone && item.hanVietNoTone.startsWith(qNoTone + ' ')) {
            bestScore = Math.max(bestScore, 795 - lenPenalty);
        }

        const allNoToneTokens = qNoToneWords.every(w => item.vnTokensNoTone.includes(w) || item.hanVietTokens.includes(w));
        if (allNoToneTokens && (hasWholePhraseMatch(item.vnFullNoTone, qNoTone) || hasWholePhraseMatch(item.hanVietNoTone, qNoTone))) {
            bestScore = Math.max(bestScore, 640 - lenPenalty);
        } else if (allNoToneTokens && qNoToneWords.length > 1) {
            bestScore = Math.max(bestScore, 550 - lenPenalty);
        } else if (isBroad && qNoTone.length >= 2 && (item.vnFullNoTone.includes(qNoTone) || item.hanVietNoTone.includes(qNoTone))) {
            bestScore = Math.max(bestScore, 290 - lenPenalty);
        }
    }

    return bestScore;
}

// ==========================================================================
// 4. BỘ LỌC PHÂN LOẠI (TỪ VỰNG / NGỮ PHÁP / KANJI) & THỨ TỰ TỪ ĐIỂN
// ==========================================================================

function setDictionaryCategory(cat) {
    currentDictCategory = cat;
    ['vocab', 'grammar', 'kanji', 'all'].forEach(c => {
        document.getElementById(`dict-cat-btn-${c}`)?.classList.toggle('active', c === cat);
    });
    if (cat === 'kanji' && currentDictOrderMode === 'jp_50') {
        currentDictOrderMode = 'hv_az';
        ['vn_az', 'jp_50', 'hv_az', 'chapter'].forEach(m => {
            document.getElementById(`dict-mode-btn-${m}`)?.classList.toggle('active', m === 'hv_az');
        });
        currentDictLetter = 'all';
        currentDictSubKana = 'all';
        renderDictionaryIndexBar();
    }
    filterVocabTable(true);
}

function setDictionaryOrderMode(mode) {
    currentDictOrderMode = mode;
    currentDictLetter = 'all';
    currentDictSubKana = 'all';

    ['vn_az', 'jp_50', 'hv_az', 'chapter'].forEach(m => {
        document.getElementById(`dict-mode-btn-${m}`)?.classList.toggle('active', m === mode);
    });

    renderDictionaryIndexBar();
    filterVocabTable(true);
}

function setDictionaryLetterFilter(letter) {
    currentDictLetter = letter;
    currentDictSubKana = 'all';
    renderDictionaryIndexBar();
    filterVocabTable(true);
}

function setDictionarySubKanaFilter(colKana) {
    currentDictSubKana = colKana;
    renderDictionaryIndexBar();
    filterVocabTable(true);
}

function setSearchPrecisionMode(mode) {
    searchPrecisionMode = mode;
    document.getElementById('search-mode-exact')?.classList.toggle('active', mode === 'exact');
    document.getElementById('search-mode-broad')?.classList.toggle('active', mode === 'broad');
    filterVocabTable(true);
}

function renderDictionaryIndexBar() {
    const bar = document.getElementById('dict-alphabet-bar');
    const subBar = document.getElementById('dict-subkana-bar');
    if (!bar) return;

    if (currentDictOrderMode === 'chapter') {
        bar.style.display = 'none';
        if (subBar) subBar.style.display = 'none';
        return;
    }

    bar.style.display = 'flex';

    if (currentDictOrderMode === 'vn_az' || currentDictOrderMode === 'hv_az') {
        if (subBar) subBar.style.display = 'none';
        let html = `<button type="button" class="dict-idx-pill ${currentDictLetter === 'all' ? 'active' : ''}" onclick="setDictionaryLetterFilter('all')">Tất cả</button>`;
        VN_ALPHABET_LIST.forEach(ch => {
            const isAct = currentDictLetter === ch;
            html += `<button type="button" class="dict-idx-pill ${isAct ? 'active' : ''}" onclick="setDictionaryLetterFilter('${ch}')">${ch}</button>`;
        });
        bar.innerHTML = html;
        return;
    }

    if (currentDictOrderMode === 'jp_50') {
        let html = `<button type="button" class="dict-idx-pill ${currentDictLetter === 'all' ? 'active' : ''}" onclick="setDictionaryLetterFilter('all')">Tất cả 50 âm</button>`;
        GOJUON_ROWS_CONFIG.forEach(r => {
            const isAct = currentDictLetter === r.row;
            html += `<button type="button" class="dict-idx-pill dict-idx-kana ${isAct ? 'active' : ''}" onclick="setDictionaryLetterFilter('${r.row}')">${r.label}</button>`;
        });
        bar.innerHTML = html;

        if (subBar) {
            const activeRowObj = GOJUON_ROWS_CONFIG.find(r => r.row === currentDictLetter);
            if (activeRowObj) {
                subBar.style.display = 'flex';
                let subHtml = `<span class="dict-subkana-label">Hàng ${activeRowObj.row}:</span>`;
                subHtml += `<button type="button" class="dict-idx-pill ${currentDictSubKana === 'all' ? 'active' : ''}" onclick="setDictionarySubKanaFilter('all')">Tất cả</button>`;
                activeRowObj.cols.forEach(c => {
                    const roma = KANA_TO_ROMAJI_MAP[c] || '';
                    const isAct = currentDictSubKana === c;
                    subHtml += `<button type="button" class="dict-idx-pill dict-idx-kana ${isAct ? 'active' : ''}" onclick="setDictionarySubKanaFilter('${c}')">${c} (${roma})</button>`;
                });
                subBar.innerHTML = subHtml;
            } else {
                subBar.style.display = 'none';
            }
        }
    }
}

function compareItemsByOrderMode(a, b, orderMode) {
    if (orderMode === 'vn_az') {
        return a.vnSortKey.localeCompare(b.vnSortKey, 'vi');
    }
    if (orderMode === 'jp_50') {
        if (a.hiraReading && b.hiraReading) {
            return a.hiraReading.localeCompare(b.hiraReading, 'ja');
        }
        if (a.hiraReading) return -1;
        if (b.hiraReading) return 1;
        return a.jpSurface.localeCompare(b.jpSurface, 'ja');
    }
    if (orderMode === 'hv_az') {
        const hvA = a.hanVietSortKey || a.hanVietLower || a.vnSortKey;
        const hvB = b.hanVietSortKey || b.hanVietLower || b.vnSortKey;
        const cmp = hvA.localeCompare(hvB, 'vi');
        if (cmp !== 0) return cmp;
        return a.vnSortKey.localeCompare(b.vnSortKey, 'vi');
    }
    return 0;
}

function compareItemsByDictionaryOrder(a, b) {
    return compareItemsByOrderMode(a, b, currentDictOrderMode);
}

// ==========================================================================
// 5. POPUP TỪ ĐIỂN TOÀN CỤC & FLASHCARD CHI TIẾT TỪ VỰNG
// ==========================================================================

let vocabPopupPreviousOverflow = '';
let pendingSelectionQuery = '';
let pendingSelectionTimestamp = 0;

function showDictToast(message) {
    if (typeof showToast === 'function') {
        showToast(message);
        return;
    }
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
    }, 3000);
}

function isVocabSearchModalOpen() {
    const modal = document.getElementById('vocab-summary-modal');
    return !!(modal && modal.style.display !== 'none');
}

function isDictWordFlashcardOpen() {
    const modal = document.getElementById('dict-word-flashcard-modal');
    return !!(modal && modal.style.display !== 'none');
}

function isOtherModalOpen() {
    const overlays = document.querySelectorAll('.modal-overlay');
    for (let i = 0; i < overlays.length; i++) {
        const el = overlays[i];
        if (el.id !== 'vocab-summary-modal' && el.id !== 'dict-word-flashcard-modal' && el.style.display !== 'none') {
            return true;
        }
    }
    return false;
}

function captureVocabSearchSelection() {
    if (isVocabSearchModalOpen()) {
        pendingSelectionQuery = '';
        return '';
    }
    const sel = window.getSelection ? window.getSelection() : null;
    if (!sel || sel.rangeCount === 0) {
        pendingSelectionQuery = '';
        return '';
    }
    const anchorNode = sel.anchorNode;
    const anchorEl = anchorNode && anchorNode.nodeType === 1 ? anchorNode : anchorNode?.parentElement;
    if (anchorEl && anchorEl.closest && anchorEl.closest('#vocab-summary-modal')) {
        pendingSelectionQuery = '';
        return '';
    }
    const text = sel.toString().replace(/\s+/g, ' ').trim();
    if (text && text.length >= 1 && text.length <= 45) {
        pendingSelectionQuery = text;
        pendingSelectionTimestamp = Date.now();
        return text;
    }
    pendingSelectionQuery = '';
    return '';
}

function consumePendingSelectionQuery() {
    const liveSel = captureVocabSearchSelection();
    if (liveSel) {
        pendingSelectionQuery = '';
        return liveSel;
    }
    if (pendingSelectionQuery && (Date.now() - pendingSelectionTimestamp) < 800) {
        const q = pendingSelectionQuery;
        pendingSelectionQuery = '';
        return q;
    }
    pendingSelectionQuery = '';
    return '';
}

function buildChapterFilterOptionsHtml(category = 'all') {
    if (typeof CHAPTERS_CONFIG === 'undefined') {
        return '<option value="all">📚 Tất cả bài học</option>';
    }

    const isKanjiOnly = (category === 'kanji');
    const isVocabOrGrammar = (category === 'vocab' || category === 'grammar');
    let optionsHtml = isKanjiOnly
        ? '<option value="all">📄 Tất cả trang Đông Du (N5 + N4)</option>'
        : '<option value="all">📚 Tất cả bài &amp; trang Đông Du</option>';

    CHAPTERS_CONFIG.forEach(chapter => {
        if (chapter.skipInSummary) return;
        if (chapter.isKanjiPageGroup && Array.isArray(chapter.pagesConfig)) {
            if (isVocabOrGrammar) return;
            const totalChars = chapter.pagesConfig.reduce((acc, p) => acc + p.count, 0);
            const totalPages = chapter.pagesConfig.length;
            optionsHtml += `<optgroup label="${escapeHtml(chapter.icon)} ${escapeHtml(chapter.title)} (${totalChars} chữ)">`;
            optionsHtml += `<option value="${escapeHtml(chapter.id)}">${escapeHtml(chapter.icon)} Tất cả ${totalPages} trang ${escapeHtml(chapter.shortName)} (${totalChars} chữ)</option>`;
            chapter.pagesConfig.forEach(p => {
                optionsHtml += `<option value="${escapeHtml(p.id)}">&nbsp;&nbsp;&nbsp;↳ ${escapeHtml(p.shortName)}: ${escapeHtml(p.title)} (${p.count} chữ)</option>`;
            });
            optionsHtml += `</optgroup>`;
        } else if (chapter.isKanjiLessonGroup) {
            if (isKanjiOnly) return;
            const totalLessonWords = typeof KANJI_LESSONS_CONFIG !== 'undefined'
                ? KANJI_LESSONS_CONFIG.reduce((acc, l) => acc + l.count, 0)
                : 774;
            const totalLessonCount = typeof KANJI_LESSONS_CONFIG !== 'undefined'
                ? KANJI_LESSONS_CONFIG.length
                : 18;
            optionsHtml += `<optgroup label="📗 Từ Vựng Kanji Theo Bài (${totalLessonWords} từ)">`;
            optionsHtml += `<option value="${escapeHtml(chapter.id)}">📗 Tất cả ${totalLessonCount} bài Kanji (${totalLessonWords} từ)</option>`;
            if (typeof KANJI_LESSONS_CONFIG !== 'undefined') {
                KANJI_LESSONS_CONFIG.forEach(l => {
                    optionsHtml += `<option value="${escapeHtml(l.id)}">&nbsp;&nbsp;&nbsp;↳ ${escapeHtml(l.shortName)}: ${escapeHtml(l.title)} (${l.count} từ)</option>`;
                });
            }
            optionsHtml += `</optgroup>`;
        } else {
            if (isKanjiOnly) return;
            const hasData = (chapter.id === 'dem')
                ? (typeof generateMixedCounters === 'function')
                : !!(chapter.getAllData ? chapter.getAllData() : (chapter.getData ? chapter.getData() : null));
            if (!hasData) return;
            const prefix = chapter.isSpecial ? `${chapter.icon} ` : `${chapter.label} - `;
            optionsHtml += `<option value="${escapeHtml(chapter.id)}">${escapeHtml(prefix + chapter.title)}</option>`;
        }
    });

    return optionsHtml;
}

function populateVocabChapterFilterOptions() {
    const legacySelect = document.getElementById('vocab-chapter-filter');
    if (legacySelect) {
        const prevVal = legacySelect.value || 'all';
        legacySelect.innerHTML = buildChapterFilterOptionsHtml('all');
        if (legacySelect.querySelector(`option[value="${prevVal}"]`)) {
            legacySelect.value = prevVal;
        }
    }
    syncDictPageChapterOptions();
}

function syncDictPageChapterOptions() {
    const select = document.getElementById('dict-page-chapter-filter');
    if (!select) return;
    select.innerHTML = buildChapterFilterOptionsHtml(dictPageState.category);
    if (select.querySelector(`option[value="${dictPageState.chapter}"]`)) {
        select.value = dictPageState.chapter;
    } else {
        dictPageState.chapter = 'all';
        select.value = 'all';
    }
}

function escapeDictJsArg(str) {
    return String(str || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function extractDictInspectKanjiChars(str) {
    if (!str) return [];
    const matches = String(str).match(/[\u4E00-\u9FFF\u3400-\u4DBF]/g) || [];
    return Array.from(new Set(matches));
}

function buildDictInspectKanjiCard(char, fallbackItem = null) {
    const catalog = typeof getUnifiedKanjiCatalog === 'function' ? getUnifiedKanjiCatalog() : [];
    const found = catalog.find(it => it.char === char) || null;
    const radObj = typeof KANJI_RADICALS_CONFIG !== 'undefined'
        ? KANJI_RADICALS_CONFIG.find(r => r.char === char)
        : null;
    const tags = typeof getKanjiRadicalTagInfo === 'function' ? getKanjiRadicalTagInfo(char) : null;

    const fbRad = fallbackItem && fallbackItem.radicalInfo ? fallbackItem.radicalInfo : null;
    const pages = (found && Array.isArray(found.pages) && found.pages.length > 0)
        ? found.pages
        : ((fallbackItem && Array.isArray(fallbackItem.sources))
            ? fallbackItem.sources.map(s => ({ shortName: s.label }))
            : []);

    return {
        kind: 'single',
        char,
        hanViet: (found && found.hanViet) || (radObj && radObj.hanViet) || (fallbackItem && fallbackItem.hanVietText) || char,
        meaning: (found && found.meaning) || (radObj && radObj.meaning) || (fallbackItem && fallbackItem.meaningText) || '',
        level: (found && found.level) || '',
        pages,
        primaryRadical: (tags && tags.primaryRadical) || (found && found.primaryRadical) || (fbRad && fbRad.primaryRadical) || (radObj ? radObj.name : ''),
        radicals: (tags && tags.radicals) || (found && found.radicals) || (fbRad && fbRad.radicals) || (radObj ? [radObj.name] : []),
        speakText: char
    };
}

function getDictInspectVocabForKanji(char, fallbackExamples = [], limit = 8) {
    if (!char) return [];
    const results = [];
    const seen = new Set();

    if (typeof getVocabExamplesForKanji === 'function') {
        getVocabExamplesForKanji(char, limit).forEach(v => {
            if (!v || !v.word || seen.has(v.word)) return;
            seen.add(v.word);
            results.push({
                word: v.word,
                reading: v.reading || '',
                meaning: v.meaning || v.hanViet || '',
                speakText: v.reading || v.word
            });
        });
    }

    if (results.length < limit && Array.isArray(fallbackExamples)) {
        for (let i = 0; i < fallbackExamples.length && results.length < limit; i++) {
            const ex = fallbackExamples[i];
            if (!ex || !ex.jp) continue;
            const m = String(ex.jp).trim().match(/^(.+?)\s*\(([^()]+)\)\s*$/);
            const word = m ? m[1].trim() : String(ex.jp).trim();
            const reading = m ? m[2].trim() : '';
            if (seen.has(word)) continue;
            seen.add(word);
            results.push({
                word,
                reading,
                meaning: ex.vi || '',
                speakText: reading || word
            });
        }
    }

    if (results.length < limit && Array.isArray(allVocabList)) {
        for (let i = 0; i < allVocabList.length && results.length < limit; i++) {
            const it = allVocabList[i];
            if (!it || it.entryType !== 'vocab' || !it.jpSurface || it.jpSurface.length < 2) continue;
            if (!it.jpSurface.includes(char) || seen.has(it.jpSurface)) continue;
            seen.add(it.jpSurface);
            results.push({
                word: it.jpSurface,
                reading: it.readingDisplay || '',
                meaning: it.meaningText || it.hanVietText || '',
                speakText: it.speakText || it.jpSurface
            });
        }
    }

    return results;
}

function ensureDictWordFlashcardMounted() {
    let modal = document.getElementById('dict-word-flashcard-modal');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'dict-word-flashcard-modal';
    modal.className = 'modal-overlay dict-fc-overlay';
    modal.style.display = 'none';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');

    modal.innerHTML = `
        <div class="dict-fc-shell dict-inspect-shell" id="dict-fc-shell" onclick="event.stopPropagation()" onmousedown="event.stopPropagation()" ontouchstart="event.stopPropagation()">
            <div class="dict-fc-topbar">
                <div class="dict-fc-badges" id="dict-fc-badges"></div>
                <div class="dict-fc-top-actions">
                    <button type="button" class="modal-close-btn" onclick="closeDictWordFlashcard()" aria-label="Đóng">✕</button>
                </div>
            </div>

            <div class="dict-inspect-body" id="dict-fc-card"></div>
        </div>
    `;

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeDictWordFlashcard();
    });

    document.body.appendChild(modal);
    return modal;
}

function openDictWordFlashcard(index) {
    if (!currentFilteredList || index < 0 || index >= currentFilteredList.length) return;
    const targetItem = currentFilteredList[index];
    // Với mục Sổ tay Ngữ pháp -> mở ngay Flashcard xem nhanh 2 mặt chuyên biệt
    if (targetItem && targetItem.grammarData && typeof openGrammarQuickFlashcard === 'function') {
        const grammarIds = currentFilteredList
            .filter(it => it && it.grammarData)
            .map(it => it.grammarData.id);
        openGrammarQuickFlashcard(targetItem.grammarData.id, { listIds: grammarIds });
        return;
    }
    ensureDictWordFlashcardMounted();
    currentDictFlashcardIndex = index;
    dictInspectState = {
        baseItem: targetItem,
        activeCharIdx: 0,
        inspectStack: []
    };
    renderDictWordFlashcard();
    const modal = document.getElementById('dict-word-flashcard-modal');
    if (modal) modal.style.display = 'flex';
}

function closeDictWordFlashcard() {
    const modal = document.getElementById('dict-word-flashcard-modal');
    if (modal) modal.style.display = 'none';
    currentDictFlashcardIndex = -1;
    dictInspectState = {
        baseItem: null,
        activeCharIdx: 0,
        inspectStack: []
    };
}

function selectDictModalWordChar(charIdx) {
    dictInspectState.activeCharIdx = charIdx;
    renderDictWordFlashcard({ preserveScroll: true });
}

function inspectDictModalKanji(char) {
    if (!char || !isDictWordFlashcardOpen()) return;
    const card = buildDictInspectKanjiCard(char, null);
    const top = dictInspectState.inspectStack[dictInspectState.inspectStack.length - 1];
    if (top && top.char === char) return;
    dictInspectState.inspectStack.push(card);
    renderDictWordFlashcard();
}

function inspectDictModalRadical(radicalName) {
    if (!radicalName || typeof KANJI_RADICAL_BY_NAME === 'undefined') return;
    const rad = KANJI_RADICAL_BY_NAME[radicalName];
    if (!rad || !rad.char) return;
    inspectDictModalKanji(rad.char);
}

function exitDictModalInspect(targetLevel = -1) {
    if (targetLevel < 0) {
        dictInspectState.inspectStack = [];
    } else {
        dictInspectState.inspectStack = dictInspectState.inspectStack.slice(0, targetLevel + 1);
    }
    renderDictWordFlashcard();
}

function speakDictFlashcardText(text, event) {
    if (event) event.stopPropagation();
    if (text && typeof speakJapanese === 'function') {
        speakJapanese(text);
    }
}

function renderDictInspectRelatedTilesHtml(itemsList, showPct = false, inspectFnName = 'inspectDictModalKanji') {
    return itemsList.map(entry => {
        const it = entry.item;
        const hvShort = (it.hanViet || it.char).split('/')[0].trim();
        const pct = entry.similarityPct ? Math.round(entry.similarityPct) : 0;
        const tooltip = `${it.char} • ${it.hanViet}${it.meaning ? ' — ' + it.meaning : ''}${pct ? ` • Giống ${pct}%` : ''} (${it.level})`;
        const safeChar = escapeDictJsArg(it.char);

        return `
            <button type="button" class="kd-rel-tile ${showPct ? 'has-pct' : ''}" onclick="${inspectFnName}('${safeChar}')" title="${escapeHtml(tooltip)}">
                <span class="kdr-top">${escapeHtml(it.char)}</span>
                <span class="kdr-bottom">
                    <span class="kdr-hv">${escapeHtml(hvShort)}</span>
                    ${showPct && pct ? `<span class="kdr-pct">Giống ${pct}%</span>` : ''}
                </span>
            </button>
        `;
    }).join('');
}

function buildDictionaryDetailViewHtml({
    baseItem,
    activeCharIdx = 0,
    inspectStack = [],
    selectCharFn = 'selectDictModalWordChar',
    inspectKanjiFn = 'inspectDictModalKanji',
    inspectRadicalFn = 'inspectDictModalRadical',
    exitInspectFn = 'exitDictModalInspect',
    showInlineHeaderBadges = false
}) {
    if (!baseItem) return { badgesHtml: '', bodyHtml: '' };

    const isInspecting = inspectStack.length > 0;
    const baseKanjiChars = extractDictInspectKanjiChars(baseItem.jpSurface);
    const isBaseSingleKanji = (baseItem.entryType === 'kanji');
    const displayKanjiCard = isInspecting
        ? inspectStack[inspectStack.length - 1]
        : (isBaseSingleKanji ? buildDictInspectKanjiCard(baseItem.jpSurface, baseItem) : null);

    // 1. Badges
    const typeLabelMap = {
        vocab: { text: 'Từ vựng', cls: 'dfc-type-vocab' },
        grammar: { text: 'Ngữ pháp', cls: 'dfc-type-grammar' },
        kanji: { text: 'Kanji', cls: 'dfc-type-kanji' },
        phrase: { text: 'Cụm từ', cls: 'dfc-type-vocab' },
        counter: { text: 'Đếm số', cls: 'dfc-type-vocab' }
    };
    let badgesHtml = '';
    if (isInspecting && displayKanjiCard) {
        const pagePills = (displayKanjiCard.pages || []).slice(0, 4).map(p =>
            `<span class="dfc-lesson-pill">${escapeHtml(p.shortName)}</span>`
        ).join('');
        const lvlPill = displayKanjiCard.level ? `<span class="dfc-lesson-pill">${escapeHtml(displayKanjiCard.level)}</span>` : '';
        badgesHtml = `<span class="dfc-type-pill dfc-type-kanji">Kanji</span>${lvlPill}${pagePills}`;
    } else {
        const typeInfo = typeLabelMap[baseItem.entryType] || typeLabelMap.vocab;
        const lessonPillsHtml = (baseItem.sources || []).map(src =>
            `<span class="dfc-lesson-pill">${escapeHtml(src.label)}</span>`
        ).join('');
        badgesHtml = `<span class="dfc-type-pill ${typeInfo.cls}">${typeInfo.text}</span>${lessonPillsHtml}`;
    }

    // 2. Xác định chữ Hán đang focus
    let focusChar = '';
    if (displayKanjiCard) {
        focusChar = displayKanjiCard.char;
    } else if (baseKanjiChars.length > 0) {
        const idx = Math.min(activeCharIdx || 0, baseKanjiChars.length - 1);
        focusChar = baseKanjiChars[idx] || baseKanjiChars[0];
    }

    const focusInfo = focusChar ? buildDictInspectKanjiCard(focusChar, isBaseSingleKanji && !isInspecting ? baseItem : null) : null;
    const relatedData = (focusChar && typeof getRelatedKanjiForChar === 'function')
        ? getRelatedKanjiForChar(focusChar)
        : { containedIn: [], similar: [] };

    // 3. Breadcrumb khi đào sâu
    let breadcrumbHtml = '';
    if (isInspecting) {
        const baseLabel = isBaseSingleKanji
            ? `${baseItem.jpSurface}${baseItem.hanVietText ? ` (${baseItem.hanVietText})` : ''}`
            : baseItem.jpSurface;
        const trail = inspectStack.map((item, idx) => {
            const isLast = idx === inspectStack.length - 1;
            if (isLast) {
                return `<span class="kdb-sep">➔</span><span class="kdb-current">${escapeHtml(item.char)} (${escapeHtml(item.hanViet)})</span>`;
            }
            return `<span class="kdb-sep">➔</span><button type="button" class="kdb-link" onclick="${exitInspectFn}(${idx})">${escapeHtml(item.char)}</button>`;
        }).join('');

        breadcrumbHtml = `
            <div class="kd-breadcrumb-bar">
                <div class="kdb-trail">
                    <button type="button" class="kdb-link kdb-origin" onclick="${exitInspectFn}(-1)">↩ ${escapeHtml(baseLabel)}</button>
                    ${trail}
                </div>
                <button type="button" class="kdb-reset-btn" onclick="${exitInspectFn}(-1)">Quay lại</button>
            </div>
        `;
    }

    // 4. Bộ thủ
    const primaryRad = (focusInfo && focusInfo.primaryRadical) || '';
    const secondaryRads = (focusInfo && Array.isArray(focusInfo.radicals) ? focusInfo.radicals : []).filter(r => r !== primaryRad);
    const radicalsHtml = (primaryRad || secondaryRads.length > 0) ? `
        <div class="kd-meta-section">
            <div class="kd-meta-label">Bộ thủ</div>
            <div class="kd-radicals-row">
                ${primaryRad ? `<button type="button" class="kd-rad-chip kd-rad-primary" onclick="${inspectRadicalFn}('${escapeDictJsArg(primaryRad)}')">📌 ${escapeHtml(primaryRad)}</button>` : ''}
                ${secondaryRads.map(r => `<button type="button" class="kd-rad-chip kd-rad-comp" onclick="${inspectRadicalFn}('${escapeDictJsArg(r)}')">🧩 ${escapeHtml(r)}</button>`).join('')}
            </div>
        </div>
    ` : '';

    // 5. Hero section
    let heroHtml = '';
    const isGrammarDeepView = (!isInspecting && baseItem.entryType === 'grammar' && baseItem.grammarData && typeof buildGrammarDeepDetailHtml === 'function');
    if (isGrammarDeepView) {
        const charTabsHtml = baseKanjiChars.map((ch, idx) => {
            const chInfo = buildDictInspectKanjiCard(ch, null);
            const isAct = idx === (activeCharIdx || 0);
            return `
                <button type="button" class="kd-word-char-tab ${isAct ? 'active' : ''}" onclick="${selectCharFn}(${idx})">
                    <span class="kdw-ch">${escapeHtml(ch)}</span>
                    <span class="kdw-hv">${escapeHtml(chInfo.hanViet)}</span>
                </button>
            `;
        }).join('');

        const grammarDeepHtml = buildGrammarDeepDetailHtml(baseItem.grammarData, {
            onSelectGrammarFn: 'selectDictPageGrammarById',
            onOpenQuickCardFn: 'openGrammarQuickFlashcard',
            showHeaderBadges: showInlineHeaderBadges
        });

        const kanjiInGrammarHtml = baseKanjiChars.length > 0 ? `
            <div class="gh-kanji-breakdown">
                <div class="kd-meta-section">
                    <div class="kd-meta-label">Phân tích chữ Hán trong cấu trúc</div>
                    <div class="kd-word-chars-bar">${charTabsHtml}</div>
                </div>
                ${radicalsHtml}
            </div>
        ` : '';

        heroHtml = `${grammarDeepHtml}${kanjiInGrammarHtml}`;
    } else if (displayKanjiCard) {
        const pageBadges = (displayKanjiCard.pages || []).slice(0, 4).map(p =>
            `<span class="kd-page-pill">${escapeHtml(p.shortName)}</span>`
        ).join('');
        const vocabExamples = getDictInspectVocabForKanji(
            displayKanjiCard.char,
            !isInspecting ? (baseItem.examples || []) : [],
            8
        );
        const vocabHtml = vocabExamples.length > 0 ? `
            <div class="kd-meta-section">
                <div class="kd-meta-label">Từ vựng chứa「${escapeHtml(displayKanjiCard.char)}」</div>
                <div class="kd-vocab-chips">
                    ${vocabExamples.map(v => `
                        <button type="button" class="kd-vocab-chip" onclick="speakDictFlashcardText('${escapeDictJsArg(v.speakText)}', event)">
                            <span class="kdv-jp">${escapeHtml(v.word)}</span>
                            ${v.reading && v.reading !== v.word ? `<span class="kdv-hira">${escapeHtml(v.reading)}</span>` : ''}
                            ${v.meaning ? `<span class="kdv-vn">${escapeHtml(v.meaning)}</span>` : ''}
                            <span class="kdv-audio">🔊</span>
                        </button>
                    `).join('')}
                </div>
            </div>
        ` : '';

        heroHtml = `
            <div class="kd-hero-layout">
                <div class="kd-char-col">
                    <div class="kd-char-box">
                        ${displayKanjiCard.level ? `<span class="kd-level-badge">${escapeHtml(displayKanjiCard.level)}</span>` : ''}
                        <span class="kd-char-glyph">${escapeHtml(displayKanjiCard.char)}</span>
                    </div>
                    <button type="button" class="kd-speak-btn" onclick="speakDictFlashcardText('${escapeDictJsArg(displayKanjiCard.speakText)}', event)">🔊 Phát âm</button>
                </div>

                <div class="kd-info-col">
                    <div class="kd-hv-row">
                        <span class="kd-hv-badge">${escapeHtml(displayKanjiCard.hanViet)}</span>
                        ${pageBadges}
                    </div>
                    <div class="kd-meaning">${escapeHtml(displayKanjiCard.meaning || displayKanjiCard.hanViet)}</div>
                    ${radicalsHtml}
                    ${vocabHtml}
                </div>
            </div>
        `;
    } else {
        const charTabsHtml = baseKanjiChars.map((ch, idx) => {
            const chInfo = buildDictInspectKanjiCard(ch, null);
            const isAct = idx === (activeCharIdx || 0);
            return `
                <button type="button" class="kd-word-char-tab ${isAct ? 'active' : ''}" onclick="${selectCharFn}(${idx})">
                    <span class="kdw-ch">${escapeHtml(ch)}</span>
                    <span class="kdw-hv">${escapeHtml(chInfo.hanViet)}</span>
                </button>
            `;
        }).join('');

        const exHtml = (baseItem.examples && baseItem.examples.length > 0) ? `
            <div class="kd-meta-section">
                <div class="kd-meta-label">Cụm từ &amp; Ví dụ</div>
                <div class="kd-vocab-chips">
                    ${baseItem.examples.map(ex => `
                        <button type="button" class="kd-vocab-chip" onclick="speakDictFlashcardText('${escapeDictJsArg(ex.jp)}', event)">
                            <span class="kdv-jp">${escapeHtml(ex.jp)}</span>
                            ${ex.vi ? `<span class="kdv-vn">${escapeHtml(ex.vi)}</span>` : ''}
                            <span class="kdv-audio">🔊</span>
                        </button>
                    `).join('')}
                </div>
            </div>
        ` : '';

        const hvBadgeHtml = baseItem.hanVietText ? `<span class="kd-hv-badge">${escapeHtml(baseItem.hanVietText)}</span>` : '';
        const tagPillHtml = baseItem.wordTag ? `<span class="kd-page-pill">${escapeHtml(baseItem.wordTag)}</span>` : '';
        const safeSpeak = escapeDictJsArg(baseItem.speakText || baseItem.jpSurface);

        heroHtml = `
            <div class="kd-hero-layout kd-hero-word">
                <div class="kd-word-col">
                    <div class="kd-word-box">
                        <div class="kd-word-main">${formatDictJpSurfaceHtml(baseItem.jpSurface)}</div>
                        ${baseItem.readingDisplay ? `<div class="kd-word-reading">${escapeHtml(baseItem.readingDisplay)}</div>` : ''}
                    </div>
                    <button type="button" class="kd-speak-btn" onclick="speakDictFlashcardText('${safeSpeak}', event)">🔊 Phát âm</button>
                </div>

                <div class="kd-info-col">
                    ${(hvBadgeHtml || tagPillHtml) ? `<div class="kd-hv-row">${hvBadgeHtml}${tagPillHtml}</div>` : ''}
                    <div class="kd-meaning">${escapeHtml(baseItem.meaningText)}</div>
                    ${exHtml}
                    ${baseKanjiChars.length > 0 ? `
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

    // 6. Related Kanji Panel
    const containedList = relatedData.containedIn || [];
    const similarList = relatedData.similar || [];
    let relatedSectionsHtml = '';

    if (containedList.length > 0) {
        const focusHv = focusInfo ? focusInfo.hanViet : '';
        relatedSectionsHtml += `
            <div class="kd-related-block">
                <div class="kd-related-heading">
                    <span class="kdr-accent-bar"></span>
                    <h4>Chữ Hán chứa thành phần「${escapeHtml(focusChar)}」${focusHv ? `(${escapeHtml(focusHv)})` : ''}</h4>
                    <span class="kdr-count-pill">${containedList.length}</span>
                </div>
                <div class="kd-related-grid">
                    ${renderDictInspectRelatedTilesHtml(containedList, false, inspectKanjiFn)}
                </div>
            </div>
        `;
    }

    if (similarList.length > 0) {
        const headingText = relatedData.isVisualEnsemble
            ? 'Hán tự có nét tương đồng'
            : (primaryRad ? `Hán tự cùng bộ「${escapeHtml(primaryRad)}」& tương đồng` : 'Hán tự tương đồng');
        relatedSectionsHtml += `
            <div class="kd-related-block">
                <div class="kd-related-heading">
                    <span class="kdr-accent-bar"></span>
                    <h4>${headingText}</h4>
                    <span class="kdr-count-pill">${similarList.length}</span>
                </div>
                <div class="kd-related-grid">
                    ${renderDictInspectRelatedTilesHtml(similarList, true, inspectKanjiFn)}
                </div>
            </div>
        `;
    }

    if (!relatedSectionsHtml && focusChar) {
        relatedSectionsHtml = `<div class="kd-related-empty">Chữ「${escapeHtml(focusChar)}」chưa có chữ liên quan trong kho N5–N4.</div>`;
    }

    const inlineBadgesBlock = (showInlineHeaderBadges && !isGrammarDeepView)
        ? `<div class="dp-detail-badges">${badgesHtml}</div>`
        : '';

    const bodyHtml = `
        ${breadcrumbHtml}
        <div class="dict-inspect-hero ${isGrammarDeepView ? 'gh-dict-pane-host' : ''}">
            ${inlineBadgesBlock}
            ${heroHtml}
        </div>
        ${relatedSectionsHtml ? `<div class="kd-related-panel dict-inspect-related">${relatedSectionsHtml}</div>` : ''}
    `;

    return { badgesHtml, bodyHtml };
}

function renderDictWordFlashcard(renderOpts = {}) {
    const baseItem = dictInspectState.baseItem || currentFilteredList[currentDictFlashcardIndex];
    if (!baseItem) return;

    const badgesEl = document.getElementById('dict-fc-badges');
    const bodyEl = document.getElementById('dict-fc-card');
    if (!bodyEl) return;

    const prevScrollTop = bodyEl.scrollTop;
    const { badgesHtml, bodyHtml } = buildDictionaryDetailViewHtml({
        baseItem,
        activeCharIdx: dictInspectState.activeCharIdx,
        inspectStack: dictInspectState.inspectStack,
        selectCharFn: 'selectDictModalWordChar',
        inspectKanjiFn: 'inspectDictModalKanji',
        inspectRadicalFn: 'inspectDictModalRadical',
        exitInspectFn: 'exitDictModalInspect',
        showInlineHeaderBadges: false
    });

    if (badgesEl) badgesEl.innerHTML = badgesHtml;
    bodyEl.innerHTML = bodyHtml;
    bodyEl.scrollTop = renderOpts.preserveScroll ? prevScrollTop : 0;
}

function openFullDictionaryFromQuickSearch() {
    const searchInput = document.getElementById('vocab-search-input');
    const q = searchInput ? searchInput.value.trim() : '';
    const cat = currentDictCategory || 'all';
    closeVocabSummaryModal();
    if (typeof navigateToPage === 'function') {
        navigateToPage('dictionary', { subCategory: cat, query: q });
    }
}

function ensureVocabSearchModalMounted() {
    let modal = document.getElementById('vocab-summary-modal');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'vocab-summary-modal';
    modal.className = 'modal-overlay vocab-popup-overlay';
    modal.style.display = 'none';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'vocab-popup-heading');

    const hasFullDictPage = (typeof navigateToPage === 'function');

    modal.innerHTML = `
        <div class="modal-card vocab-popup-card quick-search-card" id="dictionary-workspace" onclick="event.stopPropagation()" onmousedown="event.stopPropagation()" ontouchstart="event.stopPropagation()">
            <div class="vocab-popup-header">
                <div class="modal-title-group">
                    <div class="modal-title-icon vocab-popup-icon">🔍</div>
                    <div>
                        <h2 class="modal-heading" id="vocab-popup-heading">Tra nhanh</h2>
                        <p class="modal-subheading" id="vocab-popup-subtitle"></p>
                    </div>
                </div>
                <div class="vocab-popup-header-actions">
                    ${hasFullDictPage ? `<button type="button" class="qs-open-dict-btn" onclick="openFullDictionaryFromQuickSearch()">📖 Từ điển</button>` : ''}
                    <button type="button" class="modal-close-btn" onclick="closeVocabSummaryModal()" aria-label="Đóng">✕</button>
                </div>
            </div>

            <div class="vocab-popup-controls">
                <div class="dict-top-bar">
                    <div class="search-input-box dict-search-box" onclick="document.getElementById('vocab-search-input').focus()">
                        <span class="search-icon">🔍</span>
                        <input type="text" id="vocab-search-input" placeholder="Tìm từ vựng, Kanji, Hiragana, Romaji hoặc Ngữ pháp..." autocomplete="off" autocapitalize="off" spellcheck="false" oninput="handleVocabSearchInput()" onkeydown="handleVocabSearchKeydown(event)">
                        <button type="button" class="search-clear-btn" id="search-clear-btn" onclick="clearVocabSearch(event)" style="display: none;" aria-label="Xóa">✕</button>
                    </div>

                    <div class="dict-precision-switch">
                        <button type="button" class="dict-prec-btn active" id="search-mode-exact" onclick="setSearchPrecisionMode('exact')">🎯 Chính xác</button>
                        <button type="button" class="dict-prec-btn" id="search-mode-broad" onclick="setSearchPrecisionMode('broad')">🔎 Mở rộng</button>
                    </div>
                </div>

                <div class="dict-order-tabs-bar qs-filter-row">
                    <div class="dict-cat-pills" role="tablist" aria-label="Phân loại">
                        <button type="button" class="dict-cat-pill active" id="dict-cat-btn-all" onclick="setDictionaryCategory('all')">
                            Tất cả <span class="dict-cat-cnt" id="dict-cat-count-all">0</span>
                        </button>
                        <button type="button" class="dict-cat-pill" id="dict-cat-btn-vocab" onclick="setDictionaryCategory('vocab')">
                            Từ vựng <span class="dict-cat-cnt" id="dict-cat-count-vocab">0</span>
                        </button>
                        <button type="button" class="dict-cat-pill" id="dict-cat-btn-kanji" onclick="setDictionaryCategory('kanji')">
                            Kanji <span class="dict-cat-cnt" id="dict-cat-count-kanji">0</span>
                        </button>
                        <button type="button" class="dict-cat-pill" id="dict-cat-btn-grammar" onclick="setDictionaryCategory('grammar')">
                            Ngữ pháp <span class="dict-cat-cnt" id="dict-cat-count-grammar">0</span>
                        </button>
                    </div>
                    <span id="vocab-count-info" class="count-badge-text">Đang tải...</span>
                </div>
            </div>

            <div class="vocab-table-wrapper vocab-popup-table-wrap">
                <table class="vocab-data-table">
                    <thead>
                        <tr>
                            <th style="width: 48px; text-align: center;">STT</th>
                            <th style="width: 150px;">Bài học</th>
                            <th>Kanji &amp; Hiragana</th>
                            <th>Nghĩa &amp; Hán-Việt</th>
                            <th style="width: 58px; text-align: center;">Đọc</th>
                        </tr>
                    </thead>
                    <tbody id="vocab-table-body"></tbody>
                </table>

                <div class="vocab-empty-view" id="vocab-empty-state" style="display: none;">
                    <div class="empty-emoji">🔍</div>
                    <h4>Không tìm thấy mục từ phù hợp</h4>
                    <p id="vocab-empty-desc"></p>
                    <button type="button" class="mini-pill-btn vocab-reset-filter-btn" id="vocab-reset-filter-btn" onclick="resetVocabDictionaryFilters(true)" style="display: none;">
                        🔄 Tìm trên toàn bộ từ điển
                    </button>
                </div>
            </div>
        </div>
    `;

    modal.addEventListener('mousedown', (e) => {
        isOverlayGesture = (e.target === modal);
    });
    modal.addEventListener('touchstart', (e) => {
        isOverlayGesture = (e.target === modal);
    }, { passive: true });
    modal.addEventListener('click', closeVocabSummaryModalOnOverlay);

    document.body.appendChild(modal);
    initVocabTableListeners();
    return modal;
}

function ensureGlobalSearchFabMounted() {
    if (document.getElementById('global-search-fab')) return;
    const fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'global-search-fab';
    fab.className = 'global-search-fab';
    fab.setAttribute('aria-label', 'Tra cứu từ vựng nhanh');
    fab.title = 'Tra từ điển nhanh (Ctrl + K hoặc /)';
    fab.innerHTML = `<span class="gsf-icon">🔍</span><span class="gsf-label">Tra từ</span>`;

    fab.addEventListener('mousedown', (e) => {
        e.stopPropagation();
        captureVocabSearchSelection();
    });
    fab.addEventListener('touchstart', (e) => {
        e.stopPropagation();
        captureVocabSearchSelection();
    }, { passive: true });
    fab.addEventListener('click', (e) => {
        openVocabSummaryModal(e);
    });

    document.body.appendChild(fab);
}

function handleVocabSearchKeydown(event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        filterVocabTable(true);
    }
}

function resetVocabDictionaryFilters(keepQuery = true) {
    currentDictCategory = 'all';
    currentDictOrderMode = 'chapter';
    currentDictLetter = 'all';
    currentDictSubKana = 'all';
    searchPrecisionMode = 'broad';

    ['vocab', 'grammar', 'kanji', 'all'].forEach(c => {
        document.getElementById(`dict-cat-btn-${c}`)?.classList.toggle('active', c === 'all');
    });
    ['chapter', 'vn_az', 'jp_50', 'hv_az'].forEach(m => {
        document.getElementById(`dict-mode-btn-${m}`)?.classList.toggle('active', m === 'chapter');
    });
    document.getElementById('search-mode-exact')?.classList.remove('active');
    document.getElementById('search-mode-broad')?.classList.add('active');

    const chapterFilter = document.getElementById('vocab-chapter-filter');
    if (chapterFilter) chapterFilter.value = 'all';

    if (!keepQuery) {
        const searchInput = document.getElementById('vocab-search-input');
        if (searchInput) searchInput.value = '';
    }

    renderDictionaryIndexBar();
    filterVocabTable(true);
    document.getElementById('vocab-search-input')?.focus();
}

function openVocabSummaryModal(arg = null) {
    let fullscreen = false;
    let initialQuery = null;

    if (arg && typeof arg === 'object') {
        if (typeof arg.stopPropagation === 'function') arg.stopPropagation();
        if (typeof arg.preventDefault === 'function') arg.preventDefault();
        if (typeof arg.fullscreen === 'boolean') fullscreen = arg.fullscreen;
        if (typeof arg.query === 'string') initialQuery = arg.query;
    } else if (typeof arg === 'boolean') {
        fullscreen = arg;
    } else if (typeof arg === 'string') {
        initialQuery = arg;
    }

    const modal = ensureVocabSearchModalMounted();
    if (!modal) return;

    ensureDictionaryIndexed();

    const chapterFilter = document.getElementById('vocab-chapter-filter');
    if (chapterFilter && chapterFilter.options.length <= 1) {
        populateVocabChapterFilterOptions();
    }

    const subtitleEl = document.getElementById('vocab-popup-subtitle');
    if (subtitleEl && allVocabList.length > 0) {
        const vocabCnt = allVocabList.filter(i => i.entryType === 'vocab').length;
        const gramCnt = allVocabList.filter(i => i.entryType === 'grammar').length;
        subtitleEl.textContent = `${vocabCnt.toLocaleString('vi-VN')} từ vựng • ${gramCnt} ngữ pháp`;
    }

    const autoQuery = initialQuery !== null ? initialQuery.trim() : consumePendingSelectionQuery();
    const searchInput = document.getElementById('vocab-search-input');

    if (autoQuery && searchInput) {
        searchInput.value = autoQuery;
        currentDictLetter = 'all';
        currentDictSubKana = 'all';
        if (currentDictOrderMode === 'hv_az' || currentDictOrderMode === 'jp_50') {
            currentDictOrderMode = 'chapter';
            ['chapter', 'vn_az', 'jp_50', 'hv_az'].forEach(m => {
                document.getElementById(`dict-mode-btn-${m}`)?.classList.toggle('active', m === 'chapter');
            });
        }
        if (chapterFilter) chapterFilter.value = 'all';
    }

    if (!isVocabSearchModalOpen()) {
        vocabPopupPreviousOverflow = document.body.style.overflow;
    }

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    const fab = document.getElementById('global-search-fab');
    if (fab) fab.classList.add('is-hidden');

    if (fullscreen) {
        toggleDictionaryFullscreen(true);
    } else {
        syncDictionaryFullscreenUI();
        renderDictionaryIndexBar();
        initVocabTableListeners();
        filterVocabTable(true);
    }

    requestAnimationFrame(() => {
        if (searchInput) {
            searchInput.focus();
            if (searchInput.value && !autoQuery) {
                searchInput.select();
            }
        }
    });
}

function syncDictionaryFullscreenUI() {
    const modal = document.getElementById('vocab-summary-modal');
    const card = document.getElementById('dictionary-workspace');
    const fsBtn = document.getElementById('dict-fullscreen-btn');
    if (modal) modal.classList.toggle('is-fullscreen', isDictionaryFullscreen);
    if (card) card.classList.toggle('is-fullscreen', isDictionaryFullscreen);
    if (fsBtn) {
        fsBtn.innerHTML = isDictionaryFullscreen
            ? '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>'
            : '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>';
        const label = isDictionaryFullscreen ? 'Thu gọn cửa sổ' : 'Mở rộng toàn màn hình';
        fsBtn.title = label;
        fsBtn.setAttribute('aria-label', label);
    }
}

function toggleDictionaryFullscreen(forceState = null) {
    const modal = ensureVocabSearchModalMounted();
    if (!modal) return;

    const nextState = forceState !== null ? forceState : !isDictionaryFullscreen;
    isDictionaryFullscreen = nextState;

    if (nextState && !isVocabSearchModalOpen()) {
        vocabPopupPreviousOverflow = document.body.style.overflow;
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        const fab = document.getElementById('global-search-fab');
        if (fab) fab.classList.add('is-hidden');
    }

    syncDictionaryFullscreenUI();
    renderDictionaryIndexBar();
    initVocabTableListeners();
    filterVocabTable(true);
}

function closeVocabSummaryModal() {
    closeDictWordFlashcard();
    const modal = document.getElementById('vocab-summary-modal');
    if (!modal || modal.style.display === 'none') return;

    const searchInput = document.getElementById('vocab-search-input');
    if (searchInput && document.activeElement === searchInput) {
        searchInput.blur();
    }

    modal.style.display = 'none';
    isDictionaryFullscreen = false;
    syncDictionaryFullscreenUI();

    if (isOtherModalOpen()) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = vocabPopupPreviousOverflow || '';
    }

    const fab = document.getElementById('global-search-fab');
    if (fab) fab.classList.remove('is-hidden');
}

function closeVocabSummaryModalOnOverlay(event) {
    if (isOverlayGesture && event && event.target && event.target.id === 'vocab-summary-modal') {
        closeVocabSummaryModal();
    }
    isOverlayGesture = false;
}

window.addEventListener('keydown', function(event) {
    const keyLower = (event.key || '').toLowerCase();

    // Khi Modal Flashcard xem nhanh Ngữ pháp đang mở -> nhường phím cho grammar-page.js
    if (typeof isGrammarQuickFlashcardOpen === 'function' && isGrammarQuickFlashcardOpen()) {
        return;
    }

    // Khi cửa sổ chi tiết từ điển đang mở
    if (isDictWordFlashcardOpen()) {
        if (event.key === 'Escape') {
            event.preventDefault();
            event.stopImmediatePropagation();
            if (dictInspectState.inspectStack.length > 0) {
                dictInspectState.inspectStack.pop();
                renderDictWordFlashcard();
            } else {
                closeDictWordFlashcard();
            }
            return;
        }
        return;
    }

    // Ctrl+K hoặc Cmd+K
    if ((event.ctrlKey || event.metaKey) && !event.altKey && keyLower === 'k') {
        event.preventDefault();
        event.stopImmediatePropagation();
        if (isVocabSearchModalOpen()) {
            closeVocabSummaryModal();
        } else {
            openVocabSummaryModal();
        }
        return;
    }

    // Khi Popup Từ điển đang mở: Esc đóng Popup Từ điển
    if (isVocabSearchModalOpen()) {
        if (event.key === 'Escape') {
            event.preventDefault();
            event.stopImmediatePropagation();
            closeVocabSummaryModal();
        }
        return;
    }

    // Phím '/' focus ô tìm kiếm của Trang Từ điển nếu đang ở trang đó, hoặc mở Tra nhanh
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey) {
        const target = event.target;
        const tag = target ? target.tagName : '';
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag) || (target && target.isContentEditable)) {
            return;
        }
        event.preventDefault();
        event.stopImmediatePropagation();
        if (typeof currentPage !== 'undefined' && currentPage === 'dictionary') {
            const dpInput = document.getElementById('dict-page-search-input');
            if (dpInput) {
                dpInput.focus();
                dpInput.select();
                return;
            }
        }
        openVocabSummaryModal();
    }
}, true);

document.addEventListener('DOMContentLoaded', () => {
    ensureVocabSearchModalMounted();
    ensureGlobalSearchFabMounted();
});

function handleVocabSearchInput() {
    if (searchDebounceTimer) {
        clearTimeout(searchDebounceTimer);
    }
    searchDebounceTimer = setTimeout(() => {
        filterVocabTable(false);
    }, 90);
}

function clearVocabSearch(e) {
    if (e) {
        e.stopPropagation();
        e.preventDefault();
    }
    const searchInput = document.getElementById('vocab-search-input');
    if (searchInput) {
        searchInput.value = '';
        filterVocabTable(true);
        searchInput.focus();
    }
}

function itemMatchesSelectedChapter(item, selectedChapter) {
    if (selectedChapter === 'all') return true;
    if (selectedChapter === 'kanji_lessons') return !!item.hasKanjiLessonSource;
    if (item.kanjiGroupIds && item.kanjiGroupIds.includes(selectedChapter)) return true;
    return (item.sources || []).some(s => s.chapterId === selectedChapter);
}

function collectBaseCandidatesWithOpts({
    chapter = 'all',
    category = 'all',
    orderMode = 'chapter',
    letter = 'all',
    subKana = 'all'
}) {
    if (chapter === 'tha_dong_tu') {
        return allPhrasePool.filter(p => p.chapterId === 'tha_dong_tu');
    }
    if (chapter === 'dem') {
        return allCounterList.slice();
    }

    const isKanjiPageSelected = chapter === 'kanji' || chapter === 'kanji800' || /^kanji\d|^kanji800_/.test(chapter);

    return allVocabList.filter(item => {
        if (!itemMatchesSelectedChapter(item, chapter)) return false;

        if (!isKanjiPageSelected) {
            if (category === 'vocab' && item.entryType !== 'vocab') return false;
            if (category === 'grammar' && item.entryType !== 'grammar') return false;
            if (category === 'kanji' && item.entryType !== 'kanji') return false;
            if (category === 'all' && item.mergedIntoSingleVocab) return false;
        } else {
            if (item.entryType !== 'kanji') return false;
        }

        if (orderMode === 'hv_az' && !item.hanVietText) {
            return false;
        }
        if (orderMode === 'jp_50' && !item.jpGojuonRow) {
            return false;
        }

        if (letter !== 'all') {
            if (orderMode === 'vn_az' && item.vnInitial !== letter) {
                return false;
            }
            if (orderMode === 'hv_az' && item.hanVietInitial !== letter) {
                return false;
            }
            if (orderMode === 'jp_50') {
                if (item.jpGojuonRow !== letter) return false;
                if (subKana !== 'all' && item.jpGojuonCol !== subKana) return false;
            }
        }
        return true;
    });
}

function queryDictionaryEntries({
    query = '',
    category = 'all',
    chapter = 'all',
    orderMode = 'chapter',
    letter = 'all',
    subKana = 'all',
    precision = 'exact'
}) {
    ensureDictionaryIndexed();
    const baseCandidates = collectBaseCandidatesWithOpts({ chapter, category, orderMode, letter, subKana });
    const q = (query || '').trim();

    if (!q) {
        const items = baseCandidates.slice();
        if (orderMode === 'chapter') {
            if (chapter !== 'all') {
                items.sort((a, b) => {
                    const ordA = a.pageOrderMap && a.pageOrderMap[chapter] !== undefined ? a.pageOrderMap[chapter] : 999999;
                    const ordB = b.pageOrderMap && b.pageOrderMap[chapter] !== undefined ? b.pageOrderMap[chapter] : 999999;
                    return ordA - ordB;
                });
            }
        } else {
            items.sort((a, b) => compareItemsByOrderMode(a, b, orderMode));
        }
        return { items, autoExpandedNote: '' };
    }

    const qLower = q.toLowerCase();
    const qNoSpaces = qLower.replace(/\s+/g, '');
    const qNoTone = removeVietnameseTones(qLower);
    const qWords = qLower.split(/\s+/).filter(Boolean);
    const qNoToneWords = qNoTone.split(/\s+/).filter(Boolean);
    const hasDiacritics = hasVietnameseDiacritics(qLower);
    const isJapanese = hasJapaneseCharacters(q);
    const qHira = !hasDiacritics && !isJapanese ? romajiToHiragana(qNoSpaces) : '';
    const qKata = qHira ? hiraganaToKatakana(qHira) : '';
    const qRomajiNorm = !hasDiacritics && !isJapanese ? normalizeFuzzyRomaji(qLower) : '';

    const qCtx = {
        qRaw: q,
        qLower,
        qNoSpaces,
        qNoTone,
        qWords,
        qNoToneWords,
        hasDiacritics,
        isJapanese,
        qHira,
        qKata,
        qRomajiNorm,
        isBroad: precision === 'broad'
    };

    const runScoring = (pool, ctx) => {
        const res = [];
        let maxScore = 0;
        for (let i = 0; i < pool.length; i++) {
            const item = pool[i];
            const score = scoreVocabSearchMatch(item, ctx);
            if (score > 0) {
                if (score > maxScore) maxScore = score;
                res.push({ item, score });
            }
        }
        return { res, maxScore };
    };

    let { res: scoredResults, maxScore: maxTierScore } = runScoring(baseCandidates, qCtx);

    if (scoredResults.length === 0 && !qCtx.isBroad) {
        const broadRes = runScoring(baseCandidates, { ...qCtx, isBroad: true });
        scoredResults = broadRes.res;
        maxTierScore = broadRes.maxScore;
    }

    let autoExpandedNote = '';
    if (scoredResults.length === 0 && category !== 'all' && chapter === 'all') {
        const allPool = collectBaseCandidatesWithOpts({ chapter: 'all', category: 'all', orderMode, letter, subKana });
        let allRes = runScoring(allPool, qCtx);
        if (allRes.res.length === 0 && !qCtx.isBroad) {
            allRes = runScoring(allPool, { ...qCtx, isBroad: true });
        }
        if (allRes.res.length > 0) {
            scoredResults = allRes.res;
            maxTierScore = allRes.maxScore;
            autoExpandedNote = ' (mở rộng toàn bộ)';
        }
    }

    if (precision === 'exact' && maxTierScore >= 900) {
        const highPrecision = scoredResults.filter(r => r.score >= 620);
        if (highPrecision.length > 0) {
            scoredResults = highPrecision;
        }
    }

    scoredResults.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return compareItemsByOrderMode(a.item, b.item, orderMode);
    });

    return {
        items: scoredResults.map(r => r.item),
        autoExpandedNote
    };
}

function collectBaseCandidates(selectedChapter, categoryOverride = null) {
    return collectBaseCandidatesWithOpts({
        chapter: selectedChapter,
        category: categoryOverride || currentDictCategory,
        orderMode: currentDictOrderMode,
        letter: currentDictLetter,
        subKana: currentDictSubKana
    });
}

function filterVocabTable(immediate = false) {
    if (!immediate && searchDebounceTimer) {
        clearTimeout(searchDebounceTimer);
        searchDebounceTimer = null;
    }

    ensureDictionaryIndexed();

    const searchInput = document.getElementById('vocab-search-input');
    const chapterFilter = document.getElementById('vocab-chapter-filter');
    const clearBtn = document.getElementById('search-clear-btn');

    const query = searchInput ? searchInput.value.trim() : '';
    const selectedChapter = chapterFilter ? chapterFilter.value : 'all';

    if (clearBtn) clearBtn.style.display = query ? 'inline-flex' : 'none';

    const { items, autoExpandedNote } = queryDictionaryEntries({
        query,
        category: currentDictCategory,
        chapter: selectedChapter,
        orderMode: currentDictOrderMode,
        letter: currentDictLetter,
        subKana: currentDictSubKana,
        precision: searchPrecisionMode
    });

    currentFilteredList = items;
    renderVocabTable(currentFilteredList, false, autoExpandedNote);
}

function renderVocabTable(list, append = false, extraNote = '') {
    const tbody = document.getElementById('vocab-table-body');
    const emptyState = document.getElementById('vocab-empty-state');
    const emptyDesc = document.getElementById('vocab-empty-desc');
    const resetFilterBtn = document.getElementById('vocab-reset-filter-btn');
    const countInfo = document.getElementById('vocab-count-info');
    const tableWrapper = document.querySelector('#vocab-summary-modal .vocab-table-wrapper') || document.querySelector('.vocab-table-wrapper');

    if (!tbody) return;

    if (!append) {
        renderedVocabCount = 0;
        tbody.innerHTML = '';
        if (tableWrapper) tableWrapper.scrollTop = 0;

        if (list.length === 0) {
            if (emptyState) emptyState.style.display = 'flex';
            if (countInfo) countInfo.innerText = '0 kết quả phù hợp';
            const selectedChapter = document.getElementById('vocab-chapter-filter')?.value || 'all';
            const hasActiveFilter = (
                selectedChapter !== 'all' ||
                currentDictCategory !== 'all' ||
                currentDictLetter !== 'all' ||
                currentDictOrderMode === 'hv_az' ||
                currentDictOrderMode === 'jp_50' ||
                searchPrecisionMode !== 'broad'
            );
            if (resetFilterBtn) resetFilterBtn.style.display = hasActiveFilter ? 'inline-flex' : 'none';
            if (emptyDesc) {
                emptyDesc.textContent = hasActiveFilter
                    ? 'Bộ lọc phân loại / bài học hiện tại có thể đang giới hạn kết quả.'
                    : 'Thử nhập từ khóa khác (Tiếng Việt, Kana, Kanji hoặc Romaji).';
            }
            return;
        } else {
            if (emptyState) emptyState.style.display = 'none';
        }
    }

    if (countInfo) {
        const catNames = {
            vocab: 'Từ vựng',
            grammar: 'Ngữ pháp',
            kanji: 'Kanji',
            all: 'Tất cả'
        };
        const letterInfo = currentDictLetter !== 'all' ? ` • Vần [${currentDictLetter}${currentDictSubKana !== 'all' ? ' / ' + currentDictSubKana : ''}]` : '';
        countInfo.innerText = `${list.length} mục • ${catNames[currentDictCategory] || ''}${letterInfo}${extraNote || ''}`;
    }

    const startIdx = renderedVocabCount;
    const endIdx = Math.min(startIdx + VOCAB_PAGE_SIZE, list.length);
    if (startIdx >= endIdx) return;

    const slice = list.slice(startIdx, endIdx);
    let rowsHtml = '';

    for (let i = 0; i < slice.length; i++) {
        const item = slice[i];
        const listIdx = startIdx + i;
        const index = listIdx + 1;
        let dictBadge = '';

        if (currentDictOrderMode === 'jp_50' && item.jpGojuonCol) {
            dictBadge = `<span class="dict-initial-badge">${escapeHtml(item.jpGojuonCol)}</span>`;
        } else if (currentDictOrderMode === 'hv_az' && item.hanVietInitial) {
            dictBadge = `<span class="dict-initial-badge">${escapeHtml(item.hanVietInitial)}</span>`;
        } else if (currentDictOrderMode === 'vn_az' && item.vnInitial) {
            dictBadge = `<span class="dict-initial-badge">${escapeHtml(item.vnInitial)}</span>`;
        }

        // Cột Bài học: hiện gọn danh sách các bài xuất hiện (không lặp dòng!)
        const srcList = item.sources || [];
        const visibleSources = srcList.slice(0, 3);
        const extraSrcCount = srcList.length - visibleSources.length;
        const typeMiniBadge = (item.entryType === 'grammar' && currentDictCategory !== 'grammar')
            ? `<span class="table-type-grammar">Ngữ pháp</span>`
            : '';
        const chapterBadgesHtml = `
            <div class="table-chapters-wrap">
                ${typeMiniBadge}
                ${visibleSources.map(s => `<span class="table-chapter-tag">${escapeHtml(s.label)}</span>`).join('')}
                ${extraSrcCount > 0 ? `<span class="table-chapter-more" title="${escapeHtml(srcList.map(s => s.label).join(', '))}">+${extraSrcCount}</span>` : ''}
            </div>
        `;

        // Cột Tiếng Nhật: hiện Kanji + Hiragana rõ ràng, không lặp chữ! (Với Ngữ pháp: áp dụng hệ thống chia màu công thức đồng bộ)
        let jpCellHtml = '';
        if (item.entryType === 'grammar' && typeof formatGrammarFormulaHtml === 'function') {
            jpCellHtml = `<span class="td-jp-main td-jp-grammar">${formatGrammarFormulaHtml(item.jpSurface, { compact: true })}</span>`;
        } else if (item.hasKanji) {
            jpCellHtml = `<span class="td-jp-main">${escapeHtml(item.jpSurface)}</span>${item.readingDisplay ? `<span class="td-jp-hira">${escapeHtml(item.readingDisplay)}</span>` : ''}`;
        } else {
            jpCellHtml = `<span class="td-jp-main">${escapeHtml(item.jpSurface)}</span>`;
        }

        // Cột Nghĩa: Hán-Việt (nếu có) + Nghĩa + số cụm từ/ví dụ đính kèm (nếu có)
        let vnCellHtml = '';
        if (item.hanVietText) {
            vnCellHtml += `<span class="td-han-viet-tag">${escapeHtml(item.hanVietText)}</span>`;
        }
        vnCellHtml += `<span class="td-meaning-text${item.entryType === 'grammar' ? ' is-grammar-title' : ''}">${escapeHtml(item.meaningText)}</span>`;
        if (item.examples && item.examples.length > 0) {
            vnCellHtml += `<span class="td-ex-count-pill">${item.examples.length} ví dụ</span>`;
        }
        if (item.entryType === 'kanji' && item.radicalInfo && item.radicalInfo.primaryRadical) {
            const comps = (item.radicalInfo.radicals || []).filter(r => r !== item.radicalInfo.primaryRadical);
            const compBadges = comps.map(r => `<span class="td-rad-badge td-rad-comp">${escapeHtml(r)}</span>`).join('');
            vnCellHtml += `<div class="td-radical-tags"><span class="td-rad-badge td-rad-primary">📌 ${escapeHtml(item.radicalInfo.primaryRadical)}</span>${compBadges}</div>`;
        }

        const speakText = (item.speakText || item.jpSurface || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;');

        rowsHtml += `<tr class="dict-clickable-row" data-dict-idx="${listIdx}">
            <td class="td-index">${index}</td>
            <td class="td-chapters">${chapterBadgesHtml}</td>
            <td class="td-jp">${currentDictOrderMode === 'jp_50' ? dictBadge : ''}${jpCellHtml}</td>
            <td class="td-vn">${currentDictOrderMode !== 'jp_50' ? dictBadge : ''}${vnCellHtml}</td>
            <td class="td-audio">
                <button type="button" class="table-speak-btn" title="Nghe phát âm" data-speak="${speakText}">🔊</button>
            </td>
        </tr>`;
    }

    tbody.insertAdjacentHTML('beforeend', rowsHtml);
    renderedVocabCount = endIdx;

    initVocabTableListeners();
}

function initVocabTableListeners() {
    const tbody = document.getElementById('vocab-table-body');
    if (tbody && !tbody._hasAudioDelegation) {
        tbody._hasAudioDelegation = true;
        tbody.addEventListener('click', (e) => {
            const btn = e.target.closest('.table-speak-btn');
            if (btn) {
                e.stopPropagation();
                const text = btn.getAttribute('data-speak');
                if (text && typeof speakJapanese === 'function') {
                    speakJapanese(text);
                }
                return;
            }
            const row = e.target.closest('tr.dict-clickable-row');
            if (row) {
                const idx = parseInt(row.getAttribute('data-dict-idx'), 10);
                if (!Number.isNaN(idx)) {
                    openDictWordFlashcard(idx);
                }
            }
        });
    }

    const wrapper = document.querySelector('#vocab-summary-modal .vocab-table-wrapper') || document.querySelector('.vocab-table-wrapper');
    if (wrapper && !wrapper._hasScrollListener) {
        wrapper._hasScrollListener = true;
        wrapper.addEventListener('scroll', () => {
            if (wrapper.scrollTop + wrapper.clientHeight >= wrapper.scrollHeight - 300) {
                if (renderedVocabCount < currentFilteredList.length) {
                    renderVocabTable(currentFilteredList, true);
                }
            }
        }, { passive: true });
    }
}

function studyCurrentFilteredVocab() {
    if (!currentFilteredList || currentFilteredList.length === 0) {
        alert('Không có từ vựng nào trong danh sách đang lọc để ôn tập!');
        return;
    }

    closeVocabSummaryModal();
    if (typeof closeItemPreviewModal === 'function') closeItemPreviewModal();
    if (typeof closeKanjiModal === 'function') closeKanjiModal();
    if (typeof closeKanjiLessonModal === 'function') closeKanjiLessonModal();
    if (typeof closeKanjiDetailModal === 'function') closeKanjiDetailModal();

    const vocabMap = {};
    const usedKeys = new Set();

    currentFilteredList.forEach(item => {
        let key = item.meaningText;
        if (usedKeys.has(key) && vocabMap[key] !== item.jp) {
            key = `${key} [${item.jpSurface}]`;
        }
        usedKeys.add(key);
        vocabMap[key] = item.jp;
        if (item.examples && item.examples.length > 0 && item.examples[0].vi) {
            const exKey = `${item.examples[0].vi} (cụm từ)`;
            if (!usedKeys.has(exKey)) {
                usedKeys.add(exKey);
                vocabMap[exKey] = item.examples[0].jp;
            }
        }
    });

    const query = document.getElementById('vocab-search-input')?.value.trim() || '';
    let title = 'Từ điển';
    if (query) {
        title = `Từ điển: "${query}" (${currentFilteredList.length} mục)`;
    } else if (currentDictLetter !== 'all') {
        title = `Từ điển • Vần ${currentDictLetter} (${currentFilteredList.length} mục)`;
    } else {
        title = `Từ điển (${currentFilteredList.length} mục)`;
    }

    if (typeof startFlashcardSession === 'function') {
        startFlashcardSession(vocabMap, title, () => studyCurrentFilteredVocab(), { allowKanjiDict: false });
    }
}

// ==========================================================================
// 6. XUẤT FILE & SAO CHÉP MARKDOWN
// ==========================================================================

function generateMarkdownContent() {
    const selectedFilter = document.getElementById('vocab-chapter-filter');
    const filterText = selectedFilter ? selectedFilter.options[selectedFilter.selectedIndex].text : 'Tất cả các bài';
    const query = document.getElementById('vocab-search-input') ? document.getElementById('vocab-search-input').value.trim() : '';

    let mdText = `# 🇯🇵 BẢNG TỪ ĐIỂN & TỔNG HỢP TỪ VỰNG TIẾNG NHẬT\n\n`;
    mdText += `> 📅 **Ngày xuất:** ${new Date().toLocaleDateString('vi-VN')}\n`;
    mdText += `> 📂 **Bộ lọc:** ${filterText}\n`;
    if (query) {
        mdText += `> 🔍 **Từ khóa:** "${query}"\n`;
    }
    mdText += `> 🔢 **Tổng số mục:** ${currentFilteredList.length}\n\n`;

    mdText += `| STT | Bài học | Tiếng Nhật | Nghĩa Tiếng Việt |\n`;
    mdText += `| :---: | :--- | :--- | :--- |\n`;

    currentFilteredList.forEach((item, idx) => {
        const displayJp = item.jp;
        let displayVn = item.hanVietText ? `[${item.hanVietText}] ${item.meaningText}` : item.meaningText;
        if (item.entryType === 'kanji' && item.radicalInfo && item.radicalInfo.primaryRadical) {
            displayVn += ` [Bộ: ${item.radicalInfo.radicals.join(', ')}]`;
        }

        const cleanJp = displayJp.replace(/\|/g, '\\|').replace(/\n/g, ' ');
        const cleanVn = displayVn.replace(/\|/g, '\\|').replace(/\n/g, ' ');
        const cleanChapter = (item.chapterLabel || '').replace(/\|/g, '\\|');

        mdText += `| ${idx + 1} | ${cleanChapter} | ${cleanJp} | ${cleanVn} |\n`;
    });

    return mdText;
}

function exportVocabToMarkdown() {
    if (!currentFilteredList || currentFilteredList.length === 0) {
        alert("Không có từ vựng nào để xuất file!");
        return;
    }

    const mdContent = generateMarkdownContent();
    const filterVal = document.getElementById('vocab-chapter-filter').value;
    const dateStr = new Date().toISOString().slice(0, 10);
    const fileName = `Tu_Dien_Tieng_Nhat_${filterVal}_${dateStr}.md`;

    const blob = new Blob([mdContent], { type: 'text/markdown;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', fileName);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showDictToast(`✅ Đã xuất file ${fileName}!`);
}

function copyVocabMarkdown() {
    if (!currentFilteredList || currentFilteredList.length === 0) {
        alert("Không có từ vựng nào để sao chép!");
        return;
    }

    const mdContent = generateMarkdownContent();
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(mdContent).then(() => {
            showDictToast("📋 Đã sao chép bảng Markdown vào bộ nhớ tạm!");
        }).catch(() => {
            fallbackCopy(mdContent);
        });
    } else {
        fallbackCopy(mdContent);
    }
}

function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showDictToast("📋 Đã sao chép bảng Markdown vào bộ nhớ tạm!");
}


// ==========================================================================
// 7. TRANG SESSION TỪ ĐIỂN ĐỘC LẬP (#page-dictionary)
// ==========================================================================

function renderDictionaryPageHtml() {
    return `
        <section class="session-page" id="page-dictionary" style="display: none;">
            <div class="session-top-shell">
                <div class="session-page-header">
                    <div class="sph-left">
                        <button type="button" class="sp-back-btn" onclick="navigateToPage('home')" title="Về Trang chủ">⬅ Trang chủ</button>
                        <div class="sph-title-block">
                            <div class="sph-emblem sph-emblem-dict">辞</div>
                            <h2 class="sph-title">Từ Điển</h2>
                        </div>
                    </div>
                    <div class="sph-right">
                        <div class="dict-cat-pills dp-cat-pills" role="tablist" aria-label="Phân loại từ điển">
                            <button type="button" class="dict-cat-pill active" id="dp-cat-btn-all" onclick="setDictPageCategory('all')">
                                Tất cả <span class="dict-cat-cnt" id="dp-cat-count-all">0</span>
                            </button>
                            <button type="button" class="dict-cat-pill" id="dp-cat-btn-vocab" onclick="setDictPageCategory('vocab')">
                                Từ vựng <span class="dict-cat-cnt" id="dp-cat-count-vocab">0</span>
                            </button>
                            <button type="button" class="dict-cat-pill" id="dp-cat-btn-kanji" onclick="setDictPageCategory('kanji')">
                                Kanji <span class="dict-cat-cnt" id="dp-cat-count-kanji">0</span>
                            </button>
                            <button type="button" class="dict-cat-pill" id="dp-cat-btn-grammar" onclick="setDictPageCategory('grammar')">
                                Ngữ pháp <span class="dict-cat-cnt" id="dp-cat-count-grammar">0</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div class="dp-workspace">
                <aside class="dp-sidebar" aria-label="Tìm kiếm và danh sách từ điển">
                    <div class="dp-controls">
                        <div class="dp-search-box" onclick="document.getElementById('dict-page-search-input')?.focus()">
                            <span class="search-icon">🔍</span>
                            <input type="text"
                                   id="dict-page-search-input"
                                   placeholder="Tìm từ vựng, Kanji, Kana, Romaji..."
                                   autocomplete="off"
                                   autocapitalize="off"
                                   spellcheck="false"
                                   oninput="handleDictPageSearchInput(this.value)"
                                   onkeydown="handleDictPageSearchKeydown(event)">
                            <button type="button" class="search-clear-btn" id="dp-search-clear" onclick="clearDictPageSearch(event)" style="display: none;" aria-label="Xóa">✕</button>
                        </div>

                        <div class="dp-filter-row">
                            <div class="dict-precision-switch dp-prec-switch">
                                <button type="button" class="dict-prec-btn active" id="dp-prec-exact" onclick="setDictPagePrecision('exact')">🎯 Chính xác</button>
                                <button type="button" class="dict-prec-btn" id="dp-prec-broad" onclick="setDictPagePrecision('broad')">🔎 Mở rộng</button>
                            </div>
                            <select id="dict-page-chapter-filter" class="dp-chapter-select" onchange="setDictPageChapter(this.value)"></select>
                        </div>

                        <div class="dict-order-tabs dp-order-tabs">
                            <button type="button" class="dict-order-tab active" id="dp-order-chapter" onclick="setDictPageOrderMode('chapter')">📚 Bài</button>
                            <button type="button" class="dict-order-tab" id="dp-order-jp_50" onclick="setDictPageOrderMode('jp_50')">🇯🇵 50 Âm</button>
                            <button type="button" class="dict-order-tab" id="dp-order-hv_az" onclick="setDictPageOrderMode('hv_az')">🈴 Hán-Việt</button>
                        </div>

                        <div class="dict-alphabet-bar dp-alpha-bar" id="dp-alphabet-bar" style="display: none;"></div>
                        <div class="dict-subkana-bar dp-subkana-bar" id="dp-subkana-bar" style="display: none;"></div>

                        <div class="dp-status-bar">
                            <span id="dp-count-info" class="count-badge-text">0 mục</span>
                            <button type="button" class="dp-reset-link" id="dp-reset-btn" onclick="resetDictPageFilters(false)" style="display: none;">↺ Đặt lại</button>
                        </div>
                    </div>

                    <div class="dp-list" id="dp-list"></div>
                </aside>

                <div class="dp-detail-pane" id="dp-detail-pane"></div>
            </div>
        </section>
    `;
}

function initDictionarySessionPage(opts = {}) {
    ensureDictionaryIndexed();
    populateVocabChapterFilterOptions();

    if (opts && typeof opts.subCategory === 'string' && ['all', 'vocab', 'kanji', 'grammar'].includes(opts.subCategory)) {
        dictPageState.category = opts.subCategory;
    }
    if (opts && typeof opts.query === 'string') {
        dictPageState.query = opts.query;
    } else if (opts && opts.grammarId) {
        dictPageState.query = '';
    }
    if (opts && typeof opts.chapter === 'string') {
        dictPageState.chapter = opts.chapter;
    } else if (opts && opts.grammarId) {
        dictPageState.chapter = 'all';
    }

    if (opts && opts.grammarId) {
        dictPageState.category = 'grammar';
        dictPageState.orderMode = 'chapter';
        dictPageState.letter = 'all';
        dictPageState.subKana = 'all';
    }

    syncDictPageControlsUI();
    initDictPageListListeners();
    filterDictionaryPage(true);

    if (opts && opts.grammarId) {
        selectDictPageGrammarById(opts.grammarId);
    }
}

function isDictPageKanjiContext() {
    const ch = dictPageState.chapter || 'all';
    const isKanjiChapter = ch === 'kanji' || ch === 'kanji800' || /^kanji\d|^kanji800_/.test(ch);
    return dictPageState.category === 'kanji' || isKanjiChapter;
}

function syncDictPageControlsUI() {
    const isKanjiCtx = isDictPageKanjiContext();

    if (isKanjiCtx && dictPageState.orderMode === 'jp_50') {
        dictPageState.orderMode = 'hv_az';
        dictPageState.letter = 'all';
        dictPageState.subKana = 'all';
    }

    ['all', 'vocab', 'kanji', 'grammar'].forEach(c => {
        document.getElementById(`dp-cat-btn-${c}`)?.classList.toggle('active', dictPageState.category === c);
    });
    ['chapter', 'jp_50', 'hv_az'].forEach(m => {
        document.getElementById(`dp-order-${m}`)?.classList.toggle('active', dictPageState.orderMode === m);
    });

    const orderWrap = document.querySelector('.dp-order-tabs');
    const chapterOrderBtn = document.getElementById('dp-order-chapter');
    const jp50Btn = document.getElementById('dp-order-jp_50');
    const hvBtn = document.getElementById('dp-order-hv_az');
    if (orderWrap) orderWrap.classList.toggle('is-kanji-orders', isKanjiCtx);
    if (chapterOrderBtn) chapterOrderBtn.textContent = isKanjiCtx ? '📄 Trang ĐD' : '📚 Bài';
    if (jp50Btn) jp50Btn.style.display = isKanjiCtx ? 'none' : '';
    if (hvBtn) hvBtn.textContent = isKanjiCtx ? '🈴 Hán-Việt A–Y' : '🈴 Hán-Việt';

    document.getElementById('dp-prec-exact')?.classList.toggle('active', dictPageState.precision === 'exact');
    document.getElementById('dp-prec-broad')?.classList.toggle('active', dictPageState.precision === 'broad');

    const input = document.getElementById('dict-page-search-input');
    if (input && input.value !== dictPageState.query) {
        input.value = dictPageState.query;
    }
    const clearBtn = document.getElementById('dp-search-clear');
    if (clearBtn) {
        clearBtn.style.display = dictPageState.query ? 'inline-flex' : 'none';
    }
    syncDictPageChapterOptions();
    renderDictPageIndexBar();
}

function renderDictPageIndexBar() {
    const bar = document.getElementById('dp-alphabet-bar');
    const subBar = document.getElementById('dp-subkana-bar');
    if (!bar) return;

    if (dictPageState.orderMode === 'chapter') {
        bar.style.display = 'none';
        if (subBar) subBar.style.display = 'none';
        return;
    }

    bar.style.display = 'flex';

    if (dictPageState.orderMode === 'hv_az') {
        if (subBar) subBar.style.display = 'none';
        let html = `<button type="button" class="dict-idx-pill ${dictPageState.letter === 'all' ? 'active' : ''}" onclick="setDictPageLetter('all')">Tất cả</button>`;
        VN_ALPHABET_LIST.forEach(ch => {
            html += `<button type="button" class="dict-idx-pill ${dictPageState.letter === ch ? 'active' : ''}" onclick="setDictPageLetter('${ch}')">${ch}</button>`;
        });
        bar.innerHTML = html;
        return;
    }

    if (dictPageState.orderMode === 'jp_50') {
        let html = `<button type="button" class="dict-idx-pill ${dictPageState.letter === 'all' ? 'active' : ''}" onclick="setDictPageLetter('all')">Tất cả</button>`;
        GOJUON_ROWS_CONFIG.forEach(r => {
            html += `<button type="button" class="dict-idx-pill dict-idx-kana ${dictPageState.letter === r.row ? 'active' : ''}" onclick="setDictPageLetter('${r.row}')">${r.label}</button>`;
        });
        bar.innerHTML = html;

        if (subBar) {
            const activeRowObj = GOJUON_ROWS_CONFIG.find(r => r.row === dictPageState.letter);
            if (activeRowObj) {
                subBar.style.display = 'flex';
                let subHtml = `<button type="button" class="dict-idx-pill ${dictPageState.subKana === 'all' ? 'active' : ''}" onclick="setDictPageSubKana('all')">Hàng ${activeRowObj.row}</button>`;
                activeRowObj.cols.forEach(c => {
                    const roma = KANA_TO_ROMAJI_MAP[c] || '';
                    subHtml += `<button type="button" class="dict-idx-pill dict-idx-kana ${dictPageState.subKana === c ? 'active' : ''}" onclick="setDictPageSubKana('${c}')">${c} (${roma})</button>`;
                });
                subBar.innerHTML = subHtml;
            } else {
                subBar.style.display = 'none';
            }
        }
    }
}

function setDictPageCategory(cat) {
    dictPageState.category = cat;
    if (cat === 'kanji' && dictPageState.orderMode === 'jp_50') {
        dictPageState.orderMode = 'hv_az';
        dictPageState.letter = 'all';
        dictPageState.subKana = 'all';
    }
    syncDictPageControlsUI();
    filterDictionaryPage(true);
}

function setDictPageOrderMode(mode) {
    dictPageState.orderMode = mode;
    dictPageState.letter = 'all';
    dictPageState.subKana = 'all';
    syncDictPageControlsUI();
    filterDictionaryPage(true);
}

function setDictPageLetter(letter) {
    dictPageState.letter = letter;
    dictPageState.subKana = 'all';
    renderDictPageIndexBar();
    filterDictionaryPage(true);
}

function setDictPageSubKana(colKana) {
    dictPageState.subKana = colKana;
    renderDictPageIndexBar();
    filterDictionaryPage(true);
}

function setDictPagePrecision(mode) {
    dictPageState.precision = mode;
    syncDictPageControlsUI();
    filterDictionaryPage(true);
}

function setDictPageChapter(chapterId) {
    dictPageState.chapter = chapterId || 'all';
    syncDictPageControlsUI();
    filterDictionaryPage(true);
}

function handleDictPageSearchInput(val) {
    dictPageState.query = val || '';
    const clearBtn = document.getElementById('dp-search-clear');
    if (clearBtn) clearBtn.style.display = dictPageState.query ? 'inline-flex' : 'none';

    if (dictPageState.debounceTimer) clearTimeout(dictPageState.debounceTimer);
    dictPageState.debounceTimer = setTimeout(() => {
        filterDictionaryPage(false);
    }, 80);
}

function clearDictPageSearch(event) {
    if (event) {
        event.stopPropagation();
        event.preventDefault();
    }
    dictPageState.query = '';
    const input = document.getElementById('dict-page-search-input');
    if (input) {
        input.value = '';
        input.focus();
    }
    const clearBtn = document.getElementById('dp-search-clear');
    if (clearBtn) clearBtn.style.display = 'none';
    filterDictionaryPage(true);
}

function handleDictPageSearchKeydown(event) {
    if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        if (dictPageState.query) {
            clearDictPageSearch(null);
        } else {
            event.target?.blur();
        }
        return;
    }
    if (event.key === 'Enter') {
        event.preventDefault();
        filterDictionaryPage(true);
    }
}

function resetDictPageFilters(keepQuery = false) {
    dictPageState.category = 'all';
    dictPageState.chapter = 'all';
    dictPageState.orderMode = 'chapter';
    dictPageState.letter = 'all';
    dictPageState.subKana = 'all';
    dictPageState.precision = 'exact';
    if (!keepQuery) dictPageState.query = '';
    syncDictPageControlsUI();
    filterDictionaryPage(true);
}

function filterDictionaryPage(immediate = false) {
    if (immediate && dictPageState.debounceTimer) {
        clearTimeout(dictPageState.debounceTimer);
        dictPageState.debounceTimer = null;
    }

    const { items, autoExpandedNote } = queryDictionaryEntries({
        query: dictPageState.query,
        category: dictPageState.category,
        chapter: dictPageState.chapter,
        orderMode: dictPageState.orderMode,
        letter: dictPageState.letter,
        subKana: dictPageState.subKana,
        precision: dictPageState.precision
    });

    dictPageState.items = items;
    dictPageState.selectedIndex = items.length > 0 ? 0 : -1;
    dictPageState.activeCharIdx = 0;
    dictPageState.inspectStack = [];

    const countEl = document.getElementById('dp-count-info');
    if (countEl) {
        const letterInfo = dictPageState.letter !== 'all'
            ? ` • ${dictPageState.letter}${dictPageState.subKana !== 'all' ? '/' + dictPageState.subKana : ''}`
            : '';
        countEl.textContent = `${items.length.toLocaleString('vi-VN')} mục${letterInfo}${autoExpandedNote || ''}`;
    }

    const resetBtn = document.getElementById('dp-reset-btn');
    if (resetBtn) {
        const hasFilters = !!(
            dictPageState.query ||
            dictPageState.category !== 'all' ||
            dictPageState.chapter !== 'all' ||
            dictPageState.orderMode !== 'chapter' ||
            dictPageState.letter !== 'all' ||
            dictPageState.precision !== 'exact'
        );
        resetBtn.style.display = hasFilters ? 'inline-flex' : 'none';
    }

    renderDictPageList(false);
    renderDictPageDetail();
}

function renderDictPageList(append = false) {
    const listEl = document.getElementById('dp-list');
    if (!listEl) return;

    const items = dictPageState.items;
    if (!append) {
        dictPageState.renderedCount = 0;
        listEl.innerHTML = '';
        listEl.scrollTop = 0;

        if (items.length === 0) {
            listEl.innerHTML = `
                <div class="dp-list-empty">
                    <div class="empty-emoji">🔍</div>
                    <p>Không tìm thấy mục từ phù hợp</p>
                    <button type="button" class="mini-pill-btn" onclick="resetDictPageFilters(true)">🔄 Mở rộng toàn bộ</button>
                </div>
            `;
            return;
        }
    }

    const start = dictPageState.renderedCount;
    const end = Math.min(start + DICT_PAGE_BATCH_SIZE, items.length);
    if (start >= end) return;

    let html = '';
    for (let i = start; i < end; i++) {
        const item = items[i];
        const isAct = (i === dictPageState.selectedIndex);
        const matchedSrc = dictPageState.chapter !== 'all'
            ? (item.sources || []).find(s => s.chapterId === dictPageState.chapter)
            : null;
        const srcTag = matchedSrc ? matchedSrc.label : (item.sources && item.sources[0] ? item.sources[0].label : '');
        const speakText = escapeHtml(item.speakText || item.jpSurface || '');
        let cleanSub = item.meaningText || '';
        if (item.hanVietText && cleanSub) {
            const hvNorm = removeVietnameseTones(item.hanVietText).trim();
            const parts = cleanSub.split(/\s*•\s*/).filter(p => removeVietnameseTones(p).trim() !== hvNorm);
            cleanSub = parts.join(' • ');
        }
        const subMeaning = item.hanVietText
            ? (cleanSub ? `${item.hanVietText} — ${cleanSub}` : item.hanVietText)
            : (item.meaningText || '');
        let orderBadgeHtml = '';
        if (dictPageState.orderMode === 'hv_az' && item.hanVietInitial) {
            orderBadgeHtml = `<span class="dp-item-alpha">${escapeHtml(item.hanVietInitial)}</span>`;
        } else if (dictPageState.orderMode === 'vn_az' && item.vnInitial) {
            orderBadgeHtml = `<span class="dp-item-alpha">${escapeHtml(item.vnInitial)}</span>`;
        } else if (dictPageState.orderMode === 'jp_50' && item.jpGojuonCol) {
            orderBadgeHtml = `<span class="dp-item-alpha">${escapeHtml(item.jpGojuonCol)}</span>`;
        }

        const isGramEntry = item.entryType === 'grammar';
        const mainContentHtml = isGramEntry ? `
                <div class="dp-item-main dp-item-grammar">
                    <div class="dp-item-gram-vn">${escapeHtml(item.meaningText || subMeaning)}</div>
                    <div class="dp-item-gram-jp">${typeof formatGrammarFormulaHtml === 'function' ? formatGrammarFormulaHtml(item.jpSurface, { compact: true }) : escapeHtml(item.jpSurface)}</div>
                </div>
        ` : `
                <div class="dp-item-main">
                    <div class="dp-item-top">
                        <span class="dp-item-jp">${escapeHtml(item.jpSurface)}</span>
                        ${item.hasKanji && item.readingDisplay ? `<span class="dp-item-hira">${escapeHtml(item.readingDisplay)}</span>` : ''}
                    </div>
                    <div class="dp-item-vn">${escapeHtml(subMeaning)}</div>
                </div>
        `;

        html += `
            <div class="dp-item ${isAct ? 'active' : ''}${isGramEntry ? ' is-grammar-item' : ''}" data-dp-idx="${i}" role="button" tabindex="0">
                <span class="dp-item-num">${i + 1}</span>
                ${orderBadgeHtml}
                ${mainContentHtml}
                <div class="dp-item-right">
                    ${srcTag ? `<span class="dp-item-src">${escapeHtml(srcTag)}</span>` : ''}
                    <button type="button" class="dp-item-speak" data-speak="${speakText}" aria-label="Nghe phát âm">🔊</button>
                </div>
            </div>
        `;
    }

    listEl.insertAdjacentHTML('beforeend', html);
    dictPageState.renderedCount = end;
}

function initDictPageListListeners() {
    const listEl = document.getElementById('dp-list');
    if (!listEl || listEl._hasDictPageBound) return;
    listEl._hasDictPageBound = true;

    listEl.addEventListener('click', (e) => {
        const speakBtn = e.target.closest('.dp-item-speak');
        if (speakBtn) {
            e.stopPropagation();
            const txt = speakBtn.getAttribute('data-speak');
            if (txt && typeof speakJapanese === 'function') speakJapanese(txt);
            return;
        }
        const row = e.target.closest('.dp-item');
        if (row) {
            const idx = parseInt(row.getAttribute('data-dp-idx'), 10);
            if (!Number.isNaN(idx)) selectDictPageItem(idx);
        }
    });

    listEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            const row = e.target.closest('.dp-item');
            if (row) {
                e.preventDefault();
                const idx = parseInt(row.getAttribute('data-dp-idx'), 10);
                if (!Number.isNaN(idx)) selectDictPageItem(idx);
            }
        }
    });

    listEl.addEventListener('scroll', () => {
        if (listEl.scrollTop + listEl.clientHeight >= listEl.scrollHeight - 240) {
            if (dictPageState.renderedCount < dictPageState.items.length) {
                renderDictPageList(true);
            }
        }
    }, { passive: true });
}

function selectDictPageGrammarById(grammarId) {
    if (!grammarId) return;
    ensureDictionaryIndexed();
    let idx = dictPageState.items.findIndex(it => it && it.grammarId === grammarId);
    if (idx < 0) {
        dictPageState.category = 'grammar';
        dictPageState.chapter = 'all';
        dictPageState.query = '';
        dictPageState.orderMode = 'chapter';
        dictPageState.letter = 'all';
        dictPageState.subKana = 'all';
        syncDictPageControlsUI();
        filterDictionaryPage(true);
        idx = dictPageState.items.findIndex(it => it && it.grammarId === grammarId);
    }
    if (idx >= 0) {
        while (dictPageState.renderedCount <= idx && dictPageState.renderedCount < dictPageState.items.length) {
            renderDictPageList(true);
        }
        selectDictPageItem(idx);
    }
}

function selectDictPageItem(idx) {
    if (idx < 0 || idx >= dictPageState.items.length) return;
    dictPageState.selectedIndex = idx;
    dictPageState.activeCharIdx = 0;
    dictPageState.inspectStack = [];

    const listEl = document.getElementById('dp-list');
    if (listEl) {
        listEl.querySelector('.dp-item.active')?.classList.remove('active');
        const nextRow = listEl.querySelector(`.dp-item[data-dp-idx="${idx}"]`);
        if (nextRow) {
            nextRow.classList.add('active');
            const top = nextRow.offsetTop;
            const bottom = top + nextRow.offsetHeight;
            if (top < listEl.scrollTop || bottom > listEl.scrollTop + listEl.clientHeight) {
                listEl.scrollTop = Math.max(0, top - Math.floor(listEl.clientHeight / 2) + Math.floor(nextRow.offsetHeight / 2));
            }
        }
    }

    renderDictPageDetail();

    if (window.innerWidth <= 900) {
        document.getElementById('dp-detail-pane')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function stepDictPageSelection(delta) {
    if (!dictPageState.items.length) return;
    const nextIdx = Math.max(0, Math.min(dictPageState.items.length - 1, dictPageState.selectedIndex + delta));
    if (nextIdx === dictPageState.selectedIndex) return;
    while (dictPageState.renderedCount <= nextIdx && dictPageState.renderedCount < dictPageState.items.length) {
        renderDictPageList(true);
    }
    selectDictPageItem(nextIdx);
}

function selectDictPageWordChar(charIdx) {
    dictPageState.activeCharIdx = charIdx;
    renderDictPageDetail({ preserveScroll: true });
}

function inspectDictPageKanji(char) {
    if (!char) return;
    const card = buildDictInspectKanjiCard(char, null);
    const top = dictPageState.inspectStack[dictPageState.inspectStack.length - 1];
    if (top && top.char === char) return;
    dictPageState.inspectStack.push(card);
    renderDictPageDetail();
}

function inspectDictPageRadical(radicalName) {
    if (!radicalName || typeof KANJI_RADICAL_BY_NAME === 'undefined') return;
    const rad = KANJI_RADICAL_BY_NAME[radicalName];
    if (!rad || !rad.char) return;
    inspectDictPageKanji(rad.char);
}

function exitDictPageInspect(targetLevel = -1) {
    if (targetLevel < 0) {
        dictPageState.inspectStack = [];
    } else {
        dictPageState.inspectStack = dictPageState.inspectStack.slice(0, targetLevel + 1);
    }
    renderDictPageDetail();
}

function renderDictPageDetail(renderOpts = {}) {
    const pane = document.getElementById('dp-detail-pane');
    if (!pane) return;

    const baseItem = dictPageState.items[dictPageState.selectedIndex];
    if (!baseItem) {
        pane.innerHTML = `
            <div class="dp-detail-empty">
                <div class="empty-emoji">📖</div>
                <h4>Không có mục nào để hiển thị</h4>
            </div>
        `;
        return;
    }

    const prevScroll = pane.scrollTop;
    const { bodyHtml } = buildDictionaryDetailViewHtml({
        baseItem,
        activeCharIdx: dictPageState.activeCharIdx,
        inspectStack: dictPageState.inspectStack,
        selectCharFn: 'selectDictPageWordChar',
        inspectKanjiFn: 'inspectDictPageKanji',
        inspectRadicalFn: 'inspectDictPageRadical',
        exitInspectFn: 'exitDictPageInspect',
        showInlineHeaderBadges: true
    });

    pane.innerHTML = bodyHtml;
    pane.scrollTop = renderOpts.preserveScroll ? prevScroll : 0;
}
