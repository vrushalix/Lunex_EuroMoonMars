export type CategorySlug =
  | "analog-astronaut-missions"
  | "cospar"
  | "lunar-rover-architecture"
  | "solar-eclipse-details"
  | "business-development";

export type Article = {
  slug: string;
  title: string;
  deck: string;
  categories: CategorySlug[];
  publishedAt: string;
  author: string;
  authorTitle: string;
  authorImage: string;
  heroImage: string;
  heroImageAlt: string;
  heroImageCredit: string;
  body: Array<{ type: "paragraph" | "pullquote"; text: string }>;
};

export const categories: Array<{ slug: CategorySlug; label: string }> = [
  { slug: "analog-astronaut-missions", label: "Analog Astronaut Missions" },
  { slug: "cospar", label: "COSPAR" },
  { slug: "lunar-rover-architecture", label: "Lunar Rover / Architecture" },
  { slug: "solar-eclipse-details", label: "Solar Eclipse Details" },
  { slug: "business-development", label: "Business Development" },
];

export const articles: Article[] = [
  {
    slug: "lunar-base-operations-simulations",
    title: "Lunar base operations are being rehearsed in the harshest analog sites on Earth",
    deck:
      "Teams are testing logistics, habitat routines, and crew coordination under conditions designed to mirror the Moon's limits.",
    categories: ["analog-astronaut-missions", "lunar-rover-architecture"],
    publishedAt: "2026-08-03",
    author: "Vrushali Chittaranjan",
    authorTitle: "Field correspondent",
    authorImage:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1600&q=80",
    heroImageAlt: "Lunar landscape analogue with mission gear and research equipment",
    heroImageCredit: "Photo by NASA / Earth observation archive",
    body: [
      {
        type: "paragraph",
        text:
          "In a network of remote desert labs and frozen high-elevation stations, research teams are using carefully staged missions to understand how a lunar outpost might actually function. The work is less theatrical than an astronaut movie and more operational: crew rotations, rover maintenance, communication delays, and the choreography of everyday tasks under constraints that feel closer to a research station than a vacation itinerary.",
      },
      {
        type: "paragraph",
        text:
          "The lesson is not that Earth analogs recreate the Moon exactly. They do not. It is that they reveal the habits that fail when the margin for error disappears. Battery cycles, resupply windows, thermal logics, medical protocols, and the psychological rhythm of a crew whose habitat is both home and hazard all need to be tested in real time before a mission leaves the ground.",
      },
      {
        type: "pullquote",
        text:
          "The biggest risk is not dramatic failure; it is the slow erosion of routines that no one notices until they begin to matter.",
      },
      {
        type: "paragraph",
        text:
          "Mission planners increasingly view these analog expeditions as iterative design labs. Their value is in learning how a small, isolated crew navigates uncertainty. The more the environment behaves like a planetary boundary, the more the team learns about the daily architecture of survival, and how those routines connect to architecture, robotics, and communications systems in the field.",
      },
    ],
  },
  {
    slug: "cospar-2026-briefing",
    title: "COSPAR delegates focus on lunar policy, planetary protection, and mission interoperability",
    deck:
      "A short briefing from the latest research agenda showing where international coordination is accelerating.",
    categories: ["cospar", "business-development"],
    publishedAt: "2026-07-21",
    author: "Vrushali Chittaranjan",
    authorTitle: "Policy editor",
    authorImage:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?auto=format&fit=crop&w=1600&q=80",
    heroImageAlt: "Conference hall with delegates and global space researchers",
    heroImageCredit: "Conference imagery from the 2026 COSPAR program",
    body: [
      {
        type: "paragraph",
        text:
          "At this year's COSPAR sessions, the central concern was no longer if lunar activity will expand, but how it will be governed once the pace of missions accelerates. The agenda reflected a more mature conversation around shared standards, data exchange, and the operational assumptions that shape a sustainable near-term presence beyond Earth orbit.",
      },
      {
        type: "paragraph",
        text:
          "A recurring theme was the need for mission interoperability. Telemetry, sample handling workflows, and even naming conventions were discussed not as technical trivia but as practical enablers for multi-party cooperation. Several participants argued that the more governments and private groups move into the same orbital and lunar territory, the more important transparent, standardized interfaces become.",
      },
      {
        type: "paragraph",
        text:
          "The discipline of planetary protection was also reintroduced as a strategic question rather than a compliance exercise. Delegates raised the stakes of contamination management, not only for scientific integrity but for the credibility of future launch and landing operations. The language was consequential, practical, and plainly focused on the years ahead rather than any single flagship moment.",
      },
    ],
  },
  {
    slug: "rover-chassis-materials",
    title: "Rover architecture is trending toward modular, serviceable chassis for extended mission life",
    deck:
      "Design teams are optimizing for repairability, payload flexibility, and thermal resilience under lunar dust conditions.",
    categories: ["lunar-rover-architecture"],
    publishedAt: "2026-07-11",
    author: "Vrushali Chittaranjan",
    authorTitle: "Systems analyst",
    authorImage:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&w=1600&q=80",
    heroImageAlt: "Lunar rover engineering model under testing",
    heroImageCredit: "Rover prototype assembly and field testing",
    body: [
      {
        type: "paragraph",
        text:
          "The newest rover concepts are less about monolithic elegance and more about serviceability. Designers are increasingly treating the chassis as a modular platform that can absorb upgrades, repair components in situ, and balance power and thermal loads across a longer operational window than the first generation of robotic platforms.",
      },
      {
        type: "paragraph",
        text:
          "Materials choices are being shaped by a simple rule: if the rover is expected to remain productive for months or years, the system must tolerate abrasive lunar dust and sharp thermal swings without becoming a maintenance burden. Ductility, insulation strategy, and wheel geometry are moving together as a single design problem, rather than as serial engineering decisions after the fact.",
      },
      {
        type: "pullquote",
        text:
          "A rover that can be repaired in the field is more valuable than a rover that never needs a perfect first run.",
      },
      {
        type: "paragraph",
        text:
          "Several teams are also rethinking the role of payload bays. Rather than fixed, purpose-built compartments, the emerging model includes a more flexible architecture where instrument sets can be swapped, swapped back, or rebalanced based on mission priorities and local conditions. That flexibility changes the likely performance curve for future lunar exploration.",
      },
    ],
  },
  {
    slug: "eclipse-corridor-planning",
    title: "Eclipse corridors are being mapped with greater precision for scientific and public observation",
    deck:
      "Observers are combining satellite forecasting, atmospheric modeling, and field logistics to reduce uncertainty in eclipse flights.",
    categories: ["solar-eclipse-details"],
    publishedAt: "2026-06-29",
    author: "Vrushali Chittaranjan",
    authorTitle: "Observation desk",
    authorImage:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=200&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=1600&q=80",
    heroImageAlt: "Solar eclipse event with darkened sky and observation teams",
    heroImageCredit: "Field capture from a partial eclipse coordination network",
    body: [
      {
        type: "paragraph",
        text:
          "The best eclipse planning today is less about puzzles of geometry and more about decision-making under precision constraints. Scientific teams and public-facing expeditions are balancing atmospheric turbulence, local cloud probability, and transport timelines in ways that make the path of totality feel as operational as a launch window.",
      },
      {
        type: "paragraph",
        text:
          "Data from Earth observation systems is helping sharpen those corridors. When paired with high-resolution cloud forecasting and local terrain analysis, planners can identify the segments where visibility and access are likeliest to align. That information is important for both camera teams and researchers collecting time-sensitive measurements of the corona and atmospheric response.",
      },
      {
        type: "paragraph",
        text:
          "The practical result is a more disciplined field plan. Rather than relying on a single broad viewing region, teams are increasingly selecting narrower operational zones with logistical redundancy, mobile support, and backup strategy. The aim is not to chase spectacle but to maximize the quality of the scientific record while making public viewing more reliable.",
      },
    ],
  },
  {
    slug: "commercial-lunar-services",
    title: "Commercial lunar services are moving from pilot concepts to procurement conversations",
    deck:
      "New agreements show a wider shift toward service-based lunar infrastructure and long-horizon partnerships.",
    categories: ["business-development", "lunar-rover-architecture"],
    publishedAt: "2026-06-12",
    author: "Vrushali Chittaranjan",
    authorTitle: "Commercial reporting",
    authorImage:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80",
    heroImageAlt: "Business and engineering discussion around future lunar infrastructure",
    heroImageCredit: "Commercial mission planning and system integration session",
    body: [
      {
        type: "paragraph",
        text:
          "The lunar commercial market is maturing from speculative demos into contract-driven planning. Companies are increasingly talking in terms of service bundles: logistics, mobility, communications, and site prep as discrete offerings tied to mission needs rather than single-purpose hardware bets. That shift makes the ecosystem easier to understand and easier to finance.",
      },
      {
        type: "paragraph",
        text:
          "The most consequential conversations are no longer only about launch capacity or landing volume. They are about who owns the operational layer after arrival. Data relay, maintenance windows, autonomous inspection cycles, and local mobility support all influence the commercial calculus. In an environment where there is little tolerance for downtime, service architecture is becoming central to the story.",
      },
      {
        type: "paragraph",
        text:
          "The result is a more strategic market emerging: one defined by repeated mission support, standardized interfaces, and a clearer recognition that public and private operators increasingly depend on the same infrastructure stack. For the industry, the defining question is not whether lunar services will exist, but how interoperable they will be by the time scale and demand decide the next phase of expedition.",
      },
    ],
  },
];

export function getCategoryLabel(slug: CategorySlug) {
  return categories.find((category) => category.slug === slug)?.label ?? "Category";
}

export function getArticleBySlug(slug: string) {
  return articles.find((article) => article.slug === slug);
}
