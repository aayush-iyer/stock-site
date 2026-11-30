// ===== Level 11 · Protecting yourself: Insurance basics =====
// Facts checked against MOH and CPF Board (MediShield Life, CareShield Life, DPS), MAS/MoneySense Basic Financial
// Planning Guide, and the National Youth Council's insurance guide.

registerLesson({
  id: "insurance-basics",

  cards: [
    {
      title: "Paying a little to avoid losing a lot",
      body: `
        <p>Insurance is a deal: you pay a small, regular amount (the <strong>premium</strong>), and the insurer agrees to pay out a large sum if something bad happens, like a serious illness, an accident or death.</p>
        <p>It works because lots of people pay in, and only a few need to claim. That's called <strong>pooling risk</strong>.</p>
        <p>Insurance isn't for small, everyday costs you could cover yourself. It's for big events that could wipe out your savings.</p>`
    },
    {
      title: "Words you'll see",
      body: `
        <ul>
          <li><strong>Premium:</strong> what you pay, monthly or yearly</li>
          <li><strong>Sum assured / coverage:</strong> how much the policy pays out</li>
          <li><strong>Claim:</strong> asking the insurer to pay when something happens</li>
          <li><strong>Deductible:</strong> the part of a bill you pay first, before insurance kicks in</li>
          <li><strong>Co-insurance:</strong> a percentage of the bill you still share after the deductible</li>
          <li><strong>Exclusions:</strong> what the policy will <strong>not</strong> cover. Always read these.</li>
        </ul>`
    },
    {
      title: "You're already covered for some things",
      body: `
        <p>If you're a Singapore citizen or PR, you already have some national insurance:</p>
        <ul>
          <li><strong>MediShield Life:</strong> basic health insurance for <strong>large hospital bills</strong> and some costly outpatient treatments like dialysis and chemotherapy. Covers all citizens and PRs for life, including those with pre-existing conditions.</li>
          <li><strong>CareShield Life:</strong> long-term care insurance that gives monthly support if you become <strong>severely disabled</strong>. Automatic for Singaporeans born in 1980 or later.</li>
          <li><strong>Dependants' Protection Scheme (DPS):</strong> a basic life cover that's extended automatically once you start making CPF contributions from work.</li>
        </ul>
        <p>They're a safety net, not full coverage. They're designed to cover the basics.</p>`
    },
    {
      title: "Main types of private insurance",
      body: `
        <ul>
          <li><strong>Hospitalisation (Integrated Shield Plans):</strong> top up MediShield Life for higher ward classes or private hospitals</li>
          <li><strong>Term life:</strong> pays out if you die or become totally and permanently disabled during a set period, e.g. until 65</li>
          <li><strong>Whole life:</strong> lifelong cover with a savings part, so it costs much more</li>
          <li><strong>Critical illness:</strong> a lump sum if you're diagnosed with a serious illness like cancer</li>
          <li><strong>Personal accident</strong> and <strong>travel</strong> insurance for specific risks</li>
        </ul>`
    },
    {
      title: "Term or whole life?",
      body: `
        <p>For the <strong>same amount of protection</strong>, <strong>term insurance usually costs much less</strong> than whole life. That's because whole life also includes an investment or savings part.</p>
        <p>MoneySense points to term plans as an affordable way to get protection. Whichever you consider, compare products on <strong>compareFIRST</strong>, the official comparison site, and make sure you understand what you're paying for before you sign.</p>`
    }
  ],

  quiz: [
    {
      q: "What is an insurance premium?",
      options: [
        "The money the insurer pays you when you claim",
        "The amount you pay regularly to keep your policy",
        "A bonus for not claiming",
        "The part of a bill insurance never covers"
      ],
      answer: 1,
      explain: "The premium is what you pay, monthly or yearly. In return, the insurer pays out if a covered event happens."
    },
    {
      q: "Which national scheme helps Singapore citizens and PRs pay large hospital bills?",
      options: ["CareShield Life", "MediShield Life", "CPF LIFE", "SkillsFuture"],
      answer: 1,
      explain: "MediShield Life is basic health insurance for large hospital bills and some costly outpatient treatments, for all citizens and PRs."
    },
    {
      q: "What is insurance best used for?",
      options: [
        "Small costs like a $20 doctor visit",
        "Big, unlikely events that could wipe out your savings",
        "Making money quickly",
        "Replacing your emergency fund"
      ],
      answer: 1,
      explain: "Insurance protects against large, rare losses. Small everyday costs are better covered by your budget and emergency fund."
    },
    {
      q: "For the same amount of protection, which is usually cheaper?",
      options: ["Whole life insurance", "Term insurance", "They always cost the same", "Investment-linked policies"],
      answer: 1,
      explain: "Term insurance is pure protection for a set period, so it's usually much cheaper than whole life, which adds a savings part."
    },
    {
      q: "What are \"exclusions\" in an insurance policy?",
      options: [
        "Extra benefits you get for free",
        "Situations the policy will not cover",
        "People who can't buy insurance",
        "Discounts on your premium"
      ],
      answer: 1,
      explain: "Exclusions list what the insurer won't pay for. Read them carefully so you're not surprised when you need to claim."
    }
  ],

  sources: [
    { title: "MOH: What is MediShield Life", url: "https://www.moh.gov.sg/home/our-healthcare-system/medishield-life/what-is-medishield-life" },
    { title: "MOH: CareShield Life", url: "https://www.moh.gov.sg/managing-expenses/schemes-and-subsidies/careshield-life/careshield-life/" },
    { title: "MAS: Basic Financial Planning Guide (incl. Dependants' Protection Scheme)", url: "https://www.mas.gov.sg/-/media/mas/news/media-releases/2023/basic-financial-planning-guide-7-oct-2023.pdf" },
    { title: "National Youth Council: What insurance does CPF already cover", url: "https://discover.nyc.gov.sg/finlit/Life-Hacks/Insurance/What-insurance-does-CPF-already-cover" },
    { title: "compareFIRST: compare life insurance products", url: "https://www.comparefirst.sg" }
  ]
});