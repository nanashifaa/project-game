/* =========================================================
   CATHEIA × ASHLEY — Kuis Ch. 03 & Mini-Puzzle Ch. 05 (ID)
   ========================================================= */
(function () {
  const QUIZ_QUESTIONS = [
    {
      prompt: 'Kalau kita lagi bahas hal super serius, kira-kira berapa lama sampai obrolannya melenceng?',
      options: [
        { text: 'Nggak pernah. Kita ini pemikir super fokus.', score: 5, reaction: '…Kita lagi membicarakan dua orang yang sama kan ya?', expr: 'annoyed' },
        { text: 'Mungkin 10 menit kalau lagi super kuat iman.', score: 12, reaction: 'Baik banget nilainya! Salut sama optimismenya.', expr: 'neutral' },
        { text: 'Kurang lebih 45 detik lalu mendadak kirim meme.', score: 18, reaction: 'Akurat secara ilmiah. Sangat respek.', expr: 'laughing' },
        { text: 'Sudah lupa topik aslinya bahkan di tengah kalimat.', score: 20, reaction: 'IYA!! Itu beneran bakat andalan kita!', expr: 'happy' }
      ]
    },
    {
      prompt: 'Aktivitas online malam hari paling realistis versi kita berdua apa nih?',
      options: [
        { text: 'Tidur tenang di jam sehat 21.30.', score: 4, reaction: 'Permisi?? Ini temannya siapa ya?!', expr: 'surprised' },
        { text: 'Kirim tiga kalimat terus menghilang dengan damai.', score: 11, reaction: 'Adil sih, energi klasik “brb”.', expr: 'neutral' },
        { text: 'Saling semangatin soal hal-hal kecil dalam hidup.', score: 18, reaction: 'Stop, itu beneran bikin aku senyum lebar banget.', expr: 'blushing' },
        { text: 'Bahas skenario khayalan aneh dengan volume penuh.', score: 20, reaction: 'Topik “kalau tiba-tiba…” nggak bakal pernah kalah.', expr: 'laughing' }
      ]
    },
    {
      prompt: 'Kalau salah satu dari kita ngirim paragraf super dramatis cuma gara-gara hal sepele:',
      options: [
        { text: 'Dibalas pakai satu jempol saja.', score: 2, reaction: 'Aku bisa langsung menghilang dari bumi detik itu juga.', expr: 'crying' },
        { text: 'Dirangkum tenang jadi tiga poin bullet.', score: 10, reaction: 'Aura HRD profesional… agak menyeramkan.', expr: 'surprised' },
        { text: 'Langsung samain energinya dan minta kronologi lengkap.', score: 20, reaction: 'Perilaku bestie puncak! Selalu tanya lore lengkapnya!', expr: 'happy' },
        { text: 'Ketawa dulu, BARU kasih dukungan moral.', score: 17, reaction: 'Jujur, setia, dan sedikit chaos. 10/10.', expr: 'laughing' }
      ]
    },
    {
      prompt: 'Kalau akhirnya kita ketemu langsung untuk pertama kalinya, 30 detik pertamanya ngapain?',
      options: [
        { text: 'Saliman sopan dan bahas cuaca hari ini.', score: 4, reaction: 'Jangan dong, itu malah kayak wawancara kerja!', expr: 'crying' },
        { text: 'Lambai canggung dari jarak dua meter.', score: 14, reaction: 'Oke tunggu… itu lumayan masuk akal sih.', expr: 'blushing' },
        { text: 'Melongo nggak percaya ternyata satunya wujud 3D.', score: 18, reaction: '“WAIT KAMU BUKAN CUMA PIKSEL?!”', expr: 'surprised' },
        { text: 'Langsung cekikikan dan foto kebanyakan.', score: 20, reaction: 'Terus langsung lupa rencana awal kita. Sempurna.', expr: 'happy' }
      ]
    },
    {
      prompt: 'Pilih deskripsi paling jujur buat pertemanan Catheia & Ashley:',
      options: [
        { text: 'Relasi jejaring profesional yang sopan.', score: 0, reaction: 'Kuis ini langsung kulempar ke laut sekarang.', expr: 'crying' },
        { text: 'Agak mengkhawatirkan tapi anehnya tetap manis.', score: 17, reaction: 'Tolong cetak kalimat itu di tote bag pastel sekarang.', expr: 'laughing' },
        { text: 'Lembut, nyaman, dan selalu bikin tenang.', score: 19, reaction: 'Oke aku beneran blushing sekarang, jangan gitu dong.', expr: 'blushing' },
        { text: 'Dua sel otak yang berbagi satu sinyal Wi-Fi chaos.', score: 20, reaction: 'DING DING DING! Kasih piala buat cewek ini!', expr: 'happy' }
      ]
    }
  ];

  const QUIZ_RESULTS = {
    stranger: {
      key: 'stranger',
      min: 0,
      max: 35,
      badge: '🧊',
      title: 'Professional Stranger',
      expr: 'crying',
      line: 'Ternyata kita tukar kartu nama sopan nih?! Ashley, kedip dua kali kalau kamu sengaja pencet jawaban lucu.',
      sub: 'Plot twist: kamu boleh banget ulang kuisnya, atau pakai gelar ini sebagai medali komedi.'
    },
    braincells: {
      key: 'braincells',
      min: 36,
      max: 60,
      badge: '🫧',
      title: 'Dua Sel Otak, Satu Pertemanan',
      expr: 'laughing',
      line: 'Satu sel otak lagi tidur, satunya lagi sibuk milih font visual novel, tapi entah gimana vibe kita tetap kompak.',
      sub: 'Logika tipis, kesetiaan tinggi. Dinamika elit bersertifikat.'
    },
    chaos: {
      key: 'chaos',
      min: 61,
      max: 84,
      badge: '✨',
      title: 'Partner Chaos',
      expr: 'surprised',
      line: 'Cukup manis buat kelihatan polos, cukup heboh buat bikin chat seru terus. Jujur, hasilnya akurat sampai bikin kaget.',
      sub: 'Tolong peringatkan dunia kalau dua orang ini akhirnya sekota.'
    },
    bestie: {
      key: 'bestie',
      min: 85,
      max: 100,
      badge: '💗',
      title: 'Certified Bestie',
      expr: 'blushing',
      line: 'Resmi, dilaminasi, dibingkai pink pastel! Makasih sudah kenal kita sedalam itu—hatiku lagi senang banget.',
      sub: 'Penghargaan tertinggi di seluruh semesta Catheia × Ashley.'
    }
  };

  function getResultForScore(score) {
    if (score >= 85) return QUIZ_RESULTS.bestie;
    if (score >= 61) return QUIZ_RESULTS.chaos;
    if (score >= 36) return QUIZ_RESULTS.braincells;
    return QUIZ_RESULTS.stranger;
  }

  let qIndex = 0;
  let totalScore = 0;
  let answeredLock = false;
  let quizOnComplete = null;

  function renderQuizQuestion() {
    const body = document.getElementById('quiz-body');
    const q = QUIZ_QUESTIONS[qIndex];
    if (!body || !q) return;
    answeredLock = false;

    const dots = QUIZ_QUESTIONS.map((_, idx) => {
      const cls = idx < qIndex ? 'is-done' : idx === qIndex ? 'is-active' : '';
      return `<span class="quiz-dot ${cls}"></span>`;
    }).join('');

    body.innerHTML = `
      <div class="quiz-progress-row">
        <span class="quiz-counter">Pertanyaan ${qIndex + 1} dari ${QUIZ_QUESTIONS.length}</span>
        <div class="quiz-dots">${dots}</div>
      </div>
      <div class="quiz-reaction-strip" id="quiz-reaction">
        <img class="quiz-mini-avatar" src="assets/characters/catheia/happy.png" alt="Catheia" />
        <p class="quiz-reaction-text">Pilih jawaban paling jujur! Nggak ada tekanan kok… (dikit doang.)</p>
      </div>
      <h3 class="quiz-question">${q.prompt}</h3>
      <div class="quiz-options">
        ${q.options.map((opt, idx) => `
          <button type="button" class="quiz-option-btn" data-opt-idx="${idx}">
            <span class="quiz-opt-letter">${String.fromCharCode(65 + idx)}</span>
            <span class="quiz-opt-text">${opt.text}</span>
          </button>
        `).join('')}
      </div>
    `;

    body.querySelectorAll('.quiz-option-btn').forEach((btn) => {
      btn.addEventListener('mouseenter', () => window.VNGame.sfx('hover'));
      btn.addEventListener('click', () => handleQuizAnswer(Number(btn.dataset.optIdx), btn));
    });
  }

  function handleQuizAnswer(optIdx, clickedBtn) {
    if (answeredLock) return;
    answeredLock = true;
    const q = QUIZ_QUESTIONS[qIndex];
    const opt = q.options[optIdx];
    totalScore += opt.score;

    const body = document.getElementById('quiz-body');
    body.querySelectorAll('.quiz-option-btn').forEach((b) => {
      b.disabled = true;
      if (b === clickedBtn) b.classList.add('is-selected');
    });

    const reaction = document.getElementById('quiz-reaction');
    if (reaction) {
      reaction.classList.add('is-reacting');
      const avatar = reaction.querySelector('.quiz-mini-avatar');
      const text = reaction.querySelector('.quiz-reaction-text');
      if (avatar) avatar.src = `assets/characters/catheia/${opt.expr}.png`;
      if (text) text.textContent = opt.reaction;
    }

    window.VNGame.sfx(opt.score >= 15 ? 'correct' : opt.score >= 10 ? 'choice' : 'wrong');

    window.setTimeout(() => {
      qIndex += 1;
      if (qIndex < QUIZ_QUESTIONS.length) {
        renderQuizQuestion();
      } else {
        renderQuizResult();
      }
    }, 1050);
  }

  function renderQuizResult() {
    const body = document.getElementById('quiz-body');
    if (!body) return;
    const result = getResultForScore(totalScore);
    const state = window.VNGame.getState();
    state.quizLastScore = totalScore;
    state.quizResultKey = result.key;
    if (state.quizBestScore === null || totalScore > state.quizBestScore) {
      state.quizBestScore = totalScore;
    }
    window.VNGame.save();
    window.VNGame.unlockBadge('quiz_survivor');
    window.VNGame.sfx('sparkle');

    body.innerHTML = `
      <div class="quiz-result-card">
        <div class="quiz-result-pill">${result.badge} Hasil Kecocokan</div>
        <div class="quiz-result-visual">
          <img class="quiz-result-sprite" src="assets/characters/catheia/${result.expr}.png" alt="Reaksi Catheia" />
          <div class="quiz-score-ring">
            <span class="quiz-score-num">${totalScore}</span>
            <small>/ 100</small>
          </div>
        </div>
        <h3 class="quiz-result-title">${result.title}</h3>
        <p class="quiz-result-line">“${result.line}”</p>
        <p class="quiz-result-sub">${result.sub}</p>
        <div class="quiz-result-actions">
          <button type="button" class="btn btn-secondary" id="quiz-retry-btn">↻ Ulangi Kuis</button>
          <button type="button" class="btn btn-primary" id="quiz-continue-btn">Lanjut Cerita ▸</button>
        </div>
      </div>
    `;

    document.getElementById('quiz-retry-btn').addEventListener('click', () => {
      window.VNGame.sfx('click');
      startQuiz(quizOnComplete);
    });
    document.getElementById('quiz-continue-btn').addEventListener('click', () => {
      window.VNGame.sfx('choice');
      if (typeof quizOnComplete === 'function') quizOnComplete(result, totalScore);
    });
  }

  function startQuiz(onComplete) {
    qIndex = 0;
    totalScore = 0;
    answeredLock = false;
    quizOnComplete = onComplete;
    renderQuizQuestion();
  }

  /* =========================================================
     Mini-Puzzle Chapter 05: Segel Hati (Cocokkan 4 Pasangan)
     ========================================================= */
  const PUZZLE_ITEMS = [
    { key: 'ribbon', icon: '🎀', label: 'Pita Pink' },
    { key: 'boba', icon: '🧋', label: 'Es Minuman' },
    { key: 'phones', icon: '🎧', label: 'Playlist' },
    { key: 'heart', icon: '💗', label: 'Hati Bestie' }
  ];

  let deck = [];
  let flipped = [];
  let matchedCount = 0;
  let moves = 0;
  let lockBoard = false;
  let puzzleDoneCb = null;

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function renderPuzzleBoard() {
    const grid = document.getElementById('puzzle-grid');
    const stats = document.getElementById('puzzle-stats');
    if (!grid) return;

    if (stats) {
      stats.textContent = `Pasangan cocok: ${matchedCount} / ${PUZZLE_ITEMS.length}  ·  Langkah: ${moves}`;
    }

    grid.innerHTML = deck.map((card, idx) => `
      <button type="button" class="puzzle-card ${card.matched ? 'is-matched is-flipped' : ''}" data-idx="${idx}" aria-label="Kartu segel memori ${idx + 1}">
        <span class="puzzle-card-inner">
          <span class="puzzle-face puzzle-back">✦</span>
          <span class="puzzle-face puzzle-front">
            <span class="puzzle-emoji">${card.icon}</span>
            <small>${card.label}</small>
          </span>
        </span>
      </button>
    `).join('');

    grid.querySelectorAll('.puzzle-card').forEach((btn) => {
      btn.addEventListener('click', () => onCardClick(Number(btn.dataset.idx), btn));
    });
  }

  function onCardClick(idx, el) {
    if (lockBoard) return;
    const card = deck[idx];
    if (!card || card.matched || flipped.some((f) => f.idx === idx)) return;

    window.VNGame.sfx('click');
    el.classList.add('is-flipped');
    flipped.push({ idx, card, el });

    if (flipped.length < 2) return;
    moves += 1;
    lockBoard = true;

    const [a, b] = flipped;
    const stats = document.getElementById('puzzle-stats');

    if (a.card.key === b.card.key) {
      a.card.matched = true;
      b.card.matched = true;
      a.el.classList.add('is-matched');
      b.el.classList.add('is-matched');
      matchedCount += 1;
      flipped = [];
      lockBoard = false;
      window.VNGame.sfx('correct');

      if (stats) {
        stats.textContent = `Pasangan cocok: ${matchedCount} / ${PUZZLE_ITEMS.length}  ·  Langkah: ${moves}`;
      }

      if (matchedCount === PUZZLE_ITEMS.length) {
        const state = window.VNGame.getState();
        if (!state.puzzleSolved) {
          state.puzzleSolved = true;
          window.VNGame.addXP(60, 'Berhasil membuka segel CG');
        }
        window.VNGame.unlockBadge('puzzle_whiz');
        window.VNGame.sfx('sparkle');
        window.setTimeout(() => {
          if (typeof puzzleDoneCb === 'function') puzzleDoneCb();
        }, 720);
      }
    } else {
      window.VNGame.sfx('wrong');
      if (stats) {
        stats.textContent = `Pasangan cocok: ${matchedCount} / ${PUZZLE_ITEMS.length}  ·  Langkah: ${moves}`;
      }
      window.setTimeout(() => {
        a.el.classList.remove('is-flipped');
        b.el.classList.remove('is-flipped');
        flipped = [];
        lockBoard = false;
      }, 650);
    }
  }

  function startPuzzle(onComplete) {
    puzzleDoneCb = onComplete;
    deck = shuffle([...PUZZLE_ITEMS, ...PUZZLE_ITEMS].map((item) => ({ ...item, matched: false })));
    flipped = [];
    matchedCount = 0;
    moves = 0;
    lockBoard = false;
    renderPuzzleBoard();
  }

  window.VNQuiz = {
    QUIZ_QUESTIONS,
    QUIZ_RESULTS,
    getResultForScore,
    startQuiz,
    startPuzzle
  };
})();
