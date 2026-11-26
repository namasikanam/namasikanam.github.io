// The publication list. To add a paper, append an entry to the right year
// (or start a new year group at the top) — the homepage renders everything here.
// Only peer-reviewed papers go here; talks and posters go in `talks` below.

export type Outcome = "rej" | "maj" | "min" | "acc";

export interface Author {
  name: string;
  /** Highlight as the site owner. */
  self?: boolean;
  /** Render a trailing * (e.g. co-first-authorship). */
  star?: boolean;
}

export interface Publication {
  title: string;
  /** Venue string shown after the title, e.g. "SP 2024." */
  venue?: string;
  /** Highlighted award note shown in parentheses after the venue. */
  award?: string;
  links?: { label: string; href: string }[];
  /** A journal version of the same work, shown as a second line of this entry. */
  journalVersion?: {
    title: string;
    venue: string;
    links?: { label: string; href: string }[];
  };
  /** Omitted for solo talks and posters, where the list would just be me. */
  authors?: Author[];
  /** Note after the author list, e.g. "(alphabetical order)". */
  authorNote?: string;
  /** The full submission history, in order. */
  history?: { venue: string; outcome: Outcome }[];
}

export const outcomeSymbols: Record<Outcome, { symbol: string; label: string }> = {
  rej: { symbol: "✗", label: "reject" },
  maj: { symbol: "◐", label: "major revision" },
  min: { symbol: "◑", label: "minor revision" },
  acc: { symbol: "✓", label: "accept" },
};

const me = { name: "Xingyu Xie", self: true };

export const publicationsByYear: { year: number; publications: Publication[] }[] = [
  {
    year: 2026,
    publications: [
      {
        title: "(Dis) Proving Spectre Security with Speculation-Passing Style.",
        venue: "OOPSLA 2026.",
        links: [{ label: "paper", href: "https://arxiv.org/abs/2510.11573" }],
        authors: [
          { name: "Santiago Arranz-Olmos", star: true },
          { name: "Gilles Barthe", star: true },
          { name: "Lionel Blatter", star: true },
          { ...me, star: true },
          { name: "Zhiyuan Zhang", star: true },
        ],
        authorNote: "(* alphabetical order)",
        history: [
          { venue: "OOPSLA 2026", outcome: "min" },
          { venue: "OOPSLA 2026", outcome: "acc" },
        ],
      },
    ],
  },
  {
    year: 2024,
    publications: [
      {
        title:
          "GAuV: A Graph-based Automated Verification Framework for Perfect Semi-honest Security of Multiparty Computation Protocols.",
        venue: "SP 2024.",
        links: [
          { label: "paper", href: "/papers/sp24.pdf" },
          { label: "slides", href: "/slides/sp24.pdf" },
          { label: "talk", href: "https://www.youtube.com/watch?v=LnvewUHWM7U" },
          { label: "code", href: "https://github.com/leefige/gauv" },
        ],
        authors: [
          { ...me, star: true },
          { name: "Yifei Li", star: true },
          { name: "Wei Zhang" },
          { name: "Tuowei Wang" },
          { name: "Shizhen Xu" },
          { name: "Jun Zhu" },
          { name: "Yifan Song" },
        ],
        authorNote: "(* co-first-author)",
        history: [
          { venue: "SP 2023", outcome: "maj" },
          { venue: "SP 2024", outcome: "acc" },
        ],
      },
    ],
  },
  {
    year: 2022,
    publications: [
      {
        title: "Mastery: Shifted-code-aware Structured Merging.",
        venue: "SETTA 2022",
        award: "Awarded Best Paper, Invited to JSA",
        links: [
          { label: "paper", href: "/papers/setta2022.pdf" },
          { label: "slides", href: "/slides/setta2022.pdf" },
          { label: "talk", href: "https://lcs.ios.ac.cn/setta2022/talks/xingyu_xie.mp4" },
          { label: "code", href: "https://github.com/thufv/mastery" },
        ],
        journalVersion: {
          title:
            "On the Methodology of Three-Way Structured Merge in Version Control Systems: Top-Down, Bottom-Up, or Both.",
          venue: "JSA 2023.",
          links: [{ label: "paper", href: "https://doi.org/10.1016/j.sysarc.2023.103011" }],
        },
        authors: [
          { name: "Fengmin Zhu", star: true },
          { ...me, star: true },
          { name: "Dongyu Feng" },
          { name: "Na Meng" },
          { name: "Fei He" },
        ],
        authorNote: "(* co-first-author)",
        history: [
          { venue: "OOPSLA 2020", outcome: "rej" },
          { venue: "ICSE 2021", outcome: "rej" },
          { venue: "FSE 2021", outcome: "rej" },
          { venue: "ICSE 2022", outcome: "rej" },
          { venue: "SETTA 2022", outcome: "acc" },
          { venue: "JSA", outcome: "min" },
          { venue: "JSA", outcome: "min" },
          { venue: "JSA", outcome: "acc" },
        ],
      },
    ],
  },
];

// Talks and posters without a peer-reviewed paper behind them — these are
// deliberately kept out of the publication list above.
export const talks: Publication[] = [
  {
    title: "Modular Verification of Probabilistic Constant-Time.",
    venue: "PriSC 2026.",
    links: [
      { label: "extended abstract", href: "/papers/prisc2026.pdf" },
      { label: "slides", href: "/slides/prisc2026.pdf" },
    ],
  },
  {
    title:
      "On Lightweight Hoare Logic of Probabilistic Programs: A Bound Tighter than the Union Bound.",
    venue: "PLDI SRC 2023.",
    links: [{ label: "poster", href: "/posters/pldi2023.pdf" }],
  },
];
