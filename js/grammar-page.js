/**
 * File: js/grammar-page.js
 * Sổ Tay Ngữ Pháp (Bài 13–32 • Không chế độ ôn tập):
 * - Lọc & tra cứu theo 11 Chủ đề hoặc theo Bài (13–32) + tìm kiếm tức thì (Nhật / Romaji / Việt)
 * - 2 chế độ xem: Thẻ Xem Nhanh (lưới thẻ + Flashcard 2 mặt lật) & Từ Điển Xem Sâu (Master-Detail 2 cột)
 * - Dùng chung Modal Flashcard 2 mặt & trình render Từ điển sâu cho cả Tìm kiếm toàn cục (Ctrl+K) và #page-dictionary
 */

const grammarPageState = {
    groupBy: 'lesson',        // Mặc định: 'lesson' (Theo Bài 13–32) | 'topic' (Theo Chủ đề)
    activeTopic: 'all',       // 'all' | 'compound' | topicId
    activeLesson: 'all',      // 'all' | 'bai13'..'bai32'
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

// ==========================================================================
// 1B. HỆ THỐNG CHIA MÀU & GẠCH BỎ ĐỒNG BỘ CHO CÔNG THỨC NGỮ PHÁP
// ==========================================================================
// Quy ước thống nhất toàn hệ thống (không thay đổi nội dung dữ liệu gốc):
// - Động từ (V): Xanh dương (.gf-tok-v) • Phần bị bỏ (ます/い/る): Gạch đỏ (.gf-drop)
// - Tính từ い (Aい): Hổ phách (.gf-tok-ai) • Bỏ い: A[gạch い]
// - Tính từ な (Aな): Tím nho (.gf-tok-ana) • Bỏ な: A[gạch な]
// - Danh từ / Mệnh đề (N, 普通形, [NVT]): Xanh ngọc biển (.gf-tok-n) • Bỏ だ: [gạch だ]
// - Cấu trúc ngữ pháp cốt lõi cần nhớ: Highlight xanh lá đậm (.gf-core)

function renderGfDrop(text) {
    return `<del class="gf-drop">${escapeGramHtml(text)}</del>`;
}

function renderGfCore(text, tight = false) {
    if (!text) return '';
    return `<span class="gf-core${tight ? ' is-tight' : ''}">${escapeGramHtml(text)}</span>`;
}

function renderGfTok(cls, innerHtml) {
    return `<span class="gf-tok ${cls}">${innerHtml}</span>`;
}

function hasJapaneseCharsGram(str) {
    return /[\u3040-\u30ff\u3400-\u9faf]/.test(str || '');
}

function hasVietnameseWordsGram(str) {
    return /[àáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵđĐ]|\b(?:VD|vd|hoặc|chỉ|dùng|chia|như|bỏ|đổi|giữ|khi|cho|của|với|không|thường|ngôi|thể|nhóm|lưu|tân|chủ|mệnh|câu|nếu|có|và|đều|là|ở|cả)\b/i.test(str || '');
}

function formatGrammarInlineNoteBody(inner) {
    // Định dạng phần ghi chú trong ngoặc đơn: gạch bỏ các cụm "bỏ ます/い/な/だ/る", "đổi X → Y"
    let out = '';
    let i = 0;
    const s = String(inner || '');
    while (i < s.length) {
        const rest = s.slice(i);
        // "bỏ ます / い / な / だ / る"
        const mDrop = rest.match(/^([Bb]ỏ\s+)(ます|い|な|だ|る)/);
        if (mDrop) {
            out += `${escapeGramHtml(mDrop[1])}${renderGfDrop(mDrop[2])}`;
            i += mDrop[0].length;
            continue;
        }
        // "đổi ます → ましょうか" / "Đổi だ → な"
        const mShift = rest.match(/^([Đđ]ổi\s+)(ます|だ|い|な|が|を)(\s*→\s*)([^\s;,)]+)/);
        if (mShift) {
            out += `${escapeGramHtml(mShift[1])}${renderGfDrop(mShift[2])}<span class="gf-arrow">→</span>${renderGfCore(mShift[4], true)}`;
            i += mShift[0].length;
            continue;
        }
        // "→" mũi tên biến đổi
        if (rest.startsWith('→')) {
            out += `<span class="gf-arrow">→</span>`;
            i += 1;
            continue;
        }
        // Giữ nguyên ký tự khác
        out += escapeGramHtml(s[i]);
        i += 1;
    }
    return out;
}

function formatGrammarFormulaSegment(segment, opts = {}) {
    const s = String(segment || '');
    if (!s) return '';
    const isProse = !!opts.isProse;
    const dropAllInside = !!opts.dropAllInside;

    let out = '';
    let i = 0;

    while (i < s.length) {
        const rest = s.slice(i);

        // 1. Khoảng trắng
        const mWs = rest.match(/^\s+/);
        if (mWs) {
            out += mWs[0];
            i += mWs[0].length;
            continue;
        }

        // 2. Ngoặc vuông góc Nhật 【...】 (VD: 【普通形・だ→な】, 【Vます / Aい / Aな】そうだ, 【Aい・Aな・Vます】すぎる)
        if (rest.startsWith('【')) {
            const closeIdx = rest.indexOf('】');
            if (closeIdx > 1) {
                const inside = rest.slice(1, closeIdx);
                const after = rest.slice(closeIdx + 1);
                const dropsInside = /^\s*(?:\+\s*)?(?:すぎる|そう)/.test(after);
                let innerHtml = '';

                if (/^普通形・bỏ だ$/.test(inside)) {
                    innerHtml = `${renderGfTok('gf-tok-n', '普通形')}<span class="gf-shift-note">・bỏ ${renderGfDrop('だ')}</span>`;
                } else if (/^普通形・だ→な$/.test(inside)) {
                    innerHtml = `${renderGfTok('gf-tok-n', '普通形')}<span class="gf-shift-note">・${renderGfDrop('だ')}<span class="gf-arrow">→</span>${renderGfCore('な', true)}</span>`;
                } else if (/^普通形・hiện tại$/.test(inside)) {
                    innerHtml = `${renderGfTok('gf-tok-n', '普通形')}<span class="gf-shift-note">・hiện tại</span>`;
                } else if (inside === '普通形') {
                    innerHtml = renderGfTok('gf-tok-n', '普通形');
                } else if (inside === '条件形') {
                    innerHtml = renderGfTok('gf-tok-v', '条件形');
                } else if (/^(?:Khẳng định|Phủ định)$/.test(inside)) {
                    innerHtml = renderGfTok('gf-tok-slot', escapeGramHtml(inside));
                } else {
                    innerHtml = `<span class="gf-bracket">【</span>${formatGrammarFormulaSegment(inside, { isProse: false, dropAllInside: dropsInside })}<span class="gf-bracket">】</span>`;
                }
                out += innerHtml;
                i += closeIdx + 1;
                continue;
            }
        }

        // 3. Ngoặc vuông placeholder [NVT], [Địa điểm], [Số lượng]...
        if (rest.startsWith('[')) {
            const closeIdx = rest.indexOf(']');
            if (closeIdx > 1) {
                const inside = rest.slice(1, closeIdx);
                out += renderGfTok('gf-tok-slot', escapeGramHtml(inside));
                i += closeIdx + 1;
                continue;
            }
        }

        // 4. Ngoặc đơn (...) hoặc （...）
        if (rest.startsWith('(') || rest.startsWith('（')) {
            const openCh = rest[0];
            const closeCh = openCh === '(' ? ')' : '）';
            const closeIdx = rest.indexOf(closeCh);
            if (closeIdx > 1) {
                const inside = rest.slice(1, closeIdx);
                // Kiểm tra ngoặc chứa công thức ngữ pháp biến thể (Vちゃう / Vじゃう, Vとく / Vどく, 【普通形】+ N, てしまったんです, 忘れる / 知る, だ / からだ, で, たぶん, とき, ば, は, か, です...)
                const isDropNote = /^(?:bỏ\s+(?:ます|い|な|だ|る)|đổi\s+.+|Đổi\s+.+)$/i.test(inside.trim());
                const isPureJpOpt = hasJapaneseCharsGram(inside) && !hasVietnameseWordsGram(inside) && !/^VD[:：]/i.test(inside.trim());
                const isPureFormulaParen = /(?:^|[\s/・])(?:V[るてたなま可意自他ちじとど]|A[いな]|N\b|【普通形】)/.test(inside) && !hasVietnameseWordsGram(inside);

                if (isDropNote) {
                    out += `<span class="gf-meta">(${formatGrammarInlineNoteBody(inside)})</span>`;
                } else if (inside.trim() === '普通形') {
                    out += `<span class="gf-meta">(</span>${renderGfTok('gf-tok-n', '普通形')}<span class="gf-meta">)</span>`;
                } else if (isPureFormulaParen) {
                    out += `<span class="gf-opt-paren">${openCh}${formatGrammarFormulaSegment(inside, { isProse: false })}${closeCh}</span>`;
                } else if (isPureJpOpt) {
                    // Các dạng biến thể lịch sự / tùy chọn trong ngoặc như （です / ですよ）, （で）, （とき）, （たぶん）
                    const isSmallOpt = /^(?:です|ですよ|ます|います|あります|ください|か|ば|は|で|な|とき|たぶん|あとで|はじめる|つづける|おわる|くる|こられる|こよう|てしまったんです|忘れる \/ 知る|だ \/ からだ)/.test(inside.trim());
                    if (isSmallOpt || inside.length <= 24) {
                        out += `<span class="gf-opt">${escapeGramHtml(openCh + inside + closeCh)}</span>`;
                    } else {
                        out += `<span class="gf-meta">${openCh}${formatGrammarInlineNoteBody(inside)}${closeCh}</span>`;
                    }
                } else {
                    out += `<span class="gf-meta">${openCh}${formatGrammarInlineNoteBody(inside)}${closeCh}</span>`;
                }
                i += closeIdx + 1;
                continue;
            }
        }

        // 5. Cụm hướng dẫn "Bỏ い / Bỏ な / Bỏ る / Bỏ ます / Bỏ だ" đứng ngoài ngoặc
        const mExplicitDrop = rest.match(/^([Bb]ỏ\s+)(ます|い|な|だ|る)/);
        if (mExplicitDrop) {
            out += `<span class="gf-drop-verb">${escapeGramHtml(mExplicitDrop[1])}${renderGfDrop(mExplicitDrop[2])}</span>`;
            i += mExplicitDrop[0].length;
            continue;
        }

        // 6. Cụm "Đổi X → Y" hoặc "Cột う → Cột え"
        const mColShift = rest.match(/^([Cc]ột\s+)([うおえあい])(\s*→\s*)([Cc]ột\s+)?([うおえあい])/);
        if (mColShift) {
            out += `<span class="gf-meta">${escapeGramHtml(mColShift[1])}</span>${renderGfDrop(mColShift[2])}<span class="gf-arrow">→</span><span class="gf-meta">${escapeGramHtml(mColShift[4] || '')}</span>${renderGfCore(mColShift[5], true)}`;
            i += mColShift[0].length;
            continue;
        }
        const mParticleShift = rest.match(/^(を|が|だ)(\s*→\s*)(が|を|な)/);
        if (mParticleShift) {
            out += `${renderGfDrop(mParticleShift[1])}<span class="gf-arrow">→</span>${renderGfCore(mParticleShift[3], true)}`;
            i += mParticleShift[0].length;
            continue;
        }

        // 7. ĐỘNG TỪ (V...)
        // 7a. V1ます / Vます (gạch bỏ ます trừ trường hợp "Vます → Vる")
        const mVmasu = rest.match(/^(V[12]?)(ます)(?!ん)/);
        if (mVmasu) {
            const afterMasu = rest.slice(mVmasu[0].length);
            const isPoliteConversion = /^\s*→/.test(afterMasu);
            if (isPoliteConversion) {
                out += renderGfTok('gf-tok-v', escapeGramHtml(mVmasu[0]));
            } else {
                out += renderGfTok('gf-tok-v', `${escapeGramHtml(mVmasu[1])}${renderGfDrop('ます')}`);
            }
            i += mVmasu[0].length;
            continue;
        }

        // 7b. V可能ない / Vない kèm （bỏ い） -> gạch bỏ い ngay trên Vない
        const mVnaiDrop = rest.match(/^(V(?:可能|1|2)?)(な)(い)(?=\s*（bỏ い）|\s*\(bỏ い\))/);
        if (mVnaiDrop) {
            out += renderGfTok('gf-tok-v', `${escapeGramHtml(mVnaiDrop[1] + mVnaiDrop[2])}${renderGfDrop('い')}`);
            i += mVnaiDrop[0].length;
            continue;
        }

        // 7c. V可能形 / V意向形 / V可能く / V可能ます / V可能ません / V可能ない
        const mVspecial = rest.match(/^(V(?:可能形|意向形|可能ます|可能ません|可能ない|自て|他て|自|他))/);
        if (mVspecial) {
            out += renderGfTok('gf-tok-v', escapeGramHtml(mVspecial[1]));
            i += mVspecial[0].length;
            continue;
        }
        const mVkanouKu = rest.match(/^(V可能)(く)/);
        if (mVkanouKu) {
            out += `${renderGfTok('gf-tok-v', 'V可能')}${renderGfCore('く', true)}`;
            i += mVkanouKu[0].length;
            continue;
        }

        // 7d. V + đuôi ngữ pháp dính liền (Vたら, Vなかったら, Vば, Vなければ, Vないと, Vなくても, Vなくなる, Vなくて, Vましょうか, Vたがる, Vちゃう, Vじゃう, Vちゃった, Vじゃった, Vとく, Vどく, V1たり, V2たり, Vるのに, Vるほど, Vる気がない)
        const mVattached = rest.match(/^(V[12]?)(なければ|なくても|なかったら|なくなる|なくて|ないと|ましょうか|たがっています|たがります|たがりません|たがる|ちゃった|じゃった|ちゃう|じゃう|といて|どいて|とく|どく|たら|たり|ば)(?=[\s\/・、。｜+）)\-]|$)/);
        if (mVattached) {
            out += `${renderGfTok('gf-tok-v', escapeGramHtml(mVattached[1]))}${renderGfCore(mVattached[2], true)}`;
            i += mVattached[0].length;
            continue;
        }
        const mVruAttached = rest.match(/^(V[12]?る)(のに|ほど|気がない)/);
        if (mVruAttached) {
            out += `${renderGfTok('gf-tok-v', escapeGramHtml(mVruAttached[1]))}${renderGfCore(mVruAttached[2], true)}`;
            i += mVruAttached[0].length;
            continue;
        }
        const mVteAttached = rest.match(/^(V[12]?て)(みてもいいですか|みてください|みましょう|みたい|みる|おいた|おきます|しまう|しまいました|しまったんです|しまったんだ|しまった|います|いません|いる|いない|ください|もいいです|もいい|はいけません|はいけない|あげる|もらう|くれる)/);
        if (mVteAttached) {
            out += `${renderGfTok('gf-tok-v', escapeGramHtml(mVteAttached[1]))}${renderGfCore(mVteAttached[2], true)}`;
            i += mVteAttached[0].length;
            continue;
        }
        const mVtaiAttached = rest.match(/^(V)(たいです|たい)/);
        if (mVtaiAttached) {
            out += `${renderGfTok('gf-tok-v', 'V')}${renderGfCore(mVtaiAttached[2], true)}`;
            i += mVtaiAttached[0].length;
            continue;
        }

        // 7e. Các thể chia động từ chuẩn: Vる, Vて, Vた, Vない, Vなかった, Vません, Vました, Vませんでした, Vふ, V1, V2, V
        const mVbase = rest.match(/^(V[12]?(?:ませんでした|なかった|ません|ました|ない|る|て|た|ふ)?)(?![A-Za-z0-9])/);
        if (mVbase && (i === 0 || !/[A-Za-z0-9]/.test(s[i - 1]))) {
            out += renderGfTok('gf-tok-v', escapeGramHtml(mVbase[1]));
            i += mVbase[0].length;
            continue;
        }

        // 8. TÍNH TỪ ĐUÔI い (Aい)
        // 8a. Aい-đuôi (gạch bỏ い, làm nổi bật đuôi chia)
        const mAiHyphen = rest.match(/^(A)(い)-([^\s\/・、。｜+）)\[]+)/);
        if (mAiHyphen) {
            out += `${renderGfTok('gf-tok-ai', `A${renderGfDrop('い')}`)}${renderGfCore(mAiHyphen[3], true)}`;
            i += mAiHyphen[0].length;
            continue;
        }
        // 8b. Aいければ (trong ばほど)
        const mAiKereba = rest.match(/^(A)(い)(ければ)/);
        if (mAiKereba) {
            out += `${renderGfTok('gf-tok-ai', `A${renderGfDrop('い')}`)}${renderGfCore('ければ', true)}`;
            i += mAiKereba[0].length;
            continue;
        }
        // 8c. Aい kèm （bỏ い） hoặc đang nằm trong ngoặc 【...】/ chuỗi bỏ đuôi trước すぎる / そう
        const mAi = rest.match(/^(A)(い)(?!\w)/);
        if (mAi && (i === 0 || !/[A-Za-z0-9]/.test(s[i - 1]))) {
            const afterAi = rest.slice(2);
            const dropsI = dropAllInside
                || /^\s*(?:（bỏ い）|\(bỏ い\))/.test(afterAi)
                || /^\s*(?:[\/・]\s*(?:V[12]?ます|Aい|Aな))*\s*(?:\+\s*)?(?:そうだ|そうです|そうに|そうにも|そうな|そうに|すぎる)/.test(afterAi);
            out += renderGfTok('gf-tok-ai', dropsI ? `A${renderGfDrop('い')}` : 'Aい');
            i += 2;
            continue;
        }
        // 8d. Aくない / Aかった / Aくなかった (trong bảng Thể ngắn Bài 20)
        const mAiShort = rest.match(/^(A)(くなかったです|くなかった|くないです|かったです|くない|かった)/);
        if (mAiShort && (i === 0 || !/[A-Za-z0-9]/.test(s[i - 1]))) {
            out += `${renderGfTok('gf-tok-ai', 'A')}${renderGfCore(mAiShort[2], true)}`;
            i += mAiShort[0].length;
            continue;
        }

        // 9. TÍNH TỪ ĐUÔI な (Aな)
        // 9a. Aな-đuôi (gạch bỏ な)
        const mAnaHyphen = rest.match(/^(A)(な)-([^\s\/・、。｜+）)\[]+)/);
        if (mAnaHyphen) {
            out += `${renderGfTok('gf-tok-ana', `A${renderGfDrop('な')}`)}${renderGfCore(mAnaHyphen[3], true)}`;
            i += mAnaHyphen[0].length;
            continue;
        }
        // 9b. Aななら (trong ばほど)
        const mAnaNara = rest.match(/^(A)(な)(なら)/);
        if (mAnaNara) {
            out += `${renderGfTok('gf-tok-ana', `A${renderGfDrop('な')}`)}${renderGfCore('なら', true)}`;
            i += mAnaNara[0].length;
            continue;
        }
        // 9c. Aな (kiểm tra có bị bỏ な hay giữ nguyên な)
        const mAna = rest.match(/^(A)(な)(?!\w)/);
        if (mAna && (i === 0 || !/[A-Za-z0-9]/.test(s[i - 1]))) {
            const afterAna = rest.slice(2);
            const dropsNa = dropAllInside
                || /^\s*(?:（bỏ (?:な|だ)）|\(bỏ (?:な|だ)\))/.test(afterAna)
                || /^\s*(?:[\/・]\s*(?:V[12]?ます|Aい|Aな))*\s*(?:\+\s*)?(?:そうだ|そうです|そうに|そうにも|そうな|すぎる)/.test(afterAna)
                || /^\s*(?:[・\/]\s*N(?:\s*（bỏ だ）|\s*\(bỏ だ\))?)?\s*(?:\+\s*)?(?:で|に|だ|なら|な(?:のは|\s*\+)|か、|でしょう|だろう)/.test(afterAna);
            out += renderGfTok('gf-tok-ana', dropsNa ? `A${renderGfDrop('な')}` : 'Aな');
            i += 2;
            continue;
        }

        // 10. DANH TỪ (N, N1, N2) và đại từ/tính từ đơn (A, B) đứng độc lập trong công thức
        const mNoun = rest.match(/^(N[12]?)(?![A-Za-z0-9])/);
        if (mNoun && (i === 0 || !/[A-Za-z0-9]/.test(s[i - 1]))) {
            out += renderGfTok('gf-tok-n', escapeGramHtml(mNoun[1]));
            i += mNoun[0].length;
            continue;
        }
        // Standalone A / B trong công thức so sánh & cho nhận (Aは, Bに, Bを, + A)
        const mAB = rest.match(/^([AB])(?=(?:は|が|に|を|（|[\s\/、。｜+]|$))/);
        if (mAB && (i === 0 || !/[A-Za-z0-9À-ỹ]/.test(s[i - 1])) && !rest.startsWith('A:') && !rest.startsWith('B:')) {
            out += renderGfTok('gf-tok-n', escapeGramHtml(mAB[1]));
            i += 1;
            continue;
        }

        // 11. Các dấu toán tử & phân cách
        if (rest.startsWith('→')) {
            out += `<span class="gf-arrow">→</span>`;
            i += 1;
            continue;
        }
        if (rest.startsWith('＋') || rest.startsWith('+')) {
            out += `<span class="gf-op">+</span>`;
            i += 1;
            continue;
        }
        const mSep = rest.match(/^([\/／｜•・、。：:;—–＞]|～|~)/);
        if (mSep) {
            const ch = mSep[1];
            const cls = (ch === '～' || ch === '~') ? 'gf-wave' : 'gf-sep';
            out += `<span class="${cls}">${escapeGramHtml(ch)}</span>`;
            i += 1;
            continue;
        }

        // 12. Chuỗi tiếng Nhật (cấu trúc ngữ pháp / trợ từ cần chú ý — loại trừ dấu chấm giữa ・ \u30fb)
        const mJp = rest.match(/^[\u3040-\u30fa\u30fc-\u30ff\u3400-\u9faf？?！!「」]+/);
        if (mJp) {
            const jpWord = mJp[0];
            if (isProse) {
                // Trong câu giải thích tiếng Việt: highlight gọn các trợ từ/đuôi ngắn
                out += renderGfCore(jpWord, true);
            } else {
                out += renderGfCore(jpWord, false);
            }
            i += jpWord.length;
            continue;
        }

        // 13. Chuỗi tiếng Việt / Latin thông thường (VD: "Thời lượng", "Thể ngắn", "Mệnh đề bổ ngữ", "Phủ định:")
        const mText = rest.match(/^[^\[\]()（）【】\u3040-\u30ff\u3400-\u9faf\/／｜•・、。+＋→～~\s]+/);
        if (mText) {
            const w = mText[0];
            if (!isProse && /^(?:Thời|lượng|Số)$/.test(w)) {
                out += `<span class="gf-plain-slot">${escapeGramHtml(w)}</span>`;
            } else {
                out += `<span class="gf-plain">${escapeGramHtml(w)}</span>`;
            }
            i += w.length;
            continue;
        }

        // Fallback 1 ký tự
        out += escapeGramHtml(s[i]);
        i += 1;
    }

    return out;
}

function formatGrammarFormulaHtml(rawText, opts = {}) {
    const str = String(rawText || '').trim();
    if (!str) return '';
    const mode = opts.mode || 'pattern';
    const compactCls = opts.compact ? ' is-compact' : '';

    // Với rule có nhiều vế phân tách bởi "｜" hoặc " • ", xử lý từng vế để nhận diện chính xác câu giải thích vs công thức
    if (mode === 'rule') {
        const parts = str.split(/(\s*[｜•]\s*)/);
        const rendered = parts.map(part => {
            if (/^\s*[｜•]\s*$/.test(part)) {
                return `<span class="gf-divider">${escapeGramHtml(part.trim())}</span>`;
            }
            // Kiểm tra xem vế này có phải dạng "Nhãn: công thức" (VD: "Phủ định: Vなかった + ら" hoặc "Chia như tính từ い: ...")
            const colonIdx = part.indexOf(':');
            if (colonIdx > 0 && colonIdx < 45 && !/^https?/.test(part)) {
                const head = part.slice(0, colonIdx);
                const tail = part.slice(colonIdx + 1);
                if (hasVietnameseWordsGram(head) && !/[VNA【\[]/.test(head)) {
                    const tailIsProse = hasVietnameseWordsGram(tail) && !/[+→]/.test(tail) && !/(?:V[るてたなま可意自他]|A[いな]|N\b|【普通形】)/.test(tail);
                    return `<span class="gf-rule-prefix">${formatGrammarFormulaSegment(head, { isProse: true })}:</span>${formatGrammarFormulaSegment(tail, { isProse: tailIsProse })}`;
                }
            }
            const looksLikeProse = hasVietnameseWordsGram(part)
                && !/[+→]/.test(part)
                && !/(?:^|\s)(?:V[るてたなま可意自他12]|A[いな]|N[12]?|【|\[|Bỏ\s+[いなだるま])/.test(part);
            return formatGrammarFormulaSegment(part, { isProse: looksLikeProse });
        }).join('');
        return `<span class="gf-formula is-rule${compactCls}">${rendered}</span>`;
    }

    // Mode 'pattern' (tiêu đề JP, chip biến thể, so sánh)
    return `<span class="gf-formula${compactCls}">${formatGrammarFormulaSegment(str, { isProse: false })}</span>`;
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
            ${entry.variants.map(v => `<span class="gh-variant-chip">${formatGrammarFormulaHtml(v, { compact: true })}</span>`).join('')}
        </div>
    ` : '';

    const spokenHtml = (entry.politeOrSpoken && entry.politeOrSpoken.length > 0) ? `
        <div class="gh-spoken-row">
            <span class="gh-spoken-label">Biến thể / Văn nói:</span>
            ${entry.politeOrSpoken.map(s => `<span class="gh-spoken-chip">${formatGrammarFormulaHtml(s, { compact: true })}</span>`).join('')}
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
                        <span class="gh-jc-vn">${escapeGramHtml(ce.meaning)}</span>
                        <span class="gh-jc-jp">${formatGrammarFormulaHtml(ce.pattern, { compact: true })}</span>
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
                        <div class="gh-form-rule">${formatGrammarFormulaHtml(row.rule, { mode: 'rule' })}</div>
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
                                        <span class="gh-cr-vn">${escapeGramHtml(peer.meaning)}</span>
                                        <span class="gh-cr-pat">${formatGrammarFormulaHtml(peer.pattern, { compact: true })}</span>
                                        <span class="gh-cr-tag">Đang xem</span>
                                    </div>
                                    <div class="gh-cr-brief">${escapeGramHtml(peer.compareBrief || peer.quickNote)}</div>
                                </div>
                            `;
                        }
                        return `
                            <button type="button" class="gh-compare-row is-peer" onclick="${onSelectGrammarFn}('${escapeGramJsArg(peer.id)}')">
                                <div class="gh-cr-left">
                                    <span class="gh-cr-vn">${escapeGramHtml(peer.meaning)}</span>
                                    <span class="gh-cr-pat">${formatGrammarFormulaHtml(peer.pattern, { compact: true })}</span>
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
                            <span class="gh-rc-vn">${escapeGramHtml(rc.meaning)}</span>
                            <span class="gh-pill gh-pill-compound">Lồng ghép</span>
                        </div>
                        <div class="gh-rc-pat">${formatGrammarFormulaHtml(rc.pattern, { compact: true })}</div>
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
                <div class="gh-deep-meaning">${escapeGramHtml(entry.meaning)}</div>
                <div class="gh-deep-pattern">${formatGrammarFormulaHtml(entry.pattern)}</div>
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
                const lbl = hItem ? hItem.meaning : hid;
                return `<button type="button" class="gh-qc-bread-link" onclick="popGrammarQuickCardHistory(${idx})">↩ ${escapeGramHtml(lbl)}</button><span class="kdb-sep">➔</span>`;
            }).join('');
            breadEl.innerHTML = `<div class="gh-qc-bread-trail">${trail}<span class="kdb-current">${escapeGramHtml(entry.meaning)}</span></div>`;
            breadEl.style.display = 'flex';
        } else {
            breadEl.style.display = 'none';
            breadEl.innerHTML = '';
        }
    }

    // Render ĐỒNG THỜI cả Mặt trước & Mặt sau bên trong khung 3D (.gh-qc-3d-card) để lật 3D mượt và mặt sau scroll độc lập
    const frontVariantsHtml = (entry.variants && entry.variants.length > 1) ? `
        <div class="gh-qf-variants">
            ${entry.variants.slice(0, 4).map(v => `<span class="gh-qf-var-chip">${formatGrammarFormulaHtml(v, { compact: true })}</span>`).join('')}
        </div>
    ` : '';

    const frontCompareHintHtml = otherPeers.length > 0 ? `
        <div class="gh-qf-compare-hint">
            <span class="gh-qf-ch-label">⇄ So sánh cùng nhóm:</span>
            <span class="gh-qf-ch-items">${otherPeers.slice(0, 4).map(p => formatGrammarFormulaHtml(p.pattern, { compact: true })).join(' <span class="gf-sep">•</span> ')}${otherPeers.length > 4 ? ' …' : ''}</span>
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
                        <span class="gh-qbf-v">${formatGrammarFormulaHtml(f.rule, { mode: 'rule', compact: true })}</span>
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
                <button type="button" class="gh-jump-chip" onclick="jumpGrammarQuickCard('${escapeGramJsArg(ce.id)}')">
                    <span class="gh-jc-vn">${escapeGramHtml(ce.meaning)}</span>
                    <span class="gh-jc-jp">${formatGrammarFormulaHtml(ce.pattern, { compact: true })}</span>
                </button>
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
                    <div class="gh-qbc-head">
                        <span class="gh-qbc-vn">${escapeGramHtml(entry.meaning)}</span>
                        <span class="gh-qbc-pat">${formatGrammarFormulaHtml(entry.pattern, { compact: true })}</span>
                    </div>
                    <span class="gh-qbc-brief">${escapeGramHtml(entry.compareBrief || entry.quickNote)}</span>
                </div>
                ${otherPeers.map(peer => `
                    <button type="button" class="gh-qb-comp-row is-link" onclick="jumpGrammarQuickCard('${escapeGramJsArg(peer.id)}')">
                        <div class="gh-qbc-head">
                            <span class="gh-qbc-vn">${escapeGramHtml(peer.meaning)}</span>
                            <span class="gh-qbc-pat">${formatGrammarFormulaHtml(peer.pattern, { compact: true })}</span>
                        </div>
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
                        <span class="gh-jc-vn">${escapeGramHtml(rc.meaning)}</span>
                        <span class="gh-jc-jp">${formatGrammarFormulaHtml(rc.pattern, { compact: true })}</span>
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
                            <div class="gh-qf-meaning">${escapeGramHtml(entry.meaning)}</div>
                            <div class="gh-qf-pattern">${formatGrammarFormulaHtml(entry.pattern)}</div>
                            ${frontVariantsHtml}
                        </div>
                        <div class="gh-qf-quicknote ${otherPeers.length > 0 ? 'has-compare' : ''}">
                            ${escapeGramHtml(entry.quickNote)}
                        </div>
                        ${frontCompareHintHtml}
                    </div>
                </div>

                <div class="gh-qc-face gh-qc-face-back gh-qf-card is-back">
                    <div class="gh-qb-head">
                        <div class="gh-qb-meaning">${escapeGramHtml(entry.meaning)}</div>
                        <div class="gh-qb-pattern">${formatGrammarFormulaHtml(entry.pattern)}</div>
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
                                <span class="gh-head-meta">${total} mẫu • Bài 13–32 (N5 – N4)</span>
                            </div>
                        </div>
                    </div>

                    <div class="gh-head-controls">
                        <div class="gh-segmented" role="group" aria-label="Cách phân nhóm">
                            <button type="button" class="gh-seg-btn active" id="gh-group-lesson" onclick="setGrammarGroupBy('lesson')">📚 Bài 13–32</button>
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
                <span class="ws-nav-label">Tất cả (Bài 13–32)</span>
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
                    <span class="ws-tier-range">Bài 25–32</span>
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
        if (grammarPageState.activeTopic === 'all') return { title: 'Tất cả mẫu ngữ pháp', sub: 'Bài 13–32 • Chuẩn hóa thể ngắn' };
        if (grammarPageState.activeTopic === 'compound') return { title: 'Cụm ngữ pháp lồng ghép', sub: 'Các mẫu kết hợp 2 cấu trúc thường gặp trong sách' };
        const t = getGrammarTopicConfig(grammarPageState.activeTopic);
        return { title: `${t.icon} ${t.label}`, sub: t.jpTag };
    }
    if (grammarPageState.activeLesson === 'all') return { title: 'Tất cả Bài 13–32', sub: 'Trích xuất từ giáo trình Đông Du & ghi chép' };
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
                        ${entry.variants.slice(0, 4).map(v => `<span class="gh-card-var-chip">${formatGrammarFormulaHtml(v, { compact: true })}</span>`).join('')}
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
                            <div class="gh-card-meaning">${escapeGramHtml(entry.meaning)}</div>
                            <div class="gh-card-pattern">${formatGrammarFormulaHtml(entry.pattern)}</div>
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
                    <span class="gh-di-vn">${escapeGramHtml(entry.meaning)}</span>
                    <span class="gh-di-lesson">${escapeGramHtml(lessonLbl)}</span>
                </div>
                <div class="gh-di-pat">${formatGrammarFormulaHtml(entry.pattern, { compact: true })}</div>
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
