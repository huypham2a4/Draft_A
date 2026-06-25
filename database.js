const HEROES_DATABASE = [
  {
    "id": "aya",
    "name": "Aya",
    "role": "Trợ thủ",
    "tier": "T0",
    "base_win_rate": 48.32,
    "ban_rate": 68.91,
    "tags": [
      "continuous_damage",
      "shield_heavy"
    ],
    "counters_me": [
      {
        "id": "maloch",
        "name": "Maloch",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "zanis",
        "name": "Triệu Vân",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "airi",
        "name": "Airi",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "allain",
        "name": "Allain",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "florentino",
        "name": "Florentino",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "volkath",
        "name": "Volkath",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "lauriel",
        "name": "Lauriel",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "yorn",
        "name": "Yorn",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "hayate",
        "name": "Hayate",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      }
    ],
    "synergies": []
  },
  {
    "id": "zata",
    "name": "Zata",
    "role": "Sát thủ",
    "tier": "T0",
    "base_win_rate": 52.52,
    "ban_rate": 68.44,
    "tags": [
      "burst_magic"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "volkath",
    "name": "Volkath",
    "role": "Đấu sĩ",
    "tier": "T0",
    "base_win_rate": 47.83,
    "ban_rate": 67.43,
    "tags": [
      "true_damage",
      "burst_physical",
      "invincible"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "gildur",
    "name": "Gildur",
    "role": "Pháp sư",
    "tier": "T0",
    "base_win_rate": 50.69,
    "ban_rate": 52.92,
    "tags": [
      "heavy_cc"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "aleister",
    "name": "Aleister",
    "role": "Pháp sư",
    "tier": "T2",
    "base_win_rate": 47.89,
    "ban_rate": 32.63,
    "tags": [
      "heavy_cc"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "grakk",
    "name": "Grakk",
    "role": "Trợ thủ",
    "tier": "T2",
    "base_win_rate": 47.82,
    "ban_rate": 27.52,
    "tags": [
      "heavy_cc"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "dolia",
    "name": "Dolia",
    "role": "Trợ thủ",
    "tier": "T1",
    "base_win_rate": 51.92,
    "ban_rate": 24.49,
    "tags": [
      "high_regeneration"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "elsu",
    "name": "Elsu",
    "role": "Xạ thủ",
    "tier": "T2",
    "base_win_rate": 48.38,
    "ban_rate": 17.85,
    "tags": [
      "continuous_damage",
      "burst_physical",
      "invisible",
      "mobile",
      "poke"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  },
  {
    "id": "flowborn_ad",
    "name": "Flowborn",
    "role": "Xạ thủ",
    "tier": "T0",
    "base_win_rate": 52.49,
    "ban_rate": 15.9,
    "tags": [
      "burst_physical",
      "mobile"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  },
  {
    "id": "yue",
    "name": "Yue",
    "role": "Pháp sư",
    "tier": "T0",
    "base_win_rate": 48.43,
    "ban_rate": 14.66,
    "tags": [
      "poke",
      "continuous_damage",
      "burst_magic",
      "immobile_carry"
    ],
    "counters_me": [
      {
        "id": "skud",
        "name": "Skud",
        "bonus": 7.0,
        "reason": "Băng thẳng vào tuyến sau, ép góc và tiêu diệt chủ lực kém cơ động."
      },
      {
        "id": "maloch",
        "name": "Maloch",
        "bonus": 7.0,
        "reason": "Băng thẳng vào tuyến sau, ép góc và tiêu diệt chủ lực kém cơ động."
      },
      {
        "id": "zuka",
        "name": "Zuka",
        "bonus": 7.0,
        "reason": "Băng thẳng vào tuyến sau, ép góc và tiêu diệt chủ lực kém cơ động."
      },
      {
        "id": "kaine",
        "name": "Kaine",
        "bonus": 7.0,
        "reason": "Băng thẳng vào tuyến sau, ép góc và tiêu diệt chủ lực kém cơ động."
      },
      {
        "id": "nakroth",
        "name": "Nakroth",
        "bonus": 7.0,
        "reason": "Băng thẳng vào tuyến sau, ép góc và tiêu diệt chủ lực kém cơ động."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 7.0,
        "reason": "Băng thẳng vào tuyến sau, ép góc và tiêu diệt chủ lực kém cơ động."
      }
    ],
    "synergies": []
  },
  {
    "id": "annette",
    "name": "Annette",
    "role": "Trợ thủ",
    "tier": "T2",
    "base_win_rate": 49.21,
    "ban_rate": 14.39,
    "tags": [
      "heavy_cc",
      "continuous_damage",
      "shield_heavy"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "maloch",
        "name": "Maloch",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "zanis",
        "name": "Triệu Vân",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "airi",
        "name": "Airi",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "allain",
        "name": "Allain",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "florentino",
        "name": "Florentino",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "volkath",
        "name": "Volkath",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "lauriel",
        "name": "Lauriel",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "yorn",
        "name": "Yorn",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "hayate",
        "name": "Hayate",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "florentino",
    "name": "Florentino",
    "role": "Đấu sĩ",
    "tier": "T0",
    "base_win_rate": 47.83,
    "ban_rate": 14.27,
    "tags": [
      "high_regeneration",
      "true_damage",
      "dmg_reduction",
      "mobile"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  },
  {
    "id": "arum",
    "name": "Arum",
    "role": "Trợ thủ",
    "tier": "T3",
    "base_win_rate": 49.96,
    "ban_rate": 12.69,
    "tags": [
      "high_regeneration",
      "heavy_cc",
      "high_hp"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "sinestrea",
    "name": "Sinestrea",
    "role": "Sát thủ",
    "tier": "T2",
    "base_win_rate": 52.07,
    "ban_rate": 12.37,
    "tags": [
      "invisible"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "enzo",
    "name": "Enzo",
    "role": "Sát thủ",
    "tier": "T2",
    "base_win_rate": 49.33,
    "ban_rate": 11.89,
    "tags": [
      "heavy_cc",
      "mobile"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "goverra",
    "name": "Goverra",
    "role": "Pháp sư",
    "tier": "T2",
    "base_win_rate": 50.15,
    "ban_rate": 11.64,
    "tags": [
      "continuous_damage",
      "burst_magic"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "veera",
    "name": "Veera",
    "role": "Pháp sư",
    "tier": "T2",
    "base_win_rate": 48.61,
    "ban_rate": 7.47,
    "tags": [
      "burst_magic"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "jinna",
    "name": "Jinna",
    "role": "Pháp sư",
    "tier": "T2",
    "base_win_rate": 57.29,
    "ban_rate": 7.38,
    "tags": [
      "high_regeneration",
      "dmg_reduction"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "marja",
    "name": "Marja",
    "role": "Pháp sư",
    "tier": "T2",
    "base_win_rate": 52.92,
    "ban_rate": 7.05,
    "tags": [
      "high_regeneration",
      "invincible"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "murad",
    "name": "Murad",
    "role": "Sát thủ",
    "tier": "T1",
    "base_win_rate": 49.69,
    "ban_rate": 6.12,
    "tags": [
      "continuous_damage",
      "mobile"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  },
  {
    "id": "alice",
    "name": "Alice",
    "role": "Trợ thủ",
    "tier": "T0",
    "base_win_rate": 54.11,
    "ban_rate": 6.01,
    "tags": [
      "heavy_cc",
      "continuous_damage"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "hayate",
    "name": "Hayate",
    "role": "Xạ thủ",
    "tier": "T0",
    "base_win_rate": 48.93,
    "ban_rate": 5.63,
    "tags": [
      "mobile_carry",
      "true_damage",
      "continuous_damage",
      "mobile"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  },
  {
    "id": "kaine",
    "name": "Kaine",
    "role": "Sát thủ",
    "tier": "T2",
    "base_win_rate": 49.6,
    "ban_rate": 5.29,
    "tags": [
      "assassin_burst",
      "burst_physical",
      "invisible"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.0,
        "reason": "Sở hữu công cụ bảo vệ tuyệt đối, phá vỡ nhịp lao vào dồn dame của địch."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 6.0,
        "reason": "Sở hữu công cụ bảo vệ tuyệt đối, phá vỡ nhịp lao vào dồn dame của địch."
      },
      {
        "id": "helen",
        "name": "Helen",
        "bonus": 6.0,
        "reason": "Sở hữu công cụ bảo vệ tuyệt đối, phá vỡ nhịp lao vào dồn dame của địch."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 6.0,
        "reason": "Sở hữu công cụ bảo vệ tuyệt đối, phá vỡ nhịp lao vào dồn dame của địch."
      }
    ],
    "synergies": []
  },
  {
    "id": "nakroth",
    "name": "Nakroth",
    "role": "Sát thủ",
    "tier": "T0",
    "base_win_rate": 50.49,
    "ban_rate": 4.87,
    "tags": [
      "dive",
      "assassin_burst",
      "mobile"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.0,
        "reason": "Sở hữu công cụ bảo vệ tuyệt đối, phá vỡ nhịp lao vào dồn dame của địch."
      },
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 11.5,
        "reason": "Sở hữu công cụ bảo vệ tuyệt đối, phá vỡ nhịp lao vào dồn dame của địch. | Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "helen",
        "name": "Helen",
        "bonus": 6.0,
        "reason": "Sở hữu công cụ bảo vệ tuyệt đối, phá vỡ nhịp lao vào dồn dame của địch."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 11.5,
        "reason": "Sở hữu công cụ bảo vệ tuyệt đối, phá vỡ nhịp lao vào dồn dame của địch. | Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": [
      {
        "id": "zuka",
        "name": "Zuka",
        "bonus": 5.0,
        "reason": "Cùng nhau lao thẳng vào đội hình địch, gây náo loạn tuyến sau."
      },
      {
        "id": "kaine",
        "name": "Kaine",
        "bonus": 5.0,
        "reason": "Cùng nhau lao thẳng vào đội hình địch, gây náo loạn tuyến sau."
      },
      {
        "id": "violet",
        "name": "Violet",
        "bonus": 5.0,
        "reason": "Cùng nhau lao thẳng vào đội hình địch, gây náo loạn tuyến sau."
      },
      {
        "id": "hayate",
        "name": "Hayate",
        "bonus": 5.0,
        "reason": "Cùng nhau lao thẳng vào đội hình địch, gây náo loạn tuyến sau."
      }
    ]
  },
  {
    "id": "rouie",
    "name": "Rouie",
    "role": "Trợ thủ",
    "tier": "T2",
    "base_win_rate": 46.08,
    "ban_rate": 4.22,
    "tags": [
      "high_regeneration",
      "heavy_cc",
      "continuous_damage"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "toro",
    "name": "Toro",
    "role": "Đỡ đòn",
    "tier": "T0",
    "base_win_rate": 50.24,
    "ban_rate": 3.8,
    "tags": [
      "heavily_armored",
      "dmg_reduction",
      "mobile",
      "heavy_cc",
      "frontline_tank",
      "high_hp"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "tachi",
        "name": "Tachi",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "yan",
        "name": "Yan",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "maloch",
        "name": "Maloch",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zanis",
        "name": "Triệu Vân",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "airi",
        "name": "Airi",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "allain",
        "name": "Allain",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "florentino",
        "name": "Florentino",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "volkath",
        "name": "Volkath",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "murad",
        "name": "Murad",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "ignis",
        "name": "Ignis",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "sephera",
        "name": "Sephera",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "mganga",
        "name": "Mganga",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "kahlii",
        "name": "Kahlii",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lauriel",
        "name": "Lauriel",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "heino",
        "name": "Heino",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "flowborn_ap",
        "name": "Flowborn",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "goverra",
        "name": "Goverra",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "tulen",
        "name": "Tulen",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "natalya",
        "name": "Natalya",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "yorn",
        "name": "Yorn",
        "bonus": 11.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh. | Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "hayate",
        "name": "Hayate",
        "bonus": 11.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh. | Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 10.5,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh. | Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 10.5,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh. | Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 10.5,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh. | Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aya",
        "name": "Aya",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "flowborn_ap",
    "name": "Flowborn",
    "role": "Pháp sư",
    "tier": "T2",
    "base_win_rate": 55.94,
    "ban_rate": 3.62,
    "tags": [
      "continuous_damage"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "baldum",
    "name": "Baldum",
    "role": "Đỡ đòn",
    "tier": "T3",
    "base_win_rate": 46.99,
    "ban_rate": 2.95,
    "tags": [
      "heavy_cc",
      "high_hp"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "taara",
    "name": "Taara",
    "role": "Đỡ đòn",
    "tier": "T2",
    "base_win_rate": 51.64,
    "ban_rate": 2.68,
    "tags": [
      "high_regeneration",
      "mobile",
      "frontline_tank",
      "high_hp"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  },
  {
    "id": "wukong",
    "name": "Ngộ Không",
    "role": "Sát thủ",
    "tier": "T0",
    "base_win_rate": 49.28,
    "ban_rate": 2.64,
    "tags": [
      "burst_physical",
      "invisible"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "ybneth",
    "name": "Y'bneth",
    "role": "Đỡ đòn",
    "tier": "T2",
    "base_win_rate": 53.14,
    "ban_rate": 2.58,
    "tags": [
      "high_regeneration",
      "heavy_cc",
      "mobile"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "natalya",
    "name": "Natalya",
    "role": "Pháp sư",
    "tier": "T3",
    "base_win_rate": 48.11,
    "ban_rate": 1.99,
    "tags": [
      "continuous_damage"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "moren",
    "name": "Moren",
    "role": "Xạ thủ",
    "tier": "T2",
    "base_win_rate": 54.33,
    "ban_rate": 1.81,
    "tags": [
      "burst_physical",
      "invisible"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "butterfly",
    "name": "Butterfly",
    "role": "Sát thủ",
    "tier": "T1",
    "base_win_rate": 51.99,
    "ban_rate": 1.73,
    "tags": [
      "high_regeneration",
      "burst_physical"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "zip",
    "name": "Zip",
    "role": "Trợ thủ",
    "tier": "T3",
    "base_win_rate": 51.03,
    "ban_rate": 1.68,
    "tags": [
      "invincible",
      "heavy_cc",
      "protector",
      "peel_tank",
      "shield_heavy"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 11.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau. | Bảo kê tận răng, tạo khoảng trống an toàn cho chủ lực đứng bắn."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 11.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau. | Bảo kê tận răng, tạo khoảng trống an toàn cho chủ lực đứng bắn."
      },
      {
        "id": "yorn",
        "name": "Yorn",
        "bonus": 6.0,
        "reason": "Bảo kê tận răng, tạo khoảng trống an toàn cho chủ lực đứng bắn."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 11.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau. | Bảo kê tận răng, tạo khoảng trống an toàn cho chủ lực đứng bắn."
      }
    ]
  },
  {
    "id": "billow",
    "name": "Billow",
    "role": "Sát thủ",
    "tier": "T2",
    "base_win_rate": 50.46,
    "ban_rate": 1.57,
    "tags": [
      "high_regeneration",
      "mobile"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  },
  {
    "id": "stuart",
    "name": "Stuart",
    "role": "Xạ thủ",
    "tier": "T2",
    "base_win_rate": 48.26,
    "ban_rate": 1.33,
    "tags": [
      "burst_physical",
      "invincible"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "heino",
    "name": "Heino",
    "role": "Pháp sư",
    "tier": "T2",
    "base_win_rate": 49.21,
    "ban_rate": 1.31,
    "tags": [
      "high_regeneration",
      "continuous_damage"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "dyadia",
    "name": "Dyadia",
    "role": "Trợ thủ",
    "tier": "T3",
    "base_win_rate": 52.69,
    "ban_rate": 1.14,
    "tags": [
      "high_regeneration",
      "heavy_cc"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "arthur",
    "name": "Arthur",
    "role": "Đấu sĩ",
    "tier": "T0",
    "base_win_rate": 53.01,
    "ban_rate": 1.06,
    "tags": [
      "heavy_cc",
      "high_hp"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "raz",
    "name": "Raz",
    "role": "Sát thủ",
    "tier": "T2",
    "base_win_rate": 45.32,
    "ban_rate": 0.91,
    "tags": [
      "heavy_cc",
      "burst_magic"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "paine",
    "name": "Paine",
    "role": "Sát thủ",
    "tier": "T2",
    "base_win_rate": 46.31,
    "ban_rate": 0.81,
    "tags": [
      "burst_magic",
      "mobile"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  },
  {
    "id": "allain",
    "name": "Allain",
    "role": "Đấu sĩ",
    "tier": "T2",
    "base_win_rate": 49.76,
    "ban_rate": 0.8,
    "tags": [
      "high_regeneration",
      "true_damage",
      "dmg_reduction"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "bijan",
    "name": "Bijan",
    "role": "Đấu sĩ",
    "tier": "T2",
    "base_win_rate": 49.21,
    "ban_rate": 0.7,
    "tags": [
      "heavy_cc",
      "burst_physical"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "lauriel",
    "name": "Lauriel",
    "role": "Pháp sư",
    "tier": "T3",
    "base_win_rate": 48.58,
    "ban_rate": 0.6,
    "tags": [
      "true_damage",
      "invincible"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "edras",
    "name": "Edras",
    "role": "Đấu sĩ",
    "tier": "T2",
    "base_win_rate": 48.64,
    "ban_rate": 0.55,
    "tags": [
      "burst_physical",
      "dmg_reduction"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "ryoma",
    "name": "Ryoma",
    "role": "Đấu sĩ",
    "tier": "T1",
    "base_win_rate": 51.54,
    "ban_rate": 0.53,
    "tags": [
      "burst_physical"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "zill",
    "name": "Zill",
    "role": "Sát thủ",
    "tier": "T2",
    "base_win_rate": 50.34,
    "ban_rate": 0.45,
    "tags": [
      "burst_magic",
      "mobile"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  },
  {
    "id": "quillen",
    "name": "Quillen",
    "role": "Sát thủ",
    "tier": "T2",
    "base_win_rate": 51.09,
    "ban_rate": 0.39,
    "tags": [
      "burst_physical",
      "invisible"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "lorion",
    "name": "Lorion",
    "role": "Pháp sư",
    "tier": "T2",
    "base_win_rate": 50.81,
    "ban_rate": 0.38,
    "tags": [
      "high_regeneration",
      "heavy_cc"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "azzenka",
    "name": "Azzen'Ka",
    "role": "Pháp sư",
    "tier": "T2",
    "base_win_rate": 52.72,
    "ban_rate": 0.35,
    "tags": [
      "heavy_cc"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "telannas",
    "name": "Tel'Annas",
    "role": "Xạ thủ",
    "tier": "T2",
    "base_win_rate": 51.39,
    "ban_rate": 0.35,
    "tags": [
      "continuous_damage",
      "poke",
      "immobile_carry"
    ],
    "counters_me": [
      {
        "id": "skud",
        "name": "Skud",
        "bonus": 7.0,
        "reason": "Băng thẳng vào tuyến sau, ép góc và tiêu diệt chủ lực kém cơ động."
      },
      {
        "id": "maloch",
        "name": "Maloch",
        "bonus": 7.0,
        "reason": "Băng thẳng vào tuyến sau, ép góc và tiêu diệt chủ lực kém cơ động."
      },
      {
        "id": "zuka",
        "name": "Zuka",
        "bonus": 7.0,
        "reason": "Băng thẳng vào tuyến sau, ép góc và tiêu diệt chủ lực kém cơ động."
      },
      {
        "id": "kaine",
        "name": "Kaine",
        "bonus": 7.0,
        "reason": "Băng thẳng vào tuyến sau, ép góc và tiêu diệt chủ lực kém cơ động."
      },
      {
        "id": "nakroth",
        "name": "Nakroth",
        "bonus": 7.0,
        "reason": "Băng thẳng vào tuyến sau, ép góc và tiêu diệt chủ lực kém cơ động."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 7.0,
        "reason": "Băng thẳng vào tuyến sau, ép góc và tiêu diệt chủ lực kém cơ động."
      }
    ],
    "synergies": []
  },
  {
    "id": "helen",
    "name": "Helen",
    "role": "Trợ thủ",
    "tier": "T4",
    "base_win_rate": 51.35,
    "ban_rate": 0.35,
    "tags": [
      "high_regeneration",
      "peel_tank"
    ],
    "counters_me": [],
    "synergies": [
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 6.0,
        "reason": "Bảo kê tận răng, tạo khoảng trống an toàn cho chủ lực đứng bắn."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 6.0,
        "reason": "Bảo kê tận răng, tạo khoảng trống an toàn cho chủ lực đứng bắn."
      },
      {
        "id": "yorn",
        "name": "Yorn",
        "bonus": 6.0,
        "reason": "Bảo kê tận răng, tạo khoảng trống an toàn cho chủ lực đứng bắn."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 6.0,
        "reason": "Bảo kê tận răng, tạo khoảng trống an toàn cho chủ lực đứng bắn."
      }
    ]
  },
  {
    "id": "kahlii",
    "name": "Kahlii",
    "role": "Pháp sư",
    "tier": "T2",
    "base_win_rate": 50.44,
    "ban_rate": 0.32,
    "tags": [
      "continuous_damage"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "chaugnar",
    "name": "Chaugnar",
    "role": "Đỡ đòn",
    "tier": "T3",
    "base_win_rate": 49.91,
    "ban_rate": 0.3,
    "tags": [
      "peel_tank",
      "cleanse",
      "high_hp"
    ],
    "counters_me": [],
    "synergies": [
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 6.0,
        "reason": "Bảo kê tận răng, tạo khoảng trống an toàn cho chủ lực đứng bắn."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 6.0,
        "reason": "Bảo kê tận răng, tạo khoảng trống an toàn cho chủ lực đứng bắn."
      },
      {
        "id": "yorn",
        "name": "Yorn",
        "bonus": 6.0,
        "reason": "Bảo kê tận răng, tạo khoảng trống an toàn cho chủ lực đứng bắn."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 6.0,
        "reason": "Bảo kê tận răng, tạo khoảng trống an toàn cho chủ lực đứng bắn."
      }
    ]
  },
  {
    "id": "zanis",
    "name": "Triệu Vân",
    "role": "Đấu sĩ",
    "tier": "T2",
    "base_win_rate": 50.62,
    "ban_rate": 0.3,
    "tags": [
      "high_regeneration",
      "true_damage",
      "burst_physical"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "fennik",
    "name": "Fennik",
    "role": "Xạ thủ",
    "tier": "T3",
    "base_win_rate": 50.8,
    "ban_rate": 0.3,
    "tags": [
      "burst_physical",
      "invincible"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "valhein",
    "name": "Valhein",
    "role": "Xạ thủ",
    "tier": "T2",
    "base_win_rate": 44.81,
    "ban_rate": 0.29,
    "tags": [],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "thane",
    "name": "Thane",
    "role": "Đỡ đòn",
    "tier": "T3",
    "base_win_rate": 48.14,
    "ban_rate": 0.28,
    "tags": [
      "heavy_cc",
      "high_hp",
      "heavily_armored"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "tachi",
        "name": "Tachi",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "yan",
        "name": "Yan",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "maloch",
        "name": "Maloch",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "zanis",
        "name": "Triệu Vân",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "airi",
        "name": "Airi",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "allain",
        "name": "Allain",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "florentino",
        "name": "Florentino",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "volkath",
        "name": "Volkath",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "murad",
        "name": "Murad",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "ignis",
        "name": "Ignis",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "sephera",
        "name": "Sephera",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "mganga",
        "name": "Mganga",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "kahlii",
        "name": "Kahlii",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "lauriel",
        "name": "Lauriel",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "heino",
        "name": "Heino",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "flowborn_ap",
        "name": "Flowborn",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "goverra",
        "name": "Goverra",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "tulen",
        "name": "Tulen",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "natalya",
        "name": "Natalya",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "yorn",
        "name": "Yorn",
        "bonus": 11.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh. | Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "hayate",
        "name": "Hayate",
        "bonus": 11.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh. | Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "aya",
        "name": "Aya",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "keera",
    "name": "Keera",
    "role": "Sát thủ",
    "tier": "T2",
    "base_win_rate": 47.01,
    "ban_rate": 0.25,
    "tags": [
      "burst_magic",
      "mobile"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  },
  {
    "id": "violet",
    "name": "Violet",
    "role": "Xạ thủ",
    "tier": "T0",
    "base_win_rate": 49.58,
    "ban_rate": 0.24,
    "tags": [
      "mobile_carry",
      "burst_physical",
      "mobile"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  },
  {
    "id": "kilgroth",
    "name": "Kil'Groth",
    "role": "Đấu sĩ",
    "tier": "T3",
    "base_win_rate": 48.41,
    "ban_rate": 0.23,
    "tags": [
      "high_regeneration",
      "cleanse",
      "dmg_reduction"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "bonnie",
    "name": "Bonnie",
    "role": "Pháp sư",
    "tier": "T3",
    "base_win_rate": 48.18,
    "ban_rate": 0.23,
    "tags": [
      "heavy_cc"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "superman",
    "name": "Superman",
    "role": "Đấu sĩ",
    "tier": "T4",
    "base_win_rate": 43.18,
    "ban_rate": 0.22,
    "tags": [
      "heavy_cc",
      "mobile"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "mina",
    "name": "Mina",
    "role": "Đỡ đòn",
    "tier": "T3",
    "base_win_rate": 50.43,
    "ban_rate": 0.19,
    "tags": [
      "high_regeneration",
      "heavy_cc",
      "high_hp"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "biron",
    "name": "Biron",
    "role": "Đấu sĩ",
    "tier": "T3",
    "base_win_rate": 49.43,
    "ban_rate": 0.19,
    "tags": [
      "burst_physical",
      "shield_heavy"
    ],
    "counters_me": [
      {
        "id": "maloch",
        "name": "Maloch",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "zanis",
        "name": "Triệu Vân",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "airi",
        "name": "Airi",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "allain",
        "name": "Allain",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "florentino",
        "name": "Florentino",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "volkath",
        "name": "Volkath",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "lauriel",
        "name": "Lauriel",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "yorn",
        "name": "Yorn",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "hayate",
        "name": "Hayate",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      }
    ],
    "synergies": []
  },
  {
    "id": "aoi",
    "name": "Aoi",
    "role": "Sát thủ",
    "tier": "T4",
    "base_win_rate": 49.94,
    "ban_rate": 0.18,
    "tags": [
      "burst_physical",
      "mobile"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  },
  {
    "id": "ishar",
    "name": "Ishar",
    "role": "Pháp sư",
    "tier": "T4",
    "base_win_rate": 47.65,
    "ban_rate": 0.18,
    "tags": [],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "krizzix",
    "name": "Krizzix",
    "role": "Trợ thủ",
    "tier": "T3",
    "base_win_rate": 48.76,
    "ban_rate": 0.18,
    "tags": [
      "heavy_cc",
      "invisible"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "errol",
    "name": "Errol",
    "role": "Đấu sĩ",
    "tier": "T2",
    "base_win_rate": 46.75,
    "ban_rate": 0.15,
    "tags": [
      "high_regeneration",
      "mobile"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  },
  {
    "id": "teemee",
    "name": "Teemee",
    "role": "Trợ thủ",
    "tier": "T3",
    "base_win_rate": 48.79,
    "ban_rate": 0.14,
    "tags": [
      "high_regeneration",
      "heavy_cc"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "cresht",
    "name": "Cresht",
    "role": "Trợ thủ",
    "tier": "T2",
    "base_win_rate": 51.47,
    "ban_rate": 0.14,
    "tags": [
      "dive_tank",
      "shield_heavy",
      "high_hp",
      "heavy_cc"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "maloch",
        "name": "Maloch",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "zanis",
        "name": "Triệu Vân",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "airi",
        "name": "Airi",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "allain",
        "name": "Allain",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "florentino",
        "name": "Florentino",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "volkath",
        "name": "Volkath",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "lauriel",
        "name": "Lauriel",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "yorn",
        "name": "Yorn",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "hayate",
        "name": "Hayate",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      }
    ],
    "synergies": [
      {
        "id": "zuka",
        "name": "Zuka",
        "bonus": 5.0,
        "reason": "Cùng nhau lao thẳng vào đội hình địch, gây náo loạn tuyến sau."
      },
      {
        "id": "kaine",
        "name": "Kaine",
        "bonus": 5.0,
        "reason": "Cùng nhau lao thẳng vào đội hình địch, gây náo loạn tuyến sau."
      },
      {
        "id": "nakroth",
        "name": "Nakroth",
        "bonus": 5.0,
        "reason": "Cùng nhau lao thẳng vào đội hình địch, gây náo loạn tuyến sau."
      },
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "violet",
        "name": "Violet",
        "bonus": 5.0,
        "reason": "Cùng nhau lao thẳng vào đội hình địch, gây náo loạn tuyến sau."
      },
      {
        "id": "hayate",
        "name": "Hayate",
        "bonus": 5.0,
        "reason": "Cùng nhau lao thẳng vào đội hình địch, gây náo loạn tuyến sau."
      }
    ]
  },
  {
    "id": "maloch",
    "name": "Maloch",
    "role": "Đấu sĩ",
    "tier": "T3",
    "base_win_rate": 47.97,
    "ban_rate": 0.11,
    "tags": [
      "high_regeneration",
      "dive_tank",
      "true_damage",
      "shield_heavy",
      "high_hp"
    ],
    "counters_me": [
      {
        "id": "zanis",
        "name": "Triệu Vân",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "airi",
        "name": "Airi",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "allain",
        "name": "Allain",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "florentino",
        "name": "Florentino",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "volkath",
        "name": "Volkath",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "lauriel",
        "name": "Lauriel",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "yorn",
        "name": "Yorn",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "hayate",
        "name": "Hayate",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      }
    ],
    "synergies": [
      {
        "id": "zuka",
        "name": "Zuka",
        "bonus": 5.0,
        "reason": "Cùng nhau lao thẳng vào đội hình địch, gây náo loạn tuyến sau."
      },
      {
        "id": "kaine",
        "name": "Kaine",
        "bonus": 5.0,
        "reason": "Cùng nhau lao thẳng vào đội hình địch, gây náo loạn tuyến sau."
      },
      {
        "id": "nakroth",
        "name": "Nakroth",
        "bonus": 5.0,
        "reason": "Cùng nhau lao thẳng vào đội hình địch, gây náo loạn tuyến sau."
      },
      {
        "id": "violet",
        "name": "Violet",
        "bonus": 5.0,
        "reason": "Cùng nhau lao thẳng vào đội hình địch, gây náo loạn tuyến sau."
      },
      {
        "id": "hayate",
        "name": "Hayate",
        "bonus": 5.0,
        "reason": "Cùng nhau lao thẳng vào đội hình địch, gây náo loạn tuyến sau."
      }
    ]
  },
  {
    "id": "omen",
    "name": "Omen",
    "role": "Đấu sĩ",
    "tier": "T3",
    "base_win_rate": 49.24,
    "ban_rate": 0.11,
    "tags": [
      "heavy_cc",
      "high_hp",
      "dmg_reduction"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "diaochan",
    "name": "Điêu Thuyền",
    "role": "Pháp sư",
    "tier": "T4",
    "base_win_rate": 49.11,
    "ban_rate": 0.11,
    "tags": [
      "heavy_cc"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "krixi",
    "name": "Krixi",
    "role": "Pháp sư",
    "tier": "T2",
    "base_win_rate": 47.02,
    "ban_rate": 0.11,
    "tags": [
      "burst_magic"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "yorn",
    "name": "Yorn",
    "role": "Xạ thủ",
    "tier": "T3",
    "base_win_rate": 49.48,
    "ban_rate": 0.11,
    "tags": [
      "continuous_damage",
      "true_damage",
      "immobile_carry"
    ],
    "counters_me": [
      {
        "id": "skud",
        "name": "Skud",
        "bonus": 7.0,
        "reason": "Băng thẳng vào tuyến sau, ép góc và tiêu diệt chủ lực kém cơ động."
      },
      {
        "id": "maloch",
        "name": "Maloch",
        "bonus": 7.0,
        "reason": "Băng thẳng vào tuyến sau, ép góc và tiêu diệt chủ lực kém cơ động."
      },
      {
        "id": "zuka",
        "name": "Zuka",
        "bonus": 7.0,
        "reason": "Băng thẳng vào tuyến sau, ép góc và tiêu diệt chủ lực kém cơ động."
      },
      {
        "id": "kaine",
        "name": "Kaine",
        "bonus": 7.0,
        "reason": "Băng thẳng vào tuyến sau, ép góc và tiêu diệt chủ lực kém cơ động."
      },
      {
        "id": "nakroth",
        "name": "Nakroth",
        "bonus": 7.0,
        "reason": "Băng thẳng vào tuyến sau, ép góc và tiêu diệt chủ lực kém cơ động."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 7.0,
        "reason": "Băng thẳng vào tuyến sau, ép góc và tiêu diệt chủ lực kém cơ động."
      }
    ],
    "synergies": []
  },
  {
    "id": "ormarr",
    "name": "Ormarr",
    "role": "Đỡ đòn",
    "tier": "T4",
    "base_win_rate": 47.42,
    "ban_rate": 0.1,
    "tags": [
      "heavily_armored",
      "heavy_cc"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "tachi",
        "name": "Tachi",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "yan",
        "name": "Yan",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "maloch",
        "name": "Maloch",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "zanis",
        "name": "Triệu Vân",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "airi",
        "name": "Airi",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "allain",
        "name": "Allain",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "florentino",
        "name": "Florentino",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "volkath",
        "name": "Volkath",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "murad",
        "name": "Murad",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "ignis",
        "name": "Ignis",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "sephera",
        "name": "Sephera",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "mganga",
        "name": "Mganga",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "kahlii",
        "name": "Kahlii",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "lauriel",
        "name": "Lauriel",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "heino",
        "name": "Heino",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "flowborn_ap",
        "name": "Flowborn",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "goverra",
        "name": "Goverra",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "tulen",
        "name": "Tulen",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "natalya",
        "name": "Natalya",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "yorn",
        "name": "Yorn",
        "bonus": 11.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh. | Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "hayate",
        "name": "Hayate",
        "bonus": 11.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh. | Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "aya",
        "name": "Aya",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "xeniel",
    "name": "Xeniel",
    "role": "Đỡ đòn",
    "tier": "T4",
    "base_win_rate": 50.05,
    "ban_rate": 0.1,
    "tags": [
      "heavily_armored",
      "shield_heavy"
    ],
    "counters_me": [
      {
        "id": "tachi",
        "name": "Tachi",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "yan",
        "name": "Yan",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "maloch",
        "name": "Maloch",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "zanis",
        "name": "Triệu Vân",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "airi",
        "name": "Airi",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "allain",
        "name": "Allain",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "florentino",
        "name": "Florentino",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "volkath",
        "name": "Volkath",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "murad",
        "name": "Murad",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "ignis",
        "name": "Ignis",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "sephera",
        "name": "Sephera",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "mganga",
        "name": "Mganga",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "kahlii",
        "name": "Kahlii",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "lauriel",
        "name": "Lauriel",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "heino",
        "name": "Heino",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "flowborn_ap",
        "name": "Flowborn",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "goverra",
        "name": "Goverra",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "tulen",
        "name": "Tulen",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "natalya",
        "name": "Natalya",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "yorn",
        "name": "Yorn",
        "bonus": 11.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh. | Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "hayate",
        "name": "Hayate",
        "bonus": 11.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh. | Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "aya",
        "name": "Aya",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      }
    ],
    "synergies": []
  },
  {
    "id": "max",
    "name": "Max",
    "role": "Đỡ đòn",
    "tier": "T4",
    "base_win_rate": 52.52,
    "ban_rate": 0.1,
    "tags": [
      "heavily_armored",
      "high_hp"
    ],
    "counters_me": [
      {
        "id": "tachi",
        "name": "Tachi",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "yan",
        "name": "Yan",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "maloch",
        "name": "Maloch",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "zanis",
        "name": "Triệu Vân",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "airi",
        "name": "Airi",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "allain",
        "name": "Allain",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "florentino",
        "name": "Florentino",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "volkath",
        "name": "Volkath",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "murad",
        "name": "Murad",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "ignis",
        "name": "Ignis",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "sephera",
        "name": "Sephera",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "mganga",
        "name": "Mganga",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "kahlii",
        "name": "Kahli",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "lauriel",
        "name": "Lauriel",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "heino",
        "name": "Heino",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "flowborn_ap",
        "name": "Flowborn",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "goverra",
        "name": "Goverra",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "tulen",
        "name": "Tulen",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "natalya",
        "name": "Natalya",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "yorn",
        "name": "Yorn",
        "bonus": 11.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh. | Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "hayate",
        "name": "Hayate",
        "bonus": 11.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh. | Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "aya",
        "name": "Aya",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      }
    ],
    "synergies": []
  },
  {
    "id": "roxie",
    "name": "Roxie",
    "role": "Đỡ đòn",
    "tier": "T4",
    "base_win_rate": 50.03,
    "ban_rate": 0.1,
    "tags": [
      "heavily_armored",
      "high_hp",
      "heavy_cc"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "tachi",
        "name": "Tachi",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "yan",
        "name": "Yan",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "maloch",
        "name": "Maloch",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "zanis",
        "name": "Triệu Vân",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "airi",
        "name": "Airi",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "allain",
        "name": "Allain",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "florentino",
        "name": "Florentino",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "volkath",
        "name": "Volkath",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "murad",
        "name": "Murad",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "ignis",
        "name": "Ignis",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "sephera",
        "name": "Sephera",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "mganga",
        "name": "Mganga",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "kahlii",
        "name": "Kahlii",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "lauriel",
        "name": "Lauriel",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "heino",
        "name": "Heino",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "flowborn_ap",
        "name": "Flowborn",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "goverra",
        "name": "Goverra",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "tulen",
        "name": "Tulen",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "natalya",
        "name": "Natalya",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "yorn",
        "name": "Yorn",
        "bonus": 11.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh. | Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "hayate",
        "name": "Hayate",
        "bonus": 11.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh. | Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "aya",
        "name": "Aya",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "wiro",
    "name": "Wiro",
    "role": "Đỡ đòn",
    "tier": "T4",
    "base_win_rate": 49.7,
    "ban_rate": 0.1,
    "tags": [
      "heavy_cc",
      "high_hp",
      "heavily_armored"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "tachi",
        "name": "Tachi",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "yan",
        "name": "Yan",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "maloch",
        "name": "Maloch",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "zanis",
        "name": "Triệu Vân",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "airi",
        "name": "Airi",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "allain",
        "name": "Allain",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "florentino",
        "name": "Florentino",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "volkath",
        "name": "Volkath",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "murad",
        "name": "Murad",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "ignis",
        "name": "Ignis",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "sephera",
        "name": "Sephera",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "mganga",
        "name": "Mganga",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "kahlii",
        "name": "Kahlii",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "lauriel",
        "name": "Lauriel",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "heino",
        "name": "Heino",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "flowborn_ap",
        "name": "Flowborn",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "goverra",
        "name": "Goverra",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "tulen",
        "name": "Tulen",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "natalya",
        "name": "Natalya",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "yorn",
        "name": "Yorn",
        "bonus": 11.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh. | Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "hayate",
        "name": "Hayate",
        "bonus": 11.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh. | Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "aya",
        "name": "Aya",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "ata",
    "name": "Ata",
    "role": "Đỡ đòn",
    "tier": "T4",
    "base_win_rate": 48.14,
    "ban_rate": 0.1,
    "tags": [
      "high_regeneration",
      "high_hp",
      "mobile"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  },
  {
    "id": "arduin",
    "name": "Arduin",
    "role": "Đỡ đòn",
    "tier": "T4",
    "base_win_rate": 48.04,
    "ban_rate": 0.1,
    "tags": [
      "high_regeneration",
      "heavy_cc",
      "high_hp"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "omega",
    "name": "Omega",
    "role": "Đỡ đòn",
    "tier": "T4",
    "base_win_rate": 47.55,
    "ban_rate": 0.1,
    "tags": [
      "heavy_cc",
      "high_hp",
      "heavily_armored"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "tachi",
        "name": "Tachi",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "yan",
        "name": "Yan",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "maloch",
        "name": "Maloch",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "zanis",
        "name": "Triệu Vân",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "airi",
        "name": "Airi",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "allain",
        "name": "Allain",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "florentino",
        "name": "Florentino",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "volkath",
        "name": "Volkath",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "murad",
        "name": "Murad",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "ignis",
        "name": "Ignis",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "sephera",
        "name": "Sephera",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "mganga",
        "name": "Mganga",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "kahlii",
        "name": "Kahlii",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "lauriel",
        "name": "Lauriel",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "heino",
        "name": "Heino",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "flowborn_ap",
        "name": "Flowborn",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "goverra",
        "name": "Goverra",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "tulen",
        "name": "Tulen",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "natalya",
        "name": "Natalya",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "yorn",
        "name": "Yorn",
        "bonus": 11.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh. | Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "hayate",
        "name": "Hayate",
        "bonus": 11.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh. | Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      },
      {
        "id": "aya",
        "name": "Aya",
        "bonus": 5.0,
        "reason": "Cấu máu liên tục từ xa khiến Đỡ đòn lùi bước, không thể mở giao tranh."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "lubu",
    "name": "Lữ Bố",
    "role": "Đấu sĩ",
    "tier": "T4",
    "base_win_rate": 48.95,
    "ban_rate": 0.1,
    "tags": [
      "high_regeneration"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "skud",
    "name": "Skud",
    "role": "Đấu sĩ",
    "tier": "T4",
    "base_win_rate": 49.7,
    "ban_rate": 0.1,
    "tags": [
      "burst_physical",
      "dive_tank",
      "burst_magic",
      "high_hp"
    ],
    "counters_me": [],
    "synergies": [
      {
        "id": "zuka",
        "name": "Zuka",
        "bonus": 5.0,
        "reason": "Cùng nhau lao thẳng vào đội hình địch, gây náo loạn tuyến sau."
      },
      {
        "id": "kaine",
        "name": "Kaine",
        "bonus": 5.0,
        "reason": "Cùng nhau lao thẳng vào đội hình địch, gây náo loạn tuyến sau."
      },
      {
        "id": "nakroth",
        "name": "Nakroth",
        "bonus": 5.0,
        "reason": "Cùng nhau lao thẳng vào đội hình địch, gây náo loạn tuyến sau."
      },
      {
        "id": "violet",
        "name": "Violet",
        "bonus": 5.0,
        "reason": "Cùng nhau lao thẳng vào đội hình địch, gây náo loạn tuyến sau."
      },
      {
        "id": "hayate",
        "name": "Hayate",
        "bonus": 5.0,
        "reason": "Cùng nhau lao thẳng vào đội hình địch, gây náo loạn tuyến sau."
      }
    ]
  },
  {
    "id": "amily",
    "name": "Amily",
    "role": "Đấu sĩ",
    "tier": "T4",
    "base_win_rate": 48.72,
    "ban_rate": 0.1,
    "tags": [
      "burst_physical",
      "dmg_reduction"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "charlotte",
    "name": "Charlotte",
    "role": "Đấu sĩ",
    "tier": "T4",
    "base_win_rate": 45.37,
    "ban_rate": 0.1,
    "tags": [
      "high_regeneration",
      "mobile"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  },
  {
    "id": "astrid",
    "name": "Astrid",
    "role": "Đấu sĩ",
    "tier": "T4",
    "base_win_rate": 54.81,
    "ban_rate": 0.1,
    "tags": [
      "high_regeneration",
      "burst_physical"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "ww",
    "name": "Wonder Woman",
    "role": "Đấu sĩ",
    "tier": "T4",
    "base_win_rate": 48.77,
    "ban_rate": 0.1,
    "tags": [
      "high_regeneration",
      "burst_physical"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "rourke",
    "name": "Rourke",
    "role": "Đấu sĩ",
    "tier": "T4",
    "base_win_rate": 52.08,
    "ban_rate": 0.1,
    "tags": [
      "burst_physical",
      "shield_heavy"
    ],
    "counters_me": [
      {
        "id": "maloch",
        "name": "Maloch",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "zanis",
        "name": "Triệu Vân",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "airi",
        "name": "Airi",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "allain",
        "name": "Allain",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "florentino",
        "name": "Florentino",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "volkath",
        "name": "Volkath",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "lauriel",
        "name": "Lauriel",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "yorn",
        "name": "Yorn",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "hayate",
        "name": "Hayate",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      }
    ],
    "synergies": []
  },
  {
    "id": "dextra",
    "name": "Dextra",
    "role": "Đấu sĩ",
    "tier": "T4",
    "base_win_rate": 48.61,
    "ban_rate": 0.1,
    "tags": [
      "high_regeneration",
      "invincible"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "tachi",
    "name": "Tachi",
    "role": "Đấu sĩ",
    "tier": "T4",
    "base_win_rate": 50.59,
    "ban_rate": 0.1,
    "tags": [
      "high_regeneration",
      "continuous_damage",
      "dmg_reduction",
      "mobile",
      "shield_heavy"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "maloch",
        "name": "Maloch",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zanis",
        "name": "Triệu Vân",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "airi",
        "name": "Airi",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "allain",
        "name": "Allain",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "florentino",
        "name": "Florentino",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "volkath",
        "name": "Volkath",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lauriel",
        "name": "Lauriel",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "yorn",
        "name": "Yorn",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "hayate",
        "name": "Hayate",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  },
  {
    "id": "yan",
    "name": "Yan",
    "role": "Đấu sĩ",
    "tier": "T4",
    "base_win_rate": 49.03,
    "ban_rate": 0.1,
    "tags": [
      "high_regeneration",
      "mobile",
      "continuous_damage",
      "dmg_reduction"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  },
  {
    "id": "yena",
    "name": "Yena",
    "role": "Đấu sĩ",
    "tier": "T3",
    "base_win_rate": 47.76,
    "ban_rate": 0.1,
    "tags": [
      "mobile",
      "burst_physical",
      "dmg_reduction"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  },
  {
    "id": "richter",
    "name": "Richter",
    "role": "Đấu sĩ",
    "tier": "T3",
    "base_win_rate": 46.31,
    "ban_rate": 0.1,
    "tags": [
      "burst_physical",
      "invincible"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "boltbaron",
    "name": "Bolt Baron",
    "role": "Đấu sĩ",
    "tier": "T3",
    "base_win_rate": 51.39,
    "ban_rate": 0.1,
    "tags": [
      "mobile",
      "dmg_reduction"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  },
  {
    "id": "zephys",
    "name": "Zephys",
    "role": "Đấu sĩ",
    "tier": "T2",
    "base_win_rate": 49.77,
    "ban_rate": 0.1,
    "tags": [
      "mobile",
      "burst_physical",
      "dmg_reduction"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  },
  {
    "id": "airi",
    "name": "Airi",
    "role": "Đấu sĩ",
    "tier": "T2",
    "base_win_rate": 50.83,
    "ban_rate": 0.1,
    "tags": [
      "true_damage",
      "dmg_reduction",
      "mobile"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  },
  {
    "id": "zuka",
    "name": "Zuka",
    "role": "Đấu sĩ",
    "tier": "T2",
    "base_win_rate": 47.18,
    "ban_rate": 0.1,
    "tags": [
      "assassin_burst",
      "dive",
      "burst_physical",
      "mobile",
      "shield_heavy"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.0,
        "reason": "Sở hữu công cụ bảo vệ tuyệt đối, phá vỡ nhịp lao vào dồn dame của địch."
      },
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "maloch",
        "name": "Maloch",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zanis",
        "name": "Triệu Vân",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "airi",
        "name": "Airi",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "allain",
        "name": "Allain",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "florentino",
        "name": "Florentino",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "volkath",
        "name": "Volkath",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lauriel",
        "name": "Lauriel",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "yorn",
        "name": "Yorn",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "hayate",
        "name": "Hayate",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 11.5,
        "reason": "Sở hữu công cụ bảo vệ tuyệt đối, phá vỡ nhịp lao vào dồn dame của địch. | Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "helen",
        "name": "Helen",
        "bonus": 6.0,
        "reason": "Sở hữu công cụ bảo vệ tuyệt đối, phá vỡ nhịp lao vào dồn dame của địch."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 11.5,
        "reason": "Sở hữu công cụ bảo vệ tuyệt đối, phá vỡ nhịp lao vào dồn dame của địch. | Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": [
      {
        "id": "kaine",
        "name": "Kaine",
        "bonus": 5.0,
        "reason": "Cùng nhau lao thẳng vào đội hình địch, gây náo loạn tuyến sau."
      },
      {
        "id": "nakroth",
        "name": "Nakroth",
        "bonus": 5.0,
        "reason": "Cùng nhau lao thẳng vào đội hình địch, gây náo loạn tuyến sau."
      },
      {
        "id": "violet",
        "name": "Violet",
        "bonus": 5.0,
        "reason": "Cùng nhau lao thẳng vào đội hình địch, gây náo loạn tuyến sau."
      },
      {
        "id": "hayate",
        "name": "Hayate",
        "bonus": 5.0,
        "reason": "Cùng nhau lao thẳng vào đội hình địch, gây náo loạn tuyến sau."
      }
    ]
  },
  {
    "id": "veres",
    "name": "Veres",
    "role": "Đấu sĩ",
    "tier": "T2",
    "base_win_rate": 49.4,
    "ban_rate": 0.1,
    "tags": [
      "high_regeneration",
      "mobile"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  },
  {
    "id": "qi",
    "name": "Qi",
    "role": "Đấu sĩ",
    "tier": "T2",
    "base_win_rate": 50.46,
    "ban_rate": 0.1,
    "tags": [
      "high_regeneration",
      "burst_physical"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "flash",
    "name": "The Flash",
    "role": "Sát thủ",
    "tier": "T4",
    "base_win_rate": 0.45,
    "ban_rate": 0.1,
    "tags": [
      "burst_magic",
      "invincible",
      "mobile"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "bright",
    "name": "Bright",
    "role": "Sát thủ",
    "tier": "T4",
    "base_win_rate": 48.25,
    "ban_rate": 0.1,
    "tags": [
      "burst_physical",
      "invincible"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "kriknak",
    "name": "Kriknak",
    "role": "Sát thủ",
    "tier": "T3",
    "base_win_rate": 0.48,
    "ban_rate": 0.1,
    "tags": [
      "burst_physical",
      "mobile"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  },
  {
    "id": "ignis",
    "name": "Ignis",
    "role": "Pháp sư",
    "tier": "T4",
    "base_win_rate": 45.66,
    "ban_rate": 0.1,
    "tags": [
      "continuous_damage"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "preyta",
    "name": "Preyta",
    "role": "Pháp sư",
    "tier": "T4",
    "base_win_rate": 52.66,
    "ban_rate": 0.1,
    "tags": [],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "darcy",
    "name": "D'Arcy",
    "role": "Pháp sư",
    "tier": "T4",
    "base_win_rate": 46.27,
    "ban_rate": 0.1,
    "tags": [
      "heavy_cc",
      "burst_magic"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "sephera",
    "name": "Sephera",
    "role": "Pháp sư",
    "tier": "T4",
    "base_win_rate": 48.37,
    "ban_rate": 0.1,
    "tags": [
      "high_regeneration",
      "continuous_damage"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "dirak",
    "name": "Dirak",
    "role": "Pháp sư",
    "tier": "T4",
    "base_win_rate": 49.83,
    "ban_rate": 0.1,
    "tags": [
      "heavy_cc"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "iggy",
    "name": "Iggy",
    "role": "Pháp sư",
    "tier": "T3",
    "base_win_rate": 48.55,
    "ban_rate": 0.1,
    "tags": [
      "poke",
      "continuous_damage",
      "mobile"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  },
  {
    "id": "mganga",
    "name": "Mganga",
    "role": "Pháp sư",
    "tier": "T3",
    "base_win_rate": 47.09,
    "ban_rate": 0.1,
    "tags": [
      "high_regeneration",
      "continuous_damage"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "ilumia",
    "name": "Ilumia",
    "role": "Pháp sư",
    "tier": "T3",
    "base_win_rate": 49.88,
    "ban_rate": 0.1,
    "tags": [
      "heavy_cc"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      }
    ]
  },
  {
    "id": "liliana",
    "name": "Liliana",
    "role": "Pháp sư",
    "tier": "T2",
    "base_win_rate": 48.08,
    "ban_rate": 0.1,
    "tags": [
      "burst_magic",
      "mobile"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  },
  {
    "id": "lindis",
    "name": "Lindis",
    "role": "Xạ thủ",
    "tier": "T4",
    "base_win_rate": 47.65,
    "ban_rate": 0.1,
    "tags": [
      "burst_physical"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "celica",
    "name": "Celica",
    "role": "Xạ thủ",
    "tier": "T4",
    "base_win_rate": 46.95,
    "ban_rate": 0.1,
    "tags": [
      "immobile_carry",
      "aoe_burst",
      "shield_heavy"
    ],
    "counters_me": [
      {
        "id": "skud",
        "name": "Skud",
        "bonus": 7.0,
        "reason": "Băng thẳng vào tuyến sau, ép góc và tiêu diệt chủ lực kém cơ động."
      },
      {
        "id": "maloch",
        "name": "Maloch",
        "bonus": 13.0,
        "reason": "Băng thẳng vào tuyến sau, ép góc và tiêu diệt chủ lực kém cơ động. | Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "zanis",
        "name": "Triệu Vân",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "airi",
        "name": "Airi",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "zuka",
        "name": "Zuka",
        "bonus": 7.0,
        "reason": "Băng thẳng vào tuyến sau, ép góc và tiêu diệt chủ lực kém cơ động."
      },
      {
        "id": "allain",
        "name": "Allain",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "florentino",
        "name": "Florentino",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "volkath",
        "name": "Volkath",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "kaine",
        "name": "Kaine",
        "bonus": 7.0,
        "reason": "Băng thẳng vào tuyến sau, ép góc và tiêu diệt chủ lực kém cơ động."
      },
      {
        "id": "nakroth",
        "name": "Nakroth",
        "bonus": 7.0,
        "reason": "Băng thẳng vào tuyến sau, ép góc và tiêu diệt chủ lực kém cơ động."
      },
      {
        "id": "lauriel",
        "name": "Lauriel",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "yorn",
        "name": "Yorn",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "hayate",
        "name": "Hayate",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 7.0,
        "reason": "Băng thẳng vào tuyến sau, ép góc và tiêu diệt chủ lực kém cơ động."
      }
    ],
    "synergies": []
  },
  {
    "id": "erin",
    "name": "Erin",
    "role": "Xạ thủ",
    "tier": "T4",
    "base_win_rate": 48.41,
    "ban_rate": 0.1,
    "tags": [],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "elandorr",
    "name": "Eland'orr",
    "role": "Xạ thủ",
    "tier": "T3",
    "base_win_rate": 47.19,
    "ban_rate": 0.1,
    "tags": [
      "mobile"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  },
  {
    "id": "wisp",
    "name": "Wisp",
    "role": "Xạ thủ",
    "tier": "T3",
    "base_win_rate": 54.18,
    "ban_rate": 0.1,
    "tags": [],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "capheny",
    "name": "Capheny",
    "role": "Xạ thủ",
    "tier": "T3",
    "base_win_rate": 48.29,
    "ban_rate": 0.1,
    "tags": [
      "mobile"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  },
  {
    "id": "thorne",
    "name": "Thorne",
    "role": "Xạ thủ",
    "tier": "T3",
    "base_win_rate": 52.9,
    "ban_rate": 0.1,
    "tags": [],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "teeri",
    "name": "Teeri",
    "role": "Xạ thủ",
    "tier": "T3",
    "base_win_rate": 49.3,
    "ban_rate": 0.1,
    "tags": [],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "slimz",
    "name": "Slimz",
    "role": "Xạ thủ",
    "tier": "T3",
    "base_win_rate": 50.01,
    "ban_rate": 0.1,
    "tags": [],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "laville",
    "name": "Laville",
    "role": "Xạ thủ",
    "tier": "T2",
    "base_win_rate": 51.19,
    "ban_rate": 0.1,
    "tags": [
      "cleanse"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "lumburr",
    "name": "Lumburr",
    "role": "Trợ thủ",
    "tier": "T4",
    "base_win_rate": 52.46,
    "ban_rate": 0.1,
    "tags": [
      "peel_tank",
      "heavy_cc",
      "shield_heavy",
      "dmg_reduction"
    ],
    "counters_me": [
      {
        "id": "chaugnar",
        "name": "Chaugnar",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "maloch",
        "name": "Maloch",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "kilgroth",
        "name": "Kil'Groth",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "zanis",
        "name": "Triệu Vân",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "airi",
        "name": "Airi",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "allain",
        "name": "Allain",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "florentino",
        "name": "Florentino",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "volkath",
        "name": "Volkath",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "lauriel",
        "name": "Lauriel",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "yorn",
        "name": "Yorn",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      },
      {
        "id": "laville",
        "name": "Laville",
        "bonus": 6.5,
        "reason": "Hóa giải hoàn toàn các chiêu thức khống chế diện rộng hoặc bắt lẻ."
      },
      {
        "id": "hayate",
        "name": "Hayate",
        "bonus": 6.0,
        "reason": "Cắt xuyên qua mọi lớp giáp vật lý/phép và khiên ảo của đối phương."
      }
    ],
    "synergies": [
      {
        "id": "iggy",
        "name": "Iggy",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "yue",
        "name": "Yue",
        "bonus": 11.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau. | Bảo kê tận răng, tạo khoảng trống an toàn cho chủ lực đứng bắn."
      },
      {
        "id": "celica",
        "name": "Celica",
        "bonus": 11.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau. | Bảo kê tận răng, tạo khoảng trống an toàn cho chủ lực đứng bắn."
      },
      {
        "id": "yorn",
        "name": "Yorn",
        "bonus": 6.0,
        "reason": "Bảo kê tận răng, tạo khoảng trống an toàn cho chủ lực đứng bắn."
      },
      {
        "id": "elsu",
        "name": "Elsu",
        "bonus": 5.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau."
      },
      {
        "id": "telannas",
        "name": "Tel'Annas",
        "bonus": 11.5,
        "reason": "Khống chế gom địch để đồng đội xả sát thương diện rộng cực đau. | Bảo kê tận răng, tạo khoảng trống an toàn cho chủ lực đứng bắn."
      }
    ]
  },
  {
    "id": "ming",
    "name": "Ming",
    "role": "Trợ thủ",
    "tier": "T4",
    "base_win_rate": 51.39,
    "ban_rate": 0.1,
    "tags": [
      "high_regeneration"
    ],
    "counters_me": [],
    "synergies": []
  },
  {
    "id": "tulen",
    "name": "Tulen",
    "role": "Pháp sư",
    "tier": "T1",
    "base_win_rate": 47.92,
    "ban_rate": 0.01,
    "tags": [
      "continuous_damage",
      "mobile"
    ],
    "counters_me": [
      {
        "id": "baldum",
        "name": "Baldum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ormarr",
        "name": "Ormarr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ybneth",
        "name": "Y'bneth",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "mina",
        "name": "Mina",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "toro",
        "name": "Toro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "roxie",
        "name": "Roxie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "wiro",
        "name": "Wiro",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "thane",
        "name": "Thane",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arduin",
        "name": "Arduin",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omega",
        "name": "Omega",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "superman",
        "name": "Superman",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "omen",
        "name": "Omen",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bijan",
        "name": "Bijan",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arthur",
        "name": "Arthur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "raz",
        "name": "Raz",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "enzo",
        "name": "Enzo",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "darcy",
        "name": "D'Arcy",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dirak",
        "name": "Dirak",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "ilumia",
        "name": "Ilumia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "diaochan",
        "name": "Điêu Thuyền",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lorion",
        "name": "Lorion",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "bonnie",
        "name": "Bonnie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "azzenka",
        "name": "Azzen'Ka",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "aleister",
        "name": "Aleister",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "gildur",
        "name": "Gildur",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "lumburr",
        "name": "Lumburr",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "teemee",
        "name": "Teemee",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "krizzix",
        "name": "Krizzix",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "zip",
        "name": "Zip",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "dyadia",
        "name": "Dyadia",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "cresht",
        "name": "Cresht",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "arum",
        "name": "Arum",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "rouie",
        "name": "Rouie",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "annette",
        "name": "Annette",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "grakk",
        "name": "Grakk",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      },
      {
        "id": "alice",
        "name": "Alice",
        "bonus": 5.5,
        "reason": "Xích cứng mục tiêu, không cho đối phương sử dụng độ cơ động để outplay."
      }
    ],
    "synergies": []
  }
];
