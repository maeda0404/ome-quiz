// 300 curated quiz questions. 10 questions per day for 30 days.
const QUESTIONS = [
  {
    "category": "建設・土木",
    "level": "上級",
    "question": "コンクリートの水セメント比とは？",
    "choices": [
      "砂と砂利の質量比",
      "水とセメントの質量比",
      "水と砂の体積比"
    ],
    "answer": 1,
    "explanation": "一般に水セメント比が小さいほど圧縮強度は高くなる傾向です。"
  },
  {
    "category": "健康・生活",
    "level": "中級",
    "question": "体内時計の調整に重要な外部刺激は？",
    "choices": [
      "音量",
      "光",
      "湿度だけ"
    ],
    "answer": 1,
    "explanation": "朝の光は生活リズムを整える助けになります。"
  },
  {
    "category": "科学・物理",
    "level": "初級",
    "question": "空が青く見える主な理由は？",
    "choices": [
      "海の色が映る",
      "短い波長の光が散乱しやすい",
      "宇宙が青い"
    ],
    "answer": 1,
    "explanation": "大気中で青い光が散乱しやすいためです。"
  },
  {
    "category": "地理・日本",
    "level": "中級",
    "question": "日本で最も長い川は？",
    "choices": [
      "利根川",
      "石狩川",
      "信濃川"
    ],
    "answer": 2,
    "explanation": "信濃川は約367kmで日本最長です。"
  },
  {
    "category": "生き物・自然",
    "level": "中級",
    "question": "ミツバチが餌場を伝える方法は？",
    "choices": [
      "羽の色を変える",
      "ダンス",
      "巣に文字を書く"
    ],
    "answer": 1,
    "explanation": "8の字ダンスなどで方向や距離を伝えます。"
  },
  {
    "category": "宇宙・天文",
    "level": "上級",
    "question": "地球が太陽を一周する期間は？",
    "choices": [
      "約1か月",
      "約1年",
      "約1日"
    ],
    "answer": 1,
    "explanation": "地球の公転周期は約365.25日です。"
  },
  {
    "category": "食・暮らし",
    "level": "中級",
    "question": "うま味成分のグルタミン酸が多い食材は？",
    "choices": [
      "昆布",
      "砂糖",
      "食塩"
    ],
    "answer": 0,
    "explanation": "昆布にはうま味成分のグルタミン酸が含まれます。"
  },
  {
    "category": "気象・環境",
    "level": "初級",
    "question": "気圧を表す単位として使われるのは？",
    "choices": [
      "ルーメン",
      "ワット",
      "ヘクトパスカル"
    ],
    "answer": 2,
    "explanation": "天気図などで気圧はhPaで表します。"
  },
  {
    "category": "数学・論理",
    "level": "中級",
    "question": "円周率πの値に最も近いのは？",
    "choices": [
      "1.41421",
      "2.71828",
      "3.14159"
    ],
    "answer": 2,
    "explanation": "円周率は円周と直径の比です。"
  },
  {
    "category": "身近な素材・道具",
    "level": "中級",
    "question": "ステンレス鋼の耐食性に重要な元素は？",
    "choices": [
      "鉛だけ",
      "クロム",
      "金だけ"
    ],
    "answer": 1,
    "explanation": "クロムが表面に保護性の酸化皮膜を形成します。"
  },
  {
    "category": "水道・浄水",
    "level": "上級",
    "question": "水道水の硬度を決める主な成分は？",
    "choices": [
      "鉄と亜鉛",
      "ナトリウムとカリウム",
      "カルシウムとマグネシウム"
    ],
    "answer": 2,
    "explanation": "硬度はカルシウムとマグネシウムの量を基に表します。"
  },
  {
    "category": "健康・生活",
    "level": "中級",
    "question": "遅発性筋肉痛に関係すると考えられるのは？",
    "choices": [
      "乳酸の永久蓄積",
      "筋組織の微細な損傷や炎症",
      "筋肉の完全脱水"
    ],
    "answer": 1,
    "explanation": "筋肉痛には複数の生理的な過程が関係します。"
  },
  {
    "category": "防災・安全",
    "level": "初級",
    "question": "液状化が起こりやすい地盤は？",
    "choices": [
      "乾燥した岩盤",
      "硬い岩盤",
      "地下水位が高い緩い砂地盤"
    ],
    "answer": 2,
    "explanation": "揺れで砂粒子の間の水圧が上昇すると起こります。"
  },
  {
    "category": "地理・日本",
    "level": "中級",
    "question": "日本で最も高い山は？",
    "choices": [
      "奥穂高岳",
      "富士山",
      "北岳"
    ],
    "answer": 1,
    "explanation": "富士山の標高は約3776mです。"
  },
  {
    "category": "世界・地理",
    "level": "中級",
    "question": "世界で最も深い湖は？",
    "choices": [
      "バイカル湖",
      "チチカカ湖",
      "スペリオル湖"
    ],
    "answer": 0,
    "explanation": "バイカル湖の最大水深は約1642mです。"
  },
  {
    "category": "宇宙・天文",
    "level": "上級",
    "question": "地球が自転する期間はおおむね？",
    "choices": [
      "約1年",
      "約1日",
      "約1か月"
    ],
    "answer": 1,
    "explanation": "昼夜の交代は地球の自転によります。"
  },
  {
    "category": "歴史・文化",
    "level": "中級",
    "question": "日本で最初の元号は？",
    "choices": [
      "大化",
      "令和",
      "明治"
    ],
    "answer": 0,
    "explanation": "大化は645年に始まった元号です。"
  },
  {
    "category": "気象・環境",
    "level": "初級",
    "question": "積乱雲が発達すると起こりやすいのは？",
    "choices": [
      "無風だけ",
      "必ず晴天",
      "雷や強い雨"
    ],
    "answer": 2,
    "explanation": "積乱雲は雷雨などの原因になります。"
  },
  {
    "category": "技術・ICT",
    "level": "中級",
    "question": "コンピューターのCPUの主な役割は？",
    "choices": [
      "画面を物理的に拭く",
      "演算や制御",
      "電源を発電する"
    ],
    "answer": 1,
    "explanation": "CPUは命令の実行や処理を担います。"
  },
  {
    "category": "身近な素材・道具",
    "level": "中級",
    "question": "アルミニウムの特徴は？",
    "choices": [
      "鉄より必ず重い",
      "水に必ず溶ける",
      "比較的軽い"
    ],
    "answer": 2,
    "explanation": "アルミニウムは軽量な金属として利用されます。"
  },
  {
    "category": "水道・浄水",
    "level": "上級",
    "question": "浄水処理の「凝集」の主な目的は？",
    "choices": [
      "水温を上げる",
      "細かな粒子を集める",
      "酸素をすべて除く"
    ],
    "answer": 1,
    "explanation": "小さな粒子を集め、沈殿やろ過で除去しやすくします。"
  },
  {
    "category": "建設・土木",
    "level": "中級",
    "question": "鉄筋がコンクリート内でさびにくい主な理由は？",
    "choices": [
      "高いアルカリ性",
      "酸素が全くない",
      "常に乾燥している"
    ],
    "answer": 0,
    "explanation": "アルカリ性により鉄筋表面に保護膜が形成されます。"
  },
  {
    "category": "防災・安全",
    "level": "初級",
    "question": "地震時にまず優先するのは？",
    "choices": [
      "身の安全の確保",
      "エレベーターに乗る",
      "窓際へ走る"
    ],
    "answer": 0,
    "explanation": "落下物などから頭や体を守ります。"
  },
  {
    "category": "科学・物理",
    "level": "中級",
    "question": "虹ができる主な現象は？",
    "choices": [
      "光の屈折・反射・分散",
      "雲の発光",
      "地球の自転だけ"
    ],
    "answer": 0,
    "explanation": "雨粒の中で太陽光が分かれて見えます。"
  },
  {
    "category": "世界・地理",
    "level": "中級",
    "question": "世界最大の島は？",
    "choices": [
      "本州",
      "グリーンランド",
      "マダガスカル"
    ],
    "answer": 1,
    "explanation": "大陸を除くとグリーンランドが最大です。"
  },
  {
    "category": "生き物・自然",
    "level": "上級",
    "question": "タコの心臓はいくつ？",
    "choices": [
      "1つ",
      "3つ",
      "5つ"
    ],
    "answer": 1,
    "explanation": "全身用1つとえら用2つの心臓があります。"
  },
  {
    "category": "歴史・文化",
    "level": "中級",
    "question": "江戸幕府を開いた人物は？",
    "choices": [
      "豊臣秀吉",
      "織田信長",
      "徳川家康"
    ],
    "answer": 2,
    "explanation": "徳川家康は1603年に征夷大将軍となりました。"
  },
  {
    "category": "食・暮らし",
    "level": "初級",
    "question": "かつお節の代表的なうま味成分は？",
    "choices": [
      "クエン酸だけ",
      "乳糖",
      "イノシン酸"
    ],
    "answer": 2,
    "explanation": "イノシン酸は代表的なうま味成分です。"
  },
  {
    "category": "技術・ICT",
    "level": "中級",
    "question": "RAMの主な特徴は？",
    "choices": [
      "必ず電源なしで保持",
      "作業中のデータを一時保持する",
      "紙に印刷する"
    ],
    "answer": 1,
    "explanation": "一般的なRAMは電源を切ると内容が失われます。"
  },
  {
    "category": "数学・論理",
    "level": "中級",
    "question": "直角三角形の斜辺に関する定理は？",
    "choices": [
      "ピタゴラスの定理",
      "フェルマーの小定理",
      "余弦の法則だけ"
    ],
    "answer": 0,
    "explanation": "直角三角形ではa²+b²=c²が成り立ちます。"
  },
  {
    "category": "建設・土木",
    "level": "上級",
    "question": "コンクリートが固まる主な仕組みは？",
    "choices": [
      "セメントの水和反応",
      "砂の溶解",
      "水の蒸発だけ"
    ],
    "answer": 0,
    "explanation": "セメントと水の化学反応で硬化が進みます。"
  },
  {
    "category": "健康・生活",
    "level": "中級",
    "question": "座りっぱなしを減らす工夫として適切なのは？",
    "choices": [
      "同じ姿勢を保つ",
      "こまめに立って動く",
      "水分を控える"
    ],
    "answer": 1,
    "explanation": "長時間の座位を中断して身体を動かしましょう。"
  },
  {
    "category": "科学・物理",
    "level": "初級",
    "question": "音が真空中を伝わらない理由は？",
    "choices": [
      "重力がない",
      "光がない",
      "振動を伝える媒質がない"
    ],
    "answer": 2,
    "explanation": "音は空気などの媒質の振動として伝わります。"
  },
  {
    "category": "地理・日本",
    "level": "中級",
    "question": "日本最大の湖は？",
    "choices": [
      "サロマ湖",
      "琵琶湖",
      "霞ヶ浦"
    ],
    "answer": 1,
    "explanation": "滋賀県の琵琶湖は日本最大の湖です。"
  },
  {
    "category": "生き物・自然",
    "level": "中級",
    "question": "クジラは何類？",
    "choices": [
      "爬虫類",
      "魚類",
      "哺乳類"
    ],
    "answer": 2,
    "explanation": "クジラは肺で呼吸し子に乳を与えます。"
  },
  {
    "category": "宇宙・天文",
    "level": "上級",
    "question": "月が地球を一周する期間は約？",
    "choices": [
      "365日",
      "27.3日",
      "7日"
    ],
    "answer": 1,
    "explanation": "恒星に対する月の公転周期は約27.3日です。"
  },
  {
    "category": "食・暮らし",
    "level": "中級",
    "question": "干ししいたけの代表的なうま味成分は？",
    "choices": [
      "カフェイン",
      "ショ糖",
      "グアニル酸"
    ],
    "answer": 2,
    "explanation": "干ししいたけにはグアニル酸が多く含まれます。"
  },
  {
    "category": "気象・環境",
    "level": "初級",
    "question": "「前線」とは？",
    "choices": [
      "地震断層",
      "性質の異なる気団の境界",
      "海岸線"
    ],
    "answer": 1,
    "explanation": "前線付近では雲や雨が発生しやすくなります。"
  },
  {
    "category": "数学・論理",
    "level": "中級",
    "question": "正三角形の内角はそれぞれ何度？",
    "choices": [
      "45度",
      "90度",
      "60度"
    ],
    "answer": 2,
    "explanation": "三角形の内角の和は180度です。"
  },
  {
    "category": "身近な素材・道具",
    "level": "中級",
    "question": "銅が電線によく使われる理由は？",
    "choices": [
      "電気を通しやすい",
      "磁石に必ず強く付く",
      "透明だから"
    ],
    "answer": 0,
    "explanation": "銅は電気伝導性に優れます。"
  },
  {
    "category": "水道・浄水",
    "level": "上級",
    "question": "水道水の消毒に一般的に使われるのは？",
    "choices": [
      "塩素",
      "炭酸水素ナトリウム",
      "砂糖"
    ],
    "answer": 0,
    "explanation": "塩素によって配水中の衛生状態を保ちます。"
  },
  {
    "category": "健康・生活",
    "level": "中級",
    "question": "水分補給で避けたいのは？",
    "choices": [
      "発汗量に配慮する",
      "こまめに飲む",
      "喉が渇くまで長時間我慢する"
    ],
    "answer": 2,
    "explanation": "作業や暑さに応じて適切に水分を補給します。"
  },
  {
    "category": "防災・安全",
    "level": "初級",
    "question": "雷鳴が聞こえた屋外での対応は？",
    "choices": [
      "高い場所に上る",
      "安全な建物などに避難する",
      "木の真下に立つ"
    ],
    "answer": 1,
    "explanation": "雷は遠くでも危険なので早めに避難します。"
  },
  {
    "category": "地理・日本",
    "level": "中級",
    "question": "日本で面積が最大の都道府県は？",
    "choices": [
      "長野県",
      "北海道",
      "岩手県"
    ],
    "answer": 1,
    "explanation": "北海道は都道府県で最大の面積を持ちます。"
  },
  {
    "category": "世界・地理",
    "level": "中級",
    "question": "世界で最も高い山は？",
    "choices": [
      "キリマンジャロ",
      "K2",
      "エベレスト"
    ],
    "answer": 2,
    "explanation": "エベレストは海抜で世界最高峰です。"
  },
  {
    "category": "宇宙・天文",
    "level": "上級",
    "question": "月の満ち欠けの周期は約？",
    "choices": [
      "365日",
      "12時間",
      "29.5日"
    ],
    "answer": 2,
    "explanation": "新月から次の新月までは約29.5日です。"
  },
  {
    "category": "歴史・文化",
    "level": "中級",
    "question": "鎌倉幕府の初代将軍は？",
    "choices": [
      "源頼朝",
      "足利尊氏",
      "徳川家光"
    ],
    "answer": 0,
    "explanation": "源頼朝は1192年に征夷大将軍となりました。"
  },
  {
    "category": "気象・環境",
    "level": "初級",
    "question": "寒冷前線が通過すると一般にどうなる？",
    "choices": [
      "必ず気温が上がる",
      "気温が下がることが多い",
      "風が完全に止まる"
    ],
    "answer": 1,
    "explanation": "寒気が暖気を押し上げる前線です。"
  },
  {
    "category": "技術・ICT",
    "level": "中級",
    "question": "SSDに使われる主な記憶技術は？",
    "choices": [
      "フラッシュメモリ",
      "光学フィルム",
      "磁気テープだけ"
    ],
    "answer": 0,
    "explanation": "SSDは半導体メモリでデータを保存します。"
  },
  {
    "category": "身近な素材・道具",
    "level": "中級",
    "question": "ガラスの主原料の一つは？",
    "choices": [
      "けい砂",
      "木綿",
      "石炭だけ"
    ],
    "answer": 0,
    "explanation": "一般的なソーダ石灰ガラスはけい砂などから作ります。"
  },
  {
    "category": "水道・浄水",
    "level": "上級",
    "question": "急速ろ過で主に使うろ材は？",
    "choices": [
      "砂",
      "木材",
      "綿"
    ],
    "answer": 0,
    "explanation": "砂の層などを通して水中の細かな粒子を取り除きます。"
  },
  {
    "category": "建設・土木",
    "level": "中級",
    "question": "鉄筋が主に補うコンクリートの弱点は？",
    "choices": [
      "電気抵抗の低さ",
      "透明度の低さ",
      "引張りへの弱さ"
    ],
    "answer": 2,
    "explanation": "鉄筋は引張力を負担し、コンクリートと協働します。"
  },
  {
    "category": "防災・安全",
    "level": "初級",
    "question": "洪水の「内水氾濫」とは？",
    "choices": [
      "排水が追いつかず市街地などに水がたまる",
      "海面が凍る",
      "川の水が必ず逆流する"
    ],
    "answer": 0,
    "explanation": "大雨で排水能力を超えると発生します。"
  },
  {
    "category": "科学・物理",
    "level": "中級",
    "question": "光の速さは真空中で約いくら？",
    "choices": [
      "毎秒30万km",
      "毎秒3km",
      "毎秒300km"
    ],
    "answer": 0,
    "explanation": "真空中の光速は約30万km毎秒です。"
  },
  {
    "category": "世界・地理",
    "level": "中級",
    "question": "サハラ砂漠が広がる大陸は？",
    "choices": [
      "南アメリカ",
      "オーストラリア",
      "アフリカ"
    ],
    "answer": 2,
    "explanation": "サハラはアフリカ北部の広大な砂漠です。"
  },
  {
    "category": "生き物・自然",
    "level": "上級",
    "question": "コウモリは何類？",
    "choices": [
      "両生類",
      "鳥類",
      "哺乳類"
    ],
    "answer": 2,
    "explanation": "コウモリは飛行できる哺乳類です。"
  },
  {
    "category": "歴史・文化",
    "level": "中級",
    "question": "室町幕府を開いた人物は？",
    "choices": [
      "足利尊氏",
      "源義経",
      "徳川慶喜"
    ],
    "answer": 0,
    "explanation": "足利尊氏は室町幕府の初代将軍です。"
  },
  {
    "category": "食・暮らし",
    "level": "初級",
    "question": "パンが膨らむのに関係する微生物は？",
    "choices": [
      "酵母",
      "乳酸菌だけ",
      "藻類"
    ],
    "answer": 0,
    "explanation": "酵母が発酵で二酸化炭素を出します。"
  },
  {
    "category": "技術・ICT",
    "level": "中級",
    "question": "URLは何を表す？",
    "choices": [
      "画面の解像度",
      "電池容量",
      "インターネット上の資源の場所など"
    ],
    "answer": 2,
    "explanation": "URLはウェブ上の資源を指す識別子です。"
  },
  {
    "category": "数学・論理",
    "level": "中級",
    "question": "正六角形の内角はそれぞれ何度？",
    "choices": [
      "150度",
      "120度",
      "90度"
    ],
    "answer": 1,
    "explanation": "正六角形の内角は120度です。"
  },
  {
    "category": "建設・土木",
    "level": "上級",
    "question": "「スランプ試験」で調べるのは？",
    "choices": [
      "フレッシュコンクリートの軟らかさ",
      "鉄筋の長さ",
      "砂利の色"
    ],
    "answer": 0,
    "explanation": "コンクリートのコンシステンシーを評価します。"
  },
  {
    "category": "健康・生活",
    "level": "中級",
    "question": "食物繊維が多い食品は？",
    "choices": [
      "豆類",
      "食塩",
      "精製した砂糖"
    ],
    "answer": 0,
    "explanation": "豆類や野菜、全粒穀物などは食物繊維を含みます。"
  },
  {
    "category": "科学・物理",
    "level": "初級",
    "question": "水が凍ると体積は一般にどうなる？",
    "choices": [
      "増える",
      "変わらない",
      "減る"
    ],
    "answer": 0,
    "explanation": "氷は液体の水より密度が小さくなります。"
  },
  {
    "category": "地理・日本",
    "level": "中級",
    "question": "日本で最も南にある有人島は？",
    "choices": [
      "与那国島",
      "屋久島",
      "波照間島"
    ],
    "answer": 2,
    "explanation": "波照間島は日本最南端の有人島です。"
  },
  {
    "category": "生き物・自然",
    "level": "中級",
    "question": "ペンギンは何類？",
    "choices": [
      "鳥類",
      "哺乳類",
      "魚類"
    ],
    "answer": 0,
    "explanation": "ペンギンは飛べませんが鳥類です。"
  },
  {
    "category": "宇宙・天文",
    "level": "上級",
    "question": "太陽系で最大の惑星は？",
    "choices": [
      "木星",
      "土星",
      "海王星"
    ],
    "answer": 0,
    "explanation": "木星は太陽系で最も大きい惑星です。"
  },
  {
    "category": "食・暮らし",
    "level": "中級",
    "question": "ヨーグルト作りに使う主な微生物は？",
    "choices": [
      "酵母だけ",
      "乳酸菌",
      "カビだけ"
    ],
    "answer": 1,
    "explanation": "乳酸菌が乳糖を発酵させて乳酸を作ります。"
  },
  {
    "category": "気象・環境",
    "level": "初級",
    "question": "温暖前線で一般に見られるのは？",
    "choices": [
      "必ず快晴",
      "必ず雪だけ",
      "広い範囲の雲や雨"
    ],
    "answer": 2,
    "explanation": "暖気が寒気の上に乗り上げます。"
  },
  {
    "category": "数学・論理",
    "level": "中級",
    "question": "1ヘクタールは何平方メートル？",
    "choices": [
      "100平方メートル",
      "10000平方メートル",
      "100000平方メートル"
    ],
    "answer": 1,
    "explanation": "1haは100m×100mの面積です。"
  },
  {
    "category": "身近な素材・道具",
    "level": "中級",
    "question": "紙の主成分は？",
    "choices": [
      "セルロース",
      "塩化ナトリウム",
      "鉄"
    ],
    "answer": 0,
    "explanation": "紙は植物繊維のセルロースを主成分とします。"
  },
  {
    "category": "水道・浄水",
    "level": "上級",
    "question": "「原水」とは何を指す？",
    "choices": [
      "使用済みの水",
      "浄水処理する前の水",
      "消毒後の水"
    ],
    "answer": 1,
    "explanation": "河川や湖などから取水した、処理前の水を原水と呼びます。"
  },
  {
    "category": "健康・生活",
    "level": "中級",
    "question": "「有酸素運動」の例として適切なのは？",
    "choices": [
      "一瞬だけの最大挙上",
      "静止したままの握力測定",
      "速歩"
    ],
    "answer": 2,
    "explanation": "速歩などは継続的な有酸素運動の例です。"
  },
  {
    "category": "防災・安全",
    "level": "初級",
    "question": "土砂災害の前兆の例は？",
    "choices": [
      "気温が一定",
      "斜面から小石が落ちる",
      "雲が白い"
    ],
    "answer": 1,
    "explanation": "異常を感じたら早めに安全な場所へ避難します。"
  },
  {
    "category": "地理・日本",
    "level": "中級",
    "question": "日本で最も東にある都道府県は？",
    "choices": [
      "北海道",
      "千葉県",
      "東京都"
    ],
    "answer": 2,
    "explanation": "南鳥島は東京都に属します。"
  },
  {
    "category": "世界・地理",
    "level": "中級",
    "question": "アマゾン川が主に流れる大陸は？",
    "choices": [
      "南アメリカ",
      "アフリカ",
      "ヨーロッパ"
    ],
    "answer": 0,
    "explanation": "アマゾン川流域は南米に広がります。"
  },
  {
    "category": "宇宙・天文",
    "level": "上級",
    "question": "太陽系で太陽に最も近い惑星は？",
    "choices": [
      "水星",
      "金星",
      "地球"
    ],
    "answer": 0,
    "explanation": "水星が太陽に最も近い軌道を回ります。"
  },
  {
    "category": "歴史・文化",
    "level": "中級",
    "question": "日本で最初の鉄道が開業した年は？",
    "choices": [
      "1603年",
      "1945年",
      "1872年"
    ],
    "answer": 2,
    "explanation": "新橋・横浜間で鉄道が開業しました。"
  },
  {
    "category": "気象・環境",
    "level": "初級",
    "question": "露点とは何の温度？",
    "choices": [
      "空気が飽和し始める温度",
      "金属が溶ける温度",
      "水が必ず凍る温度"
    ],
    "answer": 0,
    "explanation": "空気を冷やして水蒸気が凝結し始める温度です。"
  },
  {
    "category": "技術・ICT",
    "level": "中級",
    "question": "HTTPSの特徴は？",
    "choices": [
      "必ず通信料が無料",
      "画像が必ず高画質",
      "通信を暗号化して保護する"
    ],
    "answer": 2,
    "explanation": "TLSなどで通信の安全性を高めます。"
  },
  {
    "category": "身近な素材・道具",
    "level": "中級",
    "question": "ゴムの弾性に関係するのは？",
    "choices": [
      "砂粒の形",
      "高分子の鎖状構造",
      "金属結晶だけ"
    ],
    "answer": 1,
    "explanation": "ゴムの分子鎖の動きが弾性に関係します。"
  },
  {
    "category": "水道・浄水",
    "level": "上級",
    "question": "「配水池」の主な役割は？",
    "choices": [
      "雨量を測る",
      "汚泥を燃やす",
      "浄水を貯め供給を調整する"
    ],
    "answer": 2,
    "explanation": "需要の変動に対応するため浄水を貯留します。"
  },
  {
    "category": "建設・土木",
    "level": "中級",
    "question": "「養生」の主な目的は？",
    "choices": [
      "表面を着色する",
      "硬化に適した温湿度を保つ",
      "早く乾燥させるだけ"
    ],
    "answer": 1,
    "explanation": "適切な養生は強度発現やひび割れ抑制に役立ちます。"
  },
  {
    "category": "防災・安全",
    "level": "初級",
    "question": "消火器の使用で重要なのは？",
    "choices": [
      "出口を背にしない",
      "安全な退路を確保する",
      "火に極端に近づく"
    ],
    "answer": 1,
    "explanation": "初期消火でも避難経路を確保しましょう。"
  },
  {
    "category": "科学・物理",
    "level": "中級",
    "question": "圧力のSI単位は？",
    "choices": [
      "ワット",
      "ジュール",
      "パスカル"
    ],
    "answer": 2,
    "explanation": "1パスカルは1平方メートル当たり1ニュートンです。"
  },
  {
    "category": "世界・地理",
    "level": "中級",
    "question": "赤道が通る国は？",
    "choices": [
      "エクアドル",
      "モンゴル",
      "カナダ"
    ],
    "answer": 0,
    "explanation": "エクアドルは赤道にまたがる国です。"
  },
  {
    "category": "生き物・自然",
    "level": "上級",
    "question": "サンゴは何の仲間？",
    "choices": [
      "植物",
      "鉱物",
      "動物"
    ],
    "answer": 2,
    "explanation": "サンゴは刺胞動物の仲間です。"
  },
  {
    "category": "歴史・文化",
    "level": "中級",
    "question": "「富嶽三十六景」を描いたのは？",
    "choices": [
      "葛飾北斎",
      "歌川広重",
      "雪舟"
    ],
    "answer": 0,
    "explanation": "葛飾北斎の代表的な浮世絵連作です。"
  },
  {
    "category": "食・暮らし",
    "level": "初級",
    "question": "納豆の発酵に使う微生物は？",
    "choices": [
      "酵母",
      "麹菌だけ",
      "納豆菌"
    ],
    "answer": 2,
    "explanation": "納豆菌は大豆を発酵させます。"
  },
  {
    "category": "技術・ICT",
    "level": "中級",
    "question": "QRコードの特徴は？",
    "choices": [
      "二次元に情報を記録する",
      "音だけを保存する",
      "必ずインターネットが必要"
    ],
    "answer": 0,
    "explanation": "QRコードは二次元コードの一種です。"
  },
  {
    "category": "数学・論理",
    "level": "中級",
    "question": "1立方メートルは何リットル？",
    "choices": [
      "10000リットル",
      "1000リットル",
      "100リットル"
    ],
    "answer": 1,
    "explanation": "1m³は1000Lです。"
  },
  {
    "category": "建設・土木",
    "level": "上級",
    "question": "橋の「支承」の役割は？",
    "choices": [
      "雨水を浄化する",
      "路面を照らす",
      "上部構造の荷重を支え変位に対応する"
    ],
    "answer": 2,
    "explanation": "橋桁と下部構造の間で荷重や変位を受け持ちます。"
  },
  {
    "category": "健康・生活",
    "level": "中級",
    "question": "長時間画面を見るときに役立つのは？",
    "choices": [
      "適度に遠くを見て休憩する",
      "画面を極端に近づける",
      "瞬きを我慢する"
    ],
    "answer": 0,
    "explanation": "休憩やまばたきは目の負担軽減に役立ちます。"
  },
  {
    "category": "科学・物理",
    "level": "初級",
    "question": "電流のSI単位は？",
    "choices": [
      "アンペア",
      "ボルト",
      "オーム"
    ],
    "answer": 0,
    "explanation": "電流の大きさはアンペアで表します。"
  },
  {
    "category": "地理・日本",
    "level": "中級",
    "question": "日本で最も西にある有人島は？",
    "choices": [
      "与那国島",
      "対馬",
      "石垣島"
    ],
    "answer": 0,
    "explanation": "与那国島は日本最西端の有人島です。"
  },
  {
    "category": "生き物・自然",
    "level": "中級",
    "question": "クラゲは何の仲間？",
    "choices": [
      "昆虫",
      "軟体動物",
      "刺胞動物"
    ],
    "answer": 2,
    "explanation": "クラゲは刺胞動物に分類されます。"
  },
  {
    "category": "宇宙・天文",
    "level": "上級",
    "question": "地球の隣で太陽に近い惑星は？",
    "choices": [
      "金星",
      "火星",
      "木星"
    ],
    "answer": 0,
    "explanation": "太陽からの順は水星・金星・地球です。"
  },
  {
    "category": "食・暮らし",
    "level": "中級",
    "question": "みその発酵に関わるものは？",
    "choices": [
      "鉄粉",
      "海藻だけ",
      "麹菌など"
    ],
    "answer": 2,
    "explanation": "麹菌などの微生物の働きでみそができます。"
  },
  {
    "category": "気象・環境",
    "level": "初級",
    "question": "相対湿度100%とは？",
    "choices": [
      "必ず雨が降る",
      "空気がすべて水",
      "その温度で空気が水蒸気に飽和"
    ],
    "answer": 2,
    "explanation": "飽和していても必ず降水するとは限りません。"
  },
  {
    "category": "数学・論理",
    "level": "中級",
    "question": "1キロメートルは何メートル？",
    "choices": [
      "100メートル",
      "10000メートル",
      "1000メートル"
    ],
    "answer": 2,
    "explanation": "キロは1000倍を表します。"
  },
  {
    "category": "身近な素材・道具",
    "level": "中級",
    "question": "磁石に強く引き付けられる金属は？",
    "choices": [
      "銅",
      "鉄",
      "アルミニウム"
    ],
    "answer": 1,
    "explanation": "鉄は強磁性体の代表例です。"
  },
  {
    "category": "水道・浄水",
    "level": "上級",
    "question": "水の濁りを示す指標は？",
    "choices": [
      "濁度",
      "電気抵抗率",
      "硬度"
    ],
    "answer": 0,
    "explanation": "濁度は水中の微粒子などによる濁りの程度を示します。"
  },
  {
    "category": "健康・生活",
    "level": "中級",
    "question": "睡眠のリズムを整える工夫は？",
    "choices": [
      "起床時刻をなるべく一定にする",
      "毎日大幅に変える",
      "夜に強い光を浴び続ける"
    ],
    "answer": 0,
    "explanation": "規則的な起床は生活リズムの安定に役立ちます。"
  },
  {
    "category": "防災・安全",
    "level": "初級",
    "question": "避難経路の確保で大切なのは？",
    "choices": [
      "標識を隠す",
      "通路に物を置かない",
      "出口を荷物で塞ぐ"
    ],
    "answer": 1,
    "explanation": "通路と非常口を常に使える状態にします。"
  },
  {
    "category": "地理・日本",
    "level": "中級",
    "question": "東京を流れる多摩川が注ぐのは？",
    "choices": [
      "駿河湾",
      "相模湾",
      "東京湾"
    ],
    "answer": 2,
    "explanation": "多摩川は東京湾へ流れ込みます。"
  },
  {
    "category": "世界・地理",
    "level": "中級",
    "question": "スエズ運河が結ぶ海は？",
    "choices": [
      "太平洋と大西洋",
      "黒海とカスピ海",
      "地中海と紅海"
    ],
    "answer": 2,
    "explanation": "スエズ運河はエジプトにあります。"
  },
  {
    "category": "宇宙・天文",
    "level": "上級",
    "question": "火星が赤く見える主な理由は？",
    "choices": [
      "赤い植物",
      "赤い海",
      "表面の酸化鉄"
    ],
    "answer": 2,
    "explanation": "表面の鉄酸化物が赤みを帯びています。"
  },
  {
    "category": "歴史・文化",
    "level": "中級",
    "question": "「東海道五十三次」で知られるのは？",
    "choices": [
      "伊藤若冲",
      "歌川広重",
      "葛飾北斎"
    ],
    "answer": 1,
    "explanation": "歌川広重の浮世絵作品として有名です。"
  },
  {
    "category": "気象・環境",
    "level": "初級",
    "question": "「放射冷却」が起こりやすい夜は？",
    "choices": [
      "厚い雲で覆われた夜",
      "強風の雨夜",
      "晴れて風が弱い夜"
    ],
    "answer": 2,
    "explanation": "地表から熱が逃げやすい条件です。"
  },
  {
    "category": "技術・ICT",
    "level": "中級",
    "question": "GPSが位置を求めるのに利用するのは？",
    "choices": [
      "街灯の色",
      "衛星からの信号",
      "気温だけ"
    ],
    "answer": 1,
    "explanation": "複数の衛星信号から位置などを計算します。"
  },
  {
    "category": "身近な素材・道具",
    "level": "中級",
    "question": "鉛筆の芯の主な材料は？",
    "choices": [
      "黒鉛と粘土",
      "銀",
      "鉛の金属"
    ],
    "answer": 0,
    "explanation": "一般的な鉛筆芯は黒鉛と粘土で作られます。"
  },
  {
    "category": "水道・浄水",
    "level": "上級",
    "question": "水の酸性・アルカリ性を表すのは？",
    "choices": [
      "BOD",
      "風速",
      "pH"
    ],
    "answer": 2,
    "explanation": "pHは水素イオンの状態に関係する指標です。"
  },
  {
    "category": "建設・土木",
    "level": "中級",
    "question": "「地盤改良」の主な目的は？",
    "choices": [
      "地盤の強度や安定性を高める",
      "気温を下げる",
      "地面の色を変える"
    ],
    "answer": 0,
    "explanation": "地盤の支持力向上や沈下抑制などを目指します。"
  },
  {
    "category": "防災・安全",
    "level": "初級",
    "question": "熱中症の疑いで意識がはっきりしない場合は？",
    "choices": [
      "作業を続けさせる",
      "一人で歩かせる",
      "直ちに救急要請する"
    ],
    "answer": 2,
    "explanation": "意識障害は重症のサインです。"
  },
  {
    "category": "科学・物理",
    "level": "中級",
    "question": "電圧のSI単位は？",
    "choices": [
      "ヘルツ",
      "アンペア",
      "ボルト"
    ],
    "answer": 2,
    "explanation": "電位差の単位はボルトです。"
  },
  {
    "category": "世界・地理",
    "level": "中級",
    "question": "パナマ運河が結ぶ海洋は？",
    "choices": [
      "インド洋と北極海",
      "地中海と紅海",
      "大西洋と太平洋"
    ],
    "answer": 2,
    "explanation": "パナマ運河は大西洋側と太平洋側を結びます。"
  },
  {
    "category": "生き物・自然",
    "level": "上級",
    "question": "イカの血液が青っぽい理由は？",
    "choices": [
      "銅を含む色素がある",
      "海水が混じる",
      "鉄粉が多い"
    ],
    "answer": 0,
    "explanation": "酸素運搬に銅を含むヘモシアニンを使います。"
  },
  {
    "category": "歴史・文化",
    "level": "中級",
    "question": "法隆寺がある都道府県は？",
    "choices": [
      "京都府",
      "奈良県",
      "滋賀県"
    ],
    "answer": 1,
    "explanation": "法隆寺は奈良県斑鳩町にあります。"
  },
  {
    "category": "食・暮らし",
    "level": "初級",
    "question": "酢の酸味の主成分は？",
    "choices": [
      "デンプン",
      "塩化ナトリウム",
      "酢酸"
    ],
    "answer": 2,
    "explanation": "酢酸は食酢の主な酸味成分です。"
  },
  {
    "category": "技術・ICT",
    "level": "中級",
    "question": "Wi-Fiは主に何を使う？",
    "choices": [
      "電波",
      "光ファイバーのみ",
      "水圧"
    ],
    "answer": 0,
    "explanation": "無線LANは電波で通信します。"
  },
  {
    "category": "数学・論理",
    "level": "中級",
    "question": "1メガバイトを十進法で表すと？",
    "choices": [
      "10億バイト",
      "1000バイト",
      "100万バイト"
    ],
    "answer": 2,
    "explanation": "SI接頭語のメガは100万倍です。"
  },
  {
    "category": "建設・土木",
    "level": "上級",
    "question": "「シールド工法」が使われるのは？",
    "choices": [
      "地下トンネルの掘削",
      "屋根の塗装",
      "海水の淡水化"
    ],
    "answer": 0,
    "explanation": "シールドマシンで地中を掘り進めます。"
  },
  {
    "category": "健康・生活",
    "level": "中級",
    "question": "血圧の「上の値」は何を示す？",
    "choices": [
      "拡張期血圧",
      "脈拍数",
      "収縮期血圧"
    ],
    "answer": 2,
    "explanation": "心臓が収縮したときの血圧を示します。"
  },
  {
    "category": "科学・物理",
    "level": "初級",
    "question": "電気抵抗の単位は？",
    "choices": [
      "オーム",
      "ケルビン",
      "ルーメン"
    ],
    "answer": 0,
    "explanation": "抵抗の大きさはオームで表します。"
  },
  {
    "category": "地理・日本",
    "level": "中級",
    "question": "日本の標準時の基準となる経度は？",
    "choices": [
      "東経135度",
      "東経120度",
      "東経150度"
    ],
    "answer": 0,
    "explanation": "日本標準時の基準子午線は東経135度です。"
  },
  {
    "category": "生き物・自然",
    "level": "中級",
    "question": "昆虫の脚は何本？",
    "choices": [
      "8本",
      "10本",
      "6本"
    ],
    "answer": 2,
    "explanation": "昆虫の成虫は胸部に3対の脚があります。"
  },
  {
    "category": "宇宙・天文",
    "level": "上級",
    "question": "土星の環の主成分は？",
    "choices": [
      "炎",
      "氷の粒など",
      "液体の水だけ"
    ],
    "answer": 1,
    "explanation": "土星の環は主に氷の粒などからなります。"
  },
  {
    "category": "食・暮らし",
    "level": "中級",
    "question": "レモンに多い酸味成分は？",
    "choices": [
      "乳酸だけ",
      "酢酸だけ",
      "クエン酸"
    ],
    "answer": 2,
    "explanation": "柑橘類にはクエン酸が含まれます。"
  },
  {
    "category": "気象・環境",
    "level": "初級",
    "question": "フェーン現象で起こりやすいのは？",
    "choices": [
      "海水の凍結",
      "必ず積雪",
      "山越えの風下側で高温乾燥"
    ],
    "answer": 2,
    "explanation": "山を越えた空気が昇温・乾燥します。"
  },
  {
    "category": "数学・論理",
    "level": "中級",
    "question": "2の10乗はいくつ？",
    "choices": [
      "1000",
      "2048",
      "1024"
    ],
    "answer": 2,
    "explanation": "2を10回掛けると1024です。"
  },
  {
    "category": "身近な素材・道具",
    "level": "中級",
    "question": "ダイヤモンドの主成分元素は？",
    "choices": [
      "カルシウム",
      "ケイ素",
      "炭素"
    ],
    "answer": 2,
    "explanation": "ダイヤモンドは炭素の結晶です。"
  },
  {
    "category": "水道・浄水",
    "level": "上級",
    "question": "浄水の「沈殿」で利用するのは？",
    "choices": [
      "遠心力だけ",
      "磁力だけ",
      "重力"
    ],
    "answer": 2,
    "explanation": "粒子が重力で沈む性質を利用して分離します。"
  },
  {
    "category": "健康・生活",
    "level": "中級",
    "question": "血圧の「下の値」は何を示す？",
    "choices": [
      "拡張期血圧",
      "収縮期血圧",
      "体温"
    ],
    "answer": 0,
    "explanation": "心臓が拡張したときの血圧を示します。"
  },
  {
    "category": "防災・安全",
    "level": "初級",
    "question": "転倒事故の予防に役立つのは？",
    "choices": [
      "段差を放置する",
      "床の水や油を除去する",
      "通路を暗くする"
    ],
    "answer": 1,
    "explanation": "滑りやすい場所の管理が大切です。"
  },
  {
    "category": "地理・日本",
    "level": "中級",
    "question": "日本で最も大きな平野は？",
    "choices": [
      "石狩平野",
      "濃尾平野",
      "関東平野"
    ],
    "answer": 2,
    "explanation": "関東平野は日本最大の平野です。"
  },
  {
    "category": "世界・地理",
    "level": "中級",
    "question": "オーストラリアの首都は？",
    "choices": [
      "キャンベラ",
      "メルボルン",
      "シドニー"
    ],
    "answer": 0,
    "explanation": "首都はシドニーではなくキャンベラです。"
  },
  {
    "category": "宇宙・天文",
    "level": "上級",
    "question": "太陽の主成分は？",
    "choices": [
      "酸素と窒素",
      "水素とヘリウム",
      "鉄と銅"
    ],
    "answer": 1,
    "explanation": "太陽の大部分は水素とヘリウムです。"
  },
  {
    "category": "歴史・文化",
    "level": "中級",
    "question": "姫路城がある都道府県は？",
    "choices": [
      "大阪府",
      "岡山県",
      "兵庫県"
    ],
    "answer": 2,
    "explanation": "姫路城は兵庫県姫路市にあります。"
  },
  {
    "category": "気象・環境",
    "level": "初級",
    "question": "「海風」は一般にいつ吹きやすい？",
    "choices": [
      "昼間",
      "深夜だけ",
      "冬だけ"
    ],
    "answer": 0,
    "explanation": "昼は陸が海より温まりやすいためです。"
  },
  {
    "category": "技術・ICT",
    "level": "中級",
    "question": "Bluetoothは主に何の技術？",
    "choices": [
      "近距離無線通信",
      "地震観測",
      "水質検査"
    ],
    "answer": 0,
    "explanation": "機器間の近距離通信に使われます。"
  },
  {
    "category": "身近な素材・道具",
    "level": "中級",
    "question": "黒鉛の主成分元素は？",
    "choices": [
      "鉄",
      "炭素",
      "ナトリウム"
    ],
    "answer": 1,
    "explanation": "黒鉛も炭素の結晶で構造が異なります。"
  },
  {
    "category": "水道・浄水",
    "level": "上級",
    "question": "水道管内の水を送る力に関係するのは？",
    "choices": [
      "水圧",
      "照度",
      "湿度"
    ],
    "answer": 0,
    "explanation": "水圧が水道管内の流れや給水に関係します。"
  },
  {
    "category": "建設・土木",
    "level": "中級",
    "question": "「出来形管理」で確認するのは？",
    "choices": [
      "資材の色",
      "施工物の形状や寸法",
      "社員の出勤率"
    ],
    "answer": 1,
    "explanation": "設計に対する寸法や位置などを確認します。"
  },
  {
    "category": "防災・安全",
    "level": "初級",
    "question": "「ハザードマップ」が示すのは？",
    "choices": [
      "日々の株価",
      "災害の想定区域や避難情報など",
      "星座の位置"
    ],
    "answer": 1,
    "explanation": "地域の災害リスクを事前に確認できます。"
  },
  {
    "category": "科学・物理",
    "level": "中級",
    "question": "周波数の単位は？",
    "choices": [
      "ニュートン",
      "ヘルツ",
      "パスカル"
    ],
    "answer": 1,
    "explanation": "1ヘルツは1秒当たり1回の周期です。"
  },
  {
    "category": "世界・地理",
    "level": "中級",
    "question": "カナダの首都は？",
    "choices": [
      "オタワ",
      "バンクーバー",
      "トロント"
    ],
    "answer": 0,
    "explanation": "カナダの首都はオタワです。"
  },
  {
    "category": "生き物・自然",
    "level": "上級",
    "question": "クモの脚は何本？",
    "choices": [
      "12本",
      "8本",
      "6本"
    ],
    "answer": 1,
    "explanation": "クモは昆虫ではなくクモ形類です。"
  },
  {
    "category": "歴史・文化",
    "level": "中級",
    "question": "金閣寺がある都市は？",
    "choices": [
      "鎌倉市",
      "奈良市",
      "京都市"
    ],
    "answer": 2,
    "explanation": "鹿苑寺金閣は京都市にあります。"
  },
  {
    "category": "食・暮らし",
    "level": "初級",
    "question": "米の主な炭水化物は？",
    "choices": [
      "乳糖",
      "セルロースだけ",
      "デンプン"
    ],
    "answer": 2,
    "explanation": "米の主成分の一つはデンプンです。"
  },
  {
    "category": "技術・ICT",
    "level": "中級",
    "question": "HTMLの主な役割は？",
    "choices": [
      "写真を撮影する",
      "ウェブページの構造を記述する",
      "電源を供給する"
    ],
    "answer": 1,
    "explanation": "HTMLは見出しや段落などの構造を記述します。"
  },
  {
    "category": "数学・論理",
    "level": "中級",
    "question": "素数はどれ？",
    "choices": [
      "21",
      "29",
      "27"
    ],
    "answer": 1,
    "explanation": "29は1と29以外に正の約数がありません。"
  },
  {
    "category": "建設・土木",
    "level": "上級",
    "question": "「圧密沈下」に関係が深いのは？",
    "choices": [
      "粘性土からの排水",
      "気温の上昇",
      "鉄筋の伸び"
    ],
    "answer": 0,
    "explanation": "粘性土地盤では水が抜ける過程で沈下が進みます。"
  },
  {
    "category": "健康・生活",
    "level": "中級",
    "question": "たんぱく質の主な役割は？",
    "choices": [
      "体の組織をつくる材料になる",
      "体温を必ず下げる",
      "酸素を直接つくる"
    ],
    "answer": 0,
    "explanation": "筋肉や酵素など体の構成に関係します。"
  },
  {
    "category": "科学・物理",
    "level": "初級",
    "question": "力のSI単位は？",
    "choices": [
      "テスラ",
      "ニュートン",
      "ワット"
    ],
    "answer": 1,
    "explanation": "力はニュートンで表します。"
  },
  {
    "category": "地理・日本",
    "level": "中級",
    "question": "瀬戸内海に面していない県は？",
    "choices": [
      "香川県",
      "広島県",
      "長野県"
    ],
    "answer": 2,
    "explanation": "長野県は内陸県です。"
  },
  {
    "category": "生き物・自然",
    "level": "中級",
    "question": "植物の光合成で取り込む気体は？",
    "choices": [
      "二酸化炭素",
      "窒素だけ",
      "ヘリウム"
    ],
    "answer": 0,
    "explanation": "植物は光合成で二酸化炭素を利用します。"
  },
  {
    "category": "宇宙・天文",
    "level": "上級",
    "question": "太陽が光る主なエネルギー源は？",
    "choices": [
      "石炭の燃焼",
      "摩擦熱だけ",
      "核融合"
    ],
    "answer": 2,
    "explanation": "中心部で水素がヘリウムに変わる核融合が起こります。"
  },
  {
    "category": "食・暮らし",
    "level": "中級",
    "question": "卵白に多く含まれる栄養素は？",
    "choices": [
      "たんぱく質",
      "脂質だけ",
      "食物繊維"
    ],
    "answer": 0,
    "explanation": "卵白にはたんぱく質が多く含まれます。"
  },
  {
    "category": "気象・環境",
    "level": "初級",
    "question": "「陸風」は一般にいつ吹きやすい？",
    "choices": [
      "夜間",
      "正午だけ",
      "夏だけ"
    ],
    "answer": 0,
    "explanation": "夜は陸が海より冷えやすいためです。"
  },
  {
    "category": "数学・論理",
    "level": "中級",
    "question": "最小の素数は？",
    "choices": [
      "2",
      "1",
      "3"
    ],
    "answer": 0,
    "explanation": "2は唯一の偶数の素数です。"
  },
  {
    "category": "身近な素材・道具",
    "level": "中級",
    "question": "「合金」とは？",
    "choices": [
      "気体だけ",
      "金属元素を主成分とする混合材料",
      "純粋な水"
    ],
    "answer": 1,
    "explanation": "合金は金属を主体とする材料です。"
  },
  {
    "category": "水道・浄水",
    "level": "上級",
    "question": "水道管の漏水を疑う手掛かりは？",
    "choices": [
      "使用していないのに水量計が動く",
      "空が曇る",
      "水温が一定"
    ],
    "answer": 0,
    "explanation": "使用していないのにメーターが動く場合は漏水の可能性があります。"
  },
  {
    "category": "健康・生活",
    "level": "中級",
    "question": "カルシウムが多く関係する組織は？",
    "choices": [
      "髪の色素だけ",
      "骨や歯",
      "皮膚の水分だけ"
    ],
    "answer": 1,
    "explanation": "カルシウムは骨や歯の形成に重要です。"
  },
  {
    "category": "防災・安全",
    "level": "初級",
    "question": "大雨で冠水した道路を避ける理由は？",
    "choices": [
      "水深や穴が見えにくい",
      "水温が一定だから",
      "音が小さいから"
    ],
    "answer": 0,
    "explanation": "見た目より深い場合があり危険です。"
  },
  {
    "category": "地理・日本",
    "level": "中級",
    "question": "日本アルプスの一つではないのは？",
    "choices": [
      "阿蘇山地",
      "飛騨山脈",
      "赤石山脈"
    ],
    "answer": 0,
    "explanation": "日本アルプスは飛騨・木曽・赤石山脈です。"
  },
  {
    "category": "世界・地理",
    "level": "中級",
    "question": "ブラジルの首都は？",
    "choices": [
      "サンパウロ",
      "ブラジリア",
      "リオデジャネイロ"
    ],
    "answer": 1,
    "explanation": "ブラジリアは計画的に建設された首都です。"
  },
  {
    "category": "宇宙・天文",
    "level": "上級",
    "question": "恒星と惑星の主な違いは？",
    "choices": [
      "恒星は自ら光を放つ",
      "恒星は動かない",
      "惑星は必ず熱い"
    ],
    "answer": 0,
    "explanation": "恒星は内部の核融合などでエネルギーを放出します。"
  },
  {
    "category": "歴史・文化",
    "level": "中級",
    "question": "「活版印刷」の普及で知られる人物は？",
    "choices": [
      "ニュートン",
      "ガリレオ",
      "グーテンベルク"
    ],
    "answer": 2,
    "explanation": "グーテンベルクは欧州で活版印刷を発展させました。"
  },
  {
    "category": "気象・環境",
    "level": "初級",
    "question": "「ヒートアイランド」の特徴は？",
    "choices": [
      "都市部だけ雨が降らない",
      "都市部の気温が周辺より高い",
      "都市部の重力が増す"
    ],
    "answer": 1,
    "explanation": "人工排熱や地表面の性質などが関係します。"
  },
  {
    "category": "技術・ICT",
    "level": "中級",
    "question": "CSSの主な役割は？",
    "choices": [
      "電波を増幅する",
      "CPUを冷却する",
      "ウェブページの見た目を指定する"
    ],
    "answer": 2,
    "explanation": "CSSは色や配置などを指定します。"
  },
  {
    "category": "身近な素材・道具",
    "level": "中級",
    "question": "真ちゅうの主成分は？",
    "choices": [
      "金と銀",
      "銅と亜鉛",
      "鉄と炭素"
    ],
    "answer": 1,
    "explanation": "真ちゅうは銅と亜鉛の合金です。"
  },
  {
    "category": "水道・浄水",
    "level": "上級",
    "question": "「残留塩素」を確認する目的は？",
    "choices": [
      "消毒効果が残っているか確かめる",
      "硬度を増やす",
      "水の色を付ける"
    ],
    "answer": 0,
    "explanation": "給水栓まで消毒効果が保たれているかを確認します。"
  },
  {
    "category": "建設・土木",
    "level": "中級",
    "question": "「プレストレストコンクリート」の特徴は？",
    "choices": [
      "水を使わない",
      "砂を使わない",
      "あらかじめ圧縮力を与える"
    ],
    "answer": 2,
    "explanation": "圧縮力を導入して引張応力の影響を抑えます。"
  },
  {
    "category": "防災・安全",
    "level": "初級",
    "question": "作業前のKY活動の目的は？",
    "choices": [
      "天気を予言する",
      "危険を予測して対策する",
      "工期を必ず短縮する"
    ],
    "answer": 1,
    "explanation": "作業の危険要因を共有し対策を考えます。"
  },
  {
    "category": "科学・物理",
    "level": "中級",
    "question": "仕事・エネルギーのSI単位は？",
    "choices": [
      "アンペア",
      "ジュール",
      "ルクス"
    ],
    "answer": 1,
    "explanation": "エネルギーはジュールで表します。"
  },
  {
    "category": "世界・地理",
    "level": "中級",
    "question": "トルコの首都は？",
    "choices": [
      "イスタンブール",
      "イズミル",
      "アンカラ"
    ],
    "answer": 2,
    "explanation": "トルコの首都はアンカラです。"
  },
  {
    "category": "生き物・自然",
    "level": "上級",
    "question": "光合成で放出される気体は？",
    "choices": [
      "アルゴン",
      "酸素",
      "水素"
    ],
    "answer": 1,
    "explanation": "光合成では水の分解に由来する酸素が放出されます。"
  },
  {
    "category": "歴史・文化",
    "level": "中級",
    "question": "古代エジプトで使われた文字は？",
    "choices": [
      "ひらがな",
      "ハングル",
      "ヒエログリフ"
    ],
    "answer": 2,
    "explanation": "ヒエログリフは古代エジプトの文字体系です。"
  },
  {
    "category": "食・暮らし",
    "level": "初級",
    "question": "オリーブ油の主な脂肪酸の一つは？",
    "choices": [
      "酢酸",
      "オレイン酸",
      "乳酸"
    ],
    "answer": 1,
    "explanation": "オリーブ油にはオレイン酸が多く含まれます。"
  },
  {
    "category": "技術・ICT",
    "level": "中級",
    "question": "JavaScriptの主な役割は？",
    "choices": [
      "画面を印刷するだけ",
      "ウェブページの動作を制御する",
      "電源を交換する"
    ],
    "answer": 1,
    "explanation": "JavaScriptは表示切り替えなどの処理に使えます。"
  },
  {
    "category": "数学・論理",
    "level": "中級",
    "question": "0は偶数？",
    "choices": [
      "偶数",
      "どちらでもない",
      "奇数"
    ],
    "answer": 0,
    "explanation": "0は2で割り切れる整数なので偶数です。"
  },
  {
    "category": "建設・土木",
    "level": "上級",
    "question": "「かぶり厚さ」とは？",
    "choices": [
      "橋の全長",
      "型枠の高さ",
      "鉄筋表面からコンクリート表面までの距離"
    ],
    "answer": 2,
    "explanation": "適切なかぶりは耐久性や耐火性に関係します。"
  },
  {
    "category": "健康・生活",
    "level": "中級",
    "question": "ビタミンDに関係が深い働きは？",
    "choices": [
      "酸素をつくる",
      "血液型を変える",
      "カルシウムの吸収を助ける"
    ],
    "answer": 2,
    "explanation": "ビタミンDはカルシウム代謝に関係します。"
  },
  {
    "category": "科学・物理",
    "level": "初級",
    "question": "電力の単位は？",
    "choices": [
      "ワット",
      "オーム",
      "ボルト"
    ],
    "answer": 0,
    "explanation": "電力は単位時間当たりのエネルギーです。"
  },
  {
    "category": "地理・日本",
    "level": "中級",
    "question": "「親潮」はどの種類の海流？",
    "choices": [
      "寒流",
      "暖流",
      "潮汐"
    ],
    "answer": 0,
    "explanation": "親潮は北から南へ流れる寒流です。"
  },
  {
    "category": "生き物・自然",
    "level": "中級",
    "question": "落葉樹が葉を落とす主な利点は？",
    "choices": [
      "幹を短くする",
      "根をなくす",
      "寒さや乾燥期の水分損失を減らす"
    ],
    "answer": 2,
    "explanation": "葉を落とすことは厳しい季節への適応です。"
  },
  {
    "category": "宇宙・天文",
    "level": "上級",
    "question": "流れ星の光の正体は？",
    "choices": [
      "月の破片だけ",
      "大気中で発光する流星体",
      "星そのものの落下"
    ],
    "answer": 1,
    "explanation": "小さな天体が大気に突入して光ります。"
  },
  {
    "category": "食・暮らし",
    "level": "中級",
    "question": "食塩の主成分は？",
    "choices": [
      "硫酸鉄",
      "炭酸カルシウム",
      "塩化ナトリウム"
    ],
    "answer": 2,
    "explanation": "食塩は主に塩化ナトリウムです。"
  },
  {
    "category": "気象・環境",
    "level": "初級",
    "question": "二酸化炭素は何に分類される？",
    "choices": [
      "不活性な固体",
      "希ガス",
      "温室効果ガス"
    ],
    "answer": 2,
    "explanation": "二酸化炭素は赤外線を吸収する温室効果ガスです。"
  },
  {
    "category": "数学・論理",
    "level": "中級",
    "question": "確率が1/4の事象の百分率は？",
    "choices": [
      "25%",
      "40%",
      "20%"
    ],
    "answer": 0,
    "explanation": "1÷4は0.25です。"
  },
  {
    "category": "身近な素材・道具",
    "level": "中級",
    "question": "青銅の主成分は？",
    "choices": [
      "アルミと亜鉛",
      "鉄とニッケル",
      "銅とスズ"
    ],
    "answer": 2,
    "explanation": "青銅は主に銅とスズの合金です。"
  },
  {
    "category": "水道・浄水",
    "level": "上級",
    "question": "「活性炭」が得意な処理は？",
    "choices": [
      "においの原因物質などの吸着",
      "水を凍らせる",
      "水圧を上げる"
    ],
    "answer": 0,
    "explanation": "活性炭はさまざまな物質を表面に吸着します。"
  },
  {
    "category": "健康・生活",
    "level": "中級",
    "question": "発汗時に水分とともに失われるのは？",
    "choices": [
      "血液型",
      "骨のカルシウム全部",
      "ナトリウムなどの電解質"
    ],
    "answer": 2,
    "explanation": "大量に汗をかくと水分と塩分が失われます。"
  },
  {
    "category": "防災・安全",
    "level": "初級",
    "question": "保護メガネが主に守るのは？",
    "choices": [
      "膝",
      "目",
      "耳"
    ],
    "answer": 1,
    "explanation": "飛来物や粉じんなどから目を守ります。"
  },
  {
    "category": "地理・日本",
    "level": "中級",
    "question": "「黒潮」はどの種類の海流？",
    "choices": [
      "寒流",
      "暖流",
      "河川"
    ],
    "answer": 1,
    "explanation": "黒潮は日本の太平洋側を流れる暖流です。"
  },
  {
    "category": "世界・地理",
    "level": "中級",
    "question": "ニュージーランドの首都は？",
    "choices": [
      "クライストチャーチ",
      "ウェリントン",
      "オークランド"
    ],
    "answer": 1,
    "explanation": "首都はウェリントンです。"
  },
  {
    "category": "宇宙・天文",
    "level": "上級",
    "question": "「光年」は何の単位？",
    "choices": [
      "時間",
      "距離",
      "明るさ"
    ],
    "answer": 1,
    "explanation": "光が1年間に進む距離を表します。"
  },
  {
    "category": "歴史・文化",
    "level": "中級",
    "question": "ローマ数字の「X」はいくつ？",
    "choices": [
      "50",
      "5",
      "10"
    ],
    "answer": 2,
    "explanation": "ローマ数字のXは10を表します。"
  },
  {
    "category": "気象・環境",
    "level": "初級",
    "question": "オゾン層が主に吸収するのは？",
    "choices": [
      "音波",
      "紫外線",
      "地震波"
    ],
    "answer": 1,
    "explanation": "成層圏のオゾンは有害な紫外線を吸収します。"
  },
  {
    "category": "技術・ICT",
    "level": "中級",
    "question": "「API」とは？",
    "choices": [
      "画面の明るさ",
      "ソフトウェア間の機能連携の仕組み",
      "ファイルの拡張子だけ"
    ],
    "answer": 1,
    "explanation": "APIは機能やデータを利用するための窓口です。"
  },
  {
    "category": "身近な素材・道具",
    "level": "中級",
    "question": "鋼の主な構成元素は？",
    "choices": [
      "銅とスズ",
      "鉄と炭素",
      "銀と金"
    ],
    "answer": 1,
    "explanation": "鋼は鉄を主成分とし炭素を含みます。"
  },
  {
    "category": "水道・浄水",
    "level": "上級",
    "question": "水道の「取水施設」が行うのは？",
    "choices": [
      "水を蒸発させる",
      "水源から水を取り入れる",
      "水道料金を計算する"
    ],
    "answer": 1,
    "explanation": "河川やダムなどの水源から原水を取り入れます。"
  },
  {
    "category": "建設・土木",
    "level": "中級",
    "question": "「締固め」の主な目的は？",
    "choices": [
      "鉄筋を曲げる",
      "水を加える",
      "コンクリート内の空隙を減らす"
    ],
    "answer": 2,
    "explanation": "振動などで空気を抜き、密実な状態にします。"
  },
  {
    "category": "防災・安全",
    "level": "初級",
    "question": "耳栓が役立つのは？",
    "choices": [
      "粉じんの吸入防止",
      "転倒防止",
      "騒音による聴覚への負担低減"
    ],
    "answer": 2,
    "explanation": "騒音作業では適切な聴覚保護具を使います。"
  },
  {
    "category": "科学・物理",
    "level": "中級",
    "question": "水の沸点が標高の高い場所で下がるのは？",
    "choices": [
      "気圧が低いため",
      "重力がゼロになるため",
      "酸素が増えるため"
    ],
    "answer": 0,
    "explanation": "気圧が低いと水は低い温度で沸騰します。"
  },
  {
    "category": "世界・地理",
    "level": "中級",
    "question": "スイスの事実上の連邦首都は？",
    "choices": [
      "ジュネーブ",
      "チューリヒ",
      "ベルン"
    ],
    "answer": 2,
    "explanation": "連邦政府の所在地はベルンです。"
  },
  {
    "category": "生き物・自然",
    "level": "上級",
    "question": "年輪ができる主な理由は？",
    "choices": [
      "毎年幹が切れる",
      "季節で木の成長速度が変わる",
      "葉の数が固定"
    ],
    "answer": 1,
    "explanation": "季節による細胞の違いが年輪として現れます。"
  },
  {
    "category": "歴史・文化",
    "level": "中級",
    "question": "ローマ数字の「L」はいくつ？",
    "choices": [
      "50",
      "500",
      "100"
    ],
    "answer": 0,
    "explanation": "ローマ数字のLは50を表します。"
  },
  {
    "category": "食・暮らし",
    "level": "初級",
    "question": "砂糖の主成分は？",
    "choices": [
      "ショ糖",
      "デンプン",
      "グルテン"
    ],
    "answer": 0,
    "explanation": "一般的な砂糖の主成分はショ糖です。"
  },
  {
    "category": "技術・ICT",
    "level": "中級",
    "question": "「CSV」の特徴は？",
    "choices": [
      "動画専用形式",
      "音声専用形式",
      "区切り文字で表データを表す"
    ],
    "answer": 2,
    "explanation": "CSVは表形式のデータ交換によく使われます。"
  },
  {
    "category": "数学・論理",
    "level": "中級",
    "question": "平均値は何を表す？",
    "choices": [
      "最小値だけ",
      "最大値だけ",
      "合計を個数で割った値"
    ],
    "answer": 2,
    "explanation": "算術平均は値の合計を個数で割ります。"
  },
  {
    "category": "建設・土木",
    "level": "上級",
    "question": "「中性化」が鉄筋に与える影響は？",
    "choices": [
      "鉄筋が必ず太くなる",
      "腐食しやすくなる場合がある",
      "強度が無限に増す"
    ],
    "answer": 1,
    "explanation": "アルカリ性が低下すると鉄筋の保護状態が変わります。"
  },
  {
    "category": "健康・生活",
    "level": "中級",
    "question": "「BMI」の計算に使うのは？",
    "choices": [
      "脈拍と体温",
      "体重と身長",
      "血圧と年齢だけ"
    ],
    "answer": 1,
    "explanation": "BMIは体重kgを身長mの二乗で割って求めます。"
  },
  {
    "category": "科学・物理",
    "level": "初級",
    "question": "金属が熱で伸びる現象は？",
    "choices": [
      "凝固",
      "熱膨張",
      "昇華"
    ],
    "answer": 1,
    "explanation": "温度が上がると多くの物質は膨張します。"
  },
  {
    "category": "地理・日本",
    "level": "中級",
    "question": "太平洋側で冬に乾燥しやすい主な理由は？",
    "choices": [
      "山越えの季節風が乾燥する",
      "地球が止まる",
      "海が凍る"
    ],
    "answer": 0,
    "explanation": "日本海側で雪を降らせた空気が山を越えて乾燥します。"
  },
  {
    "category": "生き物・自然",
    "level": "中級",
    "question": "渡り鳥が移動する主な理由は？",
    "choices": [
      "繁殖や餌に適した環境を利用する",
      "磁石を探す",
      "羽を交換するだけ"
    ],
    "answer": 0,
    "explanation": "季節ごとに生息に適した地域へ移動します。"
  },
  {
    "category": "宇宙・天文",
    "level": "上級",
    "question": "月の裏側が地球からほぼ見えない理由は？",
    "choices": [
      "月が自転しない",
      "地球が光を遮る",
      "月の自転と公転が同期している"
    ],
    "answer": 2,
    "explanation": "月はほぼ同じ面を地球に向けています。"
  },
  {
    "category": "食・暮らし",
    "level": "中級",
    "question": "牛乳に含まれる代表的な糖は？",
    "choices": [
      "乳糖",
      "果糖だけ",
      "麦芽糖だけ"
    ],
    "answer": 0,
    "explanation": "乳糖は牛乳などに含まれる糖です。"
  },
  {
    "category": "気象・環境",
    "level": "初級",
    "question": "「酸性雨」に関係する大気汚染物質は？",
    "choices": [
      "ヘリウムだけ",
      "酸素だけ",
      "硫黄酸化物や窒素酸化物"
    ],
    "answer": 2,
    "explanation": "大気中で酸に変化し降水に影響します。"
  },
  {
    "category": "数学・論理",
    "level": "中級",
    "question": "中央値とは？",
    "choices": [
      "最も多い値だけ",
      "最も大きい値",
      "並べたデータの中央の値"
    ],
    "answer": 2,
    "explanation": "中央値はデータを順に並べたときの中央です。"
  },
  {
    "category": "身近な素材・道具",
    "level": "中級",
    "question": "「断熱材」の主な役割は？",
    "choices": [
      "光を必ず増幅する",
      "熱の移動を抑える",
      "音を必ず消す"
    ],
    "answer": 1,
    "explanation": "熱の伝わりを抑えて省エネなどに役立ちます。"
  },
  {
    "category": "水道・浄水",
    "level": "上級",
    "question": "浄水場で生じる汚泥の主な由来は？",
    "choices": [
      "取り除いた濁質など",
      "新しく作った砂糖",
      "空気中の窒素だけ"
    ],
    "answer": 0,
    "explanation": "原水から除去した粒子などが汚泥になります。"
  },
  {
    "category": "健康・生活",
    "level": "中級",
    "question": "休息時の深呼吸で意識することは？",
    "choices": [
      "無理なくゆっくり呼吸する",
      "息を限界まで止める",
      "必ず速く呼吸する"
    ],
    "answer": 0,
    "explanation": "無理のない呼吸を心掛けましょう。"
  },
  {
    "category": "防災・安全",
    "level": "初級",
    "question": "粉じん作業で必要なのは？",
    "choices": [
      "耳栓だけ",
      "普通の帽子だけ",
      "作業に適した呼吸用保護具"
    ],
    "answer": 2,
    "explanation": "粉じんの種類や濃度に応じた対策が必要です。"
  },
  {
    "category": "地理・日本",
    "level": "中級",
    "question": "日本の国土で最も多い土地利用は？",
    "choices": [
      "森林",
      "住宅地",
      "水田"
    ],
    "answer": 0,
    "explanation": "日本の国土の大部分は森林です。"
  },
  {
    "category": "世界・地理",
    "level": "中級",
    "question": "「フィヨルド」が形成される主な原因は？",
    "choices": [
      "火山灰の堆積",
      "氷河の侵食",
      "砂丘の移動"
    ],
    "answer": 1,
    "explanation": "氷河が削った谷に海水が入り込みます。"
  },
  {
    "category": "宇宙・天文",
    "level": "上級",
    "question": "日食が起こる配置は？",
    "choices": [
      "月と太陽の間に火星",
      "地球と月の間に太陽",
      "太陽と地球の間に月"
    ],
    "answer": 2,
    "explanation": "月が太陽の前を通ると日食になります。"
  },
  {
    "category": "歴史・文化",
    "level": "中級",
    "question": "日本の旧暦で「師走」は何月？",
    "choices": [
      "6月",
      "3月",
      "12月"
    ],
    "answer": 2,
    "explanation": "師走は旧暦の12月の呼び名です。"
  },
  {
    "category": "気象・環境",
    "level": "初級",
    "question": "PM2.5の「2.5」は何の大きさ？",
    "choices": [
      "粒子径2.5マイクロメートル以下",
      "2.5ミリメートル以上",
      "2.5センチメートル"
    ],
    "answer": 0,
    "explanation": "微小粒子状物質の大きさを示します。"
  },
  {
    "category": "技術・ICT",
    "level": "中級",
    "question": "「JSON」の主な用途は？",
    "choices": [
      "構造化データの受け渡し",
      "写真の圧縮だけ",
      "紙の印刷だけ"
    ],
    "answer": 0,
    "explanation": "JSONはデータ交換によく使われます。"
  },
  {
    "category": "身近な素材・道具",
    "level": "中級",
    "question": "「防水層」の主な役割は？",
    "choices": [
      "空気を加熱する",
      "水の浸入を防ぐ",
      "建物を発電する"
    ],
    "answer": 1,
    "explanation": "屋根や地下構造物などで水の侵入を防ぎます。"
  },
  {
    "category": "水道・浄水",
    "level": "上級",
    "question": "水道の「導水管」が主に運ぶのは？",
    "choices": [
      "雨どいの雨水",
      "家庭の排水",
      "取水した原水"
    ],
    "answer": 2,
    "explanation": "取水施設から浄水場などへ原水を運びます。"
  },
  {
    "category": "建設・土木",
    "level": "中級",
    "question": "「杭基礎」の主な役割は？",
    "choices": [
      "建物を冷やす",
      "照明を支えるだけ",
      "荷重を深い地盤へ伝える"
    ],
    "answer": 2,
    "explanation": "杭は支持層などへ荷重を伝える基礎形式です。"
  },
  {
    "category": "防災・安全",
    "level": "初級",
    "question": "感電防止に重要なのは？",
    "choices": [
      "濡れた手で触る",
      "電源を遮断して確認する",
      "被覆破損を放置する"
    ],
    "answer": 1,
    "explanation": "作業前に停電・無電圧の確認などを行います。"
  },
  {
    "category": "科学・物理",
    "level": "中級",
    "question": "レンズで光が曲がる現象は？",
    "choices": [
      "蒸発",
      "屈折",
      "燃焼"
    ],
    "answer": 1,
    "explanation": "異なる媒質の境界で光の進む向きが変わります。"
  },
  {
    "category": "世界・地理",
    "level": "中級",
    "question": "「モンスーン」とは？",
    "choices": [
      "海底地震",
      "季節によって向きが変わる風",
      "砂漠の砂嵐だけ"
    ],
    "answer": 1,
    "explanation": "季節風は大陸と海洋の温度差などで生じます。"
  },
  {
    "category": "生き物・自然",
    "level": "上級",
    "question": "カメレオンが色を変える理由の一つは？",
    "choices": [
      "体温調節や情報伝達",
      "呼吸を止めるため",
      "必ず背景と同じにするためだけ"
    ],
    "answer": 0,
    "explanation": "色の変化は体温調節や個体間の信号にも関係します。"
  },
  {
    "category": "歴史・文化",
    "level": "中級",
    "question": "日本の旧暦で「弥生」は何月？",
    "choices": [
      "8月",
      "3月",
      "11月"
    ],
    "answer": 1,
    "explanation": "弥生は旧暦の3月の呼び名です。"
  },
  {
    "category": "食・暮らし",
    "level": "初級",
    "question": "豆腐を固めるのに使うものは？",
    "choices": [
      "酵母だけ",
      "砂糖だけ",
      "凝固剤"
    ],
    "answer": 2,
    "explanation": "にがりなどの凝固剤で豆乳を固めます。"
  },
  {
    "category": "技術・ICT",
    "level": "中級",
    "question": "「キャッシュ」の目的は？",
    "choices": [
      "全データを削除する",
      "再利用するデータを一時保存する",
      "通信を必ず停止する"
    ],
    "answer": 1,
    "explanation": "キャッシュは読み込みを速くする場合があります。"
  },
  {
    "category": "数学・論理",
    "level": "中級",
    "question": "最頻値とは？",
    "choices": [
      "最大値",
      "最も多く現れる値",
      "平均値"
    ],
    "answer": 1,
    "explanation": "最頻値は出現回数が最も多い値です。"
  },
  {
    "category": "建設・土木",
    "level": "上級",
    "question": "「土留め」が必要となる主な理由は？",
    "choices": [
      "掘削面の崩壊を防ぐ",
      "雨を止める",
      "土の色を変える"
    ],
    "answer": 0,
    "explanation": "掘削時に周辺地盤を安定させます。"
  },
  {
    "category": "健康・生活",
    "level": "中級",
    "question": "筋肉を動かすエネルギー源の一つは？",
    "choices": [
      "糖質",
      "食塩だけ",
      "水だけ"
    ],
    "answer": 0,
    "explanation": "糖質は身体活動の重要なエネルギー源です。"
  },
  {
    "category": "科学・物理",
    "level": "初級",
    "question": "磁石の同じ極同士はどうなる？",
    "choices": [
      "反発する",
      "引き合う",
      "必ず無反応"
    ],
    "answer": 0,
    "explanation": "N極同士やS極同士は反発します。"
  },
  {
    "category": "地理・日本",
    "level": "中級",
    "question": "東京の青梅市を流れる主な河川は？",
    "choices": [
      "江戸川",
      "多摩川",
      "荒川本流"
    ],
    "answer": 1,
    "explanation": "青梅市には多摩川が流れています。"
  },
  {
    "category": "生き物・自然",
    "level": "中級",
    "question": "カエルは何類？",
    "choices": [
      "爬虫類",
      "両生類",
      "魚類"
    ],
    "answer": 1,
    "explanation": "多くのカエルは幼生期に水中で生活します。"
  },
  {
    "category": "宇宙・天文",
    "level": "上級",
    "question": "月食が起こる配置は？",
    "choices": [
      "地球と太陽の間に金星",
      "太陽と地球の間に月",
      "太陽と月の間に地球"
    ],
    "answer": 2,
    "explanation": "月が地球の影に入ると月食になります。"
  },
  {
    "category": "食・暮らし",
    "level": "中級",
    "question": "寒天の主な原料は？",
    "choices": [
      "牛乳",
      "海藻",
      "小麦粉"
    ],
    "answer": 1,
    "explanation": "寒天はテングサなどの海藻から作られます。"
  },
  {
    "category": "気象・環境",
    "level": "初級",
    "question": "「生物多様性」が含むものは？",
    "choices": [
      "動物の数だけ",
      "生態系・種・遺伝子の多様性",
      "植物の高さだけ"
    ],
    "answer": 1,
    "explanation": "多様性には複数の階層があります。"
  },
  {
    "category": "数学・論理",
    "level": "中級",
    "question": "正方形の対角線は一辺の約何倍？",
    "choices": [
      "3.14倍",
      "1.414倍",
      "2倍"
    ],
    "answer": 1,
    "explanation": "ピタゴラスの定理より√2倍です。"
  },
  {
    "category": "身近な素材・道具",
    "level": "中級",
    "question": "「潤滑油」の主な目的は？",
    "choices": [
      "金属を必ず溶かす",
      "摩擦や摩耗を減らす",
      "摩擦を増やす"
    ],
    "answer": 1,
    "explanation": "接触部の摩擦や摩耗を低減します。"
  },
  {
    "category": "水道・浄水",
    "level": "上級",
    "question": "浄水場の「薬品注入設備」が担うのは？",
    "choices": [
      "処理に必要な薬品を加える",
      "水を加熱するだけ",
      "水を発電する"
    ],
    "answer": 0,
    "explanation": "凝集や消毒などに必要な薬品を適切に注入します。"
  },
  {
    "category": "健康・生活",
    "level": "中級",
    "question": "歩行時の転倒予防に役立つのは？",
    "choices": [
      "スマホだけを見る",
      "急いで走る",
      "足元の段差を確認する"
    ],
    "answer": 2,
    "explanation": "段差や滑りやすい場所に注意しましょう。"
  },
  {
    "category": "防災・安全",
    "level": "初級",
    "question": "火災時の煙で注意すべきことは？",
    "choices": [
      "換気口へ近づく",
      "煙の中を走り回る",
      "煙を吸わないよう低い姿勢で避難する"
    ],
    "answer": 2,
    "explanation": "煙には有害な成分が含まれることがあります。"
  },
  {
    "category": "地理・日本",
    "level": "中級",
    "question": "「扇状地」ができやすいのは？",
    "choices": [
      "山地から平野へ出る谷口",
      "山頂の火口",
      "海底の深い場所"
    ],
    "answer": 0,
    "explanation": "河川が運ぶ砂礫が谷口付近に堆積します。"
  },
  {
    "category": "世界・地理",
    "level": "中級",
    "question": "世界最大の海洋は？",
    "choices": [
      "大西洋",
      "インド洋",
      "太平洋"
    ],
    "answer": 2,
    "explanation": "太平洋は地球最大の海洋です。"
  },
  {
    "category": "宇宙・天文",
    "level": "上級",
    "question": "天の川銀河に属する恒星は？",
    "choices": [
      "シリウス以外は全部別銀河",
      "太陽",
      "銀河系外のクエーサー"
    ],
    "answer": 1,
    "explanation": "太陽は天の川銀河に属します。"
  },
  {
    "category": "歴史・文化",
    "level": "中級",
    "question": "「和紙」の主な原料の一つは？",
    "choices": [
      "石油",
      "鉄鉱石",
      "コウゾ"
    ],
    "answer": 2,
    "explanation": "コウゾやミツマタなどが和紙に使われます。"
  },
  {
    "category": "気象・環境",
    "level": "初級",
    "question": "「再生可能エネルギー」の例は？",
    "choices": [
      "石炭",
      "石油",
      "太陽光"
    ],
    "answer": 2,
    "explanation": "太陽光は自然界で補充されるエネルギーです。"
  },
  {
    "category": "技術・ICT",
    "level": "中級",
    "question": "「バックアップ」の主な目的は？",
    "choices": [
      "パスワードを公開する",
      "画面を明るくする",
      "データを復旧できるようにする"
    ],
    "answer": 2,
    "explanation": "別の場所にコピーを保存して復旧に備えます。"
  },
  {
    "category": "身近な素材・道具",
    "level": "中級",
    "question": "ベアリングの主な役割は？",
    "choices": [
      "光を反射する",
      "水を消毒する",
      "回転部分の摩擦を減らす"
    ],
    "answer": 2,
    "explanation": "軸受は回転を支え摩擦を抑えます。"
  },
  {
    "category": "水道・浄水",
    "level": "上級",
    "question": "水質の「色度」が示すのは？",
    "choices": [
      "水の深さ",
      "水の色の程度",
      "水の硬さ"
    ],
    "answer": 1,
    "explanation": "色度は水の着色の程度を表す指標です。"
  },
  {
    "category": "建設・土木",
    "level": "中級",
    "question": "「コールドジョイント」と関係するのは？",
    "choices": [
      "砂の産地",
      "打重ね時間の間隔",
      "鉄筋の直径だけ"
    ],
    "answer": 1,
    "explanation": "打継ぎが一体化しにくい状態になることがあります。"
  },
  {
    "category": "防災・安全",
    "level": "初級",
    "question": "台風接近前に確認したいのは？",
    "choices": [
      "資材を高所に放置",
      "窓を開け放つ",
      "飛散しやすい物の固定"
    ],
    "answer": 2,
    "explanation": "強風で資材が飛散しないよう備えます。"
  },
  {
    "category": "科学・物理",
    "level": "中級",
    "question": "物体が浮く力を何という？",
    "choices": [
      "遠心力だけ",
      "摩擦力",
      "浮力"
    ],
    "answer": 2,
    "explanation": "流体から受ける上向きの力を浮力と呼びます。"
  },
  {
    "category": "世界・地理",
    "level": "中級",
    "question": "アンデス山脈があるのは？",
    "choices": [
      "ヨーロッパ",
      "南アメリカ",
      "オーストラリア"
    ],
    "answer": 1,
    "explanation": "アンデス山脈は南米西部に延びます。"
  },
  {
    "category": "生き物・自然",
    "level": "上級",
    "question": "キノコは何の仲間？",
    "choices": [
      "動物",
      "植物",
      "菌類"
    ],
    "answer": 2,
    "explanation": "キノコは光合成しない菌類です。"
  },
  {
    "category": "歴史・文化",
    "level": "中級",
    "question": "「漆器」に使う漆は何から得る？",
    "choices": [
      "海水",
      "石灰岩",
      "ウルシの木の樹液"
    ],
    "answer": 2,
    "explanation": "ウルシの樹液を加工して塗料にします。"
  },
  {
    "category": "食・暮らし",
    "level": "初級",
    "question": "ゼラチンの主な由来は？",
    "choices": [
      "海水の塩",
      "動物のコラーゲン",
      "小麦のデンプン"
    ],
    "answer": 1,
    "explanation": "ゼラチンはコラーゲンを原料とします。"
  },
  {
    "category": "技術・ICT",
    "level": "中級",
    "question": "「二要素認証」の考え方は？",
    "choices": [
      "IDを公開する",
      "同じパスワードを2回入力",
      "異なる種類の認証要素を組み合わせる"
    ],
    "answer": 2,
    "explanation": "知識・所持・生体など異なる要素を組み合わせます。"
  },
  {
    "category": "数学・論理",
    "level": "中級",
    "question": "円の面積を求める式は？",
    "choices": [
      "半径×半径×円周率",
      "直径×円周率",
      "半径×2"
    ],
    "answer": 0,
    "explanation": "円の面積はπr²です。"
  },
  {
    "category": "建設・土木",
    "level": "上級",
    "question": "「路盤」の主な役割は？",
    "choices": [
      "交通荷重を分散し路床に伝える",
      "空気を浄化する",
      "信号を制御する"
    ],
    "answer": 0,
    "explanation": "舗装の下で荷重を支える重要な層です。"
  },
  {
    "category": "健康・生活",
    "level": "中級",
    "question": "「概日リズム」の周期はおおむね？",
    "choices": [
      "約24時間",
      "約7日間",
      "約3時間"
    ],
    "answer": 0,
    "explanation": "体内時計は約24時間の周期に関係します。"
  },
  {
    "category": "科学・物理",
    "level": "初級",
    "question": "「慣性」と関係するのは？",
    "choices": [
      "光の色",
      "運動状態を保とうとする性質",
      "水の酸性"
    ],
    "answer": 1,
    "explanation": "外力がなければ運動状態を保つ性質です。"
  },
  {
    "category": "地理・日本",
    "level": "中級",
    "question": "「三角州」ができやすいのは？",
    "choices": [
      "山の尾根",
      "河口付近",
      "砂漠の中央"
    ],
    "answer": 1,
    "explanation": "河川が運んだ土砂が河口に堆積します。"
  },
  {
    "category": "生き物・自然",
    "level": "中級",
    "question": "ミミズが土壌に与える影響は？",
    "choices": [
      "土をガラスに変える",
      "土を耕し通気性を高める",
      "水を完全に消す"
    ],
    "answer": 1,
    "explanation": "ミミズの活動は土壌構造に影響します。"
  },
  {
    "category": "宇宙・天文",
    "level": "上級",
    "question": "北極星がほぼ動かなく見えるのは？",
    "choices": [
      "地球の自転軸の延長方向に近い",
      "最も近い星だから",
      "地球を回っているから"
    ],
    "answer": 0,
    "explanation": "北極星は天の北極に近い位置にあります。"
  },
  {
    "category": "食・暮らし",
    "level": "中級",
    "question": "食品の冷凍保存で遅くなるのは？",
    "choices": [
      "重力",
      "微生物の増殖や化学反応",
      "すべての劣化が完全停止"
    ],
    "answer": 1,
    "explanation": "冷凍でも品質変化が完全に止まるわけではありません。"
  },
  {
    "category": "気象・環境",
    "level": "初級",
    "question": "「地熱発電」が利用するのは？",
    "choices": [
      "海の塩分",
      "地中の熱",
      "月の光"
    ],
    "answer": 1,
    "explanation": "地下の熱エネルギーを利用します。"
  },
  {
    "category": "数学・論理",
    "level": "中級",
    "question": "円周の長さを求める式は？",
    "choices": [
      "半径の二乗",
      "直径の二乗",
      "直径×円周率"
    ],
    "answer": 2,
    "explanation": "円周はπdです。"
  },
  {
    "category": "身近な素材・道具",
    "level": "中級",
    "question": "「てこ」の支点とは？",
    "choices": [
      "回転の中心となる点",
      "荷物の重心だけ",
      "力を加える点だけ"
    ],
    "answer": 0,
    "explanation": "てこは支点を中心に回転します。"
  },
  {
    "category": "水道・浄水",
    "level": "上級",
    "question": "浄水場の「逆洗」の目的は？",
    "choices": [
      "塩素を取り除く",
      "ろ材にたまった汚れを洗い流す",
      "水を逆向きに配水する"
    ],
    "answer": 1,
    "explanation": "ろ過池の洗浄では水などを逆流させて汚れを除きます。"
  },
  {
    "category": "健康・生活",
    "level": "中級",
    "question": "健康的な休憩の取り方は？",
    "choices": [
      "ずっと同じ姿勢",
      "作業の合間に姿勢を変える",
      "疲れても休まない"
    ],
    "answer": 1,
    "explanation": "適度な休憩と姿勢変更は負担軽減に役立ちます。"
  },
  {
    "category": "防災・安全",
    "level": "初級",
    "question": "避難情報を確認する主な目的は？",
    "choices": [
      "雨を止める",
      "地震を予測する",
      "避難の判断を早める"
    ],
    "answer": 2,
    "explanation": "自治体などの情報を確認して行動につなげます。"
  },
  {
    "category": "地理・日本",
    "level": "中級",
    "question": "日本の火山が多い理由は？",
    "choices": [
      "海が浅いだけ",
      "赤道上にある",
      "プレート境界付近に位置する"
    ],
    "answer": 2,
    "explanation": "沈み込むプレートに関連した火山活動があります。"
  },
  {
    "category": "世界・地理",
    "level": "中級",
    "question": "アルプス山脈があるのは？",
    "choices": [
      "ヨーロッパ",
      "南極",
      "アフリカ南部"
    ],
    "answer": 0,
    "explanation": "アルプスはヨーロッパ中南部に広がります。"
  },
  {
    "category": "宇宙・天文",
    "level": "上級",
    "question": "国際宇宙ステーションが周回するのは？",
    "choices": [
      "地球",
      "月",
      "火星"
    ],
    "answer": 0,
    "explanation": "ISSは地球低軌道を周回しています。"
  },
  {
    "category": "歴史・文化",
    "level": "中級",
    "question": "「陶器」と「磁器」の主な違いの一つは？",
    "choices": [
      "必ず色が赤いか",
      "原料や焼成温度",
      "必ず形が丸いか"
    ],
    "answer": 1,
    "explanation": "磁器は一般に陶器より高温で焼成されます。"
  },
  {
    "category": "気象・環境",
    "level": "初級",
    "question": "「水力発電」で主に利用するのは？",
    "choices": [
      "水の色",
      "水の位置エネルギーなど",
      "水の硬度"
    ],
    "answer": 1,
    "explanation": "落差や流量を利用して発電します。"
  },
  {
    "category": "技術・ICT",
    "level": "中級",
    "question": "「フィッシング」で狙われやすいのは？",
    "choices": [
      "ログイン情報など",
      "画面の色",
      "モニターの重さ"
    ],
    "answer": 0,
    "explanation": "偽サイトなどで認証情報を盗もうとします。"
  },
  {
    "category": "身近な素材・道具",
    "level": "中級",
    "question": "「滑車」を組み合わせる利点は？",
    "choices": [
      "必要な力の大きさや向きを変えられる",
      "重力を消せる",
      "質量をなくせる"
    ],
    "answer": 0,
    "explanation": "動滑車などで必要な力を小さくできます。"
  },
  {
    "category": "水道・浄水",
    "level": "上級",
    "question": "浄水場で流量計が測るのは？",
    "choices": [
      "水の色",
      "単位時間に流れる水量",
      "気温"
    ],
    "answer": 1,
    "explanation": "流量計は一定時間に流れる水の量を測定します。"
  },
  {
    "category": "建設・土木",
    "level": "中級",
    "question": "「レベル測量」で求めるのは？",
    "choices": [
      "土のpH",
      "風速",
      "高低差"
    ],
    "answer": 2,
    "explanation": "水準測量では地点間の高さの差を測ります。"
  },
  {
    "category": "防災・安全",
    "level": "初級",
    "question": "「指差呼称」の目的は？",
    "choices": [
      "道具を軽くする",
      "確認漏れや操作ミスを減らす",
      "騒音を増やす"
    ],
    "answer": 1,
    "explanation": "対象を指して声に出す確認は注意を向ける助けになります。"
  },
  {
    "category": "科学・物理",
    "level": "中級",
    "question": "温度のSI基本単位は？",
    "choices": [
      "ケルビン",
      "摂氏度だけ",
      "カロリー"
    ],
    "answer": 0,
    "explanation": "熱力学温度のSI基本単位はケルビンです。"
  },
  {
    "category": "世界・地理",
    "level": "中級",
    "question": "ナイル川が流れ込む海は？",
    "choices": [
      "黒海",
      "紅海",
      "地中海"
    ],
    "answer": 2,
    "explanation": "ナイル川は北へ流れて地中海に注ぎます。"
  },
  {
    "category": "生き物・自然",
    "level": "上級",
    "question": "海藻のコンブが属するのは？",
    "choices": [
      "褐藻類",
      "シダ植物",
      "コケ植物"
    ],
    "answer": 0,
    "explanation": "コンブは褐藻類の海藻です。"
  },
  {
    "category": "歴史・文化",
    "level": "中級",
    "question": "「折り紙」の鶴に使う基本の紙形は？",
    "choices": [
      "円形だけ",
      "正方形",
      "三角形だけ"
    ],
    "answer": 1,
    "explanation": "一般的な折り鶴は正方形の紙から折ります。"
  },
  {
    "category": "食・暮らし",
    "level": "初級",
    "question": "「賞味期限」が主に示すのは？",
    "choices": [
      "製造開始時刻",
      "おいしく食べられる目安",
      "必ず腐る瞬間"
    ],
    "answer": 1,
    "explanation": "未開封で表示の保存方法を守った場合の期限です。"
  },
  {
    "category": "技術・ICT",
    "level": "中級",
    "question": "GitHub Pagesが主に公開できるのは？",
    "choices": [
      "静的なウェブページ",
      "物理的なサーバー機器",
      "電話回線"
    ],
    "answer": 0,
    "explanation": "HTML・CSS・JavaScriptなどを公開できます。"
  },
  {
    "category": "数学・論理",
    "level": "中級",
    "question": "「比例」でxが2倍になるとyは？",
    "choices": [
      "必ず半分になる",
      "必ず4倍になる",
      "2倍になる"
    ],
    "answer": 2,
    "explanation": "y=axの関係ではxが2倍ならyも2倍です。"
  }
];
