export type Work = {
  slug: string;
  title: string;
  year: string;
  category: string;
  color: string;
  summary: string;
  description: string[];
  role?: string;
  tools?: string[];
};

export const works: Work[] = [
  {
    slug: "quiet-systems",
    title: "Quiet Systems",
    year: "2025",
    category: "Web Design",
    color: "linear-gradient(135deg, #c9a961 0%, #8b7d4a 100%)",
    summary: "情報設計を起点とした静謐なブランドサイト。",
    description: [
      "ある研究機関のためのブランドサイト。複雑な研究領域を、訪問者が一段ずつ理解していけるよう、情報の階層と動線を丁寧に設計しました。",
      "派手な装飾は避け、書籍のような落ち着いたタイポグラフィと余白で、内容そのものが主役になる構成にしています。",
    ],
    role: "Design + Frontend",
    tools: ["Figma", "Next.js", "TypeScript"],
  },
  {
    slug: "field-notes",
    title: "Field Notes",
    year: "2025",
    category: "Editorial",
    color: "linear-gradient(135deg, #2b4d3e 0%, #4a6b5a 100%)",
    summary: "観察と記録のための独立系ジャーナル。",
    description: [
      "日常のなかで見過ごされる小さな現象を、観察と短い文章で記録する独立系のオンラインジャーナルです。",
      "更新のリズムをゆっくりにし、読者がページの上で立ち止まれるような誌面づくりを心がけました。",
    ],
    role: "Editor + Designer",
    tools: ["Astro", "MDX"],
  },
  {
    slug: "linea",
    title: "Linea",
    year: "2024",
    category: "Product",
    color: "linear-gradient(135deg, #1a1a1a 0%, #3d3d3d 100%)",
    summary: "思考を線で整理するためのメモアプリ。",
    description: [
      "アイデアを線でつなぎ、関係性を可視化していくシンプルなメモアプリ。情報を木構造ではなくグラフ構造で扱うことで、思考の途中段階を保ったまま育てていけるよう設計しました。",
      "余計な機能は加えず、書く・つなぐ・読み返すの三つだけに絞っています。",
    ],
    role: "Product Design",
    tools: ["React", "TypeScript", "IndexedDB"],
  },
  {
    slug: "still-water",
    title: "Still Water",
    year: "2024",
    category: "Brand",
    color: "linear-gradient(135deg, #6b8d9c 0%, #a8c0c8 100%)",
    summary: "小さな焙煎所のためのブランドアイデンティティ。",
    description: [
      "海辺の町にある小さなコーヒー焙煎所のロゴ、パッケージ、Webサイトを一貫して制作しました。",
      "波打ち際の静けさを基調に、季節ごとの豆の表情が引き立つようミニマルな色設計を採用しています。",
    ],
    role: "Brand Direction",
    tools: ["Illustrator", "InDesign"],
  },
  {
    slug: "atlas",
    title: "Atlas",
    year: "2023",
    category: "Web App",
    color: "linear-gradient(135deg, #8a7a6b 0%, #c4b5a3 100%)",
    summary: "読書の地図をつくるための個人プロジェクト。",
    description: [
      "読んだ本同士のつながりを地図として記録していく個人プロジェクト。テーマ、引用、登場人物などをタグで結び、自分だけの読書アトラスを育てていけます。",
      "公開はせず、ひとりでじっくり使うための実験的なプロダクトです。",
    ],
    role: "Solo",
    tools: ["SvelteKit", "SQLite"],
  },
  {
    slug: "margin",
    title: "Margin",
    year: "2023",
    category: "Print",
    color: "linear-gradient(135deg, #d4cfc4 0%, #a8a092 100%)",
    summary: "余白について考えるための小さなZINE。",
    description: [
      "デザインにおける「余白」について、自分の言葉で書き直してみるための小冊子。年に一度、季節の変わり目に発行しています。",
      "書店ではなく、知人や読者に手渡しで届けるかたちを大切にしています。",
    ],
    role: "Author + Designer",
    tools: ["InDesign"],
  },
];
