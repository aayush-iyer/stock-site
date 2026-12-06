// ===== DRAFT translation (Malay) of lessons/spotting-scams.js (cards + quiz) · NOT YET REVIEWED =====
// Machine-assisted draft written 6 Dec 2026 from the English level (facts checked against the Singapore Police Force
// Annual Scam and Cybercrime Brief 2025 and police advisories). The optional "Go deeper" card is not translated yet.
// Hidden: opens only at lesson.html?id=spotting-scams&lang=ms&draft.
// For the reviewer: ScamShield, Money Lock, Singpass and OTP are kept in English on purpose. Please replace scam-type
// names and "Add, Check, Tell" with the official Malay wording used by SPF / ScamShield if it differs.
// Numbers are copied from the English level, not recalculated.

registerLesson({
  id: "spotting-scams",
  lang: "ms",
  title: "Mengenal pasti penipuan pelaburan",

  cards: [
    {
      title: "Penipuan masalah besar di sini",
      body: `
        <p>Pada 2025, orang di Singapura kehilangan kira-kira <strong>$913 juta</strong> akibat penipuan, menurut Pasukan Polis Singapura. Jumlah itu turun daripada kira-kira $1.1 bilion pada 2024, tetapi masih sangat besar.</p>
        <p>Penipu bukan hanya menyasarkan warga emas. Golongan muda juga kerap menjadi sasaran, terutamanya melalui pekerjaan, membeli-belah dalam talian dan pelaburan.</p>`
    },
    {
      title: "Penipuan paling biasa",
      body: `
        <p>Mengikut bilangan kes, jenis penipuan teratas pada 2025 ialah:</p>
        <ul>
          <li><strong>Penipuan e-dagang:</strong> anda membayar untuk sesuatu barang, seperti tiket konsert atau kad dagangan, tetapi ia tidak pernah sampai</li>
          <li><strong>Pancingan data (phishing):</strong> mesej atau laman web palsu yang mencuri butiran log masuk atau nombor kad anda</li>
          <li><strong>Penipuan pekerjaan:</strong> "wang mudah" untuk menyukai hantaran atau membuat tugasan, tetapi anda perlu membayar dahulu</li>
          <li><strong>Penipuan pelaburan:</strong> janji pulangan tinggi yang "dijamin"</li>
          <li><strong>Penipuan menyamar sebagai pegawai pemerintah:</strong> polis, MAS atau pegawai lain yang palsu, yang mengatakan anda dalam masalah</li>
        </ul>`
    },
    {
      title: "Tanda amaran",
      body: `
        <ul>
          <li><strong>Desakan atau ketakutan:</strong> "Bertindak sekarang atau anda akan ditangkap", atau "tinggal 2 tempat sahaja"</li>
          <li><strong>Terlalu bagus untuk jadi kenyataan:</strong> pulangan besar tanpa risiko, atau wang mudah untuk tugasan ringkas</li>
          <li><strong>Meminta maklumat rahsia:</strong> OTP, Singpass atau butiran log masuk bank anda</li>
          <li><strong>Permintaan bayaran yang pelik:</strong> memindahkan wang ke "akaun selamat", membayar dengan mata wang kripto atau kad hadiah, atau membayar dahulu untuk mendapat kerja</li>
          <li><strong>Memindahkan anda ke tempat lain:</strong> ke WhatsApp atau Telegram, atau meminta anda memasang aplikasi daripada pautan</li>
        </ul>`
    },
    {
      title: "Apa yang pemerintah tidak akan sekali-kali lakukan",
      body: `
        <p>Pegawai pemerintah Singapura, termasuk polis dan MAS, <strong>tidak akan sekali-kali</strong>:</p>
        <ul>
          <li>meminta anda memindahkan atau menyerahkan wang, emas atau mata wang kripto</li>
          <li>meminta anda mendedahkan butiran log masuk bank</li>
          <li>meminta anda memasang aplikasi daripada gedung aplikasi tidak rasmi</li>
          <li>memindahkan panggilan anda kepada polis atau pegawai pemerintah lain</li>
        </ul>
        <p>Jika seseorang yang mengaku sebagai pegawai melakukan mana-mana perkara ini, itu penipuan. Letakkan telefon.</p>`
    },
    {
      title: "Tambah, Semak, Beritahu (Add, Check, Tell)",
      body: `
        <ul>
          <li><strong>TAMBAH (ADD)</strong> aplikasi ScamShield dan ciri keselamatan: pengesahan dua faktor, had transaksi, dan <strong>Money Lock</strong> bank anda untuk mengunci sebahagian simpanan anda.</li>
          <li><strong>SEMAK (CHECK)</strong> tanda-tanda penipuan melalui sumber rasmi. Hubungi <strong>Talian Bantuan ScamShield 1799</strong> (24 jam), atau tanya seseorang yang anda percayai.</li>
          <li><strong>BERITAHU (TELL)</strong> pihak berkuasa, keluarga dan kawan-kawan. Jika wang sudah keluar, hubungi bank anda <strong>dengan segera</strong>.</li>
        </ul>`
    }
  ],

  quiz: [
    {
      q: "Seseorang menelefon, mengaku dari polis, dan meminta anda memindahkan simpanan ke \"akaun selamat\" untuk siasatan. Apakah ini?",
      options: [
        "Prosedur biasa polis",
        "Penipuan: polis tidak akan sekali-kali meminta anda memindahkan wang",
        "Tidak mengapa jika mereka tahu nama anda",
        "Tidak mengapa jika nombornya kelihatan tempatan"
      ],
      answer: 1,
      explain: "Pegawai pemerintah, termasuk polis, tidak akan sekali-kali meminta anda memindahkan wang. Letakkan telefon dan hubungi 1799 untuk menyemak."
    },
    {
      q: "Yang manakah tanda biasa penipuan pekerjaan?",
      options: [
        "Temu duga rasmi dengan bahagian sumber manusia",
        "Dibayar untuk tugasan mudah, kemudian diminta membayar untuk \"membuka\" pendapatan lebih besar",
        "Kontrak pekerjaan bertulis",
        "Laman web syarikat dengan alamat fizikal"
      ],
      answer: 1,
      explain: "Kerja sebenar membayar anda. Jika anda perlu membayar untuk mendapat wang, itu penipuan."
    },
    {
      q: "Satu mesej meminta OTP bank anda untuk \"mengesahkan akaun\". Apa yang patut anda lakukan?",
      options: [
        "Hantar cepat supaya akaun tidak dibekukan",
        "Jangan sekali-kali kongsi: bank atau agensi sebenar tidak akan meminta OTP anda",
        "Kongsi hanya jika mesej itu ada logo bank",
        "Balas dan minta mereka menelefon anda"
      ],
      answer: 1,
      explain: "OTP ialah kunci akaun anda. Logo dan ID pemanggil boleh dipalsukan, jadi jangan sekali-kali kongsikannya."
    },
    {
      q: "Apakah nombor Talian Bantuan ScamShield 24 jam di Singapura?",
      options: ["999", "1799", "1800 123 4567", "995"],
      answer: 1,
      explain: "Hubungi 1799 untuk menyemak sama ada sesuatu itu penipuan. Untuk bantuan polis segera, hubungi 999."
    },
    {
      q: "Anda baru sedar anda telah memindahkan wang kepada penipu. Apakah perkara PERTAMA yang perlu dilakukan?",
      options: [
        "Tunggu beberapa hari untuk melihat jika mereka memulangkannya",
        "Hubungi bank anda dengan segera, kemudian buat laporan polis",
        "Hantar lebih banyak wang untuk \"membuka\" bayaran balik",
        "Padam perbualan dan lupakan sahaja"
      ],
      answer: 1,
      explain: "Kepantasan penting. Bank anda mungkin dapat menghentikan atau mengesan pemindahan itu. Kemudian buat laporan polis."
    }
  ],

  sources: [
    { title: "SPF: Annual Scam and Cybercrime Brief 2025", url: "https://www.police.gov.sg/-/media/SPF/Advisories/Scams/Annual-Scam-and-Cybercrime-Brief-2025.pdf" },
    { title: "SPF: Advisory on government officials impersonation scams (Jul 2026)", url: "https://www.police.gov.sg/media-hub/news/2026/07/20260719_police_advisory_on_government_officials_impersonation_scams_involving_telephone_numbers" },
    { title: "SPF & MAS: Joint advisory on impersonation scams (Money Lock)", url: "https://www.police.gov.sg/media-hub/news/2024/20241130_joint_advisory_on_rise_in_government_official_impersonation_scam" },
    { title: "ScamShield", url: "https://www.scamshield.gov.sg" }
  ]
});
