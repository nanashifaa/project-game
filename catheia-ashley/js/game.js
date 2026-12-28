/* =========================================================
   CATHEIA × ASHLEY — Status Game, Lencana, XP & Audio SFX
   ========================================================= */
(function () {
  const CHAPTERS = [
    {
      id: 1,
      num: '01',
      title: 'Undangan yang Tak Terduga',
      shortTitle: 'Undangan',
      subtitle: 'Sebuah amplop misterius muncul tiba-tiba.',
      bg: 'assets/backgrounds/ch1-bedroom.png',
      icon: '💌',
      xpReward: 50,
      startNode: 'ch1_01'
    },
    {
      id: 2,
      num: '02',
      title: 'Hari Random Seperti Biasa',
      shortTitle: 'Hari Random',
      subtitle: 'Dua bestie online yang sama sekali nggak produktif.',
      bg: 'assets/backgrounds/ch2-cafe-desk.svg',
      icon: '🧋',
      xpReward: 80,
      startNode: 'ch2_01'
    },
    {
      id: 3,
      num: '03',
      title: 'Tes Kecocokan Bestie',
      shortTitle: 'Kuis Bestie',
      subtitle: 'Lima pertanyaan persahabatan yang sangat ilmiah.',
      bg: 'assets/backgrounds/ch3-quiz-stage.svg',
      icon: '📝',
      xpReward: 100,
      startNode: 'ch3_01'
    },
    {
      id: 4,
      num: '04',
      title: 'Lagu yang Mengingatkanku Padamu',
      shortTitle: 'ode to girlhood.',
      subtitle: 'Dengarkan soundtrack kecil yang kusiapkan.',
      bg: 'assets/backgrounds/ch4-dusk-window.png',
      icon: '🎧',
      xpReward: 70,
      startNode: 'ch4_01'
    },
    {
      id: 5,
      num: '05',
      title: 'Satu Gambar, Seribu Kata',
      shortTitle: 'CG Spesial',
      subtitle: 'Buka segelnya untuk melihat kenangan spesial.',
      bg: 'assets/backgrounds/ch5-cg-bg.png',
      icon: '🖼️',
      xpReward: 120,
      startNode: 'ch5_01'
    },
    {
      id: 6,
      num: '06',
      title: 'Ending Paling Tidak Profesional',
      shortTitle: 'Hadiah Akhir',
      subtitle: 'Konfeti heboh, kotak kado, dan satu surat jujur.',
      bg: 'assets/backgrounds/ch6-party.png',
      icon: '🎁',
      xpReward: 150,
      startNode: 'ch6_01'
    }
  ];

  const BADGES = [
    {
      id: 'first_click',
      icon: '💌',
      title: 'Klik Pertama',
      desc: 'Membuka undangan dan menamatkan Chapter 01.'
    },
    {
      id: 'certified_yapper',
      icon: '💬',
      title: 'Yapper Bersertifikat',
      desc: 'Menyelesaikan obrolan random penuh di Chapter 02.'
    },
    {
      id: 'plot_twist',
      icon: '🔍',
      title: 'Skeptis Sehat',
      desc: 'Langsung curiga kalau Catheia merusak sesuatu.'
    },
    {
      id: 'quiz_survivor',
      icon: '🏆',
      title: 'Pejuang Kuis',
      desc: 'Menyelesaikan Tes Kecocokan Bestie sampai tuntas.'
    },
    {
      id: 'shared_aux',
      icon: '🎧',
      title: 'Berbagi Aux Cord',
      desc: 'Membuka playlist ode to girlhood. di Chapter 04.'
    },
    {
      id: 'puzzle_whiz',
      icon: '🧩',
      title: 'Jago Puzzle',
      desc: 'Berhasil memecahkan segel hati di Chapter 05.'
    },
    {
      id: 'memory_keeper',
      icon: '🌸',
      title: 'Penjaga Kenangan',
      desc: 'Menampilkan ilustrasi CG spesial Chapter 05.'
    },
    {
      id: 'forever_bestie',
      icon: '🎀',
      title: 'Bestie Selamanya',
      desc: 'Membuka kado terakhir dan membaca surat penutup.'
    }
  ];

  const MAX_XP = 750;
  let state = window.VNStorage.load();
  let audioCtx = null;
  let toastTimer = null;
  const toastQueue = [];

  function ensureAudio() {
    if (!state.soundEnabled) return null;
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type = 'sine', gainPeak = 0.06, delay = 0, slideTo = null) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function sfx(name) {
    if (!state.soundEnabled) return;
    switch (name) {
      case 'click':
        playTone(620, 0.07, 'triangle', 0.05, 0, 720);
        break;
      case 'advance':
        playTone(540, 0.05, 'sine', 0.035, 0, 620);
        break;
      case 'hover':
        playTone(760, 0.035, 'sine', 0.02, 0, 820);
        break;
      case 'choice':
        playTone(523, 0.08, 'triangle', 0.055, 0);
        playTone(659, 0.11, 'triangle', 0.055, 0.055);
        break;
      case 'correct':
        playTone(587, 0.09, 'sine', 0.06, 0);
        playTone(784, 0.15, 'sine', 0.06, 0.07);
        break;
      case 'wrong':
        playTone(360, 0.12, 'triangle', 0.045, 0, 290);
        break;
      case 'sparkle':
      case 'unlock':
        playTone(523, 0.12, 'sine', 0.05, 0);
        playTone(659, 0.12, 'sine', 0.05, 0.06);
        playTone(784, 0.14, 'sine', 0.05, 0.12);
        playTone(1046, 0.24, 'sine', 0.055, 0.18);
        break;
      case 'badge':
        playTone(659, 0.1, 'triangle', 0.055, 0);
        playTone(880, 0.12, 'triangle', 0.055, 0.07);
        playTone(1174, 0.28, 'sine', 0.06, 0.14);
        break;
      case 'giftTap':
        playTone(440, 0.08, 'triangle', 0.06, 0, 560);
        playTone(660, 0.08, 'sine', 0.04, 0.03, 740);
        break;
      case 'fanfare':
        [523, 659, 784, 1046, 1318].forEach((n, idx) => {
          playTone(n, idx === 4 ? 0.45 : 0.14, idx % 2 === 0 ? 'triangle' : 'sine', 0.055, idx * 0.075);
        });
        break;
      default:
        break;
    }
  }

  function showNextToast() {
    if (toastTimer || toastQueue.length === 0) return;
    const container = document.getElementById('toast-container');
    if (!container) return;

    const item = toastQueue.shift();
    const el = document.createElement('div');
    el.className = `toast-pill toast-${item.kind || 'info'}`;
    el.innerHTML = `
      <span class="toast-icon" aria-hidden="true">${item.icon}</span>
      <span class="toast-body">
        <strong>${item.title}</strong>
        ${item.subtitle ? `<small>${item.subtitle}</small>` : ''}
      </span>
    `;
    container.appendChild(el);
    requestAnimationFrame(() => el.classList.add('is-visible'));

    toastTimer = window.setTimeout(() => {
      el.classList.remove('is-visible');
      window.setTimeout(() => {
        el.remove();
        toastTimer = null;
        showNextToast();
      }, 280);
    }, 2600);
  }

  function toast(icon, title, subtitle = '', kind = 'info') {
    toastQueue.push({ icon, title, subtitle, kind });
    showNextToast();
  }

  function getChapter(id) {
    return CHAPTERS.find((c) => c.id === Number(id)) || CHAPTERS[0];
  }

  function getLevelLabel(xp) {
    if (xp >= 550) return 'Level Soulmate';
    if (xp >= 400) return 'Partner Chaos';
    if (xp >= 250) return 'Yapper Resmi';
    if (xp >= 120) return 'Bestie Terverifikasi';
    if (xp >= 50) return 'Mulai Akrab';
    return 'Baru Masuk';
  }

  function addXP(amount, reason = '') {
    const val = Number(amount) || 0;
    if (val <= 0) return;
    state.xp = (state.xp || 0) + val;
    save();
    updateHUD();
    toast('💗', `+${val} XP Pertemanan`, reason, 'xp');
  }

  function unlockBadge(badgeId) {
    if (!badgeId || state.badges.includes(badgeId)) return false;
    const badge = BADGES.find((b) => b.id === badgeId);
    if (!badge) return false;
    state.badges.push(badgeId);
    save();
    updateHUD();
    sfx('badge');
    toast(badge.icon, `Lencana Terbuka: ${badge.title}`, badge.desc, 'badge');
    return true;
  }

  function completeChapter(chapterId) {
    const ch = getChapter(chapterId);
    const alreadyDone = state.completedChapters.includes(ch.id);
    if (!alreadyDone) {
      state.completedChapters.push(ch.id);
      addXP(ch.xpReward, `Menamatkan Chapter ${ch.num}`);
    }
    const nextId = Math.min(CHAPTERS.length, ch.id + 1);
    if (nextId > state.unlockedChapter) {
      state.unlockedChapter = nextId;
    }
    save();
    updateHUD();
    return { alreadyDone, nextId };
  }

  function setChoice(key, value) {
    if (!key) return;
    state.choices[key] = value;
    save();
  }

  function getChoice(key) {
    return state.choices ? state.choices[key] : undefined;
  }

  function toggleSound() {
    state.soundEnabled = !state.soundEnabled;
    save();
    updateHUD();
    if (state.soundEnabled) sfx('click');
    return state.soundEnabled;
  }

  function save() {
    window.VNStorage.save(state);
  }

  function resetAll() {
    state = window.VNStorage.reset();
    updateHUD();
    return state;
  }

  function updateHUD() {
    const xpEl = document.getElementById('hud-xp');
    const xpFill = document.getElementById('hud-xp-fill');
    const badgeCount = document.getElementById('hud-badge-count');
    const soundBtn = document.getElementById('btn-sound');
    const titleSoundBtn = document.getElementById('title-btn-sound');
    const chPill = document.getElementById('hud-chapter-pill');

    if (xpEl) xpEl.textContent = `${state.xp} XP`;
    if (xpFill) {
      const pct = Math.min(100, Math.round((state.xp / MAX_XP) * 100));
      xpFill.style.width = `${pct}%`;
    }
    if (badgeCount) badgeCount.textContent = `${state.badges.length}/${BADGES.length}`;

    const soundLabel = state.soundEnabled ? 'Suara Nyala' : 'Senyap';
    if (soundBtn) {
      soundBtn.classList.toggle('is-muted', !state.soundEnabled);
      soundBtn.setAttribute('aria-label', soundLabel);
      soundBtn.setAttribute('title', soundLabel);
      const iconSpan = soundBtn.querySelector('.hud-icon');
      if (iconSpan) iconSpan.textContent = state.soundEnabled ? '🔊' : '🔇';
    }
    if (titleSoundBtn) {
      titleSoundBtn.textContent = state.soundEnabled ? '🔊 Suara: Nyala' : '🔇 Suara: Mati';
    }
    if (chPill) {
      const ch = getChapter(state.currentChapter);
      chPill.textContent = `Ch. ${ch.num} · ${ch.shortTitle}`;
    }
  }

  window.VNGame = {
    CHAPTERS,
    BADGES,
    MAX_XP,
    getState: () => state,
    save,
    resetAll,
    getChapter,
    getLevelLabel,
    addXP,
    unlockBadge,
    completeChapter,
    setChoice,
    getChoice,
    toggleSound,
    sfx,
    toast,
    updateHUD
  };
})();
