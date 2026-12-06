// ===== DRAFT translation (Malay) of lessons/budgeting.js · NOT YET REVIEWED =====
// Machine-assisted draft written 6 Dec 2026 from the English level (facts checked against CPF Board 2026 rates and the
// National Youth Council budgeting guide). Hidden: opens only at lesson.html?id=budgeting&lang=ms&draft.
// For the reviewer: please check tone (plain, friendly, for 16–25-year-olds), Singapore Malay usage, and these terms:
// CPF (kept as "CPF"), gaji bawa pulang (take-home pay), gaji kasar (gross salary), arahan tetap (standing instruction),
// belanjawan (budget). Numbers are copied from the English level, not recalculated.

registerLesson({
  id: "budgeting",
  lang: "ms",
  title: "Keperluan, kehendak dan belanjawan",

  cards: [
    {
      title: "Belanjawan ialah rancangan untuk wang anda",
      body: `
        <p>Belanjawan bermaksud anda menentukan, <strong>sebelum</strong> bulan bermula, ke mana wang anda akan pergi. Tanpanya, wang mudah habis pada perkara kecil dan tiada apa yang tinggal untuk perkara yang penting.</p>
        <p>Belanjawan bukan bermaksud tidak berbelanja langsung. Ia bermaksud berbelanja dengan tujuan, supaya anda boleh menikmati hari ini <strong>dan</strong> masih selesa esok.</p>`
    },
    {
      title: "Mulakan dengan gaji bawa pulang",
      body: `
        <p>Di Singapura, jika anda warganegara berumur 55 tahun ke bawah dan bergaji lebih daripada $750 sebulan, <strong>20% daripada gaji anda masuk ke CPF</strong> sebelum sampai ke akaun bank anda. Majikan anda menambah 17% lagi.</p>
        <p>Jadi, buat belanjawan dengan jumlah yang benar-benar masuk ke akaun anda, bukan angka dalam surat tawaran kerja.</p>
        <ul>
          <li>Gaji kasar: $3,000</li>
          <li>CPF anda (20%): −$600</li>
          <li>Gaji bawa pulang: <strong>$2,400</strong></li>
        </ul>`
    },
    {
      title: "Keperluan atau kehendak",
      body: `
        <p><strong>Keperluan</strong> ialah perkara yang sukar untuk hidup atau bekerja tanpanya: makanan, tambang ke tempat kerja, bil telefon, sewa atau kos perumahan, insurans.</p>
        <p><strong>Kehendak</strong> menjadikan hidup lebih seronok tetapi boleh dikurangkan: bubble tea, naik Grab dan bukan MRT, kasut baharu, langganan penstriman, percutian.</p>
        <p>Ujian mudah: <em>"Jika saya tidak membeli ini selama sebulan, adakah apa-apa masalah akan berlaku?"</em> Jika tidak, ia satu kehendak. Ada yang kedua-duanya: makanan ialah keperluan, tetapi makan malam $40 di luar kebanyakannya kehendak.</p>`
    },
    {
      title: "Peraturan 50/30/20",
      body: `
        <p>Satu permulaan yang mudah ialah membahagikan gaji bawa pulang kepada tiga bahagian:</p>
        <ul>
          <li><strong>50% untuk keperluan</strong></li>
          <li><strong>30% untuk kehendak</strong></li>
          <li><strong>20% untuk simpanan</strong> (dana kecemasan dahulu, kemudian matlamat dan pelaburan)</li>
        </ul>
        <p>Dengan $2,400, itu bermaksud $1,200 untuk keperluan, $720 untuk kehendak dan $480 untuk simpanan.</p>
        <p>Ia panduan, bukan undang-undang. Tinggal bersama ibu bapa? Anda mungkin boleh menyimpan lebih daripada 20%. Semak semula setiap beberapa bulan apabila hidup anda berubah.</p>`
    },
    {
      title: "Bayar diri anda dahulu",
      body: `
        <p>Tabiat paling berguna: pindahkan simpanan anda <strong>pada hari gaji</strong>, sebelum anda membelanjakan apa-apa. Banyak bank membolehkan anda membuat arahan tetap untuk memindahkan jumlah tetap secara automatik.</p>
        <p>Jika anda tunggu untuk menyimpan "apa yang tinggal" pada hujung bulan, biasanya tiada apa yang tinggal.</p>
        <p>Kemudian, catat perbelanjaan anda selama sebulan. Kebanyakan orang terkejut melihat ke mana wang mereka sebenarnya pergi.</p>`
    }
  ],

  quiz: [
    {
      q: "Anda berumur 22 tahun dan gaji kasar anda $3,000 sebulan. Lebih kurang berapa jumlah yang patut anda gunakan untuk belanjawan?",
      options: ["$3,000", "$2,400", "$3,510", "$1,500"],
      answer: 1,
      explain: "20% ($600) masuk ke CPF dahulu, jadi kira-kira $2,400 sampai ke bank anda. Sentiasa buat belanjawan dengan gaji bawa pulang."
    },
    {
      q: "Yang manakah satu kehendak, bukan keperluan?",
      options: ["Bil telefon bulanan anda", "Tambang MRT ke tempat kerja", "Naik Grab kerana malas menunggu bas", "Barang dapur untuk seminggu"],
      answer: 2,
      explain: "Pergi kerja ialah keperluan, tetapi memilih Grab dan bukan bas ialah kehendak. Pilihan yang lebih murah tetap boleh membawa anda ke sana."
    },
    {
      q: "Mengikut peraturan 50/30/20, berapa banyak daripada gaji bawa pulang $2,000 untuk simpanan?",
      options: ["$200", "$600", "$400", "$1,000"],
      answer: 2,
      explain: "20% daripada $2,000 ialah $400. Baki $1,000 (50%) untuk keperluan dan $600 (30%) untuk kehendak."
    },
    {
      q: "Apakah maksud \"bayar diri anda dahulu\"?",
      options: [
        "Beli sesuatu yang bagus untuk diri sendiri pada hari gaji",
        "Pindahkan wang ke simpanan sebaik sahaja dapat gaji, sebelum berbelanja",
        "Simpan apa sahaja yang tinggal pada hujung bulan",
        "Bayar hutang kawan dahulu sebelum bil"
      ],
      answer: 1,
      explain: "Menyimpan dahulu, sebaik-baiknya secara automatik, memastikan ia benar-benar berlaku. Menyimpan \"apa yang tinggal\" biasanya bermaksud tidak menyimpan langsung."
    },
    {
      q: "Keperluan anda mengambil 65% daripada gaji bawa pulang. Apakah langkah paling wajar?",
      options: [
        "Berhenti membuat belanjawan, ia tidak sesuai untuk anda",
        "Pinjam wang untuk kehendak anda",
        "Berhenti menyimpan sama sekali",
        "Ubah pembahagian: cari keperluan yang boleh dikurangkan dan kurangkan kehendak"
      ],
      answer: 3,
      explain: "50/30/20 ialah panduan permulaan. Jika keperluan lebih tinggi, ubah bahagian lain dan cari penjimatan, tetapi teruskan menyimpan sedikit setiap bulan."
    }
  ],

  sources: [
    { title: "CPF Board: CPF contribution rates in 2026", url: "https://www.cpf.gov.sg/member/infohub/news/news-releases/cpf-related-changes-taking-place-in-2026-what-you-need-to-know" },
    { title: "National Youth Council: How to budget based on needs vs wants", url: "https://discover.nyc.gov.sg/finlit/Life-Hacks/Money-Management/How-to-budget-based-on-needs-vs-wants" }
  ]
});
