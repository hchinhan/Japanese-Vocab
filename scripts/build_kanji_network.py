#!/usr/bin/env python3
"""
scripts/build_kanji_network.py

Xây dựng dữ liệu mạng liên kết thành phần & Hán tự tương đồng thị giác 100% offline
cho toàn bộ chữ Kanji N5 & N4 của Japanese-Vocab từ các nguồn dữ liệu mở trên GitHub:
  1. CJKVI-IDS (cjkvi/cjkvi-ids)                — Phân tách cây cấu trúc hình học IDS
  2. EDRDG KRADFILE-U (jmettraux/kensaku)       — Bảng thành phần trực quan chuẩn Jisho
  3. DaKanji CNN Visual Similarity (dariyooo)   — Độ tương đồng thị giác CNN đa font
  4. WaniKani Niai Hiragino + Stroke Edit + Keisei + Manual (mwil/wanikani-userscripts)
  5. Göttingen kanjistat Optimal Transport (lennart-finke/kanjidist-visualiser)

Đầu ra: js/data/kanji_network.js (nhỏ gọn, tải tức thì, 100% offline).
"""

import glob
import json
import os
import re
import urllib.request
import zipfile
from collections import defaultdict

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(ROOT_DIR, "js", "data")
OUTPUT_JS = os.path.join(DATA_DIR, "kanji_network.js")

DEFAULT_CACHE = os.path.join(
    os.environ.get("KANJI_SOURCES_CACHE", ""),
) or r"C:\Users\ACER\.gemini\antigravity-cli\brain\8186a53d-b4fe-4579-9c37-58bca7b00402\scratch\kanji_sources"

SOURCES = {
    "ids.txt": "https://raw.githubusercontent.com/cjkvi/cjkvi-ids/master/ids.txt",
    "kradfile-u": "https://raw.githubusercontent.com/jmettraux/kensaku/master/data/kradfile-u",
    "wk_niai_hira.json": "https://raw.githubusercontent.com/mwil/wanikani-userscripts/master/wanikani-similar-kanji/db/wk_niai_HiraKakuStdN-W8.json",
    "stroke_edit_dist.json": "https://raw.githubusercontent.com/mwil/wanikani-userscripts/master/wanikani-similar-kanji/db/stroke_edit_dist.json",
    "from_keisei.json": "https://raw.githubusercontent.com/mwil/wanikani-userscripts/master/wanikani-similar-kanji/db/from_keisei.json",
    "manual.json": "https://raw.githubusercontent.com/mwil/wanikani-userscripts/master/wanikani-similar-kanji/db/manual.json",
    "dkanjistat.json": "https://raw.githubusercontent.com/lennart-finke/kanjidist-visualiser/master/data/dkanjistat.json",
    "lookalike_pairs.toml": "https://raw.githubusercontent.com/dariyooo/kanji-visual-similarity-yomitan/main/kanji_visual_similarity/lookalike_pairs.toml",
    "yomitan_sim.zip": "https://github.com/dariyooo/kanji-visual-similarity-yomitan/releases/download/2026-11-01/kanji-visual-similarity-yomitan.zip",
}

# Các ký tự mô tả cấu trúc IDS (Ideographic Description Characters U+2FF0..U+2FFF)
IDC_CHARS = set("⿰⿱⿲⿳⿴⿵⿶⿷⿸⿹⿺⿻")

# Nét 1 nét chung chung — không tự tạo quan hệ "chứa thành phần" tràn lan trừ khi là bộ chính
ONE_STROKE_CHARS = set("一丨丶丿乙亅ノ｜丶乙")

# Ký tự chỉ là dạng biến thể bộ thủ (không phải chữ Hán độc lập để gợi ý "dễ nhầm")
RADICAL_FORM_ONLY = set("亻氵扌忄刂灬⺮艹衤礻犭牜飠辶⻌阝𠆢疒罒耂癶廴彡彳广宀冖冂勹匚匸厂厶卩⺷覀廾弋殳毋")

# Ánh xạ biến thể bộ thủ <-> chữ Hán gốc (dùng để tìm "Chữ chứa thành phần")
VARIANT_FAMILIES = [
    {"人", "亻", "𠆢"},
    {"水", "氵", "氺"},
    {"手", "扌"},
    {"心", "忄", "⺗"},
    {"刀", "刂"},
    {"火", "灬"},
    {"竹", "⺮"},
    {"艸", "艹", "艾"},
    {"衣", "衤"},
    {"示", "礻"},
    {"犬", "犭"},
    {"牛", "牜"},
    {"食", "飠", "𩙿"},
    {"辵", "辶", "⻌"},
    {"肉", "月"},
    {"老", "耂"},
    {"网", "罒"},
    {"羊", "⺷"},
    {"西", "覀"},
    {"毋", "母"},
    {"齊", "斉"},
    {"龍", "竜"},
    {"龜", "亀"},
    {"疋", "⺪"},
    {"聿", "肀", "⺻"},
    {"爿", "丬"},
    {"无", "旡"},
]

# KRADFILE-U sử dụng 1 số chữ đại diện cho bộ thủ biến thể -> ánh xạ ngược về chuẩn
KRAD_PROXY_TO_CANONICAL = {
    "化": "亻",
    "汁": "氵",
    "扎": "扌",
    "忙": "忄",
    "刈": "刂",
    "杰": "灬",
    "艾": "艹",
    "礼": "礻",
    "初": "衤",
    "犯": "犭",
    "込": "辶",
    "個": "⺮",
    "買": "罒",
    "邦": "阝",
    "阡": "阝",
    "并": "丷",
    "尚": "⺌",
    "老": "耂",
    "禹": "禸",
    "ノ": "丿",
    "｜": "丨",
}


def ensure_sources(cache_dir):
    os.makedirs(cache_dir, exist_ok=True)
    for fname, url in SOURCES.items():
        dst = os.path.join(cache_dir, fname)
        if os.path.exists(dst) and os.path.getsize(dst) > 0:
            continue
        req = urllib.request.Request(url, headers={"User-Agent": "JapaneseVocabBuilder/1.0"})
        with urllib.request.urlopen(req, timeout=30) as resp:
            data = resp.read()
        with open(dst, "wb") as f:
            f.write(data)
        print(f"[DL] {fname} ({len(data):,} bytes)")


def load_app_kanji_catalog():
    """Thu thập toàn bộ chữ Kanji N5, N4 và bộ thủ có trong ứng dụng."""
    n5_chars = set()
    n4_chars = set()

    for f in sorted(glob.glob(os.path.join(DATA_DIR, "kanji[0-9].js"))):
        txt = open(f, encoding="utf-8").read()
        for _, ch in re.findall(r'"([^"]+)"\s*:\s*"([^"]+)"', txt):
            ch = ch.strip()
            if len(ch) == 1:
                n5_chars.add(ch)

    for f in sorted(glob.glob(os.path.join(DATA_DIR, "kanji800_*.js"))):
        txt = open(f, encoding="utf-8").read()
        for _, ch in re.findall(r'"([^"]+)"\s*:\s*"([^"]+)"', txt):
            ch = ch.strip()
            if len(ch) == 1:
                n4_chars.add(ch)

    rad_txt = open(os.path.join(DATA_DIR, "kanji_radicals.js"), encoding="utf-8").read()
    m_rad = re.search(r"const KANJI_RADICALS_CONFIG\s*=\s*(\[[\s\S]*?\n\]);", rad_txt)
    rad_list = json.loads(m_rad.group(1))
    rad_chars = {r["char"] for r in rad_list if len(r["char"]) == 1}

    m_tags = re.search(r"const KANJI_CHARACTER_TAGS\s*=\s*(\{[\s\S]*?\n\});", rad_txt)
    char_tags = json.loads(m_tags.group(1))

    page_chars = n5_chars | n4_chars
    all_chars = page_chars | rad_chars
    return {
        "n5": n5_chars,
        "n4": n4_chars,
        "page_chars": page_chars,
        "rad_chars": rad_chars,
        "all_chars": all_chars,
        "char_tags": char_tags,
    }


def parse_ids_file(path):
    """Đọc cjkvi/cjkvi-ids ids.txt, ưu tiên biến thể Nhật [J] nếu có."""
    raw_ids = {}
    with open(path, encoding="utf-8") as f:
        for line in f:
            if not line or line.startswith("#"):
                continue
            parts = line.rstrip("\n").split("\t")
            if len(parts) < 3:
                continue
            ch = parts[1].strip()
            if len(ch) != 1:
                continue
            variants = parts[2:]
            chosen = None
            for v in variants:
                if "[J" in v or "J]" in v:
                    chosen = re.sub(r"\[[^\]]*\]", "", v).strip()
                    break
            if not chosen:
                chosen = re.sub(r"\[[^\]]*\]", "", variants[0]).strip()
            # Bỏ các chuỗi mô tả dạng &CDP-xxxx;
            chosen_clean = re.sub(r"&[^;]+;", "", chosen)
            raw_ids[ch] = chosen_clean
    return raw_ids


def extract_direct_ids_parts(ids_str):
    if not ids_str:
        return []
    return [c for c in ids_str if c not in IDC_CHARS and not c.isspace()]


def get_recursive_ids_parts(ch, ids_map, depth=0, seen=None):
    if seen is None:
        seen = set()
    if depth > 6 or ch in seen:
        return set()
    seen.add(ch)
    ids_str = ids_map.get(ch, "")
    if not ids_str or ids_str == ch:
        return set()
    direct = extract_direct_ids_parts(ids_str)
    result = set(direct)
    for part in direct:
        if part != ch:
            result |= get_recursive_ids_parts(part, ids_map, depth + 1, seen)
    return result


def parse_kradfile_u(path):
    krad = {}
    with open(path, encoding="utf-8") as f:
        for line in f:
            if not line or line.startswith("#") or ":" not in line:
                continue
            k, rhs = line.split(":", 1)
            k = k.strip()
            parts = []
            for p in rhs.strip().split():
                parts.append(KRAD_PROXY_TO_CANONICAL.get(p, p))
            krad[k] = parts
    return krad


def parse_lookalike_pairs_toml(path):
    """Đọc danh sách cặp chữ dễ nhầm được tuyển chọn thủ công từ dariyooo."""
    pairs = set()
    with open(path, encoding="utf-8") as f:
        for line in f:
            line = line.split("#", 1)[0].strip()
            for m in re.finditer(r'\[\s*"([^"]+)"\s*,\s*"([^"]+)"\s*\]', line):
                a, b = m.group(1).strip(), m.group(2).strip()
                if len(a) == 1 and len(b) == 1 and a != b:
                    pairs.add((a, b))
                    pairs.add((b, a))
    return pairs


def expand_variant_set(ch):
    out = {ch}
    for fam in VARIANT_FAMILIES:
        if ch in fam:
            out |= fam
    return out


def build_network(cache_dir):
    ensure_sources(cache_dir)
    cat = load_app_kanji_catalog()
    n5_chars = cat["n5"]
    page_chars = cat["page_chars"]
    all_chars = cat["all_chars"]
    learnable_kanji = page_chars - RADICAL_FORM_ONLY

    ids_map = parse_ids_file(os.path.join(cache_dir, "ids.txt"))
    krad_map = parse_kradfile_u(os.path.join(cache_dir, "kradfile-u"))
    hira_sim = json.load(open(os.path.join(cache_dir, "wk_niai_hira.json"), encoding="utf-8"))
    stroke_sim = json.load(open(os.path.join(cache_dir, "stroke_edit_dist.json"), encoding="utf-8"))
    keisei_sim = json.load(open(os.path.join(cache_dir, "from_keisei.json"), encoding="utf-8"))
    manual_sim = json.load(open(os.path.join(cache_dir, "manual.json"), encoding="utf-8"))
    dks_nearest = json.load(open(os.path.join(cache_dir, "dkanjistat.json"), encoding="utf-8"))["nearest"]
    lookalike_pairs = parse_lookalike_pairs_toml(os.path.join(cache_dir, "lookalike_pairs.toml"))

    cnn_sim = {}
    with zipfile.ZipFile(os.path.join(cache_dir, "yomitan_sim.zip")) as z:
        for row in json.loads(z.read("kanji_bank_1.json").decode("utf-8")):
            if row and len(row) >= 6 and isinstance(row[5], dict) and "similar" in row[5]:
                cnn_sim[row[0]] = row[5]["similar"].split()

    # Chuẩn hóa manual_sim thành đối xứng
    curated_pairs = set(lookalike_pairs)
    for k, lst in manual_sim.items():
        if len(k) != 1:
            continue
        for v in lst:
            if len(v) == 1 and v != k:
                curated_pairs.add((k, v))
                curated_pairs.add((v, k))

    # Chuẩn hóa keisei đối xứng nhẹ
    keisei_neighbors = defaultdict(set)
    for k, lst in keisei_sim.items():
        if len(k) != 1:
            continue
        for v in lst:
            if len(v) == 1 and v != k:
                keisei_neighbors[k].add(v)
                keisei_neighbors[v].add(k)

    # 1. Tính trực tiếp tập thành phần IDS & KRADFILE-U cho từng chữ Kanji trong app
    direct_ids = {}
    recursive_ids = {}
    krad_clean = {}

    for ch in all_chars:
        d_parts = [p for p in extract_direct_ids_parts(ids_map.get(ch, "")) if p != ch]
        r_parts = get_recursive_ids_parts(ch, ids_map)
        r_parts.discard(ch)
        k_parts = [p for p in krad_map.get(ch, []) if p != ch]

        direct_ids[ch] = d_parts
        recursive_ids[ch] = r_parts
        krad_clean[ch] = k_parts

    # 2. Xây dựng ánh xạ "containedIn" (chữ Hán nào chứa `ch` như một thành phần cấu tạo thật)
    contained_map = {}
    for ch in sorted(all_chars):
        if ch in ONE_STROKE_CHARS:
            # Không tự động gắn hàng trăm chữ chứa 1 nét đơn 一/丿/丶
            contained_map[ch] = ""
            continue

        variants = expand_variant_set(ch)
        hits = []
        for target in learnable_kanji:
            if target == ch or target in variants:
                continue
            is_direct = any(v in direct_ids[target] for v in variants)
            is_rec = any(v in recursive_ids[target] for v in variants)
            is_krad = any(v in krad_clean[target] for v in variants)

            if is_direct or is_rec or is_krad:
                # Ưu tiên: thành phần trực tiếp IDS > IDS đệ quy > KRADFILE-U, cộng nhẹ ưu tiên N5
                score = (100 if is_direct else 0) + (60 if is_rec else 0) + (35 if is_krad else 0) + (8 if target in n5_chars else 0)
                hits.append((score, target))

        hits.sort(key=lambda x: (-x[0], x[1]))
        contained_map[ch] = "".join(t for _, t in hits)

    # 3. Xây dựng ánh xạ "sim" (Hán tự có nét tương đồng thị giác — hợp nhất 5 mô hình mở + tuyển chọn)
    # Chuyển đổi nhanh cho lookup O(1)
    hira_lookup = {}
    for k, arr in hira_sim.items():
        if isinstance(arr, list):
            hira_lookup[k] = {x["kan"]: float(x["score"]) for x in arr if isinstance(x, dict) and "kan" in x}

    stroke_lookup = {}
    for k, arr in stroke_sim.items():
        if isinstance(arr, list):
            stroke_lookup[k] = {x["kan"]: float(x["score"]) for x in arr if isinstance(x, dict) and "kan" in x}

    cnn_lookup = {}
    for k, lst in cnn_sim.items():
        # Rank-decay: vị trí #0 -> 0.94, #1 -> 0.86, ..., #9 -> 0.42
        cnn_lookup[k] = {cand: max(0.38, 0.94 - idx * 0.058) for idx, cand in enumerate(lst[:12])}

    dks_lookup = {}
    for k, dct in dks_nearest.items():
        if isinstance(dct, dict):
            # Distance d (0 = giống hệt, ~0.55 = xa) -> similarity [0..1]
            dks_lookup[k] = {cand: max(0.0, 1.0 - float(d) * 1.45) for cand, d in dct.items() if float(d) <= 0.56}

    similar_map = {}

    for ch in sorted(all_chars):
        if ch in RADICAL_FORM_ONLY:
            similar_map[ch] = []
            continue

        # Tập ứng viên trong phạm vi chữ Kanji N5–N4 của app
        candidates = set()
        for src in (cnn_lookup, hira_lookup, stroke_lookup, dks_lookup):
            candidates |= (set(src.get(ch, {}).keys()) & learnable_kanji)
        candidates |= (keisei_neighbors.get(ch, set()) & learnable_kanji)
        for a, b in curated_pairs:
            if a == ch and b in learnable_kanji:
                candidates.add(b)
        candidates.discard(ch)

        # Kiểm tra thêm quan hệ ngược (nếu B coi A rất giống thì A cũng nên xét B để tăng độ bao phủ)
        for other in learnable_kanji:
            if other == ch or other in candidates:
                continue
            if ch in cnn_lookup.get(other, {}) or ch in hira_lookup.get(other, {}):
                candidates.add(other)

        scored = []
        self_meaningful_ids = {p for p in (recursive_ids[ch] | set(krad_clean[ch])) if p not in ONE_STROKE_CHARS}

        for cand in candidates:
            # Lấy điểm đối xứng max(A->B, 0.9*B->A) cho mỗi mô hình thị giác
            s_cnn = max(cnn_lookup.get(ch, {}).get(cand, 0.0), cnn_lookup.get(cand, {}).get(ch, 0.0) * 0.92)
            s_hira = max(hira_lookup.get(ch, {}).get(cand, 0.0), hira_lookup.get(cand, {}).get(ch, 0.0) * 0.92)
            s_dks = max(dks_lookup.get(ch, {}).get(cand, 0.0), dks_lookup.get(cand, {}).get(ch, 0.0) * 0.92)
            s_stroke = max(stroke_lookup.get(ch, {}).get(cand, 0.0), stroke_lookup.get(cand, {}).get(ch, 0.0) * 0.92)
            is_keisei = cand in keisei_neighbors.get(ch, set())
            is_curated = (ch, cand) in curated_pairs

            # Đếm số mô hình độc lập đồng thuận
            votes = 0
            if s_cnn >= 0.45:
                votes += 1
            if s_hira >= 0.40:
                votes += 1
            if s_dks >= 0.34:
                votes += 1
            if s_stroke >= 0.50:
                votes += 1
            if is_keisei:
                votes += 1

            # Cổng chống nhiễu: yêu cầu >= 2 mô hình đồng thuận, HOẶC nằm trong cặp tuyển chọn, HOẶC 1 mô hình thị giác rất mạnh
            strong_single_vision = (s_cnn >= 0.80) or (s_hira >= 0.65) or (s_dks >= 0.65)
            if not is_curated and votes < 2 and not strong_single_vision:
                continue

            # Điểm hợp nhất có trọng số
            weighted_sum = (
                s_cnn * 0.34
                + s_hira * 0.28
                + s_dks * 0.20
                + s_stroke * 0.14
                + (0.14 if is_keisei else 0.0)
                + (0.24 if is_curated else 0.0)
            )

            # Thưởng nhẹ nếu có trùng thành phần >= 2 nét (kèm ít nhất 1 mô hình thị giác đồng ý)
            cand_meaningful_ids = {p for p in (recursive_ids[cand] | set(krad_clean[cand])) if p not in ONE_STROKE_CHARS}
            shared_meaningful = self_meaningful_ids & cand_meaningful_ids
            if shared_meaningful and (s_cnn > 0 or s_hira > 0 or s_dks > 0):
                weighted_sum += 0.06

            # Thưởng đồng thuận đa mô hình
            if votes >= 3:
                weighted_sum += 0.08
            elif votes >= 4:
                weighted_sum += 0.12

            # Chặn ngưỡng cuối cùng để loại bỏ các cặp mờ nhạt
            if weighted_sum < 0.26 and not is_curated:
                continue

            # Quy đổi về phần trăm trực quan [36..96]
            pct = int(round(min(96, max(36, 26 + weighted_sum * 74))))
            scored.append((weighted_sum, pct, cand))

        scored.sort(key=lambda x: (-x[0], x[2]))
        similar_map[ch] = [[cand, pct] for _, pct, cand in scored[:12]]

    # 4. Đóng gói dữ liệu gọn nhẹ cho js/data/kanji_network.js
    # Chỉ lưu cho các ký tự có ít nhất 1 trong 3 trường (c, in, sim)
    network = {}
    for ch in sorted(all_chars):
        comps = [p for p in krad_clean.get(ch, []) if p not in ONE_STROKE_CHARS][:8]
        in_str = contained_map.get(ch, "")
        sim_arr = similar_map.get(ch, [])
        entry = {}
        if comps:
            entry["c"] = "".join(comps)
        if in_str:
            entry["in"] = in_str
        if sim_arr:
            entry["sim"] = sim_arr
        if entry:
            network[ch] = entry

    meta = {
        "totalChars": len(network),
        "n5Count": len(n5_chars),
        "n4Count": len(cat["n4"]),
        "sources": [
            "CJKVI-IDS (cjkvi/cjkvi-ids)",
            "EDRDG KRADFILE-U (jmettraux/kensaku)",
            "DaKanji CNN Visual Similarity (dariyooo/kanji-visual-similarity-yomitan)",
            "WaniKani Niai Hiragino + Lars Yencken Stroke Edit + Keisei + Manual (mwil/wanikani-userscripts)",
            "University of Goettingen kanjistat Optimal Transport (lennart-finke/kanjidist-visualiser)",
        ],
    }

    js_content = (
        "/**\n"
        " * File: js/data/kanji_network.js\n"
        " * Dữ liệu mạng thành phần & Hán tự tương đồng thị giác 100% offline cho Kanji N5 & N4.\n"
        " * Tự động sinh bởi scripts/build_kanji_network.py từ 5 bộ dữ liệu mở chuẩn trên GitHub:\n"
        " *   - CJKVI-IDS (cjkvi/cjkvi-ids)\n"
        " *   - EDRDG KRADFILE-U (jmettraux/kensaku)\n"
        " *   - DaKanji CNN Visual Similarity (dariyooo/kanji-visual-similarity-yomitan)\n"
        " *   - WaniKani Niai Hiragino + Lars Yencken Stroke Edit + Keisei + Manual (mwil/wanikani-userscripts)\n"
        " *   - Goettingen kanjistat Optimal Transport (lennart-finke/kanjidist-visualiser)\n"
        " *\n"
        " * Cấu trúc mỗi mục KANJI_NETWORK_DATA[char]:\n"
        " *   - c   : Chuỗi các thành phần cấu tạo (KRADFILE-U)\n"
        " *   - in  : Chuỗi các chữ Kanji N5–N4 chứa ký tự này như thành phần cấu tạo (IDS + KRADFILE-U)\n"
        " *   - sim : Mảng [[char, similarityPct], ...] Hán tự dễ nhầm / nét tương đồng thị giác\n"
        " */\n\n"
        f"const KANJI_NETWORK_META = {json.dumps(meta, ensure_ascii=False, indent=2)};\n\n"
        f"const KANJI_NETWORK_DATA = {json.dumps(network, ensure_ascii=False, separators=(',', ':'))};\n"
    )

    with open(OUTPUT_JS, "w", encoding="utf-8") as f:
        f.write(js_content)

    print(f"Generated {OUTPUT_JS}: {os.path.getsize(OUTPUT_JS):,} bytes | {len(network)} entries")

    # In mẫu kiểm tra trực quan
    print("\n=== SAMPLE INSPECTIONS ===")
    for ch in ["夫", "力", "未", "末", "寺", "待", "休", "体", "日", "目", "土", "士", "牛", "午", "右", "石", "万", "青"]:
        e = network.get(ch, {})
        sim_preview = ", ".join(f"{c}({p}%)" for c, p in e.get("sim", [])[:8])
        print(f"  {ch} | in=[{e.get('in', '')[:14]}] | sim=[{sim_preview}]")


if __name__ == "__main__":
    build_network(DEFAULT_CACHE)
