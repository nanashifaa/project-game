/* =========================================================
   CATHEIA × ASHLEY — Naskah Cerita 6 Chapter (Bahasa Indonesia)
   ---------------------------------------------------------
   Pemetaan visual karakter (sudah diperbaiki):
   - Catheia : Kanan · Baju putih · Rambut cokelat · Tanpa kacamata
   - Ashley  : Kiri  · Baju biru  · Rambut gelap   · Kacamata bulat
   ========================================================= */
(function () {
  const NODES = {
    /* =====================================================
       CHAPTER 01 — UNDANGAN YANG TAK TERDUGA
       ===================================================== */
    ch1_01: {
      chapter: 1,
      bg: 'assets/backgrounds/ch1-bedroom.png',
      speaker: 'narrator',
      catheia: 'hide',
      ashley: 'hide',
      text: 'Malam itu terasa tenang sekali—agak mencurigakan, sebenarnya. Kamu lagi santai saja menjalani hari, sampai tiba-tiba muncul amplop pastel bercahaya di layarmu.',
      next: 'ch1_02'
    },
    ch1_02: {
      chapter: 1,
      speaker: 'narrator',
      catheia: 'hide',
      ashley: 'neutral',
      text: 'Ada segel lilin berbentuk hati. Di belakangnya tertulis dengan gaya agak dramatis: “KHUSUS ASHLEY. TANPA PENGEMBALIAN. BERPOTENSI MENGANDUNG CHAOS.”',
      next: 'ch1_03'
    },
    ch1_03: {
      chapter: 1,
      speaker: 'ashley',
      catheia: 'hide',
      ashley: 'surprised',
      action: 'bounce',
      sfx: 'sparkle',
      text: '…Tunggu dulu. Ini spam, misi rahasia, atau Catheia begadang kejauhan lagi?',
      next: 'ch1_04'
    },
    ch1_04: {
      chapter: 1,
      speaker: 'catheia',
      catheia: 'happy',
      ashley: 'surprised',
      action: 'bounce',
      sfx: 'choice',
      text: 'KEJUTAN!! Selamat datang di visual novel kecil milikmu sendiri, Ashley! Tolong tepuk tangan yang sopan selagi aku tarik napas dulu.',
      next: 'ch1_05'
    },
    ch1_05: {
      chapter: 1,
      speaker: 'catheia',
      catheia: 'blushing',
      ashley: 'neutral',
      text: 'Sebelum kamu nanya—iya, aku beneran bikin satu website utuh cuma daripada chat biasa “hai bestie”. Nggak, aku emang nggak bisa bersikap santai soal pertemanan.',
      choices: [
        {
          label: 'Hah… kamu beneran bikin SEMUA ini buat aku?! 🥺',
          flag: 'ch1_reaction',
          value: 'soft',
          xp: 20,
          next: 'ch1_choice_soft'
        },
        {
          label: 'Mencurigakan. Kamu habis merusak apa kali ini, Catheia?',
          flag: 'ch1_reaction',
          value: 'suspicious',
          xp: 25,
          badge: 'plot_twist',
          next: 'ch1_choice_suspicious'
        }
      ]
    },
    ch1_choice_soft: {
      chapter: 1,
      speaker: 'catheia',
      catheia: 'blushing',
      ashley: 'happy',
      action: 'blush',
      text: 'Jangan lihat aku kayak gitu dong, nanti aku ngumpet di bawah kotak dialog!! Iya beneran, karena entah gimana kamu jadi salah satu sudut internet favoritku.',
      next: 'ch1_06'
    },
    ch1_choice_suspicious: {
      chapter: 1,
      speaker: 'catheia',
      catheia: 'crying',
      ashley: 'laughing',
      action: 'shake',
      text: 'PERMISI?! Aku curahkan keringat, drama, dan sekitar 47 gradasi pink pastel buat ini, malah dituduh kriminal?! (Oke sih, CSS-nya sempat rusak dua kali, tapi nggak ada hubungannya.)',
      next: 'ch1_06'
    },
    ch1_06: {
      chapter: 1,
      speaker: 'ashley',
      catheia: 'happy',
      ashley: 'laughing',
      action: 'bounce',
      text: 'Oke deh, oke. Aku ngaku—ini lucu banget keterlaluan. Jadi petualangan macam apa nih yang mau kita jalanin?',
      next: 'ch1_07'
    },
    ch1_07: {
      chapter: 1,
      speaker: 'catheia',
      catheia: 'laughing',
      ashley: 'happy',
      text: 'Enam chapter kecil! Obrolan random, kuis yang sangat ilmiah (diragukan), playlist rahasia, satu gambar spesial, dan ending paling nggak profesional sepanjang sejarah.',
      next: 'ch1_08'
    },
    ch1_08: {
      chapter: 1,
      speaker: 'catheia',
      catheia: 'happy',
      ashley: 'happy',
      text: 'Ambil camilan, benerin kacamatamu, terus lanjut klik ya. Chapter 02 resmi terbuka buat kamu, pemain nomor satu ♡',
      next: '__COMPLETE_CHAPTER__'
    },

    /* =====================================================
       CHAPTER 02 — HARI RANDOM SEPERTI BIASA
       ===================================================== */
    ch2_01: {
      chapter: 2,
      bg: 'assets/backgrounds/ch2-cafe-desk.svg',
      speaker: 'narrator',
      catheia: 'neutral',
      ashley: 'neutral',
      text: 'Ganti adegan: sebuah kafe pastel imajiner di mana waktu berhenti sejenak, dan dua bestie online akhirnya bisa pura-pura duduk satu meja.',
      next: 'ch2_02'
    },
    ch2_02: {
      chapter: 2,
      speaker: 'catheia',
      catheia: 'surprised',
      ashley: 'neutral',
      action: 'bounce',
      text: 'Ashley. Darurat mendesak. Berhenti dulu semua kegiatanmu.',
      next: 'ch2_03'
    },
    ch2_03: {
      chapter: 2,
      speaker: 'ashley',
      catheia: 'surprised',
      ashley: 'surprised',
      text: 'Waduh—kenapa lagi nih?! Ada kejadian besar hari ini?!',
      next: 'ch2_04'
    },
    ch2_04: {
      chapter: 2,
      speaker: 'catheia',
      catheia: 'laughing',
      ashley: 'annoyed',
      text: 'Aku habis 20 menit milih antara “pink stroberi” sama “blush rose”. Terus lupa minum air putih.',
      choices: [
        {
          label: 'Laptopmu kusita. Minum air putih dulu sekarang.',
          flag: 'ch2_vibe',
          value: 'mom_friend',
          xp: 15,
          next: 'ch2_c1_mom'
        },
        {
          label: 'Tunggu dulu, tunjukin dua-duanya. Ini urusan serius.',
          flag: 'ch2_vibe',
          value: 'enabler',
          xp: 20,
          next: 'ch2_c1_enable'
        },
        {
          label: 'Sudah kuduga ini bukan darurat beneran…',
          flag: 'ch2_vibe',
          value: 'deadpan',
          xp: 15,
          next: 'ch2_c1_deadpan'
        }
      ]
    },
    ch2_c1_mom: {
      chapter: 2,
      speaker: 'catheia',
      catheia: 'blushing',
      ashley: 'annoyed',
      text: 'Siap bu… langsung minum dengan patuh. Makasih sudah menjaga nyawaku dari kejauhan.',
      next: 'ch2_05'
    },
    ch2_c1_enable: {
      chapter: 2,
      speaker: 'catheia',
      catheia: 'happy',
      ashley: 'happy',
      action: 'bounce',
      text: 'AKHIRNYA ada yang paham seni!! Inilah alasan kita berbagi satu sel otak yang sama.',
      next: 'ch2_05'
    },
    ch2_c1_deadpan: {
      chapter: 2,
      speaker: 'catheia',
      catheia: 'crying',
      ashley: 'laughing',
      action: 'shake',
      text: 'Estetika itu DARURAT, Ashley!! Jiwa dramatisku merasa sangat tidak didengarkan hari ini!',
      next: 'ch2_05'
    },
    ch2_05: {
      chapter: 2,
      speaker: 'narrator',
      catheia: 'happy',
      ashley: 'happy',
      text: 'Dan seperti semua chat asli kalian berdua, satu topik sepele pelan-pelan berubah jadi film dokumenter panjang.',
      next: 'ch2_06'
    },
    ch2_06: {
      chapter: 2,
      speaker: 'ashley',
      catheia: 'happy',
      ashley: 'neutral',
      text: 'Lucu juga ya, padahal kita belum pernah ketemu langsung, tapi ngobrol sama kamu rasanya kayak beneran nongkrong di seberang meja ini.',
      next: 'ch2_07'
    },
    ch2_07: {
      chapter: 2,
      speaker: 'catheia',
      catheia: 'blushing',
      ashley: 'happy',
      action: 'blush',
      text: 'WHOA—serangan kalimat manis ilegal terdeteksi!! Kasih aba-aba dulu dong sebelum ngomong sehangat itu!',
      next: 'ch2_08'
    },
    ch2_08: {
      chapter: 2,
      speaker: 'catheia',
      catheia: 'happy',
      ashley: 'happy',
      text: 'Oke deh, gimana caranya kita merayakan satu hari random lagi bareng-bareng?',
      choices: [
        {
          label: 'Pesan es susu stroberi imajiner terus lanjut yapping.',
          flag: 'ch2_plan',
          value: 'latte',
          xp: 15,
          next: 'ch2_c2_latte'
        },
        {
          label: 'Bikin rencana ambisius yang nanti beneran kita wujudkan.',
          flag: 'ch2_plan',
          value: 'plans',
          xp: 20,
          next: 'ch2_c2_plans'
        }
      ]
    },
    ch2_c2_latte: {
      chapter: 2,
      speaker: 'ashley',
      catheia: 'laughing',
      ashley: 'happy',
      text: 'Ekstra manis, nol stres, dan minimal tiga jam penuh side quest yang sama sekali nggak jelas.',
      next: 'ch2_09'
    },
    ch2_c2_plans: {
      chapter: 2,
      speaker: 'catheia',
      catheia: 'happy',
      ashley: 'blushing',
      text: 'Deal! Suatu hari nanti kafe piksel ini bakal kita tukar jadi meja beneran, minuman beneran, dan tanpa lag Wi-Fi.',
      next: 'ch2_09'
    },
    ch2_09: {
      chapter: 2,
      speaker: 'catheia',
      catheia: 'surprised',
      ashley: 'neutral',
      text: 'Oh iya—sebelum aku izinkan kamu dengerin playlist-nya, aku perlu menguji dulu sertifikat persahabatanmu. Silakan naik ke panggung kuis!',
      next: '__COMPLETE_CHAPTER__'
    },

    /* =====================================================
       CHAPTER 03 — TES KECOCOKAN BESTIE
       ===================================================== */
    ch3_01: {
      chapter: 3,
      bg: 'assets/backgrounds/ch3-quiz-stage.svg',
      speaker: 'narrator',
      catheia: 'happy',
      ashley: 'neutral',
      text: 'Lampu sorot menyala lembut di atas panggung acara kuis buatan sendiri. Bendera bintang kecil bergoyang pelan di atas.',
      next: 'ch3_02'
    },
    ch3_02: {
      chapter: 3,
      speaker: 'catheia',
      catheia: 'laughing',
      ashley: 'surprised',
      action: 'bounce',
      text: 'Hadirin dan para bestie sekalian, selamat datang di acara yang 100% diragukan keilmiahannya… TES KECOCOKAN BESTIE!',
      next: 'ch3_03'
    },
    ch3_03: {
      chapter: 3,
      speaker: 'ashley',
      catheia: 'happy',
      ashley: 'annoyed',
      text: 'Kenapa aku merasa pilihannya cuma dua: dapat bintang emas atau kena roasting kualitas HD?',
      next: 'ch3_04'
    },
    ch3_04: {
      chapter: 3,
      speaker: 'catheia',
      catheia: 'blushing',
      ashley: 'laughing',
      text: 'Lima pertanyaan saja. Jawab jujur (atau pilih jawaban paling chaos, aku hargai keduanya). Semangat, Ashley!',
      next: '__QUIZ__'
    },
    ch3_after_stranger: {
      chapter: 3,
      speaker: 'catheia',
      catheia: 'crying',
      ashley: 'laughing',
      action: 'shake',
      text: '“Professional Stranger”?! Nilai ini bakal kubingkai terus kutagih ganti rugi batin. (Bercanda kok, aku tahu kamu klik itu demi komedi.)',
      next: 'ch3_end'
    },
    ch3_after_braincells: {
      chapter: 3,
      speaker: 'catheia',
      catheia: 'laughing',
      ashley: 'happy',
      action: 'bounce',
      text: '“Dua Sel Otak, Satu Pertemanan” jujur cocok banget jadi moto resmi kita. Hidup ketawa tanpa konteks!',
      next: 'ch3_end'
    },
    ch3_after_chaos: {
      chapter: 3,
      speaker: 'catheia',
      catheia: 'surprised',
      ashley: 'laughing',
      action: 'bounce',
      text: '“Partner Chaos”! Nah, ini baru menjelaskan semua obrolan kita selama ini. Dunia beruntung kita masih online dulu.',
      next: 'ch3_end'
    },
    ch3_after_bestie: {
      chapter: 3,
      speaker: 'catheia',
      catheia: 'blushing',
      ashley: 'blushing',
      action: 'blush',
      text: '“Certified Bestie”!! Aku lagi lempar konfeti di dalam kepalaku sendiri sekarang. Ambil tisu dulu sebelum aku keburu terharu!',
      next: 'ch3_end'
    },
    ch3_end: {
      chapter: 3,
      speaker: 'catheia',
      catheia: 'happy',
      ashley: 'happy',
      text: 'Kamu resmi selamat dari kuis! Pasang headphone-mu ya—chapter berikutnya sedikit lebih tenang dan langsung dari hati.',
      next: '__COMPLETE_CHAPTER__'
    },

    /* =====================================================
       CHAPTER 04 — LAGU YANG MENGINGATKANKU PADAMU
       ===================================================== */
    ch4_01: {
      chapter: 4,
      bg: 'assets/backgrounds/ch4-dusk-window.png',
      speaker: 'narrator',
      catheia: 'neutral',
      ashley: 'neutral',
      text: 'Suasana ruangan berubah menjadi senja keemasan dan langit lavender. Lampu-lampu kecil menyala di sekitar headphone pink yang manis.',
      next: 'ch4_02'
    },
    ch4_02: {
      chapter: 4,
      speaker: 'catheia',
      catheia: 'happy',
      ashley: 'happy',
      text: 'Oke, mode chaos di-pause dua detik… tiap dengar beberapa lagu tertentu, otakku langsung bilang “eh, Ashley pasti ngerti vibe ini deh.”',
      next: 'ch4_03'
    },
    ch4_03: {
      chapter: 4,
      speaker: 'ashley',
      catheia: 'blushing',
      ashley: 'blushing',
      action: 'blush',
      text: 'Serius… kamu beneran bikinin playlist?',
      next: 'ch4_04'
    },
    ch4_04: {
      chapter: 4,
      speaker: 'catheia',
      catheia: 'blushing',
      ashley: 'happy',
      text: 'Judulnya “ode to girlhood.” — lembut, dreamy, sedikit nostalgia, dan penuh percikan kecil yang terasa kayak pertemanan kita. Klik di bawah kapan pun kamu mau buka di Spotify!',
      next: '__MUSIC__'
    },
    ch4_after_music: {
      chapter: 4,
      speaker: 'catheia',
      catheia: 'happy',
      ashley: 'happy',
      text: 'Santai aja—simpan dulu, putar pas malam, atau nilai selera musikku pelan-pelan. Siap menuju chapter CG rahasia?',
      next: '__COMPLETE_CHAPTER__'
    },

    /* =====================================================
       CHAPTER 05 — SATU GAMBAR, SERIBU KATA
       ===================================================== */
    ch5_01: {
      chapter: 5,
      bg: 'assets/backgrounds/ch5-cg-bg.png',
      speaker: 'narrator',
      catheia: 'happy',
      ashley: 'neutral',
      text: 'Kelopak bunga sakura melayang pelan di sekitar paviliun taman yang dreamy. Sebuah segel pita bercahaya melindungi ilustrasi spesial di dalamnya.',
      next: 'ch5_02'
    },
    ch5_02: {
      chapter: 5,
      speaker: 'catheia',
      catheia: 'laughing',
      ashley: 'surprised',
      text: 'Eits—kamu kira aku bakal langsung ngasih CG spesial secara gratis? Cocokkan empat pasangan charm pertemanan dulu buat buka tirainya!',
      next: '__PUZZLE__'
    },
    ch5_after_puzzle: {
      chapter: 5,
      speaker: 'catheia',
      catheia: 'blushing',
      ashley: 'happy',
      sfx: 'sparkle',
      text: 'Mantap banget, Jago Puzzle!! Tarik napas pelan… ini dia momen visual novel spesial kita berdua.',
      next: '__CG__'
    },
    ch5_after_cg: {
      chapter: 5,
      speaker: 'ashley',
      catheia: 'happy',
      ashley: 'blushing',
      action: 'blush',
      text: '…Aku beneran lagi senyum-senyum sendiri di depan layar sekarang. Hadiah ini lembut banget sih.',
      next: 'ch5_end'
    },
    ch5_end: {
      chapter: 5,
      speaker: 'catheia',
      catheia: 'laughing',
      ashley: 'happy',
      text: 'Bagus! Soalnya masih ada SATU chapter terakhir—dan aku janji ini bakal sangat, sangat tidak profesional.',
      next: '__COMPLETE_CHAPTER__'
    },

    /* =====================================================
       CHAPTER 06 — ENDING PALING TIDAK PROFESIONAL
       ===================================================== */
    ch6_01: {
      chapter: 6,
      bg: 'assets/backgrounds/ch6-party.png',
      speaker: 'narrator',
      catheia: 'happy',
      ashley: 'happy',
      text: 'Balon-balon pastel melayang pelan ke langit-langit. Entah gimana, glitter sudah berserakan di mana-mana.',
      next: 'ch6_02'
    },
    ch6_02: {
      chapter: 6,
      speaker: 'catheia',
      catheia: 'surprised',
      ashley: 'neutral',
      action: 'bounce',
      text: 'Oke jadi… harusnya ini adalah ending anime emosional di mana musik biola memuncak dan kelopak bunga berterbangan slow motion—',
      next: 'ch6_03'
    },
    ch6_03: {
      chapter: 6,
      speaker: 'catheia',
      catheia: 'crying',
      ashley: 'laughing',
      action: 'shake',
      text: '—dan aku beneran lupa gimana cara nulis penutup dramatis tanpa ketawa canggung sendiri!! Anggap aja aku baru bilang kalimat super puitis ya!',
      next: 'ch6_04'
    },
    ch6_04: {
      chapter: 6,
      speaker: 'ashley',
      catheia: 'blushing',
      ashley: 'laughing',
      action: 'bounce',
      text: 'Jujur, itu justru ending paling “kamu banget” yang bisa dibayangkan. Nilainya 11 dari 10 bintang.',
      next: 'ch6_05'
    },
    ch6_05: {
      chapter: 6,
      speaker: 'catheia',
      catheia: 'happy',
      ashley: 'happy',
      sfx: 'sparkle',
      text: 'Syukurlah. Sebelum kredit penutup lewat, aku masih nyimpen satu kado terakhir di sini. Ayo—ketuk sampai kebuka, Ashley ♡',
      next: '__GIFT__'
    }
  };

  window.VNStory = {
    NODES,
    getNode: (id) => NODES[id] || null
  };
})();
