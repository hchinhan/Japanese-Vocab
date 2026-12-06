// File: js/data/kanji_radicals.js
// Danh mục Bộ thủ chuẩn Đông Du & Gắn tag Bộ chính / Bộ cấu thành cho toàn bộ Kanji N5 & N4

const KANJI_RADICALS_CONFIG = [
    {
        "id": "nhat",
        "name": "Nhất (一)",
        "char": "一",
        "kangxi": 1,
        "strokes": 1,
        "hanViet": "NHẤT",
        "meaning": "Một, nét ngang",
        "position": "độc lập / trên / dưới"
    },
    {
        "id": "con",
        "name": "Cổn (丨)",
        "char": "丨",
        "kangxi": 2,
        "strokes": 1,
        "hanViet": "CỔN",
        "meaning": "Nét sổ dọc",
        "position": "giữa / dọc"
    },
    {
        "id": "chu",
        "name": "Chủ (丶)",
        "char": "丶",
        "kangxi": 3,
        "strokes": 1,
        "hanViet": "CHỦ",
        "meaning": "Nét chấm",
        "position": "trên / điểm"
    },
    {
        "id": "phiet",
        "name": "Phiệt (丿)",
        "char": "丿",
        "kangxi": 4,
        "strokes": 1,
        "hanViet": "PHIỆT",
        "meaning": "Nét phẩy",
        "position": "trái / phẩy"
    },
    {
        "id": "at",
        "name": "Ất (乙)",
        "char": "乙",
        "kangxi": 5,
        "strokes": 1,
        "hanViet": "ẤT",
        "meaning": "Vị trí thứ 2, uốn cong",
        "position": "dưới / phải"
    },
    {
        "id": "quyet",
        "name": "Quyết (亅)",
        "char": "亅",
        "kangxi": 6,
        "strokes": 1,
        "hanViet": "QUYẾT",
        "meaning": "Nét sổ móc",
        "position": "giữa / móc"
    },
    {
        "id": "nhi",
        "name": "Nhị (二)",
        "char": "二",
        "kangxi": 7,
        "strokes": 2,
        "hanViet": "NHỊ",
        "meaning": "Hai",
        "position": "độc lập / trên"
    },
    {
        "id": "dau",
        "name": "Đầu (亠)",
        "char": "亠",
        "kangxi": 8,
        "strokes": 2,
        "hanViet": "ĐẦU",
        "meaning": "Nắp đậy, phần đầu",
        "position": "trên"
    },
    {
        "id": "nhan",
        "name": "Nhân (人)",
        "char": "人",
        "kangxi": 9,
        "strokes": 2,
        "hanViet": "NHÂN",
        "meaning": "Người",
        "position": "độc lập / bao"
    },
    {
        "id": "nhan_dung",
        "name": "Nhân đứng (亻)",
        "char": "亻",
        "kangxi": 9,
        "strokes": 2,
        "hanViet": "NHÂN ĐỨNG",
        "meaning": "Người (đứng bên trái)",
        "position": "trái"
    },
    {
        "id": "nhan_non",
        "name": "Nhân nón (𠆢)",
        "char": "𠆢",
        "kangxi": 9,
        "strokes": 2,
        "hanViet": "NHÂN NÓN",
        "meaning": "Người (nón trùm trên)",
        "position": "trên"
    },
    {
        "id": "nhan_di",
        "name": "Nhi / Nhân đi (儿)",
        "char": "儿",
        "kangxi": 10,
        "strokes": 2,
        "hanViet": "NHI / NHÂN ĐI",
        "meaning": "Trẻ nhỏ, đôi chân người",
        "position": "dưới"
    },
    {
        "id": "nhap",
        "name": "Nhập (入)",
        "char": "入",
        "kangxi": 11,
        "strokes": 2,
        "hanViet": "NHẬP",
        "meaning": "Đi vào",
        "position": "độc lập / trên"
    },
    {
        "id": "bat",
        "name": "Bát (八)",
        "char": "八",
        "kangxi": 12,
        "strokes": 2,
        "hanViet": "BÁT",
        "meaning": "Số tám, chia tách",
        "position": "trên / dưới"
    },
    {
        "id": "quynh",
        "name": "Quynh (冂)",
        "char": "冂",
        "kangxi": 13,
        "strokes": 2,
        "hanViet": "QUYNH",
        "meaning": "Vùng biên, khung vây",
        "position": "bao ngoài"
    },
    {
        "id": "mich",
        "name": "Mịch (冖)",
        "char": "冖",
        "kangxi": 14,
        "strokes": 2,
        "hanViet": "MỊCH",
        "meaning": "Trùm khăn, che phủ",
        "position": "trên"
    },
    {
        "id": "bang",
        "name": "2 chấm Băng (冫)",
        "char": "冫",
        "kangxi": 15,
        "strokes": 2,
        "hanViet": "BĂNG",
        "meaning": "Băng giá, lạnh",
        "position": "trái"
    },
    {
        "id": "ky_ghe",
        "name": "Kỷ ghế (几)",
        "char": "几",
        "kangxi": 16,
        "strokes": 2,
        "hanViet": "KỶ",
        "meaning": "Cái bàn, ghế tựa",
        "position": "bao / phải"
    },
    {
        "id": "kham",
        "name": "Khảm (凵)",
        "char": "凵",
        "kangxi": 17,
        "strokes": 2,
        "hanViet": "KHẢM",
        "meaning": "Hố lõm, há miệng",
        "position": "dưới"
    },
    {
        "id": "dao",
        "name": "Đao (刀)",
        "char": "刀",
        "kangxi": 18,
        "strokes": 2,
        "hanViet": "ĐAO",
        "meaning": "Con dao",
        "position": "phải / dưới"
    },
    {
        "id": "dao_dung",
        "name": "Đao đứng (刂)",
        "char": "刂",
        "kangxi": 18,
        "strokes": 2,
        "hanViet": "ĐAO ĐỨNG",
        "meaning": "Con dao (đứng bên phải)",
        "position": "phải"
    },
    {
        "id": "luc",
        "name": "Lực (力)",
        "char": "力",
        "kangxi": 19,
        "strokes": 2,
        "hanViet": "LỰC",
        "meaning": "Sức lực",
        "position": "phải / dưới"
    },
    {
        "id": "bao",
        "name": "Bao (勹)",
        "char": "勹",
        "kangxi": 20,
        "strokes": 2,
        "hanViet": "BAO",
        "meaning": "Bao bọc",
        "position": "bao"
    },
    {
        "id": "chuy_thia",
        "name": "Chủy (匕)",
        "char": "匕",
        "kangxi": 21,
        "strokes": 2,
        "hanViet": "CHỦY",
        "meaning": "Cái thìa, người quay",
        "position": "phải / dưới"
    },
    {
        "id": "he",
        "name": "Hệ (匚)",
        "char": "匚",
        "kangxi": 22,
        "strokes": 2,
        "hanViet": "HỆ",
        "meaning": "Tủ hộp đựng",
        "position": "bao trái"
    },
    {
        "id": "he_che",
        "name": "Hệ (匸)",
        "char": "匸",
        "kangxi": 23,
        "strokes": 2,
        "hanViet": "HỆ",
        "meaning": "Che đậy, giấu giếm",
        "position": "bao trái"
    },
    {
        "id": "thap",
        "name": "Thập (十)",
        "char": "十",
        "kangxi": 24,
        "strokes": 2,
        "hanViet": "THẬP",
        "meaning": "Số mười, cây thập tự",
        "position": "đa vị trí"
    },
    {
        "id": "boc",
        "name": "Bốc (卜)",
        "char": "卜",
        "kangxi": 25,
        "strokes": 2,
        "hanViet": "BỐC",
        "meaning": "Xem bói",
        "position": "trên / phải"
    },
    {
        "id": "tiet",
        "name": "Tiết (卩)",
        "char": "卩",
        "kangxi": 26,
        "strokes": 2,
        "hanViet": "TIẾT",
        "meaning": "Con dấu, đốt tre",
        "position": "phải / dưới"
    },
    {
        "id": "han",
        "name": "Hán (厂)",
        "char": "厂",
        "kangxi": 27,
        "strokes": 2,
        "hanViet": "HÁN",
        "meaning": "Vách đá, sườn núi",
        "position": "bao trên-trái"
    },
    {
        "id": "khu",
        "name": "Khư (厶)",
        "char": "厶",
        "kangxi": 28,
        "strokes": 2,
        "hanViet": "KHƯ",
        "meaning": "Riêng tư",
        "position": "trên / dưới"
    },
    {
        "id": "huu",
        "name": "Hựu (又)",
        "char": "又",
        "kangxi": 29,
        "strokes": 2,
        "hanViet": "HỰU",
        "meaning": "Bàn tay phải, lại nữa",
        "position": "phải / dưới"
    },
    {
        "id": "khau",
        "name": "Khẩu (口)",
        "char": "口",
        "kangxi": 30,
        "strokes": 3,
        "hanViet": "KHẨU",
        "meaning": "Cái miệng, cửa",
        "position": "trái / dưới / giữa"
    },
    {
        "id": "vi",
        "name": "Vi (囗)",
        "char": "囗",
        "kangxi": 31,
        "strokes": 3,
        "hanViet": "VI",
        "meaning": "Vây quanh, biên giới",
        "position": "bao ngoài"
    },
    {
        "id": "tho",
        "name": "Thổ (土)",
        "char": "土",
        "kangxi": 32,
        "strokes": 3,
        "hanViet": "THỔ",
        "meaning": "Đất đai",
        "position": "trái / dưới"
    },
    {
        "id": "si",
        "name": "Sĩ (士)",
        "char": "士",
        "kangxi": 33,
        "strokes": 3,
        "hanViet": "SĨ",
        "meaning": "Kẻ sĩ, học giả",
        "position": "trên"
    },
    {
        "id": "truy",
        "name": "Truy (夂)",
        "char": "夂",
        "kangxi": 34,
        "strokes": 3,
        "hanViet": "TRUY",
        "meaning": "Đi theo sau",
        "position": "trên / dưới"
    },
    {
        "id": "truy_cham",
        "name": "Truy chậm (夊)",
        "char": "夊",
        "kangxi": 35,
        "strokes": 3,
        "hanViet": "TRUY",
        "meaning": "Đi chậm",
        "position": "trên / dưới"
    },
    {
        "id": "tich",
        "name": "Tịch (夕)",
        "char": "夕",
        "kangxi": 36,
        "strokes": 3,
        "hanViet": "TỊCH",
        "meaning": "Buổi chiều tối, trăng non",
        "position": "trái / trên / dưới"
    },
    {
        "id": "dai",
        "name": "Đại (大)",
        "char": "大",
        "kangxi": 37,
        "strokes": 3,
        "hanViet": "ĐẠI",
        "meaning": "To lớn",
        "position": "trên / dưới"
    },
    {
        "id": "nu",
        "name": "Nữ (女)",
        "char": "女",
        "kangxi": 38,
        "strokes": 3,
        "hanViet": "NỮ",
        "meaning": "Phụ nữ, con gái",
        "position": "trái / dưới"
    },
    {
        "id": "tu_con",
        "name": "Tử (子)",
        "char": "子",
        "kangxi": 39,
        "strokes": 3,
        "hanViet": "TỬ",
        "meaning": "Con cái",
        "position": "trái / dưới"
    },
    {
        "id": "mien",
        "name": "Miên (宀)",
        "char": "宀",
        "kangxi": 40,
        "strokes": 3,
        "hanViet": "MIÊN",
        "meaning": "Mái nhà",
        "position": "trên"
    },
    {
        "id": "thon",
        "name": "Thốn (寸)",
        "char": "寸",
        "kangxi": 41,
        "strokes": 3,
        "hanViet": "THỐN",
        "meaning": "Đơn vị tấc, bàn tay",
        "position": "phải / dưới"
    },
    {
        "id": "tieu",
        "name": "Tiểu (小)",
        "char": "小",
        "kangxi": 42,
        "strokes": 3,
        "hanViet": "TIỂU",
        "meaning": "Nhỏ bé",
        "position": "trên / dưới"
    },
    {
        "id": "uong_yeu",
        "name": "Uông (尢)",
        "char": "尢",
        "kangxi": 43,
        "strokes": 3,
        "hanViet": "UÔNG",
        "meaning": "Yếu đuối, chân khoèo",
        "position": "dưới / bao trái"
    },
    {
        "id": "thi",
        "name": "Thi (尸)",
        "char": "尸",
        "kangxi": 44,
        "strokes": 3,
        "hanViet": "THI",
        "meaning": "Thân xác, mái hiên",
        "position": "bao trên-trái"
    },
    {
        "id": "triet_mam",
        "name": "Triệt (屮)",
        "char": "屮",
        "kangxi": 45,
        "strokes": 3,
        "hanViet": "TRIỆT",
        "meaning": "Mầm non, cỏ non mới mọc",
        "position": "trên / dưới"
    },
    {
        "id": "son",
        "name": "Sơn (山)",
        "char": "山",
        "kangxi": 46,
        "strokes": 3,
        "hanViet": "SƠN",
        "meaning": "Ngọn núi",
        "position": "trái / trên / dưới"
    },
    {
        "id": "xuyen",
        "name": "Xuyên (川)",
        "char": "川",
        "kangxi": 47,
        "strokes": 3,
        "hanViet": "XUYÊN",
        "meaning": "Dòng sông",
        "position": "trái / dưới"
    },
    {
        "id": "cong",
        "name": "Công (工)",
        "char": "工",
        "kangxi": 48,
        "strokes": 3,
        "hanViet": "CÔNG",
        "meaning": "Công việc, thợ",
        "position": "trái / dưới"
    },
    {
        "id": "ky_ban_than",
        "name": "Kỷ bản thân (己)",
        "char": "己",
        "kangxi": 49,
        "strokes": 3,
        "hanViet": "KỶ",
        "meaning": "Bản thân mình",
        "position": "dưới / phải"
    },
    {
        "id": "can_khan",
        "name": "Cân khăn (巾)",
        "char": "巾",
        "kangxi": 50,
        "strokes": 3,
        "hanViet": "CÂN",
        "meaning": "Khăn, vải",
        "position": "trái / dưới"
    },
    {
        "id": "can",
        "name": "Can (干)",
        "char": "干",
        "kangxi": 51,
        "strokes": 3,
        "hanViet": "CAN",
        "meaning": "Can thiệp, khô, khiên",
        "position": "đa vị trí"
    },
    {
        "id": "yeu",
        "name": "Yêu (幺)",
        "char": "幺",
        "kangxi": 52,
        "strokes": 3,
        "hanViet": "YÊU",
        "meaning": "Nhỏ bé, sợi tơ non",
        "position": "trái / trên"
    },
    {
        "id": "nghiem",
        "name": "Nghiễm (广)",
        "char": "广",
        "kangxi": 53,
        "strokes": 3,
        "hanViet": "NGHIỄM",
        "meaning": "Mái nhà rộng",
        "position": "bao trên-trái"
    },
    {
        "id": "dan",
        "name": "Dẫn (廴)",
        "char": "廴",
        "kangxi": 54,
        "strokes": 3,
        "hanViet": "DẪN",
        "meaning": "Bước dài",
        "position": "bao trái-dưới"
    },
    {
        "id": "cung_chap",
        "name": "Củng (廾)",
        "char": "廾",
        "kangxi": 55,
        "strokes": 3,
        "hanViet": "CỦNG",
        "meaning": "Chắp tay",
        "position": "dưới"
    },
    {
        "id": "dac",
        "name": "Dặc (弋)",
        "char": "弋",
        "kangxi": 56,
        "strokes": 3,
        "hanViet": "DẶC",
        "meaning": "Bắn tên, cọc",
        "position": "bao trên-phải"
    },
    {
        "id": "cung",
        "name": "Cung (弓)",
        "char": "弓",
        "kangxi": 57,
        "strokes": 3,
        "hanViet": "CUNG",
        "meaning": "Cây cung",
        "position": "trái / dưới"
    },
    {
        "id": "ke",
        "name": "Kệ (彐)",
        "char": "彐",
        "kangxi": 58,
        "strokes": 3,
        "hanViet": "KỆ",
        "meaning": "Đầu con nhím, cầm nắm",
        "position": "trên / giữa"
    },
    {
        "id": "sam",
        "name": "Sam (彡)",
        "char": "彡",
        "kangxi": 59,
        "strokes": 3,
        "hanViet": "SAM",
        "meaning": "Lông tóc, nét vẽ",
        "position": "phải"
    },
    {
        "id": "sach",
        "name": "Sách / Nhân kép (彳)",
        "char": "彳",
        "kangxi": 60,
        "strokes": 3,
        "hanViet": "SÁCH",
        "meaning": "Bước chân, đi lại",
        "position": "trái"
    },
    {
        "id": "tam_dung",
        "name": "Tâm đứng (忄)",
        "char": "忄",
        "kangxi": 61,
        "strokes": 3,
        "hanViet": "TÂM ĐỨNG",
        "meaning": "Tấm lòng, cảm xúc",
        "position": "trái"
    },
    {
        "id": "thu_gay",
        "name": "Thủ gẩy (扌)",
        "char": "扌",
        "kangxi": 64,
        "strokes": 3,
        "hanViet": "THỦ GẨY",
        "meaning": "Bàn tay, hành động tay",
        "position": "trái"
    },
    {
        "id": "thuy_cham",
        "name": "3 chấm Thủy (氵)",
        "char": "氵",
        "kangxi": 85,
        "strokes": 3,
        "hanViet": "THỦY",
        "meaning": "Nước, chất lỏng",
        "position": "trái"
    },
    {
        "id": "khuyen",
        "name": "Khuyển (犬/犭)",
        "char": "犭",
        "kangxi": 94,
        "strokes": 3,
        "hanViet": "KHUYỂN",
        "meaning": "Con chó, thú vật",
        "position": "trái / độc lập"
    },
    {
        "id": "thao",
        "name": "Thảo (艹)",
        "char": "艹",
        "kangxi": 140,
        "strokes": 3,
        "hanViet": "THẢO",
        "meaning": "Cỏ cây, thực vật",
        "position": "trên"
    },
    {
        "id": "suoc",
        "name": "Sước (辶)",
        "char": "辶",
        "kangxi": 162,
        "strokes": 3,
        "hanViet": "SƯỚC",
        "meaning": "Chạy, di chuyển, đường",
        "position": "bao trái-dưới"
    },
    {
        "id": "ap",
        "name": "Ấp (阝 phải)",
        "char": "~阝",
        "kangxi": 163,
        "strokes": 3,
        "hanViet": "ẤP",
        "meaning": "Vùng đất, đô thị",
        "position": "phải"
    },
    {
        "id": "phu_trai",
        "name": "Phụ (阝 trái)",
        "char": "阝~",
        "kangxi": 170,
        "strokes": 3,
        "hanViet": "PHỤ",
        "meaning": "Gò đất, đồi núi",
        "position": "trái"
    },
    {
        "id": "tam",
        "name": "Tâm (心)",
        "char": "心",
        "kangxi": 61,
        "strokes": 4,
        "hanViet": "TÂM",
        "meaning": "Trái tim, tâm trí",
        "position": "dưới / độc lập"
    },
    {
        "id": "qua",
        "name": "Qua (戈)",
        "char": "戈",
        "kangxi": 62,
        "strokes": 4,
        "hanViet": "QUA",
        "meaning": "Cây giáo, chiến đấu",
        "position": "phải / bao"
    },
    {
        "id": "ho",
        "name": "Hộ (戸)",
        "char": "戸",
        "kangxi": 63,
        "strokes": 4,
        "hanViet": "HỘ",
        "meaning": "Cửa một cánh, hộ gia đình",
        "position": "bao trên-trái"
    },
    {
        "id": "thu_tay",
        "name": "Thủ (手)",
        "char": "手",
        "kangxi": 64,
        "strokes": 4,
        "hanViet": "THỦ",
        "meaning": "Bàn tay",
        "position": "dưới / độc lập"
    },
    {
        "id": "chi_nhanh",
        "name": "Chi (支)",
        "char": "支",
        "kangxi": 65,
        "strokes": 4,
        "hanViet": "CHI",
        "meaning": "Cành nhánh, chống đỡ",
        "position": "trái / phải"
    },
    {
        "id": "phoc",
        "name": "Phộc (攵)",
        "char": "攵",
        "kangxi": 66,
        "strokes": 4,
        "hanViet": "PHỘC",
        "meaning": "Đánh khẽ, tác động",
        "position": "phải"
    },
    {
        "id": "van",
        "name": "Văn (文)",
        "char": "文",
        "kangxi": 67,
        "strokes": 4,
        "hanViet": "VĂN",
        "meaning": "Chữ viết, văn chương",
        "position": "trái / trên"
    },
    {
        "id": "dau_dong",
        "name": "Đẩu (斗)",
        "char": "斗",
        "kangxi": 68,
        "strokes": 4,
        "hanViet": "ĐẨU",
        "meaning": "Cái đấu đong",
        "position": "phải"
    },
    {
        "id": "can_bua",
        "name": "Cân búa (斤)",
        "char": "斤",
        "kangxi": 69,
        "strokes": 4,
        "hanViet": "CÂN",
        "meaning": "Cái rìu, đơn vị cân",
        "position": "phải / dưới"
    },
    {
        "id": "phuong",
        "name": "Phương (方)",
        "char": "方",
        "kangxi": 70,
        "strokes": 4,
        "hanViet": "PHƯƠNG",
        "meaning": "Phương hướng, vuông",
        "position": "trái / trên"
    },
    {
        "id": "vo_khong",
        "name": "Vô không (无)",
        "char": "无",
        "kangxi": 71,
        "strokes": 4,
        "hanViet": "VÔ",
        "meaning": "Không",
        "position": "phải"
    },
    {
        "id": "nhat_ngay",
        "name": "Nhật (日)",
        "char": "日",
        "kangxi": 72,
        "strokes": 4,
        "hanViet": "NHẬT",
        "meaning": "Mặt trời, ngày, thời gian",
        "position": "trái / trên / dưới"
    },
    {
        "id": "viet",
        "name": "Viết (曰)",
        "char": "曰",
        "kangxi": 73,
        "strokes": 4,
        "hanViet": "VIẾT",
        "meaning": "Nói rằng",
        "position": "trên / dưới"
    },
    {
        "id": "nguyet",
        "name": "Nguyệt (月)",
        "char": "月",
        "kangxi": 74,
        "strokes": 4,
        "hanViet": "NGUYỆT",
        "meaning": "Mặt trăng, tháng",
        "position": "trái / phải / dưới"
    },
    {
        "id": "moc",
        "name": "Mộc (木)",
        "char": "木",
        "kangxi": 75,
        "strokes": 4,
        "hanViet": "MỘC",
        "meaning": "Cây cối, gỗ",
        "position": "trái / dưới"
    },
    {
        "id": "khiem",
        "name": "Khiếm (欠)",
        "char": "欠",
        "kangxi": 76,
        "strokes": 4,
        "hanViet": "KHIẾM",
        "meaning": "Thiếu thốn, ngáp",
        "position": "phải"
    },
    {
        "id": "chi",
        "name": "Chỉ (止)",
        "char": "止",
        "kangxi": 77,
        "strokes": 4,
        "hanViet": "CHỈ",
        "meaning": "Dừng lại, bàn chân",
        "position": "trái / dưới"
    },
    {
        "id": "ngat",
        "name": "Ngạt (歹)",
        "char": "歹",
        "kangxi": 78,
        "strokes": 4,
        "hanViet": "NGẠT",
        "meaning": "Xương tàn, cái chết",
        "position": "trái"
    },
    {
        "id": "thu_giao",
        "name": "Thù (殳)",
        "char": "殳",
        "kangxi": 79,
        "strokes": 4,
        "hanViet": "THÙ",
        "meaning": "Binh khí đánh",
        "position": "phải"
    },
    {
        "id": "mau",
        "name": "Mẫu (毋/母)",
        "char": "母",
        "kangxi": 80,
        "strokes": 4,
        "hanViet": "MẪU",
        "meaning": "Người mẹ, đừng",
        "position": "độc lập / phải"
    },
    {
        "id": "ty_so",
        "name": "Tỷ (比)",
        "char": "比",
        "kangxi": 81,
        "strokes": 4,
        "hanViet": "TỶ",
        "meaning": "So sánh",
        "position": "trên / dưới"
    },
    {
        "id": "mao",
        "name": "Mao (毛)",
        "char": "毛",
        "kangxi": 82,
        "strokes": 4,
        "hanViet": "MAO",
        "meaning": "Lông, tóc",
        "position": "dưới / phải"
    },
    {
        "id": "thi_ho",
        "name": "Thị họ (氏)",
        "char": "氏",
        "kangxi": 83,
        "strokes": 4,
        "hanViet": "THỊ",
        "meaning": "Họ tộc",
        "position": "độc lập / phải"
    },
    {
        "id": "thuy",
        "name": "Thủy (水)",
        "char": "水",
        "kangxi": 85,
        "strokes": 4,
        "hanViet": "THỦY",
        "meaning": "Nước",
        "position": "dưới / độc lập"
    },
    {
        "id": "hoa",
        "name": "Hỏa (火)",
        "char": "火",
        "kangxi": 86,
        "strokes": 4,
        "hanViet": "HỎA",
        "meaning": "Ngọn lửa",
        "position": "trái / dưới"
    },
    {
        "id": "hoa_cham",
        "name": "4 chấm Hỏa (灬)",
        "char": "灬",
        "kangxi": 86,
        "strokes": 4,
        "hanViet": "HỎA",
        "meaning": "Lửa (4 chấm dưới)",
        "position": "dưới"
    },
    {
        "id": "trao",
        "name": "Trảo (爪/爫)",
        "char": "爫",
        "kangxi": 87,
        "strokes": 4,
        "hanViet": "TRẢO",
        "meaning": "Móng vuốt, bàn tay",
        "position": "trên"
    },
    {
        "id": "phu_cha",
        "name": "Phụ cha (父)",
        "char": "父",
        "kangxi": 88,
        "strokes": 4,
        "hanViet": "PHỤ",
        "meaning": "Người cha",
        "position": "trên / độc lập"
    },
    {
        "id": "hao_dich",
        "name": "Hào (爻)",
        "char": "爻",
        "kangxi": 89,
        "strokes": 4,
        "hanViet": "HÀO",
        "meaning": "Hào âm, hào dương (Kinh Dịch)",
        "position": "trái / trên"
    },
    {
        "id": "tuong_manh",
        "name": "Tường (爿)",
        "char": "爿",
        "kangxi": 90,
        "strokes": 4,
        "hanViet": "TƯỜNG",
        "meaning": "Mảnh gỗ, cái giường",
        "position": "trái"
    },
    {
        "id": "phien",
        "name": "Phiến (片)",
        "char": "片",
        "kangxi": 91,
        "strokes": 4,
        "hanViet": "PHIẾN",
        "meaning": "Mảnh gỗ, tấm",
        "position": "trái"
    },
    {
        "id": "nha_rang",
        "name": "Nha (牙)",
        "char": "牙",
        "kangxi": 92,
        "strokes": 4,
        "hanViet": "NHA",
        "meaning": "Răng nanh",
        "position": "trái / phải"
    },
    {
        "id": "nguu",
        "name": "Ngưu (牛/牜)",
        "char": "牜",
        "kangxi": 93,
        "strokes": 4,
        "hanViet": "NGƯU",
        "meaning": "Con bò, trâu",
        "position": "trái / độc lập"
    },
    {
        "id": "lao",
        "name": "Lão (耂)",
        "char": "耂",
        "kangxi": 125,
        "strokes": 4,
        "hanViet": "LÃO",
        "meaning": "Người già",
        "position": "trên"
    },
    {
        "id": "nhuc",
        "name": "Nhục (肉/月)",
        "char": "肉",
        "kangxi": 130,
        "strokes": 4,
        "hanViet": "NHỤC",
        "meaning": "Thịt, bộ phận cơ thể",
        "position": "trái / dưới"
    },
    {
        "id": "huyen_den",
        "name": "Huyền (玄)",
        "char": "玄",
        "kangxi": 95,
        "strokes": 5,
        "hanViet": "HUYỀN",
        "meaning": "Màu đen huyền, huyền bí",
        "position": "trái / trên"
    },
    {
        "id": "ngoc",
        "name": "Ngọc / Vương (玉/王)",
        "char": "玉",
        "kangxi": 96,
        "strokes": 5,
        "hanViet": "NGỌC / VƯƠNG",
        "meaning": "Viên ngọc quý, nhà vua",
        "position": "trái / độc lập"
    },
    {
        "id": "qua_dua",
        "name": "Qua dưa (瓜)",
        "char": "瓜",
        "kangxi": 97,
        "strokes": 5,
        "hanViet": "QUA",
        "meaning": "Quả dưa",
        "position": "phải / độc lập"
    },
    {
        "id": "ngoa_ngoi",
        "name": "Ngõa (瓦)",
        "char": "瓦",
        "kangxi": 98,
        "strokes": 5,
        "hanViet": "NGÕA",
        "meaning": "Ngói, đồ gốm",
        "position": "phải / dưới"
    },
    {
        "id": "cam",
        "name": "Cam (甘)",
        "char": "甘",
        "kangxi": 99,
        "strokes": 5,
        "hanViet": "CAM",
        "meaning": "Vị ngọt",
        "position": "trái / độc lập"
    },
    {
        "id": "sinh",
        "name": "Sinh (生)",
        "char": "生",
        "kangxi": 100,
        "strokes": 5,
        "hanViet": "SINH",
        "meaning": "Sinh sống, đẻ ra",
        "position": "đa vị trí"
    },
    {
        "id": "dung",
        "name": "Dụng (用)",
        "char": "用",
        "kangxi": 101,
        "strokes": 5,
        "hanViet": "DỤNG",
        "meaning": "Sử dụng",
        "position": "đa vị trí"
    },
    {
        "id": "dien",
        "name": "Điền (田)",
        "char": "田",
        "kangxi": 102,
        "strokes": 5,
        "hanViet": "ĐIỀN",
        "meaning": "Ruộng đất",
        "position": "trái / trên / dưới"
    },
    {
        "id": "that_vai",
        "name": "Thất (疋)",
        "char": "疋",
        "kangxi": 103,
        "strokes": 5,
        "hanViet": "THẤT",
        "meaning": "Tấm vải, đơn vị đo chiều dài",
        "position": "dưới / trái"
    },
    {
        "id": "nach",
        "name": "Nạch (疒)",
        "char": "疒",
        "kangxi": 104,
        "strokes": 5,
        "hanViet": "NẠCH",
        "meaning": "Bệnh tật",
        "position": "bao trên-trái"
    },
    {
        "id": "bat_dau",
        "name": "Bát đầu (癶)",
        "char": "癶",
        "kangxi": 105,
        "strokes": 5,
        "hanViet": "BÁT",
        "meaning": "Đôi chân bước",
        "position": "trên"
    },
    {
        "id": "bach",
        "name": "Bạch (白)",
        "char": "白",
        "kangxi": 106,
        "strokes": 5,
        "hanViet": "BẠCH",
        "meaning": "Màu trắng",
        "position": "trái / trên / phải"
    },
    {
        "id": "bi",
        "name": "Bì (皮)",
        "char": "皮",
        "kangxi": 107,
        "strokes": 5,
        "hanViet": "BÌ",
        "meaning": "Da, vỏ",
        "position": "phải / độc lập"
    },
    {
        "id": "manh",
        "name": "Mãnh (皿)",
        "char": "皿",
        "kangxi": 108,
        "strokes": 5,
        "hanViet": "MÃNH",
        "meaning": "Cái đĩa, bát",
        "position": "dưới"
    },
    {
        "id": "muc",
        "name": "Mục (目)",
        "char": "目",
        "kangxi": 109,
        "strokes": 5,
        "hanViet": "MỤC",
        "meaning": "Con mắt",
        "position": "trái / trên / dưới"
    },
    {
        "id": "mau_giao",
        "name": "Mâu (矛)",
        "char": "矛",
        "kangxi": 110,
        "strokes": 5,
        "hanViet": "MÂU",
        "meaning": "Cây giáo mác",
        "position": "trái"
    },
    {
        "id": "thi_ten",
        "name": "Thỉ (矢)",
        "char": "矢",
        "kangxi": 111,
        "strokes": 5,
        "hanViet": "THỈ",
        "meaning": "Mũi tên",
        "position": "trái / trong"
    },
    {
        "id": "thach",
        "name": "Thạch (石)",
        "char": "石",
        "kangxi": 112,
        "strokes": 5,
        "hanViet": "THẠCH",
        "meaning": "Hòn đá",
        "position": "trái / dưới"
    },
    {
        "id": "thi_than",
        "name": "Thị thần (示/礻)",
        "char": "礻",
        "kangxi": 113,
        "strokes": 5,
        "hanViet": "THỊ",
        "meaning": "Thần linh, lễ nghi",
        "position": "trái / dưới"
    },
    {
        "id": "nhuu_vet",
        "name": "Nhựu (禸)",
        "char": "禸",
        "kangxi": 114,
        "strokes": 5,
        "hanViet": "NHỰU",
        "meaning": "Vết chân, lốt chân",
        "position": "dưới"
    },
    {
        "id": "hoa_lua",
        "name": "Hòa (禾)",
        "char": "禾",
        "kangxi": 115,
        "strokes": 5,
        "hanViet": "HÒA",
        "meaning": "Cây lúa",
        "position": "trái"
    },
    {
        "id": "huyet_hang",
        "name": "Huyệt (穴)",
        "char": "穴",
        "kangxi": 116,
        "strokes": 5,
        "hanViet": "HUYỆT",
        "meaning": "Hang động, lỗ",
        "position": "trên"
    },
    {
        "id": "lap",
        "name": "Lập (立)",
        "char": "立",
        "kangxi": 117,
        "strokes": 5,
        "hanViet": "LẬP",
        "meaning": "Đứng thẳng",
        "position": "trái / trên"
    },
    {
        "id": "vong",
        "name": "Võng (罒)",
        "char": "罒",
        "kangxi": 122,
        "strokes": 5,
        "hanViet": "VÕNG",
        "meaning": "Cái lưới",
        "position": "trên"
    },
    {
        "id": "y_ao",
        "name": "Y áo (衣/衤)",
        "char": "衤",
        "kangxi": 145,
        "strokes": 5,
        "hanViet": "Y",
        "meaning": "Quần áo",
        "position": "trái / dưới"
    },
    {
        "id": "khi",
        "name": "Khí (気)",
        "char": "気",
        "kangxi": 84,
        "strokes": 6,
        "hanViet": "KHÍ",
        "meaning": "Hơi thở, không khí",
        "position": "bao trên-phải"
    },
    {
        "id": "truc",
        "name": "Trúc (竹/⺮)",
        "char": "⺮",
        "kangxi": 118,
        "strokes": 6,
        "hanViet": "TRÚC",
        "meaning": "Cây tre, trúc",
        "position": "trên"
    },
    {
        "id": "me",
        "name": "Mễ (米)",
        "char": "米",
        "kangxi": 119,
        "strokes": 6,
        "hanViet": "MỄ",
        "meaning": "Hạt gạo",
        "position": "trái / dưới"
    },
    {
        "id": "ty",
        "name": "Ty (糸)",
        "char": "糸",
        "kangxi": 120,
        "strokes": 6,
        "hanViet": "TY",
        "meaning": "Sợi tơ, dây",
        "position": "trái / dưới"
    },
    {
        "id": "phau_sanh",
        "name": "Phẫu (缶)",
        "char": "缶",
        "kangxi": 121,
        "strokes": 6,
        "hanViet": "PHẪU",
        "meaning": "Đồ sành, bình gốm",
        "position": "trái / dưới"
    },
    {
        "id": "duong",
        "name": "Dương (羊)",
        "char": "羊",
        "kangxi": 123,
        "strokes": 6,
        "hanViet": "DƯƠNG",
        "meaning": "Con cừu",
        "position": "trên / trái"
    },
    {
        "id": "vu_long",
        "name": "Vũ lông (羽)",
        "char": "羽",
        "kangxi": 124,
        "strokes": 6,
        "hanViet": "VŨ",
        "meaning": "Đôi cánh, lông vũ",
        "position": "trên / phải"
    },
    {
        "id": "nhi_ma",
        "name": "Nhi mà (而)",
        "char": "而",
        "kangxi": 126,
        "strokes": 6,
        "hanViet": "NHI",
        "meaning": "Mà, và, bộ râu",
        "position": "dưới / trên"
    },
    {
        "id": "loi_cay",
        "name": "Lỗi (耒)",
        "char": "耒",
        "kangxi": 127,
        "strokes": 6,
        "hanViet": "LỖI",
        "meaning": "Cái cày",
        "position": "trái"
    },
    {
        "id": "nhi_tai",
        "name": "Nhĩ (耳)",
        "char": "耳",
        "kangxi": 128,
        "strokes": 6,
        "hanViet": "NHĨ",
        "meaning": "Cái tai",
        "position": "trái / trên"
    },
    {
        "id": "duat_but",
        "name": "Duật (聿)",
        "char": "聿",
        "kangxi": 129,
        "strokes": 6,
        "hanViet": "DUẬT",
        "meaning": "Cây bút",
        "position": "trên / phải"
    },
    {
        "id": "than_toi",
        "name": "Thần tôi (臣)",
        "char": "臣",
        "kangxi": 131,
        "strokes": 6,
        "hanViet": "THẦN",
        "meaning": "Bầy tôi, bề tôi",
        "position": "trái / độc lập"
    },
    {
        "id": "tu",
        "name": "Tự (自)",
        "char": "自",
        "kangxi": 132,
        "strokes": 6,
        "hanViet": "TỰ",
        "meaning": "Bản thân, cái mũi",
        "position": "trên / trái"
    },
    {
        "id": "chi_den",
        "name": "Chí (至)",
        "char": "至",
        "kangxi": 133,
        "strokes": 6,
        "hanViet": "CHÍ",
        "meaning": "Đi đến",
        "position": "dưới / phải"
    },
    {
        "id": "cuu_coi",
        "name": "Cữu (臼)",
        "char": "臼",
        "kangxi": 134,
        "strokes": 6,
        "hanViet": "CỮU",
        "meaning": "Cái cối giã gạo",
        "position": "trên / giữa"
    },
    {
        "id": "thiet_luoi",
        "name": "Thiệt (舌)",
        "char": "舌",
        "kangxi": 135,
        "strokes": 6,
        "hanViet": "THIỆT",
        "meaning": "Cái lưỡi",
        "position": "phải / trái"
    },
    {
        "id": "suyen",
        "name": "Suyễn (舛)",
        "char": "舛",
        "kangxi": 136,
        "strokes": 6,
        "hanViet": "SUYỄN",
        "meaning": "Chân múa đối nghịch",
        "position": "dưới"
    },
    {
        "id": "chu_thuyen",
        "name": "Chu (舟)",
        "char": "舟",
        "kangxi": 137,
        "strokes": 6,
        "hanViet": "CHU",
        "meaning": "Con thuyền",
        "position": "trái"
    },
    {
        "id": "can_que",
        "name": "Cấn (艮)",
        "char": "艮",
        "kangxi": 138,
        "strokes": 6,
        "hanViet": "CẤN",
        "meaning": "Quẻ Cấn, dừng",
        "position": "phải"
    },
    {
        "id": "sac",
        "name": "Sắc (色)",
        "char": "色",
        "kangxi": 139,
        "strokes": 6,
        "hanViet": "SẮC",
        "meaning": "Màu sắc",
        "position": "phải / độc lập"
    },
    {
        "id": "ho_van",
        "name": "Hô (虍)",
        "char": "虍",
        "kangxi": 141,
        "strokes": 6,
        "hanViet": "HÔ",
        "meaning": "Vằn vện của con hổ",
        "position": "bao trên-trái"
    },
    {
        "id": "trung",
        "name": "Trùng (虫)",
        "char": "虫",
        "kangxi": 142,
        "strokes": 6,
        "hanViet": "TRÙNG",
        "meaning": "Sâu bọ, côn trùng",
        "position": "trái / dưới"
    },
    {
        "id": "huyet_mau",
        "name": "Huyết (血)",
        "char": "血",
        "kangxi": 143,
        "strokes": 6,
        "hanViet": "HUYẾT",
        "meaning": "Máu",
        "position": "trái / dưới"
    },
    {
        "id": "hanh",
        "name": "Hành (行)",
        "char": "行",
        "kangxi": 144,
        "strokes": 6,
        "hanViet": "HÀNH",
        "meaning": "Đi lại, ngã tư",
        "position": "bao hai bên"
    },
    {
        "id": "tay",
        "name": "Tây / Á (西)",
        "char": "西",
        "kangxi": 146,
        "strokes": 6,
        "hanViet": "TÂY / Á",
        "meaning": "Hướng Tây, che đậy",
        "position": "trên / độc lập"
    },
    {
        "id": "kien",
        "name": "Kiến (見)",
        "char": "見",
        "kangxi": 147,
        "strokes": 7,
        "hanViet": "KIẾN",
        "meaning": "Nhìn, thấy",
        "position": "phải / dưới"
    },
    {
        "id": "giac",
        "name": "Giác (角)",
        "char": "角",
        "kangxi": 148,
        "strokes": 7,
        "hanViet": "GIÁC",
        "meaning": "Góc cạnh, cái sừng",
        "position": "trái / độc lập"
    },
    {
        "id": "ngon",
        "name": "Ngôn (言)",
        "char": "言",
        "kangxi": 149,
        "hanViet": "NGÔN",
        "strokes": 7,
        "meaning": "Lời nói, ngôn ngữ",
        "position": "trái / dưới"
    },
    {
        "id": "coc",
        "name": "Cốc (谷)",
        "char": "谷",
        "kangxi": 150,
        "strokes": 7,
        "hanViet": "CỐC",
        "meaning": "Thung lũng",
        "position": "trái / phải"
    },
    {
        "id": "dau_hat",
        "name": "Đậu (豆)",
        "char": "豆",
        "kangxi": 151,
        "strokes": 7,
        "hanViet": "ĐẬU",
        "meaning": "Hạt đậu",
        "position": "dưới / trái"
    },
    {
        "id": "thi_heo",
        "name": "Thỉ heo (豕)",
        "char": "豕",
        "kangxi": 152,
        "strokes": 7,
        "hanViet": "THỈ",
        "meaning": "Con heo",
        "position": "phải / dưới"
    },
    {
        "id": "trai_sau",
        "name": "Trãi (豸)",
        "char": "豸",
        "kangxi": 153,
        "strokes": 7,
        "hanViet": "TRÃI",
        "meaning": "Loài thú / sâu không chân",
        "position": "trái"
    },
    {
        "id": "boi",
        "name": "Bối (貝)",
        "char": "貝",
        "kangxi": 154,
        "strokes": 7,
        "hanViet": "BỐI",
        "meaning": "Vỏ sò, tiền bạc",
        "position": "trái / dưới"
    },
    {
        "id": "xich",
        "name": "Xích (赤)",
        "char": "赤",
        "kangxi": 155,
        "strokes": 7,
        "hanViet": "XÍCH",
        "meaning": "Màu đỏ",
        "position": "trái / độc lập"
    },
    {
        "id": "tau",
        "name": "Tẩu (走)",
        "char": "走",
        "kangxi": 156,
        "strokes": 7,
        "hanViet": "TẨU",
        "meaning": "Chạy",
        "position": "bao trái-dưới"
    },
    {
        "id": "tuc",
        "name": "Túc (足)",
        "char": "足",
        "kangxi": 157,
        "strokes": 7,
        "hanViet": "TÚC",
        "meaning": "Bàn chân",
        "position": "trái / dưới"
    },
    {
        "id": "than",
        "name": "Thân (身)",
        "char": "身",
        "kangxi": 158,
        "strokes": 7,
        "hanViet": "THÂN",
        "meaning": "Thân thể",
        "position": "trái / độc lập"
    },
    {
        "id": "xa",
        "name": "Xa (車)",
        "char": "車",
        "kangxi": 159,
        "strokes": 7,
        "hanViet": "XA",
        "meaning": "Xe cộ",
        "position": "trái / dưới"
    },
    {
        "id": "tan",
        "name": "Tân (辛)",
        "char": "辛",
        "kangxi": 160,
        "hanViet": "TÂN",
        "strokes": 7,
        "meaning": "Vị cay, vất vả",
        "position": "trái / phải"
    },
    {
        "id": "than_thin",
        "name": "Thần thìn (辰)",
        "char": "辰",
        "kangxi": 161,
        "strokes": 7,
        "hanViet": "THẦN",
        "meaning": "Sao Thần, nông nghiệp",
        "position": "dưới / bao"
    },
    {
        "id": "dau_ruou",
        "name": "Dậu (酉)",
        "char": "酉",
        "kangxi": 164,
        "strokes": 7,
        "hanViet": "DẬU",
        "meaning": "Bình rượu",
        "position": "trái"
    },
    {
        "id": "bien_phan",
        "name": "Biện (釆)",
        "char": "釆",
        "kangxi": 165,
        "strokes": 7,
        "hanViet": "BIỆN",
        "meaning": "Phân biệt, dấu chân thú",
        "position": "trên / trái"
    },
    {
        "id": "ly_lang",
        "name": "Lý (里)",
        "char": "里",
        "kangxi": 166,
        "strokes": 7,
        "hanViet": "LÝ",
        "meaning": "Làng quê, dặm",
        "position": "trái / trên"
    },
    {
        "id": "mach",
        "name": "Mạch (麦)",
        "char": "麦",
        "kangxi": 199,
        "strokes": 7,
        "hanViet": "MẠCH",
        "meaning": "Lúa mạch",
        "position": "độc lập / trái"
    },
    {
        "id": "kim",
        "name": "Kim (金)",
        "char": "金",
        "kangxi": 167,
        "strokes": 8,
        "hanViet": "KIM",
        "meaning": "Kim loại, vàng, tiền",
        "position": "trái / dưới"
    },
    {
        "id": "truong",
        "name": "Trường (長)",
        "char": "長",
        "kangxi": 168,
        "strokes": 8,
        "hanViet": "TRƯỜNG",
        "meaning": "Dài lâu, đứng đầu",
        "position": "trái / độc lập"
    },
    {
        "id": "mon",
        "name": "Môn (門)",
        "char": "門",
        "kangxi": 169,
        "strokes": 8,
        "hanViet": "MÔN",
        "meaning": "Cổng, cửa hai cánh",
        "position": "bao ngoài"
    },
    {
        "id": "dai_kip",
        "name": "Đãi kịp (隶)",
        "char": "隶",
        "kangxi": 171,
        "strokes": 8,
        "hanViet": "ĐÃI",
        "meaning": "Kịp, kịp đến",
        "position": "phải"
    },
    {
        "id": "chuy_chim",
        "name": "Chuy (隹)",
        "char": "隹",
        "kangxi": 172,
        "strokes": 8,
        "hanViet": "CHUY",
        "meaning": "Chim đuôi ngắn",
        "position": "phải / trên"
    },
    {
        "id": "vu_mua",
        "name": "Vũ mưa (雨)",
        "char": "雨",
        "kangxi": 173,
        "strokes": 8,
        "hanViet": "VŨ",
        "meaning": "Mưa, thời tiết",
        "position": "trên"
    },
    {
        "id": "thanh",
        "name": "Thanh (青)",
        "char": "青",
        "kangxi": 174,
        "strokes": 8,
        "hanViet": "THANH",
        "meaning": "Màu xanh",
        "position": "trái / phải"
    },
    {
        "id": "phi",
        "name": "Phi (非)",
        "char": "非",
        "kangxi": 175,
        "strokes": 8,
        "hanViet": "PHI",
        "meaning": "Không phải, sai",
        "position": "trên / trái"
    },
    {
        "id": "thuc",
        "name": "Thực (食/飠)",
        "char": "飠",
        "kangxi": 184,
        "strokes": 8,
        "hanViet": "THỰC",
        "meaning": "Đồ ăn, ăn uống",
        "position": "trái / dưới"
    },
    {
        "id": "dien_mat",
        "name": "Diện (面)",
        "char": "面",
        "kangxi": 176,
        "strokes": 9,
        "hanViet": "DIỆN",
        "meaning": "Khuôn mặt, bề mặt",
        "position": "độc lập / trái"
    },
    {
        "id": "cach",
        "name": "Cách (革)",
        "char": "革",
        "kangxi": 177,
        "strokes": 9,
        "hanViet": "CÁCH",
        "meaning": "Da thuộc, cải cách",
        "position": "trái"
    },
    {
        "id": "vi_da",
        "name": "Vi da (韋)",
        "char": "韋",
        "kangxi": 178,
        "strokes": 9,
        "hanViet": "VI",
        "meaning": "Da thuộc mềm",
        "position": "phải"
    },
    {
        "id": "phi_cuu",
        "name": "Phỉ (韭)",
        "char": "韭",
        "kangxi": 179,
        "strokes": 9,
        "hanViet": "PHỈ",
        "meaning": "Rau phỉ (hẹ)",
        "position": "dưới / độc lập"
    },
    {
        "id": "am",
        "name": "Âm (音)",
        "char": "音",
        "kangxi": 180,
        "strokes": 9,
        "hanViet": "ÂM",
        "meaning": "Âm thanh",
        "position": "trái / dưới"
    },
    {
        "id": "hiet",
        "name": "Hiệt (頁)",
        "char": "頁",
        "kangxi": 181,
        "strokes": 9,
        "hanViet": "HIỆT",
        "meaning": "Cái đầu, trang giấy",
        "position": "phải"
    },
    {
        "id": "phong",
        "name": "Phong (風)",
        "char": "風",
        "kangxi": 182,
        "strokes": 9,
        "hanViet": "PHONG",
        "meaning": "Gió",
        "position": "bao / phải"
    },
    {
        "id": "phi_bay",
        "name": "Phi bay (飛)",
        "char": "飛",
        "kangxi": 183,
        "strokes": 9,
        "hanViet": "PHI",
        "meaning": "Bay lượn",
        "position": "độc lập"
    },
    {
        "id": "thu_co",
        "name": "Thủ cổ (首)",
        "char": "首",
        "kangxi": 185,
        "strokes": 9,
        "hanViet": "THỦ",
        "meaning": "Cái cổ, đầu tiên",
        "position": "trái / trên"
    },
    {
        "id": "huong_thom",
        "name": "Hương (香)",
        "char": "香",
        "kangxi": 186,
        "strokes": 9,
        "hanViet": "HƯƠNG",
        "meaning": "Mùi hương, hương thơm",
        "position": "trái / độc lập"
    },
    {
        "id": "ma",
        "name": "Mã (馬)",
        "char": "馬",
        "kangxi": 187,
        "strokes": 10,
        "hanViet": "MÃ",
        "meaning": "Con ngựa",
        "position": "trái / dưới"
    },
    {
        "id": "cot_xuong",
        "name": "Cốt (骨)",
        "char": "骨",
        "kangxi": 188,
        "strokes": 10,
        "hanViet": "CỐT",
        "meaning": "Xương",
        "position": "trái / độc lập"
    },
    {
        "id": "cao",
        "name": "Cao (高)",
        "char": "高",
        "kangxi": 189,
        "strokes": 10,
        "hanViet": "CAO",
        "meaning": "Cao lớn",
        "position": "độc lập"
    },
    {
        "id": "buu_toc",
        "name": "Bưu tóc (髟)",
        "char": "髟",
        "kangxi": 190,
        "strokes": 10,
        "hanViet": "BƯU",
        "meaning": "Mái tóc dài",
        "position": "trên"
    },
    {
        "id": "dau_chien",
        "name": "Đấu (鬥)",
        "char": "鬥",
        "kangxi": 191,
        "strokes": 10,
        "hanViet": "ĐẤU",
        "meaning": "Chống nhau, chiến đấu",
        "position": "bao trên"
    },
    {
        "id": "suong_ruou",
        "name": "Sưởng (鬯)",
        "char": "鬯",
        "kangxi": 192,
        "strokes": 10,
        "hanViet": "SƯỞNG",
        "meaning": "Rượu nếp thơm tế lễ",
        "position": "trái / độc lập"
    },
    {
        "id": "cach_dinh",
        "name": "Cách đỉnh (鬲)",
        "char": "鬲",
        "kangxi": 193,
        "strokes": 10,
        "hanViet": "CÁCH",
        "meaning": "Cái đỉnh, nồi 3 chân",
        "position": "trái / dưới"
    },
    {
        "id": "quy_ma",
        "name": "Quỷ (鬼)",
        "char": "鬼",
        "kangxi": 194,
        "strokes": 10,
        "hanViet": "QUỶ",
        "meaning": "Con quỷ, linh hồn",
        "position": "phải / bao dưới"
    },
    {
        "id": "ngu",
        "name": "Ngư (魚)",
        "char": "魚",
        "kangxi": 195,
        "strokes": 11,
        "hanViet": "NGƯ",
        "meaning": "Con cá",
        "position": "trái / dưới"
    },
    {
        "id": "dieu",
        "name": "Điểu (鳥)",
        "char": "鳥",
        "kangxi": 196,
        "strokes": 11,
        "hanViet": "ĐIỂU",
        "meaning": "Con chim",
        "position": "phải / dưới"
    },
    {
        "id": "lo_man",
        "name": "Lỗ (鹵)",
        "char": "鹵",
        "kangxi": 197,
        "strokes": 11,
        "hanViet": "LỖ",
        "meaning": "Đất mặn, muối mỏ",
        "position": "trái"
    },
    {
        "id": "loc_huou",
        "name": "Lộc (鹿)",
        "char": "鹿",
        "kangxi": 198,
        "strokes": 11,
        "hanViet": "LỘC",
        "meaning": "Con hươu",
        "position": "trên / bao trái"
    },
    {
        "id": "ma_gai",
        "name": "Ma (麻)",
        "char": "麻",
        "kangxi": 200,
        "strokes": 11,
        "hanViet": "MA",
        "meaning": "Cây gai",
        "position": "bao trên-trái"
    },
    {
        "id": "hoang",
        "name": "Hoàng (黄)",
        "char": "黄",
        "kangxi": 201,
        "strokes": 11,
        "hanViet": "HOÀNG",
        "meaning": "Màu vàng",
        "position": "trái / độc lập"
    },
    {
        "id": "hac",
        "name": "Hắc (黒)",
        "char": "黒",
        "kangxi": 203,
        "strokes": 11,
        "hanViet": "HẮC",
        "meaning": "Màu đen",
        "position": "trái / độc lập"
    },
    {
        "id": "thu_lua",
        "name": "Thử lúa (黍)",
        "char": "黍",
        "kangxi": 202,
        "strokes": 12,
        "hanViet": "THỬ",
        "meaning": "Lúa nếp",
        "position": "trái / trên"
    },
    {
        "id": "chi_may",
        "name": "Chỉ may (黹)",
        "char": "黹",
        "kangxi": 204,
        "strokes": 12,
        "hanViet": "CHỈ",
        "meaning": "May áo, thêu thùa",
        "position": "trái"
    },
    {
        "id": "xi",
        "name": "Xỉ (歯)",
        "char": "歯",
        "kangxi": 211,
        "strokes": 12,
        "hanViet": "XỈ",
        "meaning": "Cái răng",
        "position": "trái / độc lập"
    },
    {
        "id": "manh_ech",
        "name": "Mãnh ếch (黽)",
        "char": "黽",
        "kangxi": 205,
        "strokes": 13,
        "hanViet": "MÃNH",
        "meaning": "Con ếch, cố gắng",
        "position": "dưới / độc lập"
    },
    {
        "id": "dinh_ba",
        "name": "Đỉnh (鼎)",
        "char": "鼎",
        "kangxi": 206,
        "strokes": 13,
        "hanViet": "ĐỈNH",
        "meaning": "Cái đỉnh ba chân",
        "position": "độc lập"
    },
    {
        "id": "co_trong",
        "name": "Cổ trống (鼓)",
        "char": "鼓",
        "kangxi": 207,
        "strokes": 13,
        "hanViet": "CỔ",
        "meaning": "Cái trống",
        "position": "trái / độc lập"
    },
    {
        "id": "thu_chuot",
        "name": "Thử chuột (鼠)",
        "char": "鼠",
        "kangxi": 208,
        "strokes": 13,
        "hanViet": "THỬ",
        "meaning": "Con chuột",
        "position": "trái / độc lập"
    },
    {
        "id": "ty_mui",
        "name": "Tỵ (鼻)",
        "char": "鼻",
        "kangxi": 209,
        "strokes": 14,
        "hanViet": "TỴ",
        "meaning": "Cái mũi",
        "position": "trái / độc lập"
    },
    {
        "id": "te_ngang",
        "name": "Tề (齊/斉)",
        "char": "齊",
        "kangxi": 210,
        "strokes": 14,
        "hanViet": "TỀ",
        "meaning": "Ngang bằng, cùng nhau",
        "position": "độc lập / trên"
    },
    {
        "id": "long_rong",
        "name": "Long (龍/竜)",
        "char": "龍",
        "kangxi": 212,
        "strokes": 16,
        "hanViet": "LONG",
        "meaning": "Con rồng",
        "position": "độc lập / phải"
    },
    {
        "id": "quy_rua",
        "name": "Quy (龜/亀)",
        "char": "龜",
        "kangxi": 213,
        "strokes": 16,
        "hanViet": "QUY",
        "meaning": "Con rùa",
        "position": "độc lập"
    },
    {
        "id": "duoc_sao",
        "name": "Dược (龠)",
        "char": "龠",
        "kangxi": 214,
        "strokes": 17,
        "hanViet": "DƯỢC",
        "meaning": "Cây sáo 3 lỗ",
        "position": "trái / độc lập"
    }
];

// Bản đồ tag bộ chữ cho từng Kanji: { primaryRadical, radicals: [...] }
const KANJI_CHARACTER_TAGS = {
    "十": {"primaryRadical": "Thập (十)", "radicals": ["Thập (十)"]},
    "土": {"primaryRadical": "Thổ (土)", "radicals": ["Thổ (土)"]},
    "夫": {"primaryRadical": "Đại (大)", "radicals": ["Đại (大)", "Nhất (一)"]},
    "用": {"primaryRadical": "Dụng (用)", "radicals": ["Dụng (用)"]},
    "万": {"primaryRadical": "Nhất (一)", "radicals": ["Nhất (一)"]},
    "目": {"primaryRadical": "Mục (目)", "radicals": ["Mục (目)"]},
    "子": {"primaryRadical": "Tử (子)", "radicals": ["Tử (子)"]},
    "己": {"primaryRadical": "Kỷ bản thân (己)", "radicals": ["Kỷ bản thân (己)"]},
    "豆": {"primaryRadical": "Đậu (豆)", "radicals": ["Đậu (豆)", "Nhất (一)", "Khẩu (口)"]},
    "馬": {"primaryRadical": "Mã (馬)", "radicals": ["Mã (馬)", "4 chấm Hỏa (灬)"]},
    "九": {"primaryRadical": "Ất (乙)", "radicals": ["Ất (乙)", "Phiệt (丿)"]},
    "工": {"primaryRadical": "Công (工)", "radicals": ["Công (工)"]},
    "天": {"primaryRadical": "Đại (大)", "radicals": ["Đại (大)", "Nhất (一)"]},
    "月": {"primaryRadical": "Nguyệt (月)", "radicals": ["Nguyệt (月)"]},
    "力": {"primaryRadical": "Lực (力)", "radicals": ["Lực (力)"]},
    "百": {"primaryRadical": "Bạch (白)", "radicals": ["Bạch (白)", "Nhất (一)"]},
    "女": {"primaryRadical": "Nữ (女)", "radicals": ["Nữ (女)"]},
    "金": {"primaryRadical": "Kim (金)", "radicals": ["Kim (金)", "Nhân nón (𠆢)", "Ngọc / Vương (玉/王)"]},
    "立": {"primaryRadical": "Lập (立)", "radicals": ["Lập (立)"]},
    "食": {"primaryRadical": "Thực (食/飠)", "radicals": ["Thực (食/飠)", "Nhân nón (𠆢)", "Cấn (艮)"]},
    "八": {"primaryRadical": "Bát (八)", "radicals": ["Bát (八)"]},
    "半": {"primaryRadical": "Thập (十)", "radicals": ["Thập (十)", "Bát (八)"]},
    "大": {"primaryRadical": "Đại (大)", "radicals": ["Đại (大)"]},
    "出": {"primaryRadical": "Khảm (凵)", "radicals": ["Khảm (凵)", "Sơn (山)", "Triệt (屮)"]},
    "刀": {"primaryRadical": "Đao (刀)", "radicals": ["Đao (刀)"]},
    "白": {"primaryRadical": "Bạch (白)", "radicals": ["Bạch (白)"]},
    "男": {"primaryRadical": "Điền (田)", "radicals": ["Điền (田)", "Lực (力)"]},
    "門": {"primaryRadical": "Môn (門)", "radicals": ["Môn (門)"]},
    "氏": {"primaryRadical": "Thị họ (氏)", "radicals": ["Thị họ (氏)"]},
    "央": {"primaryRadical": "Đại (大)", "radicals": ["Đại (大)", "Quynh (冂)"]},
    "七": {"primaryRadical": "Nhất (一)", "radicals": ["Nhất (一)", "Ất (乙)"]},
    "生": {"primaryRadical": "Sinh (生)", "radicals": ["Sinh (生)"]},
    "入": {"primaryRadical": "Nhập (入)", "radicals": ["Nhập (入)"]},
    "山": {"primaryRadical": "Sơn (山)", "radicals": ["Sơn (山)"]},
    "正": {"primaryRadical": "Chỉ (止)", "radicals": ["Chỉ (止)", "Nhất (一)"]},
    "日": {"primaryRadical": "Nhật (日)", "radicals": ["Nhật (日)"]},
    "由": {"primaryRadical": "Điền (田)", "radicals": ["Điền (田)", "Cổn (丨)"]},
    "西": {"primaryRadical": "Tây / Á (西)", "radicals": ["Tây / Á (西)"]},
    "手": {"primaryRadical": "Thủ (手)", "radicals": ["Thủ (手)"]},
    "雨": {"primaryRadical": "Vũ mưa (雨)", "radicals": ["Vũ mưa (雨)"]},
    "六": {"primaryRadical": "Bát (八)", "radicals": ["Bát (八)", "Đầu (亠)"]},
    "牛": {"primaryRadical": "Ngưu (牛/牜)", "radicals": ["Ngưu (牛/牜)"]},
    "人": {"primaryRadical": "Nhân (人)", "radicals": ["Nhân (人)"]},
    "火": {"primaryRadical": "Hỏa (火)", "radicals": ["Hỏa (火)"]},
    "止": {"primaryRadical": "Chỉ (止)", "radicals": ["Chỉ (止)"]},
    "中": {"primaryRadical": "Cổn (丨)", "radicals": ["Cổn (丨)", "Khẩu (口)"]},
    "田": {"primaryRadical": "Điền (田)", "radicals": ["Điền (田)"]},
    "亡": {"primaryRadical": "Đầu (亠)", "radicals": ["Đầu (亠)", "Ất (乙)"]},
    "反": {"primaryRadical": "Hựu (又)", "radicals": ["Hựu (又)", "Hán (厂)"]},
    "辛": {"primaryRadical": "Tân (辛)", "radicals": ["Tân (辛)", "Lập (立)", "Thập (十)"]},
    "五": {"primaryRadical": "Nhị (二)", "radicals": ["Nhị (二)"]},
    "年": {"primaryRadical": "Can (干)", "radicals": ["Can (干)", "Phiệt (丿)"]},
    "末": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Nhất (一)"]},
    "水": {"primaryRadical": "Thủy (水)", "radicals": ["Thủy (水)"]},
    "上": {"primaryRadical": "Nhất (一)", "radicals": ["Nhất (一)", "Bốc (卜)"]},
    "合": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Nhân nón (𠆢)", "Nhất (一)"]},
    "重": {"primaryRadical": "Lý (里)", "radicals": ["Lý (里)", "Phiệt (丿)", "Thập (十)"]},
    "寺": {"primaryRadical": "Thốn (寸)", "radicals": ["Thốn (寸)", "Thổ (土)"]},
    "欠": {"primaryRadical": "Khiếm (欠)", "radicals": ["Khiếm (欠)"]},
    "舌": {"primaryRadical": "Thiệt (舌)", "radicals": ["Thiệt (舌)", "Thập (十)", "Khẩu (口)"]},
    "走": {"primaryRadical": "Tẩu (走)", "radicals": ["Tẩu (走)", "Thổ (土)", "Chỉ (止)"]},
    "四": {"primaryRadical": "Vi (囗)", "radicals": ["Vi (囗)", "Nhi / Nhân đi (儿)"]},
    "午": {"primaryRadical": "Thập (十)", "radicals": ["Thập (十)", "Phiệt (丿)"]},
    "未": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Nhất (一)"]},
    "主": {"primaryRadical": "Chủ (丶)", "radicals": ["Chủ (丶)", "Ngọc / Vương (玉/王)"]},
    "下": {"primaryRadical": "Nhất (一)", "radicals": ["Nhất (一)", "Bốc (卜)"]},
    "古": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Thập (十)"]},
    "車": {"primaryRadical": "Xa (車)", "radicals": ["Xa (車)"]},
    "川": {"primaryRadical": "Xuyên (川)", "radicals": ["Xuyên (川)"]},
    "可": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Nhất (一)", "Quyết (亅)"]},
    "言": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Đầu (亠)", "Khẩu (口)"]},
    "赤": {"primaryRadical": "Xích (赤)", "radicals": ["Xích (赤)", "Thổ (土)"]},
    "三": {"primaryRadical": "Nhất (一)", "radicals": ["Nhất (一)", "Nhị (二)"]},
    "平": {"primaryRadical": "Can (干)", "radicals": ["Can (干)", "Bát (八)"]},
    "米": {"primaryRadical": "Mễ (米)", "radicals": ["Mễ (米)"]},
    "王": {"primaryRadical": "Ngọc / Vương (玉/王)", "radicals": ["Ngọc / Vương (玉/王)"]},
    "不": {"primaryRadical": "Nhất (一)", "radicals": ["Nhất (一)", "Bốc (卜)", "Phiệt (丿)"]},
    "口": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)"]},
    "具": {"primaryRadical": "Bát (八)", "radicals": ["Bát (八)", "Mục (目)"]},
    "多": {"primaryRadical": "Tịch (夕)", "radicals": ["Tịch (夕)"]},
    "丁": {"primaryRadical": "Nhất (一)", "radicals": ["Nhất (一)", "Quyết (亅)"]},
    "耳": {"primaryRadical": "Nhĩ (耳)", "radicals": ["Nhĩ (耳)"]},
    "免": {"primaryRadical": "Nhi / Nhân đi (儿)", "radicals": ["Nhi / Nhân đi (儿)", "Khẩu (口)"]},
    "二": {"primaryRadical": "Nhị (二)", "radicals": ["Nhị (二)"]},
    "千": {"primaryRadical": "Thập (十)", "radicals": ["Thập (十)", "Phiệt (丿)"]},
    "木": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)"]},
    "丈": {"primaryRadical": "Nhất (一)", "radicals": ["Nhất (一)", "Phiệt (丿)"]},
    "肉": {"primaryRadical": "Nhục (肉/月)", "radicals": ["Nhục (肉/月)", "Nhân (人)"]},
    "分": {"primaryRadical": "Đao (刀)", "radicals": ["Đao (刀)", "Bát (八)"]},
    "貝": {"primaryRadical": "Bối (貝)", "radicals": ["Bối (貝)", "Mục (目)", "Bát (八)"]},
    "少": {"primaryRadical": "Tiểu (小)", "radicals": ["Tiểu (小)", "Phiệt (丿)"]},
    "才": {"primaryRadical": "Thủ (手)", "radicals": ["Thủ (手)"]},
    "羽": {"primaryRadical": "Vũ lông (羽)", "radicals": ["Vũ lông (羽)"]},
    "京": {"primaryRadical": "Đầu (亠)", "radicals": ["Đầu (亠)", "Khẩu (口)", "Tiểu (小)"]},
    "一": {"primaryRadical": "Nhất (一)", "radicals": ["Nhất (一)"]},
    "士": {"primaryRadical": "Sĩ (士)", "radicals": ["Sĩ (士)"]},
    "失": {"primaryRadical": "Đại (大)", "radicals": ["Đại (大)", "Phiệt (丿)"]},
    "内": {"primaryRadical": "Nhập (入)", "radicals": ["Nhập (入)", "Quynh (冂)", "Nhân (人)"]},
    "方": {"primaryRadical": "Phương (方)", "radicals": ["Phương (方)"]},
    "自": {"primaryRadical": "Tự (自)", "radicals": ["Tự (自)"]},
    "小": {"primaryRadical": "Tiểu (小)", "radicals": ["Tiểu (小)"]},
    "心": {"primaryRadical": "Tâm (心)", "radicals": ["Tâm (心)"]},
    "交": {"primaryRadical": "Đầu (亠)", "radicals": ["Đầu (亠)", "Phụ cha (父)"]},
    "羊": {"primaryRadical": "Dương (羊)", "radicals": ["Dương (羊)"]},
    "世": {"primaryRadical": "Nhất (一)", "radicals": ["Nhất (一)", "Thập (十)"]},
    "両": {"primaryRadical": "Nhất (一)", "radicals": ["Nhất (一)", "Quynh (冂)", "Sơn (山)"]},
    "乗": {"primaryRadical": "Phiệt (丿)", "radicals": ["Phiệt (丿)", "Mộc (木)", "Hòa (禾)"]},
    "乳": {"primaryRadical": "Ất (乙)", "radicals": ["Ất (乙)", "Trảo (爪/爫)", "Tử (子)"]},
    "事": {"primaryRadical": "Quyết (亅)", "radicals": ["Quyết (亅)", "Nhất (一)", "Khẩu (口)", "Kệ (彐)"]},
    "今": {"primaryRadical": "Nhân nón (𠆢)", "radicals": ["Nhân nón (𠆢)", "Nhân (人)"]},
    "介": {"primaryRadical": "Nhân nón (𠆢)", "radicals": ["Nhân nón (𠆢)", "Nhân (人)"]},
    "会": {"primaryRadical": "Nhân nón (𠆢)", "radicals": ["Nhân nón (𠆢)", "Nhân (人)", "Nhị (二)", "Khư (厶)"]},
    "亻": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)"]},
    "仕": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Sĩ (士)"]},
    "付": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Thốn (寸)"]},
    "休": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Mộc (木)"]},
    "伝": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Nhị (二)", "Khư (厶)"]},
    "何": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Khẩu (口)", "Nhất (一)"]},
    "作": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Phiệt (丿)"]},
    "体": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Mộc (木)", "Nhất (一)"]},
    "住": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Chủ (丶)", "Ngọc / Vương (玉/王)"]},
    "低": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Thị họ (氏)", "Nhất (一)"]},
    "価": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Tây / Á (西)"]},
    "使": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Khẩu (口)", "Nhất (一)"]},
    "信": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Ngôn (言)"]},
    "便": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Nhất (一)", "Nhật (日)"]},
    "借": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Thảo (艹)", "Nhật (日)"]},
    "働": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Lý (里)", "Lực (力)"]},
    "儿": {"primaryRadical": "Nhi / Nhân đi (儿)", "radicals": ["Nhi / Nhân đi (儿)"]},
    "元": {"primaryRadical": "Nhi / Nhân đi (儿)", "radicals": ["Nhi / Nhân đi (儿)", "Nhị (二)"]},
    "兄": {"primaryRadical": "Nhi / Nhân đi (儿)", "radicals": ["Nhi / Nhân đi (儿)", "Khẩu (口)"]},
    "先": {"primaryRadical": "Nhi / Nhân đi (儿)", "radicals": ["Nhi / Nhân đi (儿)", "Thổ (土)", "Phiệt (丿)"]},
    "全": {"primaryRadical": "Nhân nón (𠆢)", "radicals": ["Nhân nón (𠆢)", "Nhập (入)", "Ngọc / Vương (玉/王)"]},
    "公": {"primaryRadical": "Bát (八)", "radicals": ["Bát (八)", "Khư (厶)"]},
    "円": {"primaryRadical": "Quynh (冂)", "radicals": ["Quynh (冂)", "Nhất (一)", "Cổn (丨)"]},
    "写": {"primaryRadical": "Mịch (冖)", "radicals": ["Mịch (冖)", "Nhất (一)"]},
    "冷": {"primaryRadical": "2 chấm Băng (冫)", "radicals": ["2 chấm Băng (冫)", "Nhân nón (𠆢)", "Tiết (卩)"]},
    "切": {"primaryRadical": "Đao (刀)", "radicals": ["Đao (刀)", "Ất (乙)"]},
    "刂": {"primaryRadical": "Đao đứng (刂)", "radicals": ["Đao đứng (刂)"]},
    "列": {"primaryRadical": "Đao đứng (刂)", "radicals": ["Đao đứng (刂)", "Ngạt (歹)"]},
    "利": {"primaryRadical": "Đao đứng (刂)", "radicals": ["Đao đứng (刂)", "Hòa (禾)"]},
    "前": {"primaryRadical": "Đao đứng (刂)", "radicals": ["Đao đứng (刂)", "Bát (八)", "Nhất (一)", "Nguyệt (月)"]},
    "勉": {"primaryRadical": "Lực (力)", "radicals": ["Lực (力)", "Khẩu (口)", "Nhi / Nhân đi (儿)"]},
    "動": {"primaryRadical": "Lực (力)", "radicals": ["Lực (力)", "Lý (里)"]},
    "務": {"primaryRadical": "Lực (力)", "radicals": ["Lực (力)", "Mâu (矛)", "Truy (夂)"]},
    "匕": {"primaryRadical": "Chủy (匕)", "radicals": ["Chủy (匕)"]},
    "化": {"primaryRadical": "Chủy (匕)", "radicals": ["Chủy (匕)", "Nhân đứng (亻)"]},
    "北": {"primaryRadical": "Chủy (匕)", "radicals": ["Chủy (匕)", "Tường (爿)"]},
    "区": {"primaryRadical": "Hệ (匚)", "radicals": ["Hệ (匚)"]},
    "医": {"primaryRadical": "Hệ (匚)", "radicals": ["Hệ (匚)", "Thỉ (矢)"]},
    "卒": {"primaryRadical": "Thập (十)", "radicals": ["Thập (十)", "Đầu (亠)", "Nhân (人)"]},
    "南": {"primaryRadical": "Thập (十)", "radicals": ["Thập (十)", "Quynh (冂)", "Can (干)"]},
    "去": {"primaryRadical": "Khư (厶)", "radicals": ["Khư (厶)", "Thổ (土)"]},
    "又": {"primaryRadical": "Hựu (又)", "radicals": ["Hựu (又)"]},
    "友": {"primaryRadical": "Hựu (又)", "radicals": ["Hựu (又)", "Phiệt (丿)", "Nhất (一)"]},
    "取": {"primaryRadical": "Hựu (又)", "radicals": ["Hựu (又)", "Nhĩ (耳)"]},
    "受": {"primaryRadical": "Hựu (又)", "radicals": ["Hựu (又)", "Trảo (爪/爫)", "Mịch (冖)"]},
    "号": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Nhất (一)"]},
    "台": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Khư (厶)"]},
    "右": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Phiệt (丿)", "Nhất (一)"]},
    "吸": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Hựu (又)"]},
    "同": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Quynh (冂)", "Nhất (一)"]},
    "名": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Tịch (夕)"]},
    "呼": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Phiệt (丿)"]},
    "員": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Bối (貝)"]},
    "問": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Môn (門)"]},
    "喫": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Đao (刀)", "Đại (大)"]},
    "回": {"primaryRadical": "Vi (囗)", "radicals": ["Vi (囗)", "Khẩu (口)"]},
    "図": {"primaryRadical": "Vi (囗)", "radicals": ["Vi (囗)"]},
    "国": {"primaryRadical": "Vi (囗)", "radicals": ["Vi (囗)", "Ngọc / Vương (玉/王)"]},
    "園": {"primaryRadical": "Vi (囗)", "radicals": ["Vi (囗)", "Thổ (土)", "Khẩu (口)", "Y áo (衣/衤)"]},
    "地": {"primaryRadical": "Thổ (土)", "radicals": ["Thổ (土)", "Ất (乙)"]},
    "堂": {"primaryRadical": "Thổ (土)", "radicals": ["Thổ (土)", "Tiểu (小)", "Mịch (冖)", "Khẩu (口)"]},
    "場": {"primaryRadical": "Thổ (土)", "radicals": ["Thổ (土)", "Nhật (日)", "Nhất (一)"]},
    "声": {"primaryRadical": "Sĩ (士)", "radicals": ["Sĩ (士)", "Thi (尸)"]},
    "売": {"primaryRadical": "Sĩ (士)", "radicals": ["Sĩ (士)", "Mịch (冖)", "Nhi / Nhân đi (儿)"]},
    "夂": {"primaryRadical": "Truy (夂)", "radicals": ["Truy (夂)"]},
    "冬": {"primaryRadical": "Truy (夂)", "radicals": ["Truy (夂)", "2 chấm Băng (冫)"]},
    "変": {"primaryRadical": "Truy (夂)", "radicals": ["Truy (夂)", "Đầu (亠)"]},
    "夏": {"primaryRadical": "Truy (夂)", "radicals": ["Truy (夂)", "Tự (自)", "Nhất (一)"]},
    "夕": {"primaryRadical": "Tịch (夕)", "radicals": ["Tịch (夕)"]},
    "外": {"primaryRadical": "Tịch (夕)", "radicals": ["Tịch (夕)", "Bốc (卜)"]},
    "夜": {"primaryRadical": "Tịch (夕)", "radicals": ["Tịch (夕)", "Đầu (亠)", "Nhân đứng (亻)", "Truy (夂)"]},
    "太": {"primaryRadical": "Đại (大)", "radicals": ["Đại (大)", "Chủ (丶)"]},
    "好": {"primaryRadical": "Nữ (女)", "radicals": ["Nữ (女)", "Tử (子)"]},
    "妻": {"primaryRadical": "Nữ (女)", "radicals": ["Nữ (女)", "Kệ (彐)", "Nhất (一)"]},
    "姉": {"primaryRadical": "Nữ (女)", "radicals": ["Nữ (女)", "Cân khăn (巾)", "Đầu (亠)"]},
    "妹": {"primaryRadical": "Nữ (女)", "radicals": ["Nữ (女)", "Mộc (木)"]},
    "始": {"primaryRadical": "Nữ (女)", "radicals": ["Nữ (女)", "Khư (厶)", "Khẩu (口)"]},
    "婦": {"primaryRadical": "Nữ (女)", "radicals": ["Nữ (女)", "Kệ (彐)", "Mịch (冖)", "Cân khăn (巾)"]},
    "婚": {"primaryRadical": "Nữ (女)", "radicals": ["Nữ (女)", "Thị họ (氏)", "Nhật (日)"]},
    "字": {"primaryRadical": "Tử (子)", "radicals": ["Tử (子)", "Miên (宀)"]},
    "学": {"primaryRadical": "Tử (子)", "radicals": ["Tử (子)", "Mịch (冖)"]},
    "宀": {"primaryRadical": "Miên (宀)", "radicals": ["Miên (宀)"]},
    "安": {"primaryRadical": "Miên (宀)", "radicals": ["Miên (宀)", "Nữ (女)"]},
    "実": {"primaryRadical": "Miên (宀)", "radicals": ["Miên (宀)", "Đại (大)", "Nhị (二)"]},
    "室": {"primaryRadical": "Miên (宀)", "radicals": ["Miên (宀)", "Chí (至)", "Khư (厶)", "Thổ (土)"]},
    "家": {"primaryRadical": "Miên (宀)", "radicals": ["Miên (宀)", "Thỉ heo (豕)"]},
    "宿": {"primaryRadical": "Miên (宀)", "radicals": ["Miên (宀)", "Nhân đứng (亻)", "Bạch (白)"]},
    "富": {"primaryRadical": "Miên (宀)", "radicals": ["Miên (宀)", "Nhất (一)", "Khẩu (口)", "Điền (田)"]},
    "寒": {"primaryRadical": "Miên (宀)", "radicals": ["Miên (宀)", "2 chấm Băng (冫)", "Bát (八)"]},
    "寝": {"primaryRadical": "Miên (宀)", "radicals": ["Miên (宀)", "Kệ (彐)", "Mịch (冖)", "Hựu (又)", "Tường (爿)"]},
    "寸": {"primaryRadical": "Thốn (寸)", "radicals": ["Thốn (寸)"]},
    "将": {"primaryRadical": "Thốn (寸)", "radicals": ["Thốn (寸)", "Trảo (爪/爫)", "Tường (爿)"]},
    "尸": {"primaryRadical": "Thi (尸)", "radicals": ["Thi (尸)"]},
    "屋": {"primaryRadical": "Thi (尸)", "radicals": ["Thi (尸)", "Chí (至)", "Khư (厶)", "Thổ (土)"]},
    "左": {"primaryRadical": "Công (工)", "radicals": ["Công (工)", "Phiệt (丿)", "Nhất (一)"]},
    "巾": {"primaryRadical": "Cân khăn (巾)", "radicals": ["Cân khăn (巾)"]},
    "市": {"primaryRadical": "Cân khăn (巾)", "radicals": ["Cân khăn (巾)", "Đầu (亠)"]},
    "布": {"primaryRadical": "Cân khăn (巾)", "radicals": ["Cân khăn (巾)", "Phiệt (丿)", "Nhất (一)"]},
    "師": {"primaryRadical": "Cân khăn (巾)", "radicals": ["Cân khăn (巾)", "Nhất (一)"]},
    "帰": {"primaryRadical": "Cân khăn (巾)", "radicals": ["Cân khăn (巾)", "Đao đứng (刂)", "Kệ (彐)", "Mịch (冖)"]},
    "席": {"primaryRadical": "Cân khăn (巾)", "radicals": ["Cân khăn (巾)", "Nghiễm (广)", "Thảo (艹)"]},
    "帳": {"primaryRadical": "Cân khăn (巾)", "radicals": ["Cân khăn (巾)", "Trường (長)"]},
    "广": {"primaryRadical": "Nghiễm (广)", "radicals": ["Nghiễm (广)"]},
    "広": {"primaryRadical": "Nghiễm (广)", "radicals": ["Nghiễm (广)", "Khư (厶)"]},
    "店": {"primaryRadical": "Nghiễm (广)", "radicals": ["Nghiễm (广)", "Bốc (卜)", "Khẩu (口)"]},
    "度": {"primaryRadical": "Nghiễm (广)", "radicals": ["Nghiễm (广)", "Hựu (又)"]},
    "座": {"primaryRadical": "Nghiễm (广)", "radicals": ["Nghiễm (广)", "Nhân (人)", "Thổ (土)"]},
    "庭": {"primaryRadical": "Nghiễm (广)", "radicals": ["Nghiễm (广)", "Dẫn (廴)", "Sĩ (士)"]},
    "廴": {"primaryRadical": "Dẫn (廴)", "radicals": ["Dẫn (廴)"]},
    "建": {"primaryRadical": "Dẫn (廴)", "radicals": ["Dẫn (廴)", "Kệ (彐)", "Duật (聿)"]},
    "式": {"primaryRadical": "Dặc (弋)", "radicals": ["Dặc (弋)", "Công (工)"]},
    "弓": {"primaryRadical": "Cung (弓)", "radicals": ["Cung (弓)"]},
    "引": {"primaryRadical": "Cung (弓)", "radicals": ["Cung (弓)", "Cổn (丨)"]},
    "弟": {"primaryRadical": "Cung (弓)", "radicals": ["Cung (弓)", "Phiệt (丿)"]},
    "弱": {"primaryRadical": "Cung (弓)", "radicals": ["Cung (弓)", "2 chấm Băng (冫)"]},
    "強": {"primaryRadical": "Cung (弓)", "radicals": ["Cung (弓)", "Khư (厶)", "Trùng (虫)"]},
    "張": {"primaryRadical": "Cung (弓)", "radicals": ["Cung (弓)", "Trường (長)"]},
    "彡": {"primaryRadical": "Sam (彡)", "radicals": ["Sam (彡)"]},
    "形": {"primaryRadical": "Sam (彡)", "radicals": ["Sam (彡)", "Củng (廾)"]},
    "彳": {"primaryRadical": "Sách / Nhân kép (彳)", "radicals": ["Sách / Nhân kép (彳)"]},
    "彼": {"primaryRadical": "Sách / Nhân kép (彳)", "radicals": ["Sách / Nhân kép (彳)", "Bì (皮)"]},
    "後": {"primaryRadical": "Sách / Nhân kép (彳)", "radicals": ["Sách / Nhân kép (彳)", "Yêu (幺)", "Truy (夂)"]},
    "待": {"primaryRadical": "Sách / Nhân kép (彳)", "radicals": ["Sách / Nhân kép (彳)", "Thổ (土)", "Thốn (寸)"]},
    "復": {"primaryRadical": "Sách / Nhân kép (彳)", "radicals": ["Sách / Nhân kép (彳)", "Nhật (日)", "Truy (夂)"]},
    "艹": {"primaryRadical": "Thảo (艹)", "radicals": ["Thảo (艹)"]},
    "花": {"primaryRadical": "Thảo (艹)", "radicals": ["Thảo (艹)", "Nhân đứng (亻)", "Chủy (匕)"]},
    "英": {"primaryRadical": "Thảo (艹)", "radicals": ["Thảo (艹)", "Đại (大)"]},
    "苦": {"primaryRadical": "Thảo (艹)", "radicals": ["Thảo (艹)", "Thập (十)", "Khẩu (口)"]},
    "茶": {"primaryRadical": "Thảo (艹)", "radicals": ["Thảo (艹)", "Nhân nón (𠆢)", "Mộc (木)"]},
    "荷": {"primaryRadical": "Thảo (艹)", "radicals": ["Thảo (艹)", "Nhân đứng (亻)", "Khẩu (口)"]},
    "菓": {"primaryRadical": "Thảo (艹)", "radicals": ["Thảo (艹)", "Điền (田)", "Mộc (木)"]},
    "薬": {"primaryRadical": "Thảo (艹)", "radicals": ["Thảo (艹)", "Bạch (白)", "Mộc (木)"]},
    "辶": {"primaryRadical": "Sước (辶)", "radicals": ["Sước (辶)"]},
    "近": {"primaryRadical": "Sước (辶)", "radicals": ["Sước (辶)", "Cân búa (斤)"]},
    "返": {"primaryRadical": "Sước (辶)", "radicals": ["Sước (辶)", "Hán (厂)", "Hựu (又)"]},
    "送": {"primaryRadical": "Sước (辶)", "radicals": ["Sước (辶)", "Đại (大)"]},
    "通": {"primaryRadical": "Sước (辶)", "radicals": ["Sước (辶)", "Dụng (用)"]},
    "速": {"primaryRadical": "Sước (辶)", "radicals": ["Sước (辶)", "Mộc (木)", "Khẩu (口)"]},
    "週": {"primaryRadical": "Sước (辶)", "radicals": ["Sước (辶)", "Quynh (冂)", "Thổ (土)", "Khẩu (口)"]},
    "遊": {"primaryRadical": "Sước (辶)", "radicals": ["Sước (辶)", "Phương (方)", "Tử (子)"]},
    "運": {"primaryRadical": "Sước (辶)", "radicals": ["Sước (辶)", "Mịch (冖)", "Xa (車)"]},
    "道": {"primaryRadical": "Sước (辶)", "radicals": ["Sước (辶)", "Thủ cổ (首)", "Tự (自)"]},
    "遅": {"primaryRadical": "Sước (辶)", "radicals": ["Sước (辶)", "Thi (尸)", "Dương (羊)"]},
    "~阝": {"primaryRadical": "Ấp (阝 phải)", "radicals": ["Ấp (阝 phải)"]},
    "部": {"primaryRadical": "Ấp (阝 phải)", "radicals": ["Ấp (阝 phải)", "Lập (立)", "Khẩu (口)"]},
    "都": {"primaryRadical": "Ấp (阝 phải)", "radicals": ["Ấp (阝 phải)", "Lão (耂)", "Nhật (日)"]},
    "阝~": {"primaryRadical": "Phụ (阝 trái)", "radicals": ["Phụ (阝 trái)"]},
    "院": {"primaryRadical": "Phụ (阝 trái)", "radicals": ["Phụ (阝 trái)", "Miên (宀)", "Nhị (二)", "Nhi / Nhân đi (儿)"]},
    "忄": {"primaryRadical": "Tâm đứng (忄)", "radicals": ["Tâm đứng (忄)"]},
    "忙": {"primaryRadical": "Tâm đứng (忄)", "radicals": ["Tâm đứng (忄)", "Đầu (亠)", "Ất (乙)"]},
    "忘": {"primaryRadical": "Tâm (心)", "radicals": ["Tâm (心)", "Đầu (亠)", "Ất (乙)"]},
    "念": {"primaryRadical": "Tâm (心)", "radicals": ["Tâm (心)", "Nhân nón (𠆢)"]},
    "性": {"primaryRadical": "Tâm đứng (忄)", "radicals": ["Tâm đứng (忄)", "Sinh (生)"]},
    "思": {"primaryRadical": "Tâm (心)", "radicals": ["Tâm (心)", "Điền (田)"]},
    "恋": {"primaryRadical": "Tâm (心)", "radicals": ["Tâm (心)", "Đầu (亠)"]},
    "悪": {"primaryRadical": "Tâm (心)", "radicals": ["Tâm (心)", "Nhất (一)", "Khẩu (口)"]},
    "意": {"primaryRadical": "Tâm (心)", "radicals": ["Tâm (心)", "Âm (音)", "Lập (立)", "Nhật (日)"]},
    "戸": {"primaryRadical": "Hộ (戸)", "radicals": ["Hộ (戸)"]},
    "戻": {"primaryRadical": "Hộ (戸)", "radicals": ["Hộ (戸)", "Đại (大)"]},
    "所": {"primaryRadical": "Hộ (戸)", "radicals": ["Hộ (戸)", "Cân búa (斤)"]},
    "扌": {"primaryRadical": "Thủ gẩy (扌)", "radicals": ["Thủ gẩy (扌)"]},
    "払": {"primaryRadical": "Thủ gẩy (扌)", "radicals": ["Thủ gẩy (扌)", "Khư (厶)"]},
    "押": {"primaryRadical": "Thủ gẩy (扌)", "radicals": ["Thủ gẩy (扌)", "Điền (田)"]},
    "持": {"primaryRadical": "Thủ gẩy (扌)", "radicals": ["Thủ gẩy (扌)", "Thổ (土)", "Thốn (寸)"]},
    "拾": {"primaryRadical": "Thủ gẩy (扌)", "radicals": ["Thủ gẩy (扌)", "Nhân nón (𠆢)", "Khẩu (口)"]},
    "捨": {"primaryRadical": "Thủ gẩy (扌)", "radicals": ["Thủ gẩy (扌)", "Nhân nón (𠆢)", "Thổ (土)", "Khẩu (口)"]},
    "授": {"primaryRadical": "Thủ gẩy (扌)", "radicals": ["Thủ gẩy (扌)", "Trảo (爪/爫)", "Mịch (冖)", "Hựu (又)"]},
    "攵": {"primaryRadical": "Phộc (攵)", "radicals": ["Phộc (攵)"]},
    "故": {"primaryRadical": "Phộc (攵)", "radicals": ["Phộc (攵)", "Thập (十)", "Khẩu (口)"]},
    "教": {"primaryRadical": "Phộc (攵)", "radicals": ["Phộc (攵)", "Lão (耂)", "Tử (子)"]},
    "散": {"primaryRadical": "Phộc (攵)", "radicals": ["Phộc (攵)", "Thảo (艹)", "Nguyệt (月)"]},
    "数": {"primaryRadical": "Phộc (攵)", "radicals": ["Phộc (攵)", "Mễ (米)", "Nữ (女)"]},
    "文": {"primaryRadical": "Văn (文)", "radicals": ["Văn (文)"]},
    "料": {"primaryRadical": "Đẩu (斗)", "radicals": ["Đẩu (斗)", "Mễ (米)"]},
    "斤": {"primaryRadical": "Cân búa (斤)", "radicals": ["Cân búa (斤)"]},
    "新": {"primaryRadical": "Cân búa (斤)", "radicals": ["Cân búa (斤)", "Lập (立)", "Mộc (木)"]},
    "旅": {"primaryRadical": "Phương (方)", "radicals": ["Phương (方)", "Thị họ (氏)"]},
    "族": {"primaryRadical": "Phương (方)", "radicals": ["Phương (方)", "Thỉ (矢)"]},
    "早": {"primaryRadical": "Nhật (日)", "radicals": ["Nhật (日)", "Thập (十)"]},
    "易": {"primaryRadical": "Nhật (日)", "radicals": ["Nhật (日)"]},
    "明": {"primaryRadical": "Nhật (日)", "radicals": ["Nhật (日)", "Nguyệt (月)"]},
    "映": {"primaryRadical": "Nhật (日)", "radicals": ["Nhật (日)", "Đại (大)"]},
    "昨": {"primaryRadical": "Nhật (日)", "radicals": ["Nhật (日)", "Phiệt (丿)"]},
    "春": {"primaryRadical": "Nhật (日)", "radicals": ["Nhật (日)", "Nhân (人)"]},
    "昼": {"primaryRadical": "Nhật (日)", "radicals": ["Nhật (日)", "Thi (尸)", "Nhất (一)"]},
    "時": {"primaryRadical": "Nhật (日)", "radicals": ["Nhật (日)", "Thổ (土)", "Thốn (寸)"]},
    "暑": {"primaryRadical": "Nhật (日)", "radicals": ["Nhật (日)", "Lão (耂)"]},
    "晩": {"primaryRadical": "Nhật (日)", "radicals": ["Nhật (日)", "Khẩu (口)", "Nhi / Nhân đi (儿)"]},
    "暗": {"primaryRadical": "Nhật (日)", "radicals": ["Nhật (日)", "Âm (音)", "Lập (立)"]},
    "曜": {"primaryRadical": "Nhật (日)", "radicals": ["Nhật (日)", "Vũ lông (羽)", "Chuy (隹)"]},
    "書": {"primaryRadical": "Viết (曰)", "radicals": ["Viết (曰)", "Nhật (日)", "Duật (聿)"]},
    "有": {"primaryRadical": "Nguyệt (月)", "radicals": ["Nguyệt (月)", "Phiệt (丿)", "Nhất (一)"]},
    "服": {"primaryRadical": "Nguyệt (月)", "radicals": ["Nguyệt (月)", "Tiết (卩)", "Hựu (又)"]},
    "朝": {"primaryRadical": "Nguyệt (月)", "radicals": ["Nguyệt (月)", "Thập (十)", "Nhật (日)"]},
    "本": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Nhất (一)"]},
    "机": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Kỷ ghế (几)"]},
    "東": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Nhật (日)"]},
    "村": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Thốn (寸)"]},
    "来": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Nhất (一)", "Mễ (米)"]},
    "果": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Điền (田)"]},
    "林": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)"]},
    "桜": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Nữ (女)"]},
    "校": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Đầu (亠)", "Phụ cha (父)"]},
    "森": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)"]},
    "楽": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Bạch (白)"]},
    "束": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Khẩu (口)"]},
    "業": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Dương (羊)", "Lỗi (耒)"]},
    "欲": {"primaryRadical": "Khiếm (欠)", "radicals": ["Khiếm (欠)", "Cốc (谷)"]},
    "歌": {"primaryRadical": "Khiếm (欠)", "radicals": ["Khiếm (欠)", "Nhất (一)", "Khẩu (口)"]},
    "歩": {"primaryRadical": "Chỉ (止)", "radicals": ["Chỉ (止)", "Tiểu (小)", "Phiệt (丿)"]},
    "歹": {"primaryRadical": "Ngạt (歹)", "radicals": ["Ngạt (歹)"]},
    "死": {"primaryRadical": "Ngạt (歹)", "radicals": ["Ngạt (歹)", "Chủy (匕)"]},
    "母": {"primaryRadical": "Mẫu (毋/母)", "radicals": ["Mẫu (毋/母)"]},
    "毎": {"primaryRadical": "Mẫu (毋/母)", "radicals": ["Mẫu (毋/母)", "Phiệt (丿)"]},
    "毛": {"primaryRadical": "Mao (毛)", "radicals": ["Mao (毛)"]},
    "気": {"primaryRadical": "Khí (気)", "radicals": ["Khí (気)"]},
    "氵": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)"]},
    "池": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Ất (乙)"]},
    "泳": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Thủy (水)"]},
    "泣": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Lập (立)"]},
    "注": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Chủ (丶)", "Ngọc / Vương (玉/王)"]},
    "法": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Thổ (土)", "Khư (厶)"]},
    "海": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Mẫu (毋/母)"]},
    "活": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Thiệt (舌)"]},
    "洗": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Nhi / Nhân đi (儿)", "Thổ (土)"]},
    "消": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Tiểu (小)", "Nhục (肉/月)"]},
    "浴": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Cốc (谷)"]},
    "済": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Văn (文)", "Tề (齊/斉)"]},
    "涼": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Đầu (亠)", "Khẩu (口)", "Tiểu (小)"]},
    "温": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Nhật (日)", "Mãnh (皿)"]},
    "港": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Củng (廾)", "Kỷ bản thân (己)"]},
    "漢": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Thảo (艹)", "Khẩu (口)", "Đại (大)"]},
    "灬": {"primaryRadical": "4 chấm Hỏa (灬)", "radicals": ["4 chấm Hỏa (灬)"]},
    "点": {"primaryRadical": "4 chấm Hỏa (灬)", "radicals": ["4 chấm Hỏa (灬)", "Bốc (卜)", "Khẩu (口)"]},
    "父": {"primaryRadical": "Phụ cha (父)", "radicals": ["Phụ cha (父)"]},
    "牜": {"primaryRadical": "Ngưu (牛/牜)", "radicals": ["Ngưu (牛/牜)"]},
    "物": {"primaryRadical": "Ngưu (牛/牜)", "radicals": ["Ngưu (牛/牜)", "Bao (勹)", "Sam (彡)"]},
    "犬": {"primaryRadical": "Khuyển (犬/犭)", "radicals": ["Khuyển (犬/犭)"]},
    "玉": {"primaryRadical": "Ngọc / Vương (玉/王)", "radicals": ["Ngọc / Vương (玉/王)"]},
    "理": {"primaryRadical": "Ngọc / Vương (玉/王)", "radicals": ["Ngọc / Vương (玉/王)", "Lý (里)"]},
    "甘": {"primaryRadical": "Cam (甘)", "radicals": ["Cam (甘)"]},
    "産": {"primaryRadical": "Sinh (生)", "radicals": ["Sinh (生)", "Lập (立)", "Hán (厂)"]},
    "町": {"primaryRadical": "Điền (田)", "radicals": ["Điền (田)", "Nhất (一)", "Quyết (亅)"]},
    "画": {"primaryRadical": "Điền (田)", "radicals": ["Điền (田)", "Khảm (凵)", "Nhất (一)"]},
    "界": {"primaryRadical": "Điền (田)", "radicals": ["Điền (田)", "Bát (八)"]},
    "留": {"primaryRadical": "Điền (田)", "radicals": ["Điền (田)", "Đao (刀)"]},
    "番": {"primaryRadical": "Điền (田)", "radicals": ["Điền (田)", "Mễ (米)", "Phiệt (丿)", "Biện (釆)"]},
    "疒": {"primaryRadical": "Nạch (疒)", "radicals": ["Nạch (疒)"]},
    "病": {"primaryRadical": "Nạch (疒)", "radicals": ["Nạch (疒)", "Nhất (一)", "Quynh (冂)", "Nhân (人)"]},
    "皆": {"primaryRadical": "Bạch (白)", "radicals": ["Bạch (白)", "Tỷ (比)"]},
    "真": {"primaryRadical": "Mục (目)", "radicals": ["Mục (目)", "Thập (十)", "Bát (八)"]},
    "矢": {"primaryRadical": "Thỉ (矢)", "radicals": ["Thỉ (矢)"]},
    "知": {"primaryRadical": "Thỉ (矢)", "radicals": ["Thỉ (矢)", "Khẩu (口)"]},
    "短": {"primaryRadical": "Thỉ (矢)", "radicals": ["Thỉ (矢)", "Đậu (豆)"]},
    "石": {"primaryRadical": "Thạch (石)", "radicals": ["Thạch (石)", "Khẩu (口)"]},
    "研": {"primaryRadical": "Thạch (石)", "radicals": ["Thạch (石)", "Củng (廾)"]},
    "礻": {"primaryRadical": "Thị thần (示/礻)", "radicals": ["Thị thần (示/礻)"]},
    "礼": {"primaryRadical": "Thị thần (示/礻)", "radicals": ["Thị thần (示/礻)", "Ất (乙)"]},
    "社": {"primaryRadical": "Thị thần (示/礻)", "radicals": ["Thị thần (示/礻)", "Thổ (土)"]},
    "祝": {"primaryRadical": "Thị thần (示/礻)", "radicals": ["Thị thần (示/礻)", "Khẩu (口)", "Nhi / Nhân đi (儿)"]},
    "祭": {"primaryRadical": "Thị thần (示/礻)", "radicals": ["Thị thần (示/礻)", "Tịch (夕)", "Hựu (又)"]},
    "禾": {"primaryRadical": "Hòa (禾)", "radicals": ["Hòa (禾)"]},
    "私": {"primaryRadical": "Hòa (禾)", "radicals": ["Hòa (禾)", "Khư (厶)"]},
    "秋": {"primaryRadical": "Hòa (禾)", "radicals": ["Hòa (禾)", "Hỏa (火)"]},
    "空": {"primaryRadical": "Huyệt (穴)", "radicals": ["Huyệt (穴)", "Miên (宀)", "Bát (八)", "Công (工)"]},
    "⺮": {"primaryRadical": "Trúc (竹/⺮)", "radicals": ["Trúc (竹/⺮)"]},
    "笑": {"primaryRadical": "Trúc (竹/⺮)", "radicals": ["Trúc (竹/⺮)", "Đại (大)"]},
    "答": {"primaryRadical": "Trúc (竹/⺮)", "radicals": ["Trúc (竹/⺮)", "Nhân nón (𠆢)", "Khẩu (口)"]},
    "箱": {"primaryRadical": "Trúc (竹/⺮)", "radicals": ["Trúc (竹/⺮)", "Mộc (木)", "Mục (目)"]},
    "糸": {"primaryRadical": "Ty (糸)", "radicals": ["Ty (糸)"]},
    "約": {"primaryRadical": "Ty (糸)", "radicals": ["Ty (糸)", "Bao (勹)"]},
    "紙": {"primaryRadical": "Ty (糸)", "radicals": ["Ty (糸)", "Thị họ (氏)"]},
    "経": {"primaryRadical": "Ty (糸)", "radicals": ["Ty (糸)", "Hựu (又)", "Thổ (土)"]},
    "終": {"primaryRadical": "Ty (糸)", "radicals": ["Ty (糸)", "Truy (夂)", "2 chấm Băng (冫)"]},
    "紹": {"primaryRadical": "Ty (糸)", "radicals": ["Ty (糸)", "Đao (刀)", "Khẩu (口)"]},
    "結": {"primaryRadical": "Ty (糸)", "radicals": ["Ty (糸)", "Sĩ (士)", "Khẩu (口)"]},
    "練": {"primaryRadical": "Ty (糸)", "radicals": ["Ty (糸)", "Mộc (木)", "Nhật (日)"]},
    "緒": {"primaryRadical": "Ty (糸)", "radicals": ["Ty (糸)", "Lão (耂)", "Nhật (日)"]},
    "着": {"primaryRadical": "Dương (羊)", "radicals": ["Dương (羊)", "Mục (目)"]},
    "習": {"primaryRadical": "Vũ lông (羽)", "radicals": ["Vũ lông (羽)", "Bạch (白)"]},
    "耂": {"primaryRadical": "Lão (耂)", "radicals": ["Lão (耂)"]},
    "考": {"primaryRadical": "Lão (耂)", "radicals": ["Lão (耂)"]},
    "者": {"primaryRadical": "Lão (耂)", "radicals": ["Lão (耂)", "Nhật (日)"]},
    "聞": {"primaryRadical": "Nhĩ (耳)", "radicals": ["Nhĩ (耳)", "Môn (門)"]},
    "舎": {"primaryRadical": "Thiệt (舌)", "radicals": ["Thiệt (舌)", "Nhân nón (𠆢)", "Thổ (土)", "Khẩu (口)"]},
    "良": {"primaryRadical": "Cấn (艮)", "radicals": ["Cấn (艮)"]},
    "色": {"primaryRadical": "Sắc (色)", "radicals": ["Sắc (色)", "Kỷ bản thân (己)"]},
    "行": {"primaryRadical": "Hành (行)", "radicals": ["Hành (行)", "Sách / Nhân kép (彳)"]},
    "要": {"primaryRadical": "Tây / Á (西)", "radicals": ["Tây / Á (西)", "Nữ (女)"]},
    "見": {"primaryRadical": "Kiến (見)", "radicals": ["Kiến (見)", "Mục (目)", "Nhi / Nhân đi (儿)"]},
    "親": {"primaryRadical": "Kiến (見)", "radicals": ["Kiến (見)", "Lập (立)", "Mộc (木)"]},
    "計": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Thập (十)"]},
    "記": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Kỷ bản thân (己)"]},
    "証": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Chỉ (止)", "Nhất (一)"]},
    "試": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Dặc (弋)", "Công (工)"]},
    "話": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Thiệt (舌)"]},
    "語": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Nhị (二)", "Khẩu (口)"]},
    "誌": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Sĩ (士)", "Tâm (心)"]},
    "説": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Bát (八)", "Khẩu (口)", "Nhi / Nhân đi (儿)"]},
    "読": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Sĩ (士)", "Mịch (冖)", "Nhi / Nhân đi (儿)"]},
    "財": {"primaryRadical": "Bối (貝)", "radicals": ["Bối (貝)", "Thủ (手)"]},
    "買": {"primaryRadical": "Bối (貝)", "radicals": ["Bối (貝)", "Võng (罒)"]},
    "貸": {"primaryRadical": "Bối (貝)", "radicals": ["Bối (貝)", "Nhân đứng (亻)", "Dặc (弋)"]},
    "起": {"primaryRadical": "Tẩu (走)", "radicals": ["Tẩu (走)", "Kỷ bản thân (己)"]},
    "足": {"primaryRadical": "Túc (足)", "radicals": ["Túc (足)", "Khẩu (口)", "Chỉ (止)"]},
    "転": {"primaryRadical": "Xa (車)", "radicals": ["Xa (車)", "Nhị (二)", "Khư (厶)"]},
    "軽": {"primaryRadical": "Xa (車)", "radicals": ["Xa (車)", "Hựu (又)", "Thổ (土)"]},
    "辞": {"primaryRadical": "Tân (辛)", "radicals": ["Tân (辛)", "Thiệt (舌)"]},
    "酉": {"primaryRadical": "Dậu (酉)", "radicals": ["Dậu (酉)"]},
    "酒": {"primaryRadical": "Dậu (酉)", "radicals": ["Dậu (酉)", "3 chấm Thủy (氵)"]},
    "配": {"primaryRadical": "Dậu (酉)", "radicals": ["Dậu (酉)", "Kỷ bản thân (己)"]},
    "銀": {"primaryRadical": "Kim (金)", "radicals": ["Kim (金)", "Cấn (艮)"]},
    "長": {"primaryRadical": "Trường (長)", "radicals": ["Trường (長)"]},
    "閉": {"primaryRadical": "Môn (門)", "radicals": ["Môn (門)", "Thủ (手)"]},
    "開": {"primaryRadical": "Môn (門)", "radicals": ["Môn (門)", "Củng (廾)"]},
    "間": {"primaryRadical": "Môn (門)", "radicals": ["Môn (門)", "Nhật (日)"]},
    "隹": {"primaryRadical": "Chuy (隹)", "radicals": ["Chuy (隹)"]},
    "雑": {"primaryRadical": "Chuy (隹)", "radicals": ["Chuy (隹)", "Mộc (木)"]},
    "難": {"primaryRadical": "Chuy (隹)", "radicals": ["Chuy (隹)", "Thảo (艹)", "Đại (大)"]},
    "雪": {"primaryRadical": "Vũ mưa (雨)", "radicals": ["Vũ mưa (雨)", "Kệ (彐)"]},
    "電": {"primaryRadical": "Vũ mưa (雨)", "radicals": ["Vũ mưa (雨)", "Điền (田)", "Ất (乙)"]},
    "青": {"primaryRadical": "Thanh (青)", "radicals": ["Thanh (青)", "Nguyệt (月)"]},
    "静": {"primaryRadical": "Thanh (青)", "radicals": ["Thanh (青)", "Trảo (爪/爫)", "Kệ (彐)"]},
    "音": {"primaryRadical": "Âm (音)", "radicals": ["Âm (音)", "Lập (立)", "Nhật (日)"]},
    "頁": {"primaryRadical": "Hiệt (頁)", "radicals": ["Hiệt (頁)", "Bối (貝)"]},
    "頭": {"primaryRadical": "Hiệt (頁)", "radicals": ["Hiệt (頁)", "Đậu (豆)"]},
    "顔": {"primaryRadical": "Hiệt (頁)", "radicals": ["Hiệt (頁)", "Lập (立)", "Hán (厂)", "Sam (彡)"]},
    "題": {"primaryRadical": "Hiệt (頁)", "radicals": ["Hiệt (頁)", "Nhật (日)", "Chỉ (止)", "Thất (疋)"]},
    "風": {"primaryRadical": "Phong (風)", "radicals": ["Phong (風)", "Kỷ ghế (几)", "Trùng (虫)"]},
    "飠": {"primaryRadical": "Thực (食/飠)", "radicals": ["Thực (食/飠)"]},
    "飲": {"primaryRadical": "Thực (食/飠)", "radicals": ["Thực (食/飠)", "Khiếm (欠)"]},
    "飯": {"primaryRadical": "Thực (食/飠)", "radicals": ["Thực (食/飠)", "Hán (厂)", "Hựu (又)"]},
    "館": {"primaryRadical": "Thực (食/飠)", "radicals": ["Thực (食/飠)", "Miên (宀)", "Khẩu (口)"]},
    "首": {"primaryRadical": "Thủ cổ (首)", "radicals": ["Thủ cổ (首)", "Tự (自)"]},
    "駅": {"primaryRadical": "Mã (馬)", "radicals": ["Mã (馬)", "Thi (尸)"]},
    "験": {"primaryRadical": "Mã (馬)", "radicals": ["Mã (馬)", "Nhân nón (𠆢)", "Khẩu (口)", "Nhân (人)"]},
    "高": {"primaryRadical": "Cao (高)", "radicals": ["Cao (高)", "Đầu (亠)", "Khẩu (口)", "Quynh (冂)"]},
    "魚": {"primaryRadical": "Ngư (魚)", "radicals": ["Ngư (魚)", "Điền (田)", "4 chấm Hỏa (灬)"]},
    "鳥": {"primaryRadical": "Điểu (鳥)", "radicals": ["Điểu (鳥)", "4 chấm Hỏa (灬)"]},
    "黒": {"primaryRadical": "Hắc (黒)", "radicals": ["Hắc (黒)", "Lý (里)", "4 chấm Hỏa (灬)"]},
    "久": {"primaryRadical": "Phiệt (丿)", "radicals": ["Phiệt (丿)"]},
    "𠆢": {"primaryRadical": "Nhân nón (𠆢)", "radicals": ["Nhân nón (𠆢)"]},
    "以": {"primaryRadical": "Nhân (人)", "radicals": ["Nhân (人)", "Ất (乙)"]},
    "他": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Ất (乙)"]},
    "代": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Dặc (弋)"]},
    "令": {"primaryRadical": "Nhân nón (𠆢)", "radicals": ["Nhân nón (𠆢)", "Tiết (卩)"]},
    "件": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Ngưu (牛/牜)"]},
    "仲": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Cổn (丨)", "Khẩu (口)"]},
    "位": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Lập (立)"]},
    "似": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Nhân (人)"]},
    "伺": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Khẩu (口)"]},
    "供": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Củng (廾)", "Bát (八)"]},
    "例": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Ngạt (歹)", "Đao đứng (刂)"]},
    "係": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Ty (糸)"]},
    "候": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Thỉ (矢)"]},
    "値": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Thập (十)", "Mục (目)"]},
    "倒": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Chí (至)", "Đao đứng (刂)"]},
    "健": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Dẫn (廴)", "Kệ (彐)", "Duật (聿)"]},
    "側": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Bối (貝)", "Đao đứng (刂)"]},
    "停": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Đầu (亠)", "Khẩu (口)", "Mịch (冖)"]},
    "備": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Thảo (艹)", "Hán (厂)", "Dụng (用)"]},
    "傷": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Nhật (日)", "Bao (勹)"]},
    "億": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Âm (音)", "Tâm (心)"]},
    "優": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Tâm (心)", "Truy (夂)"]},
    "光": {"primaryRadical": "Nhi / Nhân đi (儿)", "radicals": ["Nhi / Nhân đi (儿)", "Tiểu (小)"]},
    "冊": {"primaryRadical": "Quynh (冂)", "radicals": ["Quynh (冂)", "Nhất (一)"]},
    "冖": {"primaryRadical": "Mịch (冖)", "radicals": ["Mịch (冖)"]},
    "冗": {"primaryRadical": "Mịch (冖)", "radicals": ["Mịch (冖)", "Kỷ ghế (几)"]},
    "冫": {"primaryRadical": "2 chấm Băng (冫)", "radicals": ["2 chấm Băng (冫)"]},
    "凵": {"primaryRadical": "Khảm (凵)", "radicals": ["Khảm (凵)"]},
    "初": {"primaryRadical": "Đao (刀)", "radicals": ["Đao (刀)", "Y áo (衣/衤)"]},
    "別": {"primaryRadical": "Đao đứng (刂)", "radicals": ["Đao đứng (刂)", "Khẩu (口)", "Lực (力)"]},
    "刻": {"primaryRadical": "Đao đứng (刂)", "radicals": ["Đao đứng (刂)", "Đầu (亠)", "Nhân (人)"]},
    "刺": {"primaryRadical": "Đao đứng (刂)", "radicals": ["Đao đứng (刂)", "Mộc (木)"]},
    "則": {"primaryRadical": "Đao đứng (刂)", "radicals": ["Đao đứng (刂)", "Bối (貝)"]},
    "割": {"primaryRadical": "Đao đứng (刂)", "radicals": ["Đao đứng (刂)", "Miên (宀)", "Khẩu (口)"]},
    "功": {"primaryRadical": "Lực (力)", "radicals": ["Lực (力)", "Công (工)"]},
    "加": {"primaryRadical": "Lực (力)", "radicals": ["Lực (力)", "Khẩu (口)"]},
    "助": {"primaryRadical": "Lực (力)", "radicals": ["Lực (力)"]},
    "努": {"primaryRadical": "Lực (力)", "radicals": ["Lực (力)", "Nữ (女)", "Hựu (又)"]},
    "勤": {"primaryRadical": "Lực (力)", "radicals": ["Lực (力)", "Thảo (艹)", "Khẩu (口)", "Thổ (土)"]},
    "勝": {"primaryRadical": "Lực (力)", "radicals": ["Lực (力)", "Nhục (肉/月)", "Đại (大)"]},
    "勢": {"primaryRadical": "Lực (力)", "radicals": ["Lực (力)", "Thổ (土)", "Nhi / Nhân đi (儿)"]},
    "勹": {"primaryRadical": "Bao (勹)", "radicals": ["Bao (勹)"]},
    "包": {"primaryRadical": "Bao (勹)", "radicals": ["Bao (勹)", "Kỷ bản thân (己)"]},
    "匚": {"primaryRadical": "Hệ (匚)", "radicals": ["Hệ (匚)"]},
    "匹": {"primaryRadical": "Hệ (匚)", "radicals": ["Hệ (匚)", "Nhi / Nhân đi (儿)"]},
    "印": {"primaryRadical": "Tiết (卩)", "radicals": ["Tiết (卩)"]},
    "卩": {"primaryRadical": "Tiết (卩)", "radicals": ["Tiết (卩)"]},
    "危": {"primaryRadical": "Tiết (卩)", "radicals": ["Tiết (卩)", "Hán (厂)", "Kỷ bản thân (己)"]},
    "卵": {"primaryRadical": "Tiết (卩)", "radicals": ["Tiết (卩)", "Chủ (丶)"]},
    "厂": {"primaryRadical": "Hán (厂)", "radicals": ["Hán (厂)"]},
    "厚": {"primaryRadical": "Hán (厂)", "radicals": ["Hán (厂)", "Nhật (日)", "Tử (子)"]},
    "原": {"primaryRadical": "Hán (厂)", "radicals": ["Hán (厂)", "Bạch (白)", "Tiểu (小)"]},
    "厶": {"primaryRadical": "Khư (厶)", "radicals": ["Khư (厶)"]},
    "参": {"primaryRadical": "Khư (厶)", "radicals": ["Khư (厶)", "Đại (大)", "Sam (彡)"]},
    "予": {"primaryRadical": "Quyết (亅)", "radicals": ["Quyết (亅)"]},
    "並": {"primaryRadical": "Nhất (一)", "radicals": ["Nhất (一)", "Lập (立)"]},
    "史": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Nhân (人)"]},
    "召": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Đao (刀)"]},
    "向": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Quynh (冂)"]},
    "君": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Kệ (彐)"]},
    "告": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Ngưu (牛/牜)"]},
    "吹": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Khiếm (欠)"]},
    "周": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Quynh (冂)", "Thổ (土)"]},
    "味": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Mộc (木)"]},
    "命": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Nhân nón (𠆢)", "Tiết (卩)"]},
    "和": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Hòa (禾)"]},
    "品": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)"]},
    "咲": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Đại (大)"]},
    "喜": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Sĩ (士)"]},
    "囗": {"primaryRadical": "Vi (囗)", "radicals": ["Vi (囗)"]},
    "因": {"primaryRadical": "Vi (囗)", "radicals": ["Vi (囗)", "Đại (大)"]},
    "団": {"primaryRadical": "Vi (囗)", "radicals": ["Vi (囗)", "Thốn (寸)"]},
    "困": {"primaryRadical": "Vi (囗)", "radicals": ["Vi (囗)", "Mộc (木)"]},
    "固": {"primaryRadical": "Vi (囗)", "radicals": ["Vi (囗)", "Thập (十)", "Khẩu (口)"]},
    "在": {"primaryRadical": "Thổ (土)", "radicals": ["Thổ (土)", "Phiệt (丿)"]},
    "型": {"primaryRadical": "Thổ (土)", "radicals": ["Thổ (土)", "Củng (廾)", "Đao đứng (刂)"]},
    "城": {"primaryRadical": "Thổ (土)", "radicals": ["Thổ (土)", "Qua (戈)"]},
    "報": {"primaryRadical": "Thổ (土)", "radicals": ["Thổ (土)", "Can (干)", "Tiết (卩)", "Hựu (又)"]},
    "塩": {"primaryRadical": "Thổ (土)", "radicals": ["Thổ (土)", "Bốc (卜)", "Khẩu (口)", "Mãnh (皿)"]},
    "増": {"primaryRadical": "Thổ (土)", "radicals": ["Thổ (土)", "Bát (八)", "Điền (田)", "Nhật (日)"]},
    "壊": {"primaryRadical": "Thổ (土)", "radicals": ["Thổ (土)", "Thập (十)", "Võng (罒)", "Y áo (衣/衤)"]},
    "壁": {"primaryRadical": "Thổ (土)", "radicals": ["Thổ (土)", "Thi (尸)", "Khẩu (口)", "Tân (辛)"]},
    "夢": {"primaryRadical": "Tịch (夕)", "radicals": ["Tịch (夕)", "Thảo (艹)", "Võng (罒)", "Mịch (冖)"]},
    "娘": {"primaryRadical": "Nữ (女)", "radicals": ["Nữ (女)", "Cấn (艮)"]},
    "嫌": {"primaryRadical": "Nữ (女)", "radicals": ["Nữ (女)", "Kệ (彐)", "Bát (八)"]},
    "存": {"primaryRadical": "Tử (子)", "radicals": ["Tử (子)", "Phiệt (丿)", "Nhất (一)"]},
    "季": {"primaryRadical": "Tử (子)", "radicals": ["Tử (子)", "Hòa (禾)"]},
    "孫": {"primaryRadical": "Tử (子)", "radicals": ["Tử (子)", "Ty (糸)"]},
    "宇": {"primaryRadical": "Miên (宀)", "radicals": ["Miên (宀)", "Can (干)"]},
    "守": {"primaryRadical": "Miên (宀)", "radicals": ["Miên (宀)", "Thốn (寸)"]},
    "完": {"primaryRadical": "Miên (宀)", "radicals": ["Miên (宀)", "Nhị (二)", "Nhi / Nhân đi (儿)"]},
    "官": {"primaryRadical": "Miên (宀)", "radicals": ["Miên (宀)", "Khẩu (口)"]},
    "定": {"primaryRadical": "Miên (宀)", "radicals": ["Miên (宀)", "Chỉ (止)", "Thất (疋)"]},
    "宝": {"primaryRadical": "Miên (宀)", "radicals": ["Miên (宀)", "Ngọc / Vương (玉/王)"]},
    "客": {"primaryRadical": "Miên (宀)", "radicals": ["Miên (宀)", "Truy (夂)", "Khẩu (口)"]},
    "宮": {"primaryRadical": "Miên (宀)", "radicals": ["Miên (宀)", "Khẩu (口)"]},
    "害": {"primaryRadical": "Miên (宀)", "radicals": ["Miên (宀)", "Thổ (土)", "Khẩu (口)"]},
    "容": {"primaryRadical": "Miên (宀)", "radicals": ["Miên (宀)", "Cốc (谷)", "Khẩu (口)"]},
    "寄": {"primaryRadical": "Miên (宀)", "radicals": ["Miên (宀)", "Đại (大)", "Khẩu (口)"]},
    "察": {"primaryRadical": "Miên (宀)", "radicals": ["Miên (宀)", "Tịch (夕)", "Hựu (又)", "Thị thần (示/礻)"]},
    "寧": {"primaryRadical": "Miên (宀)", "radicals": ["Miên (宀)", "Tâm (心)", "Mãnh (皿)"]},
    "対": {"primaryRadical": "Thốn (寸)", "radicals": ["Thốn (寸)", "Văn (文)"]},
    "専": {"primaryRadical": "Thốn (寸)", "radicals": ["Thốn (寸)", "Điền (田)"]},
    "導": {"primaryRadical": "Thốn (寸)", "radicals": ["Thốn (寸)", "Sước (辶)", "Thủ cổ (首)"]},
    "当": {"primaryRadical": "Kệ (彐)", "radicals": ["Kệ (彐)", "Tiểu (小)"]},
    "局": {"primaryRadical": "Thi (尸)", "radicals": ["Thi (尸)", "Khẩu (口)"]},
    "居": {"primaryRadical": "Thi (尸)", "radicals": ["Thi (尸)", "Thập (十)", "Khẩu (口)"]},
    "届": {"primaryRadical": "Thi (尸)", "radicals": ["Thi (尸)", "Điền (田)"]},
    "履": {"primaryRadical": "Thi (尸)", "radicals": ["Thi (尸)", "Sách / Nhân kép (彳)", "Truy (夂)"]},
    "岸": {"primaryRadical": "Sơn (山)", "radicals": ["Sơn (山)", "Hán (厂)", "Can (干)"]},
    "島": {"primaryRadical": "Sơn (山)", "radicals": ["Sơn (山)", "Điểu (鳥)"]},
    "差": {"primaryRadical": "Công (工)", "radicals": ["Công (工)", "Dương (羊)"]},
    "希": {"primaryRadical": "Cân khăn (巾)", "radicals": ["Cân khăn (巾)", "Phiệt (丿)", "Nhất (一)"]},
    "帯": {"primaryRadical": "Cân khăn (巾)", "radicals": ["Cân khăn (巾)", "Mịch (冖)"]},
    "常": {"primaryRadical": "Cân khăn (巾)", "radicals": ["Cân khăn (巾)", "Tiểu (小)", "Mịch (冖)", "Khẩu (口)"]},
    "帽": {"primaryRadical": "Cân khăn (巾)", "radicals": ["Cân khăn (巾)", "Nhật (日)", "Mục (目)"]},
    "幸": {"primaryRadical": "Can (干)", "radicals": ["Can (干)", "Thổ (土)"]},
    "幹": {"primaryRadical": "Can (干)", "radicals": ["Can (干)", "Thập (十)", "Nhật (日)", "Nhân nón (𠆢)"]},
    "庫": {"primaryRadical": "Nghiễm (广)", "radicals": ["Nghiễm (广)", "Xa (車)"]},
    "床": {"primaryRadical": "Nghiễm (广)", "radicals": ["Nghiễm (广)", "Mộc (木)"]},
    "康": {"primaryRadical": "Nghiễm (广)", "radicals": ["Nghiễm (广)", "Kệ (彐)", "Thủy (水)", "Đãi kịp (隶)"]},
    "府": {"primaryRadical": "Nghiễm (广)", "radicals": ["Nghiễm (广)", "Nhân đứng (亻)", "Thốn (寸)"]},
    "底": {"primaryRadical": "Nghiễm (广)", "radicals": ["Nghiễm (广)", "Thị họ (氏)"]},
    "弾": {"primaryRadical": "Cung (弓)", "radicals": ["Cung (弓)", "Điền (田)", "Thập (十)"]},
    "役": {"primaryRadical": "Sách / Nhân kép (彳)", "radicals": ["Sách / Nhân kép (彳)", "Thù (殳)"]},
    "得": {"primaryRadical": "Sách / Nhân kép (彳)", "radicals": ["Sách / Nhân kép (彳)", "Nhật (日)", "Thốn (寸)"]},
    "必": {"primaryRadical": "Tâm (心)", "radicals": ["Tâm (心)", "Phiệt (丿)"]},
    "志": {"primaryRadical": "Tâm (心)", "radicals": ["Tâm (心)", "Sĩ (士)"]},
    "応": {"primaryRadical": "Tâm (心)", "radicals": ["Tâm (心)", "Nghiễm (广)"]},
    "快": {"primaryRadical": "Tâm đứng (忄)", "radicals": ["Tâm đứng (忄)", "Đại (大)"]},
    "怒": {"primaryRadical": "Tâm (心)", "radicals": ["Tâm (心)", "Nữ (女)", "Hựu (又)"]},
    "怖": {"primaryRadical": "Tâm đứng (忄)", "radicals": ["Tâm đứng (忄)", "Cân khăn (巾)"]},
    "急": {"primaryRadical": "Tâm (心)", "radicals": ["Tâm (心)", "Kệ (彐)"]},
    "恐": {"primaryRadical": "Tâm (心)", "radicals": ["Tâm (心)", "Công (工)", "Kỷ ghế (几)"]},
    "恥": {"primaryRadical": "Tâm (心)", "radicals": ["Tâm (心)", "Nhĩ (耳)"]},
    "息": {"primaryRadical": "Tâm (心)", "radicals": ["Tâm (心)", "Tự (自)"]},
    "悲": {"primaryRadical": "Tâm (心)", "radicals": ["Tâm (心)", "Phi (非)"]},
    "情": {"primaryRadical": "Tâm đứng (忄)", "radicals": ["Tâm đứng (忄)", "Thanh (青)", "Nguyệt (月)"]},
    "想": {"primaryRadical": "Tâm (心)", "radicals": ["Tâm (心)", "Mộc (木)", "Mục (目)"]},
    "感": {"primaryRadical": "Tâm (心)", "radicals": ["Tâm (心)", "Qua (戈)", "Khẩu (口)"]},
    "慣": {"primaryRadical": "Tâm đứng (忄)", "radicals": ["Tâm đứng (忄)", "Bối (貝)"]},
    "態": {"primaryRadical": "Tâm (心)", "radicals": ["Tâm (心)", "Khư (厶)", "Nhục (肉/月)", "Chủy (匕)"]},
    "愛": {"primaryRadical": "Tâm (心)", "radicals": ["Tâm (心)", "Trảo (爪/爫)", "Mịch (冖)", "Truy (夂)"]},
    "戈": {"primaryRadical": "Qua (戈)", "radicals": ["Qua (戈)"]},
    "成": {"primaryRadical": "Qua (戈)", "radicals": ["Qua (戈)"]},
    "我": {"primaryRadical": "Qua (戈)", "radicals": ["Qua (戈)", "Thủ (手)"]},
    "戦": {"primaryRadical": "Qua (戈)", "radicals": ["Qua (戈)", "Điền (田)", "Thập (十)"]},
    "打": {"primaryRadical": "Thủ gẩy (扌)", "radicals": ["Thủ gẩy (扌)", "Nhất (一)", "Quyết (亅)"]},
    "技": {"primaryRadical": "Thủ gẩy (扌)", "radicals": ["Thủ gẩy (扌)", "Chi (支)"]},
    "投": {"primaryRadical": "Thủ gẩy (扌)", "radicals": ["Thủ gẩy (扌)", "Thù (殳)"]},
    "折": {"primaryRadical": "Thủ gẩy (扌)", "radicals": ["Thủ gẩy (扌)", "Cân búa (斤)"]},
    "抱": {"primaryRadical": "Thủ gẩy (扌)", "radicals": ["Thủ gẩy (扌)", "Bao (勹)", "Kỷ bản thân (己)"]},
    "担": {"primaryRadical": "Thủ gẩy (扌)", "radicals": ["Thủ gẩy (扌)", "Nhật (日)", "Nhất (一)"]},
    "招": {"primaryRadical": "Thủ gẩy (扌)", "radicals": ["Thủ gẩy (扌)", "Đao (刀)", "Khẩu (口)"]},
    "拝": {"primaryRadical": "Thủ gẩy (扌)", "radicals": ["Thủ gẩy (扌)", "Thủ (手)"]},
    "指": {"primaryRadical": "Thủ gẩy (扌)", "radicals": ["Thủ gẩy (扌)", "Chủy (匕)", "Nhật (日)"]},
    "掛": {"primaryRadical": "Thủ gẩy (扌)", "radicals": ["Thủ gẩy (扌)", "Thổ (土)", "Bốc (卜)"]},
    "探": {"primaryRadical": "Thủ gẩy (扌)", "radicals": ["Thủ gẩy (扌)", "Mịch (冖)", "Mộc (木)"]},
    "接": {"primaryRadical": "Thủ gẩy (扌)", "radicals": ["Thủ gẩy (扌)", "Lập (立)", "Nữ (女)"]},
    "描": {"primaryRadical": "Thủ gẩy (扌)", "radicals": ["Thủ gẩy (扌)", "Thảo (艹)", "Điền (田)"]},
    "提": {"primaryRadical": "Thủ gẩy (扌)", "radicals": ["Thủ gẩy (扌)", "Nhật (日)", "Chỉ (止)", "Thất (疋)"]},
    "撮": {"primaryRadical": "Thủ gẩy (扌)", "radicals": ["Thủ gẩy (扌)", "Nhật (日)", "Nhĩ (耳)", "Hựu (又)"]},
    "掃": {"primaryRadical": "Thủ gẩy (扌)", "radicals": ["Thủ gẩy (扌)", "Kệ (彐)", "Mịch (冖)", "Cân khăn (巾)"]},
    "支": {"primaryRadical": "Chi (支)", "radicals": ["Chi (支)", "Thập (十)", "Hựu (又)"]},
    "政": {"primaryRadical": "Phộc (攵)", "radicals": ["Phộc (攵)", "Chỉ (止)", "Nhất (一)"]},
    "救": {"primaryRadical": "Phộc (攵)", "radicals": ["Phộc (攵)", "Thủy (水)"]},
    "敗": {"primaryRadical": "Phộc (攵)", "radicals": ["Phộc (攵)", "Bối (貝)"]},
    "敬": {"primaryRadical": "Phộc (攵)", "radicals": ["Phộc (攵)", "Thảo (艹)", "Bao (勹)", "Khẩu (口)"]},
    "整": {"primaryRadical": "Phộc (攵)", "radicals": ["Phộc (攵)", "Mộc (木)", "Chỉ (止)"]},
    "断": {"primaryRadical": "Cân búa (斤)", "radicals": ["Cân búa (斤)", "Mễ (米)"]},
    "昔": {"primaryRadical": "Nhật (日)", "radicals": ["Nhật (日)", "Thảo (艹)"]},
    "星": {"primaryRadical": "Nhật (日)", "radicals": ["Nhật (日)", "Sinh (生)"]},
    "景": {"primaryRadical": "Nhật (日)", "radicals": ["Nhật (日)", "Đầu (亠)", "Khẩu (口)", "Tiểu (小)"]},
    "晴": {"primaryRadical": "Nhật (日)", "radicals": ["Nhật (日)", "Thanh (青)"]},
    "暇": {"primaryRadical": "Nhật (日)", "radicals": ["Nhật (日)", "Hựu (又)"]},
    "暖": {"primaryRadical": "Nhật (日)", "radicals": ["Nhật (日)", "Trảo (爪/爫)", "Hựu (又)"]},
    "曇": {"primaryRadical": "Nhật (日)", "radicals": ["Nhật (日)", "Vũ mưa (雨)", "Khư (厶)"]},
    "曲": {"primaryRadical": "Viết (曰)", "radicals": ["Viết (曰)", "Điền (田)"]},
    "最": {"primaryRadical": "Viết (曰)", "radicals": ["Viết (曰)", "Nhĩ (耳)", "Hựu (又)"]},
    "望": {"primaryRadical": "Nguyệt (月)", "radicals": ["Nguyệt (月)", "Đầu (亠)", "Ngọc / Vương (玉/王)"]},
    "期": {"primaryRadical": "Nguyệt (月)", "radicals": ["Nguyệt (月)", "Bát (八)", "Củng (廾)"]},
    "材": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Thủ (手)"]},
    "杯": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Nhất (一)", "Bốc (卜)"]},
    "板": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Hán (厂)", "Hựu (又)"]},
    "枚": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Phộc (攵)"]},
    "枝": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Chi (支)"]},
    "栄": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Mịch (冖)"]},
    "根": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Cấn (艮)"]},
    "格": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Truy (夂)", "Khẩu (口)"]},
    "桃": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Nhi / Nhân đi (儿)"]},
    "案": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Miên (宀)", "Nữ (女)"]},
    "梅": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Mẫu (毋/母)"]},
    "棚": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Nguyệt (月)"]},
    "椅": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Đại (大)", "Khẩu (口)"]},
    "植": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Thập (十)", "Mục (目)"]},
    "検": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Nhân nón (𠆢)", "Khẩu (口)", "Nhân (人)"]},
    "極": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Khẩu (口)", "Hựu (又)"]},
    "様": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Dương (羊)", "Thủy (水)"]},
    "横": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Hoàng (黄)"]},
    "橋": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Thỉ (矢)", "Khẩu (口)"]},
    "機": {"primaryRadical": "Mộc (木)", "radicals": ["Mộc (木)", "Yêu (幺)", "Qua (戈)", "Nhân (人)"]},
    "次": {"primaryRadical": "Khiếm (欠)", "radicals": ["Khiếm (欠)", "2 chấm Băng (冫)"]},
    "歳": {"primaryRadical": "Chỉ (止)", "radicals": ["Chỉ (止)", "Qua (戈)", "Tiểu (小)"]},
    "歴": {"primaryRadical": "Chỉ (止)", "radicals": ["Chỉ (止)", "Hán (厂)", "Mộc (木)", "Ma (麻)"]},
    "残": {"primaryRadical": "Ngạt (歹)", "radicals": ["Ngạt (歹)", "Qua (戈)"]},
    "段": {"primaryRadical": "Thù (殳)", "radicals": ["Thù (殳)"]},
    "殺": {"primaryRadical": "Thù (殳)", "radicals": ["Thù (殳)", "Mộc (木)"]},
    "比": {"primaryRadical": "Tỷ (比)", "radicals": ["Tỷ (比)"]},
    "民": {"primaryRadical": "Thị họ (氏)", "radicals": ["Thị họ (氏)"]},
    "永": {"primaryRadical": "Thủy (水)", "radicals": ["Thủy (水)", "Chủ (丶)"]},
    "氷": {"primaryRadical": "Thủy (水)", "radicals": ["Thủy (水)", "Chủ (丶)"]},
    "求": {"primaryRadical": "Thủy (水)", "radicals": ["Thủy (水)"]},
    "汁": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Thập (十)"]},
    "決": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Đại (大)"]},
    "汽": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Khí (気)"]},
    "汚": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Nhị (二)"]},
    "沢": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Thi (尸)"]},
    "油": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Điền (田)"]},
    "治": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Khư (厶)", "Khẩu (口)"]},
    "泊": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Bạch (白)"]},
    "泉": {"primaryRadical": "Thủy (水)", "radicals": ["Thủy (水)", "Bạch (白)"]},
    "波": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Bì (皮)"]},
    "沸": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Cung (弓)"]},
    "流": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Đầu (亠)", "Khư (厶)", "Xuyên (川)"]},
    "混": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Nhật (日)", "Tỷ (比)"]},
    "渇": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Nhật (日)", "Bao (勹)", "Nhân (人)"]},
    "清": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Thanh (青)"]},
    "渋": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Chỉ (止)"]},
    "減": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Hán (厂)", "Qua (戈)", "Khẩu (口)"]},
    "渡": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Nghiễm (广)", "Hựu (又)"]},
    "測": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Bối (貝)", "Đao đứng (刂)"]},
    "湯": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Nhật (日)", "Nhất (一)"]},
    "湾": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Đầu (亠)", "Cung (弓)"]},
    "満": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Thảo (艹)", "Nhân (人)"]},
    "演": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Miên (宀)", "Bát (八)"]},
    "濃": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Thần thìn (辰)"]},
    "濯": {"primaryRadical": "3 chấm Thủy (氵)", "radicals": ["3 chấm Thủy (氵)", "Vũ lông (羽)", "Chuy (隹)"]},
    "灯": {"primaryRadical": "Hỏa (火)", "radicals": ["Hỏa (火)", "Nhất (一)", "Quyết (亅)"]},
    "灰": {"primaryRadical": "Hỏa (火)", "radicals": ["Hỏa (火)", "Hán (厂)"]},
    "無": {"primaryRadical": "4 chấm Hỏa (灬)", "radicals": ["4 chấm Hỏa (灬)", "Phiệt (丿)", "Nhất (一)"]},
    "然": {"primaryRadical": "4 chấm Hỏa (灬)", "radicals": ["4 chấm Hỏa (灬)", "Tịch (夕)", "Khuyển (犬/犭)"]},
    "焼": {"primaryRadical": "Hỏa (火)", "radicals": ["Hỏa (火)", "Nhi / Nhân đi (儿)"]},
    "煙": {"primaryRadical": "Hỏa (火)", "radicals": ["Hỏa (火)", "Tây / Á (西)", "Thổ (土)"]},
    "照": {"primaryRadical": "4 chấm Hỏa (灬)", "radicals": ["4 chấm Hỏa (灬)", "Nhật (日)", "Đao (刀)", "Khẩu (口)"]},
    "熱": {"primaryRadical": "4 chấm Hỏa (灬)", "radicals": ["4 chấm Hỏa (灬)", "Thổ (土)", "Nhi / Nhân đi (儿)"]},
    "燃": {"primaryRadical": "Hỏa (火)", "radicals": ["Hỏa (火)", "4 chấm Hỏa (灬)", "Tịch (夕)", "Khuyển (犬/犭)"]},
    "片": {"primaryRadical": "Phiến (片)", "radicals": ["Phiến (片)"]},
    "特": {"primaryRadical": "Ngưu (牛/牜)", "radicals": ["Ngưu (牛/牜)", "Thổ (土)", "Thốn (寸)"]},
    "犭": {"primaryRadical": "Khuyển (犬/犭)", "radicals": ["Khuyển (犬/犭)"]},
    "犯": {"primaryRadical": "Khuyển (犬/犭)", "radicals": ["Khuyển (犬/犭)", "Tiết (卩)"]},
    "状": {"primaryRadical": "Khuyển (犬/犭)", "radicals": ["Khuyển (犬/犭)", "Tường (爿)"]},
    "独": {"primaryRadical": "Khuyển (犬/犭)", "radicals": ["Khuyển (犬/犭)", "Trùng (虫)"]},
    "狭": {"primaryRadical": "Khuyển (犬/犭)", "radicals": ["Khuyển (犬/犭)", "Đại (大)", "Nhân (人)"]},
    "猫": {"primaryRadical": "Khuyển (犬/犭)", "radicals": ["Khuyển (犬/犭)", "Thảo (艹)", "Điền (田)"]},
    "猿": {"primaryRadical": "Khuyển (犬/犭)", "radicals": ["Khuyển (犬/犭)", "Thổ (土)", "Khẩu (口)", "Y áo (衣/衤)"]},
    "現": {"primaryRadical": "Ngọc / Vương (玉/王)", "radicals": ["Ngọc / Vương (玉/王)", "Kiến (見)"]},
    "球": {"primaryRadical": "Ngọc / Vương (玉/王)", "radicals": ["Ngọc / Vương (玉/王)", "Thủy (水)"]},
    "疲": {"primaryRadical": "Nạch (疒)", "radicals": ["Nạch (疒)", "Bì (皮)"]},
    "痛": {"primaryRadical": "Nạch (疒)", "radicals": ["Nạch (疒)", "Dụng (用)"]},
    "発": {"primaryRadical": "Bát đầu (癶)", "radicals": ["Bát đầu (癶)", "Nhi / Nhân đi (儿)"]},
    "登": {"primaryRadical": "Bát đầu (癶)", "radicals": ["Bát đầu (癶)", "Đậu (豆)"]},
    "的": {"primaryRadical": "Bạch (白)", "radicals": ["Bạch (白)", "Bao (勹)", "Chủ (丶)"]},
    "皮": {"primaryRadical": "Bì (皮)", "radicals": ["Bì (皮)", "Hựu (又)"]},
    "皿": {"primaryRadical": "Mãnh (皿)", "radicals": ["Mãnh (皿)"]},
    "直": {"primaryRadical": "Mục (目)", "radicals": ["Mục (目)", "Thập (十)"]},
    "相": {"primaryRadical": "Mục (目)", "radicals": ["Mục (目)", "Mộc (木)"]},
    "省": {"primaryRadical": "Mục (目)", "radicals": ["Mục (目)", "Tiểu (小)", "Phiệt (丿)"]},
    "看": {"primaryRadical": "Mục (目)", "radicals": ["Mục (目)", "Thủ (手)"]},
    "県": {"primaryRadical": "Mục (目)", "radicals": ["Mục (目)", "Tiểu (小)"]},
    "眠": {"primaryRadical": "Mục (目)", "radicals": ["Mục (目)", "Thị họ (氏)"]},
    "眼": {"primaryRadical": "Mục (目)", "radicals": ["Mục (目)", "Cấn (艮)"]},
    "砂": {"primaryRadical": "Thạch (石)", "radicals": ["Thạch (石)", "Tiểu (小)", "Phiệt (丿)"]},
    "破": {"primaryRadical": "Thạch (石)", "radicals": ["Thạch (石)", "Bì (皮)"]},
    "確": {"primaryRadical": "Thạch (石)", "radicals": ["Thạch (石)", "Mịch (冖)", "Chuy (隹)"]},
    "磨": {"primaryRadical": "Thạch (石)", "radicals": ["Thạch (石)", "Nghiễm (广)", "Mộc (木)", "Ma (麻)"]},
    "祈": {"primaryRadical": "Thị thần (示/礻)", "radicals": ["Thị thần (示/礻)", "Cân búa (斤)"]},
    "祖": {"primaryRadical": "Thị thần (示/礻)", "radicals": ["Thị thần (示/礻)"]},
    "神": {"primaryRadical": "Thị thần (示/礻)", "radicals": ["Thị thần (示/礻)", "Điền (田)"]},
    "禁": {"primaryRadical": "Thị thần (示/礻)", "radicals": ["Thị thần (示/礻)", "Mộc (木)"]},
    "福": {"primaryRadical": "Thị thần (示/礻)", "radicals": ["Thị thần (示/礻)", "Nhất (一)", "Khẩu (口)", "Điền (田)"]},
    "秒": {"primaryRadical": "Hòa (禾)", "radicals": ["Hòa (禾)", "Tiểu (小)", "Phiệt (丿)"]},
    "科": {"primaryRadical": "Hòa (禾)", "radicals": ["Hòa (禾)", "Đẩu (斗)"]},
    "程": {"primaryRadical": "Hòa (禾)", "radicals": ["Hòa (禾)", "Khẩu (口)", "Ngọc / Vương (玉/王)"]},
    "税": {"primaryRadical": "Hòa (禾)", "radicals": ["Hòa (禾)", "Bát (八)", "Khẩu (口)", "Nhi / Nhân đi (儿)"]},
    "種": {"primaryRadical": "Hòa (禾)", "radicals": ["Hòa (禾)", "Lý (里)"]},
    "積": {"primaryRadical": "Hòa (禾)", "radicals": ["Hòa (禾)", "Bối (貝)"]},
    "究": {"primaryRadical": "Huyệt (穴)", "radicals": ["Huyệt (穴)", "Miên (宀)", "Bát (八)", "Ất (乙)"]},
    "突": {"primaryRadical": "Huyệt (穴)", "radicals": ["Huyệt (穴)", "Miên (宀)", "Bát (八)", "Khuyển (犬/犭)"]},
    "窓": {"primaryRadical": "Huyệt (穴)", "radicals": ["Huyệt (穴)", "Miên (宀)", "Bát (八)", "Khư (厶)", "Tâm (心)"]},
    "童": {"primaryRadical": "Lập (立)", "radicals": ["Lập (立)", "Lý (里)"]},
    "競": {"primaryRadical": "Lập (立)", "radicals": ["Lập (立)", "Khẩu (口)", "Nhi / Nhân đi (儿)"]},
    "竹": {"primaryRadical": "Trúc (竹/⺮)", "radicals": ["Trúc (竹/⺮)"]},
    "第": {"primaryRadical": "Trúc (竹/⺮)", "radicals": ["Trúc (竹/⺮)", "Cung (弓)", "Phiệt (丿)"]},
    "筆": {"primaryRadical": "Trúc (竹/⺮)", "radicals": ["Trúc (竹/⺮)", "Kệ (彐)", "Thập (十)", "Duật (聿)"]},
    "等": {"primaryRadical": "Trúc (竹/⺮)", "radicals": ["Trúc (竹/⺮)", "Thổ (土)", "Thốn (寸)"]},
    "算": {"primaryRadical": "Trúc (竹/⺮)", "radicals": ["Trúc (竹/⺮)", "Mục (目)", "Củng (廾)"]},
    "管": {"primaryRadical": "Trúc (竹/⺮)", "radicals": ["Trúc (竹/⺮)", "Miên (宀)", "Khẩu (口)"]},
    "節": {"primaryRadical": "Trúc (竹/⺮)", "radicals": ["Trúc (竹/⺮)", "Cấn (艮)", "Tiết (卩)"]},
    "築": {"primaryRadical": "Trúc (竹/⺮)", "radicals": ["Trúc (竹/⺮)", "Công (工)", "Mộc (木)"]},
    "簡": {"primaryRadical": "Trúc (竹/⺮)", "radicals": ["Trúc (竹/⺮)", "Môn (門)", "Nhật (日)"]},
    "籍": {"primaryRadical": "Trúc (竹/⺮)", "radicals": ["Trúc (竹/⺮)", "Thảo (艹)", "Nhật (日)", "Lỗi (耒)"]},
    "粉": {"primaryRadical": "Mễ (米)", "radicals": ["Mễ (米)", "Bát (八)", "Đao (刀)"]},
    "精": {"primaryRadical": "Mễ (米)", "radicals": ["Mễ (米)", "Thanh (青)"]},
    "糖": {"primaryRadical": "Mễ (米)", "radicals": ["Mễ (米)", "Nghiễm (广)", "Kệ (彐)", "Khẩu (口)"]},
    "級": {"primaryRadical": "Ty (糸)", "radicals": ["Ty (糸)", "Hựu (又)"]},
    "細": {"primaryRadical": "Ty (糸)", "radicals": ["Ty (糸)", "Điền (田)"]},
    "組": {"primaryRadical": "Ty (糸)", "radicals": ["Ty (糸)"]},
    "絡": {"primaryRadical": "Ty (糸)", "radicals": ["Ty (糸)", "Truy (夂)", "Khẩu (口)"]},
    "給": {"primaryRadical": "Ty (糸)", "radicals": ["Ty (糸)", "Nhân nón (𠆢)", "Khẩu (口)"]},
    "統": {"primaryRadical": "Ty (糸)", "radicals": ["Ty (糸)", "Đầu (亠)", "Khư (厶)", "Nhi / Nhân đi (儿)"]},
    "絵": {"primaryRadical": "Ty (糸)", "radicals": ["Ty (糸)", "Nhân nón (𠆢)", "Nhị (二)", "Khư (厶)"]},
    "絶": {"primaryRadical": "Ty (糸)", "radicals": ["Ty (糸)", "Sắc (色)", "Đao (刀)"]},
    "続": {"primaryRadical": "Ty (糸)", "radicals": ["Ty (糸)", "Sĩ (士)", "Mịch (冖)", "Nhi / Nhân đi (儿)"]},
    "編": {"primaryRadical": "Ty (糸)", "radicals": ["Ty (糸)", "Hộ (戸)", "Quynh (冂)"]},
    "緑": {"primaryRadical": "Ty (糸)", "radicals": ["Ty (糸)", "Kệ (彐)", "Thủy (水)", "Đãi kịp (隶)"]},
    "線": {"primaryRadical": "Ty (糸)", "radicals": ["Ty (糸)", "Bạch (白)", "Thủy (水)"]},
    "締": {"primaryRadical": "Ty (糸)", "radicals": ["Ty (糸)", "Đầu (亠)", "Mịch (冖)", "Cân khăn (巾)"]},
    "績": {"primaryRadical": "Ty (糸)", "radicals": ["Ty (糸)", "Bối (貝)"]},
    "紫": {"primaryRadical": "Ty (糸)", "radicals": ["Ty (糸)", "Chỉ (止)", "Chủy (匕)"]},
    "罒": {"primaryRadical": "Võng (罒)", "radicals": ["Võng (罒)"]},
    "罪": {"primaryRadical": "Võng (罒)", "radicals": ["Võng (罒)", "Phi (非)"]},
    "置": {"primaryRadical": "Võng (罒)", "radicals": ["Võng (罒)", "Thập (十)", "Mục (目)"]},
    "美": {"primaryRadical": "Dương (羊)", "radicals": ["Dương (羊)", "Đại (大)"]},
    "義": {"primaryRadical": "Dương (羊)", "radicals": ["Dương (羊)", "Qua (戈)", "Thủ (手)"]},
    "老": {"primaryRadical": "Lão (耂)", "radicals": ["Lão (耂)", "Chủy (匕)"]},
    "職": {"primaryRadical": "Nhĩ (耳)", "radicals": ["Nhĩ (耳)", "Âm (音)", "Qua (戈)"]},
    "肌": {"primaryRadical": "Nhục (肉/月)", "radicals": ["Nhục (肉/月)", "Kỷ ghế (几)"]},
    "育": {"primaryRadical": "Nhục (肉/月)", "radicals": ["Nhục (肉/月)", "Đầu (亠)", "Khư (厶)"]},
    "背": {"primaryRadical": "Nhục (肉/月)", "radicals": ["Nhục (肉/月)", "Chủy (匕)", "Tường (爿)"]},
    "胸": {"primaryRadical": "Nhục (肉/月)", "radicals": ["Nhục (肉/月)", "Bao (勹)", "Khảm (凵)"]},
    "脳": {"primaryRadical": "Nhục (肉/月)", "radicals": ["Nhục (肉/月)", "Xuyên (川)", "Khảm (凵)"]},
    "腹": {"primaryRadical": "Nhục (肉/月)", "radicals": ["Nhục (肉/月)", "Nhật (日)", "Truy (夂)"]},
    "船": {"primaryRadical": "Chu (舟)", "radicals": ["Chu (舟)", "Bát (八)", "Khẩu (口)"]},
    "舞": {"primaryRadical": "Suyễn (舛)", "radicals": ["Suyễn (舛)", "Truy (夂)"]},
    "草": {"primaryRadical": "Thảo (艹)", "radicals": ["Thảo (艹)", "Nhật (日)", "Thập (十)"]},
    "若": {"primaryRadical": "Thảo (艹)", "radicals": ["Thảo (艹)", "Khẩu (口)"]},
    "落": {"primaryRadical": "Thảo (艹)", "radicals": ["Thảo (艹)", "3 chấm Thủy (氵)", "Truy (夂)", "Khẩu (口)"]},
    "菜": {"primaryRadical": "Thảo (艹)", "radicals": ["Thảo (艹)", "Trảo (爪/爫)", "Mộc (木)"]},
    "葉": {"primaryRadical": "Thảo (艹)", "radicals": ["Thảo (艹)", "Thập (十)", "Mộc (木)"]},
    "薄": {"primaryRadical": "Thảo (艹)", "radicals": ["Thảo (艹)", "3 chấm Thủy (氵)", "Điền (田)", "Thốn (寸)"]},
    "虫": {"primaryRadical": "Trùng (虫)", "radicals": ["Trùng (虫)"]},
    "血": {"primaryRadical": "Huyết (血)", "radicals": ["Huyết (血)", "Mãnh (皿)"]},
    "街": {"primaryRadical": "Hành (行)", "radicals": ["Hành (行)", "Sách / Nhân kép (彳)", "Thổ (土)"]},
    "衣": {"primaryRadical": "Y áo (衣/衤)", "radicals": ["Y áo (衣/衤)", "Đầu (亠)"]},
    "衤": {"primaryRadical": "Y áo (衣/衤)", "radicals": ["Y áo (衣/衤)"]},
    "表": {"primaryRadical": "Y áo (衣/衤)", "radicals": ["Y áo (衣/衤)", "Thổ (土)"]},
    "袋": {"primaryRadical": "Y áo (衣/衤)", "radicals": ["Y áo (衣/衤)", "Nhân đứng (亻)", "Dặc (弋)"]},
    "装": {"primaryRadical": "Y áo (衣/衤)", "radicals": ["Y áo (衣/衤)", "Sĩ (士)", "Tường (爿)"]},
    "裏": {"primaryRadical": "Y áo (衣/衤)", "radicals": ["Y áo (衣/衤)", "Đầu (亠)", "Lý (里)"]},
    "被": {"primaryRadical": "Y áo (衣/衤)", "radicals": ["Y áo (衣/衤)", "Bì (皮)"]},
    "複": {"primaryRadical": "Y áo (衣/衤)", "radicals": ["Y áo (衣/衤)", "Nhật (日)", "Truy (夂)"]},
    "製": {"primaryRadical": "Y áo (衣/衤)", "radicals": ["Y áo (衣/衤)", "Ngưu (牛/牜)", "Cân khăn (巾)", "Đao đứng (刂)"]},
    "覚": {"primaryRadical": "Kiến (見)", "radicals": ["Kiến (見)", "Mịch (冖)"]},
    "観": {"primaryRadical": "Kiến (見)", "radicals": ["Kiến (見)", "Chuy (隹)"]},
    "角": {"primaryRadical": "Giác (角)", "radicals": ["Giác (角)", "Dụng (用)"]},
    "解": {"primaryRadical": "Giác (角)", "radicals": ["Giác (角)", "Đao (刀)", "Ngưu (牛/牜)"]},
    "訓": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Xuyên (川)"]},
    "許": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Thập (十)"]},
    "設": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Thù (殳)"]},
    "訳": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Thi (尸)"]},
    "診": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Nhân nón (𠆢)", "Sam (彡)"]},
    "詞": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Khẩu (口)"]},
    "認": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Đao (刀)", "Tâm (心)"]},
    "誕": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Dẫn (廴)", "Chỉ (止)"]},
    "誘": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Hòa (禾)"]},
    "誤": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Khẩu (口)", "Đại (大)"]},
    "誰": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Chuy (隹)"]},
    "課": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Điền (田)", "Mộc (木)"]},
    "調": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Quynh (冂)", "Thổ (土)", "Khẩu (口)"]},
    "談": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Hỏa (火)"]},
    "請": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Thanh (青)"]},
    "論": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Nhân nón (𠆢)", "Quynh (冂)"]},
    "講": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)"]},
    "謝": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Thân (身)", "Thốn (寸)"]},
    "識": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Âm (音)", "Qua (戈)"]},
    "警": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Thảo (艹)", "Phộc (攵)"]},
    "議": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Dương (羊)", "Qua (戈)"]},
    "護": {"primaryRadical": "Ngôn (言)", "radicals": ["Ngôn (言)", "Thảo (艹)", "Chuy (隹)", "Hựu (又)"]},
    "谷": {"primaryRadical": "Cốc (谷)", "radicals": ["Cốc (谷)", "Bát (八)", "Khẩu (口)"]},
    "豊": {"primaryRadical": "Đậu (豆)", "radicals": ["Đậu (豆)", "Viết (曰)"]},
    "象": {"primaryRadical": "Thỉ heo (豕)", "radicals": ["Thỉ heo (豕)", "Khẩu (口)"]},
    "豚": {"primaryRadical": "Thỉ heo (豕)", "radicals": ["Thỉ heo (豕)", "Nhục (肉/月)"]},
    "負": {"primaryRadical": "Bối (貝)", "radicals": ["Bối (貝)"]},
    "貯": {"primaryRadical": "Bối (貝)", "radicals": ["Bối (貝)", "Miên (宀)", "Nhất (一)"]},
    "貴": {"primaryRadical": "Bối (貝)", "radicals": ["Bối (貝)", "Cổn (丨)", "Khẩu (口)"]},
    "費": {"primaryRadical": "Bối (貝)", "radicals": ["Bối (貝)", "Cung (弓)"]},
    "貼": {"primaryRadical": "Bối (貝)", "radicals": ["Bối (貝)", "Bốc (卜)", "Khẩu (口)"]},
    "賀": {"primaryRadical": "Bối (貝)", "radicals": ["Bối (貝)", "Lực (力)", "Khẩu (口)"]},
    "資": {"primaryRadical": "Bối (貝)", "radicals": ["Bối (貝)", "2 chấm Băng (冫)", "Khiếm (欠)"]},
    "賞": {"primaryRadical": "Bối (貝)", "radicals": ["Bối (貝)", "Tiểu (小)", "Mịch (冖)", "Khẩu (口)"]},
    "質": {"primaryRadical": "Bối (貝)", "radicals": ["Bối (貝)", "Cân búa (斤)"]},
    "越": {"primaryRadical": "Tẩu (走)", "radicals": ["Tẩu (走)", "Qua (戈)"]},
    "趣": {"primaryRadical": "Tẩu (走)", "radicals": ["Tẩu (走)", "Nhĩ (耳)", "Hựu (又)"]},
    "路": {"primaryRadical": "Túc (足)", "radicals": ["Túc (足)", "Truy (夂)", "Khẩu (口)"]},
    "身": {"primaryRadical": "Thân (身)", "radicals": ["Thân (身)"]},
    "軍": {"primaryRadical": "Xa (車)", "radicals": ["Xa (車)", "Mịch (冖)"]},
    "輪": {"primaryRadical": "Xa (車)", "radicals": ["Xa (車)", "Nhân nón (𠆢)", "Quynh (冂)"]},
    "輸": {"primaryRadical": "Xa (車)", "radicals": ["Xa (車)", "Nhân nón (𠆢)", "Nhục (肉/月)", "Đao đứng (刂)"]},
    "農": {"primaryRadical": "Thần thìn (辰)", "radicals": ["Thần thìn (辰)", "Viết (曰)"]},
    "辺": {"primaryRadical": "Sước (辶)", "radicals": ["Sước (辶)", "Đao (刀)"]},
    "込": {"primaryRadical": "Sước (辶)", "radicals": ["Sước (辶)", "Nhập (入)"]},
    "迎": {"primaryRadical": "Sước (辶)", "radicals": ["Sước (辶)", "Tiết (卩)"]},
    "追": {"primaryRadical": "Sước (辶)", "radicals": ["Sước (辶)"]},
    "途": {"primaryRadical": "Sước (辶)", "radicals": ["Sước (辶)", "Nhân nón (𠆢)", "Mộc (木)"]},
    "連": {"primaryRadical": "Sước (辶)", "radicals": ["Sước (辶)", "Xa (車)"]},
    "造": {"primaryRadical": "Sước (辶)", "radicals": ["Sước (辶)", "Ngưu (牛/牜)", "Khẩu (口)"]},
    "進": {"primaryRadical": "Sước (辶)", "radicals": ["Sước (辶)", "Chuy (隹)"]},
    "過": {"primaryRadical": "Sước (辶)", "radicals": ["Sước (辶)", "Quynh (冂)", "Khẩu (口)"]},
    "達": {"primaryRadical": "Sước (辶)", "radicals": ["Sước (辶)", "Thổ (土)", "Dương (羊)"]},
    "違": {"primaryRadical": "Sước (辶)", "radicals": ["Sước (辶)", "Vi da (韋)"]},
    "遠": {"primaryRadical": "Sước (辶)", "radicals": ["Sước (辶)", "Thổ (土)", "Khẩu (口)", "Y áo (衣/衤)"]},
    "適": {"primaryRadical": "Sước (辶)", "radicals": ["Sước (辶)", "Quynh (冂)", "Thập (十)", "Khẩu (口)"]},
    "選": {"primaryRadical": "Sước (辶)", "radicals": ["Sước (辶)", "Kỷ bản thân (己)", "Bát (八)"]},
    "郵": {"primaryRadical": "Ấp (阝 phải)", "radicals": ["Ấp (阝 phải)", "Thổ (土)"]},
    "郷": {"primaryRadical": "Ấp (阝 phải)", "radicals": ["Ấp (阝 phải)", "Yêu (幺)", "Cấn (艮)"]},
    "酸": {"primaryRadical": "Dậu (酉)", "radicals": ["Dậu (酉)", "Khư (厶)", "Truy (夂)"]},
    "量": {"primaryRadical": "Lý (里)", "radicals": ["Lý (里)", "Nhật (日)"]},
    "鉄": {"primaryRadical": "Kim (金)", "radicals": ["Kim (金)", "Đại (大)"]},
    "鉛": {"primaryRadical": "Kim (金)", "radicals": ["Kim (金)", "Bát (八)", "Khẩu (口)"]},
    "鍵": {"primaryRadical": "Kim (金)", "radicals": ["Kim (金)", "Dẫn (廴)", "Kệ (彐)", "Duật (聿)"]},
    "鏡": {"primaryRadical": "Kim (金)", "radicals": ["Kim (金)", "Âm (音)", "Lập (立)", "Nhi / Nhân đi (儿)"]},
    "関": {"primaryRadical": "Môn (門)", "radicals": ["Môn (門)", "Đại (大)"]},
    "阪": {"primaryRadical": "Phụ (阝 trái)", "radicals": ["Phụ (阝 trái)", "Hán (厂)", "Hựu (又)"]},
    "防": {"primaryRadical": "Phụ (阝 trái)", "radicals": ["Phụ (阝 trái)", "Phương (方)"]},
    "降": {"primaryRadical": "Phụ (阝 trái)", "radicals": ["Phụ (阝 trái)", "Truy (夂)"]},
    "限": {"primaryRadical": "Phụ (阝 trái)", "radicals": ["Phụ (阝 trái)", "Cấn (艮)"]},
    "除": {"primaryRadical": "Phụ (阝 trái)", "radicals": ["Phụ (阝 trái)", "Nhân nón (𠆢)", "Mộc (木)"]},
    "険": {"primaryRadical": "Phụ (阝 trái)", "radicals": ["Phụ (阝 trái)", "Nhân nón (𠆢)", "Khẩu (口)", "Nhân (人)"]},
    "陽": {"primaryRadical": "Phụ (阝 trái)", "radicals": ["Phụ (阝 trái)", "Nhật (日)"]},
    "階": {"primaryRadical": "Phụ (阝 trái)", "radicals": ["Phụ (阝 trái)", "Tỷ (比)", "Bạch (白)"]},
    "随": {"primaryRadical": "Phụ (阝 trái)", "radicals": ["Phụ (阝 trái)", "Sước (辶)", "Nhục (肉/月)"]},
    "際": {"primaryRadical": "Phụ (阝 trái)", "radicals": ["Phụ (阝 trái)", "Tịch (夕)", "Hựu (又)", "Thị thần (示/礻)"]},
    "隣": {"primaryRadical": "Phụ (阝 trái)", "radicals": ["Phụ (阝 trái)", "Mễ (米)", "Suyễn (舛)"]},
    "集": {"primaryRadical": "Chuy (隹)", "radicals": ["Chuy (隹)", "Mộc (木)"]},
    "離": {"primaryRadical": "Chuy (隹)", "radicals": ["Chuy (隹)", "Đầu (亠)", "Khảm (凵)", "Khư (厶)", "Nhựu (禸)"]},
    "震": {"primaryRadical": "Vũ mưa (雨)", "radicals": ["Vũ mưa (雨)", "Thần thìn (辰)"]},
    "面": {"primaryRadical": "Diện (面)", "radicals": ["Diện (面)"]},
    "革": {"primaryRadical": "Cách (革)", "radicals": ["Cách (革)", "Thảo (艹)", "Khẩu (口)", "Thập (十)"]},
    "靴": {"primaryRadical": "Cách (革)", "radicals": ["Cách (革)", "Nhân đứng (亻)", "Chủy (匕)"]},
    "鞄": {"primaryRadical": "Cách (革)", "radicals": ["Cách (革)", "Bao (勹)", "Kỷ bản thân (己)"]},
    "順": {"primaryRadical": "Hiệt (頁)", "radicals": ["Hiệt (頁)", "Xuyên (川)"]},
    "頑": {"primaryRadical": "Hiệt (頁)", "radicals": ["Hiệt (頁)", "Nhị (二)", "Nhi / Nhân đi (儿)"]},
    "頼": {"primaryRadical": "Hiệt (頁)", "radicals": ["Hiệt (頁)", "Mộc (木)", "Khẩu (口)"]},
    "類": {"primaryRadical": "Hiệt (頁)", "radicals": ["Hiệt (頁)", "Mễ (米)", "Đại (大)"]},
    "願": {"primaryRadical": "Hiệt (頁)", "radicals": ["Hiệt (頁)", "Hán (厂)", "Bạch (白)", "Tiểu (小)"]},
    "飛": {"primaryRadical": "Phi bay (飛)", "radicals": ["Phi bay (飛)"]},
    "養": {"primaryRadical": "Thực (食/飠)", "radicals": ["Thực (食/飠)", "Dương (羊)"]},
    "駐": {"primaryRadical": "Mã (馬)", "radicals": ["Mã (馬)", "Chủ (丶)", "Ngọc / Vương (玉/王)"]},
    "驚": {"primaryRadical": "Mã (馬)", "radicals": ["Mã (馬)", "Thảo (艹)", "Phộc (攵)"]},
    "髪": {"primaryRadical": "Bưu tóc (髟)", "radicals": ["Bưu tóc (髟)", "Sam (彡)", "Hựu (又)"]},
    "鮮": {"primaryRadical": "Ngư (魚)", "radicals": ["Ngư (魚)", "Dương (羊)"]},
    "鳴": {"primaryRadical": "Điểu (鳥)", "radicals": ["Điểu (鳥)", "Khẩu (口)"]},
    "麦": {"primaryRadical": "Mạch (麦)", "radicals": ["Mạch (麦)", "Truy (夂)"]},
    "黄": {"primaryRadical": "Hoàng (黄)", "radicals": ["Hoàng (黄)", "Điền (田)", "Bát (八)"]},
    "鼻": {"primaryRadical": "Tỵ (鼻)", "radicals": ["Tỵ (鼻)", "Tự (自)", "Điền (田)", "Củng (廾)"]},
    "歯": {"primaryRadical": "Xỉ (歯)", "radicals": ["Xỉ (歯)", "Chỉ (止)", "Mễ (米)", "Khảm (凵)"]},
    "丸": {"primaryRadical": "Chủ (丶)", "radicals": ["Chủ (丶)", "Phiệt (丿)", "Ất (乙)"]},
    "乾": {"primaryRadical": "Ất (乙)", "radicals": ["Ất (乙)", "Thập (十)", "Nhật (日)", "Nhân nón (𠆢)"]},
    "争": {"primaryRadical": "Quyết (亅)", "radicals": ["Quyết (亅)", "Kệ (彐)"]},
    "保": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Khẩu (口)", "Mộc (木)"]},
    "個": {"primaryRadical": "Nhân đứng (亻)", "radicals": ["Nhân đứng (亻)", "Vi (囗)", "Thập (十)", "Khẩu (口)"]},
    "傘": {"primaryRadical": "Nhân (人)", "radicals": ["Nhân (人)", "Nhân nón (𠆢)", "Thập (十)"]},
    "再": {"primaryRadical": "Quynh (冂)", "radicals": ["Quynh (冂)", "Nhất (一)", "Thổ (土)"]},
    "制": {"primaryRadical": "Đao đứng (刂)", "radicals": ["Đao đứng (刂)", "Cân khăn (巾)", "Ngưu (牛/牜)"]},
    "単": {"primaryRadical": "Thập (十)", "radicals": ["Thập (十)", "Điền (田)"]},
    "厳": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Hán (厂)", "Nhĩ (耳)", "Phộc (攵)"]},
    "司": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Nhất (一)"]},
    "器": {"primaryRadical": "Khẩu (口)", "radicals": ["Khẩu (口)", "Khuyển (犬/犭)"]},
    "囲": {"primaryRadical": "Vi (囗)", "radicals": ["Vi (囗)", "Củng (廾)"]},
    "圧": {"primaryRadical": "Thổ (土)", "radicals": ["Thổ (土)", "Hán (厂)"]},
    "坂": {"primaryRadical": "Thổ (土)", "radicals": ["Thổ (土)", "Hán (厂)", "Hựu (又)"]},
    "境": {"primaryRadical": "Thổ (土)", "radicals": ["Thổ (土)", "Âm (音)", "Lập (立)", "Nhi / Nhân đi (儿)"]},
    "韓": {"primaryRadical": "Vi da (韋)", "radicals": ["Vi da (韋)", "Thập (十)", "Nhật (日)"]}
};

// ==========================================================================
// TIỆN ÍCH TRA CỨU & PHÂN LOẠI KANJI THEO BỘ THỦ
// ==========================================================================

const KANJI_RADICAL_BY_NAME = {};
const KANJI_RADICAL_BY_ID = {};
KANJI_RADICALS_CONFIG.forEach(r => {
    KANJI_RADICAL_BY_NAME[r.name] = r;
    KANJI_RADICAL_BY_ID[r.id] = r;
});

/**
 * Tách phần Hán-Việt và Nghĩa từ key chuẩn Đông Du ("HƯU (Nghỉ ngơi)" -> { hanViet, meaning })
 */
function parseKanjiLabel(labelKey) {
    if (!labelKey) return { hanViet: '', meaning: '' };
    const m = labelKey.match(/^([^()]+?)\s*\((.+)\)\s*$/);
    if (m) {
        return { hanViet: m[1].trim(), meaning: m[2].trim() };
    }
    return { hanViet: labelKey.trim(), meaning: '' };
}

/**
 * Lấy thông tin tag bộ chữ của một ký tự Kanji
 */
function getKanjiRadicalTagInfo(kanjiChar) {
    if (!kanjiChar) return null;
    return KANJI_CHARACTER_TAGS[kanjiChar] || null;
}

const KANJI_FALLBACK_MEANINGS = {
    "万": "Mười ngàn",
    "豆": "Hạt đậu",
    "央": "Trung ương",
    "亡": "Mất, tử vong",
    "欠": "Thiếu, ngáp",
    "舌": "Cái lưỡi",
    "未": "Chưa",
    "平": "Bằng phẳng, hòa bình",
    "米": "Hạt gạo / Mét",
    "王": "Vua",
    "具": "Dụng cụ",
    "丁": "Đinh, khu phố",
    "免": "Miễn trừ"
};

let _cachedUnifiedKanjiCatalog = null;

/**
 * Tổng hợp danh mục Kanji N5 & N4 thống nhất (đã khử trùng giữa Trang 0 và Trang 1~9),
 * kèm đầy đủ nhãn, cấp độ, danh sách trang và tag bộ chữ.
 */
function buildUnifiedKanjiCatalog(forceRebuild = false) {
    if (_cachedUnifiedKanjiCatalog && !forceRebuild) {
        return _cachedUnifiedKanjiCatalog;
    }
    const byChar = new Map();

    const registerPage = (pageCfg, level) => {
        const data = pageCfg && pageCfg.getData ? pageCfg.getData() : null;
        if (!data) return;
        for (const [labelKey, kanjiChar] of Object.entries(data)) {
            const tags = KANJI_CHARACTER_TAGS[kanjiChar] || { primaryRadical: '', radicals: [] };
            const parsed = parseKanjiLabel(labelKey);
            const fallbackMeaning = KANJI_FALLBACK_MEANINGS[kanjiChar] || '';
            const resolvedMeaning = parsed.meaning || fallbackMeaning;
            const resolvedLabel = parsed.meaning
                ? labelKey
                : (fallbackMeaning ? `${parsed.hanViet} (${fallbackMeaning})` : labelKey);
            const isRadicalOnly = /^(BỘ |2 CHẤM|3 CHẤM|4 CHẤM|HAI CHẤM|NHÂN NÓN|NHI \()/i.test(labelKey);

            if (!byChar.has(kanjiChar)) {
                byChar.set(kanjiChar, {
                    char: kanjiChar,
                    label: resolvedLabel,
                    hanViet: parsed.hanViet,
                    meaning: resolvedMeaning,
                    level: level,
                    levels: [level],
                    pages: [{ id: pageCfg.id, shortName: pageCfg.shortName, title: pageCfg.title, level }],
                    primaryRadical: tags.primaryRadical,
                    radicals: Array.isArray(tags.radicals) ? tags.radicals.slice() : [],
                    isRadicalOnly
                });
            } else {
                const existing = byChar.get(kanjiChar);
                existing.pages.push({ id: pageCfg.id, shortName: pageCfg.shortName, title: pageCfg.title, level });
                if (!existing.levels.includes(level)) {
                    existing.levels.push(level);
                }
                // Ưu tiên nhãn đầy đủ có nghĩa trong ngoặc (từ Trang 1~9 / HT800 thay cho Trang 0)
                if (parsed.meaning && (!existing.meaning || existing.pages[0].id === 'kanji0')) {
                    existing.label = labelKey;
                    existing.hanViet = parsed.hanViet;
                    existing.meaning = parsed.meaning;
                }
                if (level === 'N5') {
                    existing.level = 'N5';
                }
            }
        }
    };

    if (typeof KANJI_PAGES_CONFIG !== 'undefined') {
        KANJI_PAGES_CONFIG.forEach(p => registerPage(p, 'N5'));
    }
    if (typeof KANJI_800_PAGES_CONFIG !== 'undefined') {
        KANJI_800_PAGES_CONFIG.forEach(p => registerPage(p, 'N4'));
    }

    _cachedUnifiedKanjiCatalog = Array.from(byChar.values());
    return _cachedUnifiedKanjiCatalog;
}

function getUnifiedKanjiCatalog() {
    return buildUnifiedKanjiCatalog(false);
}

/**
 * Lấy danh sách Kanji thuộc một Bộ chữ cụ thể
 * @param {string} radicalName - Tên chuẩn của bộ (VD: "Nhân đứng (亻)")
 * @param {object} opts - { includeComponents: true, level: 'all' | 'N5' | 'N4', includeRadicalEntry: true }
 */
function getKanjiByRadical(radicalName, opts = {}) {
    const {
        includeComponents = true,
        level = 'all',
        includeRadicalEntry = true
    } = opts;

    const catalog = getUnifiedKanjiCatalog();
    return catalog.filter(item => {
        if (!includeRadicalEntry && item.isRadicalOnly) return false;
        if (level !== 'all' && !item.levels.includes(level)) return false;
        if (includeComponents) {
            return item.radicals.includes(radicalName);
        }
        return item.primaryRadical === radicalName;
    });
}

/**
 * Thống kê danh sách chữ & số lượng N5/N4 cho tất cả các bộ trong một lượt duyệt
 */
function getRadicalItemsMap(opts = {}) {
    const {
        includeComponents = true,
        level = 'all',
        includeRadicalEntry = true
    } = opts;

    const map = new Map();
    KANJI_RADICALS_CONFIG.forEach(r => {
        map.set(r.name, { radical: r, items: [], n5Count: 0, n4Count: 0 });
    });

    const catalog = getUnifiedKanjiCatalog();
    catalog.forEach(item => {
        if (!includeRadicalEntry && item.isRadicalOnly) return;
        if (level !== 'all' && !item.levels.includes(level)) return;

        const targetTags = includeComponents ? item.radicals : [item.primaryRadical];
        targetTags.forEach(tag => {
            const bucket = map.get(tag);
            if (!bucket) return;
            bucket.items.push(item);
            if (item.levels.includes('N5')) bucket.n5Count++;
            if (item.levels.includes('N4') && !item.levels.includes('N5')) bucket.n4Count++;
        });
    });

    return map;
}


// ==========================================================================
// MẠNG LIÊN KẾT THÀNH PHẦN & HÁN TỰ TƯƠNG ĐỒNG (CHO CHẾ ĐỘ HỌC TỪ ĐIỂN KANJI)
// ==========================================================================

const KANJI_RADICAL_VARIANT_FAMILIES = [
    ['Nhân (人)', 'Nhân đứng (亻)', 'Nhân nón (𠆢)'],
    ['Thủy (水)', '3 chấm Thủy (氵)'],
    ['Thủ (手)', 'Thủ gẩy (扌)'],
    ['Tâm (心)', 'Tâm đứng (忄)'],
    ['Đao (刀)', 'Đao đứng (刂)'],
    ['Hỏa (火)', '4 chấm Hỏa (灬)'],
    ['Nhục (肉/月)', 'Nguyệt (月)'],
    ['Y áo (衣/衤)'],
    ['Thị thần (示/礻)'],
    ['Khuyển (犬/犭)'],
    ['Trúc (竹/⺮)'],
    ['Ngưu (牛/牜)'],
    ['Thực (食/飠)'],
    ['Ấp (阝 phải)', 'Phụ (阝 trái)']
];

/**
 * Tìm tất cả tên Bộ thủ tương ứng với một chữ Hán (bao gồm cả biến thể đứng/nón/3 chấm)
 */
function getMatchingRadicalNamesForChar(kanjiChar) {
    if (!kanjiChar) return [];
    const directNames = new Set();

    KANJI_RADICALS_CONFIG.forEach(r => {
        if (r.char === kanjiChar) {
            directNames.add(r.name);
        } else {
            // Kiểm tra trường hợp tên bộ có dạng "Ngọc / Vương (玉/王)" hoặc "Mẫu (毋/母)"
            const parenMatch = r.name.match(/\(([^)]+)\)/);
            if (parenMatch) {
                const variants = parenMatch[1].split('/').map(s => s.trim().replace(/~/g, ''));
                if (variants.includes(kanjiChar)) {
                    directNames.add(r.name);
                }
            }
        }
    });

    // Mở rộng sang các biến thể cùng họ bộ thủ (VD: 水 -> Thủy (水) + 3 chấm Thủy (氵))
    const expanded = new Set(directNames);
    directNames.forEach(name => {
        KANJI_RADICAL_VARIANT_FAMILIES.forEach(family => {
            if (family.includes(name)) {
                family.forEach(v => {
                    if (KANJI_RADICAL_BY_NAME[v]) expanded.add(v);
                });
            }
        });
    });

    return Array.from(expanded);
}

/**
 * Kiểm tra xem một bộ thủ có phải nét đơn 1 nét chung chung (一, 丨, 丶, 丿, 乙, 亅) hay không.
 * Các nét 1 nét này xuất hiện trong quá nhiều chữ không hề giống nhau (VD: 夫 và 万 đều có 一),
 * nên không được dùng đơn lẻ để kết luận hai chữ Hán tương đồng.
 */
function isGenericOneStrokeRadical(radName) {
    if (!radName) return false;
    const rad = typeof KANJI_RADICAL_BY_NAME !== 'undefined' ? KANJI_RADICAL_BY_NAME[radName] : null;
    return !!(rad && rad.strokes <= 1);
}

/**
 * Tìm các chữ Hán liên quan tới một chữ Kanji (dùng cho chế độ học Kanji kiểu Từ điển):
 * - containedIn: các chữ Hán chứa chữ này như một thành phần cấu tạo (CJKVI-IDS + KRADFILE-U + Bộ thủ Đông Du)
 * - similar: các chữ Hán có nét tương đồng thị giác (hợp nhất 5 bộ dữ liệu mở: DaKanji CNN, WaniKani Niai Hiragino,
 *            Göttingen Optimal Transport, Lars Yencken Stroke Edit Distance & Keisei/Manual)
 */
function getRelatedKanjiForChar(kanjiChar) {
    const catalog = getUnifiedKanjiCatalog();
    const catalogByChar = new Map();
    catalog.forEach(it => {
        if (it && it.char) catalogByChar.set(it.char, it);
    });

    const selfItem = catalogByChar.get(kanjiChar) || null;
    const selfTags = KANJI_CHARACTER_TAGS[kanjiChar] || (selfItem ? { primaryRadical: selfItem.primaryRadical, radicals: selfItem.radicals } : null);
    const matchingRadicalNames = getMatchingRadicalNamesForChar(kanjiChar);
    const netEntry = (typeof KANJI_NETWORK_DATA !== 'undefined' && KANJI_NETWORK_DATA)
        ? KANJI_NETWORK_DATA[kanjiChar]
        : null;

    const containedMap = new Map();

    // 1A. Nguồn chính: CJKVI-IDS & EDRDG KRADFILE-U (từ kanji_network.js)
    if (netEntry && typeof netEntry.in === 'string' && netEntry.in.length > 0) {
        const chars = Array.from(netEntry.in);
        chars.forEach((ch, idx) => {
            if (ch === kanjiChar || containedMap.has(ch)) return;
            const item = catalogByChar.get(ch);
            if (!item || item.isRadicalOnly) return;
            containedMap.set(ch, {
                item,
                relationType: 'ids_component',
                score: 120 - Math.min(30, idx) + (item.level === 'N5' ? 6 : 0)
            });
        });
    }

    // 1B. Bổ sung các chữ cùng bộ thủ trong bộ tag Đông Du (nếu chữ này là bộ thủ hoặc biến thể bộ)
    if (matchingRadicalNames.length > 0) {
        const isOneStrokeSelf = matchingRadicalNames.every(isGenericOneStrokeRadical);
        if (!isOneStrokeSelf) {
            catalog.forEach(item => {
                if (item.char === kanjiChar || item.isRadicalOnly || containedMap.has(item.char)) return;
                const hasPrimary = matchingRadicalNames.includes(item.primaryRadical);
                const hasComponent = item.radicals.some(r => matchingRadicalNames.includes(r));
                if (hasPrimary || hasComponent) {
                    containedMap.set(item.char, {
                        item,
                        relationType: hasPrimary ? 'primary_component' : 'component',
                        score: (hasPrimary ? 95 : 78) + (item.level === 'N5' ? 5 : 0)
                    });
                }
            });
        }
    }

    const containedIn = Array.from(containedMap.values())
        .sort((a, b) => b.score - a.score)
        .slice(0, 28);

    // 2. Hán tự có nét tương đồng thị giác (ưu tiên dữ liệu đa mô hình từ kanji_network.js)
    const similarList = [];
    let isVisualEnsemble = false;

    if (netEntry && Array.isArray(netEntry.sim) && netEntry.sim.length > 0) {
        isVisualEnsemble = true;
        netEntry.sim.forEach(pair => {
            const ch = pair[0];
            const pct = Number(pair[1]) || 50;
            if (!ch || ch === kanjiChar) return;
            const item = catalogByChar.get(ch);
            if (!item || item.isRadicalOnly) return;
            // Tránh lặp nhẹ với mục "Chứa thành phần" nếu độ giống thị giác dưới 72%
            if (containedMap.has(ch) && pct < 72) return;
            similarList.push({
                item,
                similarityPct: pct,
                score: pct + (item.level === 'N5' ? 1 : 0)
            });
        });
    } else if (selfTags && Array.isArray(selfTags.radicals) && selfTags.radicals.length > 0) {
        // Fallback nếu chữ chưa nằm trong kanji_network.js
        const selfPrimary = selfTags.primaryRadical || '';
        const selfPrimaryIsGeneric = isGenericOneStrokeRadical(selfPrimary);
        const selfMeaningful = selfTags.radicals.filter(r => !isGenericOneStrokeRadical(r));
        const selfMeaningfulSet = new Set(selfMeaningful);

        catalog.forEach(item => {
            if (item.char === kanjiChar || item.isRadicalOnly || containedMap.has(item.char)) return;
            if (!item.radicals || item.radicals.length === 0) return;

            const itemMeaningful = item.radicals.filter(r => !isGenericOneStrokeRadical(r));
            const meaningfulShared = itemMeaningful.filter(r => selfMeaningfulSet.has(r));
            const samePrimary = !!(selfPrimary && item.primaryRadical === selfPrimary);

            if (!selfPrimaryIsGeneric) {
                if (!samePrimary && meaningfulShared.length < 2) return;
                if (meaningfulShared.length === 0) return;
            } else {
                if (!samePrimary) return;
                if (selfMeaningful.length > 0 && meaningfulShared.length === 0) return;
            }

            const unionMeaningful = new Set([...selfMeaningful, ...itemMeaningful]).size || 1;
            const jaccard = meaningfulShared.length / unionMeaningful;
            const pct = Math.min(92, Math.max(38, Math.round((samePrimary ? 38 : 0) + jaccard * 52)));
            similarList.push({
                item,
                similarityPct: pct,
                score: (samePrimary ? 100 : 0) + meaningfulShared.length * 32 + Math.round(jaccard * 30)
            });
        });
    }

    similarList.sort((a, b) => b.score - a.score);

    return {
        selfItem,
        selfTags,
        matchingRadicalNames,
        isVisualEnsemble,
        containedIn,
        similar: similarList.slice(0, 12)
    };
}

/**
 * Tìm danh sách từ vựng mẫu trong giáo trình có chứa chữ Hán chỉ định
 */
function getVocabExamplesForKanji(kanjiChar, limit = 6) {
    if (!kanjiChar) return [];
    const results = [];
    const seen = new Set();

    // Ưu tiên kho 612 từ vựng Kanji Đông Du (có đủ chữ Hán, Hiragana, Hán-Việt, nghĩa)
    if (typeof KANJI_LESSONS_CONFIG !== 'undefined') {
        for (const lesson of KANJI_LESSONS_CONFIG) {
            const data = lesson.getData ? lesson.getData() : null;
            if (!data) continue;
            for (const [word, hira] of Object.entries(data)) {
                if (!word.includes(kanjiChar) || seen.has(word)) continue;
                seen.add(word);
                const meta = typeof KANJI_LESSON_META !== 'undefined' ? KANJI_LESSON_META[word] : null;
                results.push({
                    word,
                    reading: hira,
                    hanViet: meta ? meta.hanViet : '',
                    meaning: meta ? meta.nghia : '',
                    source: lesson.shortName
                });
                if (results.length >= limit) return results;
            }
        }
    }

    // Bổ sung từ Tha động từ nếu chưa đủ
    if (results.length < limit && typeof vocabThaDongTu !== 'undefined' && vocabThaDongTu) {
        for (const [vn, jp] of Object.entries(vocabThaDongTu)) {
            if (!jp.includes(kanjiChar) || seen.has(jp)) continue;
            seen.add(jp);
            results.push({
                word: jp,
                reading: jp,
                hanViet: '',
                meaning: vn,
                source: 'Tha động từ'
            });
            if (results.length >= limit) return results;
        }
    }

    return results;
}
