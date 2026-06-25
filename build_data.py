import pandas as pd
import json

# ==========================================
# 1. BƠM THÊM TAG CHUYÊN SÂU TỪ KINH NGHIỆM THỰC TẾ
# ==========================================
# (Script sẽ tự động gộp các tag này với tag trong Excel của bạn)
EXTRA_HERO_TAGS = {
    # Nhóm Băng càn / Mở giao tranh (Dive Tanks / Initiators)
    "cresht": ["dive_tank", "shield_heavy", "heavy_cc"],
    "skud": ["dive_tank", "burst_physical", "high_hp"],
    "maloch": ["dive_tank", "true_damage", "shield_heavy"],
    "toro": ["frontline_tank", "dmg_reduction", "heavy_cc"],
    "taara": ["frontline_tank", "high_regeneration", "mobile"],
    
    # Nhóm Bảo kê / Đứng ngoài (Peel / Enchanters)
    "lumburr": ["peel_tank", "heavy_cc", "shield_heavy", "dmg_reduction"],
    "zip": ["peel_tank", "invincible", "protector"],
    "helen": ["peel_tank", "high_regeneration"],
    "chaugnar": ["peel_tank", "cleanse"],
    
    # Nhóm Xạ thủ kém cơ động (Immobile Carries)
    "yorn": ["immobile_carry", "continuous_damage", "true_damage"],
    "telannas": ["immobile_carry", "continuous_damage", "poke"],
    "celica": ["immobile_carry", "aoe_burst", "shield_heavy"],
    
    # Nhóm Cấu rỉa tầm xa (Poke / Artillery)
    "elsu": ["poke", "continuous_damage", "invisible", "burst_physical"],
    "yue": ["poke", "burst_magic", "immobile_carry"],
    "iggy": ["poke", "continuous_damage", "mobile"],
    
    # Nhóm Sát thủ dồn dame (Burst Assassins)
    "kaine": ["assassin_burst", "invisible", "burst_physical"],
    "nakroth": ["assassin_burst", "mobile", "dive"],
    "zuka": ["assassin_burst", "mobile", "dive", "shield_heavy"],
    
    # Nhóm chủ lực cơ động (Mobile Carries)
    "hayate": ["mobile_carry", "true_damage", "mobile", "continuous_damage"],
    "violet": ["mobile_carry", "burst_physical", "mobile"],
}

# ==========================================
# 2. BỘ LUẬT KHẮC CHẾ ĐA CHIỀU (PROFESSIONAL COUNTER RULES)
# ==========================================
ADVANCED_COUNTER_RULES = [
    {
        "name": "Băng càn xé nát Chủ lực lù đù",
        "source_tags": ["dive_tank", "assassin_burst", "dive"],
        "target_tags": ["immobile_carry"],
        "exclude_target_tags": ["invincible", "peel_tank"], # Nếu có bảo kê cứng hoặc bất tử thì không bắt được
        "bonus": 7.0,
        "reason": "Băng thẳng vào tuyến sau, ép góc và tiêu diệt chủ lực kém cơ động."
    },
    {
        "name": "Cấu rỉa đùn đẩy Đỡ đòn",
        "source_tags": ["poke", "continuous_damage"],
        "target_tags": ["frontline_tank", "heavily_armored"],
        "exclude_target_tags": ["high_regeneration", "dive_tank"], # Tank có hồi máu mạnh hoặc lao vào nhanh sẽ không sợ poke
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
    },
    {
        "name": "Bảo kê chặn đứng Sát thủ",
        "source_tags": ["peel_tank", "protector"],
        "target_tags": ["assassin_burst", "dive"],
        "exclude_target_tags": ["true_damage"], 
        "bonus": 6.0,
        "reason": "Sở hữu công cụ bảo vệ tuyệt đối, phá vỡ nhịp lao vào dồn dame của địch."
    },
    {
        "name": "Giải CC phế Khống chế cứng",
        "source_tags": ["cleanse"],
        "target_tags": ["heavy_cc"],
        "exclude_target_tags": [],
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
    },
    {
        "name": "Sát thương chuẩn hủy diệt Giáp/Khiên",
        "source_tags": ["true_damage"],
        "target_tags": ["heavily_armored", "shield_heavy"],
        "exclude_target_tags": ["invincible"],
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
    },
    {
        "name": "Khống chế cứng trị Bay nhảy",
        "source_tags": ["heavy_cc"],
        "target_tags": ["mobile", "mobile_carry"],
        "exclude_target_tags": ["cleanse", "invincible"],
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
    }
]

# ==========================================
# 3. BỘ LUẬT COMBO ĐỒNG MINH (PROFESSIONAL SYNERGY RULES)
# ==========================================
ADVANCED_SYNERGY_RULES = [
    {
        "name": "Wombo Combo Diện Rộng",
        "source_tags": ["heavy_cc"],
        "target_tags": ["aoe_burst", "poke"],
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
    },
    {
        "name": "Nuôi Chủ lực kém cơ động",
        "source_tags": ["peel_tank", "protector"],
        "target_tags": ["immobile_carry"],
        "bonus": 6.0,
        "reason": "Bảo kê tận răng, tạo khoảng trống an toàn cho chủ lực đứng bắn."
    },
    {
        "name": "Đội hình Băng Càn (Dive Team)",
        "source_tags": ["dive_tank", "dive"],
        "target_tags": ["assassin_burst", "dive", "mobile_carry"],
        "bonus": 5.0,
        "reason": "Cùng nhau lao thẳng vào đội hình địch, gây náo loạn tuyến sau."
    }
]

def clean_rate(val):
    if pd.isna(val): return 50.0
    if isinstance(val, str): val = val.replace('%', '').strip()
    try: return float(val)
    except: return 50.0

def evaluate_rules(h1, h2, rules):
    """Hàm quét bộ luật logic đa điều kiện"""
    total_bonus = 0
    reasons = []
    
    for rule in rules:
        # 1. Kiểm tra Source Tags (Tướng 1 có tag phù hợp không)
        has_source_tag = any(t in h1['tags'] for t in rule['source_tags']) if rule.get('source_tags') else True
        
        # 2. Kiểm tra Target Tags (Tướng 2 có tag bị khắc chế/hỗ trợ không)
        has_target_tag = any(t in h2['tags'] for t in rule['target_tags']) if rule.get('target_tags') else True
        
        # 3. Kiểm tra Exclude Tags (Tướng 2 có tag miễn nhiễm không)
        has_exclude_tag = any(t in h2['tags'] for t in rule.get('exclude_target_tags', []))
        
        if has_source_tag and has_target_tag and not has_exclude_tag:
            total_bonus += rule['bonus']
            reasons.append(rule['reason'])
            
    return total_bonus, " | ".join(reasons)

def main():
    print("⏳ Đang nạp Dữ liệu & Xây dựng Ma trận Logic Đa Chiều...")
    df = pd.read_excel('Data_Analyst.xlsx', sheet_name=0)
    heroes_dict = {}
    
    # Nạp dữ liệu và Tag
    for _, row in df.iterrows():
        h_id = str(row['hero_id']).strip().lower()
        if h_id == 'nan' or not h_id: continue
        
        # Lấy tag từ Excel
        base_tags = [t.strip().lower() for t in str(row.get('tag', '')).split(',')] if not pd.isna(row.get('tag')) else []
        # Gộp thêm tag chuyên sâu từ Dictionary Python
        extra_tags = EXTRA_HERO_TAGS.get(h_id, [])
        combined_tags = list(set(base_tags + extra_tags))
        
        heroes_dict[h_id] = {
            "id": h_id, "name": str(row['hero_name']).strip(),
            "role": str(row['role']).strip(), "tier": str(row['tier']).strip(),
            "base_win_rate": clean_rate(row['win_rate']), "ban_rate": clean_rate(row['ban_rate']),
            "tags": combined_tags,
            "counters_me": [],
            "synergies": []
        }

    # Chạy Engine suy luận
    for h1_id, h1 in heroes_dict.items():
        for h2_id, h2 in heroes_dict.items():
            if h1_id == h2_id: continue
            
            # Tính Khắc Chế: Nếu H1 khắc H2 -> h2 ghi nhận h1 vào danh sách counters_me
            counter_bonus, counter_reason = evaluate_rules(h1, h2, ADVANCED_COUNTER_RULES)
            if counter_bonus > 0:
                h2['counters_me'].append({
                    "id": h1_id, "name": h1['name'], 
                    "bonus": counter_bonus, "reason": counter_reason
                })
                
            # Tính Hỗ Trợ: Nếu H1 hợp H2 -> h1 ghi nhận h2 vào danh sách synergies
            synergy_bonus, synergy_reason = evaluate_rules(h1, h2, ADVANCED_SYNERGY_RULES)
            if synergy_bonus > 0:
                h1['synergies'].append({
                    "id": h2_id, "name": h2['name'], 
                    "bonus": synergy_bonus, "reason": synergy_reason
                })
                
    # Xuất file Database.js mới cho Web
    heroes_list = list(heroes_dict.values())
    heroes_list.sort(key=lambda x: x['ban_rate'], reverse=True)
    
    with open('database.js', 'w', encoding='utf-8') as f:
        f.write(f"const HEROES_DATABASE = {json.dumps(heroes_list, ensure_ascii=False, indent=2)};")
        
    print("✅ Đã thiết lập xong Cỗ máy Cấm Chọn Chuyên Nghiệp! F5 lại Web để xem kết quả.")

if __name__ == "__main__":
    main()
    