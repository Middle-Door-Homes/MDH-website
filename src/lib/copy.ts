/**
 * Shared copy for the step-down sale positioning (December 2026).
 *
 * Source of truth: the Coulter worksheet (DRAFT_v3), the updated Building Worksheet TEMPLATE, and the
 * positioning brief of December 15, 2026 with its same-day update. Change wording here, not on the pages.
 *
 * Claims rules: "more cash" is always "up to 30-50%" (UPLIFT), with "depending on the building"
 * where there's room (approved by Jack on December 15). The tax claim is only ever TAX_CLAIM ("up to 50%"). Partial cash-outs always carry "subject to available
 * cash", and exiting in full is always the owner's choice.
 */

export const ONE_LINER =
  "We help long-term property owners maximize their cash when they sell their building.";

export const HEADLINE = "Take home more cash.";

export const UPLIFT = "Up to 30-50%";

/** "Another option for owners with" any of these: the broker deck's qualifying list, in the owner's voice. */
export const OWNERS_WITH = [
  { title: "A large gain", body: "Meaningful equity, and a significant tax bill if you sell" },
  { title: "A stalled listing", body: "On the market without the right offer" },
  { title: "Value left to capture", body: "Rents below market, or work you'd rather not take on" },
  { title: "Management fatigue", body: "Ready to stop managing it" },
  { title: "Modest debt", body: "Generally under 50% of the building's value" },
  { title: "A refi coming due", body: "A loan maturing, and considering a sale instead" },
];

export const TAGLINE = "Earn more from what you've built";

/** The problem statement, from the worksheet and broker deck. */
export const PROBLEM =
  "Selling your building gives you cash in your pocket, but only after a tax hit, and without capturing the upside you know your building still has. Plus, finding the right buyer can take time in today's rate environment.";

export const WALK_AWAY =
  "Let us help you walk away with more. Middle Door Homes structures your sale to help you keep more of what you've built, using a tax-efficient step-down strategy, plus building improvements that you benefit from.";

export const WHO_WE_ARE =
  "The step-down sale is designed to maximize your cash, through tax-efficient structuring and a value-add plan tailored to your property, from investors and operators who have done this at scale.";

/** The only tax claim the site makes. Completes a sentence: "Spreading your sale ... has the potential to cut ..." */
export const TAX_CLAIM = "has the potential to cut your effective tax rate by up to 50%";

/** Short-form benefit callout. */
export const TAX_CALLOUT = { title: "Lower tax rate", value: "Cut by up to 50%" };

export const EXIT_TIMING = "Cash out fully from year 3 onwards, on your schedule.";

export const CASH_OUT_TERMS =
  "From year 3, you can cash out part of your stake once a year (subject to available cash). You can always choose to exit in full; you decide when the building is sold.";

export const FOUR_STEPS = [
  {
    step: "01",
    title: "Partner with Middle Door Homes",
    body: "You move your building into a new LLC, owned by you and managed by us. You become a passive investor, and the move is structured to defer tax.",
  },
  {
    step: "02",
    title: "Take part of your cash on day one",
    body: "Once the building is in the LLC, you can start cashing out your stake, typically up to 20-30%, adjusted to your tax situation.",
  },
  {
    step: "03",
    title: "We renovate for you",
    body: "We write a plan for your building that shows exactly how we'll raise its income and value: a new bedroom, updated kitchens and baths, tightened expenses, or even new units. Our team handles the renovation and improves operations, without new cash from you. You stay fully passive, and benefit from the building's cash and increase in equity value.",
  },
  {
    step: "04",
    title: "You exit on a tax-efficient schedule",
    body: "You sell in pieces to minimize your tax burden. Because you own the building through an LLC, you can cash out in parts to recognize gain over time, which often reduces your tax burden by recognizing gain in years of otherwise low income or loss. You decide when the building is sold, and cash out from year 3 onwards, on your schedule (partial cash-outs are subject to available cash).",
  },
];

export const WHAT_WE_DO = [
  {
    title: "NOI optimization",
    body: "Rents brought to market, expenses tightened, and leasing run on institutional systems.",
  },
  {
    title: "Equity improvement",
    body: "Targeted renovations that pay back, phased as tenants choose to move out.",
  },
  {
    title: "Improved financing",
    body: "Portfolio-scale relationships to improve terms on every building, with no debt for you to manage.",
  },
  {
    title: "Tax-efficient exit",
    body: "We help you cash out on your timeline, for a higher value and payments that fit your situation.",
  },
];

export const CREDIBILITY = [
  { value: "30,000+", label: "Units owned and operated" },
  { value: "$10 Billion+", label: "Residential portfolio managed" },
  { value: "20%+", label: "Return on $100M+ of capex" },
];

/** The example from the flyer and broker deck (December 2026): a $1M building. */
export const EXAMPLE = {
  valueToday: "$1M",
  traditional: { cash: 640, taxes: 200 },
  stepDown: { cash: 850, taxes: 150 },
  difference: "$210K",
  uplift: "+33%",
  taxRateTraditional: "about 25%",
  taxRateStepDown: "about 17%",
  headline: "+$210K (+33%) more cash, at about 30% lower tax.",
  /** Step-down cash by year, after tax, $K. */
  byYear: [
    { label: "Year 1", note: "Day one plus operating cash", cash: 115 },
    { label: "Year 2", note: "Operating cash", cash: 20 },
    { label: "Year 3", cash: 175 },
    { label: "Year 4", cash: 165 },
    { label: "Year 5 sale", cash: 375 },
  ] as { label: string; note?: string; cash: number }[],
  total: "$850K",
};

export const EXAMPLE_ASSUMPTIONS = [
  { label: "Owners", text: "a married couple with $60K of other income and $25K a year of losses." },
  { label: "Building", text: "worth $1M today, with $100K of existing debt." },
  { label: "Cash timing", text: "$100K taken on day one ($90K after tax), with the rest in years 3-5." },
  { label: "Renovation", text: "$250K." },
  { label: "Exit", text: "the building is sold in year 5 for about $1.5M." },
  { label: "Tax basis and depreciation", text: "a $125K tax basis and $250K of past depreciation." },
  { label: "Fees", text: "includes Middle Door Homes' 1.5% annual fee and share of the value created." },
  { label: "Tax scope", text: "federal gains, depreciation recapture, NIIT and Illinois tax." },
];

export const EXAMPLE_CAVEAT = "Round estimates that will differ for your building.";

/** The securities disclaimer, word for word (December 2026). */
export const DISCLAIMER =
  "Illustrative and for discussion only. This is not an offer to sell or a solicitation to buy securities; any offer is made only through the contribution agreement and LLC agreement for each property, to accredited investors, in reliance on an exemption from registration. LLC units are not registered, have no public market, and may be transferred only as the LLC agreement permits. Investment involves risk and returns are not guaranteed. Tax figures are estimates only and depend on your own facts; consult your CPA and attorney.";

export const HOW_MDH_IS_PAID =
  "A 1.5% annual fee on the building's net asset value, plus half of the value we create above the value we agree on at the start (net of debt & renovation costs). We never take your existing equity.";

/** "For your CPA" (brief update, item 4). Use verbatim. */
export const FOR_YOUR_CPA = [
  {
    title: "Tax and structure",
    body: "The building moves into a new LLC through a Section 721 contribution, which is structured to defer tax. Spreading cash-outs from year 3 onwards lets your CPA time the gains around your tax bracket and any other passive income or losses.",
  },
  {
    title: "Your equity",
    body: "The building's starting value is agreed up front and stays yours. Renovations are financed inside the LLC with no cash from you. MDH earns an annual fee plus half of any value we create for you. All terms are clearly shared before you sign.",
  },
  {
    title: "Your role & timing",
    body: "You stay fully passive on day-to-day operational work. You can take out partial cash on day one, typically up to 20-30%. From year 3, you can cash out part of your stake once a year (subject to available cash). You can always choose to exit in full; you decide when the building is sold.",
  },
];

/**
 * Seller FAQ, word for word from the Building Worksheet TEMPLATE (page 4) and the broker deck
 * (December 2026 v5), plus the mortgage answer confirmed on December 15. Edit there first, then here.
 */
export const SELLER_FAQ = [
  {
    group: "The structure",
    items: [
      {
        q: "Do I still own my building?",
        a: "Yes. You own the LLC that holds the building, and keep 100% ownership on day one. Middle Door Homes doesn\u2019t take any of your existing equity. Your share decreases as you cash out, and you exit completely once you've cashed out in full.",
      },
      {
        q: "Is this seller financing?",
        a: "No. In seller financing, you act as the lender on the purchase, taking on payment risk while losing out on the upside. We do the opposite - by keeping ownership of your building through the LLC while you cash out, you benefit from ongoing appreciation and cash flow while structuring a tax-efficient exit.",
      },
      {
        q: "What happens to my mortgage?",
        a: "Your existing loan is paid off on day one, so you have no debt to manage.",
      },
    ],
  },
  {
    group: "Your cash out & taxes",
    items: [
      {
        q: "When do I get my cash?",
        a: "Take part of your cash on day one, typically up to 20-30%. Then, from year 3 onwards, sell the rest of your stake on your schedule. Own more than one building? We can shape one cash-out plan across all of them.",
      },
      {
        q: "How much tax will I pay, and when will I pay it?",
        a: "You pay tax on what you sell, as you take cash. Spreading your sale over several years, and around other losses, has the potential to cut your effective tax rate by up to 50%.",
      },
      {
        q: "Who decides when the building is sold?",
        a: "You do. We\u2019ll recommend the timing, but the building is only sold when you decide to sell.",
      },
      {
        q: "Can I hold for the long term?",
        a: "Yes. You can hold as long as you would like. Some owners choose this structure to pass a building to heirs, generally with a stepped-up tax basis, so the deferred tax may never be due.",
      },
    ],
  },
  {
    group: "The partnership",
    items: [
      {
        q: "What will you do with the building?",
        a: "Upgrade units and, where possible, add new ones, bring rents to market as tenants move out, and tighten operations, all to raise the building\u2019s value. You benefit from this work while remaining fully passive.",
      },
      {
        q: "What do I need to do day to day?",
        a: "Nothing. We handle leasing, maintenance, repairs and financing; you receive regular updates & distributions.",
      },
      {
        q: "How does Middle Door get paid?",
        a: "A 1.5% annual fee on the building\u2019s net asset value, plus half of the value we create above the value we agree on at the start (net of debt & renovation costs). We never take your existing equity.",
      },
      {
        q: "Who gets the building\u2019s cash flow?",
        a: "Mostly you. After loan payments and an annual asset management fee, cash flow is paid on the share each of us holds. You start with 100% ownership, and your share decreases each time you cash out.",
      },
    ],
  },
];
