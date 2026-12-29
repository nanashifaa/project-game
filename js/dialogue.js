/* =========================================================
   CATHEIA × ASHLEY — Visual Novel Dialogue Engine
   ========================================================= */
(function () {
  let currentNodeId = null;
  let currentBg = '';
  let lastCatheiaExpr = 'hide';
  let lastAshleyExpr = 'hide';
  let isTyping = false;
  let fullText = '';
  let charIndex = 0;
  let typeTimer = null;
  let autoTimer = null;
  let skipMode = false;
  let skipTimer = null;
  let specialHandler = null;
  let onChapterComplete = null;
  let spriteVersion = 'png';

  const SPEAKER_META = {
    catheia: { name: 'Catheia', icon: '🎀', cls: 'speaker-catheia' },
    ashley: { name: 'Ashley', icon: '✦', cls: 'speaker-ashley' },
    narrator: { name: '', icon: '', cls: 'speaker-narrator' },
    system: { name: 'System', icon: '♡', cls: 'speaker-system' }
  };

  function el(id) {
    return document.getElementById(id);
  }

  function clearTimers() {
    if (typeTimer) {
      window.clearInterval(typeTimer);
      typeTimer = null;
    }
    if (autoTimer) {
      window.clearTimeout(autoTimer);
      autoTimer = null;
    }
    if (skipTimer) {
      window.clearTimeout(skipTimer);
      skipTimer = null;
    }
  }

  const EXPR_EMOTE = {
    neutral: '',
    happy: '✨',
    laughing: '♡',
    surprised: '!!',
    annoyed: '💢',
    blushing: '///',
    crying: '💧'
  };

  function setSprite(character, expr, isActive, action) {
    const slot = el(`sprite-${character}`);
    if (!slot) return;
    const emote = slot.querySelector('.sprite-emote');
    if (!expr || expr === 'hide') {
      slot.classList.add('is-hidden');
      slot.classList.remove('is-active', 'is-dim', 'anim-bounce', 'anim-shake', 'anim-blush');
      if (emote) {
        emote.textContent = '';
        emote.classList.remove('is-visible');
      }
      return;
    }

    if (emote) {
      const glyph = isActive ? (EXPR_EMOTE[expr] || '') : '';
      emote.textContent = glyph;
      emote.classList.toggle('is-visible', Boolean(glyph));
    }

    slot.classList.remove('is-hidden');
    slot.classList.toggle('is-active', Boolean(isActive));
    slot.classList.toggle('is-dim', !isActive);

    slot.classList.remove('anim-bounce', 'anim-shake', 'anim-blush');
    if (action) {
      void slot.offsetWidth; // trigger reflow to replay animation cleanly
      slot.classList.add(`anim-${action}`);
    }
  }

  function updateDialoguePortrait(speaker, catheiaExpr, ashleyExpr) {
    const wrap = el('dialogue-portrait-wrap');
    const img = el('dialogue-portrait');
    if (!wrap || !img) return;

    const expr = speaker === 'catheia' ? catheiaExpr : speaker === 'ashley' ? ashleyExpr : null;
    if ((speaker !== 'catheia' && speaker !== 'ashley') || !expr || expr === 'hide') {
      wrap.classList.add('is-hidden');
      return;
    }

    const src = `assets/characters/${speaker}/${expr}.${spriteVersion}`;
    if (img.getAttribute('src') !== src) {
      img.setAttribute('src', src);
    }
    img.alt = `${SPEAKER_META[speaker].name} (${expr})`;
    wrap.className = `dialogue-portrait-wrap portrait-${speaker}`;
  }

  function setBackground(bgPath) {
    if (!bgPath || bgPath === currentBg) return;
    currentBg = bgPath;
    const layer = el('vn-bg');
    if (!layer) return;

    layer.classList.add('is-fading');
    window.setTimeout(() => {
      layer.style.backgroundImage = `url("${bgPath}")`;
      layer.dataset.bg = bgPath;
      // Add subtle theme class for fallback stylized gradients if image hasn't loaded
      const ch = window.VNGame.getChapter(window.VNGame.getState().currentChapter);
      layer.dataset.chapter = String(ch.id);
      layer.classList.remove('is-fading');
    }, 180);
  }

  function updateControlsUI() {
    const state = window.VNGame.getState();
    const autoBtn = el('ctrl-auto');
    const skipBtn = el('ctrl-skip');
    if (autoBtn) autoBtn.classList.toggle('is-on', Boolean(state.autoMode));
    if (skipBtn) skipBtn.classList.toggle('is-on', Boolean(skipMode));
  }

  function stopAutoAndSkip() {
    const state = window.VNGame.getState();
    if (skipMode) {
      skipMode = false;
    }
    if (autoTimer) {
      window.clearTimeout(autoTimer);
      autoTimer = null;
    }
    if (skipTimer) {
      window.clearTimeout(skipTimer);
      skipTimer = null;
    }
    updateControlsUI();
    if (state) state.autoMode = state.autoMode;
  }

  function renderChoices(choices) {
    const wrap = el('choice-overlay');
    if (!wrap) return;
    wrap.innerHTML = '';

    if (!choices || choices.length === 0) {
      wrap.classList.add('is-hidden');
      return;
    }

    stopAutoAndSkip();
    const nextBtn = el('ctrl-next');
    if (nextBtn) nextBtn.disabled = true;

    choices.forEach((choice, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.dataset.choiceIndex = String(idx);
      btn.innerHTML = `
        <span class="choice-key">${idx + 1}</span>
        <span class="choice-text">${choice.label}</span>
        <span class="choice-diamond" aria-hidden="true">✦</span>
      `;
      btn.addEventListener('mouseenter', () => window.VNGame.sfx('hover'));
      btn.addEventListener('click', () => chooseOption(choice));
      wrap.appendChild(btn);
    });

    wrap.classList.remove('is-hidden');
  }

  function chooseOption(choice) {
    const wrap = el('choice-overlay');
    if (wrap) wrap.classList.add('is-hidden');
    const nextBtn = el('ctrl-next');
    if (nextBtn) nextBtn.disabled = false;

    window.VNGame.sfx('choice');
    const state = window.VNGame.getState();

    if (choice.flag) {
      window.VNGame.setChoice(choice.flag, choice.value);
    }
    if (choice.xp) {
      const seenChoiceKey = `choice:${currentNodeId}:${choice.value || choice.label}`;
      if (!window.VNStorage.hasSeen(state, seenChoiceKey)) {
        window.VNStorage.markSeen(state, seenChoiceKey);
        window.VNGame.addXP(choice.xp, 'Pilihan dialog yang manis');
      }
    }

    window.VNStorage.pushHistory(state, {
      chapter: state.currentChapter,
      speaker: 'ashley',
      label: 'Pilihanmu',
      text: choice.label,
      isChoice: true
    });
    if (choice.badge) {
      window.VNGame.unlockBadge(choice.badge);
    }
    window.VNGame.save();

    if (choice.next) {
      goTo(choice.next);
    }
  }

  function finishTyping(node) {
    if (typeTimer) {
      window.clearInterval(typeTimer);
      typeTimer = null;
    }
    isTyping = false;
    const textEl = el('dialogue-text');
    if (textEl) textEl.textContent = fullText;
    const caret = el('dialogue-caret');
    if (caret) caret.classList.toggle('is-visible', !(node && node.choices && node.choices.length));

    if (node && node.choices && node.choices.length > 0) {
      renderChoices(node.choices);
      return;
    }

    const state = window.VNGame.getState();
    if (skipMode && window.VNStorage.hasSeen(state, node.id || currentNodeId)) {
      const nextId = node.next;
      if (nextId && !nextId.startsWith('__') && window.VNStorage.hasSeen(state, nextId)) {
        skipTimer = window.setTimeout(() => goTo(nextId), 140);
      } else {
        skipMode = false;
        updateControlsUI();
        window.VNGame.toast('✦', 'Skip berhenti', 'Sampai di dialog baru atau interaksi.', 'info');
      }
    } else if (state.autoMode) {
      const waitMs = Math.min(3600, Math.max(1500, fullText.length * 32));
      autoTimer = window.setTimeout(() => {
        if (state.autoMode && !isTyping) advance();
      }, waitMs);
    }
  }

  function startTyping(node) {
    const textEl = el('dialogue-text');
    const caret = el('dialogue-caret');
    if (caret) caret.classList.remove('is-visible');
    if (!textEl) return;

    fullText = node.text || '';
    charIndex = 0;
    isTyping = true;
    textEl.textContent = '';

    const state = window.VNGame.getState();
    const speed = skipMode ? 1 : (state.typeSpeed || 24);
    const step = skipMode ? 6 : 1;

    typeTimer = window.setInterval(() => {
      charIndex = Math.min(fullText.length, charIndex + step);
      textEl.textContent = fullText.slice(0, charIndex);
      if (charIndex >= fullText.length) {
        finishTyping(node);
      }
    }, speed);
  }

  function goTo(nodeId) {
    clearTimers();
    const wrap = el('choice-overlay');
    if (wrap) wrap.classList.add('is-hidden');
    const nextBtn = el('ctrl-next');
    if (nextBtn) nextBtn.disabled = false;

    if (!nodeId) return;

    if (nodeId === '__COMPLETE_CHAPTER__') {
      stopAutoAndSkip();
      const chId = window.VNGame.getState().currentChapter;
      if (typeof onChapterComplete === 'function') {
        onChapterComplete(chId);
      }
      return;
    }

    if (nodeId.startsWith('__')) {
      stopAutoAndSkip();
      if (typeof specialHandler === 'function') {
        specialHandler(nodeId);
      }
      return;
    }

    const node = window.VNStory.getNode(nodeId);
    if (!node) return;

    const state = window.VNGame.getState();
    const wasSeen = window.VNStorage.hasSeen(state, nodeId);

    currentNodeId = nodeId;
    state.currentChapter = node.chapter || state.currentChapter;
    state.currentNodeId = nodeId;
    window.VNGame.updateHUD();

    if (node.bg) setBackground(node.bg);

    if (typeof node.catheia !== 'undefined') lastCatheiaExpr = node.catheia;
    if (typeof node.ashley !== 'undefined') lastAshleyExpr = node.ashley;

    const catheiaSpeaking = node.speaker === 'catheia';
    const ashleySpeaking = node.speaker === 'ashley';
    const bothCalm = node.speaker === 'narrator' || node.speaker === 'system';

    setSprite('catheia', lastCatheiaExpr, catheiaSpeaking || bothCalm, catheiaSpeaking ? node.action : null);
    setSprite('ashley', lastAshleyExpr, ashleySpeaking || bothCalm, ashleySpeaking ? node.action : null);
    updateDialoguePortrait(node.speaker, lastCatheiaExpr, lastAshleyExpr);

    if (node.sfx) window.VNGame.sfx(node.sfx);

    const meta = SPEAKER_META[node.speaker] || SPEAKER_META.narrator;
    const box = el('dialogue-box');
    const tag = el('speaker-tag');
    if (box) {
      box.className = `dialogue-box ${meta.cls}`;
    }
    if (tag) {
      if (meta.name) {
        tag.innerHTML = `<span class="speaker-icon">${meta.icon}</span><span>${meta.name}</span>`;
        tag.classList.remove('is-hidden');
      } else {
        tag.classList.add('is-hidden');
      }
    }

    if (skipMode && !wasSeen) {
      skipMode = false;
      updateControlsUI();
    }

    window.VNStorage.markSeen(state, nodeId);
    window.VNStorage.pushHistory(state, {
      chapter: node.chapter,
      speaker: node.speaker,
      label: meta.name || 'Narasi',
      text: node.text
    });
    window.VNGame.save();

    startTyping({ ...node, id: nodeId });
  }

  function advance() {
    if (!currentNodeId) return;
    const node = window.VNStory.getNode(currentNodeId);
    if (!node) return;

    const choicesVisible = el('choice-overlay') && !el('choice-overlay').classList.contains('is-hidden');
    if (choicesVisible) return;

    if (isTyping) {
      finishTyping({ ...node, id: currentNodeId });
      return;
    }

    if (node.choices && node.choices.length > 0) {
      renderChoices(node.choices);
      return;
    }

    window.VNGame.sfx('advance');
    if (node.next) {
      goTo(node.next);
    }
  }

  function toggleAuto() {
    const state = window.VNGame.getState();
    state.autoMode = !state.autoMode;
    if (state.autoMode) skipMode = false;
    window.VNGame.save();
    window.VNGame.sfx('click');
    updateControlsUI();
    if (state.autoMode && !isTyping) {
      const node = window.VNStory.getNode(currentNodeId);
      if (node && (!node.choices || !node.choices.length)) {
        autoTimer = window.setTimeout(() => advance(), 800);
      }
    }
  }

  function toggleSkipRead() {
    const state = window.VNGame.getState();
    skipMode = !skipMode;
    if (skipMode) state.autoMode = false;
    window.VNGame.sfx('click');
    updateControlsUI();

    if (skipMode && currentNodeId) {
      const node = window.VNStory.getNode(currentNodeId);
      if (!node) return;
      if (node.choices && node.choices.length) {
        skipMode = false;
        updateControlsUI();
        window.VNGame.toast('✦', 'Ada pilihan', 'Pilih jawaban dulu untuk lanjut.', 'info');
        return;
      }
      if (!node.next || node.next.startsWith('__') || !window.VNStorage.hasSeen(state, node.next)) {
        skipMode = false;
        updateControlsUI();
        window.VNGame.toast('✦', 'Sudah terbaru', 'Belum ada dialog yang pernah dibaca di depan.', 'info');
        return;
      }
      finishTyping({ ...node, id: currentNodeId });
    }
  }

  function startChapter(chapterId, resumeNodeId = null) {
    const ch = window.VNGame.getChapter(chapterId);
    const state = window.VNGame.getState();
    state.currentChapter = ch.id;
    state.hasStarted = true;
    lastCatheiaExpr = 'hide';
    lastAshleyExpr = 'hide';
    setBackground(ch.bg);
    window.VNGame.save();
    window.VNGame.updateHUD();
    updateControlsUI();
    goTo(resumeNodeId || ch.startNode);
  }

  function init(opts = {}) {
    specialHandler = opts.onSpecial || null;
    onChapterComplete = opts.onChapterComplete || null;

    const clickZone = el('dialogue-box');
    if (clickZone) {
      clickZone.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        advance();
      });
    }

    const nextBtn = el('ctrl-next');
    if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); advance(); });

    const autoBtn = el('ctrl-auto');
    if (autoBtn) autoBtn.addEventListener('click', (e) => { e.stopPropagation(); toggleAuto(); });

    const skipBtn = el('ctrl-skip');
    if (skipBtn) skipBtn.addEventListener('click', (e) => { e.stopPropagation(); toggleSkipRead(); });

    document.addEventListener('keydown', (e) => {
      const stage = el('screen-vn');
      if (!stage || !stage.classList.contains('is-active')) return;
      if (document.querySelector('.modal-backdrop.is-open')) return;

      const wrap = el('choice-overlay');
      const hasChoices = wrap && !wrap.classList.contains('is-hidden');

      if (hasChoices && ['1', '2', '3'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        const btn = wrap.querySelector(`[data-choice-index="${idx}"]`);
        if (btn) btn.click();
        return;
      }

      if (e.key === ' ' || e.key === 'Enter') {
        if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
        e.preventDefault();
        advance();
      } else if (e.key.toLowerCase() === 'a') {
        toggleAuto();
      } else if (e.key.toLowerCase() === 's') {
        toggleSkipRead();
      } else if (e.key.toLowerCase() === 'l') {
        if (window.VNApp && window.VNApp.openLogModal) window.VNApp.openLogModal();
      }
    });
  }

  window.VNDialogue = {
    init,
    startChapter,
    goTo,
    advance,
    toggleAuto,
    toggleSkipRead,
    stopAutoAndSkip,
    getCurrentNodeId: () => currentNodeId
  };
})();
