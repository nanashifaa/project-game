/* =========================================================
   CATHEIA × ASHLEY — Persistent Game Storage (localStorage)
   ========================================================= */
(function () {
  const STORAGE_KEY = 'catheia_ashley_vn_save_v1';
  const MAX_HISTORY = 120;

  function createDefaultState() {
    return {
      version: 1,
      unlockedChapter: 1,
      completedChapters: [],
      currentChapter: 1,
      currentNodeId: null,
      hasStarted: false,
      xp: 0,
      badges: [],
      seenNodes: [],
      choices: {},
      quizBestScore: null,
      quizResultKey: null,
      quizLastScore: null,
      puzzleSolved: false,
      playlistUnlocked: false,
      cgUnlocked: false,
      giftUnwrapped: false,
      easterEggFound: false,
      soundEnabled: true,
      autoMode: false,
      typeSpeed: 24,
      history: [],
      updatedAt: null
    };
  }

  function safeParse(raw) {
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return null;
      return parsed;
    } catch {
      return null;
    }
  }

  function load() {
    const defaults = createDefaultState();
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults;
      const saved = safeParse(raw);
      if (!saved || saved.version !== defaults.version) return defaults;

      return {
        ...defaults,
        ...saved,
        completedChapters: Array.isArray(saved.completedChapters) ? saved.completedChapters : [],
        badges: Array.isArray(saved.badges) ? saved.badges : [],
        seenNodes: Array.isArray(saved.seenNodes) ? saved.seenNodes : [],
        choices: saved.choices && typeof saved.choices === 'object' ? saved.choices : {},
        history: Array.isArray(saved.history) ? saved.history.slice(-MAX_HISTORY) : []
      };
    } catch {
      return defaults;
    }
  }

  function save(state) {
    if (!state) return false;
    try {
      state.updatedAt = new Date().toISOString();
      if (Array.isArray(state.history) && state.history.length > MAX_HISTORY) {
        state.history = state.history.slice(-MAX_HISTORY);
      }
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch {
      return false;
    }
  }

  function reset() {
    const fresh = createDefaultState();
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore storage access errors */
    }
    return fresh;
  }

  function markSeen(state, nodeId) {
    if (!state || !nodeId) return;
    if (!state.seenNodes.includes(nodeId)) {
      state.seenNodes.push(nodeId);
    }
  }

  function hasSeen(state, nodeId) {
    return Boolean(state && nodeId && state.seenNodes.includes(nodeId));
  }

  function pushHistory(state, entry) {
    if (!state || !entry || !entry.text) return;
    state.history.push({
      chapter: entry.chapter || state.currentChapter || 1,
      speaker: entry.speaker || 'narrator',
      label: entry.label || '',
      text: entry.text,
      isChoice: Boolean(entry.isChoice),
      ts: Date.now()
    });
    if (state.history.length > MAX_HISTORY) {
      state.history = state.history.slice(-MAX_HISTORY);
    }
  }

  window.VNStorage = {
    STORAGE_KEY,
    createDefaultState,
    load,
    save,
    reset,
    markSeen,
    hasSeen,
    pushHistory
  };
})();
