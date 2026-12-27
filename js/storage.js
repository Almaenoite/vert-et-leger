(function () {
  window.VL = window.VL || {};
  const STORAGE_KEY = 'vert_et_leger_state_v1';

  const DEFAULT_STATE = {
    likedIds: [],
    dislikedIds: [],
    swipeHistory: [],
    shoppingPlan: {},
    checkedItems: {},
    customItems: [],
    preferences: {
      veganOnly: false,
      glutenFreeOnly: false,
      maxKcal: 500
    }
  };

  function cloneDefault() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefault();
      const parsed = JSON.parse(raw);
      return {
        ...cloneDefault(),
        ...parsed,
        preferences: {
          ...DEFAULT_STATE.preferences,
          ...(parsed.preferences || {})
        }
      };
    } catch (err) {
      console.warn('Impossible de lire les préférences enregistrées :', err);
      return cloneDefault();
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn('Impossible d’enregistrer les préférences :', err);
    }
  }

  function exportStateFile(state) {
    const payload = {
      app: 'Vert & Léger',
      exportedAt: new Date().toISOString(),
      data: state
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vert-et-leger-preferences-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function parseImportedState(jsonText) {
    const parsed = JSON.parse(jsonText);
    const data = parsed && parsed.data ? parsed.data : parsed;
    if (!data || !Array.isArray(data.likedIds) || !Array.isArray(data.dislikedIds)) {
      throw new Error('Format de fichier invalide.');
    }
    return {
      ...cloneDefault(),
      ...data,
      preferences: {
        ...DEFAULT_STATE.preferences,
        ...(data.preferences || {})
      }
    };
  }

  window.VL.storage = {
    DEFAULT_STATE,
    cloneDefault,
    loadState,
    saveState,
    exportStateFile,
    parseImportedState
  };
})();
