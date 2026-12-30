/**
 * File: js/data/grammar_config.js
 * Cấu hình Sổ tay Ngữ pháp (Bài 13–32 • Giáo trình Đông Du Sơ cấp N5–N4):
 * - Danh mục 11 chủ đề ngữ pháp (GRAMMAR_TOPICS_CONFIG)
 * - Danh mục bài học từ Bài 13 đến Bài 32 (GRAMMAR_LESSONS_CONFIG)
 * - 18 nhóm so sánh đối xứng 2 chiều (GRAMMAR_COMPARISON_GROUPS)
 * - Hàm hợp nhất và tra cứu GRAMMAR_HANDBOOK_DATA
 */

const GRAMMAR_TOPICS_CONFIG = [
    {
        id: 'condition',
        label: 'Điều kiện & Giả định',
        shortLabel: 'Điều kiện',
        icon: '🔀',
        jpTag: '条件・仮定'
    },
    {
        id: 'reason',
        label: 'Nguyên nhân & Giải thích',
        shortLabel: 'Nguyên nhân',
        icon: '💡',
        jpTag: '理由・説明'
    },
    {
        id: 'ability_change',
        label: 'Khả năng, Cảm quan & Biến đổi',
        shortLabel: 'Khả năng & Biến đổi',
        icon: '⚡',
        jpTag: '可能・変化'
    },
    {
        id: 'state_action',
        label: 'Trạng thái, Chuẩn bị & Hoàn tất',
        shortLabel: 'Trạng thái & Hoàn tất',
        icon: '📌',
        jpTag: '状態・準備・完了'
    },
    {
        id: 'time_sequence',
        label: 'Thời gian & Trình tự',
        shortLabel: 'Thời gian',
        icon: '⏱️',
        jpTag: '時間・順序'
    },
    {
        id: 'advice_rule',
        label: 'Lời khuyên, Yêu cầu & Quy tắc',
        shortLabel: 'Lời khuyên & Quy tắc',
        icon: '🧭',
        jpTag: '助言・許可・義務'
    },
    {
        id: 'giving_receiving',
        label: 'Cho & Nhận',
        shortLabel: 'Cho & Nhận',
        icon: '🎁',
        jpTag: '授受表現'
    },
    {
        id: 'opinion_quote',
        label: 'Ý kiến, Trích dẫn & Mệnh đề',
        shortLabel: 'Ý kiến & Mệnh đề',
        icon: '💬',
        jpTag: '意見・引用・修飾'
    },
    {
        id: 'comparison',
        label: 'So sánh, Sở thích & Mong muốn',
        shortLabel: 'So sánh & Mong muốn',
        icon: '⚖️',
        jpTag: '比較・希望'
    },
    {
        id: 'frequency_degree',
        label: 'Kinh nghiệm, Tần suất & Mức độ',
        shortLabel: 'Kinh nghiệm & Mức độ',
        icon: '📊',
        jpTag: '経験・程度・限定'
    },
    {
        id: 'other',
        label: 'Khác',
        shortLabel: 'Khác',
        icon: '🧩',
        jpTag: '接続・普通形・他'
    }
];

const GRAMMAR_LESSONS_CONFIG = [
    { id: 'bai13', number: 13, label: 'Bài 13', level: 'N5', title: 'Mong muốn, Sở thích, Khả năng & Nguyên nhân' },
    { id: 'bai15', number: 15, label: 'Bài 15', level: 'N5', title: 'Các mẫu So sánh' },
    { id: 'bai16', number: 16, label: 'Bài 16', level: 'N5', title: 'Nối câu, Trạng từ hóa & Dễ / Khó' },
    { id: 'bai17', number: 17, label: 'Bài 17', level: 'N5', title: 'Mục đích, Song song, Mong muốn & Giai đoạn' },
    { id: 'bai18', number: 18, label: 'Bài 18', level: 'N5', title: 'Ứng dụng thể て cơ bản' },
    { id: 'bai19', number: 19, label: 'Bài 19', level: 'N5', title: 'Cho phép, Cấm đoán & Nghĩa vụ' },
    { id: 'bai20', number: 20, label: 'Bài 20', level: 'N5', title: 'Thể ngắn (普通形)' },
    { id: 'bai21', number: 21, label: 'Bài 21', level: 'N5', title: 'Ý kiến, Trích dẫn, Câu hỏi lồng & Kinh nghiệm' },
    { id: 'bai22', number: 22, label: 'Bài 22', level: 'N5', title: 'Liệt kê hành động & Quan hệ thời gian' },
    { id: 'bai23', number: 23, label: 'Bài 23', level: 'N5', title: 'Cho & Nhận (Đồ vật & Hành động)' },
    { id: 'bai24', number: 24, label: 'Bài 24', level: 'N5', title: 'Mệnh đề bổ ngữ' },
    { id: 'bai25', number: 25, label: 'Bài 25', level: 'N4', title: 'Lời khuyên, Làm thử, ～んだ & Danh từ hóa' },
    { id: 'bai26', number: 26, label: 'Bài 26', level: 'N4', title: '4 mẫu Điều kiện (たら・ば・なら・と) & Càng... càng' },
    { id: 'bai27', number: 27, label: 'Bài 27', level: 'N4', title: 'Trạng thái kết quả, Làm sẵn & Giữ nguyên' },
    { id: 'bai28', number: 28, label: 'Bài 28', level: 'N4', title: 'Thể khả năng, Cảm quan, Biến đổi & ～しか～ない' },
    { id: 'bai29', number: 29, label: 'Bài 29', level: 'N4', title: '～てしまう, Nguyên nhân (ので・て), ～すぎる & Dễ/Khó' },
    { id: 'bai30', number: 30, label: 'Bài 30', level: 'N4', title: 'Thể ý hướng (意向形), つもり, 予定 & Phỏng đoán (でしょう)' },
    { id: 'bai31', number: 31, label: 'Bài 31', level: 'N4', title: 'Trông có vẻ (～そう), Mong muốn ngôi 3 (～がる) & Mục đích (ために・のに)' },
    { id: 'bai32', number: 32, label: 'Bài 32', level: 'N4', title: 'Quyết định (にする・ことにする), Quy định (ことになる) & Cố gắng (ようにする)' }
];

const GRAMMAR_COMPARISON_GROUPS = {
    C01: {
        id: 'C01',
        title: 'Phân biệt 4 mẫu Điều kiện ("Nếu... thì...")',
        summary: 'たら dùng rộng nhất (A xong tới B, dùng được mệnh lệnh) • ば nhấn mạnh điều kiện logic • なら tiếp lời chủ đề đối phương nói • と diễn tả kết quả tất yếu / tự nhiên / chỉ đường (vế sau KHÔNG dùng ý chí).'
    },
    C02: {
        id: 'C02',
        title: 'Phân biệt các mẫu Nguyên nhân ("Vì... nên...")',
        summary: 'から chủ quan, tự nhiên, dùng được mệnh lệnh • ので khách quan, lịch sự, mềm mỏng khi xin phép • て/くて/で/なくて dẫn tới cảm xúc hoặc bất khả kháng (cấm ý chí vế 2) • んだ nhấn mạnh giải thích hoàn cảnh.'
    },
    C03: {
        id: 'C03',
        title: 'Phân biệt Trình tự thời gian ("Sau khi / Khi / Trước khi")',
        summary: 'Vてから trình tự liền mạch (sinh hoạt hằng ngày) • Vたら chờ A có kết quả rồi tới B (hẹn trước/tương lai) • Vた後で xong A rồi B (không cần liền mạch) • ～時 tại thời điểm • ～前に trước khi.'
    },
    C04: {
        id: 'C04',
        title: 'Phân biệt Trạng thái, Kết quả & Chuẩn bị (ている・てある・ておく・まま)',
        summary: 'Vている đang làm/thói quen • V自ている trạng thái tự nhiên trước mắt • V他てある kết quả có chủ ý từ trước • V他ておく hành động làm sẵn/cất gọn • ～まま giữ nguyên trạng thái ban đầu không đổi.'
    },
    C05: {
        id: 'C05',
        title: 'Phân biệt Khả năng & Cảm quan (ことができる・可能形・見える・聞こえる)',
        summary: 'Vることができる chuẩn mực, lịch sự • V可能形 ngắn gọn (を→が) • Nができる (Bài 28) nghĩa "hoàn thành / có mới" • 見える / 聞こえる là tự lọt vào mắt/tai (khác 見られる / 聞ける có điều kiện xem/nghe).'
    },
    C06: {
        id: 'C06',
        title: 'Phân biệt Biến đổi thói quen & năng lực (ようになる ↔ なくなる)',
        summary: 'Vるようになる hình thành thói quen mới • V可能形ようになる đạt được khả năng mới • Vなくなる / V可能くなくなる là chiều ngược lại (bỏ thói quen / mất khả năng).'
    },
    C07: {
        id: 'C07',
        title: 'Thang lực Lời khuyên, Yêu cầu, Cho phép, Cấm đoán & Nghĩa vụ',
        summary: 'Gợi ý nhẹ (てみたらどうですか → たらどうですか → ほうがいいと思う) → Khuyên trực tiếp (ほうがいいよ) → Nhờ/Yêu cầu (てください / なさい) → Quy tắc (てもいい / なくてもいい / なければならない / てはいけない).'
    },
    C08: {
        id: 'C08',
        title: 'Phân biệt 4 mẫu ～ことがある (Tần suất vs Kinh nghiệm)',
        summary: 'Vる / Vない + ことがある diễn tả tần suất "thỉnh thoảng có / thỉnh thoảng không" • Vた + ことがある / ことがない diễn tả kinh nghiệm "đã từng / chưa từng".'
    },
    C09: {
        id: 'C09',
        title: 'Phân biệt Ý kiến & Trích dẫn (と思う・と思っている・と言う)',
        summary: '～と思う suy nghĩ tức thời của người nói (ngôi 1) • ～と思っている suy nghĩ của ngôi 3 hoặc quan điểm lâu dài • ～と言う tường thuật lời đã nói.'
    },
    C10: {
        id: 'C10',
        title: 'Phân biệt Mong muốn: Ngôi 1 (ほしい・たい) vs Ngôi 3 (欲しがる・たがる)',
        summary: 'Nがほしい / Vますたい dùng cho NGÔI THỨ NHẤT (bản thân muốn vật / muốn làm) • Khi nói về NGÔI THỨ 3 phải đổi sang Nを欲しがる / Vたがる (hay chia ～がっている; lưu ý trợ từ が → を).'
    },
    C11: {
        id: 'C11',
        title: 'Hệ thống 5 mẫu So sánh (Bài 15)',
        summary: 'いちばん (nhất trong ≥ 3 đối tượng) • より (hơn) • ほど～ない (không bằng, bắt buộc phủ định) • と同じぐらい (ngang bằng) • どちらが (hỏi chọn giữa đúng 2 đối tượng).'
    },
    C12: {
        id: 'C12',
        title: 'Trục Cho & Nhận 3 chiều (あげる・もらう・くれる & Vて～)',
        summary: 'あげる/さしあげる/やる: A cho đi B (không dùng khi người nhận là tôi) • もらう/いただく: A nhận từ B • くれる/くださる: B cho tôi / người nhà tôi. Quy tắc y hệt khi gắn sau Vて.'
    },
    C13: {
        id: 'C13',
        title: 'Phân biệt Danh từ hóa: ～のを vs ～のは vs ～のが vs ～こと',
        summary: '～のを làm tân ngữ (忘れる chỉ dùng のを; 知る dùng được cả のを/ことを) • ～のは làm chủ đề / câu chẻ nhấn mạnh • ～のが đi với tính từ cảm xúc/năng lực (好き・上手・見える).'
    },
    C14: {
        id: 'C14',
        title: 'Phân biệt Giới hạn: ～しか ～ない vs ～だけ',
        summary: '～しか luôn đi với phủ định, nhấn mạnh cảm giác ít ỏi / không đủ (chỉ có vỏn vẹn...) • ～だけ mang sắc thái trung tính, đi được với cả khẳng định và phủ định.'
    },
    C15: {
        id: 'C15',
        title: 'Phân biệt Ý định, Kế hoạch & Lịch trình (意向形と思う・つもり・予定)',
        summary: 'V意向形と思う ý định mới nảy ra lúc nói • V意向形と思っている ý định đã ấp ủ từ trước (dùng được ngôi 3) • Vる/Vないつもり dự định cá nhân khá chắc chắn • Vる/Nの予定 lịch trình khách quan đã ấn định.'
    },
    C16: {
        id: 'C16',
        title: 'Phân biệt Phỏng đoán & Vẻ ngoài (でしょう/だろう vs ～そう)',
        summary: '～でしょう / だろう suy đoán dựa trên kiến thức, thông tin hoặc phán đoán chung (đi với たぶん・きっと) • ～そうだ (Vます / Aい・Aな) phán đoán trực quan từ vẻ ngoài, biểu cảm hoặc dấu hiệu sắp xảy ra ngay trước mắt.'
    },
    C17: {
        id: 'C17',
        title: 'Phân biệt Mục đích & Công dụng (ために vs のに vs Vますに行く)',
        summary: 'Vる/Nのために mục đích chủ động cần nỗ lực (cùng chủ ngữ, động từ có ý chí) • Nに/Vるのに đánh giá tính chất, công dụng hay chi phí (いい・便利・必要・役立つ・使う・かかる) • Vますに行く/来る mục đích của hành động di chuyển.'
    },
    C18: {
        id: 'C18',
        title: 'Phân biệt Quyết định & Nỗ lực (Nにする・Vことにする・Vことになる・Vようにする)',
        summary: 'Nにする chọn 1 phương án/món đồ • Vことにする bản thân tự quyết định • Vことになる do bên ngoài/tập thể/hoàn cảnh quyết định (nội quy, lệnh công ty) • Vようにする cố gắng có ý thức lặp lại để rèn thói quen hoặc tránh sai sót.'
    }
};

// Map các chuỗi mặt chữ ngữ pháp từ chuong*.js cần hợp nhất vào Sổ tay Ngữ pháp để tránh trùng tìm kiếm
const GRAMMAR_DEDUPE_VOCAB_PATTERNS = new Set([
    '～始める',
    '～終わる',
    '～続ける'
]);

let _cachedGrammarHandbookList = null;
let _cachedGrammarById = null;

function getGrammarHandbookData() {
    if (_cachedGrammarHandbookList) return _cachedGrammarHandbookList;
    const n5 = typeof GRAMMAR_DATA_N5 !== 'undefined' && Array.isArray(GRAMMAR_DATA_N5) ? GRAMMAR_DATA_N5 : [];
    const n4 = typeof GRAMMAR_DATA_N4 !== 'undefined' && Array.isArray(GRAMMAR_DATA_N4) ? GRAMMAR_DATA_N4 : [];
    _cachedGrammarHandbookList = [...n5, ...n4];
    _cachedGrammarById = new Map();
    _cachedGrammarHandbookList.forEach(item => {
        if (item && item.id) _cachedGrammarById.set(item.id, item);
    });
    return _cachedGrammarHandbookList;
}

function getGrammarEntryById(id) {
    if (!id) return null;
    if (!_cachedGrammarById) getGrammarHandbookData();
    return _cachedGrammarById ? (_cachedGrammarById.get(id) || null) : null;
}

function getGrammarTopicConfig(topicId) {
    return GRAMMAR_TOPICS_CONFIG.find(t => t.id === topicId) || GRAMMAR_TOPICS_CONFIG[GRAMMAR_TOPICS_CONFIG.length - 1];
}

function getGrammarLessonConfig(lessonId) {
    return GRAMMAR_LESSONS_CONFIG.find(l => l.id === lessonId) || null;
}

function getGrammarComparePeers(entry) {
    if (!entry || !entry.compareGroup) return [];
    const all = getGrammarHandbookData();
    return all.filter(item => item.compareGroup === entry.compareGroup);
}

function getGrammarRelatedCompounds(entryId) {
    if (!entryId) return [];
    const all = getGrammarHandbookData();
    return all.filter(item => Array.isArray(item.composedOf) && item.composedOf.includes(entryId));
}
