export const email = "johnsonkenken11@gmail.com";

export const xUrl = "https://x.com/ComicFoxxx";

export const nav = [
  { id: "top", label: "Home" },
  { id: "stack", label: "Stack" },
  { id: "work", label: "Work" },
  { id: "lab", label: "Lab" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export const chips = [
  "JavaScript",
  "Python",
  "C++",
  "React Native",
  "Next.js",
  "ethers.js",
] as const;

export const marquee = [
  "JavaScript",
  "Python",
  "C++",
  "React Native",
  "Next.js",
  "Smart contracts",
  "Machine learning",
  "Ollama",
  "Desktop apps",
  "Realtime escrow",
  "Xverse",
  "ethers.js",
] as const;

export type ReelLine = { tone: "dim" | "amber" | "plain"; text: string };

export const reels: { file: string; lines: ReelLine[] }[] = [
  {
    file: "hooksapp/escrow.ts",
    lines: [
      { tone: "dim", text: "// both sides lock before anyone meets" },
      { tone: "amber", text: "const room = await escrow.lock(match)" },
      { tone: "plain", text: "if (room.both) openDate(room)" },
    ],
  },
  {
    file: "ofmx/memory.cpp",
    lines: [
      { tone: "dim", text: "// every thread, any model, or local ollama" },
      { tone: "amber", text: "Memory& mem = store.recall(thread);" },
      { tone: "plain", text: "reply = llm.complete(mem, draft);" },
    ],
  },
  {
    file: "vaypeer/trade.ts",
    lines: [
      { tone: "dim", text: "// no platform deposit. the contract holds it." },
      { tone: "amber", text: "await market.verifyGiftcard(proof)" },
      { tone: "plain", text: "settle(trade, { escrow: false })" },
    ],
  },
  {
    file: "bot/signal.py",
    lines: [
      { tone: "dim", text: "# read the past, then wait for the limit" },
      { tone: "amber", text: "edge = model.predict(structure)" },
      { tone: "plain", text: "if edge: book.limit(entry, size)" },
    ],
  },
];

export const services = [
  {
    id: "web",
    n: "01",
    title: "Web applications",
    tags: ["Next.js", "React", "ethers.js", "Smart contracts"],
    body: "Products with state, money, or both. Marketplaces that settle without a custodian, menus an owner can actually edit, wallet flows that do not stall.",
  },
  {
    id: "mobile",
    n: "02",
    title: "Mobile apps",
    tags: ["React Native", "Realtime", "Escrow"],
    body: "Apps where the screen is the easy part. Live rooms, locks that have to clear before two people meet, flows a person finishes on a phone.",
  },
  {
    id: "desktop",
    n: "03",
    title: "Desktop software",
    tags: ["C++", "Local models", "Ollama"],
    body: "Tools that live on the machine. Fast enough for a chat team, a memory of every thread, and a model slot that takes a hosted LLM or Ollama on the box.",
  },
  {
    id: "python",
    n: "04",
    title: "Python systems",
    tags: ["Scripts", "Machine learning", "Bots"],
    body: "Scanners, models, and bots. Sportsbook lines that disagree. Market structure from the past. Limit orders instead of chasing a candle.",
  },
  {
    id: "chain",
    n: "05",
    title: "Wallets & contracts",
    tags: ["Bitcoin", "Xverse", "EVM"],
    body: "The connection is the product. Gift-card proofs, a P2P trade that never parks funds on the site, a bitcoin stream that actually reaches Xverse.",
  },
] as const;

export type Kind = "All" | "Web" | "Mobile" | "Desktop" | "Python" | "Crypto";

export const filters: Kind[] = ["All", "Web", "Mobile", "Desktop", "Python", "Crypto"];

export type Project = {
  n: string;
  title: string;
  kind: Exclude<Kind, "All">;
  stack: string[];
  summary: string;
  href: string | null;
  file: string;
};

export const projects: Project[] = [
  {
    n: "01",
    title: "Hooksapp",
    kind: "Mobile",
    stack: ["React Native", "Realtime", "Escrow"],
    summary:
      "A dating app where two people lock escrow before they meet. The room stays live. The commitment is the product.",
    href: null,
    file: "hooksapp/room.tsx",
  },
  {
    n: "02",
    title: "OFMX",
    kind: "Desktop",
    stack: ["C++", "LLM", "Ollama"],
    summary:
      "Desktop console for OFM chat teams. Faster replies, a memory of every conversation, and a model that can be any LLM or local Ollama.",
    href: null,
    file: "ofmx/console.cpp",
  },
  {
    n: "03",
    title: "Vaypeer",
    kind: "Web",
    stack: ["Next.js", "Smart contracts", "ethers.js"],
    summary:
      "Decentralized P2P marketplace. Gift cards get verified, and the trade settles without anyone depositing funds onto the platform.",
    href: "https://vaypeer.com",
    file: "vaypeer/market.ts",
  },
  {
    n: "04",
    title: "KMK Salfati Avenue",
    kind: "Web",
    stack: ["Next.js", "Search", "Owner desk"],
    summary:
      "A restaurant menu with search, plus a quiet back office so the owner can add dishes, edit prices, and delete what is gone.",
    href: "https://kmksalfatiavenue.xyz",
    file: "kmk/menu.tsx",
  },
  {
    n: "05",
    title: "Bitflow",
    kind: "Crypto",
    stack: ["Bitcoin", "Xverse"],
    summary:
      "Rebuilt the wallet connection from the platform into Xverse so bitcoin streaming stays fast instead of failing at the handshake.",
    href: null,
    file: "bitflow/xverse.ts",
  },
  {
    n: "06",
    title: "Sports arbitrage bot",
    kind: "Python",
    stack: ["Python", "Machine learning"],
    summary:
      "Walks popular sportsbooks, compares the lines, and flags an arbitrage when the prices disagree enough to matter.",
    href: null,
    file: "arb/scan.py",
  },
  {
    n: "07",
    title: "Crypto trading bot",
    kind: "Python",
    stack: ["Python", "Machine learning"],
    summary:
      "Studies past market structure, calls an entry, and works limit orders so it is in the trade only when the pattern says so.",
    href: null,
    file: "bot/limit.py",
  },
];
