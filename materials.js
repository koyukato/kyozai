/* =====================================================================
   教材リスト（このファイルだけ編集すれば一覧に反映されます）
   ---------------------------------------------------------------------
   ・教材を1つ追加するときは、下の MATERIALS の中に { ... }, を1つ足します。
   ・kanri.html（教材の追加・管理ページ）を使うと、ファイルのコピーとこのリストの書き換えを自動でやります。
   ・JSON ではなく JS にしているのは、共有フォルダで index.html を
     ダブルクリックで開いたとき（file://）にも読み込めるようにするためです。
   ===================================================================== */

window.SITE = {
  title: "情報Ⅰ 教材置き場",
  subtitle: "授業で使うWeb教材・プリントをまとめています",
  author: "Koyu",
  // ヘッダーの魚のセリフ（魚を押すたびに変わる。1つ目が最初に出る）
  serifu: [
    "どれで学ぶ？",
    "押したね？",
    "ピカピカ〜！",
    "わからなかったら、何回でも見ていいよ",
    "今日もいっしょにやってみよう",
    "まずは1つ開いてみよう"
  ]
};

/* イラスト（assets/illust/ に入っている絵）
   ・教材ごとに chara: "uni" のように書くと、そのカードからそのキャラがのぞく
   ・chara: "none" でキャラなし。書かなければ自動（2枚に1枚くらい）
   ・新しい絵は kanri.html の「カードのキャラを追加する」から足せる（背景の透明化も自動）
   ・名前は日本語でもよい（例："ウニ君": "assets/illust/chara-unikun.png"） */
// ==== キャラ ここから（kanri.html が自動で書き換えます。手で直してもOK） ====
window.CHARAS = {
  "sakana":         "assets/illust/sakana.png",
  "sakana-ashi":    "assets/illust/sakana-ashi.png",
  "soccer":         "assets/illust/soccer.png",
  "uni":            "assets/illust/uni.png",
  "uni-doudatta":   "assets/illust/uni-doudatta.png",
  "kaeru-doudatta": "assets/illust/kaeru-doudatta.png",
  "gaan":           "assets/illust/gaan.png"
};
// ==== キャラ ここまで ====

/* 単元（key は materials の unit に書く文字。並び順もこの順） */
window.UNITS = [
  { key: "u1",    label: "情報社会の問題解決" },
  { key: "u2",    label: "コミュニケーションと情報デザイン" },
  { key: "u3",    label: "コンピュータとプログラミング" },
  { key: "u4",    label: "情報通信ネットワークとデータの活用" },
  { key: "kyotsu", label: "共通テスト対策" },
  { key: "tankyu", label: "情報探究" },
  { key: "other", label: "その他" }
];

/* 種類（type に書く文字） */
window.TYPES = {
  web:   "Web教材",      // ゲーム・シミュレーションなど、ブラウザで動くもの
  tool:  "ツール",        // 開発環境・計算機など
  print: "プリント",      // 早見表・まとめ（印刷して使えるもの）
  slide: "スライド",
  doc:   "先生向け資料"   // 指導案・指導計画など
};

/* ---------------------------------------------------------------------
   各項目の書き方
     title    : 教材名
     desc     : 1〜2行の説明（生徒も読みます）
     unit     : 上の UNITS の key
     type     : 上の TYPES のどれか
     path     : 開くファイル（index.html からの相対パス）か、https:// で始まるURL
     updated  : 最終更新日 "YYYY-MM-DD"（新しい順に並びます。30日以内は NEW 表示）
     offline  : true = ネットなしで動く（校内の共有フォルダでも使える）
                false = インターネットが必要
     tags     : 検索用のキーワード（任意）
     forTeacher: true にすると「先生向け」扱い（ふだんは非表示、切替で表示）
     status   : "準備中" と書くと、一覧には出るがリンクは押せない
     note     : 先生向けメモ（授業での使い方など。「先生向け」表示中だけ見える）
     chara    : カードからのぞくキャラ（上の CHARAS の名前。"none" でなし。省略で自動）
   --------------------------------------------------------------------- */
// ==== 教材リスト ここから（kanri.html が自動で書き換えます。手で直してもOK） ====
window.MATERIALS = [
  {
    title: "月イチ投資ゲーム",
    desc: "25歳の会社員の家計を任されて、実際のファンドの値動きで約7年分の投資を体験する。最後に統計量と回帰直線で結果を分析する。",
    unit: "u1",
    type: "web",
    path: "materials/toushi-game/index.html",
    updated: "2026-12-02",
    offline: true,
    tags: ["投資", "家計", "問題解決", "回帰直線", "相関係数", "Excel", "グループワーク"],
    chara: "soccer",
    note: "2時間連続で実施。結果はExcelファイルで保存させ、共有フォルダに提出させる。先生用の設定（臨時会議の閾値など）は準備画面の「先生用の設定」から。"
  },
  {
    title: "randomモジュール早見表",
    desc: "Pythonのrandomモジュールの主な命令と、つまずきやすい点・使用例をA4一枚にまとめたもの。印刷もできる。",
    unit: "u3",
    type: "print",
    path: "materials/random-hayamihyo/index.html",
    updated: "2026-10-06",
    offline: true,
    tags: ["Python", "乱数", "random", "randint", "choice", "shuffle"],
    chara: "uni"
  },
  {
    title: "Pyノート（授業用Python環境）",
    desc: "ブラウザだけで動くノート形式のPython実行環境。フローチャート表示やエラーの日本語表示つき。",
    unit: "u3",
    type: "tool",
    path: "materials/pynote/index.html",
    updated: "2026-12-06",
    offline: true,
    status: "準備中",
    tags: ["Python", "開発環境", "プログラミング", "DNCL"]
  }
];
// ==== 教材リスト ここまで ====
