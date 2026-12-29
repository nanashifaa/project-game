/* =========================================================
   CATHEIA × ASHLEY — Main App Controller & Interactive Scenes
   ========================================================= */
(function () {
  const SPOTIFY_PLAYLIST_ID = '4qwwMG2rswOg4l8xgPLcf7';
  const SPOTIFY_PLAYLIST_URL = 'https://open.spotify.com/playlist/4qwwMG2rswOg4l8xgPLcf7?si=bkccoJggRoSO_waLbJtrvw&utm_source=copy-link&nd=1&dlsi=7f9e432af5404883';

  let giftTaps = 0;
  let pendingConfirmAction = null;

  function el(id) {
    return document.getElementById(id);
  }

  function showScreen(screenId) {
    window.VNDialogue.stopAutoAndSkip();
    document.querySelectorAll('.game-screen').forEach((s) => {
      s.classList.toggle('is-active', s.id === screenId);
    });
  }

  function flashTransition(label, callback) {
    const curtain = el('scene-curtain');
    const text = el('curtain-label');
    if (!curtain) {
      if (callback) callback();
      return;
    }
    if (text) text.textContent = label || '';
    curtain.classList.add('is-active');
    window.setTimeout(() => {
      if (callback) callback();
    }, 340);
    window.setTimeout(() => {
      curtain.classList.remove('is-active');
    }, 980);
  }

  function updateTitleButtons() {
    const state = window.VNGame.getState();
    const contBtn = el('title-btn-continue');
    const startBtn = el('title-btn-start');
    if (contBtn) {
      const hasProgress = state.hasStarted && (state.currentNodeId || state.unlockedChapter > 1);
      contBtn.classList.toggle('is-hidden', !hasProgress);
      const ch = window.VNGame.getChapter(state.currentChapter || 1);
      contBtn.textContent = `Lanjut · Ch. ${ch.num} ▸`;
    }
    if (startBtn) {
      startBtn.textContent = state.hasStarted ? 'Mulai dari Awal' : 'Mulai Cerita ♡';
    }
    window.VNGame.updateHUD();
  }

  function openModal(id) {
    const m = el(id);
    if (!m) return;
    m.classList.add('is-open');
    m.setAttribute('aria-hidden', 'false');
    window.VNGame.sfx('click');
  }

  function closeModal(id) {
    const m = el(id);
    if (!m) return;
    m.classList.remove('is-open');
    m.setAttribute('aria-hidden', 'true');
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-backdrop.is-open').forEach((m) => {
      m.classList.remove('is-open');
      m.setAttribute('aria-hidden', 'true');
    });
  }

  function askConfirm(title, message, confirmLabel, onConfirm) {
    el('confirm-title').textContent = title;
    el('confirm-message').textContent = message;
    el('confirm-accept-btn').textContent = confirmLabel || 'Confirm';
    pendingConfirmAction = onConfirm;
    openModal('modal-confirm');
  }

  function renderChaptersModal() {
    const state = window.VNGame.getState();
    const grid = el('chapters-grid');
    if (!grid) return;

    const levelEl = el('chapters-level-label');
    if (levelEl) {
      levelEl.textContent = `${window.VNGame.getLevelLabel(state.xp)} · ${state.xp} XP`;
    }

    grid.innerHTML = window.VNGame.CHAPTERS.map((ch) => {
      const unlocked = ch.id <= state.unlockedChapter;
      const done = state.completedChapters.includes(ch.id);
      const statusText = done ? 'Selesai ✓' : unlocked ? 'Terbuka ✦' : 'Terkunci 🔒';
      const statusCls = done ? 'is-done' : unlocked ? 'is-unlocked' : 'is-locked';

      return `
        <button type="button" class="chapter-card ${statusCls}" data-chapter-id="${ch.id}" ${unlocked ? '' : 'disabled'}>
          <div class="chapter-card-top">
            <span class="chapter-num">CH ${ch.num}</span>
            <span class="chapter-emoji">${ch.icon}</span>
          </div>
          <h4>${ch.title}</h4>
          <p>${ch.subtitle}</p>
          <span class="chapter-status">${statusText}</span>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('.chapter-card:not([disabled])').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chId = Number(btn.dataset.chapterId);
        closeModal('modal-chapters');
        launchChapter(chId);
      });
    });

    openModal('modal-chapters');
  }

  function renderBadgesModal() {
    const state = window.VNGame.getState();
    const grid = el('badges-grid');
    const summary = el('badges-summary');
    if (!grid) return;

    if (summary) {
      summary.textContent = `${state.badges.length} dari ${window.VNGame.BADGES.length} lencana terkumpul · Skor Kuis Terbaik: ${state.quizBestScore !== null ? `${state.quizBestScore}/100` : '—'}`;
    }

    grid.innerHTML = window.VNGame.BADGES.map((b) => {
      const earned = state.badges.includes(b.id);
      return `
        <div class="badge-card ${earned ? 'is-earned' : 'is-locked'}">
          <div class="badge-icon">${earned ? b.icon : '🔒'}</div>
          <div>
            <h4>${earned ? b.title : 'Lencana Rahasia'}</h4>
            <p>${b.desc}</p>
          </div>
        </div>
      `;
    }).join('');

    openModal('modal-badges');
  }

  function openLogModal() {
    const state = window.VNGame.getState();
    const list = el('log-list');
    if (!list) return;

    if (!state.history || state.history.length === 0) {
      list.innerHTML = '<p class="empty-log">Riwayat ceritamu bakal terisi seiring kamu membaca ♡</p>';
    } else {
      list.innerHTML = state.history.slice().reverse().map((item) => `
        <div class="log-entry ${item.isChoice ? 'is-choice' : ''}">
          <div class="log-meta">
            <strong>${item.isChoice ? 'Pilihanmu' : item.label}</strong>
            <span>Ch. ${String(item.chapter).padStart(2, '0')}</span>
          </div>
          <p>${item.text}</p>
        </div>
      `).join('');
    }
    openModal('modal-log');
  }

  function launchChapter(chapterId, resumeNodeId = null) {
    const ch = window.VNGame.getChapter(chapterId);
    flashTransition(`Chapter ${ch.num} · ${ch.title}`, () => {
      showScreen('screen-vn');
      window.VNDialogue.startChapter(ch.id, resumeNodeId);
    });
  }

  function handleChapterComplete(chapterId) {
    const { nextId } = window.VNGame.completeChapter(chapterId);
    if (chapterId === 1) window.VNGame.unlockBadge('first_click');
    if (chapterId === 2) window.VNGame.unlockBadge('certified_yapper');

    if (chapterId < window.VNGame.CHAPTERS.length) {
      const nextCh = window.VNGame.getChapter(nextId);
      window.VNGame.sfx('unlock');
      flashTransition(`Terbuka · Chapter ${nextCh.num}: ${nextCh.shortTitle}`, () => {
        showScreen('screen-vn');
        window.VNDialogue.startChapter(nextCh.id);
      });
    } else {
      showScreen('screen-ending');
    }
  }

  function openMusicScene() {
    const state = window.VNGame.getState();
    if (!state.playlistUnlocked) {
      state.playlistUnlocked = true;
      window.VNGame.save();
    }
    window.VNGame.unlockBadge('shared_aux');
    window.VNGame.sfx('sparkle');
    const card = el('music-card');
    if (card) {
      card.classList.remove('is-unlocking');
      void card.offsetWidth;
      card.classList.add('is-unlocking');
    }
    showScreen('screen-music');
  }

  function openCGScene() {
    const state = window.VNGame.getState();
    if (!state.cgUnlocked) {
      state.cgUnlocked = true;
      window.VNGame.save();
    }
    window.VNGame.unlockBadge('memory_keeper');
    window.VNGame.sfx('sparkle');
    const frame = el('cg-frame');
    const screen = el('screen-cg');
    if (screen) screen.classList.remove('is-clean-view');
    if (frame) {
      frame.classList.remove('is-revealed');
      void frame.offsetWidth;
      frame.classList.add('is-revealed');
    }
    showScreen('screen-cg');
  }

  function launchConfetti() {
    const layer = el('confetti-layer');
    if (!layer) return;
    layer.innerHTML = '';
    const colors = ['#F4BFD0', '#C9879C', '#FFF8F1', '#F8DDE5', '#FFD7A8', '#B8C9E8'];
    const glyphs = ['♡', '✦', '●', '✿'];

    for (let i = 0; i < 48; i += 1) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.textContent = glyphs[i % glyphs.length];
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.color = colors[i % colors.length];
      piece.style.fontSize = `${12 + Math.random() * 14}px`;
      piece.style.animationDuration = `${2.8 + Math.random() * 2.8}s`;
      piece.style.animationDelay = `${Math.random() * 1.1}s`;
      layer.appendChild(piece);
    }
  }

  function openGiftScene() {
    giftTaps = 0;
    const box = el('gift-box-btn');
    const hint = el('gift-tap-hint');
    const letter = el('final-letter-card');
    const unwrappedPanel = el('gift-unwrapped-panel');
    const stage = el('gift-stage');

    if (box) {
      box.classList.remove('is-opened', 'is-shaking');
      box.disabled = false;
    }
    if (stage) stage.classList.remove('is-hidden');
    if (unwrappedPanel) unwrappedPanel.classList.add('is-hidden');
    if (letter) letter.classList.remove('is-visible');
    if (hint) hint.textContent = 'Ketuk kotak kado 3 kali untuk membuka! (0/3)';

    showScreen('screen-ending');
  }

  function handleGiftTap() {
    const box = el('gift-box-btn');
    const hint = el('gift-tap-hint');
    if (!box || box.classList.contains('is-opened')) return;

    giftTaps += 1;
    box.classList.remove('is-shaking');
    void box.offsetWidth;
    box.classList.add('is-shaking');

    if (giftTaps < 3) {
      window.VNGame.sfx('giftTap');
      const lines = [
        'Wah, goyang! Ketuk lagi! (1/3)',
        'Dikit lagi kebuka… satu ketukan lagi! (2/3)'
      ];
      if (hint) hint.textContent = lines[giftTaps - 1];
      return;
    }

    box.classList.add('is-opened');
    box.disabled = true;
    window.VNGame.sfx('fanfare');
    launchConfetti();

    const state = window.VNGame.getState();
    state.giftUnwrapped = true;
    window.VNGame.completeChapter(6);
    window.VNGame.unlockBadge('forever_bestie');

    window.setTimeout(() => {
      el('gift-stage').classList.add('is-hidden');
      const unwrappedPanel = el('gift-unwrapped-panel');
      unwrappedPanel.classList.remove('is-hidden');
      requestAnimationFrame(() => el('final-letter-card').classList.add('is-visible'));
      const summaryEl = el('ending-stats');
      if (summaryEl) {
        const s = window.VNGame.getState();
        summaryEl.textContent = `Total XP Pertemanan: ${s.xp}  ·  Lencana: ${s.badges.length}/${window.VNGame.BADGES.length}  ·  Skor Kuis Terbaik: ${s.quizBestScore !== null ? `${s.quizBestScore}/100` : '—'}`;
      }
    }, 520);
  }

  function handleSpecialNode(marker) {
    switch (marker) {
      case '__QUIZ__':
        showScreen('screen-quiz');
        window.VNQuiz.startQuiz((result) => {
          const map = {
            stranger: 'ch3_after_stranger',
            braincells: 'ch3_after_braincells',
            chaos: 'ch3_after_chaos',
            bestie: 'ch3_after_bestie'
          };
          showScreen('screen-vn');
          window.VNDialogue.goTo(map[result.key] || 'ch3_end');
        });
        break;
      case '__MUSIC__':
        openMusicScene();
        break;
      case '__PUZZLE__':
        showScreen('screen-puzzle');
        window.VNQuiz.startPuzzle(() => {
          showScreen('screen-vn');
          window.VNDialogue.goTo('ch5_after_puzzle');
        });
        break;
      case '__CG__':
        openCGScene();
        break;
      case '__GIFT__':
        openGiftScene();
        break;
      default:
        break;
    }
  }

  function bindGlobalUI() {
    /* Title buttons */
    el('title-btn-start').addEventListener('click', () => {
      window.VNGame.sfx('sparkle');
      launchChapter(1);
    });

    el('title-btn-continue').addEventListener('click', () => {
      const s = window.VNGame.getState();
      window.VNGame.sfx('choice');
      launchChapter(s.currentChapter || 1, s.currentNodeId || null);
    });

    el('title-btn-chapters').addEventListener('click', renderChaptersModal);
    el('title-btn-badges').addEventListener('click', renderBadgesModal);
    el('title-btn-sound').addEventListener('click', () => window.VNGame.toggleSound());

    /* HUD buttons */
    el('btn-home').addEventListener('click', () => {
      window.VNGame.sfx('click');
      updateTitleButtons();
      showScreen('screen-title');
    });
    el('btn-chapters').addEventListener('click', renderChaptersModal);
    el('btn-badges').addEventListener('click', renderBadgesModal);
    el('btn-log').addEventListener('click', openLogModal);
    el('btn-sound').addEventListener('click', () => window.VNGame.toggleSound());
    el('btn-reset').addEventListener('click', () => {
      askConfirm(
        'Ulangi Petualangan?',
        'Semua progres tersimpan, XP, skor kuis, dan lencana di browser ini akan dihapus.',
        'Ya, Ulangi',
        () => {
          window.VNGame.resetAll();
          updateTitleButtons();
          showScreen('screen-title');
          window.VNGame.toast('↺', 'Mulai Baru', 'Petualanganmu sudah direset.', 'info');
        }
      );
    });

    /* Dialogue control bar Log shortcut */
    const ctrlLog = el('ctrl-log');
    if (ctrlLog) ctrlLog.addEventListener('click', (e) => { e.stopPropagation(); openLogModal(); });

    /* Easter Egg Bow */
    document.querySelectorAll('.easter-bow').forEach((bow) => {
      bow.addEventListener('click', (e) => {
        e.stopPropagation();
        const s = window.VNGame.getState();
        if (!s.easterEggFound) {
          s.easterEggFound = true;
          window.VNGame.addXP(25, 'Easter egg pita rahasia ditemukan!');
          window.VNGame.sfx('sparkle');
        } else {
          window.VNGame.sfx('hover');
          window.VNGame.toast('🎀', 'Boop!', 'Iya, pitanya memang gemas banget.', 'info');
        }
      });
    });

    /* Music Room (Chapter 04) */
    const spotifyLink = el('spotify-external-link');
    if (spotifyLink) spotifyLink.href = SPOTIFY_PLAYLIST_URL;

    el('btn-load-embed').addEventListener('click', () => {
      window.VNGame.sfx('click');
      const wrap = el('spotify-embed-wrap');
      if (!wrap) return;
      if (wrap.dataset.loaded === '1') {
        wrap.classList.toggle('is-hidden');
        return;
      }
      wrap.dataset.loaded = '1';
      wrap.classList.remove('is-hidden');
      wrap.innerHTML = `<iframe title="Spotify playlist ode to girlhood." src="https://open.spotify.com/embed/playlist/${SPOTIFY_PLAYLIST_ID}?utm_source=generator&theme=0" width="100%" height="152" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
      el('btn-load-embed').textContent = 'Sembunyikan Pemutar';
    });

    el('music-continue-btn').addEventListener('click', () => {
      window.VNGame.sfx('choice');
      showScreen('screen-vn');
      window.VNDialogue.goTo('ch4_after_music');
    });

    /* CG Screen (Chapter 05) */
    el('cg-toggle-ui-btn').addEventListener('click', () => {
      window.VNGame.sfx('click');
      const scr = el('screen-cg');
      scr.classList.toggle('is-clean-view');
      el('cg-toggle-ui-btn').textContent = scr.classList.contains('is-clean-view') ? 'Tampilkan Teks' : 'Tampilan CG Bersih';
    });

    el('cg-continue-btn').addEventListener('click', () => {
      window.VNGame.sfx('choice');
      showScreen('screen-vn');
      window.VNDialogue.goTo('ch5_after_cg');
    });

    /* Gift Box & Ending (Chapter 06) */
    el('gift-box-btn').addEventListener('click', handleGiftTap);
    el('ending-replay-btn').addEventListener('click', () => {
      window.VNGame.sfx('sparkle');
      launchChapter(1);
    });
    el('ending-chapters-btn').addEventListener('click', renderChaptersModal);
    el('ending-home-btn').addEventListener('click', () => {
      window.VNGame.sfx('click');
      updateTitleButtons();
      showScreen('screen-title');
    });

    /* Modals close & confirm */
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });
    el('confirm-accept-btn').addEventListener('click', () => {
      const fn = pendingConfirmAction;
      pendingConfirmAction = null;
      closeModal('modal-confirm');
      if (typeof fn === 'function') fn();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllModals();
    });
  }

  function spawnAmbientParticles() {
    const layer = el('ambient-particles');
    if (!layer) return;
    const symbols = ['✿', '✦', '♡', '·'];
    for (let i = 0; i < 16; i += 1) {
      const p = document.createElement('span');
      p.className = 'ambient-dot';
      p.textContent = symbols[i % symbols.length];
      p.style.left = `${(i * 6.4 + Math.random() * 4) % 98}%`;
      p.style.animationDuration = `${11 + Math.random() * 11}s`;
      p.style.animationDelay = `${-Math.random() * 16}s`;
      p.style.opacity = `${0.22 + Math.random() * 0.25}`;
      p.style.fontSize = `${10 + Math.random() * 9}px`;
      layer.appendChild(p);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.VNDialogue.init({
      onSpecial: handleSpecialNode,
      onChapterComplete: handleChapterComplete
    });
    bindGlobalUI();
    spawnAmbientParticles();
    updateTitleButtons();
    showScreen('screen-title');
  });

  window.VNApp = {
    showScreen,
    launchChapter,
    openLogModal,
    renderChaptersModal,
    renderBadgesModal,
    updateTitleButtons
  };
})();
