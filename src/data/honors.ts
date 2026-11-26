// Honors and awards, grouped by area. To add one, append an entry to the right
// group (newest first) — the homepage renders everything here.

export interface Honor {
  award: string;
  event: string;
  /** Used for ordering (the latest year for a merged entry). */
  year: number;
  /** Shown instead of `year` when an entry covers several years. */
  when?: string;
  links?: { label: string; href: string }[];
}

export const honorGroups: { title: string; honors: Honor[] }[] = [
  {
    title: "Agent & SMT Solving",
    honors: [
      {
        award: "Biggest Lead (x2) and Best Overall (x1), Single Query Track",
        event: "International Satisfiability Modulo Theories Competition (SMT-COMP)",
        year: 2026,
        links: [
          { label: "certificate", href: "/certificates/certificate_cvc5-cvc5-xyz.pdf" },
          { label: "results", href: "https://smt-comp.github.io/2026/results/" },
        ],
      },
    ],
  },
  {
    title: "Competitive Programming",
    honors: [
      {
        award: "Gold Medal (x2)",
        event: "International Collegiate Programming Contest (ICPC) Regional Contests",
        year: 2021,
        when: "2018, 2021",
      },
      {
        award: "Finalist",
        event: "CodeVita S8, TCS Global Coding Contest",
        year: 2020,
      },
      {
        award: "Gold Medal",
        event: "CCF Collegiate Computer Systems & Programming Contest (CCSP)",
        year: 2019,
      },
      {
        award: "Meritorious (Top 6%)",
        event: "The Mathematical Contest in Modeling (MCM)",
        year: 2019,
      },
      {
        award: "Gold Medal (x2)",
        event: "China Collegiate Programming Contest (CCPC) Regional Contests",
        year: 2018,
        when: "2017, 2018",
      },
      {
        award: "Gold Medal",
        event: "National Olympiad in Informatics (NOI)",
        year: 2016,
      },
      {
        award: "Gold Medal (1st Place in China)",
        event: "Asia-Pacific Informatics Olympiad (APIO)",
        year: 2016,
      },
    ],
  },
];
