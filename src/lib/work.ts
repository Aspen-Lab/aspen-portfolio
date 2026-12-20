import { axelProject } from "./axel";
import { hyundaiProject } from "./hyundai";

/** A note on an image: the region it explains and where its numbered
    marker sits, both in % of the frame the image is shown in. */
export type ImageNote = {
  box: [number, number, number, number];
  at: [number, number];
  title: string;
  text: string;
};

/** Axel §01's figure (NonstopRoute), the pull request as a split card:
    the owner's lane runs `from` through the stops to `to` in one block,
    the PR's contents are listed under it, and the last of them, the
    working preview, runs beside it as Axel's flight card. */
export type RouteCard = {
  /** "Aspen · Nonstop": the lane's owner, then the flight card's kind. */
  meta: string;
  from: string;
  to: string;
  stops: string[];
  cargoLabel: string;
  /** In this order: reusable components, responsive layouts, interaction
      states, motion (each a line of the preview's legend), and last the
      working preview, the name on the preview's tab. */
  cargo: string[];
  /** The working preview's words, each already printed on the Axel page:
      the search as §02 quotes it, quote marks and all, before Book; the
      booking as §04's email says it, before View trip. Each headline is
      two lines; an opening quote hangs in the card's margin. */
  preview: { query: [string, string]; booked: [string, string]; book: string; view: string };
  /** Screen-reader summary of the whole figure. */
  caption: string;
};
/** The same shape under the name NonstopRoute was first written against. */
export type NonstopRouteData = RouteCard;

/** One first-screen figure. On banded pages each renders as a solid
    outcome tile (OutcomeTiles); elsewhere only label and value are read. */
export type Metric = {
  label: string;
  value: string;
  /** boxed chip in the tile footer */
  tag?: string;
  /** unused on banded pages: figures are set in ink; the accent is only
      a chart's focus mark */
  accent?: boolean;
  /** "#s-04": the whole tile links to that section */
  href?: string;
  /** "matrix": one lit square per unit; "codes": the value split at " · " into code blocks */
  viz?: "matrix" | "codes";
};

/** Hyundai's code-drawn figures (src/components/hyundai/*), each carrying
    its own words in both locales and loaded only through HyundaiFigure. */
export type HyundaiVisualKey =
  | "hyundai-handoff"
  | "hyundai-stakeholders"
  | "hyundai-study"
  | "hyundai-workload"
  | "hyundai-correlation"
  | "hyundai-gaps"
  | "hyundai-lofi"
  | "hyundai-matrix"
  | "hyundai-directions"
  | "hyundai-round2"
  | "hyundai-confidence"
  | "hyundai-paired"
  | "hyundai-results"
  | "hyundai-cluster"
  | "hyundai-clips"
  | "hyundai-wheel"
  | "hyundai-cabin";

/** What the tools do and what stays the owner's, drawn as two blocks. */
export type Ownership = {
  tools: { title: string; items: string[] };
  mine: { title: string; items: string[] };
  /** An optional line under the strip (the body usually says it already). */
  note?: string;
};

/** The SOP documents' extra drawing data: the acceptance checklist rows,
    the delivery market codes, and the cycle bar (`cut` is the % removed). */
export type SopData = {
  checks: string[];
  codes: string[];
  cycle: { label: string; value: string; cut: number; before: string; after: string };
};

export type Project = {
  slug: string;
  title: string;
  client: string;
  role: string;
  period: string;
  year: string;
  date: string;
  category: string;
  /** "editorial": the calm case-study layout (no chapters or Themes row,
      wide photo stages). Every template change it brings is gated on it. */
  layout?: "editorial";
  /** The banded layout: one dark system of flat planes (charts on stacked
      sheets, notes on slabs, numbers on tiles). Every template change it
      brings is gated on it, so cases without it render as before. */
  bands?: true;
  /** unused on banded pages: the title is set in ink. An exact substring
      of `title`, once set in the page accent. */
  titleAccent?: string;
  summary: string;
  tags: string[];
  cover?: string;
  coverWidth?: number;
  coverHeight?: number;
  /** Covers come in every ratio (1.33–2.13) but the frames are fixed
      (16:10 card, 16:9 case-study hero). Say which part must survive:
      coverPosition is a CSS object-position; "contain" shows the whole
      image on coverBg (use the image's own edge colour). */
  coverFit?: "cover" | "contain";
  coverPosition?: string;
  coverBg?: string;
  heroVideo?: string;
  /** A code-drawn hero in place of the video or cover (banded pages):
      the 16:9 frame holds this figure instead. */
  heroVisual?: "nutra-hero" | "hyundai-hero";
  /** The project's own colour: on banded pages, drawn only as each chart's
      single focus mark. */
  accent?: string;
  /** unused on banded pages: there are no light bands, so no deep accent
      for text or strokes. */
  accentDeep?: string;
  /** Notes on the cover, in % of the 16:9 case-study frame. */
  coverNotes?: ImageNote[];
  /** One visible line under the cover, above its notes. */
  coverCaption?: string;
  metrics?: Metric[];
  /** Section anchors are not stored: the page derives s-01, s-02, … from
      each section's index, so `href: "#s-04"` points at the fourth. */
  sections?: {
    heading: string;
    body: string;
    /** unused on banded pages: every band is dark. Once put the section on
        a light or grey band. */
    band?: "light" | "grey";
    /** unused on banded pages: headings are set in ink. An exact substring
        of `heading`, once set in the page accent. */
    headingAccent?: string;
    images?: string[];
    imageLayout?: "single" | "grid-2" | "grid-3" | "grid-4";
    imageRatio?: "16/10" | "16/9" | "4/3" | "1/1" | "auto";
    figures?: {
      src: string;
      width: number;
      height: number;
      alt: string;
      caption?: string;
      /** "wide": the full container, like the cover, uncropped. */
      stage?: "wide";
      /** Turns the figure into an annotated image (notes in % of the image). */
      notes?: ImageNote[];
      /** "split": image beside a black slab that holds the notes. */
      layout?: "split";
      /** CSS aspect-ratio of the crop, e.g. "1 / 1" (notes in % of that crop). */
      aspect?: string;
      /** CSS object-position of the crop. */
      position?: string;
      /** The slab's kicker line. */
      kicker?: string;
    }[];
    videos?: {
      src: string;
      title: string;
      poster?: string;
      width?: number;
      height?: number;
    }[];
    chapter?: string;
    carouselAspect?: "16/9" | "16/10" | "4/3" | "1/1";
    table?: {
      headers: string[];
      rows: string[][];
      caption?: string;
    };
    layers?: {
      label: string;
      problem: string;
      approach: string;
      /** The layer's fix in a few words: the tab title on banded pages. */
      title?: string;
    }[];
    pullQuote?: {
      text: string;
      attribution?: string;
    };
    /** Code-drawn figures: the design-and-code surface ledger, the email
        render check, the AI ownership strip, the SOP documents, and the
        Nutra case's eleven figures (src/components/nutra/*), one per
        section, each carrying its own words in both locales. */
    visual?:
      | "surfaces"
      | "email-render"
      | "ownership"
      | "sop"
      | "nutra-audience"
      | "nutra-research"
      | "nutra-journey"
      | "nutra-opportunity"
      | "nutra-mascot"
      | "nutra-ideation"
      | "nutra-testing"
      | "nutra-direction"
      | "nutra-app"
      | "nutra-system"
      | "nutra-journey-after";
    /** Hyundai's code-drawn figures, one or two per section, rendered in
        order through HyundaiFigure. */
    visuals?: HyundaiVisualKey[];
    /** Data for visual "ownership". */
    ownership?: Ownership;
    /** Data for visual "sop" (the documents also read `iconList.items`). */
    sop?: SopData;
    /** The hub label of the markets constellation. */
    marketsHub?: string;
    /** One owner's route from a problem to a PR, as Axel's flight card. */
    route?: RouteCard;
    /** @deprecated No case sets it any more. Kept only because the about
        page's Moat widget still reads it (and now finds nothing); move
        that widget onto `route`, then delete this. */
    span?: { stages: string[]; total: string };
    statGrid?: {
      items: {
        value: string;
        label: string;
        icon?: string;
        hint?: string;
        /** "#s-06": the tile links to the section that holds the evidence. */
        href?: string;
      }[];
      cols?: 2 | 3 | 4;
    };
    markets?: {
      code: string;
      name: string;
      regulator: string;
      scope?: string;
    }[];
    iconList?: {
      items: {
        icon?: string;
        label: string;
        text?: string;
        /** Small solid chips under the text (e.g. regulator names). */
        chips?: string[];
      }[];
      columns?: 1 | 2 | 3;
      /** "charts": each item gets a small Latent-style plot above its text.
          "tiles": solid tiles. "joined": light tiles joined to one bar. */
      variant?: "charts" | "tiles" | "joined";
      /** The label of the bar a "joined" list hangs from. */
      joinLabel?: string;
    };
    callout?: {
      variant?: "info" | "warn" | "tip" | "note" | "insight";
      label?: string;
      title?: string;
      text: string;
      /** unused on banded pages: callout titles are set in ink. An exact
          substring of `title`, once set in the page accent. */
      accent?: string;
    };
    chart?: {
      type: "bar" | "funnel";
      title?: string;
      max?: number;
      /** "split": the chart on a paper cell beside a black readout slab. */
      layout?: "split";
      data: {
        label: string;
        value: number;
        display?: string;
        caption?: string;
      }[];
    };
    userFlow?: {
      title?: string;
      steps: {
        id: string;
        label: string;
        caption?: string;
        kind?: "start" | "step" | "decision" | "end";
      }[];
      branches?: {
        fromId: string;
        label: string;
        destination: string;
        caption?: string;
      }[];
    };
  }[];
  status?: "live" | "coming-soon";
  liveUrl?: string;
};

export const projects: Project[] = [
  axelProject,
  {
    slug: "nutra",
    title: "Nutra — fintech for everyone",
    // The banded layout (Axel, TikTok): one dark system, every figure drawn
    // in code by src/components/nutra/* (one `visual` per section)
    bands: true,
    client: "Aspen Lab · self-initiated",
    role: "UI/UX & Product Design",
    period: "Aug 2024",
    year: "2024",
    date: "8/8/24",
    category: "Fintech",
    summary:
      "A budgeting app for the rest of us. Gamified, friendly, built for people who want to save but can't sustain it. 85% of testers reported higher motivation; 90% loved the play of it.",
    tags: ["Fintech", "Gamification", "UX research"],
    cover: "/work/nutra.png",
    coverWidth: 1024,
    coverHeight: 768,
    // The hero is the app itself, drawn in code on the dark tile (Home,
    // Goal, Data, as board 049 composes them). public/work/nutra/hero.mp4
    // plays the phones on a white ground, so it waits for a dark re-export.
    heroVisual: "nutra-hero",
    // Nutra's brand orange (board 043): on this page only each figure's
    // single focus mark, never in headings, figures, labels or tints.
    // Inside a redrawn piece of the app the app's own colours apply.
    accent: "#FF901A",
    status: "live",
    metrics: [
      // No section shows the evidence behind these two, so they link nowhere
      { label: "Self-reported motivation lift", value: "+85%" },
      { label: "Positive feedback on usability", value: "90%" },
      { label: "Design system surfaces", value: "End-to-end", href: "#s-10" },
    ],
    /* Eleven sections in five chapters, each with one code-drawn figure
       that explains it, in the order evidence → decision → artefact. The
       bodies are the owner's copy; where two old sections became one,
       their bodies are joined word for word. A no-break space holds each
       dash to the word before it, and a no-break hyphen holds "lo-fi" and
       "hi-fi", so a wrapped line never opens on "—" or "fi". */
    sections: [
      {
        chapter: "Discovery",
        heading: "Problem",
        body: "Budgeting matters but it's hard, especially for new learners. Most apps are overwhelming because they're built for the highly disciplined. The people who most need help\u00a0— the ones who want to save but can't stay consistent\u00a0— are the ones who quietly drop out first. Mainstream budgeting apps over-index on the disciplined power user. Nutra targets the much larger unmotivated middle\u00a0— people who already want to save but can't sustain attention without a feedback loop.",
        // Group A (the disciplined "Pro") beside Group B, the new learners (board 011)
        visual: "nutra-audience",
      },
      {
        chapter: "Discovery",
        heading: "Research",
        body: "Surveys and in-depth interviews with self-identified low-motivation, low-discipline users surfaced three insights: simple intuitive interactions reduce overwhelm; gamification mechanics significantly boost engagement; and small, personalized nudges drive consistency. We were looking at a large, underserved group whose biggest enemy was friction.",
        // Reviews · Interviews · Persona (boards 012–015)
        visual: "nutra-research",
      },
      {
        chapter: "Discovery",
        heading: "Mental model & journey",
        body: "We mapped how target users think about money\u00a0— separating the cognitive cost of saving from the emotional cost of being told they aren't saving enough. The journey map made the friction points visible.",
        // The first journey map's emotion curve, lowest at Commitment (board 016)
        visual: "nutra-journey",
      },
      {
        chapter: "Strategy",
        heading: "Design objectives",
        body: "Lower the entry barrier\u00a0— minimize cognitive load, frictionless onboarding. Boost engagement through daily saving challenges, interactive rewards, playful rituals. Personalize tasks and suggestions based on individual spending patterns and goals.",
        // Three problems, three directions; gamification chosen (boards 017/018)
        visual: "nutra-opportunity",
      },
      {
        chapter: "Strategy",
        heading: "Why gamification, why “Nut”",
        body: "Budgeting fails when it feels like a chore. Gamification makes the loop short, visible, and rewarding\u00a0— turning discipline into habit and improving long-term retention by orders of magnitude. We chose Nut as the virtual assistant because it symbolizes growth, saving, and potential\u00a0— a small thing that becomes something bigger. The metaphor makes financial progress feel tangible, approachable, and friendly.",
        // The save → reward loop, its precedents, and why a nut (boards 019/020)
        visual: "nutra-mascot",
      },
      {
        chapter: "Process",
        heading: "Ideation",
        body: "Two parallel flows: dashboard discovery (where money is going right now) and goal setting (where it should be going). Sketched dozens of variations to find the smallest viable interaction loop.",
        // Six how-might-we questions and the goal lifecycle (boards 021/022)
        visual: "nutra-ideation",
      },
      {
        chapter: "Process",
        heading: "Testing & refinement",
        body: "A low\u2011fi clickable prototype, run with target users to validate the underlying UX bones before any visual investment. First-test friction points: the goal flow asked for too much upfront, the dashboard buried the next action. We rewrote the onboarding sequence and gave the daily challenge top billing.",
        // Imagine vs. in reality, then three before/after fixes (boards 031–033, 040, 045, 046)
        visual: "nutra-testing",
      },
      {
        chapter: "Execution",
        heading: "Visual direction",
        body: "Layered the brand voice on once the structure held. Nut got a personality. Color and motion stayed restrained so the play felt warm, not loud. Second pass on visual identity. Tightened the mascot proportions, locked the color system, and built out a small expressive set of emotional states for Nut.",
        // The light first pass, the seriousness ↔ fun balance, the goal card's rim (boards 037–039, 045, 047)
        visual: "nutra-direction",
      },
      {
        chapter: "Execution",
        heading: "What shipped",
        body: "End-to-end flow for the hi\u2011fi prototype, covering onboarding, goal setting, daily check-in, and the financial overview. A full design system to keep it coherent across surfaces.",
        // The hi-fi prototype as a working app, driven by the owner's first four
        // shipped items; the fifth (the design system) closes the body
        visual: "nutra-app",
      },
      {
        chapter: "Execution",
        heading: "Design system",
        body: "Comprehensive guidelines to keep visual and interactive consistency across surfaces\u00a0— color, type, components, motion tokens, and the rules for Nut as a system primitive.",
        // Colour tokens, the type ladder, live components (boards 042/043/048)
        visual: "nutra-system",
      },
      {
        chapter: "Outcome",
        heading: "Validation & reflection",
        body: "Multiple rounds of usability testing with target users refined the interactions. The result: stronger retention through play, observable improvements in saving behavior among users who'd previously bounced off discipline-heavy apps, and overwhelmingly positive feedback. Designing Nutra deepened my understanding of behavioral psychology and how gamification really works in motivation. It strengthened my UX research, iterative prototyping, and visual-system muscles\u00a0— and showed how care plus play can ship something both effective and joyful.",
        // The journey after testing, over the first map's curve (boards 036, 016)
        visual: "nutra-journey-after",
      },
    ],
  },
  {
    slug: "tiktok",
    // A no-break space holds the dash to "KYC" (as on Axel and in Chinese):
    // a wrapped title never opens its second line on "—"
    title: "TikTok Pay KYC\u00a0— scaled across markets",
    bands: true,
    client: "TikTok · PIPO UED",
    role: "Product Designer\u00a0(Intern)",
    period: "Jun — Sep 2025",
    year: "2025",
    date: "9/10/25",
    category: "Fintech",
    summary:
      "KYC across Vietnam, Malaysia, Indonesia, and the US for TikTok Pay, Shop, and Live. Vietnam new\u2011user completion 70%\u00a0→\u00a090%. Vendor docking SOP cut integration cycles by\u00a0~40%.",
    tags: ["Fintech", "Compliance", "Multi-region", "Design System"],
    cover: "/work/tiktok.png",
    coverWidth: 2894,
    coverHeight: 1628,
    coverFit: "contain",
    coverPosition: "50% 100%",
    coverBg: "#0f0f0f",
    // The selected/next-action red of TikTok's own KYC screens on the
    // cover (the chosen ID radio, "Recommended", the primary button): on
    // this page it is drawn only as each chart's single focus mark, never
    // in headings, figures or labels, never a drop-off or an error.
    accent: "#fe2c55",
    status: "live",
    metrics: [
      { label: "Vietnam KYC completion", value: "70 → 90%", href: "#s-06" },
      { label: "Vendor integration cycle", value: "−40%", href: "#s-07" },
      { label: "Markets shipped", value: "VN · MY · ID · US", viz: "codes", href: "#s-02" },
    ],
    sections: [
      {
        chapter: "Background",
        heading: "What KYC is",
        body: "**Regulatory gate** before any payment can run. Break it, users drop off. Loosen it, the *regulator* does.",
        iconList: {
          items: [
            { icon: "id", label: "Identity verification", text: "Local ID\u00a0+ selfie\u00a0+ liveness check, per\u00a0market." },
            { icon: "lock", label: "Compliance contract", text: "Each regulator audits the flow, the data, the SDK." },
            { icon: "globe", label: "4 frameworks", text: "Same gate, different\u00a0rulebooks.", chips: ["SBV", "BNM", "OJK", "FinCEN"] },
          ],
          columns: 3,
          variant: "tiles",
        },
        callout: {
          variant: "insight",
          label: "Why design has leverage here",
          // The callout's own first sentence, lifted into its title
          title: "KYC sits at the front of the funnel.",
          text: "A 10\u2011point completion lift across 4\u00a0markets compounds into hundreds of millions of payment volume. That’s the slot where one\u00a0designer\u00a0×\u00a0one\u00a0engineer can move the entire business\u00a0curve.",
        },
        pullQuote: {
          text: "When KYC breaks, users drop off. When it’s loose, the regulator\u00a0does.",
          attribution: "the design constraint, in one sentence",
        },
      },
      {
        chapter: "Background",
        heading: "Where the work landed",
        // Product list held together (no-break spaces) so a wrap never strands a "·".
        body: "Four markets. One design system. TikTok\u00a0Pay\u00a0·\u00a0Shop\u00a0·\u00a0Live across all.",
        marketsHub: "One design system",
        markets: [
          { code: "VN", name: "Vietnam", regulator: "SBV", scope: "Pay · Shop · Live" },
          { code: "MY", name: "Malaysia", regulator: "BNM", scope: "Pay · Shop" },
          { code: "ID", name: "Indonesia", regulator: "OJK", scope: "Pay · Shop" },
          { code: "US", name: "United States", regulator: "BSA · FinCEN · CIP", scope: "Pay · Shop · Live" },
        ],
      },
      {
        chapter: "Strategy",
        heading: "Three layers of the problem",
        body: "**UX · Compliance · UI**\u00a0— three distinct failures, three distinct fixes. None solvable alone.",
        layers: [
          {
            label: "UX",
            title: "“Not My ID” escape path",
            problem:
              "Users reusing historical identity data had no fallback when their ID couldn’t be found\u00a0— flow forked into silent drop\u2011offs.",
            approach:
              "“Not\u00a0My\u00a0ID” escape path\u00a0+ Goal Gradient progress visibility\u00a0— the user always knows where they\u00a0are.",
          },
          {
            label: "Compliance",
            title: "Standardized field schema",
            problem:
              "OCR fields inconsistent MY\u00a0↔\u00a0VN. Manual re\u2011entry. Regulatory risk in the inconsistency\u00a0itself.",
            approach:
              "Standardized field schema, co\u2011authored with Legal\u00a0+ Risk, regulator\u2011aligned across all four\u00a0markets.",
          },
          {
            label: "UI",
            title: "SDK-AAI style alignment",
            problem:
              "Vendor SDK type, radius, icons, errors fragmented. Trust collapsed at the handoff to vendor\u00a0UI.",
            approach:
              "SDK\u2011AAI Style Alignment\u00a0+ reusable templates\u00a0+ secondary UI encapsulation for clean country\u00a0variants.",
          },
        ],
      },
      {
        chapter: "Strategy",
        heading: "Three audiences, one flow",
        body: "Each KYC change had to satisfy *all three* at once.",
        iconList: {
          items: [
            { icon: "briefcase", label: "Business", text: "Lift completion to unlock payment volume across markets." },
            { icon: "user", label: "User", text: "Onboarding that feels simpler, clearer, more trustworthy." },
            { icon: "layers", label: "Design", text: "Framework that absorbs many SDKs without falling apart." },
          ],
          columns: 3,
          variant: "joined",
          joinLabel: "One flow",
        },
      },
      {
        chapter: "Execution",
        heading: "The flow, with the escape path",
        body: "Most flows assume the happy path. KYC’s failure mode is the **silent fork**\u00a0— a user who can’t proceed but doesn’t know why. We surfaced the alternate route as a first\u2011class step.",
        userFlow: {
          title: "Vietnam KYC · v2",
          steps: [
            { id: "s1", label: "Open TikTok Pay", caption: "Entry · prefilled identity from history", kind: "start" },
            { id: "s2", label: "Choose ID type", caption: "Citizen ID · passport · DL", kind: "step" },
            { id: "s3", label: "Verify identity", caption: "OCR\u00a0+ liveness", kind: "decision" },
            { id: "s4", label: "Confirm match", caption: "Goal Gradient progress · 3\u00a0of\u00a04\u00a0done", kind: "step" },
            { id: "s5", label: "KYC approved", caption: "Pay unlocked", kind: "end" },
          ],
          branches: [
            {
              fromId: "s3",
              label: "Not My ID",
              destination: "Re-enter manually",
              caption: "Surfaces the alternate route\u00a0— drop\u2011offs collapse from 30% to\u00a0~10%.",
            },
          ],
        },
        callout: {
          variant: "tip",
          label: "Goal Gradient Hypothesis",
          text: "When users see *how close they are to done*, completion goes up. We show progress as **3\u00a0of\u00a04** explicitly, and the last step always reads as the smallest\u00a0one.",
        },
      },
      {
        chapter: "Execution",
        heading: "Completion across markets",
        body: "Vietnam was the trial\u00a0— once it landed, the same pattern (escape path\u00a0+ Goal Gradient\u00a0+ standardized OCR) ported to MY\u00a0·\u00a0ID\u00a0·\u00a0US.",
        chart: {
          type: "funnel",
          layout: "split",
          title: "KYC funnel · Vietnam · v1 → v2",
          data: [
            { label: "Open KYC", value: 100, display: "100%" },
            { label: "Upload ID", value: 92, display: "92%" },
            { label: "Pass OCR", value: 88, display: "88%", caption: "OCR taxonomy standardized · MY/VN aligned" },
            { label: "Liveness", value: 90, display: "90%" },
            { label: "Approved", value: 90, display: "90%", caption: "Up from 70% in v1\u00a0— “Not\u00a0My\u00a0ID”\u00a0+\u00a0progress." },
          ],
        },
      },
      {
        chapter: "Execution",
        heading: "Vendor docking SOP",
        body: "First standardized SOP for TikTok PIPO\u00a0— workflows, acceptance criteria, UI delivery priorities. The artifact I’m proudest\u00a0of.",
        // Three SOP documents drawn from the iconList below; `sop` adds
        // only words already in those texts and the −40% result.
        visual: "sop",
        iconList: {
          items: [
            { icon: "workflow", label: "Workflow", text: "Stages, owners, acceptance gates per SDK\u00a0vendor." },
            { icon: "check", label: "Acceptance", text: "Checklist tied to OCR\u00a0mapping\u00a0+ UI\u00a0templates\u00a0+\u00a0halts." },
            { icon: "spark", label: "Delivery", text: "UI tokens, component library, country\u2011variant\u00a0rules." },
          ],
          columns: 3,
        },
        sop: {
          checks: ["OCR mapping", "UI templates", "Halts"],
          codes: ["VN", "MY", "ID", "US"],
          cycle: { label: "Vendor integration cycle", value: "−40%", cut: 40, before: "Before", after: "With the SOP" },
        },
        pullQuote: {
          text: "Cross-market scalability stopped being a function of who was on shift.",
          attribution: "what the SOP changed",
        },
      },
      {
        chapter: "Outcome",
        // The old body line is the heading now; each tile links to its evidence
        heading: "What shipped, what stuck",
        body: "",
        statGrid: {
          items: [
            { value: "70 → 90%", label: "Vietnam new\u2011user KYC", icon: "gauge", href: "#s-06" },
            { value: "−40%", label: "Vendor integration cycle", icon: "arrow-up-right", hint: "Onboarding new SDKs, faster.", href: "#s-07" },
            { value: "4", label: "Markets shipped", icon: "globe", hint: "VN · MY · ID · US", href: "#s-02" },
            { value: "1", label: "OCR taxonomy", icon: "shield", hint: "Co\u2011authored with Legal\u00a0+\u00a0Risk.", href: "#s-03" },
          ],
          cols: 4,
        },
      },
      {
        chapter: "Outcome",
        heading: "Reflection",
        body: "Compliance\u2011first UX is its **own discipline**\u00a0— regulator language and human language don’t compromise. The right answer was less about fixing one flow, more about making the SDK system *modular, configurable, data\u2011driven*.",
      },
    ],
  },
  hyundaiProject,
  {
    slug: "cone",
    title: "Field of Vision — wearable for visually impaired pedestrians",
    client: "Aspen Lab · iF + Red Dot 2025",
    role: "Product Designer & Researcher",
    period: "2024 — 2025",
    year: "2024",
    date: "6/20/24",
    category: "Design for Disabled",
    summary:
      "A wearable + interface system designed for visually impaired pedestrians. Winner of both iF Design Award and Red Dot Design Award in 2025.",
    tags: ["Accessibility", "Wearable", "Service design"],
    cover: "/work/cone.png",
    coverWidth: 2048,
    coverHeight: 1328,
    coverPosition: "50% 100%", // keep the iF badge in the corner
    status: "coming-soon",
    metrics: [
      { label: "iF Design Award", value: "2025" },
      { label: "Red Dot Design Award", value: "2025" },
    ],
    sections: [
      {
        heading: "Status",
        body: "Detailed case study coming soon. Field of Vision (working title: Cone Walk Safe) is a navigation aid system for visually impaired pedestrians — recognized with both the iF Design Award and Red Dot Design Award in 2025. Reach out if you'd like to dig into the design and research now.",
      },
    ],
  },
];

export const moreWork = [
  {
    client: "Vulcan Engineering Solutions",
    role: "UX Designer · structural engineering workflows",
    period: "Jan — May 2025",
  },
  {
    client: "Edison Bike",
    role: "Product Designer · Mammoth e-cargo for Piedmont Park",
    period: "Jan — May 2024",
  },
  {
    client: "Refracted Lab",
    role: "Freelance Designer · Web3 interfaces",
    period: "Jun — Aug 2024",
  },
  {
    client: "Shanghai Jiao Tong University",
    role: "Design Researcher · AI ship recognition",
    period: "Jun — Aug 2024",
  },
  {
    client: "CDC NWSS Lab",
    role: "Product Designer · CryoSave packaging system (IDEA Award)",
    period: "Aug — Dec 2023",
  },
  {
    client: "XING Art",
    role: "Co-founder & Product Designer · MiraclePlus '25, $300K, 1K+ users",
    period: "Dec 2022 — Sep 2025",
  },
];

export const awards = [
  { title: "iF Design Award", project: "Field of Vision", year: "2025" },
  { title: "Red Dot Design Award", project: "Field of Vision", year: "2025" },
  { title: "IDEA Student Award", project: "CryoSave for CDC NWSS", year: "2025" },
  { title: "Bredendieck Award", project: "Georgia Tech (×2)", year: "" },
  { title: "Humanitarian Award", project: "", year: "" },
  { title: "Atlanta Design Festival", project: "Recognition", year: "" },
];

export type StackIcon =
  | "frontend"
  | "email"
  | "backend"
  | "ai"
  | "game"
  | "design"
  | "tooling";

export type StackCategory = {
  label: string;
  items: string[];
  note?: string;
  icon?: StackIcon;
  link?: { label: string; href: string };
};

export const stack: StackCategory[] = [
  {
    icon: "design",
    label: "Design",
    items: ["Figma + Figma MCP", "Framer", "Rhino + Keyshot", "Adobe CS"],
    note: "Where every project starts — Figma is the desk",
  },
  {
    icon: "frontend",
    label: "Frontend · daily driver",
    items: [
      "Next.js App Router",
      "React · TypeScript",
      "Tailwind",
      "Motion",
      "Shiki + Lucide",
    ],
    note: "helloaxel.com · Lumen · this portfolio · Pado",
    link: { label: "See Lumen", href: "https://github.com/Aspen-Lab/lumen" },
  },
  {
    icon: "email",
    label: "Email engineering",
    items: [
      "Customer.io",
      "Liquid templating",
      "No-fake-defaults pattern",
      "MJML thinking",
    ],
    note: "79 transactional templates at Axel — onboarding to cancellation",
  },
  {
    icon: "backend",
    label: "Backend & data",
    items: [
      "Python 3.10+ asyncio",
      "SQLite + YAML",
      "Docker Compose",
      "Postgres / Supabase",
    ],
    note: "Peer (open-source research briefing) · Pado",
    link: { label: "See Peer", href: "https://peer.homes" },
  },
  {
    icon: "ai",
    label: "AI · 3 tiers",
    items: [
      "Anthropic SDK",
      "Google GenAI",
      "Ollama (local)",
      "TF-IDF (rules)",
    ],
    note: "Tier 0 / 1 / 2 — match cost and capability to the task",
    link: {
      label: "Peer pipeline",
      href: "https://peer.homes",
    },
  },
  {
    icon: "game",
    label: "Game",
    items: ["Unity + C#", "PlayMaker FSM", "Hollow-Knight stack"],
    note: "2D Metroidvania w/ Skyler · 1–2h/day, Hollow-Knight stack",
  },
  {
    icon: "tooling",
    label: "Tooling · the glue",
    items: [
      "Cursor",
      "Claude Code",
      "unity-mcp · Ludo MCP",
      "Customer.io MCP",
      "PptxGenJS",
    ],
    note: "CLAUDE.md per repo · MCP chain · Vercel preview as handoff",
  },
];

/* Six capabilities for the radar (components/CapabilityRadar.tsx).
   Self-assessed, 0–100; the hint is the evidence and must stay true.
   Aspen owns these numbers — change them here, nowhere else. */
export type Capability = {
  key: string;
  label: { en: string; cn: string };
  value: number;
  hint: { en: string; cn: string };
};

export const capabilities: Capability[] = [
  {
    key: "design",
    label: { en: "Design", cn: "设计" },
    value: 92,
    hint: {
      en: "Where every project starts — Figma is the desk. iF Design Award and Red Dot 2025 for Field of Vision.",
      cn: "每个项目开始的地方，Figma 是工作台。Field of Vision 拿到 2025 年 iF 与 Red Dot。",
    },
  },
  {
    key: "frontend",
    label: { en: "Frontend", cn: "前端" },
    value: 85,
    hint: {
      en: "Founding Design Engineer at Axel, shipping frontend PRs; helloaxel.com, this portfolio, Pado.",
      cn: "在 Axel 担任 Founding Design Engineer，直接交付前端 PR；helloaxel.com、这个作品集、Pado。",
    },
  },
  {
    key: "email",
    label: { en: "Email", cn: "邮件" },
    value: 80,
    hint: {
      en: "79 transactional templates at Axel, onboarding to cancellation — Customer.io and Liquid.",
      cn: "Axel 的 79 个交易类邮件模板，从 onboarding 到 cancellation —— Customer.io 与 Liquid。",
    },
  },
  {
    key: "backend",
    label: { en: "Backend", cn: "后端" },
    value: 62,
    hint: {
      en: "Peer's five-stage pipeline in Python asyncio; Supabase behind Pado and Peer.",
      cn: "Peer 的五阶段管线（Python asyncio）；Pado 与 Peer 背后的 Supabase。",
    },
  },
  {
    key: "ai",
    label: { en: "AI", cn: "AI" },
    value: 74,
    hint: {
      en: "Three-tier model routing in Peer — rules, then Gemini, then Anthropic, matched to cost.",
      cn: "Peer 的三层模型路由 —— 规则、Gemini、Anthropic，按成本匹配任务。",
    },
  },
  {
    key: "game",
    label: { en: "Game", cn: "游戏" },
    value: 45,
    hint: {
      en: "Nineteen browser games on Aspen Play; Unity and PlayMaker on the side.",
      cn: "Aspen Play 上的十九款网页游戏；业余在用 Unity 和 PlayMaker。",
    },
  },
];

type Bilingual = { en: string; cn: string };

/* Side projects render as cards (components/SideProjects.tsx). Every
   claim below, except Metroidvania (carried over from the old copy; no
   public build to check), was checked against the live site and repo on
   2026-09-17 — keep it that way: a card is a public statement.
   Each card's picture is a hero shot from the product's own UI (Aspen,
   2026-11-22: 「每个私人项目都去看一下产品UI 重做一下 heroshot」, then of
   whole screens: 「不够简单」): ONE thing from the product — a card, an
   object, a mark, a map — on that product's own ground, with room around
   it. Not a whole screen, not the marketing page shrunk to fit, never a
   redrawn demo. Captured from the live product at 3–4x and saved
   1600 × 1000; public/side/2026-11-23-simple/ was shot on 2026-11-23, and what
   each one shows is noted at its thumb. A new capture goes in a new
   folder, never over an old file: image caches key on the URL. */
export type SideProject = {
  slug: string;
  name: string;
  /** product = flagship card row; build = smaller grid below it */
  tier: "product" | "build";
  /** archive = finished and frozen (the moment it was built for has passed) */
  status: "live" | "early" | "wip" | "archive";
  category: Bilingual;
  tagline: Bilingual;
  blurb: Bilingual;
  /** Where the product runs, e.g. "Web", "iPhone · coming to the App Store" */
  platforms: Bilingual[];
  tech: string[];
  /** The live product — the whole card links here. None = private build. */
  href?: string;
  /** Secondary links shown on the card (repo, downloads, docs) */
  links?: { label: Bilingual; href: string }[];
  /** The card's picture: the live product's first screen (Peer: its briefing). */
  thumb?: string;
  /** Kept in the data, left off the page (Aspen, 2026-09-21: 「lumen和小游戏拿掉」). */
  hidden?: boolean;
};

export const sideProjects: SideProject[] = [
  // First on the page (Aspen, 2026-11-09: 「把inphase 抬上」). Checked that day against the public pitch
  // (inphase-pitch.vercel.app, whose own headline the tagline is, in both languages) and the public demo it
  // links. The working app sits behind a Vercel login, and inphase.vercel.app is someone else's site: link the demo.
  {
    slug: "inphase",
    name: "InPhase",
    tier: "product",
    status: "early",
    category: { en: "AI recruiting", cn: "AI 招聘" },
    tagline: {
      en: "The AI-native headhunter for companies.",
      cn: "为企业打造 AI 原生猎头",
    },
    blurb: {
      en: "Send one job brief; Juno, an AI voice agent, calls candidates in dormant talent pools one by one to learn what they actually want and get their consent. A human recruiter reviews every candidate before a company sees them. The public demo is an interactive design prototype: fictional data, scripted calls.",
      cn: "只需一份职位简报，AI 助手 Juno 就会深入沉睡的人才库，逐一语音致电候选人，了解真实意向并取得同意；每位候选人都经过人工顾问审核，才会推荐给企业。公开演示是交互设计原型：数据为虚构，通话为脚本模拟。",
    },
    platforms: [{ en: "Web · design prototype", cn: "网页 · 交互设计原型" }],
    tech: ["Vanilla JS", "Canvas 2D", "Web Audio", "Web Speech"],
    href: "https://inphase-phi.vercel.app/app/",
    // The voice card of a live call, alone: Juno, the particle voice, the candidate (on the panel's own ground)
    thumb: "/side/2026-11-23-simple/inphase.jpg",
  },
  // Second (Aspen, 2026-11-09: 「再放上bakerry」). Copy from bakerry.ai's own title and description, checked that
  // day. A platform, never a shop: its brand rule (no "store", "e-commerce" or "buy" on the card).
  {
    slug: "bakerry",
    name: "Bakerry",
    tier: "product",
    status: "live",
    category: { en: "Design platform", cn: "设计平台" },
    tagline: {
      en: "Describe an idea, get it made with a designer’s taste.",
      cn: "说出一个想法，带着设计师的品味把它做出来",
    },
    blurb: {
      en: "A taste engine: describe an idea, shape it with a real designer’s taste, and get it made, from phone cases and keychains to totes and T-shirts.",
      cn: "一台品味引擎：说出一个想法，借真实设计师的品味把它塑形，再把它做出来——从手机壳、钥匙扣到帆布袋和 T 恤。",
    },
    platforms: [{ en: "Web", cn: "网页" }],
    tech: ["React", "TypeScript", "Three.js"],
    href: "https://bakerry.ai",
    // The studio's 3D case wearing a finished design (Be Silly) on its turntable; the stage's controls faded out
    thumb: "/side/2026-11-23-simple/bakerry.jpg",
  },
  {
    slug: "peer",
    name: "Peer",
    tier: "product",
    status: "live",
    category: { en: "Research tool", cn: "科研工具" },
    tagline: {
      en: "Ten papers a day, chosen for your work.",
      cn: "每天十篇论文，按你的研究挑选",
    },
    blurb: {
      en: "Open-source research briefing. Name your field; a five-stage pipeline reads OpenAlex, arXiv and Semantic Scholar, scores every paper against your work, and keeps ten a day.",
      cn: "替你读文献的开源论文晨报——按你的研究领域从 OpenAlex、arXiv 等学术源抓取、去重、打分，每天只留十篇。",
    },
    platforms: [{ en: "Web", cn: "网页" }],
    tech: ["Next.js", "Supabase", "Gemini API", "Tailwind"],
    href: "https://peer.homes",
    links: [{ label: { en: "GitHub · MIT", cn: "GitHub · MIT" }, href: "https://github.com/Aspen-Lab/peer" }],
    // One paper from a briefing: its keyword plate, source and title (on the card's own ground)
    thumb: "/side/2026-11-23-simple/peer.jpg",
  },
  {
    slug: "pado",
    // The product's own name; "Pado Pet" is only the App Store listing
    name: "Pado",
    tier: "product",
    status: "live",
    category: { en: "Pet care", cn: "宠物照护" },
    tagline: {
      en: "Your cat's everyday notebook.",
      cn: "家里这只猫，每天的本子",
    },
    blurb: {
      en: "Cat-care notebook the whole household shares: meals, meds, anything off. Paw, its AI, answers everyday questions with this cat's last few days in view, not internet articles.",
      cn: "全家共用的养猫本子：吃了没、药吃了没、今晚正不正常，谁看到谁记。AI 助手 Paw 答日常问题，带着它这几天的记录。",
    },
    platforms: [
      { en: "Web", cn: "网页" },
      { en: "iPhone · coming to the App Store", cn: "iPhone · 即将上架 App Store" },
    ],
    tech: ["Next.js", "Supabase", "SwiftUI", "Electron"],
    href: "https://www.pado.pet",
    links: [
      {
        label: { en: "macOS · early build", cn: "macOS · 早期版" },
        href: "https://github.com/Aspen-Lab/pado-releases/releases/latest",
      },
    ],
    // One phone with the app's home: the cat, her name, today's line (the landing page's front phone)
    thumb: "/side/2026-11-23-simple/pado.jpg",
  },
  {
    slug: "aspenplay",
    name: "Aspen Play",
    tier: "product",
    status: "live",
    category: { en: "Browser games", cn: "网页游戏" },
    tagline: {
      en: "Nineteen browser games, solo or with friends.",
      cn: "十九款网页游戏，单人或约朋友玩",
    },
    blurb: {
      en: "Nineteen browser games, from Blocks and chess to Dou Dizhu and hold'em, with friends, online rooms and rankings. Its design system, Aspen Origin, has public docs.",
      cn: "十九款网页游戏，从俄罗斯方块、国际象棋到斗地主、德州扑克；可加好友、开房间联机、冲排行榜，设计系统文档也已公开。",
    },
    platforms: [{ en: "Web · installable", cn: "网页 · 可添加到主屏幕" }],
    tech: ["Vanilla JS", "Supabase Realtime", "Three.js", "Web Audio"],
    href: "https://www.aspenplay.dev",
    links: [
      {
        label: { en: "Design system", cn: "设计系统" },
        href: "https://www.aspenplay.dev/design-system",
      },
    ],
    // The pixel world alone: the island, the house and the cast on the night sky (/welcome)
    thumb: "/side/2026-11-23-simple/aspenplay.jpg",
  },
  {
    slug: "cardflow",
    // Left off the page (Aspen, 2026-11-09: 「card flow 拿掉」)
    hidden: true,
    name: "CardFlow",
    tier: "build",
    status: "live",
    category: { en: "Content tool", cn: "内容工具" },
    tagline: {
      en: "Notion-style writing, 小红书-style cards.",
      cn: "写成文档，排成小红书卡片",
    },
    blurb: {
      en: "Notion-like editor that auto-generates 小红书-style swipeable cards: H1 becomes the cover, a divider starts the next card. Five themes, live preview.",
      cn: "像写 Notion 一样写内容，自动排成小红书风格的翻页卡片——H1 成封面，分隔线即分页。五套主题，实时预览。",
    },
    platforms: [{ en: "Web · Chinese UI", cn: "网页 · 中文界面" }],
    tech: ["Next.js", "TypeScript", "TipTap", "Tailwind"],
    href: "https://cardflow-chi.vercel.app",
    links: [{ label: { en: "GitHub", cn: "GitHub" }, href: "https://github.com/Aspen-Lab/cardflow" }],
    thumb: "/side/2026-11/cardflow.jpg",
  },
  {
    slug: "skyler",
    name: "SKYLER Visual Archive",
    tier: "build",
    status: "live",
    category: { en: "Artist portfolio", cn: "作品集网站" },
    tagline: {
      en: "HUD-style portfolio built for concept artist Skyler.",
      cn: "为概念美术 Skyler 搭的作品集",
    },
    blurb: {
      en: "Portfolio built for concept artist Skyler (SECAL72): HUD-style black-and-line interface, auto-scrolling project strips, a zoom loupe for full-resolution art, all content edited from one file.",
      cn: "为概念美术 Skyler 做的作品集：黑底 HUD 风界面，作品条自动滚动，原图可用放大镜细看，改一个文件即可更新。",
    },
    platforms: [{ en: "Web", cn: "网页" }],
    tech: ["HTML", "CSS", "Vanilla JS"],
    href: "https://www.secal72.com",
    links: [{ label: { en: "GitHub", cn: "GitHub" }, href: "https://github.com/Aspen-Lab/skyler-portfolio" }],
    // The masthead's SECAL72 wordmark alone on the site's dotted ground
    thumb: "/side/2026-11-23-simple/skyler.jpg",
  },
  {
    slug: "lumen",
    hidden: true,
    name: "Lumen",
    tier: "build",
    status: "early",
    category: { en: "UI components", cn: "UI 组件库" },
    tagline: {
      en: "UI components for AI-native products.",
      cn: "为 AI 产品做的交互组件库",
    },
    blurb: {
      en: "Showcase of UI components for AI products, broken down into reusable atoms. Tune each live, flip desktop/mobile, copy the TSX. Early: one component, seven atoms so far.",
      cn: "面向 AI 产品的组件展示站，组件拆成可复用的原子——实时调参、切换桌面/移动端、一键复制代码。目前一个组件、七个原子。",
    },
    platforms: [{ en: "Web", cn: "网页" }],
    tech: ["Next.js", "TypeScript", "Framer Motion", "Shiki"],
    href: "https://lumen-nu-blond.vercel.app",
    links: [{ label: { en: "GitHub", cn: "GitHub" }, href: "https://github.com/Aspen-Lab/lumen" }],
    thumb: "/side/lumen.jpg",
  },
  {
    slug: "typhoon",
    name: "Typhoon Bavi × HX253",
    tier: "build",
    status: "archive",
    category: { en: "Data visualization", cn: "数据可视化" },
    tagline: {
      en: "Typhoon Bavi's track, measured against one flight.",
      cn: "台风巴威路径 × 一班航班",
    },
    blurb: {
      en: "Interactive map of Typhoon Bavi based on a Hong Kong Observatory bulletin: drag a daily timeline and see how close the storm comes to the HKG–SHA flight route.",
      cn: "根据香港天文台的一份公报画出台风巴威的路径——拖动每日时间轴，看风暴每天离香港飞上海的航线有多近。",
    },
    platforms: [{ en: "Web · Chinese UI", cn: "网页 · 中文界面" }],
    tech: ["D3.js", "TopoJSON", "Single HTML"],
    href: "https://typhoon-rho.vercel.app",
    // The map alone on day 12: the storm's track crossing the flight's route
    thumb: "/side/2026-11-23-simple/typhoon.jpg",
  },
  {
    slug: "metroidvania",
    hidden: true,
    name: "Metroidvania",
    tier: "build",
    status: "wip",
    category: { en: "Game", cn: "游戏" },
    tagline: {
      en: "An untitled 2D Metroidvania.",
      cn: "一款未命名的 2D 银河城游戏",
    },
    blurb: {
      en: "Untitled 2D Metroidvania in Unity, Hollow-Knight stack. Engineering solo; Skyler on art and music. Built in one-to-two-hour daily blocks.",
      cn: "未命名的 2D 银河城游戏，Unity 开发，Hollow Knight 同款技术栈。工程我一人包办，Skyler 负责美术和音乐；每天推进一到两小时。",
    },
    platforms: [{ en: "Unity · in development", cn: "Unity · 开发中" }],
    tech: ["Unity", "C#", "PlayMaker"],
  },
];

export const aspenGuide = {
  name: "Aspen Design System",
  href: "https://aspenlab-design.vercel.app/",
  tagline: {
    en: "Adjust color, type and spacing across live components, then download the UI kit.",
    cn: "在真实组件里调整颜色、字体和间距，预览效果，下载 UI Kit。",
  },
};

/* Aspen Origin — the design system behind Aspen Play (home tab
   "Design system"). One entry that opens the live docs. Copy checked on
   2026-09-18 against the repo (public/design-system/**) and the live site
   by a research pass + an independent verifier. Say "the design system
   of Aspen Play", not "powers Aspen Play": the game pages don't use it
   yet. The numbers are counts from source; re-check when it changes. */
export const designSystem = {
  name: "Aspen Origin",
  version: "0.3",
  href: "https://www.aspenplay.dev/design-system.html#overview",
  thumb: "/system/aspen-origin.jpg",
  tagline: {
    en: "Aspen Play's design system, documented as a working tool.",
    cn: "Aspen Play 的设计系统，本身就是一件能上手的工具。",
  },
  intro: {
    en: "Aspen Origin is the design system of Aspen Play, a collection of browser games. Graphite surfaces, Geist type and three motion tempos keep the interface quiet so the game leads. Each page is a working tool: a contrast lab, a type tester, an inspector that measures real components. It also ships as an agent skill.",
    cn: "Aspen Origin 是网页游戏合集 Aspen Play 的设计系统。石墨灰、Geist 字体和三档动效让界面退后，把舞台留给游戏。每页都能上手：对比度实验台、字体测试器、实时测量组件的检查器。它还是一份给 AI 编码助手用的 skill。",
  },
  numbers: [
    { value: "8", label: { en: "components", cn: "个组件" } },
    { value: "68", label: { en: "design tokens", cn: "个 design token" } },
    { value: "38", label: { en: "icons, one 24 × 24 grid", cn: "个图标 · 24×24 网格" } },
    { value: "70/180/240", label: { en: "ms · motion tempos", cn: "毫秒 · 三档动效" } },
  ],
};

export type Combo = {
  index: string;
  title: string;
  proof: string;
  body: string;
};

export const combos: Combo[] = [
  {
    index: "01",
    title: "World-class Figma",
    proof: "40% faster integration",
    body: "The vendor docking SOP I wrote at TikTok Pay PIPO UED became the cross-market standard — integration cycles cut ~40% across VN / MY / ID. Tokens, components, error states, edge cases, all in.",
  },
  {
    index: "02",
    title: "Endorsed by TikTok",
    proof: "70 → 90% completion",
    body: "Vietnam KYC new-user completion lifted 20 points. The system outlasted my internship and became the team's default playbook. When your design ships as policy, that's the endorsement.",
  },
  {
    index: "03",
    title: "Frontend, shipped as PRs",
    proof: "Founding Design Engineer · Axel",
    body: "Product design through production frontend, delivered as reviewable PRs. At Axel, I connect design and engineering in both directions and carry the experience across branding, campaigns and 79 transactional email templates.",
  },
  {
    index: "04",
    title: "iF + Red Dot + IDEA",
    proof: "Three awards, one year",
    body: "iF Design + Red Dot + IDEA Student Award, all 2025 — for Field of Vision (cane for the blind) and CryoSave (CDC NWSS packaging). HCI + behavioral training underwrite the craft.",
  },
  {
    index: "05",
    title: "Founder's product judgment",
    proof: "$300K · 1K+ users",
    body: "XING Art: co-founded, raised $300K pre-seed at MiraclePlus '25, ran the product to scale, transitioned to shareholder + advisor. I read GMV / MRR / funnels — I find the problem before someone writes the brief.",
  },
  {
    index: "06",
    title: "Market taste, proven by P&L",
    proof: "200%+ annualized",
    body: "Personal portfolio, 200%+ annualized return. Products and markets are the same problem — what compounds, what's noise, what's mispriced. The instinct that finds alpha finds the concept worth shipping.",
  },
];
