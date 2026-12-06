// ===== Singapore money: Money during NS =====
// Facts checked on 6 Dec 2026 in the in-app browser against OneNS (ns.gov.sg): NSF "NS Allowance" (rank and vocation
// allowance tables, page last updated 29 Dec 2025), "Recognition of Full-Time NS Contributions" (NS HOME Awards,
// last updated 29 May 2025) and NSman "NS Pay" (Service Pay, Make-Up Pay, $1,600 base NS Pay, last updated 30 Jul 2025);
// and IRAS "NSman Relief (Self, Wife and Parent)". Examples calculated in code. Not checked, so left out: whether
// the NSF allowance is taxed, and the 2nd/3rd NS HOME milestones in detail.

registerLesson({
  id: "ns-money",

  cards: [
    {
      title: "Your NS allowance",
      body: `
        <p>As a full-time national serviceman (NSF), you get a monthly <strong>NS allowance</strong>, paid into your bank account. It has two parts:</p>
        <ul>
          <li><strong>Rank allowance</strong>: for example, starting at $715 as a Recruit or Private, $835 as a Corporal First Class, $1,055 as a Third Sergeant and $1,265 as a Second Lieutenant</li>
          <li><strong>Vocation allowance</strong>: from $75 for service and technical vocations up to $500 for vocations like Commando and Naval Diver. Infantry, Armour, Guards and seagoing vocations get $300</li>
        </ul>
        <p>So a Private in the Infantry starts at <strong>$715 + $300 = $1,015</strong> a month. You can see your payslips in the OneNS app.</p>`
    },
    {
      title: "Budgeting on an allowance",
      body: `
        <p>For many people, NS is the first time money comes in every month. It's the perfect time to build habits that last:</p>
        <ul>
          <li><strong>Save first:</strong> on pay day, move a fixed amount to a separate savings account before you spend</li>
          <li><strong>Track one month</strong> of spending. Small regular costs, like food delivery, subscriptions and phone plans, add up</li>
          <li><strong>Start an emergency fund</strong>, so a broken phone doesn't become a debt</li>
        </ul>
        <p>Saving <strong>$200 a month for 20 months</strong> gives you <strong>$4,000</strong> by the end, before any interest.</p>
        <p>Be wary of anything promising quick, guaranteed money. That's a gamble or a scam.</p>`
    },
    {
      title: "NS HOME Awards when you ORD",
      body: `
        <p>Through the <strong>NS HOME Awards</strong> (Housing, Medical and Education), national servicemen can get up to <strong>$18,500</strong> across three milestones: completing full-time NS (ORD), a mid-point, and completing operationally ready NS.</p>
        <p>At ORD, non-commanders get:</p>
        <ul>
          <li><strong>$3,000</strong> into your <strong>Post-Secondary Education Account (PSEA)</strong>, for post-secondary education under MOE's rules</li>
          <li><strong>$2,000</strong> into your <strong>CPF MediSave Account</strong>, for healthcare</li>
          <li><strong>$1,000 in LifeSG credits</strong> for everyday spending. Credits you spend are subject to income tax</li>
        </ul>
        <p>Commanders (Third Sergeant and above) get an extra $500 at each milestone. Part of the MediSave amount is paid early, during NS, to help with MediShield Life premiums.</p>`
    },
    {
      title: "Back for training: NS Pay",
      body: `
        <p>After ORD, you become an <strong>NSman</strong> and may be called back for training and other activities. <strong>NS Pay</strong> makes sure you don't lose income when you go:</p>
        <ul>
          <li><strong>Service Pay</strong>: the same as your full-time NS allowance for your rank and vocation, with a minimum of <strong>$1,600 a month</strong> (pro-rated for how long the activity lasts)</li>
          <li><strong>Make-Up Pay</strong>: the difference between your civilian income and your Service Pay</li>
        </ul>
        <p>So you're paid the <strong>higher</strong> of your civilian income or $1,600 a month. The $1,600 minimum doesn't apply to IPPT, NS FIT or mobilisation.</p>`
    },
    {
      title: "Tax relief for NSmen and families",
      body: `
        <p>IRAS gives <strong>NSman Relief</strong> automatically, so you don't need to claim it. It's based on NS done in the previous work year (1 April to 31 March):</p>
        <ul>
          <li><strong>$3,000</strong> if you did NS activities, or <strong>$1,500</strong> if you didn't</li>
          <li>Key command and staff appointment holders: $5,000, or $3,500</li>
          <li>Each parent of an NSman can get <strong>$750</strong>, and so can an NSman's wife</li>
        </ul>
        <p>A relief lowers the income you're taxed on. NS gives you a head start: an allowance to practise budgeting with, and awards to put towards your education, health and future.</p>`
    }
  ],

  quiz: [
    {
      q: "A Private in the Infantry gets a $715 rank allowance and a $300 vocation allowance. What's their monthly NS allowance?",
      options: ["$715", "$1,015", "$940", "$1,300"],
      answer: 1,
      explain: "The NS allowance is rank allowance plus vocation allowance: $715 + $300 = $1,015."
    },
    {
      q: "Which of these do non-commanders get from the NS HOME Awards at ORD?",
      options: [
        "$6,000 in cash, paid into their bank account",
        "$3,000 into their PSEA, $2,000 into MediSave and $1,000 in LifeSG credits",
        "A free laptop",
        "$18,500 into their CPF Ordinary Account"
      ],
      answer: 1,
      explain: "The first milestone splits $6,000 across education (PSEA), healthcare (MediSave) and LifeSG credits. Up to $18,500 is across all three milestones."
    },
    {
      q: "An NSman earns $4,000 a month at work and is called back for in-camp training. Roughly what are they paid for that time?",
      options: [
        "Nothing, it's unpaid",
        "Only $1,600 a month",
        "About their usual income: Service Pay plus Make-Up Pay",
        "Double their usual income"
      ],
      answer: 2,
      explain: "Make-Up Pay covers the gap between Service Pay and civilian income, so they don't lose income."
    },
    {
      q: "A full-time student with no job attends in-camp training. What's the minimum NS Pay rate?",
      options: ["$0", "$715 a month", "$1,600 a month, pro-rated", "$3,000 a month"],
      answer: 2,
      explain: "Service Pay has a minimum of $1,600 a month (base NS Pay), pro-rated for how long the activity lasts."
    },
    {
      q: "An NSman did NS activities in the last work year. What NSman Self Relief do they get (general population), and do they need to claim it?",
      options: [
        "$3,000, given automatically by IRAS",
        "$3,000, but only if they claim it",
        "$750, given automatically",
        "Nothing, NSmen don't get tax relief"
      ],
      answer: 0,
      explain: "It's $3,000 if you did NS activities in the previous work year ($1,500 if not), and IRAS grants it automatically."
    }
  ],

  mission: {
    text: "Plan a month on an NS allowance: pick a rank and vocation, add up the allowance, then decide how much to save first. Use the goal planner to see what that saving could become.",
    link: "calculators.html",
    label: "Open the calculators"
  },

  sources: [
    { title: "OneNS: NS Allowance (rank and vocation allowance)", url: "https://www.ns.gov.sg/web/profiles/nsf/impt-full-time-ns-info#ns-allowance" },
    { title: "OneNS: Recognition of Full-Time NS Contributions (NS HOME Awards)", url: "https://www.ns.gov.sg/web/profiles/nsf/recognition-of-full-time-ns-contributions" },
    { title: "OneNS: NS Pay for NSmen", url: "https://www.ns.gov.sg/web/profiles/nsman/nspay" },
    { title: "IRAS: NSman Relief (Self, Wife and Parent)", url: "https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/tax-reliefs-rebates-and-deductions/tax-reliefs/nsman-relief-(self-wife-and-parent)" }
  ]
});
