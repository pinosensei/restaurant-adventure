/* Restaurant Adventure – an optional menu, separate from the approved fixed menu.
   Prices are for classroom role-play. Only add image paths when verified photos are ready. */
window.RA = window.RA || {};
RA.WORLD = (function () {
  var countries = [
  {
    "id": "ph",
    "en": "Philippines",
    "ja": "フィリピン",
    "flag": "🇵🇭",
    "theme": "sea"
  },
  {
    "id": "kr",
    "en": "South Korea",
    "ja": "韓国",
    "flag": "🇰🇷",
    "theme": "rose"
  },
  {
    "id": "cn",
    "en": "China",
    "ja": "中国",
    "flag": "🇨🇳",
    "theme": "mango"
  },
  {
    "id": "th",
    "en": "Thailand",
    "ja": "タイ",
    "flag": "🇹🇭",
    "theme": "leaf"
  },
  {
    "id": "in",
    "en": "India",
    "ja": "インド",
    "flag": "🇮🇳",
    "theme": "mango"
  },
  {
    "id": "us",
    "en": "United States",
    "ja": "アメリカ",
    "flag": "🇺🇸",
    "theme": "sea"
  },
  {
    "id": "es",
    "en": "Spain",
    "ja": "スペイン",
    "flag": "🇪🇸",
    "theme": "rose"
  },
  {
    "id": "it",
    "en": "Italy",
    "ja": "イタリア",
    "flag": "🇮🇹",
    "theme": "leaf"
  }
];
  var items = [
  {
    "id": "world-ph-01",
    "image": "images/world/ph/world-ph-01.webp",
    "countryId": "ph",
    "en": "Chicken Adobo",
    "ja": "チキンアドボ",
    "kind": "main",
    "icon": "🍗",
    "price": 820,
    "description": "Chicken simmered with soy sauce, vinegar, and garlic."
  },
  {
    "id": "world-ph-02",
    "image": "images/world/ph/world-ph-02.webp",
    "countryId": "ph",
    "en": "Pork Sinigang",
    "ja": "豚肉のシニガン",
    "kind": "main",
    "icon": "🥣",
    "price": 880,
    "description": "A sour tamarind soup with pork and vegetables."
  },
  {
    "id": "world-ph-03",
    "image": "images/world/ph/world-ph-03.webp",
    "countryId": "ph",
    "en": "Sisig",
    "ja": "シシグ",
    "kind": "main",
    "icon": "🍳",
    "price": 850,
    "description": "Chopped pork served on a sizzling plate."
  },
  {
    "id": "world-ph-04",
    "image": "images/world/ph/world-ph-04.webp",
    "countryId": "ph",
    "en": "Pancit Bihon",
    "ja": "パンシット・ビーフン",
    "kind": "main",
    "icon": "🍜",
    "price": 720,
    "description": "Stir-fried rice noodles with vegetables and meat."
  },
  {
    "id": "world-ph-05",
    "image": "images/world/ph/world-ph-05.webp",
    "countryId": "ph",
    "en": "Lumpiang Shanghai",
    "ja": "ルンピアン・シャンハイ（春巻き）",
    "kind": "side",
    "icon": "🥢",
    "price": 480,
    "description": "Small, crispy spring rolls with a savory filling."
  },
  {
    "id": "world-ph-06",
    "image": "images/world/ph/world-ph-06.webp",
    "countryId": "ph",
    "en": "Chicken Inasal",
    "ja": "チキンイナサル",
    "kind": "main",
    "icon": "🍗",
    "price": 890,
    "description": "Filipino grilled chicken with a citrus marinade."
  },
  {
    "id": "world-ph-07",
    "image": "images/world/ph/world-ph-07.webp",
    "countryId": "ph",
    "en": "Kare-Kare",
    "ja": "カレカレ",
    "kind": "main",
    "icon": "🍲",
    "price": 950,
    "description": "A rich stew with vegetables and peanut sauce."
  },
  {
    "id": "world-ph-08",
    "image": "images/world/ph/world-ph-08.webp",
    "countryId": "ph",
    "en": "Lechon",
    "ja": "レチョン",
    "kind": "main",
    "icon": "🍖",
    "price": 980,
    "description": "Roast pork with crisp skin."
  },
  {
    "id": "world-ph-09",
    "image": "images/world/ph/world-ph-09.webp",
    "countryId": "ph",
    "en": "Halo-halo",
    "ja": "ハロハロ",
    "kind": "dessert",
    "icon": "🍧",
    "price": 620,
    "description": "Shaved ice with milk, sweet toppings, and ube ice cream."
  },
  {
    "id": "world-ph-10",
    "image": "images/world/ph/world-ph-10.webp",
    "countryId": "ph",
    "en": "Leche Flan",
    "ja": "レチェフラン（カラメルプリン）",
    "kind": "dessert",
    "icon": "🍮",
    "price": 440,
    "description": "Creamy Filipino caramel custard."
  },
  {
    "id": "world-kr-01",
    "image": "images/world/kr/world-kr-01.webp",
    "countryId": "kr",
    "en": "Bibimbap",
    "ja": "ビビンバ",
    "kind": "main",
    "icon": "🍚",
    "price": 820,
    "description": "A bowl of rice with vegetables and savory toppings."
  },
  {
    "id": "world-kr-02",
    "image": "images/world/kr/world-kr-02.webp",
    "countryId": "kr",
    "en": "Bulgogi",
    "ja": "プルコギ",
    "kind": "main",
    "icon": "🥩",
    "price": 980,
    "description": "Thin slices of marinated beef."
  },
  {
    "id": "world-kr-03",
    "image": "images/world/kr/world-kr-03.webp",
    "countryId": "kr",
    "en": "Tteokbokki",
    "ja": "トッポッキ",
    "kind": "side",
    "icon": "🌶️",
    "price": 580,
    "description": "Chewy Korean rice cakes in a spicy sauce."
  },
  {
    "id": "world-kr-04",
    "image": "images/world/kr/world-kr-04.webp",
    "countryId": "kr",
    "en": "Gimbap",
    "ja": "キンパ",
    "kind": "main",
    "icon": "🍙",
    "price": 680,
    "description": "Rice and fillings rolled in seaweed."
  },
  {
    "id": "world-kr-05",
    "image": "images/world/kr/world-kr-05.webp",
    "countryId": "kr",
    "en": "Japchae",
    "ja": "チャプチェ",
    "kind": "main",
    "icon": "🍜",
    "price": 760,
    "description": "Stir-fried glass noodles and vegetables."
  },
  {
    "id": "world-kr-06",
    "image": "images/world/kr/world-kr-06.webp",
    "countryId": "kr",
    "en": "Kimchi Jjigae",
    "ja": "キムチチゲ",
    "kind": "main",
    "icon": "🍲",
    "price": 860,
    "description": "A hot stew made with kimchi."
  },
  {
    "id": "world-kr-07",
    "image": "images/world/kr/world-kr-07.webp",
    "countryId": "kr",
    "en": "Korean Fried Chicken",
    "ja": "韓国風フライドチキン",
    "kind": "main",
    "icon": "🍗",
    "price": 850,
    "description": "Crunchy fried chicken with a sweet and spicy glaze."
  },
  {
    "id": "world-kr-08",
    "image": "images/world/kr/world-kr-08.webp",
    "countryId": "kr",
    "en": "Kimchi",
    "ja": "キムチ",
    "kind": "side",
    "icon": "🥬",
    "price": 320,
    "description": "Spicy fermented vegetables."
  },
  {
    "id": "world-kr-09",
    "image": "images/world/kr/world-kr-09.webp",
    "countryId": "kr",
    "en": "Bingsu",
    "ja": "ピンス（韓国風かき氷）",
    "kind": "dessert",
    "icon": "🍧",
    "price": 660,
    "description": "Fine shaved ice with sweet toppings."
  },
  {
    "id": "world-kr-10",
    "image": "images/world/kr/world-kr-10.webp",
    "countryId": "kr",
    "en": "Hotteok",
    "ja": "ホットク",
    "kind": "dessert",
    "icon": "🥞",
    "price": 390,
    "description": "A warm pancake with a sweet filling."
  },
  {
    "id": "world-cn-01",
    "image": "images/world/cn/world-cn-01.webp",
    "countryId": "cn",
    "en": "Peking Duck",
    "ja": "北京ダック",
    "kind": "main",
    "icon": "🍗",
    "price": 1280,
    "description": "Roast duck served with thin pancakes."
  },
  {
    "id": "world-cn-02",
    "image": "images/world/cn/world-cn-02.webp",
    "countryId": "cn",
    "en": "Mapo Tofu",
    "ja": "麻婆豆腐",
    "kind": "main",
    "icon": "🌶️",
    "price": 780,
    "description": "Tofu in a spicy Sichuan sauce."
  },
  {
    "id": "world-cn-03",
    "image": "images/world/cn/world-cn-03.webp",
    "countryId": "cn",
    "en": "Kung Pao Chicken",
    "ja": "宮保鶏丁（鶏肉とピーナッツの炒め物）",
    "kind": "main",
    "icon": "🍗",
    "price": 890,
    "description": "A spicy chicken stir-fry with peanuts."
  },
  {
    "id": "world-cn-04",
    "image": "images/world/cn/world-cn-04.webp",
    "countryId": "cn",
    "en": "Jiaozi",
    "ja": "餃子",
    "kind": "side",
    "icon": "🥟",
    "price": 560,
    "description": "Chinese dumplings with a savory filling."
  },
  {
    "id": "world-cn-05",
    "image": "images/world/cn/world-cn-05.webp",
    "countryId": "cn",
    "en": "Xiaolongbao",
    "ja": "小籠包",
    "kind": "side",
    "icon": "🥟",
    "price": 680,
    "description": "Steamed dumplings filled with hot soup."
  },
  {
    "id": "world-cn-06",
    "image": "images/world/cn/world-cn-06.webp",
    "countryId": "cn",
    "en": "Char Siu",
    "ja": "広東風チャーシュー",
    "kind": "main",
    "icon": "🍖",
    "price": 880,
    "description": "Sweet and savory Cantonese roast pork."
  },
  {
    "id": "world-cn-07",
    "image": "images/world/cn/world-cn-07.webp",
    "countryId": "cn",
    "en": "Dan Dan Noodles",
    "ja": "担担麺",
    "kind": "main",
    "icon": "🍜",
    "price": 840,
    "description": "Sichuan noodles with a spicy sauce."
  },
  {
    "id": "world-cn-08",
    "image": "images/world/cn/world-cn-08.webp",
    "countryId": "cn",
    "en": "Scallion Pancake",
    "ja": "葱油餅（青ねぎの薄焼き）",
    "kind": "side",
    "icon": "🫓",
    "price": 460,
    "description": "A flaky savory pancake with green onions."
  },
  {
    "id": "world-cn-09",
    "image": "images/world/cn/world-cn-09.webp",
    "countryId": "cn",
    "en": "Tangyuan",
    "ja": "湯円（もち米の団子）",
    "kind": "dessert",
    "icon": "🥣",
    "price": 480,
    "description": "Glutinous rice balls served in a warm sweet soup."
  },
  {
    "id": "world-cn-10",
    "image": "images/world/cn/world-cn-10.webp",
    "countryId": "cn",
    "en": "Sesame Balls",
    "ja": "ごま団子",
    "kind": "dessert",
    "icon": "🍡",
    "price": 430,
    "description": "Fried rice-flour balls coated in sesame seeds."
  },
  {
    "id": "world-th-01",
    "image": "images/world/th/world-th-01.webp",
    "countryId": "th",
    "en": "Pad Thai",
    "ja": "パッタイ",
    "kind": "main",
    "icon": "🍜",
    "price": 780,
    "description": "Tamarind-flavored stir-fried rice noodles."
  },
  {
    "id": "world-th-02",
    "image": "images/world/th/world-th-02.webp",
    "countryId": "th",
    "en": "Tom Yum Goong",
    "ja": "トムヤムクン",
    "kind": "main",
    "icon": "🥣",
    "price": 880,
    "description": "A hot and sour Thai shrimp soup."
  },
  {
    "id": "world-th-03",
    "image": "images/world/th/world-th-03.webp",
    "countryId": "th",
    "en": "Green Curry",
    "ja": "グリーンカレー",
    "kind": "main",
    "icon": "🍛",
    "price": 870,
    "description": "Thai green curry made with coconut milk."
  },
  {
    "id": "world-th-04",
    "image": "images/world/th/world-th-04.webp",
    "countryId": "th",
    "en": "Pad Kra Pao",
    "ja": "ガパオライス",
    "kind": "main",
    "icon": "🍚",
    "price": 790,
    "description": "Meat stir-fried with holy basil, served with rice."
  },
  {
    "id": "world-th-05",
    "image": "images/world/th/world-th-05.webp",
    "countryId": "th",
    "en": "Som Tam",
    "ja": "ソムタム（青パパイヤサラダ）",
    "kind": "side",
    "icon": "🥗",
    "price": 590,
    "description": "A spicy green papaya salad."
  },
  {
    "id": "world-th-06",
    "image": "images/world/th/world-th-06.webp",
    "countryId": "th",
    "en": "Chicken Satay",
    "ja": "チキンサテー",
    "kind": "side",
    "icon": "🍢",
    "price": 640,
    "description": "Grilled chicken skewers with a dipping sauce."
  },
  {
    "id": "world-th-07",
    "image": "images/world/th/world-th-07.webp",
    "countryId": "th",
    "en": "Khao Soi",
    "ja": "カオソーイ",
    "kind": "main",
    "icon": "🍜",
    "price": 920,
    "description": "Northern Thai curry noodles, topped with crispy noodles."
  },
  {
    "id": "world-th-08",
    "image": "images/world/th/world-th-08.webp",
    "countryId": "th",
    "en": "Massaman Curry",
    "ja": "マッサマンカレー",
    "kind": "main",
    "icon": "🍛",
    "price": 940,
    "description": "A fragrant curry with coconut milk and potatoes."
  },
  {
    "id": "world-th-09",
    "image": "images/world/th/world-th-09.webp",
    "countryId": "th",
    "en": "Mango Sticky Rice",
    "ja": "マンゴースティッキーライス",
    "kind": "dessert",
    "icon": "🥭",
    "price": 610,
    "description": "Ripe mango with sweet coconut sticky rice."
  },
  {
    "id": "world-th-10",
    "image": "images/world/th/world-th-10.webp",
    "countryId": "th",
    "en": "Khanom Krok",
    "ja": "カノムクロック（ココナッツ菓子）",
    "kind": "dessert",
    "icon": "🥥",
    "price": 450,
    "description": "Small coconut and rice cakes cooked in a round pan."
  },
  {
    "id": "world-in-01",
    "image": "images/world/in/world-in-01.webp",
    "countryId": "in",
    "en": "Chicken Biryani",
    "ja": "チキンビリヤニ",
    "kind": "main",
    "icon": "🍚",
    "price": 950,
    "description": "A fragrant rice dish with spices and chicken."
  },
  {
    "id": "world-in-02",
    "image": "images/world/in/world-in-02.webp",
    "countryId": "in",
    "en": "Butter Chicken",
    "ja": "バターチキン",
    "kind": "main",
    "icon": "🍛",
    "price": 940,
    "description": "Chicken in a creamy tomato sauce."
  },
  {
    "id": "world-in-03",
    "image": "images/world/in/world-in-03.webp",
    "countryId": "in",
    "en": "Masala Dosa",
    "ja": "マサラドーサ",
    "kind": "main",
    "icon": "🫓",
    "price": 820,
    "description": "A crisp South Indian crepe with spiced potato filling."
  },
  {
    "id": "world-in-04",
    "image": "images/world/in/world-in-04.webp",
    "countryId": "in",
    "en": "Chana Masala",
    "ja": "チャナマサラ（ひよこ豆のカレー）",
    "kind": "main",
    "icon": "🍛",
    "price": 780,
    "description": "Chickpeas cooked with tomatoes and spices."
  },
  {
    "id": "world-in-05",
    "image": "images/world/in/world-in-05.webp",
    "countryId": "in",
    "en": "Palak Paneer",
    "ja": "パラクパニール",
    "kind": "main",
    "icon": "🥬",
    "price": 880,
    "description": "Indian cheese cubes in a spinach sauce."
  },
  {
    "id": "world-in-06",
    "image": "images/world/in/world-in-06.webp",
    "countryId": "in",
    "en": "Vegetable Samosa",
    "ja": "野菜サモサ",
    "kind": "side",
    "icon": "🥟",
    "price": 420,
    "description": "A crisp pastry with a spiced vegetable filling."
  },
  {
    "id": "world-in-07",
    "image": "images/world/in/world-in-07.webp",
    "countryId": "in",
    "en": "Garlic Naan",
    "ja": "ガーリックナン",
    "kind": "side",
    "icon": "🫓",
    "price": 390,
    "description": "Soft flatbread flavored with garlic."
  },
  {
    "id": "world-in-08",
    "image": "images/world/in/world-in-08.webp",
    "countryId": "in",
    "en": "Idli with Sambar",
    "ja": "イドゥリとサンバル",
    "kind": "main",
    "icon": "🍲",
    "price": 690,
    "description": "Steamed rice cakes with a spiced lentil stew."
  },
  {
    "id": "world-in-09",
    "image": "images/world/in/world-in-09.webp",
    "countryId": "in",
    "en": "Gulab Jamun",
    "ja": "グラブジャムン",
    "kind": "dessert",
    "icon": "🍯",
    "price": 470,
    "description": "Soft milk-based sweets soaked in syrup."
  },
  {
    "id": "world-in-10",
    "image": "images/world/in/world-in-10.webp",
    "countryId": "in",
    "en": "Jalebi",
    "ja": "ジャレビ",
    "kind": "dessert",
    "icon": "🍯",
    "price": 440,
    "description": "Crispy coils of fried batter soaked in syrup."
  },
  {
    "id": "world-us-01",
    "image": "images/world/us/world-us-01.webp",
    "countryId": "us",
    "en": "Cheeseburger",
    "ja": "チーズバーガー",
    "kind": "main",
    "icon": "🍔",
    "price": 740,
    "description": "A beef burger topped with cheese."
  },
  {
    "id": "world-us-02",
    "image": "images/world/us/world-us-02.webp",
    "countryId": "us",
    "en": "Buffalo Wings",
    "ja": "バッファローウィング",
    "kind": "side",
    "icon": "🍗",
    "price": 620,
    "description": "Chicken wings tossed in a tangy, spicy sauce."
  },
  {
    "id": "world-us-03",
    "image": "images/world/us/world-us-03.webp",
    "countryId": "us",
    "en": "Mac and Cheese",
    "ja": "マカロニ＆チーズ",
    "kind": "side",
    "icon": "🧀",
    "price": 650,
    "description": "Macaroni with a creamy cheese sauce."
  },
  {
    "id": "world-us-04",
    "image": "images/world/us/world-us-04.webp",
    "countryId": "us",
    "en": "Barbecue Ribs",
    "ja": "バーベキューリブ",
    "kind": "main",
    "icon": "🍖",
    "price": 1250,
    "description": "Slow-cooked ribs brushed with barbecue sauce."
  },
  {
    "id": "world-us-05",
    "image": "images/world/us/world-us-05.webp",
    "countryId": "us",
    "en": "Lobster Roll",
    "ja": "ロブスターロール",
    "kind": "main",
    "icon": "🦞",
    "price": 1190,
    "description": "Lobster meat served in a split bun."
  },
  {
    "id": "world-us-06",
    "image": "images/world/us/world-us-06.webp",
    "countryId": "us",
    "en": "New England Clam Chowder",
    "ja": "ニューイングランド風クラムチャウダー",
    "kind": "main",
    "icon": "🥣",
    "price": 720,
    "description": "A creamy soup with clams and potatoes."
  },
  {
    "id": "world-us-07",
    "image": "images/world/us/world-us-07.webp",
    "countryId": "us",
    "en": "Pulled Pork Sandwich",
    "ja": "プルドポークサンド",
    "kind": "main",
    "icon": "🥪",
    "price": 840,
    "description": "Slow-cooked shredded pork in a sandwich."
  },
  {
    "id": "world-us-08",
    "image": "images/world/us/world-us-08.webp",
    "countryId": "us",
    "en": "Corn Dog",
    "ja": "アメリカンドッグ",
    "kind": "side",
    "icon": "🌭",
    "price": 390,
    "description": "A hot dog coated in fried cornmeal batter."
  },
  {
    "id": "world-us-09",
    "image": "images/world/us/world-us-09.webp",
    "countryId": "us",
    "en": "Apple Pie",
    "ja": "アップルパイ",
    "kind": "dessert",
    "icon": "🥧",
    "price": 500,
    "description": "A baked pie with a spiced apple filling."
  },
  {
    "id": "world-us-10",
    "image": "images/world/us/world-us-10.webp",
    "countryId": "us",
    "en": "New York Cheesecake",
    "ja": "ニューヨークチーズケーキ",
    "kind": "dessert",
    "icon": "🍰",
    "price": 570,
    "description": "A rich, dense baked cheesecake."
  },
  {
    "id": "world-es-01",
    "image": "images/world/es/world-es-01.webp",
    "countryId": "es",
    "en": "Paella Valenciana",
    "ja": "パエリア・バレンシアーナ",
    "kind": "main",
    "icon": "🥘",
    "price": 1060,
    "description": "Valencian rice traditionally cooked with chicken, rabbit, and beans."
  },
  {
    "id": "world-es-02",
    "image": "images/world/es/world-es-02.webp",
    "countryId": "es",
    "en": "Tortilla Española",
    "ja": "スペイン風オムレツ",
    "kind": "side",
    "icon": "🍳",
    "price": 560,
    "description": "A thick Spanish omelet made with potatoes."
  },
  {
    "id": "world-es-03",
    "image": "images/world/es/world-es-03.webp",
    "countryId": "es",
    "en": "Gazpacho",
    "ja": "ガスパチョ",
    "kind": "side",
    "icon": "🥣",
    "price": 520,
    "description": "A chilled tomato and vegetable soup."
  },
  {
    "id": "world-es-04",
    "image": "images/world/es/world-es-04.webp",
    "countryId": "es",
    "en": "Patatas Bravas",
    "ja": "パタタス・ブラバス",
    "kind": "side",
    "icon": "🥔",
    "price": 470,
    "description": "Fried potatoes with a spicy sauce."
  },
  {
    "id": "world-es-05",
    "image": "images/world/es/world-es-05.webp",
    "countryId": "es",
    "en": "Gambas al Ajillo",
    "ja": "エビのアヒージョ",
    "kind": "side",
    "icon": "🦐",
    "price": 760,
    "description": "Shrimp cooked with garlic and olive oil."
  },
  {
    "id": "world-es-06",
    "image": "images/world/es/world-es-06.webp",
    "countryId": "es",
    "en": "Croquetas de Jamón",
    "ja": "生ハムのクロケッタ",
    "kind": "side",
    "icon": "🥐",
    "price": 590,
    "description": "Creamy Spanish ham croquettes with crisp crumbs."
  },
  {
    "id": "world-es-07",
    "image": "images/world/es/world-es-07.webp",
    "countryId": "es",
    "en": "Pulpo a la Gallega",
    "ja": "ガリシア風タコ",
    "kind": "main",
    "icon": "🐙",
    "price": 890,
    "description": "Galician-style octopus with paprika and olive oil."
  },
  {
    "id": "world-es-08",
    "image": "images/world/es/world-es-08.webp",
    "countryId": "es",
    "en": "Cocido Madrileño",
    "ja": "コシード・マドリレーニョ",
    "kind": "main",
    "icon": "🍲",
    "price": 980,
    "description": "A Madrid-style stew with chickpeas, meat, and vegetables."
  },
  {
    "id": "world-es-09",
    "image": "images/world/es/world-es-09.webp",
    "countryId": "es",
    "en": "Churros with Chocolate",
    "ja": "チュロスとホットチョコレート",
    "kind": "dessert",
    "icon": "🍫",
    "price": 520,
    "description": "Fried pastry sticks served with chocolate for dipping."
  },
  {
    "id": "world-es-10",
    "image": "images/world/es/world-es-10.webp",
    "countryId": "es",
    "en": "Crema Catalana",
    "ja": "クレマ・カタラナ",
    "kind": "dessert",
    "icon": "🍮",
    "price": 550,
    "description": "A Catalan custard with crisp caramelized sugar."
  },
  {
    "id": "world-it-01",
    "image": "images/world/it/world-it-01.webp",
    "countryId": "it",
    "en": "Margherita Pizza",
    "ja": "マルゲリータピザ",
    "kind": "main",
    "icon": "🍕",
    "price": 980,
    "description": "Pizza with tomato, mozzarella, and basil."
  },
  {
    "id": "world-it-02",
    "image": "images/world/it/world-it-02.webp",
    "countryId": "it",
    "en": "Spaghetti Carbonara",
    "ja": "スパゲッティ・カルボナーラ",
    "kind": "main",
    "icon": "🍝",
    "price": 920,
    "description": "Pasta with egg, cheese, cured pork, and black pepper."
  },
  {
    "id": "world-it-03",
    "image": "images/world/it/world-it-03.webp",
    "countryId": "it",
    "en": "Porcini Risotto",
    "ja": "ポルチーニのリゾット",
    "kind": "main",
    "icon": "🍚",
    "price": 990,
    "description": "Creamy Italian rice with porcini mushrooms."
  },
  {
    "id": "world-it-04",
    "image": "images/world/it/world-it-04.webp",
    "countryId": "it",
    "en": "Lasagna Bolognese",
    "ja": "ラザニア・ボロネーゼ",
    "kind": "main",
    "icon": "🍝",
    "price": 1050,
    "description": "Layers of pasta, meat sauce, and béchamel."
  },
  {
    "id": "world-it-05",
    "image": "images/world/it/world-it-05.webp",
    "countryId": "it",
    "en": "Basil Pesto Gnocchi",
    "ja": "バジルペーストのニョッキ",
    "kind": "main",
    "icon": "🥔",
    "price": 910,
    "description": "Soft little potato dumplings with basil pesto."
  },
  {
    "id": "world-it-06",
    "image": "images/world/it/world-it-06.webp",
    "countryId": "it",
    "en": "Caprese Salad",
    "ja": "カプレーゼ",
    "kind": "side",
    "icon": "🍅",
    "price": 620,
    "description": "Tomatoes, fresh mozzarella, and basil."
  },
  {
    "id": "world-it-07",
    "image": "images/world/it/world-it-07.webp",
    "countryId": "it",
    "en": "Arancini",
    "ja": "アランチーニ（ライスコロッケ）",
    "kind": "side",
    "icon": "🍙",
    "price": 540,
    "description": "Sicilian rice balls with a savory filling and crispy coating."
  },
  {
    "id": "world-it-08",
    "image": "images/world/it/world-it-08.webp",
    "countryId": "it",
    "en": "Bruschetta",
    "ja": "ブルスケッタ",
    "kind": "side",
    "icon": "🍞",
    "price": 490,
    "description": "Grilled bread topped with tomatoes and herbs."
  },
  {
    "id": "world-it-09",
    "image": "images/world/it/world-it-09.webp",
    "countryId": "it",
    "en": "Tiramisu",
    "ja": "ティラミス",
    "kind": "dessert",
    "icon": "🍰",
    "price": 590,
    "description": "Coffee-soaked biscuits layered with mascarpone cream."
  },
  {
    "id": "world-it-10",
    "image": "images/world/it/world-it-10.webp",
    "countryId": "it",
    "en": "Gelato",
    "ja": "ジェラート",
    "kind": "dessert",
    "icon": "🍨",
    "price": 470,
    "description": "A smooth, dense Italian frozen dessert."
  }
];
  var grammar = {
  "world-ph-01": {
    "one": "a serving of chicken adobo",
    "many": "servings of chicken adobo"
  },
  "world-ph-02": {
    "one": "a bowl of pork sinigang",
    "many": "bowls of pork sinigang"
  },
  "world-ph-03": {
    "one": "a plate of sisig",
    "many": "plates of sisig"
  },
  "world-ph-04": {
    "one": "a plate of pancit bihon",
    "many": "plates of pancit bihon"
  },
  "world-ph-05": {
    "one": "an order of lumpiang Shanghai",
    "many": "orders of lumpiang Shanghai"
  },
  "world-ph-06": {
    "one": "a serving of chicken inasal",
    "many": "servings of chicken inasal"
  },
  "world-ph-07": {
    "one": "a bowl of kare-kare",
    "many": "bowls of kare-kare"
  },
  "world-ph-08": {
    "one": "a serving of lechon",
    "many": "servings of lechon"
  },
  "world-ph-09": {
    "one": "a cup of halo-halo",
    "many": "cups of halo-halo"
  },
  "world-ph-10": {
    "one": "a slice of leche flan",
    "many": "slices of leche flan"
  },
  "world-kr-01": {
    "one": "a bowl of bibimbap",
    "many": "bowls of bibimbap"
  },
  "world-kr-02": {
    "one": "a serving of bulgogi",
    "many": "servings of bulgogi"
  },
  "world-kr-03": {
    "one": "an order of tteokbokki",
    "many": "orders of tteokbokki"
  },
  "world-kr-04": {
    "one": "a roll of gimbap",
    "many": "rolls of gimbap"
  },
  "world-kr-05": {
    "one": "a plate of japchae",
    "many": "plates of japchae"
  },
  "world-kr-06": {
    "one": "a bowl of kimchi jjigae",
    "many": "bowls of kimchi jjigae"
  },
  "world-kr-07": {
    "one": "an order of Korean fried chicken",
    "many": "orders of Korean fried chicken"
  },
  "world-kr-08": {
    "one": "a side of kimchi",
    "many": "sides of kimchi"
  },
  "world-kr-09": {
    "one": "a bowl of bingsu",
    "many": "bowls of bingsu"
  },
  "world-kr-10": {
    "one": "a hotteok",
    "many": "hotteok pancakes"
  },
  "world-cn-01": {
    "one": "a serving of Peking duck",
    "many": "servings of Peking duck"
  },
  "world-cn-02": {
    "one": "a serving of mapo tofu",
    "many": "servings of mapo tofu"
  },
  "world-cn-03": {
    "one": "a serving of kung pao chicken",
    "many": "servings of kung pao chicken"
  },
  "world-cn-04": {
    "one": "an order of jiaozi",
    "many": "orders of jiaozi"
  },
  "world-cn-05": {
    "one": "an order of xiaolongbao",
    "many": "orders of xiaolongbao"
  },
  "world-cn-06": {
    "one": "a serving of char siu",
    "many": "servings of char siu"
  },
  "world-cn-07": {
    "one": "a bowl of dan dan noodles",
    "many": "bowls of dan dan noodles"
  },
  "world-cn-08": {
    "one": "a scallion pancake",
    "many": "scallion pancakes"
  },
  "world-cn-09": {
    "one": "a bowl of tangyuan",
    "many": "bowls of tangyuan"
  },
  "world-cn-10": {
    "one": "an order of sesame balls",
    "many": "orders of sesame balls"
  },
  "world-th-01": {
    "one": "a plate of pad Thai",
    "many": "plates of pad Thai"
  },
  "world-th-02": {
    "one": "a bowl of tom yum goong",
    "many": "bowls of tom yum goong"
  },
  "world-th-03": {
    "one": "a serving of green curry",
    "many": "servings of green curry"
  },
  "world-th-04": {
    "one": "a plate of pad kra pao",
    "many": "plates of pad kra pao"
  },
  "world-th-05": {
    "one": "a serving of som tam",
    "many": "servings of som tam"
  },
  "world-th-06": {
    "one": "an order of chicken satay",
    "many": "orders of chicken satay"
  },
  "world-th-07": {
    "one": "a bowl of khao soi",
    "many": "bowls of khao soi"
  },
  "world-th-08": {
    "one": "a serving of massaman curry",
    "many": "servings of massaman curry"
  },
  "world-th-09": {
    "one": "a serving of mango sticky rice",
    "many": "servings of mango sticky rice"
  },
  "world-th-10": {
    "one": "an order of khanom krok",
    "many": "orders of khanom krok"
  },
  "world-in-01": {
    "one": "a plate of chicken biryani",
    "many": "plates of chicken biryani"
  },
  "world-in-02": {
    "one": "a serving of butter chicken",
    "many": "servings of butter chicken"
  },
  "world-in-03": {
    "one": "a masala dosa",
    "many": "masala dosas"
  },
  "world-in-04": {
    "one": "a bowl of chana masala",
    "many": "bowls of chana masala"
  },
  "world-in-05": {
    "one": "a serving of palak paneer",
    "many": "servings of palak paneer"
  },
  "world-in-06": {
    "one": "a vegetable samosa",
    "many": "vegetable samosas"
  },
  "world-in-07": {
    "one": "an order of garlic naan",
    "many": "orders of garlic naan"
  },
  "world-in-08": {
    "one": "a serving of idli with sambar",
    "many": "servings of idli with sambar"
  },
  "world-in-09": {
    "one": "a serving of gulab jamun",
    "many": "servings of gulab jamun"
  },
  "world-in-10": {
    "one": "an order of jalebi",
    "many": "orders of jalebi"
  },
  "world-us-01": {
    "one": "a cheeseburger",
    "many": "cheeseburgers"
  },
  "world-us-02": {
    "one": "an order of Buffalo wings",
    "many": "orders of Buffalo wings"
  },
  "world-us-03": {
    "one": "a serving of mac and cheese",
    "many": "servings of mac and cheese"
  },
  "world-us-04": {
    "one": "an order of barbecue ribs",
    "many": "orders of barbecue ribs"
  },
  "world-us-05": {
    "one": "a lobster roll",
    "many": "lobster rolls"
  },
  "world-us-06": {
    "one": "a bowl of New England clam chowder",
    "many": "bowls of New England clam chowder"
  },
  "world-us-07": {
    "one": "a pulled pork sandwich",
    "many": "pulled pork sandwiches"
  },
  "world-us-08": {
    "one": "a corn dog",
    "many": "corn dogs"
  },
  "world-us-09": {
    "one": "a slice of apple pie",
    "many": "slices of apple pie"
  },
  "world-us-10": {
    "one": "a slice of New York cheesecake",
    "many": "slices of New York cheesecake"
  },
  "world-es-01": {
    "one": "a serving of paella Valenciana",
    "many": "servings of paella Valenciana"
  },
  "world-es-02": {
    "one": "a slice of tortilla española",
    "many": "slices of tortilla española"
  },
  "world-es-03": {
    "one": "a bowl of gazpacho",
    "many": "bowls of gazpacho"
  },
  "world-es-04": {
    "one": "an order of patatas bravas",
    "many": "orders of patatas bravas"
  },
  "world-es-05": {
    "one": "an order of gambas al ajillo",
    "many": "orders of gambas al ajillo"
  },
  "world-es-06": {
    "one": "an order of croquetas de jamón",
    "many": "orders of croquetas de jamón"
  },
  "world-es-07": {
    "one": "a serving of pulpo a la gallega",
    "many": "servings of pulpo a la gallega"
  },
  "world-es-08": {
    "one": "a bowl of cocido madrileño",
    "many": "bowls of cocido madrileño"
  },
  "world-es-09": {
    "one": "an order of churros with chocolate",
    "many": "orders of churros with chocolate"
  },
  "world-es-10": {
    "one": "a serving of crema catalana",
    "many": "servings of crema catalana"
  },
  "world-it-01": {
    "one": "a Margherita pizza",
    "many": "Margherita pizzas"
  },
  "world-it-02": {
    "one": "a plate of spaghetti carbonara",
    "many": "plates of spaghetti carbonara"
  },
  "world-it-03": {
    "one": "a serving of porcini risotto",
    "many": "servings of porcini risotto"
  },
  "world-it-04": {
    "one": "a serving of lasagna Bolognese",
    "many": "servings of lasagna Bolognese"
  },
  "world-it-05": {
    "one": "a plate of basil pesto gnocchi",
    "many": "plates of basil pesto gnocchi"
  },
  "world-it-06": {
    "one": "a Caprese salad",
    "many": "Caprese salads"
  },
  "world-it-07": {
    "one": "an order of arancini",
    "many": "orders of arancini"
  },
  "world-it-08": {
    "one": "an order of bruschetta",
    "many": "orders of bruschetta"
  },
  "world-it-09": {
    "one": "a slice of tiramisu",
    "many": "slices of tiramisu"
  },
  "world-it-10": {
    "one": "a scoop of gelato",
    "many": "scoops of gelato"
  }
};
  var category = { id:"world", en:"🌍 World Menu", ja:"世界の料理", count:countries.length };
  var byId = Object.create(null), countryById = Object.create(null);
  items.forEach(function (item) { byId[item.id] = item; });
  countries.forEach(function (country) { countryById[country.id] = country; });
  return {
    category:category, countries:countries, items:items, grammar:grammar,
    byId:byId, countryById:countryById,
    itemsFor:function (id) { return items.filter(function (item) { return item.countryId === id; }); }
  };
})();
