/**
 * File: js/data/grammar_n4.js
 * Kho dữ liệu Sổ tay Ngữ pháp N4 (Bài 25–29 • 35 mẫu mới + 2 mẫu nối tiếp Bài 16)
 * Nguồn chính: Giáo trình Đông Du 初級② (trang 1–23) & Vở ghi chi tiết
 * Chuẩn hóa hiển thị thống nhất ở Thể ngắn (普通形)
 */

const GRAMMAR_DATA_N4 = [
    // =========================================================================
    // BÀI 25 (8 mẫu — gồm 3 cụm lồng ghép)
    // =========================================================================
    {
        id: 'g25_hougaii',
        pattern: 'Vた / Vない ほうがいい',
        variants: ['Vた ほうがいい (nên làm)', 'Vない ほうがいい (không nên làm)'],
        politeOrSpoken: ['Vた / Vない ほうがいいです（よ）'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai25'],
        level: 'N4',
        topic: 'advice_rule',
        meaning: 'Nên làm V / Không nên làm V (Khuyên trực tiếp)',
        quickNote: 'Khuyên TRỰC TIẾP (thường thêm よ), sắc thái khá mạnh • Muốn khuyên mềm mỏng/gián tiếp hãy dùng ～ほうがいいと思う',
        formation: [
            { label: 'Nên làm (KĐ)', rule: 'Vた + ほうがいい（です / ですよ）' },
            { label: 'Không nên (PĐ)', rule: 'Vない + ほうがいい（です / ですよ）' }
        ],
        contexts: [
            'Đưa ra lời khuyên trực tiếp, rõ ràng cho đối phương trong tình huống cụ thể (bị sốt, sắp mưa, đau họng, trời tối).',
            'Vì mang sắc thái khuyên thẳng khá mạnh, thường dùng giữa bạn bè, người thân hoặc người trên nói với người dưới; với cấp trên/người mới quen nên gắn thêm ～と思います (xem thẻ lồng ghép).',
            'Chú ý: Khẳng định chia thể た (Vた) dù nói về hành động tương lai; phủ định chia Vない.'
        ],
        examples: [
            { jp: 'ねつが ありますね。病院へ 行ったほうがいいですよ。', vn: 'Bạn bị sốt rồi đấy. Bạn nên đi bệnh viện đi nhé.', highlight: '行ったほうがいいですよ', group: '1.1 Nên làm (Vたほうがいい)' },
            { jp: 'もうすぐ 雨が 降りますから、傘を 持って行ったほうがいいですよ。', vn: 'Sắp mưa rồi nên bạn nên mang theo ô nhé.', highlight: '持って行ったほうがいいですよ', group: '1.1 Nên làm (Vたほうがいい)' },
            { jp: '漢字の 読み方が 分からない時、辞書を 引いたほうがいいですよ。', vn: 'Khi không biết cách đọc chữ Hán thì bạn nên tra từ điển nhé.', highlight: '引いたほうがいいですよ', group: '1.1 Nên làm (Vたほうがいい)' },
            { jp: 'のどが 痛い時、冷たい 物を 飲まないほうがいいです。', vn: 'Khi đau họng thì không nên uống đồ lạnh.', highlight: '飲まないほうがいいです', group: '1.2 Không nên làm (Vないほうがいい)' },
            { jp: '危ないですから、夜 遅く 一人で 歩かないほうがいいです。', vn: 'Vì nguy hiểm nên tối muộn không nên đi bộ một mình.', highlight: '歩かないほうがいいです', group: '1.2 Không nên làm (Vないほうがいい)' },
            { jp: '病気の 時、シャワーを 浴びないほうがいいですよ。', vn: 'Lúc bị bệnh thì không nên tắm vòi sen đâu nhé.', highlight: '浴びないほうがいいですよ', group: '1.2 Không nên làm (Vないほうがいい)' },
            { jp: 'もう 遅いですから、電話を かけないほうがいいですよ。', vn: 'Đã muộn rồi nên bạn không nên gọi điện đâu.', highlight: 'かけないほうがいいですよ', group: '1.2 Không nên làm (Vないほうがいい)' }
        ],
        compareGroup: 'C07',
        compareBrief: 'Lời khuyên trực tiếp (Vた/Vないほうがいいよ) — mạnh hơn ～ほうがいいと思う và ～たらどうですか.',
        searchKeywords: ['hougaii', 'vta hougaii', 'vnai hougaii', 'ほうがいい', 'nen lam', 'khong nen', 'loi khuyen', 'bai 25']
    },
    {
        id: 'g25_hougaii_to_omou',
        pattern: 'Vた / Vない ほうがいいと 思う',
        variants: ['Vた ほうがいいと 思う', 'Vない ほうがいいと 思う'],
        politeOrSpoken: ['Vた / Vない ほうがいいと思います'],
        kind: 'compound',
        composedOf: ['g25_hougaii', 'g21_to_omou'],
        lessons: ['bai25'],
        level: 'N4',
        topic: 'advice_rule',
        meaning: 'Tôi nghĩ là nên / không nên làm V',
        quickNote: 'Cụm lồng ghép (～ほうがいい + ～と思う) • Khuyên GIÁN TIẾP, mềm mỏng & lịch sự hơn nhiều so với ～ほうがいい(よ)',
        formation: [
            { label: 'Khẳng định', rule: 'Vた + ほうがいい + と + 思う（思います）' },
            { label: 'Phủ định', rule: 'Vない + ほうがいい + と + 思う（思います）' }
        ],
        contexts: [
            'Lồng ～と思う vào sau ～ほうがいい để biến lời khuyên trực tiếp thành nhận định cá nhân nhẹ nhàng, tránh gây cảm giác áp đặt cho người nghe.',
            'Rất phù hợp khi góp ý về thói quen cá nhân (bỏ thuốc lá, ít nhìn máy tính), văn hóa ứng xử hoặc tư vấn cho người đồng nghiệp/lớn hơn.'
        ],
        examples: [
            { jp: '体に 悪いですから、タバコを 止めたほうがいいと 思います。', vn: 'Vì có hại cho sức khỏe nên tôi nghĩ bạn nên bỏ thuốc lá.', highlight: '止めたほうがいいと 思います' },
            { jp: '日本人から プレゼントを もらった時、すぐ 開けたほうがいいと 思います。', vn: 'Khi nhận quà từ người Nhật, tôi nghĩ bạn nên mở ngay.', highlight: '開けたほうがいいと 思います' },
            { jp: '日本への 留学については、田中先生に 相談したほうがいいと 思います。', vn: 'Về chuyện du học Nhật, tôi nghĩ bạn nên trao đổi với thầy Tanaka.', highlight: '相談したほうがいいと 思います' },
            { jp: '目が 疲れている時、パソコンを あまり 見ないほうがいいと 思います。', vn: 'Khi mỏi mắt, tôi nghĩ bạn không nên nhìn máy tính nhiều quá.', highlight: '見ないほうがいいと 思います' },
            { jp: '熱が ある時、運動を しないほうがいいと 思います。', vn: 'Khi đang sốt, tôi nghĩ bạn không nên vận động.', highlight: 'しないほうがいいと 思います' }
        ],
        compareGroup: 'C07',
        compareBrief: 'Lời khuyên gián tiếp, mềm mỏng và lịch sự hơn ～ほうがいい(よ).',
        searchKeywords: ['hougaiitoomou', 'hougaii to omoimasu', 'ほうがいいと思う', 'ほうがいいと思います', 'khuyen mem mong', 'long ghep', 'bai 25']
    },
    {
        id: 'g25_te_miru',
        pattern: 'Vて みる',
        variants: ['Vて みる (làm thử)', 'Vて みてください (hãy làm thử)', 'Vて みましょう (cùng làm thử)', 'Vて みてもいいですか (làm thử được không?)'],
        politeOrSpoken: ['Vて みます'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai25'],
        level: 'N4',
        topic: 'other',
        meaning: 'Làm thử V (xem kết quả thế nào)',
        quickNote: 'Thử thực hiện hành động để kiểm chứng / trải nghiệm • Chia như động từ nhóm 2 (みる)',
        formation: [
            { label: 'Cấu trúc', rule: 'Vて + みる（みます）' },
            { label: 'Kết hợp phổ biến', rule: 'Vてみたい (muốn thử) ｜ Vてみてください (hãy thử) ｜ Vてみましょう (cùng thử) ｜ Vてみてもいいですか (thử có được không)' }
        ],
        contexts: [
            'Diễn tả việc thử làm một hành động (nếm món ăn, mặc/đi thử giày áo, hỏi thử thầy, gửi mail thử) để xem kết quả ra sao.',
            'みる ở đây viết bằng Hiragana (không viết chữ 見) và chia theo động từ nhóm 2.'
        ],
        examples: [
            { jp: '服を 買う 前に、自分に 似合うかどうか、着てみます。', vn: 'Trước khi mua quần áo, tôi mặc thử xem có hợp với mình không.', highlight: '着てみます' },
            { jp: 'この答えは 正しいかどうか、先生に 聞いてみましょう。', vn: 'Chúng ta hãy thử hỏi thầy xem đáp án này đúng hay không nhé.', highlight: '聞いてみましょう' },
            { jp: 'サイズが 合うかどうか、履いてみてもいいですか。', vn: 'Tôi đi thử xem có vừa cỡ hay không được không?', highlight: '履いてみてもいいですか' },
            { jp: 'これは 私が 作った ケーキです。食べてみてください。', vn: 'Đây là bánh tôi làm. Bạn hãy ăn thử đi.', highlight: '食べてみてください' },
            { jp: '明日の パーティーに さとうさんが 来るかどうか、メールしてみてくれませんか。', vn: 'Bạn gửi mail hỏi thử xem anh Sato có đến bữa tiệc ngày mai không giúp tôi được không?', highlight: 'メールしてみてくれませんか' }
        ],
        compareGroup: null,
        compareBrief: '',
        searchKeywords: ['temiru', 'temimasu', 'てみる', 'てみます', 'lam thu', 'thu lam', 'bai 25']
    },
    {
        id: 'g25_te_mitai',
        pattern: 'Vて みたい',
        variants: ['Vて みたい (muốn làm thử)', 'Vて みたくない (không muốn thử)'],
        politeOrSpoken: ['Vて みたいです'],
        kind: 'compound',
        composedOf: ['g25_te_miru', 'g17_tai'],
        lessons: ['bai25'],
        level: 'N4',
        topic: 'other',
        meaning: 'Muốn làm thử V',
        quickNote: 'Cụm lồng ghép (Vてみる + Vますたい) • Diễn tả mong muốn trải nghiệm một việc chưa từng thử',
        formation: [
            { label: 'Cấu trúc', rule: 'Vて + みたい（みたいです）— chia như tính từ い' }
        ],
        contexts: [
            'Bày tỏ mong muốn được trải nghiệm thử một điều gì đó mới mẻ (nấu món Nhật thử, đi Nhật thử một lần, mặc Kimono thử).',
            'Nhẹ nhàng, mang sắc thái tò mò trải nghiệm hơn là nói thẳng Vたい.'
        ],
        examples: [
            { jp: 'いつか 日本料理を 作ってみたいです。', vn: 'Một ngày nào đó tôi muốn thử nấu món ăn Nhật Bản.', highlight: '作ってみたいです' },
            { jp: '一度 富士山に 登ってみたいです。', vn: 'Tôi muốn một lần thử leo núi Phú Sĩ.', highlight: '登ってみたいです' }
        ],
        compareGroup: null,
        compareBrief: '',
        searchKeywords: ['temitai', 'てみたい', 'てみたいです', 'muon lam thu', 'long ghep', 'bai 25']
    },
    {
        id: 'g25_nda',
        pattern: '【普通形・だ→な】んだ / のだ',
        variants: ['～んですか (hỏi quan tâm / xác nhận)', '～んです (giải thích lý do / hoàn cảnh)', '～のです (văn viết / trang trọng)'],
        politeOrSpoken: ['～んです / ～んですか (văn nói)', '～のです / ～のですか (trang trọng)'],
        kind: 'variant_group',
        composedOf: ['g20_futsuukei'],
        lessons: ['bai25'],
        level: 'N4',
        topic: 'reason',
        meaning: 'Là vì... / Có phải là... không? (Hỏi quan tâm & Giải thích)',
        quickNote: 'Aな / N đổi だ → な (不便なんです) • Hỏi có căn cứ trước mắt (～んですか) hoặc giải thích nguyên nhân (～んです)',
        formation: [
            { label: 'Động từ / Aい', rule: '【普通形】+ んだ / んです（か）' },
            { label: 'Aな / Danh từ', rule: 'Aな・N + な + んだ / んです（か）（Đổi だ → な; quá khứ giữ だったんです）' }
        ],
        contexts: [
            '1) Hỏi quan tâm / xác nhận (～んですか): Dựa trên điều nhìn thấy/nghe thấy trước mắt để hỏi sâu hơn (mặt đỏ → bị sốt à?, cặp đẹp → mua ở đâu thế?, tại sao không bật máy lạnh?).',
            '2) Giải thích nguyên nhân / từ chối mềm mỏng (～んです): Trả lời cho câu hỏi どうして～んですか hoặc nêu hoàn cảnh để từ chối lời mời thật tự nhiên (すみません、今日は約束があるんです).',
            '3) のです dùng trong văn viết/lịch sự, んです dùng phổ biến nhất trong hội thoại.'
        ],
        examples: [
            { jp: '顔が 赤いですね。熱が あるんですか。', vn: 'Mặt bạn đỏ quá kìa. Bạn bị sốt à?', highlight: 'あるんですか', group: '3.1 Hỏi quan tâm (～んですか)' },
            { jp: 'いい かばんですね。どこで 買ったんですか。', vn: 'Chiếc cặp đẹp quá! Bạn mua ở đâu thế?', highlight: '買ったんですか', group: '3.1 Hỏi quan tâm (～んですか)' },
            { jp: '暑いですね。どうして クーラーを つけないんですか。', vn: 'Nóng quá nhỉ. Tại sao bạn không bật máy lạnh thế?', highlight: 'つけないんですか', group: '3.1 Hỏi quan tâm (～んですか)' },
            { jp: 'A: どうして 会社を 辞めたんですか。 B: 父の 仕事を 手伝わなければならないんです。', vn: 'A: Sao bạn lại nghỉ việc ở công ty thế? B: Vì tôi phải phụ giúp công việc của bố.', highlight: '手伝わなければならないんです', group: '3.2 Giải thích lý do (～んです)' },
            { jp: 'A: どうして 引っ越しするんですか。 B: この辺は 交通が 不便なんです。', vn: 'A: Sao bạn chuyển nhà thế? B: Vì quanh đây giao thông bất tiện lắm.', highlight: '不便なんです', group: '3.2 Giải thích lý do (～んです)' },
            { jp: 'A: 今から どこかへ 飲みに 行きませんか。 B: すみません、今日は 約束が あるんです。', vn: 'A: Giờ đi đâu uống chút không? B: Xin lỗi, hôm nay tôi có hẹn mất rồi.', highlight: 'あるんです', group: '3.2 Giải thích lý do (～んです)' }
        ],
        compareGroup: 'C02',
        compareBrief: 'Nhấn mạnh giải thích lý do/hoàn cảnh ẩn sau tình huống (hoặc hỏi xác nhận có căn cứ trước mắt).',
        searchKeywords: ['nda', 'ndesu', 'noda', 'nodesu', 'んです', 'んですか', 'のです', 'giai thich ly do', 'hoi quan tam', 'bai 25']
    },
    {
        id: 'g25_ndaga',
        pattern: '【普通形・だ→な】んだが / んですが、～',
        variants: ['～んですが、Vませんか (rủ rê)', '～んですが、Vてくださいませんか / Vていただけませんか (nhờ vả)', '～んですが、[NVT] Vば/たらいいですか (xin tư vấn)'],
        politeOrSpoken: ['～んですが、～ (hội thoại)', '～のですが、～ (trang trọng)'],
        kind: 'compound',
        composedOf: ['g25_nda'],
        lessons: ['bai25'],
        level: 'N4',
        topic: 'reason',
        meaning: 'Tôi có chuyện này..., [rủ rê / nhờ vả / xin chỉ dẫn]',
        quickNote: 'Cụm lồng ghép mở đầu câu chuyện (～んだ + が) • Tạo bước đệm mềm mại trước khi nhờ vả, rủ rê hoặc hỏi ý kiến',
        formation: [
            { label: 'Cấu trúc', rule: '【普通形・だ→な】+ んですが / のですが、+ [Lời rủ / Nhờ vả / Câu hỏi]' }
        ],
        contexts: [
            'Trình bày trước bối cảnh hoặc vấn đề mình đang gặp phải để dẫn dắt tự nhiên vào lời mời, lời nhờ vả hoặc câu hỏi xin lời khuyên ở vế sau.',
            'Chữ が ở đây không mang nghĩa "nhưng" mà đóng vai trò làm mềm câu nói — cực kỳ quan trọng trong giao tiếp lịch sự kiểu Nhật.'
        ],
        examples: [
            { jp: '映画の チケットが 2枚 あるんですが、一緒に 行きませんか。', vn: 'Tôi có 2 vé xem phim đây, bạn có muốn đi cùng không?', highlight: 'あるんですが' },
            { jp: 'この漢字の 読み方が 分からないんですが、教えてくださいませんか。', vn: 'Tôi không biết cách đọc chữ Hán này, bạn chỉ giúp tôi được không?', highlight: '分からないんですが' },
            { jp: '先生、日本語で 作文を 書いたんですが、直していただけませんか。', vn: 'Thưa thầy, em viết bài văn bằng tiếng Nhật rồi, thầy sửa giúp em được không ạ?', highlight: '書いたんですが' },
            { jp: 'パソコンの 調子が 悪いんですが、ちょっと 見てください。', vn: 'Máy tính của tôi đang có vấn đề, bạn xem giúp tôi một chút với.', highlight: '悪いんですが' }
        ],
        compareGroup: 'C02',
        compareBrief: 'Trình bày bối cảnh mở đầu làm bước đệm mềm mại trước lời mời, nhờ vả hoặc xin lời khuyên.',
        searchKeywords: ['ndaga', 'ndesuga', 'nodesuga', 'んですが', 'のですが', 'mo dau cau chuyen', 'nho va', 'long ghep', 'bai 25']
    },
    {
        id: 'g25_nowo',
        pattern: '～のを (忘れる / 知る)',
        variants: ['Vる のを 忘れる (chỉ dùng のを)', '【普通形】の / ことを 知る (dùng được cả の / こと)'],
        politeOrSpoken: ['～のを 忘れました', '～の／ことを 知っていますか / 知りませんでした'],
        kind: 'single',
        composedOf: ['g20_futsuukei'],
        lessons: ['bai25'],
        level: 'N4',
        topic: 'opinion_quote',
        meaning: 'Quên việc làm V / Biết chuyện...',
        quickNote: 'Danh từ hóa hành động làm TÂN NGỮ • 忘れる / 手伝う dùng のを; 知る dùng được cả のを và ことを',
        formation: [
            { label: 'Với 忘れる', rule: 'Vる + のを + 忘れる（忘れました）' },
            { label: 'Với 知る', rule: '【普通形・だ→な】+ のを / ことを + 知る（知っている / 知らなかった）' }
        ],
        contexts: [
            'Biến cả một động từ hoặc mệnh đề thành danh từ để làm tân ngữ (đi với trợ từ を) cho các động từ như 忘れる (quên), 知る (biết), 手伝う (giúp), 見る (nhìn thấy), 聞く (nghe thấy).',
            'Lưu ý phân biệt の vs こと: Với hành động trực tiếp mang tính cảm giác/thực tế như 忘れる (quên tắt điện, quên đóng cửa), dùng のを tự nhiên hơn hẳn; còn với 知る (biết tin tức/sự việc), cả のを và ことを đều dùng được.'
        ],
        examples: [
            { jp: '私は 電気を 消す のを 忘れました。', vn: 'Tôi đã quên mất việc tắt điện.', highlight: '消す のを 忘れました', group: '4.1 Vるのを忘れる' },
            { jp: '私は 窓を 閉める のを 忘れました。', vn: 'Tôi đã quên đóng cửa sổ.', highlight: '閉める のを 忘れました', group: '4.1 Vるのを忘れる' },
            { jp: '私は Aさんに 連絡する のを 忘れました。', vn: 'Tôi đã quên liên lạc với anh A.', highlight: '連絡する のを 忘れました', group: '4.1 Vるのを忘れる' },
            { jp: '私は 山田さんが 来年 アメリカへ 出張する の／ことを 知りませんでした。', vn: 'Tôi đã không biết chuyện anh Yamada sang năm đi công tác Mỹ.', highlight: '出張する の／ことを', group: '4.2 ～の／ことを知る' },
            { jp: 'Bさんが 入院している の／ことを 知っていますか。… はい、知っています。', vn: 'Bạn có biết chuyện anh B đang nhập viện không? … Có, tôi biết.', highlight: '入院している の／ことを', group: '4.2 ～の／ことを知る' },
            { jp: '私は 彼が 結婚した の／ことを 知りませんでした。', vn: 'Tôi đã không biết việc anh ấy đã kết hôn.', highlight: '結婚した の／ことを', group: '4.2 ～の／ことを知る' }
        ],
        compareGroup: 'C13',
        compareBrief: 'Danh từ hóa làm tân ngữ (を): 忘れる dùng のを; 知る dùng được cả のを / ことを.',
        searchKeywords: ['nowo', 'no o', 'のを', 'のを忘れる', 'のを知る', 'danh tu hoa', 'bai 25']
    },
    {
        id: 'g25_nowa',
        pattern: '～のは ～ (だ / からだ)',
        variants: ['～のは [N người / vật / ngày / nơi] だ', '～のは ～からだ (nhấn mạnh lý do)', 'Vるのが 好き / 上手 (đi với tính từ)'],
        politeOrSpoken: ['～のは ～です', '～のは ～からです', 'Aな・N なのは ～です'],
        kind: 'single',
        composedOf: ['g20_futsuukei'],
        lessons: ['bai25'],
        level: 'N4',
        topic: 'opinion_quote',
        meaning: 'Người / vật / ngày / nơi / lý do... là ~ (Câu chẻ nhấn mạnh)',
        quickNote: 'Thay thế 人・物・日・所・理由 bằng の để đưa phần cần nhấn mạnh ra cuối câu • Aな/N + なのは',
        formation: [
            { label: 'Động từ / Aい', rule: '【普通形】+ のは + [Thông tin nhấn mạnh] + だ（です）' },
            { label: 'Aな / N', rule: 'Aな / N + なのは + [Thông tin nhấn mạnh] + だ（VD: 一番大切なのは）' },
            { label: 'Nhấn mạnh lý do', rule: '～のは + [Nguyên nhân] + からだ（からです）' }
        ],
        contexts: [
            '1) Biến cả một mệnh đề thành chủ đề (は), thay thế cho các danh từ chung chung như 人 (người), 物 (vật), 日 (ngày), 所 (nơi), 理由 (lý do) để dồn trọng tâm thông tin vào vế sau.',
            '2) Dùng đặt câu hỏi nhấn mạnh: ～のは [だれ / 何 / いつ / どこ / どうして] ですか.',
            '3) Khi đi với các tính từ cảm xúc/năng lực (好き, 上手, 速い...), dùng trợ từ が: Vるのが好きです.'
        ],
        examples: [
            { jp: 'あそこで 歌っている のは アンさんです。', vn: 'Người đang hát ở đằng kia là chị An.', highlight: '歌っている のは', group: '5A. Câu chẻ nhấn mạnh' },
            { jp: '誕生日に 夫から もらいたい のは ケーキと 花です。', vn: 'Thứ tôi muốn nhận từ chồng vào ngày sinh nhật là bánh kem và hoa.', highlight: 'もらいたい のは', group: '5A. Câu chẻ nhấn mạnh' },
            { jp: 'ホーチミン市に 来た のは 4月1日です。', vn: 'Ngày tôi đến TP.HCM là ngày 1 tháng 4.', highlight: '来た のは', group: '5A. Câu chẻ nhấn mạnh' },
            { jp: '初めて 彼に 会った のは ダムセン公園です。', vn: 'Nơi tôi gặp anh ấy lần đầu là công viên Đầm Sen.', highlight: '会った のは', group: '5A. Câu chẻ nhấn mạnh' },
            { jp: '日本語を 勉強している のは 先生に なりたいからです。', vn: 'Lý do tôi đang học tiếng Nhật là vì muốn trở thành giáo viên.', highlight: '勉強している のは ～ からです', group: '5A. Câu chẻ nhấn mạnh' },
            { jp: '一番 大切なのは 何ですか。… 自分の 健康です。', vn: 'Điều quan trọng nhất là gì? … Là sức khỏe của bản thân.', highlight: '大切なのは', group: '5B. Câu hỏi nhấn mạnh' },
            { jp: '宿題を しなかった のは どうしてですか。… 時間が なかったからです。', vn: 'Tại sao bạn lại không làm bài tập? … Là vì không có thời gian.', highlight: 'しなかった のは ～ からです', group: '5B. Câu hỏi nhấn mạnh' }
        ],
        compareGroup: 'C13',
        compareBrief: 'Danh từ hóa làm chủ đề (は) & câu chẻ nhấn mạnh 人・物・日・所・理由 (kèm ～のは～からだ).',
        searchKeywords: ['nowa', 'no wa', 'noga', 'のは', 'なのは', 'のはからだ', 'cau che', 'danh tu hoa', 'bai 25']
    },

    // =========================================================================
    // BÀI 26 (8 mẫu — gồm 2 cụm lồng ghép & đủ 4 mẫu điều kiện)
    // =========================================================================
    {
        id: 'g26_tara_cond',
        pattern: '～たら、～ (Điều kiện)',
        variants: ['Vたら / Vなかったら', 'Aい-かったら / Aい-くなかったら', 'Aな・N だったら / でなかったら'],
        politeOrSpoken: ['もし ～たら、～'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai26'],
        level: 'N4',
        topic: 'condition',
        meaning: 'Nếu... thì... (Giả định phổ thông)',
        quickNote: 'Phổ thông & ÍT HẠN CHẾ NHẤT trong 4 mẫu "Nếu" • A xảy ra xong rồi mới tới B • Vế sau DÙNG ĐƯỢC mệnh lệnh, nhờ vả, ý chí',
        formation: [
            { label: 'Động từ', rule: 'Vた + ら ｜ Phủ định: Vなかった + ら' },
            { label: 'Tính từ い', rule: 'Aい-かったら ｜ Phủ định: Aい-くなかったら (いい → よかったら)' },
            { label: 'Aな / Danh từ', rule: 'Aな・N + だったら ｜ Phủ định: Aな・N + でなかったら' }
        ],
        contexts: [
            'Đặt giả thiết cho một tình huống chưa chắc xảy ra (thường thêm もし ở đầu câu: もし雨が降ったら) hoặc tình huống có thể phát sinh trong tương lai.',
            'Nhấn mạnh trình tự: điều kiện A hoàn thành/xảy ra trước rồi kết quả B mới theo sau.',
            'Ưu điểm lớn nhất: vế sau tự do dùng với たい, ましょう, てください, ませんか, ほうがいい — điều mà ～と không làm được và ～ば bị hạn chế.'
        ],
        examples: [
            { jp: 'もし 雨が 降ったら、試合は 中止に なります。', vn: 'Nếu trời mưa, trận đấu sẽ bị hủy.', highlight: '降ったら', group: '1.1 Khẳng định (V / Aい / Aな・N)' },
            { jp: '宝くじが 当たったら、世界旅行に 行きます。', vn: 'Nếu trúng vé số, tôi sẽ đi du lịch vòng quanh thế giới.', highlight: '当たったら', group: '1.1 Khẳng định (V / Aい / Aな・N)' },
            { jp: '何か 質問が あったら、手を あげてください。', vn: 'Nếu có câu hỏi gì, xin hãy giơ tay lên.', highlight: 'あったら', group: '1.1 Khẳng định (V / Aい / Aな・N)' },
            { jp: '明日、天気が よかったら、ハイキングに 行きます。', vn: 'Ngày mai nếu thời tiết đẹp, tôi sẽ đi dã ngoại.', highlight: 'よかったら', group: '1.1 Khẳng định (V / Aい / Aな・N)' },
            { jp: '仕事が 大変だったら、辞めたほうがいいですよ。', vn: 'Nếu công việc vất vả quá thì bạn nên nghỉ đi.', highlight: '大変だったら', group: '1.1 Khẳng định (V / Aい / Aな・N)' },
            { jp: '薬を 飲まなかったら、病気が 治りません。', vn: 'Nếu không uống thuốc thì bệnh sẽ không khỏi.', highlight: '飲まなかったら', group: '1.2 Phủ định (～なかったら)' },
            { jp: '相手が 彼女でなかったら、結婚したくないです。', vn: 'Nếu đối phương không phải là cô ấy thì tôi không muốn kết hôn.', highlight: '彼女でなかったら', group: '1.2 Phủ định (～なかったら)' },
            { jp: '元気でなかったら、山に 登ることができません。', vn: 'Nếu không khỏe mạnh thì không thể leo núi được.', highlight: '元気でなかったら', group: '1.2 Phủ định (～なかったら)' }
        ],
        compareGroup: 'C01',
        compareBrief: 'Giả định phổ thông nhất, nhấn mạnh A xong rồi tới B; vế sau dùng tự do cho mệnh lệnh, rủ rê, ý chí.',
        searchKeywords: ['tara', 'nakattara', 'dattara', 'たら', 'なかったら', 'neu thi', 'dieu kien', 'gia dinh', 'bai 26']
    },
    {
        id: 'g26_ba',
        pattern: '【条件形】～ば、～',
        variants: ['Vば / Vなければ', 'Aい-ければ / Aい-くなければ', 'Aな・N なら / でなければ'],
        politeOrSpoken: ['Thể điều kiện (条件形)'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai26'],
        level: 'N4',
        topic: 'condition',
        meaning: 'Nếu... thì... (Điều kiện logic / cần thiết)',
        quickNote: 'Nhấn mạnh ĐIỀU KIỆN LOGIC để đạt kết quả (hễ có A thì sẽ ra B) • Hạn chế dùng mệnh lệnh khi vế 1 là động từ ý chí cùng chủ ngữ',
        formation: [
            { label: 'Động từ Nhóm 1', rule: 'Cột う → Cột え + ば (行く → 行けば, 押す → 押せば, 急ぐ → 急げば)' },
            { label: 'Động từ Nhóm 2', rule: 'Bỏ る + れば (食べる → 食べれば)' },
            { label: 'Động từ Nhóm 3', rule: '来る → くれば ｜ する → すれば' },
            { label: 'Tính từ い / Aな・N', rule: 'Aい-ければ (いい→よければ) ｜ Aな・N なら（ば）' },
            { label: 'Phủ định', rule: 'Vなければ ｜ Aい-くなければ ｜ Aな・N でなければ' }
        ],
        contexts: [
            'Nhấn mạnh mối quan hệ điều kiện mang tính logic, quy luật chung hoặc điều kiện cần thiết ("chỉ cần làm A là được B", "nếu không A thì sẽ không B").',
            'Hay dùng cho quy luật tự nhiên (春になれば桜が咲きます), hướng dẫn thao tác (このボタンを押せば出ますよ) và điều kiện giả định chung.',
            'Ràng buộc vế sau: Khi vế 1 là động từ chỉ trạng thái (あれば, 分かれば, できなければ) hoặc tính từ (暑ければ, 安ければ), vế 2 vẫn dùng được yêu cầu/ý chí; nhưng khi vế 1 là hành động ý chí cùng chủ ngữ thì tránh dùng mệnh lệnh/ý chí ở vế 2 (nên dùng たら).'
        ],
        examples: [
            { jp: '春に なれば、桜が 咲きます。', vn: 'Hễ sang xuân là hoa anh đào sẽ nở.', highlight: 'なれば', group: '2.1 Khẳng định (Vば / Aいければ / Nなら)' },
            { jp: 'このボタンを 押せば、出ますよ。', vn: 'Chỉ cần nhấn nút này là tiền thối sẽ ra đấy.', highlight: '押せば', group: '2.1 Khẳng định (Vば / Aいければ / Nなら)' },
            { jp: '毎日 練習すれば、日本語が 上手に なります。', vn: 'Nếu luyện tập mỗi ngày thì tiếng Nhật sẽ giỏi lên.', highlight: '練習すれば', group: '2.1 Khẳng định (Vば / Aいければ / Nなら)' },
            { jp: '明日 つごうが よければ、ぜひ 来てください。', vn: 'Ngày mai nếu thuận tiện thì nhất định hãy đến nhé.', highlight: 'よければ', group: '2.1 Khẳng định (Vば / Aいければ / Nなら)' },
            { jp: '部屋が 静かなら、よく 勉強できます。', vn: 'Nếu phòng yên tĩnh thì có thể học tập tốt.', highlight: '静かなら', group: '2.1 Khẳng định (Vば / Aいければ / Nなら)' },
            { jp: 'タクシーに 乗らなければ、会議の 時間に 間に合いません。', vn: 'Nếu không đi taxi thì sẽ không kịp giờ họp.', highlight: '乗らなければ', group: '2.2 Phủ định (～なければ)' },
            { jp: 'めがねを かけなければ、新聞の 字を 読むことができません。', vn: 'Nếu không đeo kính thì tôi không đọc được chữ trên báo.', highlight: 'かけなければ', group: '2.2 Phủ định (～なければ)' },
            { jp: '女性なら この学校に 入学できますが、女性でなければ 入学できません。', vn: 'Nếu là nữ thì có thể nhập học trường này, còn nếu không phải nữ thì không được.', highlight: '女性なら / 女性でなければ', group: '2.2 Phủ định (～なければ)' }
        ],
        compareGroup: 'C01',
        compareBrief: 'Nhấn mạnh điều kiện logic / điều kiện cần thiết ("chỉ cần A thì B", "không A thì không B").',
        searchKeywords: ['ba', 'reba', 'kereba', 'nakereba', 'ば', 'れば', 'ければ', 'なければ', '条件形', 'neu thi', 'dieu kien', 'bai 26']
    },
    {
        id: 'g26_nara',
        pattern: '【普通形・bỏ だ】なら、～',
        variants: ['Vる / Vない / Vた + なら', 'Aい + なら', 'Aな / N（bỏ だ）+ なら'],
        politeOrSpoken: ['～なら、～'],
        kind: 'single',
        composedOf: ['g20_futsuukei'],
        lessons: ['bai26'],
        level: 'N4',
        topic: 'condition',
        meaning: 'Nếu nói đến ~ / Nếu bạn định ~ thì...',
        quickNote: 'Tiếp lời dựa trên THÔNG TIN / CHỦ ĐỀ đối phương vừa nêu để khuyên, gợi ý hoặc phản ứng • Vế 2 có thể xảy ra TRƯỚC vế 1',
        formation: [
            { label: 'Động từ / Aい', rule: '【普通形】+ なら（VD: 行くなら, 帰らないなら）' },
            { label: 'Aな / Danh từ', rule: 'Aな / N（bỏ だ）+ なら（VD: パソコンなら, トムさんなら）' }
        ],
        contexts: [
            '1) Đón nhận thông tin hay ý định mà đối phương vừa nói (A: Tôi sắp ra cửa hàng tiện lợi → B: Nếu đi thì tôi đi cùng nhé) để đưa ra phản ứng, lời khuyên hoặc đề nghị giúp đỡ.',
            '2) Giới hạn chủ đề bằng Nなら ("Nếu nói về N thì...": パソコンならFPTで買ったほうがいいと思います / 楽器ならギターができます).',
            'Điểm đặc biệt so với たら: Với なら, hành động ở vế 2 có thể thực hiện TRƯỚC khi vế 1 xảy ra (VD: ハノイへ行くなら、飛行機が便利ですよ — chọn máy bay trước khi đi Hà Nội).'
        ],
        examples: [
            { jp: 'ハノイへ 行くなら、飛行機が 便利ですよ。', vn: 'Nếu đi Hà Nội thì máy bay tiện lợi lắm đấy.', highlight: '行くなら', group: '4A. Gợi ý / Giới hạn chủ đề' },
            { jp: '週末、田舎へ 帰らないなら、私の家に 遊びに 来てください。', vn: 'Cuối tuần nếu không về quê thì hãy đến nhà tôi chơi nhé.', highlight: '帰らないなら', group: '4A. Gợi ý / Giới hạn chủ đề' },
            { jp: 'パソコンなら、FPTで 買ったほうがいいと思います。', vn: 'Nếu nói về mua máy tính thì tôi nghĩ nên mua ở FPT.', highlight: 'パソコンなら', group: '4A. Gợi ý / Giới hạn chủ đề' },
            { jp: 'A: 今 コンビニに 行きます。 B: コンビニに 行くなら、私も 一緒に 行きます。', vn: 'A: Giờ tôi ra cửa hàng tiện lợi. B: Nếu bạn đi thì tôi cũng đi cùng.', highlight: '行くなら', group: '4B. Hội thoại tiếp lời' },
            { jp: 'A: 今日、すしを 作ります。 B: すしを 作るなら、手伝いましょうか。', vn: 'A: Hôm nay tôi làm sushi. B: Nếu làm sushi thì để tôi phụ nhé?', highlight: '作るなら', group: '4B. Hội thoại tiếp lời' },
            { jp: 'A: トムさんは どこですか。 B: トムさんなら、さっき 帰りました。', vn: 'A: Anh Tom đâu rồi? B: Nếu hỏi anh Tom thì anh ấy vừa mới về rồi.', highlight: 'トムさんなら', group: '4B. Hội thoại tiếp lời' }
        ],
        compareGroup: 'C01',
        compareBrief: 'Tiếp lời dựa trên thông tin/chủ đề đối phương nêu để khuyên hoặc phản ứng (vế 2 có thể xảy ra trước vế 1).',
        searchKeywords: ['nara', 'なら', 'neu noi den', 'neu ban dinh', 'dieu kien', 'bai 26']
    },
    {
        id: 'g26_to',
        pattern: '【普通形・hiện tại】と、～',
        variants: ['Vる / Vない + と', 'Aい + と', 'Aな・N + だと'],
        politeOrSpoken: ['～と、～'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai26'],
        level: 'N4',
        topic: 'condition',
        meaning: 'Hễ / Cứ... thì... (Kết quả tất yếu / Tự nhiên)',
        quickNote: 'Kết quả TẤT YẾU (máy móc, chỉ đường, quy luật thiên nhiên, thói quen) • Vế sau TUYỆT ĐỐI KHÔNG dùng ý chí, mệnh lệnh, nhờ vả',
        formation: [
            { label: 'Động từ', rule: 'Vる / Vない（hiện tại）+ と、～ (KHÔNG chia quá khứ Vた trước と)' },
            { label: 'Aい / Aな・N', rule: 'Aい + と ｜ Aな・N + だと' }
        ],
        contexts: [
            '1) Thao tác máy móc / cơ học: nhấn nút là cửa mở, vặn sang phải là tiếng to lên.',
            '2) Chỉ đường: đi thẳng là thấy công viên, rẽ trái ở góc kia là có tiệm hoa.',
            '3) Quy luật thiên nhiên / vật lý: sang xuân hoa nở, băng tan thành nước, mặt trời mọc là sáng lên.',
            '4) Thói quen / phản ứng lặp đi lặp lại của cá nhân: cứ đọc sách chữ Hán là buồn ngủ, không tắt đèn thì không ngủ được.',
            'Cấm kỵ quan trọng: Vế sau KHÔNG được chứa ý chí người nói (たい, ましょう, てください, つもり, ほうがいい).'
        ],
        examples: [
            { jp: 'このボタンを 押すと、ドアが 開きます。', vn: 'Cứ nhấn nút này là cửa sẽ mở.', highlight: '押すと', group: '5.1 Máy móc / Thao tác' },
            { jp: 'このつまみを 右に 回すと、音が 大きくなります。', vn: 'Hễ vặn núm này sang phải là âm lượng sẽ to lên.', highlight: '回すと', group: '5.1 Máy móc / Thao tác' },
            { jp: 'この道を まっすぐ 行くと、目の前に 公園が あります。', vn: 'Cứ đi thẳng con đường này là trước mặt sẽ có công viên.', highlight: '行くと', group: '5.2 Chỉ đường' },
            { jp: 'あの交差点を 右へ 曲がって、20メートルぐらい 行くと、銀行が あります。', vn: 'Rẽ phải ở ngã tư kia rồi đi khoảng 20 mét là có ngân hàng.', highlight: '行くと', group: '5.2 Chỉ đường' },
            { jp: '氷が とけると、水に なります。', vn: 'Băng cứ tan ra là thành nước.', highlight: 'とけると', group: '5.3 Quy luật tự nhiên' },
            { jp: '一日中 パソコンを 使うと、目が 痛くなります。', vn: 'Cứ dùng máy tính suốt cả ngày là mắt bị đau.', highlight: '使うと', group: '5.4 Kết quả tất yếu & Phản ứng' },
            { jp: '漢字の 本を 読むと、眠くなります。', vn: 'Cứ đọc sách chữ Hán là tôi lại buồn ngủ.', highlight: '読むと', group: '5.4 Kết quả tất yếu & Phản ứng' },
            { jp: '電気を 消さないと、寝ることができません。', vn: 'Hễ không tắt đèn là tôi không thể ngủ được.', highlight: '消さないと', group: '5.4 Kết quả tất yếu & Phản ứng' }
        ],
        compareGroup: 'C01',
        compareBrief: 'Kết quả tất yếu, máy móc, chỉ đường, quy luật tự nhiên; vế sau CẤM dùng ý chí / mệnh lệnh.',
        searchKeywords: ['to', 'vru to', 'vnai to', 'と', 'he cu thi', 'chi duong', 'dieu kien', 'bai 26']
    },
    {
        id: 'g26_ba_tara_ii',
        pattern: '[NVT] Vば / Vたら いいですか',
        variants: ['[NVT] + Vば いいですか', '[NVT] + Vたら いいですか', 'Thực chiến: ～んですが、[NVT] Vば / Vたら いいですか'],
        politeOrSpoken: ['～ばいいですか / ～たらいいですか', 'Trả lời: ～ばいいです / ～たらいいです'],
        kind: 'compound',
        composedOf: ['g26_ba', 'g26_tara_cond'],
        lessons: ['bai26'],
        level: 'N4',
        topic: 'condition',
        meaning: 'Nên làm thế nào / ở đâu / khi nào thì được?',
        quickNote: 'Cụm lồng ghép xin lời khuyên / chỉ thị • Vばいいですか và Vたらいいですか dùng thay nhau được (thường mở đầu bằng ～んですが、)',
        formation: [
            { label: 'Câu hỏi', rule: '（～んですが、）+ [NVT: どこ・いつ・だれ・何・どう] + Vば / Vたら + いいですか' },
            { label: 'Trả lời', rule: 'Vば / Vたら + いいです（よ）' }
        ],
        contexts: [
            'Dùng khi phân vân không biết nên làm cách nào, mua ở đâu, hỏi ai hay đi lúc nào để xin đối phương chỉ dẫn cụ thể.',
            'Rất hay kết hợp mở đầu bằng ～たいんですが / ～したんですが để nêu rõ tình huống trước khi hỏi.'
        ],
        examples: [
            { jp: 'ベトナム人が 結婚する時、どんな 物を あげればいいですか。', vn: 'Khi người Việt Nam kết hôn thì nên tặng món quà gì ạ?', highlight: 'あげればいいですか' },
            { jp: '留学したいんですが、だれに 相談すればいいですか。', vn: 'Em muốn đi du học, em nên trao đổi với ai thì được ạ?', highlight: '相談すればいいですか' },
            { jp: 'タクシーに 忘れ物を したんですが、どうすればいいですか。', vn: 'Tôi để quên đồ trên taxi rồi, giờ phải làm thế nào đây?', highlight: 'どうすればいいですか' },
            { jp: '上着を 買いたいんですが、どこで 買ったらいいですか。', vn: 'Tôi muốn mua áo khoác, nên mua ở đâu thì tốt ạ?', highlight: '買ったらいいですか' },
            { jp: 'キャンプに 行く時、何を 持って行ったらいいですか。', vn: 'Khi đi cắm trại thì nên mang theo những gì ạ?', highlight: '持って行ったらいいですか' },
            { jp: 'サパへ 行きたいんですが、いつ 行ったらいいですか。', vn: 'Tôi muốn đi Sa Pa, nên đi vào lúc nào thì đẹp ạ?', highlight: '行ったらいいですか' }
        ],
        compareGroup: 'C07',
        compareBrief: 'Đặt câu hỏi xin lời khuyên / hướng dẫn cụ thể từ đối phương.',
        searchKeywords: ['baiidesuka', 'taraiidesuka', 'ばいいですか', 'たらいいですか', 'nen lam the nao', 'xin loi khuyen', 'long ghep', 'bai 26']
    },
    {
        id: 'g26_ba_hodo',
        pattern: 'Vば Vるほど / Aいければ Aいほど / Aななら Aなほど',
        variants: ['Vば Vるほど', 'Aい-ければ Aいほど', 'Aな なら Aなほど'],
        politeOrSpoken: ['～ば ～ほど、～'],
        kind: 'single',
        composedOf: ['g26_ba'],
        lessons: ['bai26'],
        level: 'N4',
        topic: 'condition',
        meaning: 'Càng... càng...',
        quickNote: 'Mức độ A tăng bao nhiêu thì kết quả B cũng tăng tỷ lệ thuận bấy nhiêu (lặp cùng 1 động từ / tính từ)',
        formation: [
            { label: 'Động từ', rule: 'Vば + Vる + ほど、～ (VD: 勉強すれば勉強するほど)' },
            { label: 'Tính từ い', rule: 'Aい-ければ + Aい + ほど、～ (VD: 安ければ安いほど)' },
            { label: 'Tính từ な', rule: 'Aな + なら + Aな + ほど、～ (VD: 簡単なら簡単なほど)' }
        ],
        contexts: [
            'Diễn tả mối quan hệ tỷ lệ thuận: khi mức độ ở vế A càng tăng (hoặc càng giảm) thì mức độ ở vế B cũng thay đổi tương ứng.',
            'Vế đầu có thể lược bớt trong văn nói (VD: 安いほどいいです), nhưng dạng đầy đủ lặp 2 lần nhấn mạnh rất rõ.'
        ],
        examples: [
            { jp: '日本語は 勉強すれば 勉強するほど、面白くなります。', vn: 'Tiếng Nhật càng học càng thấy thú vị.', highlight: '勉強すれば 勉強するほど' },
            { jp: '部屋は 広ければ 広いほど いいです。', vn: 'Phòng thì càng rộng càng tốt.', highlight: '広ければ 広いほど' },
            { jp: '操作は 簡単なら 簡単なほど 使いやすいです。', vn: 'Thao tác càng đơn giản thì càng dễ sử dụng.', highlight: '簡単なら 簡単なほど' }
        ],
        compareGroup: null,
        compareBrief: '',
        searchKeywords: ['bahodo', 'ba hodo', 'ばほど', 'cang cang', 'ty le thuan', 'bai 26']
    },
    {
        id: 'g26_tara_doudesuka',
        pattern: 'Vたら どうですか',
        variants: ['Vた + ら + どうですか'],
        politeOrSpoken: ['Vたら どうですか (lịch sự)', 'Vたら どう？ (thân mật)'],
        kind: 'single',
        composedOf: ['g26_tara_cond'],
        lessons: ['bai26'],
        level: 'N4',
        topic: 'condition',
        meaning: 'Sao bạn không làm V thử xem? (Gợi ý nhẹ)',
        quickNote: 'Lời GỢI Ý mở, nhẹ nhàng, không ép buộc • Nhẹ hơn ～ほうがいい (khuyên trực tiếp) nhưng có thêm sắc thái đề xuất phương án',
        formation: [
            { label: 'Động từ', rule: 'Vた + ら + どうですか' }
        ],
        contexts: [
            'Đưa ra gợi ý, đề xuất hướng giải quyết cho người đang gặp khó khăn hoặc phân vân (mục もう少し読みましょう Bài 26).',
            'Hay kết hợp với mệnh đề điều kiện なら / たら hoặc nguyên nhân から ở phía trước.'
        ],
        examples: [
            { jp: '熱が まだ あるなら、今日も 学校を 休んだらどうですか。', vn: 'Nếu vẫn còn sốt thì hôm nay bạn nghỉ học thì sao?', highlight: '休んだらどうですか' },
            { jp: 'いい 天気ですから、外で 遊んだらどうですか。', vn: 'Trời đẹp thế này, sao không ra ngoài chơi đi?', highlight: '遊んだらどうですか' },
            { jp: 'もっと やせたかったら、食べる 量を 減らしたらどうですか。', vn: 'Nếu muốn gầy hơn nữa thì sao bạn không thử giảm lượng ăn đi?', highlight: '減らしたらどうですか' }
        ],
        compareGroup: 'C07',
        compareBrief: 'Lời gợi ý mở, nhẹ nhàng ("sao bạn không làm...?") — ít áp đặt hơn ～ほうがいい.',
        searchKeywords: ['taradoudesuka', 'たらどうですか', 'sao khong', 'goi y', 'bai 26']
    },
    {
        id: 'g26_temitara_doudesuka',
        pattern: 'Vて みたら どうですか',
        variants: ['Vて + みたら + どうですか'],
        politeOrSpoken: ['Vてみたらどうですか'],
        kind: 'compound',
        composedOf: ['g25_te_miru', 'g26_tara_doudesuka'],
        lessons: ['bai26'],
        level: 'N4',
        topic: 'condition',
        meaning: 'Sao bạn không làm thử V xem sao?',
        quickNote: 'Cụm lồng ghép (Vてみる + ～たらどうですか) • Gợi ý cực mềm ("thử làm xem thế nào"), giữ quyền quyết định cho người nghe',
        formation: [
            { label: 'Động từ', rule: 'Vて + みたら + どうですか' }
        ],
        contexts: [
            'Kết hợp sắc thái "làm thử" của Vてみる và "gợi ý mở" của ～たらどうですか, tạo nên cách khuyên nhủ cực kỳ lịch sự, thoải mái.',
            'Rất hay dùng khi gợi ý đối phương thử đi khám bác sĩ, thử hỏi thầy, thử tìm việc mới...'
        ],
        examples: [
            { jp: '最近、体の 調子が 良くないですね。病院へ 行ってみたらどうですか。', vn: 'Dạo này sức khỏe bạn không tốt nhỉ. Sao bạn không thử đi bệnh viện khám xem sao?', highlight: '行ってみたらどうですか' },
            { jp: '分からないなら、一度 先生に 相談してみたらどうですか。', vn: 'Nếu không rõ thì sao bạn không thử trao đổi với thầy một lần xem sao?', highlight: '相談してみたらどうですか' }
        ],
        compareGroup: 'C07',
        compareBrief: 'Gợi ý mềm nhất trong nhóm lời khuyên ("sao không thử làm xem sao?").',
        searchKeywords: ['temitaradoudesuka', 'てみたらどうですか', 'thu xem sao', 'goi y mem', 'long ghep', 'bai 26']
    },

    // =========================================================================
    // BÀI 27 (5 mẫu — gồm 1 cụm lồng ghép)
    // =========================================================================
    {
        id: 'g27_vji_teiru',
        pattern: 'Nが V自 ている',
        variants: ['Nが + V自（tự động từ）+ ている'],
        politeOrSpoken: ['Nが V自 ています'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai27'],
        level: 'N4',
        topic: 'state_action',
        meaning: 'N đang ở trong trạng thái... (Trạng thái kết quả tự nhiên)',
        quickNote: 'Dùng TỰ ĐỘNG TỪ + が • Mô tả hiện trạng đang thấy trước mắt, KHÔNG xét ai làm (khác V他てある có chủ ý)',
        formation: [
            { label: 'Cấu trúc', rule: 'N（đối tượng）+ が + V自て + いる（います）' }
        ],
        contexts: [
            'Miêu tả trạng thái hiện tại là kết quả của một biến đổi đã xảy ra trước đó (đèn đang bật, cửa đang đóng, kính đang vỡ, cây bị đổ, sàn bị ướt).',
            'Khác hoàn toàn với Vている (Bài 18: hành động đang diễn ra) và V他てある (Bài 27: kết quả hành động có chủ ý của ai đó).'
        ],
        examples: [
            { jp: 'あそこに 車が 止まっています。', vn: 'Ở đằng kia có một chiếc ô tô đang đậu.', highlight: '止まっています' },
            { jp: 'あっ、電気が 点いているよ。', vn: 'Á, đèn đang bật kìa.', highlight: '点いている' },
            { jp: 'かばんの 口が 開いていますよ。', vn: 'Miệng túi xách đang mở kìa bạn.', highlight: '開いています' },
            { jp: '窓ガラスが 割れています。', vn: 'Kính cửa sổ đang bị vỡ.', highlight: '割れています' },
            { jp: 'テレビが 壊れています。', vn: 'Ti vi đang bị hỏng.', highlight: '壊れています' },
            { jp: '床が ぬれていますね。', vn: 'Sàn nhà đang bị ướt nhỉ.', highlight: 'ぬれています' }
        ],
        compareGroup: 'C04',
        compareBrief: 'Tự động từ + が: mô tả hiện trạng kết quả đang hiện hữu trước mắt, không xét ai làm.',
        searchKeywords: ['vjiteiru', 'jidoushi teiru', '自ている', 'ています', 'trang thai ket qua', 'tu dong tu', 'bai 27']
    },
    {
        id: 'g27_vta_tearu',
        pattern: 'Nが V他 てある',
        variants: ['Nơi chốn に Nが V他 てある', 'Nは Nơi chốn に V他 てある (đảo chủ đề)'],
        politeOrSpoken: ['～てあります'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai27'],
        level: 'N4',
        topic: 'state_action',
        meaning: 'Đã được làm sẵn... (Trạng thái kết quả có chủ ý)',
        quickNote: 'Dùng THA ĐỘNG TỪ • Nhấn mạnh ai đó đã CỐ Ý làm sẵn từ trước và kết quả vẫn còn đó (khác V自ている tự nhiên & V他ておく hành động chuẩn bị)',
        formation: [
            { label: 'Giới thiệu (2.1)', rule: '[Nơi chốn] に + N + が + V他て + ある（あります）' },
            { label: 'Chủ đề hóa (2.2)', rule: 'N + は + [Nơi chốn] に + V他て + ある（あります）' }
        ],
        contexts: [
            '1) Mô tả trạng thái tồn tại của đồ vật là kết quả do ai đó cố ý sắp đặt (trên tường có dán bản đồ, trên bàn có bày trái cây, trong vở có viết sẵn tên).',
            '2) Diễn tả việc chuẩn bị đã hoàn tất sẵn sàng trước đó (bia đã được ướp lạnh sẵn trong tủ lạnh, khách sạn cho chuyến công tác tuần sau đã đặt xong sẵn).',
            'Phân biệt 2.1 và 2.2: Khi giới thiệu vật gì đang ở đâu dùng NにNがVてある; khi cả 2 đã biết vật N và nói nó đang được đặt ở đâu dùng NはNにVてある.'
        ],
        examples: [
            { jp: 'ノートに 名前が 書いてあります。', vn: 'Trong vở có viết sẵn tên.', highlight: '名前が 書いてあります', group: '2.1 Nに Nが V他てあります' },
            { jp: '教室の 壁に 地図が はってあります。', vn: 'Trên tường lớp học có dán bản đồ.', highlight: '地図が はってあります', group: '2.1 Nに Nが V他てあります' },
            { jp: 'テーブルの 上に 果物が 置いてあります。', vn: 'Trên bàn có đặt sẵn trái cây.', highlight: '果物が 置いてあります', group: '2.1 Nに Nが V他てあります' },
            { jp: 'ビールは 冷蔵庫に 冷やしてあります。', vn: 'Bia thì đã được ướp lạnh sẵn trong tủ lạnh rồi.', highlight: 'ビールは ～ 冷やしてあります', group: '2.2 Nは Nに V他てあります' },
            { jp: '写真は 本棚に 飾ってあります。', vn: 'Ảnh thì được trưng bày trên kệ sách.', highlight: '写真は ～ 飾ってあります', group: '2.2 Nは Nに V他てあります' },
            { jp: '来週の 出張の ホテルは もう 予約してあります。', vn: 'Khách sạn cho chuyến công tác tuần sau đã được đặt sẵn rồi.', highlight: 'ホテルは ～ 予約してあります', group: '2.2 Nは Nに V他てあります' }
        ],
        compareGroup: 'C04',
        compareBrief: 'Tha động từ + が/は: nhấn mạnh kết quả hiện tại của hành động có chủ ý đã làm từ trước.',
        searchKeywords: ['tearu', 'tearimasu', 'てある', 'てあります', 'ket qua co chu y', 'tha dong tu', 'bai 27']
    },
    {
        id: 'g27_vta_teoku',
        pattern: 'Nを V他 ておく (Vとく / Vどく)',
        variants: ['Chuẩn bị trước (～前に / ～までに)', 'Thu dọn sau khi dùng (～たら / ～後で)', 'Để nguyên trạng (そのままにしておく)'],
        politeOrSpoken: ['Vておきます / Vておいてください', 'Văn nói: Vとく / Vどく → Vといて / Vどいて'],
        kind: 'variant_group',
        composedOf: [],
        lessons: ['bai27'],
        level: 'N4',
        topic: 'state_action',
        meaning: 'Làm sẵn trước / Thu dọn lại cho lần sau / Cứ để nguyên',
        quickNote: 'Nhấn mạnh HÀNH ĐỘNG chủ động làm sẵn (đi với を) • 3 tình huống + văn nói rút gọn ておく→とく, でおく→どく',
        formation: [
            { label: 'Dạng chuẩn', rule: 'Nを + V他て + おく（おきます / おいてください）' },
            { label: 'Văn nói rút gọn', rule: '～ておく → ～とく (片付けとく, 消しとく, 戻しとく) ｜ ～でおく → ～どく (読んどく)' },
            { label: 'Yêu cầu văn nói', rule: '～ておいて → ～といて ｜ ～でおいて → ～どいて (読んどいて)' }
        ],
        contexts: [
            '1) Chuẩn bị trước cho một việc sắp tới (thường đi với ～までに, ～前に): đọc trước sách, tìm hiểu trước trên mạng, ôn bài trước kỳ thi.',
            '2) Xử lý / cất gọn lại sau khi dùng xong để tiện cho lần sau (thường đi với ～たら, ～の後で): dùng kéo xong cất về chỗ cũ, tan học tắt điện.',
            '3) Giữ nguyên hiện trạng hiện có (rất hay dùng cụm そのままにしておいてください: cứ để nguyên như vậy nhé, cứ để TV bật nhé).'
        ],
        examples: [
            { jp: '来週の 授業までに、この本を 読んでおいてください。', vn: 'Trước buổi học tuần sau hãy đọc sẵn cuốn sách này nhé.', highlight: '読んでおいてください', group: '3.1 Chuẩn bị sẵn trước' },
            { jp: '旅行の 前に、インターネットで いろいろ 調べておきます。', vn: 'Trước chuyến du lịch tôi sẽ tìm hiểu trước nhiều thứ trên mạng.', highlight: '調べておきます', group: '3.1 Chuẩn bị sẵn trước' },
            { jp: '試験の 前に、よく 復習しておいてください。', vn: 'Trước kỳ thi hãy ôn tập kỹ sẵn nhé.', highlight: '復習しておいてください', group: '3.1 Chuẩn bị sẵn trước' },
            { jp: 'はさみを 使ったら、元の 所に 戻しておいてください。', vn: 'Dùng kéo xong thì hãy để lại về chỗ cũ nhé.', highlight: '戻しておいてください', group: '3.2 Cất gọn / Xử lý sau khi xong' },
            { jp: '仕事が 終わったら、机の 上を 片付けておいてください。', vn: 'Làm việc xong thì hãy dọn gọn mặt bàn nhé.', highlight: '片付けておいてください', group: '3.2 Cất gọn / Xử lý sau khi xong' },
            { jp: 'A: この本を 片付けてもいいですか。 B: 後で 使いますから、そのままにしておいてください。', vn: 'A: Tôi cất sách này đi được không? B: Chút nữa tôi còn dùng nên cứ để nguyên thế nhé.', highlight: 'そのままにしておいてください', group: '3.3 Giữ nguyên trạng thái' },
            { jp: 'A: テレビを 消してもいいですか。 B: もうすぐ ニュースの 時間ですから、つけておいてください。', vn: 'A: Tôi tắt TV được không? B: Sắp đến giờ thời sự rồi nên cứ để bật nhé.', highlight: 'つけておいてください', group: '3.3 Giữ nguyên trạng thái' },
            { jp: '本を 読んだら、本棚に 戻しといて。', vn: 'Đọc sách xong thì cất lên giá giúp nhé. (Văn nói rút gọn)', highlight: '戻しといて', group: 'Văn nói (～とく / ～といて)' }
        ],
        compareGroup: 'C04',
        compareBrief: 'Tha động từ + を: hành động chủ động làm sẵn trước, cất gọn cho lần sau hoặc cứ để nguyên.',
        searchKeywords: ['teoku', 'teokimasu', 'toku', 'doku', 'toite', 'ておく', 'ておきます', 'とく', 'どく', 'lam san', 'de nguyen', 'bai 27']
    },
    {
        id: 'g27_teoita_hougaii',
        pattern: 'Vて おいた ほうがいい',
        variants: ['Vて おいた ほうがいい（よ / と思う）'],
        politeOrSpoken: ['Vておいたほうがいいですよ'],
        kind: 'compound',
        composedOf: ['g27_vta_teoku', 'g25_hougaii'],
        lessons: ['bai27'],
        level: 'N4',
        topic: 'state_action',
        meaning: 'Nên chuẩn bị làm sẵn V trước đi',
        quickNote: 'Cụm lồng ghép (Vておく + Vたほうがいい) • Khuyên đối phương nên làm sẵn một việc trước mốc thời gian (～前に / ～までに)',
        formation: [
            { label: 'Cấu trúc', rule: '[Mốc thời gian] 前に / までに、Vて + おいた + ほうがいい（ですよ / と思います）' }
        ],
        contexts: [
            'Nhấn mạnh lời khuyên mang tính chuẩn bị sớm (thu thập tài liệu trước khi viết luận, kiểm tra kỹ trước khi nộp báo cáo, đặt vé trước kỳ nghỉ).',
            'Xuất hiện trực tiếp trong phần ví dụ trọng tâm mục 3.1 trang 12 giáo trình Đông Du.'
        ],
        examples: [
            { jp: '論文を 書く 前に、資料を 集めておいたほうがいいですよ。', vn: 'Trước khi viết luận văn, bạn nên thu thập tài liệu sẵn đi nhé.', highlight: '集めておいたほうがいいですよ' },
            { jp: 'レポートを 出す 前に、チェックしておいたほうがいいですよ。', vn: 'Trước khi nộp báo cáo, bạn nên kiểm tra lại sẵn đi nhé.', highlight: 'チェックしておいたほうがいいですよ' }
        ],
        compareGroup: 'C04',
        compareBrief: 'Cụm lồng ghép khuyên nên chủ động chuẩn bị sẵn trước khi làm việc chính.',
        searchKeywords: ['teoitahougaii', 'ておいたほうがいい', 'nen chuan bi san', 'long ghep', 'bai 27']
    },
    {
        id: 'g27_mama',
        pattern: 'Vた / Vない / Nの まま(で)',
        variants: ['Vた まま', 'Vない まま', 'Nの まま（で）', 'このまま (cứ thế này)'],
        politeOrSpoken: ['～まま、～'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai27'],
        level: 'N4',
        topic: 'state_action',
        meaning: 'Cứ để nguyên trạng thái ~ mà làm việc khác',
        quickNote: 'Giữ nguyên trạng thái ban đầu KHÔNG thay đổi (thường là sơ suất/bất thường như để nguyên kính đi tắm, hoặc giữ nguyên bản chất như ăn nguyên vỏ)',
        formation: [
            { label: 'Động từ', rule: 'Vた + まま ｜ Vない + まま (không thêm で)' },
            { label: 'Danh từ', rule: 'N + の + まま（で）(VD: 皮のまま, くつのまま, 生のまま) ｜ このまま (cứ thế này)' }
        ],
        contexts: [
            '1) Vたまま: Trạng thái lẽ ra nên thay đổi trước khi làm hành động sau, nhưng lại cứ để nguyên (đi nguyên dép lê tới trường, bật nguyên máy lạnh đi ra ngoài, mặc nguyên vest đi ngủ).',
            '2) Nのまま(で): Giữ nguyên trạng thái tự nhiên / bản gốc (ăn táo nguyên vỏ, ăn rau sống, đừng mang nguyên giày vào phòng).',
            '3) このまま: "Cứ giữ nguyên như thế này" (VD: このままずっと君と一緒にいたい).'
        ],
        examples: [
            { jp: '今朝、スリッパを 履いたまま、学校に 来ました。', vn: 'Sáng nay tôi đi nguyên dép lê đến trường.', highlight: '履いたまま', group: '4.1 Vたまま' },
            { jp: '食べ物を 口に 入れたまま、話してはだめです。', vn: 'Không được vừa ngậm nguyên thức ăn trong miệng vừa nói chuyện.', highlight: '入れたまま', group: '4.1 Vたまま' },
            { jp: '昨日、めがねを かけたまま、おふろに 入りました。', vn: 'Hôm qua tôi đeo nguyên kính vào bồn tắm.', highlight: 'かけたまま', group: '4.1 Vたまま' },
            { jp: 'おととい、エアコンを つけたまま、出かけました。', vn: 'Hôm kia tôi để nguyên máy lạnh bật rồi đi ra ngoài.', highlight: 'つけたまま', group: '4.1 Vたまま' },
            { jp: '夕べ、疲れていたから、スーツを 着たまま 寝ました。', vn: 'Tối qua vì mệt nên tôi mặc nguyên bộ vest đi ngủ.', highlight: '着たまま', group: '4.1 Vたまま' },
            { jp: 'リンゴは 皮のまま（で）食べるほうが おいしいです。', vn: 'Táo thì để nguyên vỏ ăn sẽ ngon hơn.', highlight: '皮のまま', group: '4.2 Nのまま(で) & このまま' },
            { jp: 'くつのまま（で）部屋に 入らないでください。', vn: 'Xin đừng đi nguyên giày vào phòng.', highlight: 'くつのまま', group: '4.2 Nのまま(で) & このまま' },
            { jp: 'この野菜は 生のまま（で）食べても おいしいです。', vn: 'Loại rau này ăn sống nguyên như vậy cũng ngon.', highlight: '生のまま', group: '4.2 Nのまま(で) & このまま' },
            { jp: 'このままずっと 君と 一緒に いたい。', vn: 'Tôi muốn cứ thế này mãi ở bên cậu.', highlight: 'このまま', group: '4.2 Nのまま(で) & このまま' }
        ],
        compareGroup: 'C04',
        compareBrief: 'Giữ nguyên trạng thái ban đầu không thay đổi khi thực hiện hành động khác (sơ suất hoặc giữ nguyên bản).',
        searchKeywords: ['mama', 'vtamama', 'nomama', 'konomama', 'まま', 'たまま', 'のまま', 'giu nguyen', 'de nguyen', 'bai 27']
    },

    // =========================================================================
    // BÀI 28 (9 mẫu — gồm 1 cụm lồng ghép trọng tâm)
    // =========================================================================
    {
        id: 'g28_kanoukei',
        pattern: 'V可能形 (Thể khả năng)',
        variants: ['Nhóm 1: う→え+る', 'Nhóm 2: る→られる', 'Nhóm 3: する→できる・来る→来られる'],
        politeOrSpoken: ['V可能ます / V可能ません'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai28'],
        level: 'N4',
        topic: 'ability_change',
        meaning: 'Có thể làm V (năng lực & hoàn cảnh cho phép)',
        quickNote: 'Gọn hơn Vことができる • Tân ngữ đổi を → が, còn trợ từ で giữ nguyên (カードで払える) • Chia như động từ Nhóm 2',
        formation: [
            { label: 'Nhóm 1', rule: 'Âm cuối cột う → cột え + る (話す→話せる, 行く→行ける, 泳ぐ→泳げる, 運ぶ→運べる)' },
            { label: 'Nhóm 2', rule: 'Bỏ る + られる (食べる→食べられる, 寝る→寝られる)' },
            { label: 'Nhóm 3', rule: 'する → できる ｜ 来る（くる）→ 来られる（こられる）' },
            { label: 'Trợ từ', rule: 'Nを V → Nが V可能形 (写真を撮る → 写真が撮れる) ｜ Trợ từ khác giữ nguyên (カードで払える)' }
        ],
        contexts: [
            '1) Diễn tả năng lực, kỹ năng bản thân (nói tiếng Nhật, bơi 200m, ăn đồ cay, tự đi một mình).',
            '2) Diễn tả khả năng cho phép hoặc không cho phép theo hoàn cảnh / quy định (không được chụp ảnh ở bảo tàng, thanh toán bằng thẻ được, bận họp nên không nghe máy được).',
            'Mọi động từ sau khi chuyển sang Thể khả năng đều chia như động từ Nhóm 2 (話せる → 話せます / 話せない / 話せた).'
        ],
        examples: [
            { jp: '私は 日本語が 少し 話せます。', vn: 'Tôi có thể nói một chút tiếng Nhật.', highlight: '日本語が ～ 話せます', group: '1.1 Năng lực cá nhân' },
            { jp: 'ランさんは 200メートル 泳げます。', vn: 'Chị Lan có thể bơi 200 mét.', highlight: '泳げます', group: '1.1 Năng lực cá nhân' },
            { jp: '妹は 辛い 物が 食べられます。', vn: 'Em gái tôi ăn được đồ cay.', highlight: '食べられます', group: '1.1 Năng lực cá nhân' },
            { jp: '美術館で 写真が 撮れません。', vn: 'Ở bảo tàng mỹ thuật không thể chụp ảnh.', highlight: '写真が 撮れません', group: '1.2 Hoàn cảnh & Quy định (を→が / で giữ nguyên)' },
            { jp: 'このスーパーは カードで 払えます。', vn: 'Siêu thị này có thể thanh toán bằng thẻ.', highlight: 'カードで 払えます', group: '1.2 Hoàn cảnh & Quy định (を→が / で giữ nguyên)' },
            { jp: 'ここには 車が 止められません。', vn: 'Ở đây không thể đậu xe.', highlight: '止められません', group: '1.2 Hoàn cảnh & Quy định (を→が / で giữ nguyên)' },
            { jp: 'さっきは 会議中だったから、電話に 出られませんでした。', vn: 'Lúc nãy đang họp nên tôi không thể nghe điện thoại.', highlight: '出られませんでした', group: '1.2 Hoàn cảnh & Quy định (を→が / で giữ nguyên)' }
        ],
        compareGroup: 'C05',
        compareBrief: 'Ngắn gọn, tự nhiên trong hội thoại; đổi を→が và dùng cho cả năng lực lẫn hoàn cảnh cho phép.',
        searchKeywords: ['kanoukei', 'the kha nang', '可能形', 'co the', 'wo ga', 'bai 28']
    },
    {
        id: 'g28_n_ga_dekiru',
        pattern: 'Nが できる (Hoàn thành / Hình thành mới)',
        variants: ['Nが できた (đã xong / đã có mới)', 'Nが できる (sẽ xong)'],
        politeOrSpoken: ['Nが できました / Nが できます'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai28'],
        level: 'N4',
        topic: 'ability_change',
        meaning: 'Đã làm xong / Mới xây xong / Có (bạn, người yêu) mới',
        quickNote: 'KHÁC với nghĩa "có thể" (Bài 13) • Ở đây できる mang nghĩa hoàn tất, xuất hiện mới hoặc tạo lập mối quan hệ mới',
        formation: [
            { label: 'Cấu trúc', rule: 'N（sản phẩm / công trình / mối quan hệ）+ が + できる（できました）' }
        ],
        contexts: [
            '1) Hoàn thành một việc hay món ăn (sửa máy ảnh xong, nấu cơm xong, làm xong báo cáo/bài tập).',
            '2) Xuất hiện công trình / cơ sở mới (gần nhà mới mọc lên siêu thị, gần ga mới xây bảo tàng).',
            '3) Có thêm mối quan hệ mới (kết được bạn người Nhật, có người yêu).'
        ],
        examples: [
            { jp: 'カメラの 修理が できました。', vn: 'Việc sửa máy ảnh đã xong rồi.', highlight: '修理が できました' },
            { jp: 'ご飯が できました。一緒に 食べましょう。', vn: 'Cơm nấu xong rồi. Cùng ăn thôi nào.', highlight: 'ご飯が できました' },
            { jp: '日本人の 友達が できました。', vn: 'Tôi đã kết được bạn người Nhật.', highlight: '友達が できました' },
            { jp: 'あそこに 新しい スーパーが できました。', vn: 'Ở đằng kia mới mở một siêu thị mới.', highlight: 'スーパーが できました' },
            { jp: 'いつ レポートが できますか。… あさって レポートが できると思います。', vn: 'Khi nào báo cáo xong? … Tôi nghĩ ngày kia sẽ xong.', highlight: 'レポートが できますか' }
        ],
        compareGroup: 'C05',
        compareBrief: 'Nghĩa mở rộng Bài 28 của できる: "làm xong, xây xong, có mới" (tách khỏi nghĩa "có thể").',
        searchKeywords: ['ngadekiru', 'dekimashita', 'ができました', 'ができる', 'lam xong', 'xay moi', 'co nguoi yeu', 'bai 28']
    },
    {
        id: 'g28_mieru',
        pattern: '～が 見える',
        variants: ['[Nơi] から Nが 見える', 'Vている のが 見える (thấy ai/vật đang...)'],
        politeOrSpoken: ['～が 見えます / ～が 見えません'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai28'],
        level: 'N4',
        topic: 'ability_change',
        meaning: 'Nhìn thấy (tự nhiên lọt vào mắt)',
        quickNote: 'Tự nhiên LỌT VÀO TẦM MẮT, không cần chủ ý (khác 見られる: có điều kiện để đi xem phim/triển lãm) • Điểm nhìn dùng から',
        formation: [
            { label: 'Danh từ', rule: '[Vị trí nhìn] から + N + が + 見える（見えます）' },
            { label: 'Hành động', rule: '[Vị trí] から + Vている + のが + 見える（VD: 飛行機が飛んでいるのが見えます）' }
        ],
        contexts: [
            'Diễn tả hình ảnh tự nhiên xuất hiện trong tầm mắt (từ cửa sổ khách sạn thấy núi Phú Sĩ, từ trên núi thấy thị trấn, mắt kém không nhìn rõ).',
            'Vị trí đứng nhìn dùng trợ từ から ("từ chỗ này nhìn thấy...").',
            'Phân biệt với 見られる (thể khả năng của 見る): 見られる dùng khi có cơ hội/điều kiện chủ động xem (VD: xem phim ở rạp, xem bảo tàng).'
        ],
        examples: [
            { jp: 'よく 見えませんから、少し 前に 座りましょう。', vn: 'Vì nhìn không rõ nên mình ngồi lên phía trước một chút nhé.', highlight: '見えません' },
            { jp: 'ここから 海が 見えます。', vn: 'Từ đây nhìn thấy biển.', highlight: 'から 海が 見えます' },
            { jp: 'ホテルの 窓から 富士山が 見えます。', vn: 'Từ cửa sổ khách sạn nhìn thấy núi Phú Sĩ.', highlight: '窓から 富士山が 見えます' },
            { jp: '電車の中から びわ湖が 見えます。', vn: 'Từ trong tàu điện nhìn thấy hồ Biwa.', highlight: '中から びわ湖が 見えます' },
            { jp: 'ベランダから 飛行機が 飛んでいるのが 見えます。', vn: 'Từ ban công nhìn thấy máy bay đang bay.', highlight: '飛んでいるのが 見えます' }
        ],
        compareGroup: 'C05',
        compareBrief: 'Cảm quan thị giác tự nhiên lọt vào mắt (từ vị trí から); khác 見られる (chủ động có điều kiện xem).',
        searchKeywords: ['mieru', 'miemasu', '見える', '見えます', 'nhin thay', 'cam quan', 'bai 28']
    },
    {
        id: 'g28_kikoeru',
        pattern: '～が 聞こえる',
        variants: ['[Nơi] から Nが 聞こえる'],
        politeOrSpoken: ['～が 聞こえます / ～が 聞こえません'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai28'],
        level: 'N4',
        topic: 'ability_change',
        meaning: 'Nghe thấy (tự nhiên lọt vào tai)',
        quickNote: 'Âm thanh tự nhiên LỌT VÀO TAI, không cần chủ ý lắng nghe (khác 聞ける: có điều kiện để nghe nhạc/hỏi)',
        formation: [
            { label: 'Cấu trúc', rule: '（[Nguồn âm thanh] から）+ N（tiếng / giọng）+ が + 聞こえる（聞こえます）' }
        ],
        contexts: [
            'Diễn tả âm thanh tự vang đến tai (tiếng sóng biển, tiếng côn trùng, tiếng cười từ tầng 2, tiếng em bé khóc phòng bên cạnh, tiếng TV nhỏ quá không nghe rõ).',
            'Phân biệt với 聞ける (thể khả năng của 聞く): 聞ける dùng khi chủ động có thể nghe (VD: có thể nghe nhạc qua điện thoại, có thể hỏi thầy).'
        ],
        examples: [
            { jp: 'よく 聞こえませんから、もう一度 大きい 声で 話してください。', vn: 'Tôi nghe không rõ nên xin hãy nói to lại một lần nữa.', highlight: '聞こえません' },
            { jp: '静かだから、虫の 声が 聞こえます。', vn: 'Vì yên tĩnh nên nghe thấy tiếng côn trùng.', highlight: '声が 聞こえます' },
            { jp: '家が 海の 近くに あるから、波の 音が 聞こえます。', vn: 'Vì nhà ở gần biển nên nghe thấy tiếng sóng.', highlight: '音が 聞こえます' },
            { jp: '2階の 部屋から たくさんの 人の 笑い声が 聞こえます。', vn: 'Từ căn phòng tầng 2 nghe thấy tiếng cười của nhiều người.', highlight: 'から ～ 聞こえます' },
            { jp: '夕べ 隣の 部屋から 赤ちゃんの 泣き声が 聞こえました。', vn: 'Tối qua từ phòng bên cạnh nghe thấy tiếng em bé khóc.', highlight: 'から ～ 聞こえました' }
        ],
        compareGroup: 'C05',
        compareBrief: 'Cảm quan thính giác tự nhiên lọt vào tai; khác 聞ける (chủ động có điều kiện nghe/hỏi).',
        searchKeywords: ['kikoeru', 'kikoemasu', '聞こえる', '聞こえます', 'nghe thay', 'cam quan', 'bai 28']
    },
    {
        id: 'g28_wa_ga_wa',
        pattern: 'N1は ～が、N2は ～ない',
        variants: ['N1は V可能ますが、N2は V可能ません'],
        politeOrSpoken: ['～は ～が、～は ～ません'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai28'],
        level: 'N4',
        topic: 'other',
        meaning: 'N1 thì được, nhưng N2 thì không (Đối chiếu 2 chủ đề)',
        quickNote: 'Thay trợ từ が/を bằng は ở cả 2 vế để SO SÁNH TƯƠNG PHẢN 2 đối tượng (ghi chú Bài 28)',
        formation: [
            { label: 'Cấu trúc', rule: 'N1 + は + [Khẳng định] + が、N2 + は + [Phủ định]' }
        ],
        contexts: [
            'Dùng trợ từ は mang sắc thái đối lập để đặt 2 đối tượng lên bàn cân: cái này làm được còn cái kia thì không (nói được tiếng Nhật nhưng không nói được tiếng Trung; nấu được món Việt nhưng không nấu được món Nhật).',
            'Cực kỳ hay đi kèm với Thể khả năng (Bài 28) trong câu tự giới thiệu năng lực.'
        ],
        examples: [
            { jp: '日本語は 話せますが、中国語は 話せません。', vn: 'Tiếng Nhật thì tôi nói được, nhưng tiếng Trung thì không.', highlight: '日本語は ～ が、中国語は' },
            { jp: 'ベトナム料理は 作れますが、日本料理は 作れません。', vn: 'Món ăn Việt Nam thì tôi nấu được, nhưng món Nhật thì không.', highlight: 'ベトナム料理は ～ が、日本料理は' }
        ],
        compareGroup: null,
        compareBrief: '',
        searchKeywords: ['wa ga wa', 'はがは', 'so sanh 2 chu de', 'tuong phan', 'bai 28']
    },
    {
        id: 'g28_vru_youninaru',
        pattern: 'Vる ようになる',
        variants: ['Vる + ようになる'],
        politeOrSpoken: ['Vる ようになりました'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai28'],
        level: 'N4',
        topic: 'ability_change',
        meaning: 'Bắt đầu có thói quen / hành vi mới (trước kia không làm)',
        quickNote: 'Chuyển biến THÓI QUEN (trước không làm → nay làm thường xuyên) • Khác V可能形ようになる (đạt khả năng mới)',
        formation: [
            { label: 'Động từ', rule: 'Vる（thể từ điển）+ ようになる（ようになりました）' }
        ],
        contexts: [
            'Diễn tả sự thay đổi hành vi hoặc thói quen sinh hoạt theo thời gian (trước kia không ăn rau nay đã ăn, từ khi sống một mình bắt đầu tự nấu ăn, dạo này học chăm chỉ hơn).',
            'Thường kết hợp với Vてから (kể từ sau khi...) hoặc vế đối chiếu 以前は～なかったが、このごろ～.'
        ],
        examples: [
            { jp: '母が 病気に なってから、弟は 家事を 手伝うようになりました。', vn: 'Từ sau khi mẹ bị bệnh, em trai đã bắt đầu phụ việc nhà.', highlight: '手伝うようになりました' },
            { jp: '私は 一人暮らしを 始めてから、自分で 料理を 作るようになりました。', vn: 'Từ sau khi bắt đầu sống một mình, tôi đã tự nấu ăn.', highlight: '作るようになりました' },
            { jp: 'ナムさんは このごろ、真面目に 勉強するようになりました。', vn: 'Dạo này anh Nam đã bắt đầu học tập nghiêm túc.', highlight: '勉強するようになりました' },
            { jp: '息子は スマホを 買ってから、よく ゲームを するようになりました。', vn: 'Con trai từ khi mua smartphone đã hay chơi game.', highlight: 'するようになりました' },
            { jp: '妹は 以前、洗濯や 掃除を しなかったが、このごろ するようになりました。', vn: 'Em gái trước kia không giặt giũ hay dọn dẹp, nhưng dạo này đã làm rồi.', highlight: 'するようになりました' }
        ],
        compareGroup: 'C06',
        compareBrief: 'Vる + ようになる: hình thành thói quen / hành vi mới (trước không làm → nay làm).',
        searchKeywords: ['youninaru', 'vru youninaru', 'ようになる', 'ようになりました', 'thoi quen moi', 'bien doi', 'bai 28']
    },
    {
        id: 'g28_kanou_youninaru',
        pattern: 'V可能形 ようになる',
        variants: ['V可能形 + ようになる'],
        politeOrSpoken: ['V可能形 ようになりました'],
        kind: 'compound',
        composedOf: ['g28_kanoukei', 'g28_vru_youninaru'],
        lessons: ['bai28'],
        level: 'N4',
        topic: 'ability_change',
        meaning: 'Đã trở nên có thể làm được V',
        quickNote: 'Cụm lồng ghép (V可能形 + ようになる) • Chuyển biến KHẢ NĂNG từ không làm được → đã làm được (nhờ luyện tập / trưởng thành)',
        formation: [
            { label: 'Động từ', rule: 'V可能形（話せる・歩ける・書ける・できる...）+ ようになる（ようになりました）' }
        ],
        contexts: [
            'Diễn tả một kỹ năng hoặc năng lực mới đạt được sau quá trình học tập, rèn luyện hay phát triển (em bé biết đi, viết được chữ Hán, nghe hiểu được tiếng Nhật, đọc được báo).',
            'Rất hay đi với vế đối chiếu 前は～なかったが、今は～ようになりました.'
        ],
        examples: [
            { jp: '毎日 練習していますから、日本語が 少し 話せるようになりました。', vn: 'Vì luyện tập mỗi ngày nên tôi đã có thể nói một chút tiếng Nhật.', highlight: '話せるようになりました' },
            { jp: '子供が 1歳に なりました。自分で 歩けるようになりました。', vn: 'Con tôi được 1 tuổi rồi. Bé đã có thể tự bước đi.', highlight: '歩けるようになりました' },
            { jp: '前は 日本語が 聞き取れなかったが、今は 少し 聞き取れるようになりました。', vn: 'Trước đây tôi không nghe hiểu tiếng Nhật, nhưng giờ đã nghe hiểu được một chút.', highlight: '聞き取れるようになりました' },
            { jp: '4か月ぐらい 日本語を 勉強してから、漢字が 書けるようになりました。', vn: 'Sau khi học tiếng Nhật khoảng 4 tháng, tôi đã viết được chữ Hán.', highlight: '書けるようになりました' },
            { jp: '子供は 去年は 数が 数えられなかったが、今年は 数えられるようになりました。', vn: 'Năm ngoái bé chưa đếm được số, năm nay đã đếm được rồi.', highlight: '数えられるようになりました' }
        ],
        compareGroup: 'C06',
        compareBrief: 'V可能形 + ようになる: đạt được năng lực/khả năng mới (trước không làm được → nay làm được).',
        searchKeywords: ['kanoukei youninaru', 'tro nen co the', 'bat dau co the', 'ようになる', 'long ghep', 'bai 28']
    },
    {
        id: 'g28_nakunaru',
        pattern: 'Vなくなる / V可能く なくなる',
        variants: ['Vない（bỏ い）+ くなる (bỏ thói quen)', 'V可能ない（bỏ い）+ くなる (mất khả năng)'],
        politeOrSpoken: ['Vなくなりました / V可能くなくなりました'],
        kind: 'variant_group',
        composedOf: ['g28_kanoukei'],
        lessons: ['bai28'],
        level: 'N4',
        topic: 'ability_change',
        meaning: 'Không còn làm V nữa / Không còn có thể làm V được nữa',
        quickNote: 'Chiều ngược lại của ～ようになる • Bỏ thói quen cũ (行かなくなる) hoặc mất khả năng cũ (話せなくなる・着られなくなる)',
        formation: [
            { label: 'Bỏ thói quen', rule: 'Vない（bỏ い）+ くなる (しない → しなくなる, 行かない → 行かなくなる)' },
            { label: 'Mất khả năng', rule: 'V可能ない（bỏ い）+ くなる (話せない → 話せなくなる, 運転できない → 運転できなくなる)' }
        ],
        contexts: [
            '1) Dừng một thói quen trước đây vẫn làm do hoàn cảnh thay đổi (vào công ty bận rộn nên không chơi thể thao nữa, gần nhà mở cửa hàng tiện lợi nên không đi siêu thị nữa).',
            '2) Mất đi khả năng từng có hoặc không còn làm được do tuổi tác, ngoại hình, lịch bận (lâu không dùng nên quên tiếng Anh, tăng cân nên không mặc vừa áo cũ, ông 80 tuổi không tự lái xe được nữa).'
        ],
        examples: [
            { jp: '会社に 入ってから、仕事が 忙しいから、スポーツを しなくなりました。', vn: 'Từ sau khi vào công ty, vì bận việc nên tôi không chơi thể thao nữa.', highlight: 'しなくなりました', group: '2.3a Không còn làm nữa (bỏ thói quen)' },
            { jp: '家の 近くに コンビニが できたから、スーパーへ 行かなくなりました。', vn: 'Vì gần nhà mở cửa hàng tiện lợi nên tôi không đi siêu thị nữa.', highlight: '行かなくなりました', group: '2.3a Không còn làm nữa (bỏ thói quen)' },
            { jp: '同じ 国の 友達は 同じ 部屋に いないから、母語を あまり 話さなくなりました。', vn: 'Vì bạn đồng hương không ở cùng phòng nên tôi ít nói tiếng mẹ đẻ hẳn đi.', highlight: '話さなくなりました', group: '2.3a Không còn làm nữa (bỏ thói quen)' },
            { jp: '長い 間、英語を 使わなかったから、今は 話せなくなりました。', vn: 'Vì thời gian dài không dùng tiếng Anh nên giờ tôi không nói được nữa.', highlight: '話せなくなりました', group: '2.3b Không còn làm được nữa (mất khả năng)' },
            { jp: '用事が あるから、今晩 飲み会に 行けなくなりました。', vn: 'Vì có việc bận nên tối nay tôi không thể đi tiệc nhậu được nữa.', highlight: '行けなくなりました', group: '2.3b Không còn làm được nữa (mất khả năng)' },
            { jp: '太っているから、この服が 着られなくなりました。', vn: 'Vì béo lên nên tôi không còn mặc vừa bộ đồ này nữa.', highlight: '着られなくなりました', group: '2.3b Không còn làm được nữa (mất khả năng)' },
            { jp: '祖父は もう 80歳だから、自分で 運転できなくなりました。', vn: 'Ông tôi đã 80 tuổi rồi nên không thể tự lái xe được nữa.', highlight: '運転できなくなりました', group: '2.3b Không còn làm được nữa (mất khả năng)' }
        ],
        compareGroup: 'C06',
        compareBrief: 'Chiều ngược lại của ようになる: dừng thói quen cũ (Vなくなる) hoặc mất khả năng cũ (V可能くなくなる).',
        searchKeywords: ['nakunaru', 'nakunarimashita', 'なくなる', 'なくなりました', 'khong con nua', 'mat kha nang', 'bai 28']
    },
    {
        id: 'g28_shika_nai',
        pattern: '～しか ～ない',
        variants: ['N + しか ～ない', '[Số lượng] + しか ～ない'],
        politeOrSpoken: ['～しか ～ません / ～しか ～ない'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai28'],
        level: 'N4',
        topic: 'frequency_degree',
        meaning: 'Chỉ có... (nhấn mạnh ít ỏi, không đủ)',
        quickNote: 'LUÔN đi với đuôi PHỦ ĐỊNH (～ない/ません) • Nhấn mạnh cảm giác ÍT, CHƯA ĐỦ (khác ～だけ trung tính, đi được khẳng định)',
        formation: [
            { label: 'Danh từ / Số lượng', rule: 'N / [Số lượng] + しか + Vない（ません）' },
            { label: 'Trợ từ', rule: 'しか thay thế は・が・を (VD: 野菜がある → 野菜しかない); giữ nguyên に・で・と・から (VD: 教室にしか)' }
        ],
        contexts: [
            'Giới hạn phạm vi hay số lượng kèm sắc thái chủ quan của người nói rằng mức đó ít quá, thiếu hoặc không như mong đợi.',
            'Đối chiếu trực tiếp theo sách Đông Du (3.1 & 3.2): 1万ドンだけある (trung tính: có mỗi 1 vạn đồng) vs 1万ドンしかありません (than ít: trong ví chỉ còn vỏn vẹn có 1 vạn đồng thôi!).'
        ],
        examples: [
            { jp: '簡単な 漢字しか 読めません。', vn: 'Tôi chỉ đọc được mỗi chữ Hán đơn giản thôi.', highlight: '漢字しか 読めません', group: '3.1 Nしか～ない (đối chiếu Nだけ)' },
            { jp: '楽器なら ギターしか 弾けません。', vn: 'Nếu nói về nhạc cụ thì tôi chỉ biết đánh mỗi ghi-ta thôi.', highlight: 'ギターしか 弾けません', group: '3.1 Nしか～ない (đối chiếu Nだけ)' },
            { jp: '外国語は 日本語しか 話せません。', vn: 'Ngoại ngữ thì tôi chỉ nói được mỗi tiếng Nhật thôi.', highlight: '日本語しか 話せません', group: '3.1 Nしか～ない (đối chiếu Nだけ)' },
            { jp: '冷蔵庫には 野菜しか ありません。', vn: 'Trong tủ lạnh chỉ còn mỗi rau thôi.', highlight: '野菜しか ありません', group: '3.1 Nしか～ない (đối chiếu Nだけ)' },
            { jp: '財布に 1万ドンしか ありません。', vn: 'Trong ví chỉ còn vỏn vẹn có 10.000 đồng.', highlight: '1万ドンしか ありません', group: '3.2 Số lượng + しか～ない' },
            { jp: '私の クラスに 男の 学生が 4人しか いません。', vn: 'Lớp tôi chỉ có vỏn vẹn 4 sinh viên nam.', highlight: '4人しか いません', group: '3.2 Số lượng + しか～ない' },
            { jp: '夕べ 4時間しか 寝られませんでした。', vn: 'Tối qua tôi chỉ ngủ được có 4 tiếng thôi.', highlight: '4時間しか 寝られませんでした', group: '3.2 Số lượng + しか～ない' }
        ],
        compareGroup: 'C14',
        compareBrief: 'Luôn đi với phủ định (~ない); nhấn mạnh cảm giác ít ỏi, không đủ (đối lập với ～だけ trung tính).',
        searchKeywords: ['shika', 'shika nai', 'dake', 'しか', 'しかない', 'chi co', 'gioi han', 'bai 28']
    },

    // =========================================================================
    // BÀI 29 (5 mẫu mới — 2 mẫu やすい / にくい liên kết chung từ Bài 16)
    // =========================================================================
    {
        id: 'g29_te_shimau',
        pattern: 'Vて しまう (Vちゃう / Vじゃう)',
        variants: ['1.1 Lỡ làm mất / Tiếc nuối', '1.2 Làm xong hoàn toàn', 'Văn nói: Vちゃう・Vじゃう → Vちゃった・Vじゃった'],
        politeOrSpoken: ['Vてしまいます / Vてしまいました', 'Văn nói: Vちゃう / Vじゃう'],
        kind: 'variant_group',
        composedOf: [],
        lessons: ['bai29'],
        level: 'N4',
        topic: 'state_action',
        meaning: 'Lỡ mất (tiếc nuối) / Làm xong hoàn toàn',
        quickNote: 'Có 2 sắc thái rõ rệt: (1) Sự cố ngoài ý muốn/tiếc nuối & (2) Hoàn tất dứt điểm 100% • Văn nói rút gọn thành ちゃう / じゃう',
        formation: [
            { label: 'Dạng chuẩn', rule: 'Vて + しまう（しまいます / しまいました）' },
            { label: 'Văn nói (て→ちゃ)', rule: '落としてしまう → 落としちゃう / 落としちゃった ｜ 食べてしまう → 食べちゃう / 食べちゃった ｜ してしまう → しちゃう' },
            { label: 'Văn nói (で→じゃ)', rule: '死んでしまう → 死んじゃう / 死んじゃった ｜ 飲んでしまう → 飲んじゃう / 飲んじゃった' }
        ],
        contexts: [
            '1) Sắc thái lỡ mất / đáng tiếc (1.1): Diễn tả việc không mong muốn đã xảy ra (làm rơi ví, lạc đường, cảm lạnh, đứt tay, trễ hẹn, cãi nhau với người yêu).',
            '2) Sắc thái hoàn tất dứt điểm (1.2): Nhấn mạnh làm xong sạch sẽ, triệt để toàn bộ công việc (viết xong báo cáo tối nay, làm xong hết bài tập Kanji, dọn xong rồi mới về).'
        ],
        examples: [
            { jp: 'タクシーで 行きましたが、約束の 時間に 遅れてしまいました。', vn: 'Tôi đã đi taxi nhưng vẫn bị trễ giờ hẹn mất rồi.', highlight: '遅れてしまいました', group: '1.1 Lỡ mất / Tiếc nuối' },
            { jp: '買い物から 帰るとき、袋が 破れてしまいました。', vn: 'Lúc đi mua đồ về, túi bị rách mất rồi.', highlight: '破れてしまいました', group: '1.1 Lỡ mất / Tiếc nuối' },
            { jp: '今日も また 彼女と けんかしてしまいました。', vn: 'Hôm nay tôi lại lỡ cãi nhau với bạn gái mất rồi.', highlight: 'けんかしてしまいました', group: '1.1 Lỡ mất / Tiếc nuối' },
            { jp: 'レポートは 今晩 書いてしまいます。', vn: 'Báo cáo thì tối nay tôi sẽ viết cho xong luôn.', highlight: '書いてしまいます', group: '1.2 Làm xong hoàn toàn' },
            { jp: '漢字の 宿題は もう やってしまいました。', vn: 'Bài tập chữ Hán tôi đã làm xong hết rồi.', highlight: 'やってしまいました', group: '1.2 Làm xong hoàn toàn' },
            { jp: 'そろそろ 帰りませんか。… この資料を 作ってしまうから、お先にどうぞ。', vn: 'Sắp về chưa? … Tôi làm nốt tài liệu này cho xong đã, anh cứ về trước đi.', highlight: '作ってしまうから', group: '1.2 Làm xong hoàn toàn' },
            { jp: 'お菓子は もう 全部 食べちゃったよ。', vn: 'Bánh kẹo tớ ăn hết sạch rồi nhé. (Văn nói)', highlight: '食べちゃった', group: 'Văn nói (～ちゃう / ～じゃう)' },
            { jp: 'しまった！書類を 忘れちゃった。', vn: 'Chết rồi! Quên mất tài liệu rồi. (Văn nói)', highlight: '忘れちゃった', group: 'Văn nói (～ちゃう / ～じゃう)' }
        ],
        compareGroup: null,
        compareBrief: '',
        searchKeywords: ['teshimau', 'teshimaimashita', 'chau', 'jau', 'chatta', 'てしまう', 'てしまいました', 'ちゃう', 'じゃう', 'lo mat', 'tiec nuoi', 'lam xong het', 'bai 29']
    },
    {
        id: 'g29_teshimatta_nda',
        pattern: 'Vて しまったんだ (てしまったんです)',
        variants: ['どうしたんですか → ～Vてしまったんです', 'Văn nói: どうしたの？ → ～Vちゃったの'],
        politeOrSpoken: ['Vてしまったんです', 'Vちゃったんだ / Vちゃったの'],
        kind: 'compound',
        composedOf: ['g29_te_shimau', 'g25_nda'],
        lessons: ['bai29'],
        level: 'N4',
        topic: 'state_action',
        meaning: 'Tại vì lỡ làm mất... (Giải thích lý do sự cố)',
        quickNote: 'Cụm lồng ghép cực thông dụng (Vてしまう + ～んだ) • Dùng trả lời ngay cho câu hỏi quan tâm どうしたんですか (chiếm 6/10 câu mục 1.1 sách Đông Du)',
        formation: [
            { label: 'Lịch sự', rule: 'どうしたんですか。… + Vて + しまったんです' },
            { label: 'Thân mật', rule: 'どうしたの？ … + Vちゃった / Vじゃった + の / んだ' }
        ],
        contexts: [
            'Khi người khác thấy vẻ mặt lo lắng/bất thường của mình và hỏi "Có chuyện gì thế?" (どうしたんですか), dùng ～てしまったんです để giải thích sự cố lỡ xảy ra kèm cảm xúc tiếc nuối.',
            'Cũng dùng trả lời cho どうして来なかったんですか (tại sao không đến?) khi có lý do bất đắc dĩ như bị cảm lạnh.'
        ],
        examples: [
            { jp: 'どうしたんですか。… どこかで 財布を 落としてしまったんです。', vn: 'Bạn bị sao thế? … Tôi lỡ làm rơi ví ở đâu mất rồi.', highlight: '落としてしまったんです' },
            { jp: 'どうしたんですか。… 道に 迷ってしまったんです。', vn: 'Có chuyện gì thế? … Tôi bị lạc đường mất rồi.', highlight: '迷ってしまったんです' },
            { jp: 'どうしたんですか。… どこかで カードを 無くしてしまったんです。', vn: 'Sao thế? … Tôi lỡ làm mất thẻ ở đâu rồi.', highlight: '無くしてしまったんです' },
            { jp: 'どうして 来なかったんですか。… かぜを 引いてしまったんです。', vn: 'Sao bạn không đến thế? … Vì tôi bị cảm mất rồi.', highlight: '引いてしまったんです' },
            { jp: 'どうしたんですか。… バスに 書類を 忘れてしまったんです。', vn: 'Có chuyện gì vậy? … Tôi lỡ để quên tài liệu trên xe buýt mất rồi.', highlight: '忘れてしまったんです' },
            { jp: 'どうしたの？ … どこかで 財布を 落としちゃったの。', vn: 'Sao thế? … Tớ lỡ làm rơi ví ở đâu rồi. (Văn nói)', highlight: '落としちゃったの' }
        ],
        compareGroup: 'C02',
        compareBrief: 'Cụm lồng ghép (Vてしまう + んだ) chuyên dùng giải thích nguyên nhân sự cố đáng tiếc.',
        searchKeywords: ['teshimattanda', 'teshimattandesu', 'てしまったんです', 'てしまったんだ', 'giai thich su co', 'long ghep', 'bai 29']
    },
    {
        id: 'g29_node',
        pattern: '【普通形・だ→な】ので、～',
        variants: ['Vふ / Aい + ので', 'Aな / N + な + ので', 'Quá khứ Aな / N: だったので'],
        politeOrSpoken: ['～ので、～'],
        kind: 'single',
        composedOf: ['g20_futsuukei'],
        lessons: ['bai29'],
        level: 'N4',
        topic: 'reason',
        meaning: 'Vì... nên... (Nguyên nhân khách quan, lịch sự)',
        quickNote: 'Aな / N đổi だ → な (暇なので, 休みなので) • Khách quan & MỀM MỎNG hơn から, ưu tiên khi xin phép/nhờ vả, tránh mệnh lệnh cứng',
        formation: [
            { label: 'Động từ / Aい', rule: '【普通形】+ ので、～ (行くので, 遅れたので, 忙しいので)' },
            { label: 'Aな / Danh từ', rule: 'Aな・N + な + ので (暇なので, 休みなので) ｜ Quá khứ: だったので (日曜日だったので)' }
        ],
        contexts: [
            'Trình bày nguyên nhân theo hướng khách quan, nhẹ nhàng, không tạo cảm giác viện cớ hay áp đặt như から.',
            'Rất được ưa chuộng trong các câu xin phép (～てもいいですか), nhờ vả (～てくださいませんか), xin lỗi hoặc giải thích lịch sự với cấp trên/người lớn.',
            'Không dùng ので đi kèm với câu mệnh lệnh cứng rắn hay phỏng đoán chủ quan mạnh (lúc đó dùng から).'
        ],
        examples: [
            { jp: '病院へ 行くので、4時半に 帰ってもいいですか。', vn: 'Vì tôi phải đi bệnh viện nên tôi về lúc 4 rưỡi có được không ạ?', highlight: '行くので', group: '2.1 Động từ + ので' },
            { jp: 'フランス語が 分からないので、日本語で 話してくださいませんか。', vn: 'Vì tôi không biết tiếng Pháp, bạn nói bằng tiếng Nhật giúp tôi được không?', highlight: '分からないので', group: '2.1 Động từ + ので' },
            { jp: 'バスが 遅れたので、会議の 時間に 間に合いませんでした。', vn: 'Vì xe buýt đến trễ nên tôi đã không kịp giờ họp.', highlight: '遅れたので', group: '2.1 Động từ + ので' },
            { jp: '言葉の 意味を 調べたいので、この辞書を 借りてもいいですか。', vn: 'Vì tôi muốn tra nghĩa từ nên tôi mượn cuốn từ điển này được không?', highlight: '調べたいので', group: '2.2 Tính từ い + ので' },
            { jp: 'この荷物は じゃまなので、片付けてもいいですか。', vn: 'Hành lý này hơi vướng nên tôi dọn đi có được không ạ?', highlight: 'じゃまなので', group: '2.3 Aな / N + なので' },
            { jp: '今日は 暇なので、買い物に 行きます。', vn: 'Vì hôm nay rảnh nên tôi đi mua sắm.', highlight: '暇なので', group: '2.3 Aな / N + なので' },
            { jp: '明日は 休みなので、うちで ゆっくり 休みたいです。', vn: 'Vì ngày mai là ngày nghỉ nên tôi muốn nghỉ ngơi thong thả ở nhà.', highlight: '休みなので', group: '2.3 Aな / N + なので' },
            { jp: '昨日は 日曜日だったので、バスが 空いていました。', vn: 'Vì hôm qua là Chủ nhật nên xe buýt khá vắng.', highlight: '日曜日だったので', group: '2.3 Aな / N + なので' }
        ],
        compareGroup: 'C02',
        compareBrief: 'Nguyên nhân khách quan, lịch sự, mềm mỏng (Aな/N đổi だ→な); ưu tiên khi xin phép & nhờ vả.',
        searchKeywords: ['node', 'nanode', 'ので', 'なので', 'vi nen', 'nguyen nhan lich su', 'bai 29']
    },
    {
        id: 'g29_te_reason',
        pattern: '【Aい-くて・Aな/Nで・Vて・Vなくて】、～',
        variants: ['3.1 Aい-くて', '3.2 Aな / Nで', '3.3 Vて', '3.4 Vなくて'],
        politeOrSpoken: ['～くて / ～で / ～て / ～なくて、～'],
        kind: 'variant_group',
        composedOf: [],
        lessons: ['bai29'],
        level: 'N4',
        topic: 'reason',
        meaning: 'Vì... nên... (Nguyên nhân tự nhiên → Cảm xúc / Bất khả kháng)',
        quickNote: 'Vế sau là CẢM XÚC (vui, buồn, giật mình, yên tâm) hoặc KHÔNG THỂ LÀM (trạng thái bị động) • TUYỆT ĐỐI KHÔNG dùng ý chí/mệnh lệnh ở vế sau',
        formation: [
            { label: 'Tính từ い (3.1)', rule: 'Aい-くて、～ (具合が悪くて, 歯が痛くて, 道が狭くて)' },
            { label: 'Aな / Danh từ (3.2)', rule: 'Aな・N + で、～ (静かで, 複雑で, 大雨で, 病気で, 交通事故で)' },
            { label: 'Động từ KĐ (3.3)', rule: 'Vて、～ (熱があって, 試験に合格して, ニュースを聞いて)' },
            { label: 'Động từ PĐ (3.4)', rule: 'Vない（bỏ い）+ くて、～ (お金がなくて, 会えなくて, 来なくて)' }
        ],
        contexts: [
            'Diễn tả nguyên nhân dẫn tới một phản ứng cảm xúc tự nhiên (vui, buồn, sợ, yên tâm, thất vọng, bất ngờ) hoặc một trạng thái không thể thực hiện được (không ăn được, không ngủ được, không mua được, trận đấu bị hủy).',
            'Ràng buộc chặt chẽ: Vế sau KHÔNG được là hành động ý chí, mệnh lệnh, rủ rê hay lời khuyên (VD: không nói 暑くて、クーラーをつけてください → phải dùng から / ので).'
        ],
        examples: [
            { jp: '歯が 痛くて、固い 物が 食べられません。', vn: 'Vì đau răng nên tôi không ăn được đồ cứng.', highlight: '痛くて', group: '3.1 Tính từ い (～くて)' },
            { jp: 'この道は 狭くて、車が 通れません。', vn: 'Con đường này hẹp nên ô tô không đi qua được.', highlight: '狭くて', group: '3.1 Tính từ い (～くて)' },
            { jp: '説明が 複雑で、よく 分かりません。', vn: 'Giải thích phức tạp quá nên tôi không hiểu rõ.', highlight: '複雑で', group: '3.2 Aな / N (～で)' },
            { jp: '大雨で 試合が 中止に なりました。', vn: 'Vì mưa lớn nên trận đấu đã bị hủy.', highlight: '大雨で', group: '3.2 Aな / N (～で)' },
            { jp: '試験に 合格して、うれしかったです。', vn: 'Đỗ kỳ thi rồi nên tôi đã rất vui.', highlight: '合格して', group: '3.3 Động từ (Vて)' },
            { jp: 'あのニュースを 聞いて、びっくりしました。', vn: 'Nghe tin tức đó xong tôi đã giật mình.', highlight: '聞いて', group: '3.3 Động từ (Vて)' },
            { jp: 'お金が なくて、何も 買えません。', vn: 'Vì không có tiền nên tôi chẳng mua được gì.', highlight: 'なくて', group: '3.4 Phủ định (Vなくて)' },
            { jp: 'あなたに 会えなくて、寂しいです。', vn: 'Không gặp được bạn nên tôi thấy buồn lắm.', highlight: '会えなくて', group: '3.4 Phủ định (Vなくて)' }
        ],
        compareGroup: 'C02',
        compareBrief: 'Nguyên nhân tự nhiên gây ra cảm xúc hoặc trạng thái không thể/bị động; vế sau CẤM dùng ý chí/mệnh lệnh.',
        searchKeywords: ['te nguyen nhan', 'kute', 'nakute', 'de nguyen nhan', 'くて', 'なくて', 'nguyen nhan cam xuc', 'bai 29']
    },
    {
        id: 'g29_sugiru',
        pattern: '【Aい・Aな・Vます】すぎる',
        variants: ['4.1 Aい-すぎる', '4.2 Aな-すぎる', '4.3 Vます-すぎる', 'Hay nối: ～すぎて、～ (quá mức nên...)'],
        politeOrSpoken: ['～すぎます / ～すぎました'],
        kind: 'single',
        composedOf: [],
        lessons: ['bai29'],
        level: 'N4',
        topic: 'frequency_degree',
        meaning: 'Quá... / Làm quá mức (vượt ngưỡng bình thường)',
        quickNote: 'Đều bỏ đuôi (bỏ い, bỏ な, bỏ ます) rồi thêm すぎる • Thường mang sắc thái TIÊU CỰC, rất hay nối ～すぎて dẫn tới hậu quả',
        formation: [
            { label: 'Tính từ い (4.1)', rule: 'Bỏ い + すぎる (汚い→汚すぎる, 短い→短すぎる; ngoại lệ: いい→よすぎる, ない→なさすぎる)' },
            { label: 'Tính từ な (4.2)', rule: 'Bỏ な + すぎる (複雑すぎる, 大変すぎる, 静かすぎる)' },
            { label: 'Động từ (4.3)', rule: 'Vます（bỏ ます）+ すぎる (吸いすぎる, 働きすぎる, 食べすぎる)' },
            { label: 'Chia thể', rule: 'すぎる chia như động từ Nhóm 2 (すぎて / すぎた / すぎます)' }
        ],
        contexts: [
            'Diễn tả mức độ tính chất hoặc tần suất/khối lượng hành động vượt quá giới hạn thích hợp, thường dẫn tới kết quả không mong muốn.',
            'Cực kỳ hay nối trực tiếp với thể て nguyên nhân hoặc ので (VD: 汚すぎて住めません, 働きすぎて倒れてしまいました).'
        ],
        examples: [
            { jp: 'このアパートは 汚すぎて、住めません。', vn: 'Căn hộ này quá bẩn nên không thể ở được.', highlight: '汚すぎて', group: '4.1 Tính từ い (Aい-すぎる)' },
            { jp: '隣の 部屋が うるさすぎて、寝られません。', vn: 'Phòng bên cạnh ồn quá mức nên tôi không ngủ được.', highlight: 'うるさすぎて', group: '4.1 Tính từ い (Aい-すぎる)' },
            { jp: 'この問題は 複雑すぎて、全然 分かりません。', vn: 'Bài toán này quá phức tạp nên tôi hoàn toàn không hiểu.', highlight: '複雑すぎて', group: '4.2 Tính từ な (Aな-すぎる)' },
            { jp: 'この仕事は 大変すぎるので、私には できません。', vn: 'Công việc này quá vất vả nên tôi không làm nổi.', highlight: '大変すぎるので', group: '4.2 Tính từ な (Aな-すぎる)' },
            { jp: 'タバコを 吸いすぎて、病気に なりました。', vn: 'Vì hút thuốc quá nhiều nên tôi bị bệnh.', highlight: '吸いすぎて', group: '4.3 Động từ (Vます-すぎる)' },
            { jp: '働きすぎて、倒れてしまいました。', vn: 'Vì làm việc quá sức nên đã ngã gục mất rồi.', highlight: '働きすぎて', group: '4.3 Động từ (Vます-すぎる)' },
            { jp: 'アイスクリームを 食べすぎて、お腹が 痛くなりました。', vn: 'Vì ăn quá nhiều kem nên bị đau bụng.', highlight: '食べすぎて', group: '4.3 Động từ (Vます-すぎる)' },
            { jp: '今日 練習しすぎたので、疲れてしまいました。', vn: 'Hôm nay tập luyện quá sức nên đã kiệt sức mất rồi.', highlight: '練習しすぎたので', group: '4.3 Động từ (Vます-すぎる)' }
        ],
        compareGroup: null,
        compareBrief: '',
        searchKeywords: ['sugiru', 'sugite', 'sugimasu', 'すぎる', 'すぎて', 'qua muc', 'qua', 'bai 29']
    }
];
