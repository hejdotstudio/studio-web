// Japanese copy. Draft translation — have a native speaker proofread before launch.
// Written in the polite です・ます style throughout. The motto keeps " hej!" as its last
// word so it can sit in the chat bubble; Japanese has no spaces between words, so the
// headline is split into phrases with Intl.Segmenter (see splitWords in src/i18n/format.ts).

import type { Dictionary } from "./en";

export const ja: Dictionary = {
  meta: {
    title: "Hej Studio — ソフトウェアスタジオ",
    description:
      "Hej Studioは小さなソフトウェアスタジオです。意欲的なチームのためにプロダクトを設計・開発し、自社プロダクトも運営しています。",
    motto: "素晴らしいウェブデザインの始まりは hej!",
  },

  ui: {
    skipToContent: "本文へスキップ",
    mainNav: "メインメニュー",
    menu: "メニュー",
    close: "閉じる",
    home: "ホーム",
    startProject: "プロジェクトを始める",
    seeOurWork: "実績を見る",
    allWork: "すべての実績",
    allProducts: "すべてのプロダクト",
    viewCase: "詳しく見る",
    visit: "サイトへ",
    soon: "近日公開",
    sample: "サンプル",
    sampleHint: "仮のコンテンツです — src/content で差し替えてください",
    placeholderImage: "仮の画像",
    notifications: "通知",
    dismiss: "閉じる",
    optional: "任意",
    localTime: "現地時間",
    privacy: "プライバシーポリシー",
    terms: "利用規約",
    cookies: {
      label: "Cookieについて",
      message: "このサイトはCookieを使用せず、トラッキングも行いません。保存されるのは選択した言語のみで、お使いの端末内に残ります。",
      ok: "OK",
    },
    language: "言語",
    to: "から",
  },

  nav: {
    work: "実績",
    products: "プロダクト",
    about: "私たちについて",
    contact: "お問い合わせ",
  },

  location: "チェコ・オストラヴァ",

  suggestion: {
    message: "このページは日本語でもご覧いただけます。",
    action: "日本語で見る",
    dismiss: "今はいいです",
  },

  home: {
    lead: "Hej Studioは、経験豊富なメンバーによる小さなチームです。意欲的な企業のためにウェブ、モバイル、AIのプロダクトを設計・開発し、自社プロダクトもつくっています。",
    scroll: "スクロールして見る",
    featured: "注目の実績",
    statementLabel: "スタジオ",
    statement:
      "私たちがつくるのは、ずっと開いたままにしたくなるソフトウェアです。経験豊富な小さなチームが、最初のスケッチから本番運用まで、プロダクトを形にします。意欲的な企業のために、そして私たち自身のために。",
    marqueeLabel: "私たちの仕事",
    work: { label: "実績紹介", title: "最近のプロジェクト。" },
    services: { label: "サービス", title: "得意な4つのこと。" },
    process: { label: "進め方", title: "hejからリリースまで、四半期ではなく数週間で。" },
    products: { label: "自社プロダクト", title: "自分たちのプロダクトもつくっています。" },
  },

  cta: {
    title: "つくりたいものがありますか？hejと声をかけてください。",
    body: "取り組んでいることを教えてください。2営業日以内に創業者が直接お返事します。",
  },

  footer: {
    general: "一般のお問い合わせ",
    newProjects: "新規プロジェクト",
    studio: "スタジオ",
    services: "サービス",
    elsewhere: "SNS",
    imprint:
      "Hej Studioは、チェコの営業登録簿に登録された個人事業主 {company} の屋号です · IČ {companyId} · {address} · 付加価値税（VAT）非登録事業者",
  },

  work: {
    metaDescription: "Hej Studioが手がけたクライアントワークとプロダクトです。",
    label: "実績",
    title: "厳選したプロジェクトとプロダクト。",
    intro: "最近デザインし、つくったものです。クライアントのために、そして私たち自身のために。",
    filterLabel: "プロジェクトを絞り込む",
    all: "すべて",
    showing: { one: "#件のプロジェクトを表示中", other: "#件のプロジェクトを表示中" },
  },

  caseStudy: {
    client: "クライアント",
    year: "年",
    services: "サービス",
    challenge: "課題",
    approach: "アプローチ",
    outcome: "成果",
    hero: "メイン画像",
    detail: "詳細",
    nextProject: "次のプロジェクト",
  },

  productsPage: {
    metaDescription: "Hej Studioが自ら設計・開発・運営しているプロダクトです。",
    label: "プロダクト",
    title: "自分たちのためにつくるもの。",
    intro:
      "クライアントワークの合間に、自社プロダクトをリリースしています。何度もつくり直してきたパターンから生まれ、結果としてクライアントワークの質も高めてくれます。",
    visit: "#を見る",
    notify: "リリース時に通知を受け取る",
  },

  about: {
    metaDescription: "Hej Studioは経験豊富なメンバーによる小さなソフトウェアスタジオです。チームと仕事の進め方をご紹介します。",
    label: "私たちについて",
    title: "丁寧につくられたソフトウェアを愛する、小さなスタジオ。",
    photo: "スタジオ — チーム写真",
    principles: { label: "大切にしていること", title: "私たちの信条を4行で。" },
    process: { label: "進め方", title: "プロジェクトの流れ。" },
    team: { label: "チーム", title: "一緒に働くメンバー。" },
    teammate: "メンバー",
  },

  contact: {
    metaDescription: "プロジェクトについてお聞かせください。2営業日以内にお返事します。",
    label: "プロジェクトを始める",
    title: "つくっているものを教えてください。",
    intro: "いくつか教えていただけると、準備をしてお話しできます。メールの方がよろしければ、こちらまで：",
    faqTitle: "よくある質問",
    fields: {
      services: "どんなサポートが必要ですか？",
      budget: "ご予算",
      timeline: "スケジュール",
      name: "お名前",
      email: "メールアドレス",
      company: "会社名",
      details: "プロジェクトの内容",
    },
    detailsPlaceholder: "何をつくっていて、どうなれば成功だと思いますか？",
    footnote: "2営業日以内にお返事します。メールマガジンは一切お送りしません。",
    privacyNote: "個人情報の取り扱いについて：",
    send: "送信する",
    sending: "送信中…",
    toastTitle: "ありがとうございます。メッセージを受け取りました。",
    toastBody: "2営業日以内にご連絡します。",
    errors: {
      services: "1つ以上選択してください。",
      name: "お名前を入力してください。",
      email: "正しいメールアドレスを入力してください。",
      detailsShort: "一言二言いただけると、準備に役立ちます。",
      detailsLong: "5,000文字以内でご記入ください。",
      send: "メッセージを送信できませんでした。もう一度お試しいただくか、# までメールでご連絡ください。",
    },
    options: {
      services: ["プロダクトデザイン", "ウェブアプリ", "モバイルアプリ", "AI・自動化", "継続的なパートナーシップ", "まだ決まっていない"],
      budgets: ["3万ユーロ未満", "3万〜6万ユーロ", "6万〜12万ユーロ", "12万ユーロ以上"],
      timelines: ["できるだけ早く", "3か月以内", "年内", "情報収集中"],
    },
  },

  legal: {
    label: "法的情報",
    updated: "最終更新日：#",
    contents: "このページの内容",
  },

  email: {
    subject: "メッセージを受け取りました",
    preview: "お問い合わせありがとうございます。2営業日以内にお返事します。",
    greeting: "#様、hej!",
    intro:
      "プロジェクトについてお知らせいただき、ありがとうございます。メッセージはチームに届いています。2営業日以内に（多くの場合はもっと早く）担当者からお返事します。",
    replyHint: "伝え忘れたことがあれば、このメールにそのまま返信してください。私たちに直接届きます。",
    summary: "お問い合わせ内容",
    signoff: "どうぞよろしくお願いいたします。",
    team: "Hej Studio チーム",
    why: "このメールは、hej.studio からお問い合わせをいただいたためお送りしています。メーリングリストに登録することはありません。",
  },

  notFound: {
    title: "Hej — このページは存在しません。",
    body: "ページが移動したか、リンクが間違っている可能性があります。",
    back: "ホームに戻る",
  },

  categories: {
    client: "クライアントワーク",
    product: "自社プロダクト",
    ai: "AI",
  },

  status: {
    live: "公開中",
    beta: "ベータ",
    soon: "近日公開",
  },

  roles: {
    founder: "創業者・エンジニア",
    design: "プロダクトデザイン",
    fullstack: "フルスタックエンジニア",
    ai: "AIエンジニア",
  },

  services: [
    {
      title: "プロダクトデザイン",
      description: "リリース日だけでなく、毎日使われるプロダクトのためのリサーチ、ユーザーフロー、インターフェース。",
      items: ["ディスカバリー", "UX・UI", "プロトタイピング", "デザインシステム"],
    },
    {
      title: "ウェブ・モバイルアプリ",
      description: "高速でアクセシブルなウェブアプリと、ネイティブらしい使い心地のモバイルアプリ。引き継いで育てていけるようにつくります。",
      items: ["Next.js・React", "React Native", "API・バックエンド", "インフラ"],
    },
    {
      title: "AI・自動化",
      description: "手間のかかる作業を減らす、実用的なAI。データ抽出、アシスタント、人が確認できるエージェント。",
      items: ["LLM機能", "エージェント・ワークフロー", "評価", "連携"],
    },
    {
      title: "継続的なパートナーシップ",
      description: "経験豊富な小さなチームがあなたのチームに加わり、開発し、支え、プロダクトを前に進め続けます。",
      items: ["チームに参加", "プロダクト戦略", "コードレビュー", "サポート"],
    },
  ],

  process: [
    {
      title: "hejとあいさつ",
      duration: "0週目",
      description:
        "課題や関わる人、制約を理解するための30分の通話です。たとえ「私たちは必要ありません」という答えでも、率直にお伝えします。",
      deliverables: ["最初の通話", "率直な第一印象", "概算見積もり"],
    },
    {
      title: "方向づけ",
      duration: "1〜2週間",
      description: "ユーザー、データ、既存のシステムを調べたうえで、最初のリリースの範囲、計画、固定価格を一緒に決めます。",
      deliverables: ["リサーチ・ワークショップ", "スコープ・ロードマップ", "固定価格のご提案"],
    },
    {
      title: "開発",
      duration: "6〜12週間",
      description:
        "毎週、スライドではなく実際に動くソフトウェアをお見せします。進捗を確認し、フィードバックをいただき、早い段階で方向を変えられます。",
      deliverables: ["毎週のデモ", "共有チャンネル", "初週からのステージング環境"],
    },
    {
      title: "リリース・成長",
      duration: "継続",
      description: "リリースし、計測し、きれいなコードとドキュメントをお渡しします。あるいは、あなたのプロダクトチームとして伴走し続けます。",
      deliverables: ["リリース・モニタリング", "ドキュメント・引き継ぎ", "保守契約（任意）"],
    },
  ],

  principles: [
    {
      title: "あえて小さく",
      description: "経験豊富なメンバーだけで取り組みます。打ち合わせで会うメンバーが、そのまま実際に手を動かします。",
    },
    {
      title: "スライドより、ソフトウェア",
      description: "毎週、動くビルドをお見せします。判断は実物を見て行います。",
    },
    {
      title: "引き継ぐことを前提に",
      description: "読みやすいコード、記録された意思決定、ロックインなし。すべてはあなたのものです。",
    },
    {
      title: "自分たちのプロダクトも",
      description: "自社プロダクトを運営しているからこそ、リリースと保守の大変さに正直でいられます。",
    },
  ],

  faq: [
    {
      question: "プロジェクトの費用はどのくらいですか？",
      answer:
        "最初のリリースは、範囲に応じて多くの場合3万〜12万ユーロです。短い方向づけの期間のあとに固定価格を決めるので、想定外の費用は発生しません。",
    },
    {
      question: "どのくらいで着手できますか？",
      answer: "通常は2〜4週間以内です。同時に引き受けるプロジェクトを少数に絞り、一つひとつに集中しています。",
    },
    {
      question: "アーリーステージのスタートアップとも仕事をしますか？",
      answer:
        "はい。アイデアから、実際のユーザーがお金を払う最初のバージョンまでの道のりをお手伝いするのが好きです。何から先につくるべきかも、率直にお伝えします。",
    },
    {
      question: "コードの所有権は誰にありますか？",
      answer:
        "初日からあなたにあります。すべてあなたのリポジトリとアカウントで管理し、あなたのチームが引き継げるようにドキュメントを整えます。",
    },
  ],

  products: {
    "hej-forms": {
      tagline: "会話のように感じられるフォーム。",
      description: "4kBの埋め込み、気の利いた初期設定、回答がそのまま普段のツールに届くホスティング型フォーム。",
    },
    standup: {
      tagline: "小さなチームのための非同期チェックイン。",
      description: "15分の会議の代わりに、1日2分のメモ。毎朝、要約がSlackに届きます。",
    },
    ledgerline: {
      tagline: "請求書のデータ抽出をAPIで。",
      description: "経理業務で使ってきたエンジンを、開発者向けにパッケージ化しました。PDFを送ると、整ったJSONが返ってきます。",
    },
  },

  projects: {
    "northwind-fleet": {
      title: "配車担当者がずっと開いておく車両管理ダッシュボード",
      summary: "6つのスプレッドシートを、トラック1,400台のリアルタイムビュー1つに。",
      services: ["プロダクトデザイン", "ウェブアプリ", "データ"],
      challenge:
        "配車担当者は、トラックの位置を把握するために6つのスプレッドシートと電話を行き来していました。遅延は発生から数時間後にようやく判明し、シフトの引き継ぎのたびに情報が失われていました。",
      approach:
        "最初の画面を描く前に、2週間配車チームの隣で過ごしました。その結果、リアルタイムの地図、例外キュー、荷物ごとに引き継がれるシフトメモを備えた、キーボード中心の情報密度の高いウェブアプリが生まれました。",
      outcome:
        "ダッシュボードは11週間で全地域拠点に導入されました。今では配車担当者が朝いちばんに開き、最後に閉じるタブになっています。",
      results: [
        { value: "−38%", label: "遅延の解決時間" },
        { from: "6", value: "1", label: "担当者あたりのツール数" },
        { value: "11週間", label: "キックオフから導入まで" },
      ],
    },
    "fika-booking": {
      title: "友だちにメッセージを送るように予約できる",
      summary: "40の理学療法クリニックのための、落ち着いたiOS・Androidアプリ。",
      services: ["モバイルアプリ", "デザインシステム", "バックエンド"],
      challenge: "患者は予約の途中で離脱していました。以前のフローでは、空き時間を1つ見せる前に12項目の入力を求めていたのです。",
      approach:
        "フローを逆にしました。まず時間を選び、詳細はあとから。共通のReact Nativeコードベースと小さなデザインシステムにより、引き継ぎ後もクリニックのチームが開発を続けられます。",
      outcome: "最初の1か月で予約完了数が大きく伸び、予約に関するサポートへの電話はおよそ半分になりました。",
      results: [
        { value: "+52%", label: "予約完了数" },
        { value: "4.8", label: "App Storeの評価" },
        { value: "−47%", label: "予約に関する問い合わせ電話" },
      ],
    },
    "ledger-assistant": {
      title: "会計士の代わりに請求書を読むAIアシスタント",
      summary: "月20万件の請求書の抽出、照合、確認。",
      services: ["AI・自動化", "プロダクトデザイン", "連携"],
      challenge: "会計士は1週間の大半を、PDFの数字を帳簿に書き写し、互いの作業を確認することに費やしていました。",
      approach:
        "人による確認のステップを最初から組み込んだ抽出パイプラインを構築しました。すべての提案に出典と確信度が表示され、キー1つで承認できます。",
      outcome: "確認担当者は入力する代わりに承認するだけになりました。チームは人員を増やさずに2倍の量をこなしています。",
      results: [
        { value: "2×", label: "会計士1人あたりの処理件数" },
        { value: "96%", label: "修正なしで承認された項目" },
        { value: "< 3秒", label: "1件あたりの処理時間" },
      ],
    },
    "hej-forms": {
      title: "Hej Forms — 会話のように感じられるフォーム",
      summary: "クライアントのために何度もつくり直してきたパターンから生まれた、自社プロダクト。",
      services: ["プロダクト", "デザイン", "エンジニアリング"],
      challenge:
        "ほぼすべてのクライアントプロジェクトで、同じものが必要でした。事務手続きのように感じさせないフォームです。毎回ゼロからつくっていました。",
      approach:
        "うまくいったものを集めて、小さな埋め込み、合理的な初期設定、デザイナーでなくても見た目を崩せないビルダーを備えたホスティング型プロダクトにしました。",
      outcome: "Hej Formsは現在パブリックベータとして公開中で、複数のクライアントの問い合わせ受付を担っています。",
      results: [
        { value: "ベータ", label: "ステータス" },
        { value: "4kB", label: "埋め込みサイズ" },
        { value: "12", label: "利用中のチーム" },
      ],
    },
  },
};
