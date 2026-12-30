/**
 * File: js/data/grammar_n5.js
 * Kho dữ liệu Sổ tay Ngữ pháp N5 (Bài 13, 15–24 • 52 mẫu duy nhất)
 * Chuẩn hóa hiển thị thống nhất ở Thể ngắn (普通形)
 */

const GRAMMAR_DATA_N5 = [
    // =========================================================================
    // BÀI 13 (5 mẫu)
    // =========================================================================
    {
        id: 'g13_hoshii',
        pattern: 'Nが ほしい',
        variants: ['Nが ほしい (KĐ)', 'Nが ほしくない (PĐ)'],
        politeOrSpoken: ['Nが ほしいです', 'Nが ほしくないです'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai13'],
        level: 'N5',
        topic: 'comparison',
        meaning: 'Muốn có N (đồ vật, người)',
        quickNote: 'Muốn SỞ HỮU danh từ (tính từ い, đi với が) • Khác với Vますたい (muốn làm hành động)',
        formation: [
            { label: 'Cấu trúc', rule: 'N + が + ほしい（です）' },
            { label: 'Chia thể', rule: 'Chia như tính từ い: ほしくない / ほしかった / ほしくなかった' }
        ],
        contexts: [
            'Diễn tả mong muốn sở hữu một vật, tiền bạc, thời gian hay người (VD: bạn gái, con cái) của bản thân người nói.',
            'Đối tượng mong muốn luôn đi với trợ từ が (không dùng を).',
            'Không dùng trực tiếp ほしい để khẳng định mong muốn của ngôi thứ 3 (khi nói người khác dùng ～ほしがっている).'
        ],
        examples: [
            { jp: 'お金が ほしいです。', vn: 'Tôi muốn có tiền.', highlight: 'が ほしい' },
            { jp: '新しい パソコンが ほしいです。', vn: 'Tôi muốn có một chiếc máy tính mới.', highlight: 'が ほしい' },
            { jp: '今は 時間が いちばん ほしいです。', vn: 'Bây giờ tôi muốn có thời gian nhất.', highlight: 'ほしい' }
        ],
        compareGroup: 'C10',
        compareBrief: 'Đi với Danh từ + が — diễn tả muốn sở hữu đồ vật / người.',
        searchKeywords: ['hoshii', 'ほしい', '欲しい', 'muon co', 'muốn có', 'bai 13']
    },
    {
        id: 'g13_suki_kirai',
        pattern: 'Nが 好き / 嫌い',
        variants: ['Nが 好き (thích)', 'Nが 嫌い (ghét)'],
        politeOrSpoken: ['Nが 好きです', 'Nが 嫌いです'],
        kind: 'variant_group',
        composedOf: [],
        lessons: ['bai13'],
        level: 'N5',
        topic: 'comparison',
        meaning: 'Thích / Ghét N',
        quickNote: 'Tính từ な biểu thị sở thích • Đối tượng yêu/ghét luôn dùng trợ từ が',
        formation: [
            { label: 'Cấu trúc', rule: 'N + が + 好き（な）/ 嫌い（な）' },
            { label: 'Nhấn mạnh', rule: '大好き (rất thích) / 大嫌い (rất ghét) • あまり 好きではない (không thích lắm)' }
        ],
        contexts: [
            'Biểu thị cảm tình thích hay ghét đối với đồ vật, món ăn, môn học, hoạt động hoặc con người.',
            '好き・嫌い là tính từ đuôi な (dù 嫌い kết thúc bằng い); đối tượng đi với trợ từ が.',
            'Trong giao tiếp lịch sự thường dùng あまり好きではありません thay cho 嫌いです để tránh gây mất lòng.'
        ],
        examples: [
            { jp: '私は 日本料理が 好きです。', vn: 'Tôi thích món ăn Nhật Bản.', highlight: 'が 好き' },
            { jp: '弟は 野菜が 嫌いです。', vn: 'Em trai tôi ghét rau.', highlight: 'が 嫌い' },
            { jp: 'どんな スポーツが 好きですか。', vn: 'Bạn thích môn thể thao nào?', highlight: 'が 好き' }
        ],
        compareGroup: null,
        compareBrief: '',
        searchKeywords: ['suki', 'kirai', 'すき', 'きらい', '好き', '嫌い', 'thich', 'ghet', 'bai 13']
    },
    {
        id: 'g13_jouzu_tokui',
        pattern: 'Nが 上手・下手 / 得意・苦手',
        variants: ['上手 (giỏi)', '下手 (dở)', '得意 (sở trường)', '苦手 (sở đoản / kém)'],
        politeOrSpoken: ['Nが 上手です / 下手です', 'Nが 得意です / 苦手です'],
        kind: 'variant_group',
        composedOf: [],
        lessons: ['bai13'],
        level: 'N5',
        topic: 'comparison',
        meaning: 'Giỏi・Dở / Sở trường・Sở đoản về N',
        quickNote: '上手 khen người khác (tránh tự khen mình) • 得意 nói tự tin năng khiếu bản thân • 苦手 mềm hơn 下手',
        formation: [
            { label: 'Cấu trúc', rule: 'N + が + 上手 / 下手 / 得意 / 苦手（な）' },
            { label: 'Loại từ', rule: 'Cả 4 đều là tính từ な, đi với trợ từ が' }
        ],
        contexts: [
            '上手 (じょうず: giỏi) thường dùng để khen người khác; nếu tự nói về bản thân sẽ nghe thiếu khiêm tốn — nên thay bằng 得意 (とくい: sở trường, có năng khiếu).',
            '下手 (へた: dở tệ) mang sắc thái đánh giá năng lực khá thẳng; 苦手 (にがて: sở đoản, không hợp/không giỏi) nhẹ nhàng hơn và dùng được cả với đồ ăn hay người.',
            'Thường kết hợp với どんな / 何 để hỏi về thế mạnh (VD: スポーツはサッカーが得意です).'
        ],
        examples: [
            { jp: 'スポーツは サッカーが 得意です。', vn: 'Về thể thao thì tôi có sở trường là bóng đá.', highlight: 'が 得意' },
            { jp: '家族の中で 父が いちばん 料理が 上手です。', vn: 'Trong gia đình, bố tôi nấu ăn giỏi nhất.', highlight: 'が 上手' },
            { jp: '私は 歌が 下手です。', vn: 'Tôi hát dở.', highlight: 'が 下手' },
            { jp: '漢字を 書くのが 苦手です。', vn: 'Tôi kém khoản viết chữ Hán.', highlight: 'が 苦手' }
        ],
        compareGroup: null,
        compareBrief: '',
        searchKeywords: ['jouzu', 'heta', 'tokui', 'nigate', 'じょうず', 'へた', 'とくい', 'にがて', '上手', '下手', '得意', '苦手', 'gioi', 'do', 'so truong', 'so doan', 'bai 13']
    },
    {
        id: 'g13_dekiru',
        pattern: 'Nが できる / Vる ことができる',
        variants: ['Nが できる', 'Vる ことができる'],
        politeOrSpoken: ['Nが できます', 'Vる ことができます'],
        kind: 'variant_group',
        composedOf: [],
        lessons: ['bai13'],
        level: 'N5',
        topic: 'ability_change',
        meaning: 'Có thể làm N / Có thể làm V',
        quickNote: 'Mẫu khả năng cơ bản, lịch sự, dùng được cho mọi V • Khác V可能形 (gọn hơn, Bài 28) & Nができる nghĩa "làm xong" (Bài 28)',
        formation: [
            { label: 'Danh từ', rule: 'N（ngoại ngữ, kỹ năng, danh động từ）+ が + できる' },
            { label: 'Động từ', rule: 'Vる（thể từ điển）+ こと + が + できる' }
        ],
        contexts: [
            'Diễn tả năng lực bản thân (biết bơi, nói tiếng Nhật) hoặc khả năng cho phép theo hoàn cảnh (có thể đặt phòng qua mạng, có thể thanh toán bằng thẻ).',
            'Vì chỉ cần giữ động từ ở thể từ điển (Vる) rồi gắn ことができる nên rất dễ chia và mang sắc thái chuẩn mực, trang trọng hơn thể khả năng V可能形 (Bài 28).',
            'Lưu ý: Ở Bài 28, Nができる còn mở rộng thêm nghĩa "hoàn thành / xây xong / có bạn mới" (xem thẻ Nができる).'
        ],
        examples: [
            { jp: 'インターネットで ホテルを 予約する ことができます。', vn: 'Có thể đặt khách sạn qua Internet.', highlight: '予約する ことができます' },
            { jp: '私は 日本語が 少し できます。', vn: 'Tôi có thể nói một chút tiếng Nhật.', highlight: 'が 少し できます' },
            { jp: '二十歳に なったら、ビールを 飲む ことができます。', vn: 'Sau khi tròn 20 tuổi thì có thể uống bia.', highlight: '飲む ことができます' }
        ],
        compareGroup: 'C05',
        compareBrief: 'Mẫu khả năng cơ bản & trang trọng nhất; giữ nguyên Vる + ことができる.',
        searchKeywords: ['dekiru', 'kotogadekiru', 'できる', 'ことができる', 'co the', 'kha nang', 'bai 13']
    },
    {
        id: 'g13_doushite_kara',
        pattern: 'どうして ～ / ～から',
        variants: ['どうして ～か', '【普通形 / 丁寧形】から、～', '～からだ'],
        politeOrSpoken: ['どうして ～んですか', '～からです'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai13'],
        level: 'N5',
        topic: 'reason',
        meaning: 'Tại sao ~? / Vì ~ nên...',
        quickNote: 'Nguyên nhân CHỦ QUAN, tự nhiên • Dùng được với mệnh lệnh, khuyên nhủ, rủ rê (khác ので lịch sự/khách quan & て cấm ý chí)',
        formation: [
            { label: 'Câu hỏi', rule: 'どうして + [Câu hỏi] か / んですか' },
            { label: 'Trả lời', rule: '[Lý do] + からです / からだ' },
            { label: 'Nối 2 vế', rule: '[Mệnh đề nguyên nhân] から、[Kết quả]' }
        ],
        contexts: [
            'Dùng どうして để hỏi nguyên nhân ("Tại sao?") và ～から để trả lời hoặc nối vế nguyên nhân → kết quả.',
            'から mang sắc thái nhấn mạnh lý do theo quan điểm chủ quan của người nói, nên dùng rất tự nhiên khi kết hợp với lời khuyên (～ほうがいい), yêu cầu (～てください), rủ rê (～ましょう).',
            'So với ので (Bài 29), から nghe trực diện hơn; khi xin phép hay nhờ vả cấp trên nên ưu tiên ので.'
        ],
        examples: [
            { jp: 'どうして ここで 日本語を 勉強しているんですか。… 学費が 安いからです。', vn: 'Tại sao bạn lại học tiếng Nhật ở đây? … Vì học phí rẻ.', highlight: 'どうして / からです' },
            { jp: '体に 悪いですから、タバコを 止めたほうがいいと思います。', vn: 'Vì hại sức khỏe nên tôi nghĩ bạn nên bỏ thuốc lá.', highlight: '悪いですから' },
            { jp: '足が 痛いから、速く 走れません。', vn: 'Vì đau chân nên tôi không chạy nhanh được.', highlight: '痛いから' }
        ],
        compareGroup: 'C02',
        compareBrief: 'Nguyên nhân chủ quan, trực diện; vế sau dùng thoải mái cho mệnh lệnh / khuyên nhủ / rủ rê.',
        searchKeywords: ['doushite', 'kara', 'どうして', 'から', 'tai sao', 'vi nen', 'nguyen nhan', 'bai 13']
    },

    // =========================================================================
    // BÀI 15 (5 mẫu)
    // =========================================================================
    {
        id: 'g15_de_ichiban',
        pattern: '～で ～が いちばん ～',
        variants: ['N（phạm vi）で Nが いちばん A'],
        politeOrSpoken: ['～で ～が いちばん ～です'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai15'],
        level: 'N5',
        topic: 'comparison',
        meaning: 'Trong phạm vi ~, cái gì / ai là nhất',
        quickNote: 'So sánh NHẤT trong nhóm từ 3 đối tượng trở lên • Phạm vi đi với で, đối tượng đi với が',
        formation: [
            { label: 'Khẳng định', rule: 'N（phạm vi / の中で）+ で + N + が + いちばん + A' },
            { label: 'Câu hỏi', rule: 'Nの中で + だれ / 何 / どこ / いつ + が + いちばん + A ですか' }
        ],
        contexts: [
            'Dùng để chỉ ra đối tượng đứng đầu trong một tập hợp có từ 3 đối tượng trở lên (gia đình, lớp học, các mùa, các món ăn...).',
            'Trợ từ đánh dấu phạm vi so sánh là で (VD: 家族の中で, 1年で, 日本料理で).'
        ],
        examples: [
            { jp: '家族の中で だれが いちばん 料理が 上手ですか。', vn: 'Trong gia đình, ai là người nấu ăn giỏi nhất?', highlight: 'の中で だれが いちばん' },
            { jp: '家族の中で 父が いちばん 料理が 上手です。', vn: 'Trong gia đình, bố tôi nấu ăn giỏi nhất.', highlight: 'の中で 父が いちばん' },
            { jp: '1年で 秋が いちばん 好きです。', vn: 'Trong một năm, tôi thích mùa thu nhất.', highlight: 'で 秋が いちばん' }
        ],
        compareGroup: 'C11',
        compareBrief: 'So sánh nhất trong phạm vi từ 3 đối tượng trở lên (phạm vi + で).',
        searchKeywords: ['ichiban', 'de ga ichiban', 'いちばん', '一番', 'so sanh nhat', 'nhat', 'bai 15']
    },
    {
        id: 'g15_yori',
        pattern: 'N1は N2より ～',
        variants: ['N1は N2より A', 'N2より N1のほうが A'],
        politeOrSpoken: ['N1は N2より ～です'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai15'],
        level: 'N5',
        topic: 'comparison',
        meaning: 'N1 ... hơn N2',
        quickNote: 'So sánh HƠN • N1 (đi với は) là đối tượng trội hơn; N2 (đi với より) là mốc bị so sánh',
        formation: [
            { label: 'Cấu trúc chuẩn', rule: 'N1 + は + N2 + より + [Tính từ / Mức độ chênh lệch]' },
            { label: 'Nhấn mạnh', rule: 'N2 + より + N1 + のほうが + A' }
        ],
        contexts: [
            'So sánh trực tiếp tính chất giữa hai đối tượng N1 và N2, trong đó N1 nổi trội hơn N2.',
            'Có thể chèn thêm mức độ chênh lệch ngay sau より (VD: ずっと = hơn hẳn, 2歳 = hơn 2 tuổi).'
        ],
        examples: [
            { jp: 'ギーさんは コアさんより 背が 高いです。', vn: 'Anh Ghi cao hơn anh Khoa.', highlight: 'より 背が 高い' },
            { jp: 'ギーさんは コアさんより 2歳 年上です。', vn: 'Anh Ghi lớn hơn anh Khoa 2 tuổi.', highlight: 'より 2歳 年上' },
            { jp: '田中先生の説明は 他の先生より 分かりやすいです。', vn: 'Cách giải thích của thầy Tanaka dễ hiểu hơn các thầy khác.', highlight: 'より 分かりやすい' }
        ],
        compareGroup: 'C11',
        compareBrief: 'So sánh hơn: N1 trội hơn mốc N2.',
        searchKeywords: ['yori', 'より', 'so sanh hon', 'hon', 'bai 15']
    },
    {
        id: 'g15_hodo_nai',
        pattern: 'N1は N2ほど ～ない',
        variants: ['N1は N2ほど Aいくない', 'N1は N2ほど Aなではない'],
        politeOrSpoken: ['N1は N2ほど ～ないです / ありません'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai15'],
        level: 'N5',
        topic: 'comparison',
        meaning: 'N1 không ... bằng N2',
        quickNote: 'So sánh KHÔNG BẰNG • Đuôi câu BẮT BUỘC chia phủ định (～ない), N2 cao hơn N1',
        formation: [
            { label: 'Tính từ い', rule: 'N1は N2ほど Aい-くない' },
            { label: 'Tính từ な', rule: 'N1は N2ほど Aな-ではない / じゃない' }
        ],
        contexts: [
            'Diễn tả mức độ của N1 thấp hơn / không đạt tới mốc N2.',
            'Bắt buộc kết thúc câu ở thể phủ định — đây là chiều đối xứng mềm mại hơn so với việc nói trực tiếp "N2 hơn N1".'
        ],
        examples: [
            { jp: 'ギーさんは コアさんほど 背が 高くないです。', vn: 'Anh Ghi không cao bằng anh Khoa.', highlight: 'ほど 背が 高くない' },
            { jp: '今年の冬は 去年ほど 寒くないです。', vn: 'Mùa đông năm nay không lạnh bằng năm ngoái.', highlight: 'ほど 寒くない' }
        ],
        compareGroup: 'C11',
        compareBrief: 'So sánh kém/không bằng: N1 không đạt tới mốc N2 (luôn đi với phủ định).',
        searchKeywords: ['hodo', 'hodo nai', 'ほど', 'ほどない', 'khong bang', 'so sanh kem', 'bai 15']
    },
    {
        id: 'g15_onajigurai',
        pattern: 'N1は N2と 同じぐらい ～',
        variants: ['N1は N2と 同じぐらい A'],
        politeOrSpoken: ['N1は N2と 同じぐらい ～です'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai15'],
        level: 'N5',
        topic: 'comparison',
        meaning: 'N1 ... ngang bằng / cỡ như N2',
        quickNote: 'So sánh NGANG BẰNG về mức độ giữa N1 và N2 (luôn đi với trợ từ と)',
        formation: [
            { label: 'Cấu trúc', rule: 'N1 + は + N2 + と + 同じぐらい + A' }
        ],
        contexts: [
            'Diễn tả hai đối tượng có mức độ, chiều cao, giá cả, độ khó... tương đương nhau.',
            '同じぐらい nhấn mạnh "xấp xỉ, ngang tầm nhau" chứ không cần giống hệt tuyệt đối.'
        ],
        examples: [
            { jp: 'ギーさんは コアさんと 同じぐらい 背が 高いです。', vn: 'Anh Ghi cao ngang bằng anh Khoa.', highlight: 'と 同じぐらい' },
            { jp: 'ホーチミン市は バンコクと 同じぐらい 暑いです。', vn: 'TP.HCM nóng ngang tầm với Bangkok.', highlight: 'と 同じぐらい' }
        ],
        compareGroup: 'C11',
        compareBrief: 'So sánh ngang bằng: N1 và N2 có mức độ tương đương nhau.',
        searchKeywords: ['onajigurai', 'onaji gurai', 'おなじぐらい', '同じぐらい', 'ngang bang', 'nhu nhau', 'bai 15']
    },
    {
        id: 'g15_dochira',
        pattern: 'N1と N2と どちらが ～',
        variants: ['N1と N2と どちらが A か', 'Trả lời: Nのほうが A'],
        politeOrSpoken: ['N1と N2と どちらが ～ですか'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai15'],
        level: 'N5',
        topic: 'comparison',
        meaning: 'Giữa N1 và N2, cái nào / ai ... hơn?',
        quickNote: 'Hỏi so sánh cho ĐÚNG 2 đối tượng (khác いちばん dùng cho ≥ 3) • Trả lời bằng ～のほうが',
        formation: [
            { label: 'Câu hỏi', rule: 'N1と N2と どちらが + A ですか' },
            { label: 'Trả lời', rule: 'N1 / N2 + のほうが + A です (hoặc どちらも A です: cả hai đều...)' }
        ],
        contexts: [
            'Dùng để hỏi lựa chọn hoặc so sánh giữa đúng 2 người, 2 vật, 2 phương án.',
            'Trong văn nói thân mật, どちら thường được rút gọn thành どっち.'
        ],
        examples: [
            { jp: 'ギーさんと コアさんと どちらが 背が 高いですか。', vn: 'Giữa anh Ghi và anh Khoa, ai cao hơn?', highlight: 'と どちらが' },
            { jp: 'サッカーと テニスと どちらが 好きですか。… サッカーのほうが 好きです。', vn: 'Giữa bóng đá và tennis bạn thích môn nào hơn? … Tôi thích bóng đá hơn.', highlight: 'どちらが / のほうが' }
        ],
        compareGroup: 'C11',
        compareBrief: 'Hỏi chọn/so sánh giữa đúng 2 đối tượng (trả lời bằng ～のほうが).',
        searchKeywords: ['dochira', 'dochiraga', 'nohouga', 'どちらが', 'のほうが', 'cai nao hon', 'so sanh 2', 'bai 15']
    },

    // =========================================================================
    // BÀI 16 (4 mẫu — trong đó やすい & にくい gắn chung Bài 29)
    // =========================================================================
    {
        id: 'g16_connect_te',
        pattern: 'Aい-くて / Aな・Nで / Vて',
        variants: ['Aい → Aい-くて', 'Aな / N → Aな・Nで', 'V → Vて'],
        politeOrSpoken: ['Nối nhiều tính chất hoặc chuỗi hành động'],
        kind: 'variant_group',
        composedOf: [],
        lessons: ['bai16'],
        level: 'N5',
        topic: 'other',
        meaning: 'Nối liệt kê tính từ, danh từ hoặc chuỗi động từ',
        quickNote: 'Nối song song ("vừa... vừa..." / "rồi...") • Khác với thể て chỉ NGUYÊN NHÂN ở Bài 29',
        formation: [
            { label: 'Tính từ い', rule: 'Bỏ い + くて (VD: 安い → 安くて; いい → よくて)' },
            { label: 'Tính từ な / N', rule: 'Bỏ な (nếu có) + で (VD: 静かで, 学生で)' },
            { label: 'Động từ', rule: 'Chia thể て để nối các hành động theo thứ tự thời gian' }
        ],
        contexts: [
            'Dùng để liệt kê 2 hay nhiều đặc điểm đồng chiều (cùng tích cực hoặc cùng tiêu cực) của một đối tượng: vừa rẻ vừa ngon, vừa yên tĩnh vừa sạch sẽ.',
            'Với động từ (V1て、V2て、V3), diễn tả chuỗi hành động xảy ra nối tiếp nhau theo trình tự thời gian.',
            'Nếu 2 tính chất trái chiều nhau (VD: đắt nhưng ngon), không nối bằng くて/で mà nối bằng が.'
        ],
        examples: [
            { jp: 'この店は 安くて おいしいです。', vn: 'Quán này vừa rẻ vừa ngon.', highlight: '安くて' },
            { jp: 'マイさんは きれいで 親切な 人です。', vn: 'Chị Mai là người vừa xinh đẹp vừa tốt bụng.', highlight: 'きれいで' },
            { jp: '朝 起きて、顔を 洗って、朝ご飯を 食べます。', vn: 'Sáng tôi thức dậy, rửa mặt rồi ăn sáng.', highlight: '起きて / 洗って' }
        ],
        compareGroup: 'C02',
        compareBrief: 'Nghĩa gốc (Bài 16) là nối liệt kê/trình tự; sang Bài 29 thể て còn mang nghĩa nguyên nhân.',
        searchKeywords: ['kute', 'de', 'vte', 'くて', 'で', 'noi tinh tu', 'noi cau', 'liet ke', 'bai 16']
    },
    {
        id: 'g16_adverbial',
        pattern: 'Aい-く V / Aな・Nに V',
        variants: ['Aい-く + V', 'Aな / N + に + V'],
        politeOrSpoken: ['Bổ nghĩa trạng thái cho động từ'],
        kind: 'variant_group',
        composedOf: [],
        lessons: ['bai16'],
        level: 'N5',
        topic: 'other',
        meaning: 'Làm V một cách [tính từ] / Trở nên [tính từ]',
        quickNote: 'Biến tính từ thành TRẠNG TỪ đứng trước động từ: Aい đổi い→く, Aな/N thêm に',
        formation: [
            { label: 'Tính từ い', rule: 'Bỏ い + く + V (VD: 速い → 速く走る, いい → よく勉強する)' },
            { label: 'Tính từ な / N', rule: 'Bỏ な + に + V (VD: 静かに話す, きれいに掃除する, 先生になる)' }
        ],
        contexts: [
            'Dùng khi muốn mô tả cách thức thực hiện một động từ (chạy nhanh, nói nhỏ nhẹ, học chăm chỉ, dọn sạch sẽ).',
            'Đặc biệt kết hợp rất nhiều với động từ なる (trở nên) và する (làm cho trở nên): 大きくなる, 静かにする.'
        ],
        examples: [
            { jp: '足が 痛いから、速く 走れません。', vn: 'Vì đau chân nên tôi không thể chạy nhanh.', highlight: '速く' },
            { jp: 'ナムさんは このごろ、真面目に 勉強するようになりました。', vn: 'Dạo này anh Nam đã bắt đầu học tập nghiêm túc.', highlight: '真面目に' },
            { jp: '部屋を きれいに 掃除します。', vn: 'Tôi dọn phòng sạch sẽ.', highlight: 'きれいに' }
        ],
        compareGroup: null,
        compareBrief: '',
        searchKeywords: ['ku v', 'ni v', 'く', 'に', 'trang tu hoa', 'bo nghia dong tu', 'bai 16']
    },
    {
        id: 'g16_29_yasui',
        pattern: 'Vます やすい',
        variants: ['Vます + やすい'],
        politeOrSpoken: ['Vます やすいです'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai16', 'bai29'],
        level: 'N4',
        topic: 'frequency_degree',
        meaning: 'Dễ làm V / Dễ xảy ra V',
        quickNote: 'Tính chất khách quan dễ thực hiện hoặc dễ phát sinh • Chia như tính từ い (xuất hiện Bài 16 & ôn sâu Bài 29)',
        formation: [
            { label: 'Động từ', rule: 'Vます（bỏ ます）+ やすい' },
            { label: 'Chia thể', rule: 'Chia như tính từ い: やすくない / やすかった / やすくて / やすいので' }
        ],
        contexts: [
            '1) Đánh giá tính chất khách quan của đồ vật/con người giúp hành động dễ thực hiện (thuốc dễ uống, điện thoại dễ dùng, thầy giảng dễ hiểu).',
            '2) Chỉ khuynh hướng dễ xảy ra một hiện tượng tự nhiên/vật lý (đồ dễ vỡ 割れやすい, đường dễ xảy ra tai nạn 起こりやすい).'
        ],
        examples: [
            { jp: 'この薬は 甘くて、子供にも 飲みやすいです。', vn: 'Thuốc này ngọt nên trẻ con cũng dễ uống.', highlight: '飲みやすい' },
            { jp: '雨の日は この道で 交通事故が 起こりやすいです。', vn: 'Ngày mưa, trên con đường này rất dễ xảy ra tai nạn giao thông.', highlight: '起こりやすい' },
            { jp: '田中先生の説明は 他の先生より 分かりやすいです。', vn: 'Lời giải thích của thầy Tanaka dễ hiểu hơn các thầy khác.', highlight: '分かりやすい' },
            { jp: 'このスマホは、機能が シンプルなので、使いやすいです。', vn: 'Chiếc điện thoại này tính năng đơn giản nên dễ sử dụng.', highlight: '使いやすい' },
            { jp: 'この荷物は 割れやすいので、注意してください。', vn: 'Hành lý này dễ vỡ nên xin hãy cẩn thận.', highlight: '割れやすい' }
        ],
        compareGroup: null,
        compareBrief: '',
        searchKeywords: ['yasui', 'やすい', 'de lam', 'de xay ra', 'bai 16', 'bai 29']
    },
    {
        id: 'g16_29_nikui',
        pattern: 'Vます にくい',
        variants: ['Vます + にくい'],
        politeOrSpoken: ['Vます にくいです'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai16', 'bai29'],
        level: 'N4',
        topic: 'frequency_degree',
        meaning: 'Khó làm V / Khó xảy ra V',
        quickNote: 'Tính chất khách quan gây khó khăn/bất tiện khi làm V • Chia như tính từ い (xuất hiện Bài 16 & ôn sâu Bài 29)',
        formation: [
            { label: 'Động từ', rule: 'Vます（bỏ ます）+ にくい' },
            { label: 'Chia thể', rule: 'Chia như tính từ い: にくくない / にくかった / にくくて / にくいので' }
        ],
        contexts: [
            '1) Đánh giá tính chất vật lý/khách quan khiến việc thực hiện hành động gặp bất tiện (cá nhiều xương khó ăn, chữ Hán phức tạp khó nhớ, đường hẹp khó lái xe).',
            '2) Chỉ hiện tượng khó diễn ra do điều kiện ngoại cảnh (trời nhiều mây đồ lâu khô かわきにくい).'
        ],
        examples: [
            { jp: '東京は 物価が 高すぎて、住みにくいです。', vn: 'Tokyo vật giá quá đắt đỏ nên khó sống.', highlight: '住みにくい' },
            { jp: '今日は くもりなので、洗濯物が かわきにくいです。', vn: 'Hôm nay trời nhiều mây nên đồ giặt khó khô.', highlight: 'かわきにくい' },
            { jp: 'この魚は ほねが 多くて、食べにくいです。', vn: 'Con cá này nhiều xương nên khó ăn.', highlight: '食べにくい' },
            { jp: 'この漢字は 複雑すぎて、覚えにくいです。', vn: 'Chữ Hán này quá phức tạp nên khó nhớ.', highlight: '覚えにくい' },
            { jp: 'この道は 狭くて、車も 多いので、運転しにくいです。', vn: 'Con đường này vừa hẹp vừa đông xe nên khó lái.', highlight: '運転しにくい' }
        ],
        compareGroup: null,
        compareBrief: '',
        searchKeywords: ['nikui', 'にくい', 'kho lam', 'kho xay ra', 'bai 16', 'bai 29']
    },

    // =========================================================================
    // BÀI 17 (6 mẫu)
    // =========================================================================
    {
        id: 'g17_ni_iku',
        pattern: 'Vます に 行く / 来る / 帰る',
        variants: ['Vます に 行く', 'Vます に 来る', 'Vます に 帰る', 'N（hành động）に 行く'],
        politeOrSpoken: ['Vます に 行きます / 来ます / 帰ります'],
        kind: 'variant_group',
        composedOf: [],
        lessons: ['bai17'],
        level: 'N5',
        topic: 'other',
        meaning: 'Đi / Đến / Về để làm V',
        quickNote: 'Chỉ MỤC ĐÍCH của hành động di chuyển (địa điểm đi với へ / に, mục đích đi với Vますに)',
        formation: [
            { label: 'Động từ', rule: '[Địa điểm] へ + Vます（bỏ ます）+ に + 行く / 来る / 帰る' },
            { label: 'Danh động từ', rule: 'N（買い物・散歩・勉強...）+ に + 行く / 来る / 帰る' }
        ],
        contexts: [
            'Diễn tả mục đích của việc đi đâu, đến đâu hay trở về đâu.',
            'Trợ từ に đánh dấu mục đích ngay sau gốc Vます (VD: 映画を見に行きます, 遊びに来てください).'
        ],
        examples: [
            { jp: 'ひまだったら、映画を 見に 行きませんか。', vn: 'Nếu rảnh, mình cùng đi xem phim nhé?', highlight: '見に 行き' },
            { jp: '週末、田舎へ 帰らないなら、私の家に 遊びに 来てください。', vn: 'Cuối tuần nếu không về quê thì hãy đến nhà tôi chơi nhé.', highlight: '遊びに 来て' },
            { jp: '今日は 暇なので、買い物に 行きます。', vn: 'Hôm nay rảnh nên tôi đi mua sắm.', highlight: '買い物に 行き' }
        ],
        compareGroup: 'C17',
        compareBrief: 'Chỉ mục đích đi liền với hành động di chuyển (đi / đến / về để làm V).',
        searchKeywords: ['ni iku', 'ni kuru', 'ni kaeru', 'に行く', 'に来る', 'muc dich di chuyen', 'di de lam', 'bai 17']
    },
    {
        id: 'g17_nagara',
        pattern: 'V1ます ながら V2',
        variants: ['V1ます + ながら + V2'],
        politeOrSpoken: ['V1ます ながら V2ます'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai17'],
        level: 'N5',
        topic: 'other',
        meaning: 'Vừa làm V1 vừa làm V2',
        quickNote: '2 hành động diễn ra ĐỒNG THỜI cùng 1 người • V2 là hành động chính, V1 là hành động phụ kèm theo',
        formation: [
            { label: 'Cấu trúc', rule: 'V1ます（bỏ ます）+ ながら + V2' }
        ],
        contexts: [
            'Diễn tả cùng một chủ thể thực hiện song song 2 hành động tại cùng một thời điểm.',
            'Hành động đặt sau (V2) luôn là hành động trọng tâm (VD: vừa nghe nhạc vừa học bài → 音楽を聞きながら勉強する).'
        ],
        examples: [
            { jp: '音楽を 聞きながら、勉強します。', vn: 'Tôi vừa nghe nhạc vừa học bài.', highlight: '聞きながら' },
            { jp: 'コーヒーを 飲みながら、友達と 話しました。', vn: 'Tôi vừa uống cà phê vừa nói chuyện với bạn.', highlight: '飲みながら' },
            { jp: 'アルバイトを しながら、大学に 通っています。', vn: 'Tôi vừa đi làm thêm vừa đi học đại học.', highlight: 'しながら' }
        ],
        compareGroup: null,
        compareBrief: '',
        searchKeywords: ['nagara', 'ながら', 'vua vua', 'dong thoi', 'bai 17']
    },
    {
        id: 'g17_tai',
        pattern: 'Vます たい',
        variants: ['Vます たい (muốn làm)', 'Vます たくない (không muốn làm)'],
        politeOrSpoken: ['Vます たいです', 'Vます たくないです'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai17'],
        level: 'N5',
        topic: 'comparison',
        meaning: 'Muốn làm V',
        quickNote: 'Mong muốn HÀNH ĐỘNG của bản thân (chia như tính từ い) • Khác Nがほしい (muốn sở hữu đồ vật)',
        formation: [
            { label: 'Động từ', rule: 'Vます（bỏ ます）+ たい' },
            { label: 'Chia thể', rule: 'Chia như tính từ い: たくない / たかった / たくなかった' },
            { label: 'Trợ từ', rule: 'Tân ngữ có thể dùng を hoặc chuyển sang が để nhấn mạnh (VD: 水が飲みたい)' }
        ],
        contexts: [
            'Diễn tả ước muốn thực hiện hành động của người nói (ngôi 1) hoặc hỏi trực tiếp người nghe (ngôi 2, tránh hỏi cấp trên một cách quá thẳng).',
            'Không dùng trực tiếp Vたい để khẳng định mong muốn của ngôi thứ 3 (khi nói người khác dùng ～たがっている hoặc ～たいと言っている).'
        ],
        examples: [
            { jp: 'お金が あったら、大きい 家を 買いたいです。', vn: 'Nếu có tiền, tôi muốn mua một ngôi nhà lớn.', highlight: '買いたい' },
            { jp: '仕事が 安定したら、結婚したいです。', vn: 'Sau khi công việc ổn định, tôi muốn kết hôn.', highlight: '結婚したい' },
            { jp: '本が 面白くなければ、読みたくないです。', vn: 'Nếu sách không hay thì tôi không muốn đọc.', highlight: '読みたくない' }
        ],
        compareGroup: 'C10',
        compareBrief: 'Đi với Vます — diễn tả muốn thực hiện hành động (chia như tính từ い).',
        searchKeywords: ['tai', 'takunai', 'たい', 'たくない', 'muon lam', 'mong muon', 'bai 17']
    },
    {
        id: 'g17_mashouka',
        pattern: 'Vましょうか',
        variants: ['Vましょうか (Đề nghị giúp đỡ / Rủ rê)'],
        politeOrSpoken: ['Vましょうか (cố định dạng lịch sự)'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai17'],
        level: 'N5',
        topic: 'advice_rule',
        meaning: 'Để tôi làm V giúp nhé? / Mình cùng làm V nhé?',
        quickNote: 'Chủ động ĐỀ NGHỊ giúp đỡ đối phương (người nói là chủ thể làm) hoặc rủ rê nhẹ nhàng',
        formation: [
            { label: 'Động từ', rule: 'Vます（đổi ます → ましょうか）' }
        ],
        contexts: [
            '1) Chủ động đề nghị làm giúp đối phương một việc gì đó (rửa ly giúp, xách hành lý giúp, phụ làm sushi).',
            '2) Rủ đối phương cùng làm một việc khi cả hai đã ngầm có ý định (mình nghỉ một chút nhé?).'
        ],
        examples: [
            { jp: 'すしを 作るなら、手伝いましょうか。', vn: 'Nếu bạn làm sushi thì để tôi phụ một tay nhé?', highlight: '手伝いましょうか' },
            { jp: 'コップを 洗いましょうか。', vn: 'Để tôi rửa cốc cho nhé?', highlight: '洗いましょうか' },
            { jp: '荷物を 持ちましょうか。', vn: 'Để tôi xách hành lý giúp bạn nhé?', highlight: '持ちましょうか' }
        ],
        compareGroup: null,
        compareBrief: '',
        searchKeywords: ['mashouka', 'ましょうか', 'de nghi giup do', 'giup nhe', 'bai 17']
    },
    {
        id: 'g17_nasai',
        pattern: 'Vます なさい',
        variants: ['Vます + なさい'],
        politeOrSpoken: ['Dùng từ trên xuống dưới (cha mẹ, thầy cô, đề thi)'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai17'],
        level: 'N5',
        topic: 'advice_rule',
        meaning: 'Hãy làm V (mệnh lệnh trên nói dưới)',
        quickNote: 'Mệnh lệnh mềm từ NGƯỜI TRÊN nói với NGƯỜI DƯỚI • TUYỆT ĐỐI không dùng với người lớn tuổi/cấp trên',
        formation: [
            { label: 'Động từ', rule: 'Vます（bỏ ます）+ なさい' }
        ],
        contexts: [
            'Cha mẹ nhắc nhở con cái, giáo viên chỉ thị học sinh hoặc dùng trong câu đề bài kiểm tra.',
            'Nhẹ hơn thể mệnh lệnh thô (Vろ / Vえ), nhưng vẫn mang tính áp đặt từ trên xuống nên không dùng để nhờ bạn bè ngang hàng hay cấp trên.'
        ],
        examples: [
            { jp: '早く 寝なさい。', vn: 'Đi ngủ sớm đi con.', highlight: '寝なさい' },
            { jp: '宿題を しなさい。', vn: 'Làm bài tập về nhà đi.', highlight: 'しなさい' },
            { jp: '正しい 答えを 選びなさい。', vn: 'Hãy chọn đáp án đúng.', highlight: '選びなさい' }
        ],
        compareGroup: 'C07',
        compareBrief: 'Mệnh lệnh mềm từ người trên nói với người dưới (cha mẹ/thầy cô/đề thi).',
        searchKeywords: ['nasai', 'なさい', 'menh lenh', 'tren noi duoi', 'bai 17']
    },
    {
        id: 'g17_hajimeru_tsuzukeru_owaru',
        pattern: 'Vます 始める / 続ける / 終わる',
        variants: ['Vます 始める (bắt đầu)', 'Vます 続ける (tiếp tục)', 'Vます 終わる (làm xong)'],
        politeOrSpoken: ['～始めます', '～続けます', '～終わります'],
        kind: 'variant_group',
        composedOf: [],
        lessons: ['bai17'],
        level: 'N5',
        topic: 'state_action',
        meaning: 'Bắt đầu / Tiếp tục / Làm xong V',
        quickNote: 'Bộ 3 hậu tố chỉ GIAI ĐOẠN HÀNH ĐỘNG gắn trực tiếp sau gốc Vます (bỏ ます)',
        formation: [
            { label: 'Bắt đầu', rule: 'Vます + 始める（はじめる・Nhóm 2）' },
            { label: 'Tiếp tục', rule: 'Vます + 続ける（つづける・Nhóm 2）' },
            { label: 'Kết thúc', rule: 'Vます + 終わる（おわる・Nhóm 1）' }
        ],
        contexts: [
            'Biểu thị thời điểm khởi đầu (始める), duy trì liên tục (続ける) hoặc hoàn tất trọn vẹn một quá trình/hành động có độ dài (終わる).',
            'Không dùng với các động từ tức thời không có quá trình kéo dài (như 死ぬ, 結婚する).'
        ],
        examples: [
            { jp: '急に 雨が 降り始めました。', vn: 'Trời đột nhiên bắt đầu đổ mưa.', highlight: '降り始めました' },
            { jp: '毎日 日本語を 勉強し続けています。', vn: 'Tôi vẫn đang tiếp tục học tiếng Nhật mỗi ngày.', highlight: '勉強し続けて' },
            { jp: 'この本を もう 読み終わりました。', vn: 'Tôi đã đọc xong cuốn sách này rồi.', highlight: '読み終わりました' }
        ],
        compareGroup: null,
        compareBrief: '',
        searchKeywords: ['hajimeru', 'owaru', 'tsuzukeru', 'はじめる', 'おわる', 'つづける', '始める', '終わる', '続ける', 'bat dau', 'tiep tuc', 'lam xong', 'bai 17']
    },

    // =========================================================================
    // BÀI 18 (5 mẫu)
    // =========================================================================
    {
        id: 'g18_te_iru',
        pattern: 'Vて いる',
        variants: ['Vて いる (KĐ)', 'Vて いない (PĐ)'],
        politeOrSpoken: ['Vて います / Vて いません', 'Vてる (văn nói)'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai18'],
        level: 'N5',
        topic: 'state_action',
        meaning: 'Đang làm V / Thói quen lặp lại',
        quickNote: 'Hành động ĐANG DIỄN RA tại thời điểm nói hoặc thói quen lặp lại • Khác V自ている trạng thái kết quả (Bài 27)',
        formation: [
            { label: 'Động từ', rule: 'Vて + いる（います）' }
        ],
        contexts: [
            '1) Hành động đang tiếp diễn ngay tại thời điểm nói (đang ăn, đang chờ bạn, đang tìm đồ).',
            '2) Thói quen, nghề nghiệp, tình trạng sinh sống lặp đi lặp lại trong thời gian dài (mỗi ngày đều tập thể dục, đang sống ở Nhật).',
            'Phân biệt với Bài 27: Khi đi với tự động từ tức thời (開く, 壊れる, 割れる), V自ている mang nghĩa trạng thái kết quả đang hiện hữu.'
        ],
        examples: [
            { jp: '友達を 待っているんです。', vn: 'Tôi đang chờ bạn.', highlight: '待っている' },
            { jp: '毎日 練習していますから、日本語が 少し 話せるようになりました。', vn: 'Vì luyện tập mỗi ngày nên tôi đã có thể nói một chút tiếng Nhật.', highlight: '練習しています' },
            { jp: '私は ジャズしか 聞いていません。', vn: 'Tôi chỉ nghe mỗi nhạc jazz thôi.', highlight: '聞いていません' }
        ],
        compareGroup: 'C04',
        compareBrief: 'Hành động đang diễn ra ngay lúc nói hoặc thói quen/tình trạng kéo dài.',
        searchKeywords: ['teiru', 'teimasu', 'ている', 'ています', 'dang lam', 'thoi quen', 'bai 18']
    },
    {
        id: 'g18_te_kudasai',
        pattern: 'Vて ください',
        variants: ['Vて ください', 'Mềm hơn: Vて くれませんか / ～ませんか'],
        politeOrSpoken: ['Vて (thân mật)', 'Vて ください (lịch sự)'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai18'],
        level: 'N5',
        topic: 'advice_rule',
        meaning: 'Hãy làm V / Xin vui lòng làm V',
        quickNote: 'Yêu cầu, chỉ dẫn hoặc mời mọc lịch sự • Khi nhờ cấp trên nên dùng dạng mềm hơn như Vていただけませんか',
        formation: [
            { label: 'Động từ', rule: 'Vて + ください' }
        ],
        contexts: [
            'Dùng để yêu cầu đối phương thực hiện một việc, hướng dẫn/chỉ thị lịch sự hoặc mời mọc (hãy ăn thử đi, hãy ghé nhà tôi chơi).',
            'Với người trên hoặc việc nhờ vả khó, dùng Vてくださいませんか / Vていただけませんか (hoặc mở đầu bằng ～んですが、) sẽ lịch sự và mềm mại hơn.'
        ],
        examples: [
            { jp: '何か 質問が あったら、手を あげてください。', vn: 'Nếu có câu hỏi gì thì hãy giơ tay lên nhé.', highlight: 'あげてください' },
            { jp: 'よく 聞こえませんから、もう一度 大きい 声で 話してください。', vn: 'Tôi nghe không rõ nên xin hãy nói to lại một lần nữa.', highlight: '話してください' },
            { jp: 'これは 私が 作った ケーキです。食べてみてください。', vn: 'Đây là bánh tôi làm. Bạn hãy ăn thử đi.', highlight: '食べてみてください' }
        ],
        compareGroup: 'C07',
        compareBrief: 'Yêu cầu / chỉ dẫn / mời mọc lịch sự ở mức trung bình.',
        searchKeywords: ['tekudasai', 'てください', 'hay lam', 'yeu cau', 'bai 18']
    },
    {
        id: 'g18_naide_kudasai',
        pattern: 'Vない でください',
        variants: ['Vない + でください'],
        politeOrSpoken: ['Vない で (thân mật)', 'Vない でください (lịch sự)'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai18'],
        level: 'N5',
        topic: 'advice_rule',
        meaning: 'Xin đừng làm V',
        quickNote: 'Yêu cầu đối phương KHÔNG làm gì • Nhẹ nhàng, lịch sự hơn cấm đoán quy tắc (Vてはいけない)',
        formation: [
            { label: 'Động từ', rule: 'Vない + でください' }
        ],
        contexts: [
            'Yêu cầu lịch sự hoặc dặn dò ai đó đừng làm một hành động cụ thể.',
            'Khác với Vてはいけない (nêu luật lệ/cấm đoán khách quan), Vないでください mang sắc thái nhắc nhở, đề nghị cá nhân mềm hơn.'
        ],
        examples: [
            { jp: 'くつのまま（で）部屋に 入らないでください。', vn: 'Xin đừng đi nguyên giày vào phòng.', highlight: '入らないでください' },
            { jp: 'ここで 写真を 撮らないでください。', vn: 'Xin đừng chụp ảnh ở đây.', highlight: '撮らないでください' },
            { jp: '無理を しないでくださいね。', vn: 'Đừng cố quá sức nhé.', highlight: 'しないでください' }
        ],
        compareGroup: 'C07',
        compareBrief: 'Đề nghị lịch sự "xin đừng làm..." — mềm hơn cấm đoán Vてはいけない.',
        searchKeywords: ['naidekudasai', 'ないでください', 'xin dung', 'dung lam', 'bai 18']
    },
    {
        id: 'g18_te_kara',
        pattern: 'V1て から、V2',
        variants: ['V1て + から、V2'],
        politeOrSpoken: ['V1て から、V2ます'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai18'],
        level: 'N5',
        topic: 'time_sequence',
        meaning: 'Sau khi làm xong V1 thì làm V2',
        quickNote: 'Trình tự LIỀN MẠCH, hay dùng cho sinh hoạt hằng ngày / mốc khởi điểm • Khác Vたら (hẹn trước/tương lai) & Vた後で (không cần liền mạch)',
        formation: [
            { label: 'Động từ', rule: 'V1て + から、V2' }
        ],
        contexts: [
            'Nhấn mạnh hành động V1 phải hoàn tất trước rồi mới tiến hành V2 nối tiếp ngay sau đó; rất hay dùng cho lịch sinh hoạt hằng ngày.',
            'Cũng dùng để chỉ mốc thời điểm biến đổi (VD: từ sau khi vào công ty / từ sau khi sống một mình thì...).',
            'Trong một câu chỉ dùng tối đa 1 lần てから (không lặp liên tiếp nhiều てから).'
        ],
        examples: [
            { jp: '手を 洗ってから、ご飯を 食べます。', vn: 'Sau khi rửa tay xong thì tôi ăn cơm.', highlight: '洗ってから' },
            { jp: '私は 一人暮らしを 始めてから、自分で 料理を 作るようになりました。', vn: 'Từ sau khi bắt đầu sống một mình, tôi đã tự nấu ăn.', highlight: '始めてから' },
            { jp: '4か月ぐらい 日本語を 勉強してから、漢字が 書けるようになりました。', vn: 'Sau khi học tiếng Nhật khoảng 4 tháng, tôi đã viết được chữ Hán.', highlight: '勉強してから' }
        ],
        compareGroup: 'C03',
        compareBrief: 'Trình tự liền mạch (sinh hoạt hằng ngày) hoặc mốc thời điểm "từ sau khi V1".',
        searchKeywords: ['tekara', 'てから', 'sau khi', 'trinh tu', 'bai 18']
    },
    {
        id: 'g18_douyatte',
        pattern: 'どうやって ～',
        variants: ['どうやって + V か'],
        politeOrSpoken: ['どうやって ～ますか'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai18'],
        level: 'N5',
        topic: 'other',
        meaning: 'Làm bằng cách nào? / Như thế nào?',
        quickNote: 'Hỏi PHƯƠNG THỨC, cách làm cụ thể (VD: cách đi, cách sử dụng máy, cách nấu)',
        formation: [
            { label: 'Cấu trúc', rule: 'どうやって + V（thể lịch sự / んですか）' }
        ],
        contexts: [
            'Dùng khi muốn hỏi phương pháp, quy trình hoặc cách thức đi lại để thực hiện một việc.',
            'Khác với どうですか (hỏi cảm tưởng/đánh giá), どうやって luôn hỏi về cách làm (How).'
        ],
        examples: [
            { jp: 'この機械は どうやって 使いますか。', vn: 'Chiếc máy này sử dụng bằng cách nào vậy?', highlight: 'どうやって' },
            { jp: '駅まで どうやって 行きますか。', vn: 'Đi đến nhà ga bằng cách nào vậy?', highlight: 'どうやって' },
            { jp: 'この漢字は どうやって 読みますか。', vn: 'Chữ Hán này đọc như thế nào vậy?', highlight: 'どうやって' }
        ],
        compareGroup: null,
        compareBrief: '',
        searchKeywords: ['douyatte', 'どうやって', 'cach nao', 'bang cach nao', 'how', 'bai 18']
    },

    // =========================================================================
    // BÀI 19 (4 mẫu — gộp biến thể & dạng Aい/Aな/N theo vở ghi chi tiết)
    // =========================================================================
    {
        id: 'g19_temo_ii',
        pattern: 'Vて もいい / Vて もかまわない',
        variants: ['Vて もいい', 'Vて もかまわない (lịch sự hơn)', 'Vて もいいですか (xin phép)', 'Aい-くてもいい / Aな・Nでもいい'],
        politeOrSpoken: ['Vてもいいです / Vてもかまいません', 'Vてもいい？ (thân mật)'],
        kind: 'variant_group',
        composedOf: [],
        lessons: ['bai19'],
        level: 'N5',
        topic: 'advice_rule',
        meaning: 'Làm V cũng được (Cho phép & Xin phép)',
        quickNote: 'Cho phép / Xin phép • Trả lời đồng ý: ええ、いいです / はい、どうぞ • Từ chối lịch sự: すみません、ちょっと…',
        formation: [
            { label: 'Động từ', rule: 'Vて + もいい / もかまわない' },
            { label: 'Tính từ い', rule: 'Aい-くてもいい (VD: 部屋は狭くてもいいです)' },
            { label: 'Aな / Danh từ', rule: 'Aな・N + でもいい (VD: 大変でもいいです)' }
        ],
        contexts: [
            '1) Cho phép người khác làm điều gì đó (～てもいいです / ～てもかまいません: không vấn đề gì).',
            '2) Xin phép cho bản thân làm (～てもいいですか). Khi từ chối lời xin phép của người khác, thường nói mềm là すみません、ちょっと… thay vì nói thẳng いいえ、いけません (trừ quy định cấm rõ ràng).',
            '3) Với tính từ & danh từ: biểu thị sự nhượng bộ / chấp nhận điều kiện (chật cũng được, vất vả cũng được).'
        ],
        examples: [
            { jp: 'ここに 座ってもいいです。', vn: 'Bạn ngồi ở đây cũng được.', highlight: '座ってもいい' },
            { jp: '辞書を 借りてもいいですか。… はい、どうぞ。', vn: 'Tôi mượn từ điển có được không? … Vâng, xin mời.', highlight: '借りてもいいですか' },
            { jp: 'ここに 荷物を 置いてもかまいません。', vn: 'Bạn đặt hành lý ở đây cũng không sao.', highlight: '置いてもかまいません' },
            { jp: '部屋は 狭くてもいいです。', vn: 'Phòng chật một chút cũng được.', highlight: '狭くてもいい' },
            { jp: '仕事は 大変でもいいです。', vn: 'Công việc vất vả cũng được.', highlight: '大変でもいい' }
        ],
        compareGroup: 'C07',
        compareBrief: 'Xin phép & cho phép ("làm... cũng được / không sao"); mở rộng được cho Aい/Aな/N.',
        searchKeywords: ['temoii', 'temokamawanai', 'てもいい', 'てもかまいません', 'xin phep', 'cho phep', 'cung duoc', 'bai 19']
    },
    {
        id: 'g19_tewa_ikenai',
        pattern: 'Vて はいけない / Vて はだめ',
        variants: ['Vて はいけない', 'Vて はだめ (thân mật hơn)', 'Aい-くてはいけない / Aな・Nではいけない・だめ'],
        politeOrSpoken: ['Vてはいけません / Vてはだめです', 'Vちゃだめ (văn nói)'],
        kind: 'variant_group',
        composedOf: [],
        lessons: ['bai19'],
        level: 'N5',
        topic: 'advice_rule',
        meaning: 'Không được làm V (Cấm đoán)',
        quickNote: 'Cấm đoán theo QUY TẮC / LUẬT LỆ (mạnh hơn Vないでください) • Đừng nhầm với Vなくてもいい (không cần phải)',
        formation: [
            { label: 'Động từ', rule: 'Vて + はいけない / はだめ' },
            { label: 'Tính từ い', rule: 'Aい-くてはいけない / くてはだめ (VD: 短くてはいけない)' },
            { label: 'Aな / Danh từ', rule: 'Aな・N + ではいけない / ではだめ' }
        ],
        contexts: [
            'Diễn tả điều bị cấm theo quy định chung, nội quy nơi công cộng hoặc đạo đức (không được chụp ảnh trong thư viện, không được vừa ăn vừa nói).',
            'てはだめ sắc thái trực diện, đời thường hơn てはいけない.',
            'Với tính từ/danh từ: nêu tiêu chuẩn không được phép mắc phải (phòng học không được bẩn, bài văn không được ngắn).'
        ],
        examples: [
            { jp: '図書館で 写真を 撮ってはいけません。', vn: 'Không được chụp ảnh trong thư viện.', highlight: '撮ってはいけません' },
            { jp: '食べ物を 口に 入れたまま、話してはだめです。', vn: 'Không được vừa ngậm thức ăn trong miệng vừa nói chuyện.', highlight: '話してはだめ' },
            { jp: '作文は、短くてはいけません。', vn: 'Bài văn thì không được ngắn.', highlight: '短くてはいけません' },
            { jp: '教室は 汚くてはいけません。', vn: 'Phòng học thì không được bẩn.', highlight: '汚くてはいけません' }
        ],
        compareGroup: 'C07',
        compareBrief: 'Cấm đoán quy tắc/nội quy ("không được phép..."); mạnh hơn Vないでください.',
        searchKeywords: ['tewaikenai', 'tewadame', 'てはいけない', 'てはいけません', 'てはだめ', 'cam doan', 'khong duoc', 'bai 19']
    },
    {
        id: 'g19_nakereba_naranai',
        pattern: 'Vなければ ならない / Vないと いけない',
        variants: ['Vなければ ならない', 'Vないと いけない (đời thường hơn)', 'Aい-くなければ / Aな・Nで(は)なければならない'],
        politeOrSpoken: ['Vなければなりません / Vないといけません', 'Vなきゃ / Vなくちゃ (văn nói)'],
        kind: 'variant_group',
        composedOf: [],
        lessons: ['bai19'],
        level: 'N5',
        topic: 'advice_rule',
        meaning: 'Phải làm V (Nghĩa vụ / Bắt buộc)',
        quickNote: 'Bắt buộc phải tuân thủ theo quy định hoặc hoàn cảnh • なければならない trang trọng hơn ないといけない',
        formation: [
            { label: 'Động từ', rule: 'Vない（bỏ い）+ ければならない / Vない + といけない' },
            { label: 'Tính từ い', rule: 'Aい-くなければならない' },
            { label: 'Aな / Danh từ', rule: 'Aな・N + で（は）なければならない' }
        ],
        contexts: [
            'Diễn tả nghĩa vụ, quy định bắt buộc phải tuân thủ (tuân thủ nội quy công ty, mặc đồng phục, trả sách đúng hạn).',
            'なければならない mang tính khách quan, chuẩn mực; ないといけない mang cảm giác cá nhân cần phải làm ngay trong giao tiếp hằng ngày.'
        ],
        examples: [
            { jp: '会社員は、会社の ルールを 守らなければなりません。', vn: 'Nhân viên công ty phải tuân thủ nội quy của công ty.', highlight: '守らなければなりません' },
            { jp: '制服を 着なければなりません。', vn: 'Phải mặc đồng phục.', highlight: '着なければなりません' },
            { jp: 'この本は 明日 先生に 返さなければならないから、今晩 読んでしまいます。', vn: 'Cuốn sách này ngày mai phải trả thầy nên tối nay tôi sẽ đọc cho xong.', highlight: '返さなければならない' },
            { jp: '子供でなければ、お金を 払わなければなりません。', vn: 'Nếu không phải trẻ em thì phải trả tiền.', highlight: '払わなければなりません' }
        ],
        compareGroup: 'C07',
        compareBrief: 'Nghĩa vụ bắt buộc phải làm theo quy định / hoàn cảnh.',
        searchKeywords: ['nakerebanaranai', 'naitoikenai', 'なければならない', 'ないといけない', 'phai lam', 'nghia vu', 'bat buoc', 'bai 19']
    },
    {
        id: 'g19_nakutemo_ii',
        pattern: 'Vなくても いい',
        variants: ['Vない（bỏ い）+ くてもいい'],
        politeOrSpoken: ['Vなくてもいいです / Vなくてもかまいません'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai19'],
        level: 'N5',
        topic: 'advice_rule',
        meaning: 'Không cần phải làm V',
        quickNote: 'MIỄN TRỪ nghĩa vụ (làm cũng được, không làm cũng không sao) • Khác hoàn toàn với cấm đoán Vてはいけない',
        formation: [
            { label: 'Động từ', rule: 'Vない（bỏ い）+ くてもいい' }
        ],
        contexts: [
            'Dùng để trả lời phủ định cho câu hỏi nghĩa vụ (～なければなりませんか → いいえ、～なくてもいいです) hoặc cho biết điều gì đó không cần thiết phải làm.',
            'Tránh nhầm lẫn rất hay gặp: Vなくてもいい = "không cần làm" (tự do chọn), còn Vてはいけない = "cấm không được làm".'
        ],
        examples: [
            { jp: '暑くなかったら、クーラーを つけなくてもいいです。', vn: 'Nếu không nóng thì không cần bật máy lạnh đâu.', highlight: 'つけなくてもいい' },
            { jp: '明日は 休みですから、早く 起きなくてもいいです。', vn: 'Ngày mai là ngày nghỉ nên không cần phải dậy sớm.', highlight: '起きなくてもいい' }
        ],
        compareGroup: 'C07',
        compareBrief: 'Miễn trừ nghĩa vụ ("không cần phải làm..."); tránh nhầm với cấm Vてはいけない.',
        searchKeywords: ['nakutemoii', 'なくてもいい', 'khong can phai', 'mien tru', 'bai 19']
    },

    // =========================================================================
    // BÀI 20 (1 mẫu tổng hợp trọng tâm)
    // =========================================================================
    {
        id: 'g20_futsuukei',
        pattern: 'Thể ngắn (普通形)',
        variants: ['Vる / Vない / Vた / Vなかった', 'Aい / Aいくない / Aいかった', 'Aな・N だ / ではない / だった / ではなかった'],
        politeOrSpoken: ['Chuyển đổi từ Thể lịch sự (丁寧形) → Thể ngắn (普通形)'],
        kind: 'variant_group',
        composedOf: [],
        lessons: ['bai20'],
        level: 'N5',
        topic: 'other',
        meaning: 'Bảng chuẩn chuyển Thể lịch sự → Thể ngắn (Plain Form)',
        quickNote: 'Nền tảng bắt buộc cho hầu hết ngữ pháp từ Bài 21–29 (と思う, と言う, んだ, ので, なら, Mệnh đề bổ ngữ...)',
        formation: [
            { label: 'Động từ (V)', rule: 'Vます → Vる ｜ Vません → Vない ｜ Vました → Vた ｜ Vませんでした → Vなかった' },
            { label: 'Tính từ い (Aい)', rule: 'Aいです → Aい ｜ Aくないです → Aくない ｜ Aかったです → Aかった ｜ Aくなかったです → Aくなかった' },
            { label: 'Aな / Danh từ (N)', rule: 'です → だ ｜ ではありません → ではない ｜ でした → だった ｜ ではありませんでした → ではなかった' },
            { label: 'Mẫu bổ sung', rule: 'Vたいです → Vたい ｜ Vてください → Vて ｜ Vています → Vている ｜ Vていません → Vていない ｜ Vてもいいです → Vてもいい ｜ Vてはいけません → Vてはいけない' }
        ],
        contexts: [
            'Dùng trong giao tiếp thân mật với bạn bè, người nhà, người nhỏ tuổi hơn, trong nhật ký và văn viết báo chí.',
            'Là thành phần đứng trước hầu hết các cấu trúc trung-sơ cấp: と思う, と言う, んです, ので, なら, と, かもしれない, Mệnh đề bổ ngữ...',
            'Lưu ý quan trọng khi nối: với んだ / ので thì だ của Aな/N đổi thành な; với なら / かどうか thì bỏ だ.'
        ],
        examples: [
            { jp: 'このままずっと 君と 一緒に いたい。', vn: 'Tôi muốn cứ thế này mãi bên cậu.', highlight: 'いたい' },
            { jp: 'あっ、電気が 点いているよ。', vn: 'Á, đèn đang bật kìa.', highlight: '点いている' },
            { jp: '彼女に 会ったら、「あなたのことが 好きだ」と 言います。', vn: 'Nếu gặp cô ấy, tôi sẽ nói "Anh thích em".', highlight: '好きだ' }
        ],
        compareGroup: null,
        compareBrief: '',
        searchKeywords: ['futsuukei', 'the ngan', 'plain form', 'ふつうけい', '普通形', 'chia the ngan', 'bai 20']
    },

    // =========================================================================
    // BÀI 21 (10 mẫu — gồm 1 cụm lồng ghép)
    // =========================================================================
    {
        id: 'g21_to_omou',
        pattern: '【普通形】と 思う',
        variants: ['【普通形】と 思う'],
        politeOrSpoken: ['【普通形】と 思います'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai21'],
        level: 'N5',
        topic: 'opinion_quote',
        meaning: 'Tôi nghĩ rằng... / Tôi cho rằng...',
        quickNote: 'Ý kiến hoặc phỏng đoán của NGƯỜI NÓI (ngôi 1) • Nếu là suy nghĩ của ngôi 3 phải dùng ～と思っている',
        formation: [
            { label: 'Cấu trúc', rule: '【普通形】（Vる・Vない・Vた・Aい・Aな/Nだ）+ と + 思う' },
            { label: 'Phủ định mềm', rule: 'Thường đặt phủ định bên trong mệnh đề: 雨が降らないと思う (Tôi nghĩ trời không mưa)' }
        ],
        contexts: [
            '1) Đưa ra phỏng đoán về một việc chưa chắc chắn (tối nay chắc trời mưa, báo cáo ngày kia xong).',
            '2) Bày tỏ ý kiến, nhận xét cá nhân của bản thân một cách khiêm tốn, mềm mại hơn là khẳng định thẳng.',
            'Lưu ý: Aな và N bắt buộc giữ だ trước と思う (VD: 便利だと思います).'
        ],
        examples: [
            { jp: '今晩 雨が 降ると 思います。', vn: 'Tôi nghĩ tối nay trời sẽ mưa.', highlight: '降ると 思います' },
            { jp: '日本語は 難しいが、面白いと 思います。', vn: 'Tôi nghĩ tiếng Nhật tuy khó nhưng thú vị.', highlight: '面白いと 思います' },
            { jp: 'あさって レポートが できると 思います。', vn: 'Tôi nghĩ ngày kia báo cáo sẽ xong.', highlight: 'できると 思います' }
        ],
        compareGroup: 'C09',
        compareBrief: 'Suy nghĩ / phỏng đoán của bản thân người nói (ngôi thứ nhất).',
        searchKeywords: ['toomou', 'to omoimasu', 'と思う', 'と思います', 'toi nghi', 'du doan', 'bai 21']
    },
    {
        id: 'g21_to_omotteiru',
        pattern: '【普通形】と 思っている',
        variants: ['【普通形】と 思っている'],
        politeOrSpoken: ['【普通形】と 思っています'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai21'],
        level: 'N5',
        topic: 'opinion_quote',
        meaning: 'Ai đó nghĩ rằng / Tôi luôn nghĩ rằng...',
        quickNote: 'Bắt buộc dùng cho NGÔI THỨ 3 hoặc quan điểm bản thân đã suy nghĩ lâu dài (khác ～と思う tức thời ngôi 1)',
        formation: [
            { label: 'Cấu trúc', rule: 'Aは + 【普通形】+ と + 思っている' }
        ],
        contexts: [
            '1) Diễn tả suy nghĩ của ngôi thứ 3 (VD: anh ấy nghĩ rằng..., mẹ tôi nghĩ rằng...) — ngôi thứ 3 không dùng ～と思う mà dùng ～と思っている.',
            '2) Diễn tả một quan điểm, dự định mà chính bản thân người nói đã ấp ủ từ lâu cho đến hiện tại.'
        ],
        examples: [
            { jp: '父は 日本の車は 丈夫だと 思っています。', vn: 'Bố tôi nghĩ rằng xe hơi Nhật Bản rất bền.', highlight: '丈夫だと 思っています' },
            { jp: '将来、日本へ 留学したいと 思っています。', vn: 'Tôi vẫn luôn nghĩ rằng tương lai muốn đi du học Nhật Bản.', highlight: '留学したいと 思っています' }
        ],
        compareGroup: 'C09',
        compareBrief: 'Suy nghĩ của ngôi thứ 3 hoặc quan điểm ấp ủ kéo dài của người nói.',
        searchKeywords: ['toomotteiru', 'to omotteimasu', 'と思っている', 'と思っています', 'ai do nghi', 'bai 21']
    },
    {
        id: 'g21_nitsuite_dou_omou',
        pattern: 'Nについて どう 思う',
        variants: ['Nについて どう 思いますか'],
        politeOrSpoken: ['Nについて どう 思いますか'],
        kind: 'compound',
        composedOf: ['g21_to_omou'],
        lessons: ['bai21'],
        level: 'N5',
        topic: 'opinion_quote',
        meaning: 'Bạn nghĩ thế nào về N?',
        quickNote: 'Cụm lồng ghép (～について + どう思う) để hỏi quan điểm / đánh giá về một chủ đề cụ thể',
        formation: [
            { label: 'Câu hỏi', rule: 'N（chủ đề）+ について + どう + 思いますか' },
            { label: 'Trả lời', rule: '【普通形】+ と + 思います' }
        ],
        contexts: [
            'Dùng để đặt câu hỏi trực tiếp xin ý kiến, cảm nhận của đối phương về một vấn đề, sự vật, quốc gia hay ngôn ngữ.',
            'Trợ từ について ("về vấn đề...") khoanh vùng rõ chủ đề cần đánh giá.'
        ],
        examples: [
            { jp: '日本語について どう 思いますか。… 難しいが、面白いと 思います。', vn: 'Bạn nghĩ thế nào về tiếng Nhật? … Tôi nghĩ tuy khó nhưng thú vị.', highlight: 'について どう 思いますか' },
            { jp: '日本の生活について どう 思いますか。', vn: 'Bạn nghĩ thế nào về cuộc sống ở Nhật Bản?', highlight: 'について どう 思いますか' }
        ],
        compareGroup: 'C09',
        compareBrief: 'Cụm hỏi quan điểm của đối phương về một chủ đề N.',
        searchKeywords: ['nitsuite dou omou', 'についてどう思いますか', 'nghi the nao ve', 'hoi y kien', 'bai 21']
    },
    {
        id: 'g21_to_iu',
        pattern: '【普通形】と 言う',
        variants: ['【普通形】と 言った (tường thuật gián tiếp)', '「…」と 言う (trích dẫn trực tiếp)', '何と言いましたか'],
        politeOrSpoken: ['【普通形】と 言いました / 言っています'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai21'],
        level: 'N5',
        topic: 'opinion_quote',
        meaning: 'Nói rằng... (Trích dẫn lời nói)',
        quickNote: 'Tường thuật lại lời ai đó đã nói (gián tiếp dùng Thể ngắn + と; trực tiếp đặt nguyên văn trong ngoặc 「」)',
        formation: [
            { label: 'Gián tiếp', rule: 'Aは + 【普通形】+ と + 言った（言いました）' },
            { label: 'Trực tiếp', rule: 'Aは + 「nguyên văn」+ と + 言う（言います）' },
            { label: 'Câu hỏi', rule: 'Aは + 何と + 言いましたか (A đã nói gì vậy?)' }
        ],
        contexts: [
            'Dùng để thuật lại nội dung lời nói của một người khác hoặc trích dẫn câu cửa miệng theo văn hóa (VD: khi về nhà nói "Tadaima").',
            'Với trích dẫn gián tiếp, vế trong phải đổi về Thể ngắn (Aな/N giữ だ trước と言う).'
        ],
        examples: [
            { jp: 'マイさんは その映画を 見たと 言いました。', vn: 'Chị Mai nói rằng đã xem bộ phim đó rồi.', highlight: '見たと 言いました' },
            { jp: '昨日 マイさんは 何と 言いましたか。… 来週 大阪へ 行くと 言いました。', vn: 'Hôm qua chị Mai nói gì vậy? … Chị ấy nói tuần sau sẽ đi Osaka.', highlight: '何と 言いましたか / 行くと 言いました' },
            { jp: '家へ 帰った時、日本人は「ただいま」と 言います。', vn: 'Khi về đến nhà, người Nhật nói "Tôi đã về".', highlight: 'と 言います' }
        ],
        compareGroup: 'C09',
        compareBrief: 'Trích dẫn trực tiếp / gián tiếp lời nói của ai đó.',
        searchKeywords: ['toiu', 'toiimashita', 'と言う', 'と言いました', 'noi rang', 'trich dan', 'bai 21']
    },
    {
        id: 'g21_nvt_ka_wakaranai',
        pattern: '[NVT] ～か、分からない',
        variants: ['[NVT] + 【普通形・bỏ だ】か、分からない / 知っている / 教える'],
        politeOrSpoken: ['[NVT] ～か、分かりません'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai21'],
        level: 'N5',
        topic: 'opinion_quote',
        meaning: 'Không biết [ai / ở đâu / cái gì / khi nào]...',
        quickNote: 'Câu hỏi lồng CÓ nghi vấn từ (だれ・なに・どこ・いつ...) • Aな/N BỎ だ trước か (khác ～かどうか Yes/No)',
        formation: [
            { label: 'V / Aい', rule: '[NVT] + Vふ / Aい + か、分からない' },
            { label: 'Aな / N', rule: '[NVT] + Aな / N（bỏ だ）+ か、分からない' }
        ],
        contexts: [
            'Biến một câu hỏi có từ để hỏi thành một vế tân ngữ đứng trước các động từ nhận thức như 分からない (không biết), 知らない, 教えて (hãy chỉ cho tôi).',
            'Tuyệt đối bỏ だ sau danh từ và tính từ な trước か (VD: だれか分かりません, KHÔNG nói だれだか).'
        ],
        examples: [
            { jp: 'あの人は だれか 分かりません。', vn: 'Tôi không biết người kia là ai.', highlight: 'だれか 分かりません' },
            { jp: 'ランさんの 電話番号は 何番か 分かりません。', vn: 'Tôi không biết số điện thoại của chị Lan là số mấy.', highlight: '何番か 分かりません' },
            { jp: '山田さんは どこか 分かりません。', vn: 'Tôi không biết anh Yamada đang ở đâu.', highlight: 'どこか 分かりません' }
        ],
        compareGroup: null,
        compareBrief: '',
        searchKeywords: ['ka wakaranai', 'か分かりません', 'か分からない', 'cau hoi long', 'khong biet ai o dau', 'bai 21']
    },
    {
        id: 'g21_kadouka_wakaranai',
        pattern: '～かどうか / ～か～か、分からない',
        variants: ['【普通形・bỏ だ】かどうか', '【KĐ】か【PĐ】か'],
        politeOrSpoken: ['～かどうか、分かりません / 聞いてみます'],
        kind: 'variant_group',
        composedOf: [],
        lessons: ['bai21'],
        level: 'N5',
        topic: 'opinion_quote',
        meaning: 'Không biết có... hay không',
        quickNote: 'Câu hỏi lồng Yes/No (KHÔNG có nghi vấn từ) • Aな/N BỎ だ trước かどうか',
        formation: [
            { label: 'Dạng chuẩn', rule: '【普通形・bỏ だ】+ かどうか + 分からない / 聞く / 調べる' },
            { label: 'Dạng lặp KĐ–PĐ', rule: '【Khẳng định】か + 【Phủ định】か + 分からない (VD: あるかないか)' }
        ],
        contexts: [
            'Dùng để lồng một câu hỏi Có/Không (Yes/No) vào trong câu chính (không biết có hay không, hỏi thử xem đúng hay không, thử xem có hợp cỡ hay không).',
            'Rất hay kết hợp với các động từ kiểm chứng: 分からない, 聞いてみる, 調べてみる, 履いてみる.'
        ],
        examples: [
            { jp: '明日 試験が あるか ないか 分かりません。', vn: 'Tôi không biết ngày mai có bài kiểm tra hay không.', highlight: 'あるか ないか 分かりません' },
            { jp: 'その話は 本当かどうか 分かりません。', vn: 'Tôi không biết câu chuyện đó có thật hay không.', highlight: '本当かどうか 分かりません' },
            { jp: 'この答えは 正しいかどうか、先生に 聞いてみましょう。', vn: 'Hãy thử hỏi thầy xem đáp án này có đúng hay không nhé.', highlight: '正しいかどうか' },
            { jp: 'サイズが 合うかどうか、履いてみてもいいですか。', vn: 'Tôi đi thử xem có vừa cỡ hay không được không?', highlight: '合うかどうか' }
        ],
        compareGroup: null,
        compareBrief: '',
        searchKeywords: ['kadouka', 'ka douka', 'かどうか', 'co hay khong', 'cau hoi long', 'bai 21']
    },
    {
        id: 'g21_vru_kotogaaru',
        pattern: 'Vる ことがある',
        variants: ['Vる + ことがある'],
        politeOrSpoken: ['Vる ことがあります'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai21'],
        level: 'N5',
        topic: 'frequency_degree',
        meaning: 'Thỉnh thoảng có làm V',
        quickNote: 'Chia Vる = TẦN SUẤT thỉnh thoảng (hay đi với ときどき / たまに) • Khác Vたことがある (kinh nghiệm đã từng)',
        formation: [
            { label: 'Động từ', rule: 'Vる（thể từ điển）+ ことがある' }
        ],
        contexts: [
            'Diễn tả một hành động không xảy ra thường xuyên nhưng thỉnh thoảng vẫn có xảy ra.',
            'Rất hay đi kèm phó từ chỉ tần suất thấp như ときどき (thỉnh thoảng), たまに (đôi khi).'
        ],
        examples: [
            { jp: 'ときどき 友達と 外食する ことがあります。', vn: 'Thỉnh thoảng tôi có đi ăn ngoài với bạn bè.', highlight: '外食する ことがあります' },
            { jp: 'ときどき 授業に 遅れる ことがあります。', vn: 'Thỉnh thoảng tôi có bị trễ giờ học.', highlight: '遅れる ことがあります' },
            { jp: '学生の時、ときどき アルバイトを する ことがありました。', vn: 'Hồi sinh viên, thỉnh thoảng tôi có đi làm thêm.', highlight: 'する ことがありました' }
        ],
        compareGroup: 'C08',
        compareBrief: 'Vる + ことがある: tần suất "thỉnh thoảng có làm".',
        searchKeywords: ['kotogaaru', 'vru kotogaaru', 'ことがある', 'ことがあります', 'thinh thoang co', 'bai 21']
    },
    {
        id: 'g21_vnai_kotogaaru',
        pattern: 'Vない ことがある',
        variants: ['Vない + ことがある'],
        politeOrSpoken: ['Vない ことがあります'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai21'],
        level: 'N5',
        topic: 'frequency_degree',
        meaning: 'Thỉnh thoảng không làm V',
        quickNote: 'Chia Vない + ことがある = TẦN SUẤT thỉnh thoảng bỏ qua việc gì (khác Vたことがない = chưa từng)',
        formation: [
            { label: 'Động từ', rule: 'Vない + ことがある（ことがあります）' }
        ],
        contexts: [
            'Diễn tả một việc bình thường vẫn làm nhưng thỉnh thoảng lại không làm (bỏ bữa sáng, không làm bài tập).',
            'Lưu ý vị trí phủ định nằm ở động từ phía trước (Vない), còn đuôi vẫn là ことがある (khẳng định).'
        ],
        examples: [
            { jp: '朝ご飯を 食べない ことがあります。', vn: 'Thỉnh thoảng tôi không ăn sáng.', highlight: '食べない ことがあります' },
            { jp: '宿題を しない ことがあります。', vn: 'Thỉnh thoảng tôi không làm bài tập về nhà.', highlight: 'しない ことがあります' }
        ],
        compareGroup: 'C08',
        compareBrief: 'Vない + ことがある: tần suất "thỉnh thoảng không làm".',
        searchKeywords: ['vnai kotogaaru', 'ないことがある', 'thinh thoang khong', 'bai 21']
    },
    {
        id: 'g21_vta_kotogaaru',
        pattern: 'Vた ことがある',
        variants: ['Vた + ことがある'],
        politeOrSpoken: ['Vた ことがあります'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai21'],
        level: 'N5',
        topic: 'frequency_degree',
        meaning: 'Đã từng làm V (Kinh nghiệm)',
        quickNote: 'Chia Vた = KINH NGHIỆM đã trải qua trong đời • Không dùng cho việc lặp lại hằng ngày hay vừa mới làm hôm qua',
        formation: [
            { label: 'Động từ', rule: 'Vた + ことがある（ことがあります）' },
            { label: 'Trả lời Q&A', rule: 'はい、一度 / 二度 あります (Có, 1 / 2 lần rồi) ｜ いいえ、一度もありません (Chưa lần nào)' }
        ],
        contexts: [
            'Diễn tả một trải nghiệm đặc biệt đã từng có trong quá khứ (từng đi Nhật, từng ăn sushi, từng leo núi Phú Sĩ).',
            'Vì hỏi về trải nghiệm nên hay đi kèm số lần (一度, 二回) chứ không nêu mốc thời gian cụ thể như "hôm qua".'
        ],
        examples: [
            { jp: '日本へ 行った ことがあります。', vn: 'Tôi đã từng đi Nhật Bản.', highlight: '行った ことがあります' },
            { jp: 'おすしを 食べた ことがありますか。… はい、一度 あります。', vn: 'Bạn đã từng ăn sushi chưa? … Rồi, một lần rồi.', highlight: '食べた ことがありますか' }
        ],
        compareGroup: 'C08',
        compareBrief: 'Vた + ことがある: kinh nghiệm "đã từng trải qua trong quá khứ".',
        searchKeywords: ['vta kotogaaru', 'たことがある', 'da tung', 'kinh nghiem', 'bai 21']
    },
    {
        id: 'g21_vta_kotoganai',
        pattern: 'Vた ことがない',
        variants: ['Vた + ことがない'],
        politeOrSpoken: ['Vた ことがありません'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai21'],
        level: 'N5',
        topic: 'frequency_degree',
        meaning: 'Chưa từng làm V',
        quickNote: 'Chia Vた + ことがない = phủ định kinh nghiệm (rất hay đi với 一度も: chưa một lần nào)',
        formation: [
            { label: 'Động từ', rule: 'Vた + ことがない（ことがありません）' }
        ],
        contexts: [
            'Diễn tả bản thân chưa bao giờ trải qua hành động hay trải nghiệm nào đó tính tới hiện tại.',
            'Thêm 一度も (いちども) để nhấn mạnh "chưa từng một lần nào".'
        ],
        examples: [
            { jp: '馬に 乗った ことがありません。', vn: 'Tôi chưa từng cưỡi ngựa.', highlight: '乗った ことがありません' },
            { jp: '相撲を 見た ことがありません。', vn: 'Tôi chưa từng xem đấu vật Sumo.', highlight: '見た ことがありません' },
            { jp: 'いいえ、一度も ありません。', vn: 'Không, tôi chưa từng một lần nào.', highlight: '一度も ありません' }
        ],
        compareGroup: 'C08',
        compareBrief: 'Vた + ことがない: phủ định kinh nghiệm "chưa từng làm bao giờ".',
        searchKeywords: ['kotoganai', 'たことがない', 'たことがありません', 'chua tung', 'bai 21']
    },

    // =========================================================================
    // BÀI 22 (5 mẫu)
    // =========================================================================
    {
        id: 'g22_tari_tari',
        pattern: 'V1たり、V2たり する',
        variants: ['V1たり、V2たり する / した / したい / している'],
        politeOrSpoken: ['V1たり、V2たり します / しました / しています'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai22'],
        level: 'N5',
        topic: 'time_sequence',
        meaning: 'Nào là V1, nào là V2 / Lúc thì... lúc thì...',
        quickNote: 'Liệt kê hành động KHÔNG theo thứ tự hoặc diễn tả 2 trạng thái trái ngược luân phiên (lúc mưa lúc tạnh)',
        formation: [
            { label: 'Chia たり', rule: 'Vた + り（VD: 読む → 読んだり, 掃除する → 掃除したり）' },
            { label: 'Chia đuôi', rule: 'Thời và sắc thái đặt ở する cuối câu: します / しました / したい / しています' }
        ],
        contexts: [
            '1) Liệt kê tiêu biểu một vài hành động không theo trình tự thời gian (ngụ ý còn nhiều việc khác nữa).',
            '2) Diễn tả trạng thái lặp đi lặp lại luân phiên giữa hai cực trái ngược (em bé lúc khóc lúc cười, trời lúc mưa lúc tạnh).'
        ],
        examples: [
            { jp: '休みの日は 部屋を 掃除したり、料理を 作ったり します。', vn: 'Ngày nghỉ tôi nào là dọn phòng, nào là nấu ăn.', highlight: '掃除したり / 作ったり します' },
            { jp: '父は 毎日 コーヒーを 飲んだり、テニスを したり しています。', vn: 'Bố tôi mỗi ngày đều uống cà phê, chơi tennis...', highlight: '飲んだり / したり しています' },
            { jp: 'ベトナムでは 6月に 雨が 降ったり 止んだり します。', vn: 'Ở Việt Nam vào tháng 6 trời lúc thì mưa lúc thì tạnh.', highlight: '降ったり 止んだり します' },
            { jp: '赤ちゃんは 泣いたり 笑ったり します。', vn: 'Em bé lúc thì khóc lúc thì cười.', highlight: '泣いたり 笑ったり します' }
        ],
        compareGroup: null,
        compareBrief: '',
        searchKeywords: ['tari', 'tari suru', 'たり', 'たりする', 'liet ke hanh dong', 'luc thi luc thi', 'bai 22']
    },
    {
        id: 'g22_tara_time',
        pattern: 'V1たら、V2 (Sau khi)',
        variants: ['V1た + ら、V2'],
        politeOrSpoken: ['V1たら、V2ます / V2たいです / V2てください'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai22'],
        level: 'N5',
        topic: 'time_sequence',
        meaning: 'Sau khi V1 hoàn tất / có kết quả thì làm V2',
        quickNote: 'Dùng cho DỰ ĐỊNH TƯƠNG LAI, hẹn trước (chờ V1 xong chắc chắn mới tới V2) • Khác Vてから (sinh hoạt hằng ngày) & ～たら giả định (Bài 26)',
        formation: [
            { label: 'Động từ', rule: 'V1た + ら、V2' }
        ],
        contexts: [
            'Diễn tả hành động V2 chỉ được thực hiện sau khi hành động/sự kiện V1 đã hoàn thành hoặc đạt được kết quả trong tương lai (sau khi 20 tuổi, sau khi công việc ổn định, dùng kéo xong thì cất về chỗ cũ).',
            'Rất hay đi với các câu hẹn trước, kế hoạch tương lai hoặc dặn dò làm sau khi xong việc (Vたら、Vておいてください).'
        ],
        examples: [
            { jp: '二十歳に なったら、結婚する ことができます。', vn: 'Sau khi tròn 20 tuổi thì có thể kết hôn.', highlight: 'なったら' },
            { jp: '仕事が 安定したら、結婚したいです。', vn: 'Sau khi công việc ổn định, tôi muốn kết hôn.', highlight: '安定したら' },
            { jp: 'はさみを 使ったら、元の 所に 戻しておいてください。', vn: 'Dùng kéo xong thì hãy cất lại chỗ cũ nhé.', highlight: '使ったら' }
        ],
        compareGroup: 'C03',
        compareBrief: 'Sau khi V1 có kết quả/hoàn tất mới tới V2 (dùng cho hẹn trước, kế hoạch tương lai).',
        searchKeywords: ['tara sau khi', 'vtara', 'たら', 'sau khi hen truoc', 'bai 22']
    },
    {
        id: 'g22_atode',
        pattern: 'Vた / Nの 後で、～',
        variants: ['Vた + 後で', 'Nの + 後で'],
        politeOrSpoken: ['Vた / Nの 後で（あとで）、～'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai22'],
        level: 'N5',
        topic: 'time_sequence',
        meaning: 'Sau khi làm xong V / Sau N rồi tới hành động B',
        quickNote: 'Làm xong A rồi mới làm B, KHÔNG cần liền mạch ngay lập tức • Khác Vてから (liền mạch) & dùng được cho cả Danh từ (Nの後で)',
        formation: [
            { label: 'Động từ', rule: 'Vた + 後で（あとで）、～' },
            { label: 'Danh từ', rule: 'N + の + 後で、～ (VD: 授業の後で)' }
        ],
        contexts: [
            'Diễn tả một hành động xảy ra sau khi sự kiện/hành động trước kết thúc, giữa 2 hành động có thể có khoảng cách thời gian, không đòi hỏi tính kế tiếp chặt chẽ như てから.',
            'Linh hoạt hơn てから vì đi trực tiếp được với danh từ (Nの後で).'
        ],
        examples: [
            { jp: '父は 晩ご飯を 食べた 後で、テレビを 見ます。', vn: 'Bố tôi xem TV sau khi ăn cơm tối.', highlight: '食べた 後で' },
            { jp: '運動を した 後で、シャワーを 浴びます。', vn: 'Sau khi tập thể dục tôi đi tắm vòi sen.', highlight: 'した 後で' },
            { jp: '食事を した 後で、この薬を 飲んでください。', vn: 'Sau khi ăn cơm xong hãy uống thuốc này.', highlight: 'した 後で' },
            { jp: '授業の 後で、電気を 消しておいてください。', vn: 'Sau giờ học xin hãy tắt điện sẵn nhé.', highlight: 'の 後で' }
        ],
        compareGroup: 'C03',
        compareBrief: 'Sau khi xong A rồi tới B (không đòi hỏi liền mạch; dùng được cả với Danh từ Nの).',
        searchKeywords: ['atode', 'あとで', '後で', 'sau khi xong', 'bai 22']
    },
    {
        id: 'g22_maeni',
        pattern: 'Vる / Nの / Thời lượng 前に、～',
        variants: ['Vる + 前に', 'Nの + 前に', '[Thời lượng] + 前に'],
        politeOrSpoken: ['～前に（まえに）、～'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai22'],
        level: 'N5',
        topic: 'time_sequence',
        meaning: 'Trước khi làm V / Trước N / Cách đây [thời lượng]',
        quickNote: 'Động từ đứng trước 前に LUÔN chia thể từ điển Vる kể cả khi toàn câu ở thì quá khứ',
        formation: [
            { label: 'Động từ', rule: 'Vる（luôn là thể từ điển）+ 前に、～' },
            { label: 'Danh từ', rule: 'N + の + 前に、～' },
            { label: 'Thời lượng', rule: 'Số lượng thời gian（không の）+ 前に (VD: 4年前に)' }
        ],
        contexts: [
            '1) Hành động chính diễn ra trước một hành động hoặc sự kiện khác (trước khi đi du lịch, trước lễ cưới).',
            '2) Đứng sau khoảng thời gian (không có の) để nói "cách đây..." (4 năm trước tôi đã tốt nghiệp).'
        ],
        examples: [
            { jp: '旅行に 行く 前に、ホテルを 予約します。', vn: 'Trước khi đi du lịch tôi đặt khách sạn.', highlight: '行く 前に' },
            { jp: '結婚式の 前に、写真を 撮ります。', vn: 'Trước lễ cưới thì chụp ảnh.', highlight: 'の 前に' },
            { jp: '4年前に 卒業しました。', vn: 'Tôi đã tốt nghiệp cách đây 4 năm.', highlight: '4年前に' },
            { jp: '論文を 書く 前に、資料を 集めておいたほうがいいですよ。', vn: 'Trước khi viết luận văn, bạn nên thu thập tài liệu sẵn đi.', highlight: '書く 前に' }
        ],
        compareGroup: 'C03',
        compareBrief: 'Diễn tả thời điểm trước một hành động/sự kiện (V luôn giữ Vる) hoặc "cách đây..."',
        searchKeywords: ['maeni', 'まえに', '前に', 'truoc khi', 'cach day', 'bai 22']
    },
    {
        id: 'g22_toki',
        pattern: '【Vる・Vない・Vた・Aい・Aな・Nの】時（とき）',
        variants: ['Vる時 (trước/đang lúc làm)', 'Vた時 (sau khi đã làm)', 'Vない時 / Aい時 / Aな時 / Nの時'],
        politeOrSpoken: ['～時（とき）、～'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai22'],
        level: 'N5',
        topic: 'time_sequence',
        meaning: 'Khi, lúc...',
        quickNote: 'Phân biệt kỹ Vる時 (chưa/đang chuẩn bị làm V1) vs Vた時 (đã hoàn tất V1 rồi mới làm V2)',
        formation: [
            { label: 'Động từ', rule: 'Vる / Vない / Vた + 時（とき）' },
            { label: 'Tính từ', rule: 'Aい + 時 ｜ Aな + 時（giữ な）' },
            { label: 'Danh từ', rule: 'N + の + 時 (VD: 学生の時, 病気の時)' }
        ],
        contexts: [
            'Chỉ thời điểm hoặc hoàn cảnh diễn ra vế chính (khi buồn, khi rảnh, khi còn là sinh viên).',
            'Cần phân biệt rõ Vる時 và Vた時: 外国へ行く時 (lúc sắp đi nước ngoài → cần hộ chiếu) khác với 家へ帰った時 (lúc đã về tới nhà rồi → nói "Tadaima").',
            'Cũng dùng khi nhận ra điều gì đó vào đúng thời điểm hành động xảy ra.'
        ],
        examples: [
            { jp: '外国に 行く 時、パスポートが 必要です。', vn: 'Khi đi nước ngoài thì cần hộ chiếu.', highlight: '行く 時' },
            { jp: 'お金が ない 時、母から 借ります。', vn: 'Khi không có tiền, tôi mượn từ mẹ.', highlight: 'ない 時' },
            { jp: '家へ 帰った 時、日本人は「ただいま」と 言います。', vn: 'Khi về đến nhà, người Nhật nói "Tadaima".', highlight: '帰った 時' },
            { jp: 'さびしい 時、何を しますか。', vn: 'Lúc buồn bạn thường làm gì?', highlight: 'さびしい 時' },
            { jp: 'ひまな 時、何を しますか。', vn: 'Lúc rảnh bạn thường làm gì?', highlight: 'ひまな 時' },
            { jp: '学生の 時、ときどき アルバイトを することがありました。', vn: 'Hồi còn là sinh viên, thỉnh thoảng tôi có đi làm thêm.', highlight: '学生の 時' }
        ],
        compareGroup: 'C03',
        compareBrief: 'Chỉ đúng thời điểm/hoàn cảnh xảy ra vế 2 (phân biệt Vる時 chưa xong vs Vた時 đã xong).',
        searchKeywords: ['toki', 'とき', '時', 'khi luc', 'bai 22']
    },

    // =========================================================================
    // BÀI 23 (6 mẫu — gộp các biến thể kính ngữ cùng chiều)
    // =========================================================================
    {
        id: 'g23_ageru',
        pattern: 'あげる / さしあげる / やる',
        variants: ['あげる (ngang hàng / bạn bè)', 'さしあげる (biếu người trên)', 'やる (cho người dưới / thú / tưới cây)'],
        politeOrSpoken: ['あげます / さしあげます / やります'],
        kind: 'variant_group',
        composedOf: [],
        lessons: ['bai23'],
        level: 'N5',
        topic: 'giving_receiving',
        meaning: 'Cho / Tặng / Biếu đồ vật (A → B)',
        quickNote: 'Góc nhìn NGƯỜI CHO (Aは Bに) • KHÔNG dùng khi người nhận là tôi/người nhà tôi (lúc đó dùng くれる)',
        formation: [
            { label: 'Cấu trúc', rule: 'A（người cho）は + B（người nhận）に + Nを + あげる / さしあげる / やる' },
            { label: 'Mức độ', rule: 'さしあげる (cấp trên) ＞ あげる (bằng/thân) ＞ やる (dưới tuổi, thú cưng, cây cối)' }
        ],
        contexts: [
            'Dùng khi tôi cho người khác, hoặc người ngoài A cho người ngoài B.',
            'Tuyệt đối không dùng あげる khi ai đó cho tôi hoặc người trong gia đình tôi (phải dùng くれる / くださる).'
        ],
        examples: [
            { jp: '恋人に 花束を あげました。', vn: 'Tôi đã tặng bó hoa cho người yêu.', highlight: 'あげました' },
            { jp: 'ランさんは マイさんに 時計を あげました。', vn: 'Chị Lan đã tặng đồng hồ cho chị Mai.', highlight: 'あげました' },
            { jp: '社長に おみやげを さしあげました。', vn: 'Tôi đã biếu quà lưu niệm cho giám đốc.', highlight: 'さしあげました' },
            { jp: '犬に えさを やります。', vn: 'Tôi cho chó ăn.', highlight: 'やります' }
        ],
        compareGroup: 'C12',
        compareBrief: 'Cho đi đồ vật (A → B), người nhận KHÔNG phải tôi/người nhà tôi.',
        searchKeywords: ['ageru', 'sashiageru', 'yaru', 'あげる', 'さしあげる', 'やる', 'cho tang bieu', 'cho nhan', 'bai 23']
    },
    {
        id: 'g23_morau',
        pattern: 'もらう / いただく',
        variants: ['もらう (nhận từ người ≤ tuổi / người nhà / bạn)', 'いただく (nhận từ người trên / cấp trên)'],
        politeOrSpoken: ['もらいます / いただきます'],
        kind: 'variant_group',
        composedOf: [],
        lessons: ['bai23'],
        level: 'N5',
        topic: 'giving_receiving',
        meaning: 'Nhận đồ vật từ B',
        quickNote: 'Góc nhìn NGƯỜI NHẬN (Aは Bに/から) • Người cho là tổ chức (trường, công ty) chỉ dùng から',
        formation: [
            { label: 'Cấu trúc', rule: 'A（người nhận）は + B（người cho）に / から + Nを + もらう / いただく' },
            { label: 'Mức độ', rule: 'いただく (nhận từ người trên/cấp trên) ＞ もらう (nhận từ bạn bè/người nhà)' }
        ],
        contexts: [
            'Lấy người nhận làm chủ ngữ (は). Có thể dùng trợ từ に hoặc から sau người cho.',
            'Nếu nơi cho là cơ quan/tổ chức (VD: công ty, ngân hàng, trường học), chỉ dùng から.'
        ],
        examples: [
            { jp: '父に 電話を もらいました。', vn: 'Tôi đã được bố tặng điện thoại.', highlight: 'に ～ もらいました' },
            { jp: '社長から おみやげを いただきました。', vn: 'Tôi đã nhận được quà lưu niệm từ giám đốc.', highlight: 'から ～ いただきました' },
            { jp: '日本人から プレゼントを もらった時、すぐ 開けたほうがいいと思います。', vn: 'Khi nhận quà từ người Nhật, tôi nghĩ nên mở ngay.', highlight: 'から ～ もらった' }
        ],
        compareGroup: 'C12',
        compareBrief: 'Lấy người nhận làm chủ ngữ (Aは Bに/から nhận đồ vật).',
        searchKeywords: ['morau', 'itadaku', 'もらう', 'いただく', 'nhan tu', 'cho nhan', 'bai 23']
    },
    {
        id: 'g23_kureru',
        pattern: 'くれる / くださる',
        variants: ['くれる (bằng / nhỏ hơn cho tôi)', 'くださる (cấp trên / lớn tuổi hơn cho tôi)'],
        politeOrSpoken: ['くれます / くださいます'],
        kind: 'variant_group',
        composedOf: [],
        lessons: ['bai23'],
        level: 'N5',
        topic: 'giving_receiving',
        meaning: 'Ai đó cho tôi / người nhà tôi',
        quickNote: 'Chủ ngữ là NGƯỜI CHO (Aが) hướng về phía TÔI / NGƯỜI NHÀ TÔI • Thể hiện sắc thái biết ơn',
        formation: [
            { label: 'Cấu trúc', rule: 'A（người cho）が +（私 / 私の家族 に）+ Nを + くれる / くださる' },
            { label: 'Lưu ý chia', rule: 'くださる chia ます là くださいます (bất quy tắc nhóm 1)' }
        ],
        contexts: [
            'Dùng khi người ngoài cho bản thân mình hoặc người thân trong gia đình mình.',
            'Khi người nhận là 私 (tôi), cụm 私に thường được lược bỏ vì đã quá rõ từ động từ くれる / くださる.'
        ],
        examples: [
            { jp: '田中さんが 弟に おもちゃを くれます。', vn: 'Anh Tanaka tặng đồ chơi cho em trai tôi.', highlight: 'が ～ くれます' },
            { jp: 'ゆこさんが 本を くれました。', vn: 'Chị Yuko đã tặng sách cho tôi.', highlight: 'が ～ くれました' },
            { jp: '社長が 果物を くださいました。', vn: 'Giám đốc đã tặng trái cây cho tôi.', highlight: 'が ～ くださいました' },
            { jp: 'きれいな 時計ですね。だれが くれましたか。… 父が くれました。', vn: 'Đồng hồ đẹp quá! Ai tặng bạn vậy? … Bố tôi tặng đấy.', highlight: 'だれが くれましたか' }
        ],
        compareGroup: 'C12',
        compareBrief: 'Người ngoài (Aが) cho hướng về phía tôi / người nhà tôi.',
        searchKeywords: ['kureru', 'kudasaru', 'くれる', 'くださる', 'くださいます', 'cho toi', 'cho nhan', 'bai 23']
    },
    {
        id: 'g23_te_ageru',
        pattern: 'Vて あげる / さしあげる / やる',
        variants: ['Vて あげる', 'Vて さしあげる', 'Vて やる'],
        politeOrSpoken: ['Vてあげます / Vてさしあげます / Vてやります'],
        kind: 'variant_group',
        composedOf: ['g23_ageru'],
        lessons: ['bai23'],
        level: 'N5',
        topic: 'giving_receiving',
        meaning: 'Làm V giúp cho B',
        quickNote: 'Mình/A làm hành động giúp B • Dùng Bに (hành động gián tiếp) hoặc Bを (tác động trực tiếp lên B)',
        formation: [
            { label: 'Cấu trúc chuẩn', rule: 'Aは + Bに + Vて + あげる / さしあげる / やる' },
            { label: 'Tác động trực tiếp', rule: 'Bを + Vてあげる / やる (VD: dẫn đi, rửa/tắm cho thú cưng)' }
        ],
        contexts: [
            'Diễn tả hành động làm giùm mang lại lợi ích cho người nhận B.',
            'Lưu ý văn hóa: Tránh nói trực tiếp Vてあげます / Vてさしあげます với người trên (dễ mang sắc thái ban ơn); thay vào đó hãy dùng Vましょうか.'
        ],
        examples: [
            { jp: 'ランさんに 漢字を 教えてあげます。', vn: 'Tôi chỉ chữ Hán cho chị Lan.', highlight: '教えてあげます' },
            { jp: '社長に 荷物を 持ってさしあげました。', vn: 'Tôi đã xách hành lý giúp giám đốc.', highlight: '持ってさしあげました' },
            { jp: '犬を 洗ってやります。', vn: 'Tôi tắm rửa cho con chó.', highlight: '洗ってやります' }
        ],
        compareGroup: 'C12',
        compareBrief: 'A làm giúp hành động cho B (chú ý Bに vs Bを tác động trực tiếp).',
        searchKeywords: ['teageru', 'tesashiageru', 'teyaru', 'てあげる', 'てさしあげる', 'てやる', 'lam giup cho', 'bai 23']
    },
    {
        id: 'g23_te_morau',
        pattern: 'Vて もらう / いただく',
        variants: ['Vて もらう', 'Vて いただく', 'Nhờ lịch sự: Vて いただけませんか'],
        politeOrSpoken: ['Vてもらいます / Vていただきます'],
        kind: 'variant_group',
        composedOf: ['g23_morau'],
        lessons: ['bai23'],
        level: 'N5',
        topic: 'giving_receiving',
        meaning: 'Được B làm V cho / Nhờ B làm V giùm',
        quickNote: 'Chủ ngữ là NGƯỜI ĐƯỢC LÀM CHO (Aは Bに) • Dùng Vていただけませんか để nhờ người trên cực lịch sự',
        formation: [
            { label: 'Cấu trúc', rule: 'A（người hưởng lợi）は + B（người làm）に + Vて + もらう / いただく' }
        ],
        contexts: [
            'Diễn tả việc mình nhờ hoặc được ai đó làm giúp một việc gì (thường ngụ ý có sự đề nghị từ phía mình).',
            'Biến thể câu hỏi Vていただけませんか (Bài 25) là mẫu nhờ vả cấp trên / giáo viên cực kỳ phổ biến.'
        ],
        examples: [
            { jp: '私たちは 先生に お菓子を 買っていただきました。', vn: 'Chúng tôi đã được thầy mua bánh kẹo cho.', highlight: '買っていただきました' },
            { jp: '先生、日本語で 作文を 書いたんですが、直していただけませんか。', vn: 'Thưa thầy, em có viết bài văn tiếng Nhật, thầy sửa giúp em được không ạ?', highlight: '直していただけませんか' }
        ],
        compareGroup: 'C12',
        compareBrief: 'Người hưởng lợi (Aは) được / nhờ B làm giúp hành động.',
        searchKeywords: ['temorau', 'teitadaku', 'てもらう', 'ていただく', 'duoc lam cho', 'nho lam gium', 'bai 23']
    },
    {
        id: 'g23_te_kureru',
        pattern: 'Vて くれる / くださる',
        variants: ['Vて くれる', 'Vて くださる', 'Nhờ lịch sự: Vて くれませんか / くださいませんか'],
        politeOrSpoken: ['Vてくれます / Vてくださいます'],
        kind: 'variant_group',
        composedOf: ['g23_kureru'],
        lessons: ['bai23'],
        level: 'N5',
        topic: 'giving_receiving',
        meaning: 'B làm V cho tôi / người nhà tôi',
        quickNote: 'Chủ ngữ là NGƯỜI LÀM (Aが) hướng về mình • Nhấn mạnh sự chủ động giúp đỡ & lòng biết ơn',
        formation: [
            { label: 'Cấu trúc', rule: 'A（người làm）が +（私 / 私の家族 に）+ Vて + くれる / くださる' }
        ],
        contexts: [
            'Diễn tả ai đó tự nguyện làm điều tốt cho mình hoặc người nhà mình, thể hiện sự cảm kích với chủ thể A.',
            'Dạng câu hỏi Vてくれませんか / Vてくださいませんか dùng để nhờ vả rất tự nhiên (sách Bài 25 & 29).'
        ],
        examples: [
            { jp: '毎月 母が お金を 送ってくれます。', vn: 'Mỗi tháng mẹ đều gửi tiền cho tôi.', highlight: '送ってくれます' },
            { jp: '社長が 私たちに お金を 払ってくださいました。', vn: 'Giám đốc đã trả tiền giúp chúng tôi.', highlight: '払ってくださいました' },
            { jp: 'この漢字の 読み方が 分からないんですが、教えてくださいませんか。', vn: 'Tôi không biết cách đọc chữ Hán này, bạn chỉ giúp tôi được không?', highlight: '教えてくださいませんか' }
        ],
        compareGroup: 'C12',
        compareBrief: 'Người ngoài (Aが) chủ động làm giúp hành động cho tôi / người nhà tôi.',
        searchKeywords: ['tekureru', 'tekudasaru', 'てくれる', 'てくださる', 'てくれませんか', 'lam cho toi', 'bai 23']
    },

    // =========================================================================
    // BÀI 24 (1 mẫu trọng tâm)
    // =========================================================================
    {
        id: 'g24_meishi_shuushoku',
        pattern: 'Mệnh đề bổ ngữ (【普通形】+ N)',
        variants: ['～は [CNが ... Vふ] Nだ (vị ngữ)', '[CNが ... Vふ] Nは ～ (chủ đề)'],
        politeOrSpoken: ['Mệnh đề bổ nghĩa danh từ'],
        kind: 'single',
        composedOf: ['g20_futsuukei'],
        lessons: ['bai24'],
        level: 'N5',
        topic: 'opinion_quote',
        meaning: 'Danh từ được bổ nghĩa bởi cả một mệnh đề ("N mà...")',
        quickNote: 'Mệnh đề đứng TRƯỚC danh từ ở Thể ngắn • Chủ ngữ bên trong mệnh đề bổ ngữ BẮT BUỘC dùng が (không dùng は)',
        formation: [
            { label: 'Động từ / Aい', rule: '【Vる・Vた・Vない・Vている・Aい】+ N' },
            { label: 'Aな / N', rule: 'Aな + N ｜ N1 の + N2' },
            { label: 'Quy tắc chủ ngữ', rule: 'Chủ ngữ trong mệnh đề bổ ngữ luôn dùng が (hoặc の), KHÔNG dùng は' }
        ],
        contexts: [
            '1) Dạng vị ngữ: Giới thiệu một đối tượng cụ thể (VD: Đây là cuốn sách tôi đọc hôm nay — 私が今日読む本です).',
            '2) Dạng chủ đề / tân ngữ: Biến cả cụm [Mệnh đề + N] thành chủ đề (は), chủ ngữ (が) hoặc tân ngữ (を) của câu lớn (VD: Cuốn sách tôi đọc hôm nay là quyển này — 私が今日読む本はこれです).',
            'Là nền tảng trực tiếp để hiểu cấu trúc danh từ hóa ～のを / ～のは ở Bài 25.'
        ],
        examples: [
            { jp: 'これは 私が 今日 読む 本です。', vn: 'Đây là cuốn sách mà tôi sẽ đọc hôm nay.', highlight: '私が 今日 読む 本' },
            { jp: '私が よく 行っている スーパーです。', vn: 'Đây là siêu thị mà tôi thường xuyên đi.', highlight: '私が よく 行っている スーパー' },
            { jp: '父が 先週 会った 人です。', vn: 'Đây là người mà bố tôi đã gặp tuần trước.', highlight: '父が 先週 会った 人' },
            { jp: '私が 今日 読む 本は これです。', vn: 'Cuốn sách mà tôi đọc hôm nay là quyển này.', highlight: '私が 今日 読む 本は' }
        ],
        compareGroup: null,
        compareBrief: '',
        searchKeywords: ['meishi shuushoku', 'menh de bo ngu', 'relative clause', 'bo nghia danh tu', 'bai 24']
    }
];
