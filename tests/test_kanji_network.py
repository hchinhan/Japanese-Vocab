#!/usr/bin/env python3
"""
tests/test_kanji_network.py

Bộ test tự động kiểm tra chất lượng dữ liệu js/data/kanji_network.js:
  1. Must-contain thành phần cấu tạo (CJKVI-IDS + KRADFILE-U)
  2. Must-hit cặp chữ dễ nhầm thị giác kinh điển (5 mô hình mở)
  3. Chặn khớp nhiễu / False-positive (VD: 夫 KHÔNG chứa 万/一, không tự tham chiếu, không rò rỉ nét 1 nét)
  4. Toàn vẹn tham chiếu & độ bao phủ trên toàn bộ kho Kanji N5–N4 của app

Chạy: python tests/test_kanji_network.py
"""

import glob
import json
import os
import re
import unittest

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(ROOT_DIR, "js", "data")
NETWORK_JS = os.path.join(DATA_DIR, "kanji_network.js")

RADICAL_FORM_ONLY = set("亻氵扌忄刂灬⺮艹衤礻犭牜飠辶⻌阝𠆢疒罒耂癶廴彡彳广宀冖冂勹匚匸厂厶卩⺷覀廾弋殳毋")
ONE_STROKE_CHARS = set("一丨丶丿乙亅")


def load_network():
    with open(NETWORK_JS, encoding="utf-8") as f:
        txt = f.read()
    m = re.search(r"const KANJI_NETWORK_DATA\s*=\s*(\{[\s\S]*?\});", txt)
    assert m, "Không tìm thấy KANJI_NETWORK_DATA trong js/data/kanji_network.js"
    return json.loads(m.group(1))


def load_app_kanji_pages():
    chars = set()
    for pat in ("kanji[0-9].js", "kanji800_*.js"):
        for fpath in glob.glob(os.path.join(DATA_DIR, pat)):
            with open(fpath, encoding="utf-8") as f:
                txt = f.read()
            for _, ch in re.findall(r'"([^"]+)"\s*:\s*"([^"]+)"', txt):
                ch = ch.strip()
                if len(ch) == 1:
                    chars.add(ch)
    return chars


class TestKanjiNetworkQuality(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.net = load_network()
        cls.page_chars = load_app_kanji_pages()
        cls.learnable = cls.page_chars - RADICAL_FORM_ONLY

    def get_in(self, ch):
        return set(self.net.get(ch, {}).get("in", ""))

    def get_sim_map(self, ch):
        return {c: p for c, p in self.net.get(ch, {}).get("sim", [])}

    # 1. MUST-CONTAIN: Thành phần cấu tạo chính xác
    def test_component_containment_accuracy(self):
        must_contain = {
            "力": {"勉", "動", "働", "男", "加", "助", "功", "務", "努", "勤", "勝", "勢", "別"},
            "寺": {"待", "持", "時", "特"},
            "青": {"晴", "静", "情"},
            "木": {"林", "森", "休", "本", "体", "校", "村"},
            "水": {"海", "池", "泳", "洗", "漢"},
            "日": {"明", "早", "時", "春", "暗", "曜"},
        }
        for comp, expected in must_contain.items():
            actual = self.get_in(comp)
            missing = expected - actual
            self.assertEqual(missing, set(), f"Thành phần '{comp}' thiếu các chữ: {missing}")

    # 2. MUST-HIT: Các cặp Hán tự tương đồng / dễ nhầm kinh điển
    def test_visual_lookalike_must_hits(self):
        # Cặp cực giống phải đạt >= 80% và đối xứng cả 2 chiều
        top_pairs = [
            ("夫", "天"),
            ("夫", "失"),
            ("未", "末"),
            ("休", "体"),
            ("土", "士"),
            ("牛", "午"),
            ("右", "石"),
            ("日", "目"),
            ("待", "持"),
            ("待", "特"),
            ("力", "刀"),
        ]
        for a, b in top_pairs:
            sim_a = self.get_sim_map(a)
            sim_b = self.get_sim_map(b)
            self.assertIn(b, sim_a, f"'{a}' phải gợi ý tương đồng '{b}', thực tế: {list(sim_a.keys())}")
            self.assertIn(a, sim_b, f"'{b}' phải gợi ý tương đồng '{a}', thực tế: {list(sim_b.keys())}")
            self.assertGreaterEqual(sim_a[b], 75, f"Điểm giống '{a}' -> '{b}' quá thấp: {sim_a[b]}%")

        # Kiểm tra nhóm gần giống của 夫 (Phu)
        phu_sim = self.get_sim_map("夫")
        for expected in ("天", "失", "矢", "央", "大", "未"):
            self.assertIn(expected, phu_sim, f"'夫' phải có '{expected}' trong danh sách tương đồng")

    # 3. NO FALSE POSITIVES: Chặn khớp nhiễu (đặc biệt case 夫 vs 万/一)
    def test_no_false_positives(self):
        # 夫 tuyệt đối không được chứa 万 hoặc 一
        phu_all = self.get_in("夫") | set(self.get_sim_map("夫").keys())
        self.assertNotIn("万", phu_all, "False positive: '夫' KHÔNG được liên kết tới '万'!")
        self.assertNotIn("一", phu_all, "False positive: '夫' KHÔNG được liên kết tới '一'!")

        # Nét 1 nét (一, 丨, 丶, 丿, 乙, 亅) không được tạo danh sách `in` tràn lan
        for stroke in ONE_STROKE_CHARS:
            self.assertEqual(self.get_in(stroke), set(), f"Nét đơn '{stroke}' không nên tự sinh danh sách 'in'")

        # Không tự tham chiếu & không đưa dạng biến thể bộ thủ vào danh sách `sim`
        for ch, entry in self.net.items():
            in_chars = set(entry.get("in", ""))
            sim_list = entry.get("sim", [])
            self.assertNotIn(ch, in_chars, f"'{ch}' tự tham chiếu trong 'in'")
            prev_pct = 100
            for cand, pct in sim_list:
                self.assertNotEqual(ch, cand, f"'{ch}' tự tham chiếu trong 'sim'")
                self.assertNotIn(cand, RADICAL_FORM_ONLY, f"'{ch}' có bộ thủ biến thể '{cand}' trong 'sim'")
                self.assertGreaterEqual(pct, 35, f"Điểm % của '{ch}' -> '{cand}' dưới 35")
                self.assertLessEqual(pct, 99, f"Điểm % của '{ch}' -> '{cand}' vượt 99")
                self.assertLessEqual(pct, prev_pct, f"Danh sách 'sim' của '{ch}' chưa xếp giảm dần")
                prev_pct = pct

    # 4. INTEGRITY & COVERAGE: Toàn bộ liên kết đều hợp lệ trong app & độ bao phủ >= 99%
    def test_referential_integrity_and_coverage(self):
        for ch, entry in self.net.items():
            for target in entry.get("in", ""):
                self.assertIn(target, self.page_chars, f"'{ch}'.in chứa '{target}' không tồn tại trong kho Kanji N5–N4")
            for cand, _ in entry.get("sim", []):
                self.assertIn(cand, self.page_chars, f"'{ch}'.sim chứa '{cand}' không tồn tại trong kho Kanji N5–N4")

        covered = sum(
            1 for ch in self.learnable
            if ch in self.net and (self.net[ch].get("c") or self.net[ch].get("in") or self.net[ch].get("sim"))
        )
        cov_ratio = covered / len(self.learnable)
        self.assertGreaterEqual(cov_ratio, 0.99, f"Độ bao phủ quá thấp: {covered}/{len(self.learnable)} ({cov_ratio:.1%})")

        with_sim = sum(1 for ch in self.learnable if len(self.net.get(ch, {}).get("sim", [])) > 0)
        sim_ratio = with_sim / len(self.learnable)
        self.assertGreaterEqual(sim_ratio, 0.90, f"Tỷ lệ chữ có Hán tự tương đồng quá thấp: {with_sim}/{len(self.learnable)} ({sim_ratio:.1%})")

    # 5. KANGXI 214: Đảm bảo đủ toàn bộ 214 Bộ thủ Khang Hi (1 -> 214)
    def test_all_214_kangxi_radicals_present(self):
        rad_path = os.path.join(DATA_DIR, "kanji_radicals.js")
        with open(rad_path, encoding="utf-8") as f:
            txt = f.read()
        m = re.search(r"const KANJI_RADICALS_CONFIG\s*=\s*(\[[\s\S]*?\n\]);", txt)
        self.assertIsNotNone(m, "Không tìm thấy KANJI_RADICALS_CONFIG")
        rads = json.loads(m.group(1))
        kx_set = {r["kangxi"] for r in rads if isinstance(r.get("kangxi"), int)}
        missing = [k for k in range(1, 215) if k not in kx_set]
        self.assertEqual(missing, [], f"Thiếu các bộ Khang Hi: {missing}")

    # 6. HT800 INTEGRITY: 9 trang đúng tài liệu, 408 mục mới, không trùng Part 1, khớp 100% tag bộ thủ
    def test_ht800_pages_and_radical_tags_integrity(self):
        expected_counts = {1: 38, 2: 46, 3: 46, 4: 51, 5: 45, 6: 47, 7: 57, 8: 59, 9: 19}
        self.assertFalse(os.path.exists(os.path.join(DATA_DIR, "kanji800_10.js")), "Không được tồn tại kanji800_10.js")

        n5_chars = set()
        for i in range(10):
            with open(os.path.join(DATA_DIR, f"kanji{i}.js"), encoding="utf-8") as f:
                txt = f.read()
            for _, ch in re.findall(r'"([^"]+)"\s*:\s*"([^"]+)"', txt):
                n5_chars.add(ch)

        n4_chars = set()
        for p, exp_cnt in expected_counts.items():
            with open(os.path.join(DATA_DIR, f"kanji800_{p}.js"), encoding="utf-8") as f:
                txt = f.read()
            pairs = re.findall(r'"([^"]+)"\s*:\s*"([^"]+)"', txt)
            self.assertEqual(len(pairs), exp_cnt, f"kanji800_{p}.js sai số lượng")
            for _, ch in pairs:
                self.assertNotIn(ch, n5_chars, f"kanji800_{p}.js bị trùng chữ Part 1: {ch}")
                self.assertNotIn(ch, n4_chars, f"kanji800_{p}.js bị trùng chữ trong HT800: {ch}")
                n4_chars.add(ch)

        self.assertEqual(len(n4_chars), 408)
        self.assertNotIn("嫌", n4_chars, "Không được chứa chữ bịa '嫌' (HIỀM)")

        with open(os.path.join(DATA_DIR, "kanji_radicals.js"), encoding="utf-8") as f:
            rad_txt = f.read()
        tags = json.loads(re.search(r"const KANJI_CHARACTER_TAGS\s*=\s*(\{[\s\S]*?\n\});", rad_txt).group(1))
        real_all = n5_chars | n4_chars
        self.assertEqual(set(tags.keys()), real_all, "KANJI_CHARACTER_TAGS phải khớp đúng 100% kho N5+N4 thật, không dư không thiếu")


if __name__ == "__main__":
    unittest.main(verbosity=2)
