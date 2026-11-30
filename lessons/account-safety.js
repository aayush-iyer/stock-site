// ===== Level 14 · Protecting yourself: Keeping your accounts safe =====
// Facts checked against the Cyber Security Agency of Singapore (Cyber Tips), ScamShield, SPF/CSA advisories, and
// MAS (Shared Responsibility Framework from 16 Dec 2024; Money Lock).

registerLesson({
  id: "account-safety",

  cards: [
    {
      title: "Your logins are worth money",
      body: `
        <p>Your bank app, Singpass, email and social media are all keys to your money and identity. If a scammer gets in, they can drain your account, take out loans, or trick your friends.</p>
        <p>The good news: a few simple habits stop most attacks.</p>`
    },
    {
      title: "Strong passphrases",
      body: `
        <p>A <strong>passphrase</strong> is a password made from several words. Long and random is much harder to crack than short and clever.</p>
        <ul>
          <li>Use <strong>at least 12 characters</strong>, e.g. a few unrelated words joined with numbers or symbols</li>
          <li>Use a <strong>different</strong> passphrase for each important account, so one leak doesn't unlock everything</li>
          <li>A password manager can store them safely, so you only need to remember one</li>
        </ul>`
    },
    {
      title: "Turn on two-factor authentication (2FA)",
      body: `
        <p><strong>2FA</strong> means you need a second thing, like a code or an approval on your phone, as well as your password. Even if a hacker steals your password, they still can't get in without the second factor.</p>
        <p>Turn it on for your email, social media and anything else that offers it.</p>
        <p>And <strong>never share an OTP or approve a login request you didn't start</strong>. That's exactly what scammers try to trick you into.</p>`
    },
    {
      title: "Keep your phone and apps clean",
      body: `
        <ul>
          <li><strong>Update your software</strong> promptly. Updates fix security holes.</li>
          <li>Only download apps from <strong>official app stores</strong> (Google Play or the Apple App Store). Never install apps from links in messages.</li>
          <li>Add the <strong>ScamShield</strong> app and an anti-virus app.</li>
          <li>Don't click links in unexpected SMSes or emails. Go to the official app or website yourself.</li>
        </ul>`
    },
    {
      title: "Bank safety settings",
      body: `
        <ul>
          <li><strong>Transaction alerts:</strong> keep your contact details up to date and read every alert. Report anything you don't recognise to your bank right away.</li>
          <li><strong>Transaction limits:</strong> set daily limits that match what you actually spend.</li>
          <li><strong>Money Lock:</strong> lock away part of your savings so it can't be transferred out digitally, even if someone gets into your account.</li>
        </ul>
        <p>Since December 2024, Singapore's <strong>Shared Responsibility Framework</strong> gives banks and telcos clear duties against phishing scams. But you have duties too, like guarding your login details and checking your alerts.</p>`
    }
  ],

  quiz: [
    {
      q: "Which of these is the strongest password?",
      options: ["Password123", "Alex2006", "tiger-Kettle-7-lantern-Rain", "qwerty"],
      answer: 2,
      explain: "A long passphrase made of random words is far harder to crack than short or predictable passwords."
    },
    {
      q: "Why does two-factor authentication (2FA) help?",
      options: [
        "It makes your password shorter",
        "Even if someone steals your password, they still need the second factor to log in",
        "It stops all scam calls",
        "It means you never need a password"
      ],
      answer: 1,
      explain: "2FA adds a second layer. A stolen password alone isn't enough to get into your account."
    },
    {
      q: "You get a 2FA approval request on your phone, but you didn't try to log in. What should you do?",
      options: [
        "Approve it to make it go away",
        "Reject it, change your password, and contact the service if it keeps happening",
        "Ignore it forever",
        "Share the code with whoever is asking"
      ],
      answer: 1,
      explain: "An unexpected login request means someone may have your password. Reject it and secure your account."
    },
    {
      q: "Where should you download apps from?",
      options: [
        "Any link someone sends you on WhatsApp",
        "Official app stores like Google Play or the Apple App Store",
        "Pop-up ads",
        "Files shared on Telegram"
      ],
      answer: 1,
      explain: "Official app stores check for malicious apps. Apps from links can be malware that takes over your phone."
    },
    {
      q: "What does a bank's Money Lock feature do?",
      options: [
        "Locks your phone screen",
        "Sets aside part of your savings so it can't be transferred out digitally",
        "Freezes your account forever",
        "Doubles your interest rate"
      ],
      answer: 1,
      explain: "Money Lock protects a portion of your money from digital transfers, so even if your account is compromised, that money stays safe."
    }
  ],

  sources: [
    { title: "CSA: Enable 2FA and use strong passphrases", url: "https://www.csa.gov.sg/our-programmes/cybersecurity-outreach/cybersecurity-campaigns/the-unseen-enemy-campaign/enable-2fa-and-use-strong-passphrases/" },
    { title: "ScamShield: Secure your accounts", url: "https://scamshield.gov.sg/protect-your-online-accounts" },
    { title: "SPF & CSA: Advisory on safeguarding online accounts (May 2025)", url: "https://www.police.gov.sg/Media-Hub/News/2025/05/20250521_advisory_on_the_importance_of_safeguarding_online_accounts" },
    { title: "MAS: Shared Responsibility Framework from 16 December 2024", url: "https://www.mas.gov.sg/news/media-releases/2024/mas-and-imda-announce-implementation-of-shared-responsibility-framework-from-16-december-2024" },
    { title: "MAS: Countering online banking scams (Money Lock)", url: "https://www.mas.gov.sg/publications/annual-report/2024/annual-report-2023-2024/responsible-and-trusted-financial-centre/countering-online-banking-and-mas-officials-impersonation-scams" }
  ]
});