// ===== Level 5 · Money basics: Reading your payslip =====
// Facts checked against MOM (itemised payslips) and CPF Board (2026 contribution rates and Ordinary Wage ceiling).

registerLesson({
  id: "payslip",

  cards: [
    {
      title: "Your payslip is your proof of pay",
      body: `
        <p>If you're covered by Singapore's Employment Act, your employer <strong>must</strong> give you an <strong>itemised payslip</strong>, together with your pay or within <strong>3 working days</strong> of paying you. It can be on paper or digital.</p>
        <p>Keep your payslips. You'll need them for loans and renting a flat, and they help if there's ever a dispute about your pay.</p>`
    },
    {
      title: "What's on it",
      body: `
        <ul>
          <li><strong>Basic salary</strong> and the pay period it covers</li>
          <li><strong>Allowances</strong>, e.g. a fixed transport allowance</li>
          <li><strong>Additional payments</strong>, e.g. bonuses, or pay for working on a rest day or public holiday</li>
          <li><strong>Overtime</strong> hours and overtime pay, if you have any</li>
          <li><strong>Deductions</strong>, e.g. your CPF contribution or no-pay leave</li>
          <li><strong>Net salary</strong>: what actually goes into your bank</li>
        </ul>`
    },
    {
      title: "From gross to net pay",
      body: `
        <p><strong>Gross pay</strong> is everything you earned. <strong>Net pay</strong> is what's left after deductions. For a citizen aged 55 or below, the biggest deduction is usually <strong>your 20% CPF</strong>.</p>
        <ul>
          <li>Basic salary $3,500 + transport allowance $200 = gross <strong>$3,700</strong></li>
          <li>Your CPF (20%): −$740</li>
          <li>Net pay: <strong>$2,960</strong></li>
        </ul>
        <p>Your employer's 17% CPF is paid <strong>on top</strong>, so it usually won't appear as a deduction. You'll see it in your CPF account, not your bank.</p>`
    },
    {
      title: "Other things you might see",
      body: `
        <ul>
          <li><strong>A small community fund deduction</strong>, such as CDAC, MBMF, SINDA or ECF, of a few dollars a month. It's voluntary and you can opt out.</li>
          <li><strong>CPF ceiling:</strong> in 2026, CPF is only charged on the first <strong>$8,000</strong> of your monthly ordinary wage. Earn more and your monthly CPF stops growing.</li>
          <li><strong>No income tax line:</strong> in Singapore, income tax is usually <strong>not</strong> taken from your monthly pay. You file and pay it yourself to IRAS each year, so set some aside if you earn enough to pay tax.</li>
        </ul>`
    },
    {
      title: "Check it every month",
      body: `
        <p>It takes two minutes:</p>
        <ul>
          <li>Does the basic salary match your contract?</li>
          <li>Are your overtime and allowances all there?</li>
          <li>Do the deductions make sense?</li>
          <li>Log in to the CPF app once in a while and check that both your share and your employer's share actually arrived.</li>
        </ul>
        <p>Mistakes happen. If something looks wrong, ask HR early, while it's easy to fix.</p>`
    }
  ],

  quiz: [
    {
      q: "Your basic salary is $3,000 and you get a $100 transport allowance. You're 22 and a Singapore citizen. Roughly what's your net pay?",
      options: ["$3,100", "$2,480", "$2,400", "$1,953"],
      answer: 1,
      explain: "Gross = $3,000 + $100 = $3,100. Your CPF is 20% of that = $620. Net = $3,100 − $620 = $2,480."
    },
    {
      q: "What does \"net salary\" on your payslip mean?",
      options: [
        "Your salary before any deductions",
        "Your salary plus your employer's CPF",
        "The amount actually paid into your bank after deductions",
        "Your yearly salary"
      ],
      answer: 2,
      explain: "Net salary is what's left after deductions like your CPF. It's the amount that reaches your bank account."
    },
    {
      q: "Why doesn't your employer's 17% CPF show up as a deduction from your pay?",
      options: [
        "Because employers don't have to pay CPF",
        "Because it's paid on top of your salary, straight into your CPF account",
        "Because it's included in your income tax",
        "Because it's only paid once a year"
      ],
      answer: 1,
      explain: "The employer's share is an extra cost to your employer, paid into your CPF on top of your salary. You can check it arrived in the CPF app."
    },
    {
      q: "When must your employer give you your itemised payslip?",
      options: [
        "Only when you ask for one",
        "Once a year",
        "With your pay, or within 3 working days of paying you",
        "Only when you leave the company"
      ],
      answer: 2,
      explain: "For employees covered by the Employment Act, payslips must come with the pay or within 3 working days of payment."
    },
    {
      q: "You notice your overtime is missing from this month's payslip. What should you do?",
      options: [
        "Ignore it, it'll probably fix itself",
        "Ask HR about it early, with your timesheet if you have one",
        "Stop working overtime without telling anyone",
        "Wait until you resign to bring it up"
      ],
      answer: 1,
      explain: "Mistakes are easiest to fix early. Checking your payslip every month and raising issues quickly protects your pay."
    }
  ],

  sources: [
    { title: "MOM: Itemised payslips", url: "https://www.mom.gov.sg/employment-practices/salary/itemised-payslips" },
    { title: "CPF Board: CPF contribution rates in 2026", url: "https://www.cpf.gov.sg/member/infohub/news/news-releases/cpf-related-changes-taking-place-in-2026-what-you-need-to-know" },
    { title: "CPF Board: What is the Ordinary Wage ceiling?", url: "https://www.cpf.gov.sg/service/article/what-is-the-ordinary-wage-ow-ceiling" }
  ]
});