(function () {
const { CATEGORIES, AISLE_ORDER, RECIPES } = window.VL;
const {
  cloneDefault,
  loadState,
  saveState,
  exportStateFile,
  parseImportedState
} = window.VL.storage;

const RECIPES_BY_ID = new Map(RECIPES.map((r) => [r.id, r]));
const CATEGORIES_BY_ID = new Map(CATEGORIES.map((c) => [c.id, c]));

let state = loadState();

const ui = {
  activeTab: 'discover',
  swipeCategory: 'all',
  recipesScope: 'liked', // 'liked' | 'all'
  recipesCategory: 'all',
  recipesSearch: '',
  recipesTag: 'all',
  recipesSort: 'category',
  pickerScope: 'liked',
  pickerSearch: '',
  modalRecipeId: null,
  modalServings: 1,
  shuffleSeed: 0
};

// ==================== HELPERS ====================
function persist() {
  saveState(state);
  updateBadges();
}

function showToast(message) {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = 'all 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 2400);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatQty(qty) {
  const rounded = Math.round(qty * 100) / 100;
  if (Math.abs(rounded - 0.25) < 0.01) return '¼';
  if (Math.abs(rounded - 0.5) < 0.01) return '½';
  if (Math.abs(rounded - 0.75) < 0.01) return '¾';
  if (Number.isInteger(rounded)) return String(rounded);
  return String(rounded).replace('.', ',');
}

function formatUnit(qty, unit) {
  if (!unit) return '';
  const pluralUnits = {
    'pièce': 'pièces',
    'gousse': 'gousses',
    'bouquet': 'bouquets',
    'pincée': 'pincées',
    'feuille': 'feuilles'
  };
  if (qty > 1 && pluralUnits[unit]) return pluralUnits[unit];
  return unit;
}

function totalTime(recipe) {
  return recipe.prepTime + recipe.cookTime;
}

// ==================== PREFERENCE / TASTE ENGINE ====================
function computeTasteScores() {
  const flavorWeights = {};
  const categoryWeights = {};

  for (const id of state.likedIds) {
    const r = RECIPES_BY_ID.get(id);
    if (!r) continue;
    categoryWeights[r.category] = (categoryWeights[r.category] || 0) + 2;
    for (const fl of r.flavorProfile) {
      flavorWeights[fl] = (flavorWeights[fl] || 0) + 2;
    }
  }
  for (const id of state.dislikedIds) {
    const r = RECIPES_BY_ID.get(id);
    if (!r) continue;
    for (const fl of r.flavorProfile) {
      flavorWeights[fl] = (flavorWeights[fl] || 0) - 1;
    }
  }
  return { flavorWeights, categoryWeights };
}

function matchesDietaryPrefs(recipe) {
  const { veganOnly, glutenFreeOnly, maxKcal } = state.preferences;
  if (veganOnly && !recipe.tags.includes('Vegan')) return false;
  if (glutenFreeOnly && !recipe.tags.includes('Sans gluten')) return false;
  if (recipe.nutrition.kcal > maxKcal) return false;
  return true;
}

function getSwipeQueue(categoryFilter = ui.swipeCategory) {
  const seen = new Set([...state.likedIds, ...state.dislikedIds]);
  const { flavorWeights, categoryWeights } = computeTasteScores();

  const remaining = RECIPES.filter((r) => {
    if (seen.has(r.id)) return false;
    if (!matchesDietaryPrefs(r)) return false;
    if (categoryFilter !== 'all' && r.category !== categoryFilter) return false;
    return true;
  });

  // Sort by preference match when user has already swiped, or shuffle if requested
  if (ui.shuffleSeed > 0) {
    const hash = (str) => {
      let h = ui.shuffleSeed * 2654435761;
      for (let i = 0; i < str.length; i++) {
        h = Math.imul(h ^ str.charCodeAt(i), 16777619);
      }
      return (h >>> 0) / 4294967295;
    };
    remaining.sort((a, b) => hash(a.id) - hash(b.id));
  } else if (state.likedIds.length >= 2) {
    remaining.sort((a, b) => {
      const score = (r) =>
        (categoryWeights[r.category] || 0) +
        r.flavorProfile.reduce((sum, f) => sum + (flavorWeights[f] || 0), 0);
      return score(b) - score(a);
    });
  }
  return remaining;
}

function updateBadges() {
  const remainingAll = getSwipeQueue('all').length;
  const likedCount = state.likedIds.length;
  const planCount = Object.keys(state.shoppingPlan).length;

  document.getElementById('badge-remaining').textContent = remainingAll;
  document.getElementById('badge-liked').textContent = likedCount;
  document.getElementById('badge-shopping').textContent = planCount;
  document.getElementById('scope-liked-count').textContent = likedCount;
  const scopeAllEl = document.getElementById('scope-all-count');
  if (scopeAllEl) scopeAllEl.textContent = RECIPES.length;
  const pickerAllEl = document.getElementById('picker-all-count');
  if (pickerAllEl) pickerAllEl.textContent = RECIPES.length;

  const mobLiked = document.getElementById('mobile-badge-liked');
  const mobShop = document.getElementById('mobile-badge-shopping');
  mobLiked.textContent = likedCount;
  mobLiked.style.display = likedCount > 0 ? 'inline-block' : 'none';
  mobShop.textContent = planCount;
  mobShop.style.display = planCount > 0 ? 'inline-block' : 'none';
}

// ==================== TAB NAVIGATION ====================
function switchTab(tabName) {
  ui.activeTab = tabName;
  document.querySelectorAll('.view').forEach((v) => v.classList.remove('is-active'));
  document.getElementById(`view-${tabName}`)?.classList.add('is-active');

  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.tab === tabName);
  });

  if (tabName === 'discover') {
    renderDiscover();
  } else if (tabName === 'recipes') {
    renderRecipesView();
  } else if (tabName === 'shopping') {
    renderShoppingView();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== VIEW 1: DISCOVER / SWIPE ====================
function renderTasteSummary() {
  const container = document.getElementById('taste-summary-card');
  const liked = state.likedIds.map((id) => RECIPES_BY_ID.get(id)).filter(Boolean);

  if (liked.length === 0) {
    container.innerHTML = `
      <div class="taste-summary-title">Profil de goûts</div>
      <div class="taste-pills">
        <span class="taste-pill taste-pill--muted">Swipez 2–3 plats pour révéler vos préférences</span>
      </div>
    `;
    return;
  }

  const { flavorWeights } = computeTasteScores();
  const topFlavors = Object.entries(flavorWeights)
    .filter(([, score]) => score > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([flavor]) => flavor);

  const avgKcal = Math.round(liked.reduce((s, r) => s + r.nutrition.kcal, 0) / liked.length);
  const avgProt = Math.round(liked.reduce((s, r) => s + r.nutrition.protein, 0) / liked.length);

  container.innerHTML = `
    <div class="taste-summary-title">Vos goûts enregistrés (${liked.length} validée${liked.length > 1 ? 's' : ''})</div>
    <div class="taste-pills">
      ${topFlavors.map((f) => `<span class="taste-pill">✦ ${escapeHtml(f)}</span>`).join('')}
      <span class="taste-pill taste-pill--muted">Moy. ${avgKcal} kcal · ${avgProt}g prot</span>
    </div>
  `;
}

function renderSwipeCategoryFilters() {
  const container = document.getElementById('swipe-category-filters');
  const allCount = getSwipeQueue('all').length;

  const chips = [
    `<button class="filter-chip ${ui.swipeCategory === 'all' ? 'is-active' : ''}" data-swipe-cat="all" type="button">
      Toutes <span class="chip-count">${allCount}</span>
    </button>`
  ];

  for (const cat of CATEGORIES) {
    const count = getSwipeQueue(cat.id).length;
    chips.push(`
      <button class="filter-chip ${ui.swipeCategory === cat.id ? 'is-active' : ''}" data-swipe-cat="${cat.id}" type="button">
        <span>${cat.icon}</span> ${escapeHtml(cat.label)} <span class="chip-count">${count}</span>
      </button>
    `);
  }

  container.innerHTML = chips.join('');
}

function buildSwipeCardHtml(recipe, rankClass) {
  const cat = CATEGORIES_BY_ID.get(recipe.category);
  const ingPreview = recipe.ingredients.slice(0, 5).map((i) => i.name).join(', ');
  return `
    <article class="swipe-card ${rankClass}" data-recipe-id="${recipe.id}">
      <div class="swipe-stamp swipe-stamp--like">J'AIME ✓</div>
      <div class="swipe-stamp swipe-stamp--nope">PASSER ✕</div>
      <div class="swipe-card-media">
        <img src="${recipe.image}" alt="${escapeHtml(recipe.title)}" draggable="false">
        <div class="card-top-badges">
          <span class="cat-badge">${cat.icon} ${escapeHtml(cat.label)}</span>
          <span class="time-badge">⏱ ${totalTime(recipe)} min</span>
        </div>
        <div class="card-bottom-macros">
          <span class="macro-pill macro-pill--kcal">${recipe.nutrition.kcal} kcal</span>
          <span class="macro-pill macro-pill--prot">${recipe.nutrition.protein} g prot</span>
          <span class="macro-pill">${recipe.nutrition.fiber} g fibres</span>
        </div>
      </div>
      <div class="swipe-card-body">
        <div>
          <h2 class="swipe-card-title">${escapeHtml(recipe.title)}</h2>
          <p class="swipe-card-sub">${escapeHtml(recipe.subtitle)}</p>
          <div class="card-tags">
            ${recipe.tags.slice(0, 3).map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`).join('')}
          </div>
        </div>
        <div class="card-ingredients-preview">
          <strong>Ingrédients clés :</strong> ${escapeHtml(ingPreview)}…
        </div>
      </div>
    </article>
  `;
}

function renderDiscover() {
  renderTasteSummary();
  renderSwipeCategoryFilters();

  const queue = getSwipeQueue(ui.swipeCategory);
  const deck = document.getElementById('card-deck');
  const totalEligible = RECIPES.filter(
    (r) => matchesDietaryPrefs(r) && (ui.swipeCategory === 'all' || r.category === ui.swipeCategory)
  ).length;
  const swipedCount = Math.max(0, totalEligible - queue.length);
  const pct = totalEligible > 0 ? Math.round((swipedCount / totalEligible) * 100) : 100;

  document.getElementById('swipe-counter-label').textContent =
    queue.length > 0
      ? `${queue.length} recette${queue.length > 1 ? 's' : ''} restante${queue.length > 1 ? 's' : ''} · ${state.likedIds.length} validée${state.likedIds.length > 1 ? 's' : ''}`
      : 'Toutes les recettes de cette sélection ont été explorées !';
  document.getElementById('swipe-progress-fill').style.width = `${pct}%`;

  const hasCards = queue.length > 0;
  document.getElementById('btn-undo').disabled = state.swipeHistory.length === 0;
  document.getElementById('btn-nope').disabled = !hasCards;
  document.getElementById('btn-like').disabled = !hasCards;
  document.getElementById('btn-peek').disabled = !hasCards;

  if (!hasCards) {
    deck.innerHTML = `
      <div class="deck-empty">
        <div class="deck-empty-icon">🌿</div>
        <h2>Sélection terminée !</h2>
        <p>Vous avez validé <strong>${state.likedIds.length} recette${state.likedIds.length > 1 ? 's' : ''}</strong> équilibrée${state.likedIds.length > 1 ? 's' : ''}. Consultez vos fiches par catégorie ou revoyez les plats passés.</p>
        <div class="deck-empty-actions">
          <button class="btn btn--primary" id="empty-go-recipes" type="button">Voir mes recettes validées</button>
          ${state.dislikedIds.length > 0 ? '<button class="btn btn--secondary" id="empty-review-skipped" type="button">↺ Revoir les recettes passées</button>' : ''}
          ${ui.swipeCategory !== 'all' ? '<button class="btn btn--ghost" id="empty-all-cats" type="button">Explorer toutes les catégories</button>' : ''}
        </div>
      </div>
    `;
    deck.querySelector('#empty-go-recipes')?.addEventListener('click', () => switchTab('recipes'));
    deck.querySelector('#empty-review-skipped')?.addEventListener('click', resetSkippedRecipes);
    deck.querySelector('#empty-all-cats')?.addEventListener('click', () => {
      ui.swipeCategory = 'all';
      renderDiscover();
    });
    return;
  }

  const visible = queue.slice(0, 3);
  const rankClasses = ['is-top', 'is-second', 'is-third'];
  deck.innerHTML = visible
    .map((recipe, idx) => buildSwipeCardHtml(recipe, rankClasses[idx]))
    .reverse()
    .join('');

  const topCard = deck.querySelector('.swipe-card.is-top');
  if (topCard) attachCardDrag(topCard);
}

function attachCardDrag(card) {
  let startX = 0;
  let startY = 0;
  let dx = 0;
  let dy = 0;
  let dragging = false;
  let moved = false;

  const likeStamp = card.querySelector('.swipe-stamp--like');
  const nopeStamp = card.querySelector('.swipe-stamp--nope');

  const onPointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    dragging = true;
    moved = false;
    startX = e.clientX;
    startY = e.clientY;
    dx = 0;
    dy = 0;
    card.classList.add('is-dragging');
    card.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!dragging) return;
    dx = e.clientX - startX;
    dy = e.clientY - startY;
    if (Math.abs(dx) > 6 || Math.abs(dy) > 6) moved = true;

    const rotate = dx * 0.055;
    card.style.transform = `translate(${dx}px, ${dy * 0.25}px) rotate(${rotate}deg)`;

    const ratio = Math.min(1, Math.abs(dx) / 110);
    if (dx > 12) {
      likeStamp.style.opacity = String(ratio);
      nopeStamp.style.opacity = '0';
    } else if (dx < -12) {
      nopeStamp.style.opacity = String(ratio);
      likeStamp.style.opacity = '0';
    } else {
      likeStamp.style.opacity = '0';
      nopeStamp.style.opacity = '0';
    }
  };

  const onPointerUp = (e) => {
    if (!dragging) return;
    dragging = false;
    card.classList.remove('is-dragging');
    if (card.hasPointerCapture(e.pointerId)) {
      card.releasePointerCapture(e.pointerId);
    }

    const threshold = 95;
    if (dx > threshold) {
      commitSwipe('like', card);
    } else if (dx < -threshold) {
      commitSwipe('dislike', card);
    } else {
      card.style.transform = '';
      likeStamp.style.opacity = '0';
      nopeStamp.style.opacity = '0';
      if (!moved) {
        openRecipeModal(card.dataset.recipeId);
      }
    }
  };

  card.addEventListener('pointerdown', onPointerDown);
  card.addEventListener('pointermove', onPointerMove);
  card.addEventListener('pointerup', onPointerUp);
  card.addEventListener('pointercancel', onPointerUp);
}

let isAnimatingSwipe = false;

function commitSwipe(action, cardEl = null) {
  if (isAnimatingSwipe) return;
  const deck = document.getElementById('card-deck');
  const topCard = cardEl || deck.querySelector('.swipe-card.is-top');
  if (!topCard) return;

  const recipeId = topCard.dataset.recipeId;
  const recipe = RECIPES_BY_ID.get(recipeId);
  if (!recipe) return;

  isAnimatingSwipe = true;
  const likeStamp = topCard.querySelector('.swipe-stamp--like');
  const nopeStamp = topCard.querySelector('.swipe-stamp--nope');
  if (action === 'like') {
    likeStamp.style.opacity = '1';
    topCard.classList.add('fly-right');
  } else {
    nopeStamp.style.opacity = '1';
    topCard.classList.add('fly-left');
  }

  state.likedIds = state.likedIds.filter((id) => id !== recipeId);
  state.dislikedIds = state.dislikedIds.filter((id) => id !== recipeId);

  if (action === 'like') {
    state.likedIds.unshift(recipeId);
    showToast(`♥ "${recipe.title}" ajoutée à Mes Recettes`);
  } else {
    state.dislikedIds.unshift(recipeId);
  }

  state.swipeHistory.push({ id: recipeId, action });
  if (state.swipeHistory.length > 60) state.swipeHistory.shift();
  persist();

  setTimeout(() => {
    isAnimatingSwipe = false;
    renderDiscover();
  }, 300);
}

function undoLastSwipe() {
  if (state.swipeHistory.length === 0) return;
  const last = state.swipeHistory.pop();
  state.likedIds = state.likedIds.filter((id) => id !== last.id);
  state.dislikedIds = state.dislikedIds.filter((id) => id !== last.id);
  persist();
  showToast('↺ Dernier swipe annulé');
  renderDiscover();
}

function resetSkippedRecipes() {
  state.dislikedIds = [];
  state.swipeHistory = state.swipeHistory.filter((h) => h.action === 'like');
  persist();
  showToast('Les recettes passées sont de retour dans le deck !');
  renderDiscover();
}

// ==================== VIEW 2: RECIPES BY CATEGORY ====================
function renderRecipesCategoryFilters(baseRecipes) {
  const container = document.getElementById('recipes-category-filters');
  const chips = [
    `<button class="filter-chip ${ui.recipesCategory === 'all' ? 'is-active' : ''}" data-rec-cat="all" type="button">
      Toutes <span class="chip-count">${baseRecipes.length}</span>
    </button>`
  ];

  for (const cat of CATEGORIES) {
    const count = baseRecipes.filter((r) => r.category === cat.id).length;
    chips.push(`
      <button class="filter-chip ${ui.recipesCategory === cat.id ? 'is-active' : ''}" data-rec-cat="${cat.id}" type="button">
        <span>${cat.icon}</span> ${escapeHtml(cat.label)} <span class="chip-count">${count}</span>
      </button>
    `);
  }
  container.innerHTML = chips.join('');
}

function buildRecipeCardHtml(recipe) {
  const isLiked = state.likedIds.includes(recipe.id);
  const inCart = Boolean(state.shoppingPlan[recipe.id]);
  const cat = CATEGORIES_BY_ID.get(recipe.category);

  return `
    <article class="recipe-card" data-open-recipe="${recipe.id}">
      <div class="recipe-card-img">
        <img src="${recipe.image}" alt="${escapeHtml(recipe.title)}" loading="lazy">
        <div class="recipe-card-overlay">
          <span class="cat-badge">${cat.icon} ${escapeHtml(cat.label)}</span>
          <button class="fav-pill-btn ${isLiked ? 'is-liked' : ''}" data-toggle-like="${recipe.id}" type="button" title="${isLiked ? 'Retirer des validées' : 'Valider cette recette'}" aria-label="Valider ou retirer">
            ${isLiked ? '♥' : '♡'}
          </button>
        </div>
      </div>
      <div class="recipe-card-body">
        <div class="recipe-card-macros">
          <span class="kcal-tag">${recipe.nutrition.kcal} kcal</span>
          <span class="prot-tag">${recipe.nutrition.protein} g prot</span>
          <span class="time-tag">⏱ ${totalTime(recipe)} min</span>
        </div>
        <h3 class="recipe-card-title">${escapeHtml(recipe.title)}</h3>
        <p class="recipe-card-sub">${escapeHtml(recipe.subtitle)}</p>
        <div class="card-tags">
          ${recipe.tags.slice(0, 3).map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`).join('')}
        </div>
        <div class="recipe-card-footer">
          <span class="view-link-hint">Voir la fiche →</span>
          <button class="cart-toggle-btn ${inCart ? 'is-in-cart' : ''}" data-toggle-cart="${recipe.id}" type="button">
            ${inCart ? '✓ Aux courses' : '+ Courses'}
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderRecipesView() {
  document.querySelectorAll('[data-scope]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.scope === ui.recipesScope);
  });

  const baseRecipes =
    ui.recipesScope === 'liked'
      ? state.likedIds.map((id) => RECIPES_BY_ID.get(id)).filter(Boolean)
      : [...RECIPES];

  renderRecipesCategoryFilters(baseRecipes);

  const container = document.getElementById('recipes-content');

  if (ui.recipesScope === 'liked' && baseRecipes.length === 0) {
    container.innerHTML = `
      <div class="empty-state-box">
        <h3>Votre carnet est encore vide</h3>
        <p>Swipez à droite sur les plats qui vous donnent envie dans l’onglet <strong>Découvrir</strong> pour les classer automatiquement ici par catégorie.</p>
        <div class="empty-state-actions">
          <button class="btn btn--primary" id="btn-go-swipe" type="button">✦ Commencer à swiper</button>
          <button class="btn btn--secondary" id="btn-seed-starter" type="button">✨ Valider 6 recettes équilibrées de départ</button>
          <button class="btn btn--ghost" id="btn-browse-all" type="button">Parcourir les ${RECIPES.length} recettes</button>
        </div>
      </div>
    `;
    container.querySelector('#btn-go-swipe')?.addEventListener('click', () => switchTab('discover'));
    container.querySelector('#btn-browse-all')?.addEventListener('click', () => {
      ui.recipesScope = 'all';
      renderRecipesView();
    });
    container.querySelector('#btn-seed-starter')?.addEventListener('click', () => {
      const starters = [
        'bowl-skyr-framboises-chia',
        'buddha-bowl-quinoa-pois-chiches',
        'dahl-lentilles-corail-coco-epinards',
        'veloute-emeraude-petits-pois-menthe-skyr',
        'wrap-complet-houmous-crudites-feta',
        'pudding-chia-vanille-fruits-rouges'
      ];
      for (const id of starters) {
        if (!state.likedIds.includes(id)) state.likedIds.push(id);
        state.dislikedIds = state.dislikedIds.filter((x) => x !== id);
      }
      persist();
      showToast('6 recettes équilibrées ajoutées à votre carnet !');
      renderRecipesView();
    });
    return;
  }

  const query = ui.recipesSearch.trim().toLowerCase();
  let filtered = baseRecipes.filter((r) => {
    if (ui.recipesCategory !== 'all' && r.category !== ui.recipesCategory) return false;
    if (ui.recipesTag !== 'all' && !r.tags.includes(ui.recipesTag)) return false;
    if (query) {
      const hay = `${r.title} ${r.subtitle} ${r.tags.join(' ')} ${r.ingredients.map((i) => i.name).join(' ')}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state-box">
        <h3>Aucune recette ne correspond</h3>
        <p>Essayez d’effacer un filtre ou de basculer sur le catalogue complet de ${RECIPES.length} plats.</p>
        <div class="empty-state-actions">
          <button class="btn btn--secondary" id="btn-clear-rec-filters" type="button">Réinitialiser les filtres</button>
        </div>
      </div>
    `;
    container.querySelector('#btn-clear-rec-filters')?.addEventListener('click', () => {
      ui.recipesCategory = 'all';
      ui.recipesTag = 'all';
      ui.recipesSearch = '';
      document.getElementById('recipe-search').value = '';
      document.getElementById('recipe-tag-filter').value = 'all';
      renderRecipesView();
    });
    return;
  }

  if (ui.recipesSort === 'category') {
    const blocks = CATEGORIES.map((cat) => {
      const items = filtered.filter((r) => r.category === cat.id);
      if (items.length === 0) return '';
      return `
        <section class="category-block">
          <div class="category-block-head">
            <div class="category-block-title">
              <h2>${cat.icon} ${escapeHtml(cat.label)}</h2>
              <span class="count-chip">${items.length}</span>
            </div>
            <span class="category-block-desc">${escapeHtml(cat.description)}</span>
          </div>
          <div class="recipe-grid">
            ${items.map(buildRecipeCardHtml).join('')}
          </div>
        </section>
      `;
    }).join('');
    container.innerHTML = blocks;
  } else {
    filtered = [...filtered].sort((a, b) => {
      if (ui.recipesSort === 'kcal-asc') return a.nutrition.kcal - b.nutrition.kcal;
      if (ui.recipesSort === 'protein-desc') return b.nutrition.protein - a.nutrition.protein;
      if (ui.recipesSort === 'time-asc') return totalTime(a) - totalTime(b);
      return 0;
    });
    container.innerHTML = `
      <section class="category-block">
        <div class="recipe-grid">${filtered.map(buildRecipeCardHtml).join('')}</div>
      </section>
    `;
  }
}

// ==================== RECIPE DETAIL MODAL ====================
function openRecipeModal(recipeId) {
  const recipe = RECIPES_BY_ID.get(recipeId);
  if (!recipe) return;

  ui.modalRecipeId = recipeId;
  ui.modalServings = state.shoppingPlan[recipeId] || recipe.servings;
  renderRecipeModalContent();

  const modal = document.getElementById('recipe-modal');
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeRecipeModal() {
  document.getElementById('recipe-modal').hidden = true;
  document.body.style.overflow = '';
  ui.modalRecipeId = null;
}

function renderRecipeModalContent() {
  const recipe = RECIPES_BY_ID.get(ui.modalRecipeId);
  if (!recipe) return;

  const cat = CATEGORIES_BY_ID.get(recipe.category);
  const ratio = ui.modalServings / recipe.servings;
  const isLiked = state.likedIds.includes(recipe.id);
  const inCart = Boolean(state.shoppingPlan[recipe.id]);

  const body = document.getElementById('recipe-modal-body');
  body.innerHTML = `
    <div class="recipe-hero">
      <img src="${recipe.image}" alt="${escapeHtml(recipe.title)}">
      <div class="recipe-hero-caption">
        <span class="cat-badge">${cat.icon} ${escapeHtml(cat.label)} · ⏱ ${totalTime(recipe)} min · ${recipe.difficulty}</span>
        <h2 id="modal-recipe-title">${escapeHtml(recipe.title)}</h2>
        <p>${escapeHtml(recipe.subtitle)}</p>
      </div>
    </div>

    <div class="recipe-modal-inner">
      <div class="card-tags" style="margin-bottom: 16px;">
        ${recipe.tags.map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`).join('')}
      </div>

      <div class="macro-grid">
        <div class="macro-box macro-box--kcal"><strong>${recipe.nutrition.kcal}</strong><span>kcal / pers.</span></div>
        <div class="macro-box"><strong>${recipe.nutrition.protein} g</strong><span>Protéines</span></div>
        <div class="macro-box"><strong>${recipe.nutrition.carbs} g</strong><span>Glucides</span></div>
        <div class="macro-box"><strong>${recipe.nutrition.fat} g</strong><span>Lipides</span></div>
        <div class="macro-box"><strong>${recipe.nutrition.fiber} g</strong><span>Fibres</span></div>
      </div>

      <div class="recipe-columns">
        <div>
          <div class="recipe-col-head">
            <h3>Ingrédients</h3>
            <div class="stepper" aria-label="Nombre de portions">
              <button type="button" id="modal-servings-minus" aria-label="Réduire les portions">−</button>
              <span>${ui.modalServings} pers.</span>
              <button type="button" id="modal-servings-plus" aria-label="Augmenter les portions">+</button>
            </div>
          </div>
          <ul class="ingredients-ul">
            ${recipe.ingredients
              .map((ing) => {
                const scaled = ing.qty * ratio;
                return `
                  <li>
                    <span>${escapeHtml(ing.name)}</span>
                    <strong>${formatQty(scaled)} ${escapeHtml(formatUnit(scaled, ing.unit))}</strong>
                  </li>
                `;
              })
              .join('')}
          </ul>
        </div>

        <div>
          <div class="recipe-col-head">
            <h3>Préparation</h3>
            <span class="panel-meta">Prép. ${recipe.prepTime} min · Cuisson ${recipe.cookTime} min</span>
          </div>
          <ol class="steps-ol">
            ${recipe.steps.map((s) => `<li><span>${escapeHtml(s)}</span></li>`).join('')}
          </ol>
        </div>
      </div>

      <div class="tip-callout">
        <strong>🌿 Astuce équilibre &amp; minceur</strong>
        ${escapeHtml(recipe.tip)}
      </div>

      <div class="recipe-modal-footer">
        <button class="btn ${isLiked ? 'btn--secondary' : 'btn--ghost'}" id="modal-btn-like" type="button">
          ${isLiked ? '♥ Recette validée' : '♡ Valider dans Mes Recettes'}
        </button>
        <button class="btn ${inCart ? 'btn--secondary' : 'btn--primary'}" id="modal-btn-cart" type="button">
          ${inCart ? `✓ Dans les courses (${state.shoppingPlan[recipe.id]} pers.) — Retirer` : `🛒 Ajouter aux courses (${ui.modalServings} pers.)`}
        </button>
      </div>
    </div>
  `;

  body.querySelector('#modal-servings-minus').addEventListener('click', () => {
    if (ui.modalServings > 1) {
      ui.modalServings -= 1;
      if (state.shoppingPlan[recipe.id]) {
        state.shoppingPlan[recipe.id] = ui.modalServings;
        persist();
      }
      renderRecipeModalContent();
    }
  });

  body.querySelector('#modal-servings-plus').addEventListener('click', () => {
    if (ui.modalServings < 12) {
      ui.modalServings += 1;
      if (state.shoppingPlan[recipe.id]) {
        state.shoppingPlan[recipe.id] = ui.modalServings;
        persist();
      }
      renderRecipeModalContent();
    }
  });

  body.querySelector('#modal-btn-like').addEventListener('click', () => {
    toggleLikeRecipe(recipe.id);
    renderRecipeModalContent();
  });

  body.querySelector('#modal-btn-cart').addEventListener('click', () => {
    if (state.shoppingPlan[recipe.id]) {
      delete state.shoppingPlan[recipe.id];
      showToast(`Retirée des courses : ${recipe.title}`);
    } else {
      state.shoppingPlan[recipe.id] = ui.modalServings;
      showToast(`🛒 Ajoutée aux courses (${ui.modalServings} pers.)`);
    }
    persist();
    renderRecipeModalContent();
    if (ui.activeTab === 'recipes') renderRecipesView();
    if (ui.activeTab === 'shopping') renderShoppingView();
  });
}

function toggleLikeRecipe(recipeId) {
  const recipe = RECIPES_BY_ID.get(recipeId);
  if (!recipe) return;

  if (state.likedIds.includes(recipeId)) {
    state.likedIds = state.likedIds.filter((id) => id !== recipeId);
    showToast(`Retirée de Mes Recettes : ${recipe.title}`);
  } else {
    state.likedIds.unshift(recipeId);
    state.dislikedIds = state.dislikedIds.filter((id) => id !== recipeId);
    showToast(`♥ Ajoutée à Mes Recettes : ${recipe.title}`);
  }
  persist();
  if (ui.activeTab === 'recipes') renderRecipesView();
  if (ui.activeTab === 'discover') renderDiscover();
  if (ui.activeTab === 'shopping') renderShoppingView();
}

function toggleCartRecipe(recipeId) {
  const recipe = RECIPES_BY_ID.get(recipeId);
  if (!recipe) return;

  if (state.shoppingPlan[recipeId]) {
    delete state.shoppingPlan[recipeId];
    showToast(`Retirée des courses : ${recipe.title}`);
  } else {
    state.shoppingPlan[recipeId] = recipe.servings;
    showToast(`🛒 "${recipe.title}" ajoutée aux courses`);
  }
  persist();
  if (ui.activeTab === 'recipes') renderRecipesView();
  if (ui.activeTab === 'shopping') renderShoppingView();
}

// ==================== VIEW 3: SHOPPING LIST ====================
function buildAggregatedGroceries() {
  // Aggregate by normalized ingredient name + aisle, merging identical units
  const byKey = new Map();

  for (const [recipeId, plannedServings] of Object.entries(state.shoppingPlan)) {
    const recipe = RECIPES_BY_ID.get(recipeId);
    if (!recipe) continue;
    const factor = plannedServings / recipe.servings;

    for (const ing of recipe.ingredients) {
      const normName = ing.name.trim().toLowerCase();
      const key = `${ing.aisle}||${normName}`;
      if (!byKey.has(key)) {
        byKey.set(key, {
          key,
          name: ing.name,
          aisle: ing.aisle,
          units: new Map(), // unit -> totalQty
          sources: new Set()
        });
      }
      const entry = byKey.get(key);
      const prev = entry.units.get(ing.unit) || 0;
      entry.units.set(ing.unit, prev + ing.qty * factor);
      entry.sources.add(recipe.title);
    }
  }

  const grouped = new Map();
  for (const aisle of AISLE_ORDER) grouped.set(aisle, []);

  for (const item of byKey.values()) {
    const qtyParts = [];
    for (const [unit, total] of item.units.entries()) {
      qtyParts.push(`${formatQty(total)} ${formatUnit(total, unit)}`.trim());
    }
    const list = grouped.get(item.aisle) || [];
    list.push({
      key: item.key,
      name: item.name,
      qtyText: qtyParts.join(' + '),
      sources: Array.from(item.sources)
    });
    grouped.set(item.aisle, list);
  }

  // Sort items alphabetically within each aisle
  for (const [aisle, items] of grouped.entries()) {
    items.sort((a, b) => a.name.localeCompare(b.name, 'fr'));
    grouped.set(aisle, items);
  }

  return grouped;
}

function renderShoppingView() {
  const planEntries = Object.entries(state.shoppingPlan)
    .map(([id, servings]) => ({ recipe: RECIPES_BY_ID.get(id), servings }))
    .filter((x) => Boolean(x.recipe));

  document.getElementById('menu-recipe-count').textContent = planEntries.length;

  // Menu stats
  const statsEl = document.getElementById('menu-stats');
  if (planEntries.length > 0) {
    const totalPortions = planEntries.reduce((s, p) => s + p.servings, 0);
    const avgKcal = Math.round(
      planEntries.reduce((s, p) => s + p.recipe.nutrition.kcal, 0) / planEntries.length
    );
    const avgProt = Math.round(
      planEntries.reduce((s, p) => s + p.recipe.nutrition.protein, 0) / planEntries.length
    );
    statsEl.innerHTML = `
      <div class="mini-stat"><strong>${totalPortions}</strong><span>Portions totales</span></div>
      <div class="mini-stat"><strong>${avgKcal} kcal</strong><span>Moy. / repas</span></div>
      <div class="mini-stat"><strong>${avgProt} g</strong><span>Protéines moy.</span></div>
    `;
  } else {
    statsEl.innerHTML = '';
  }

  // Planned recipes list
  const plannedEl = document.getElementById('planned-recipes-list');
  if (planEntries.length === 0) {
    plannedEl.innerHTML = `
      <div class="empty-state-box" style="padding: 24px 16px; margin: 0;">
        <h3 style="font-size: 1.05rem;">Aucune recette sélectionnée</h3>
        <p style="margin-bottom: 0; font-size: 0.85rem;">Ajoutez des plats ci-dessous ou cliquez sur <strong>« Suggérer 4 repas équilibrés »</strong> pour générer votre liste automatiquement.</p>
      </div>
    `;
  } else {
    plannedEl.innerHTML = planEntries
      .map(({ recipe, servings }) => `
        <div class="planned-item">
          <img src="${recipe.image}" alt="${escapeHtml(recipe.title)}" data-open-recipe="${recipe.id}">
          <div class="planned-item-info">
            <div class="planned-item-title" data-open-recipe="${recipe.id}">${escapeHtml(recipe.title)}</div>
            <div class="planned-item-meta">${recipe.nutrition.kcal} kcal · ${recipe.nutrition.protein} g prot / pers.</div>
          </div>
          <div class="stepper">
            <button type="button" data-plan-dec="${recipe.id}" aria-label="Moins">−</button>
            <span>${servings} pers.</span>
            <button type="button" data-plan-inc="${recipe.id}" aria-label="Plus">+</button>
          </div>
          <button type="button" class="remove-plan-btn" data-plan-remove="${recipe.id}" title="Retirer" aria-label="Retirer cette recette">✕</button>
        </div>
      `)
      .join('');
  }

  // Picker list
  renderShoppingPicker();

  // Auto-generated grocery list
  const grouped = buildAggregatedGroceries();
  const groceryContainer = document.getElementById('grocery-list-container');

  let totalItems = 0;
  let checkedCount = 0;
  const sectionsHtml = [];

  for (const [aisle, items] of grouped.entries()) {
    if (items.length === 0) continue;
    totalItems += items.length;
    const aisleChecked = items.filter((it) => state.checkedItems[it.key]).length;
    checkedCount += aisleChecked;

    sectionsHtml.push(`
      <div class="aisle-group">
        <div class="aisle-title">
          <span>${escapeHtml(aisle)}</span>
          <span>${aisleChecked}/${items.length}</span>
        </div>
        ${items
          .map((item) => {
            const checked = Boolean(state.checkedItems[item.key]);
            return `
              <label class="grocery-row ${checked ? 'is-checked' : ''}">
                <input type="checkbox" data-check-item="${escapeHtml(item.key)}" ${checked ? 'checked' : ''}>
                <div class="grocery-row-text">
                  <div class="grocery-row-main">
                    <span>${escapeHtml(item.name)}</span>
                    <span class="grocery-qty">${escapeHtml(item.qtyText)}</span>
                  </div>
                  <div class="grocery-sources">${escapeHtml(item.sources.join(' · '))}</div>
                </div>
              </label>
            `;
          })
          .join('')}
      </div>
    `);
  }

  // Custom extra items
  if (state.customItems.length > 0) {
    totalItems += state.customItems.length;
    const customChecked = state.customItems.filter((c) => c.checked).length;
    checkedCount += customChecked;
    sectionsHtml.push(`
      <div class="aisle-group">
        <div class="aisle-title">
          <span>Ajouts personnels</span>
          <span>${customChecked}/${state.customItems.length}</span>
        </div>
        ${state.customItems
          .map(
            (c) => `
          <div class="grocery-row ${c.checked ? 'is-checked' : ''}">
            <input type="checkbox" data-check-custom="${c.id}" ${c.checked ? 'checked' : ''}>
            <div class="grocery-row-text">
              <div class="grocery-row-main">
                <span>${escapeHtml(c.label)}</span>
              </div>
            </div>
            <button type="button" class="remove-plan-btn" data-remove-custom="${c.id}" aria-label="Supprimer">✕</button>
          </div>
        `
          )
          .join('')}
      </div>
    `);
  }

  const pct = totalItems > 0 ? Math.round((checkedCount / totalItems) * 100) : 0;
  document.getElementById('grocery-progress-fill').style.width = `${pct}%`;
  document.getElementById('grocery-progress-text').textContent =
    totalItems > 0
      ? `${checkedCount} / ${totalItems} article${totalItems > 1 ? 's' : ''} dans le panier (${pct} %)`
      : 'Ajoutez une recette pour générer la liste automatiquement';

  if (sectionsHtml.length === 0) {
    groceryContainer.innerHTML = `
      <div class="empty-state-box" style="padding: 36px 20px; margin: 0;">
        <h3 style="font-size: 1.1rem;">Votre liste est prête à être générée</h3>
        <p style="margin-bottom: 0; font-size: 0.86rem;">Dès que vous ajoutez une ou plusieurs recettes à gauche, tous les ingrédients sont additionnés et rangés automatiquement par rayon.</p>
      </div>
    `;
  } else {
    groceryContainer.innerHTML = sectionsHtml.join('');
  }
}

function renderShoppingPicker() {
  document.querySelectorAll('[data-picker-scope]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.pickerScope === ui.pickerScope);
  });

  const pool =
    ui.pickerScope === 'liked'
      ? state.likedIds.map((id) => RECIPES_BY_ID.get(id)).filter(Boolean)
      : RECIPES;

  const q = ui.pickerSearch.trim().toLowerCase();
  const filtered = pool.filter((r) => !q || r.title.toLowerCase().includes(q));
  const listEl = document.getElementById('picker-recipes-list');

  if (ui.pickerScope === 'liked' && pool.length === 0) {
    listEl.innerHTML = `
      <p class="panel-meta" style="padding: 8px 4px;">
        Aucune recette validée pour le moment. Basculez sur <strong>Toutes (${RECIPES.length})</strong> ou swipez dans Découvrir !
      </p>
    `;
    return;
  }

  if (filtered.length === 0) {
    listEl.innerHTML = `<p class="panel-meta" style="padding: 8px 4px;">Aucune recette trouvée.</p>`;
    return;
  }

  listEl.innerHTML = filtered
    .map((r) => {
      const inCart = Boolean(state.shoppingPlan[r.id]);
      const cat = CATEGORIES_BY_ID.get(r.category);
      return `
        <div class="picker-row">
          <div class="picker-row-info">
            <strong>${cat.icon} ${escapeHtml(r.title)}</strong>
            <small>${r.nutrition.kcal} kcal · ${r.nutrition.protein} g prot · ${r.servings} pers.</small>
          </div>
          <button type="button" class="cart-toggle-btn ${inCart ? 'is-in-cart' : ''}" data-picker-toggle="${r.id}">
            ${inCart ? '✓ Ajoutée' : '+ Ajouter'}
          </button>
        </div>
      `;
    })
    .join('');
}

function suggestBalancedMenu() {
  const preferredPool = state.likedIds.map((id) => RECIPES_BY_ID.get(id)).filter(Boolean);
  const pickFrom = (catId) => {
    const fromLiked = preferredPool.filter((r) => r.category === catId && !state.shoppingPlan[r.id]);
    const source = fromLiked.length > 0 ? fromLiked : RECIPES.filter((r) => r.category === catId && !state.shoppingPlan[r.id]);
    if (source.length === 0) return null;
    return source[Math.floor(Math.random() * source.length)];
  };

  const targetCats = ['petit-dejeuner', 'salades-bowls', 'plats-chauds', 'soupes-veloutes'];
  let added = 0;
  for (const c of targetCats) {
    const chosen = pickFrom(c);
    if (chosen) {
      state.shoppingPlan[chosen.id] = chosen.servings;
      added += 1;
    }
  }
  if (added > 0) {
    persist();
    renderShoppingView();
    showToast(`✨ ${added} repas équilibrés ajoutés à votre liste de courses !`);
  } else {
    showToast('Votre menu est déjà bien rempli !');
  }
}

async function copyGroceryList() {
  const grouped = buildAggregatedGroceries();
  const lines = ['🛒 LISTE DE COURSES — VERT & LÉGER', ''];

  const planTitles = Object.entries(state.shoppingPlan)
    .map(([id, serv]) => {
      const r = RECIPES_BY_ID.get(id);
      return r ? `• ${r.title} (${serv} pers.)` : null;
    })
    .filter(Boolean);

  if (planTitles.length === 0 && state.customItems.length === 0) {
    showToast('Ajoutez d’abord au moins une recette pour copier la liste.');
    return;
  }

  if (planTitles.length > 0) {
    lines.push('Recettes prévues :');
    lines.push(...planTitles, '');
  }

  for (const [aisle, items] of grouped.entries()) {
    if (items.length === 0) continue;
    lines.push(`=== ${aisle.toUpperCase()} ===`);
    for (const item of items) {
      const box = state.checkedItems[item.key] ? '[x]' : '[ ]';
      lines.push(`${box} ${item.name} — ${item.qtyText}`);
    }
    lines.push('');
  }

  if (state.customItems.length > 0) {
    lines.push('=== AJOUTS PERSONNELS ===');
    for (const c of state.customItems) {
      lines.push(`${c.checked ? '[x]' : '[ ]'} ${c.label}`);
    }
  }

  const text = lines.join('\n').trim();
  try {
    await navigator.clipboard.writeText(text);
    showToast('📋 Liste de courses copiée dans le presse-papiers !');
  } catch {
    showToast('Copie bloquée par le navigateur — utilisez Imprimer.');
  }
}

// ==================== PREFERENCES MODAL ====================
function openPrefsModal() {
  document.getElementById('pref-vegan-only').checked = state.preferences.veganOnly;
  document.getElementById('pref-gluten-free').checked = state.preferences.glutenFreeOnly;
  document.getElementById('pref-max-kcal').value = state.preferences.maxKcal;
  document.getElementById('pref-max-kcal-val').textContent = `${state.preferences.maxKcal} kcal`;

  const liked = state.likedIds.map((id) => RECIPES_BY_ID.get(id)).filter(Boolean);
  const { flavorWeights, categoryWeights } = computeTasteScores();

  const topCatId = Object.entries(categoryWeights).sort((a, b) => b[1] - a[1])[0]?.[0];
  const topCat = topCatId ? CATEGORIES_BY_ID.get(topCatId)?.label : 'Pas encore défini';

  const topFlavors = Object.entries(flavorWeights)
    .filter(([, s]) => s > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([f]) => f)
    .join(', ');

  const avgKcal = liked.length
    ? `${Math.round(liked.reduce((s, r) => s + r.nutrition.kcal, 0) / liked.length)} kcal`
    : '—';
  const avgProt = liked.length
    ? `${Math.round(liked.reduce((s, r) => s + r.nutrition.protein, 0) / liked.length)} g`
    : '—';

  document.getElementById('prefs-profile-stats').innerHTML = `
    <div class="profile-stat-card"><small>Recettes validées / passées</small><strong>${state.likedIds.length} validées · ${state.dislikedIds.length} passées</strong></div>
    <div class="profile-stat-card"><small>Catégorie favorite</small><strong>${escapeHtml(topCat)}</strong></div>
    <div class="profile-stat-card"><small>Saveurs préférées</small><strong>${escapeHtml(topFlavors || 'Swipez pour découvrir')}</strong></div>
    <div class="profile-stat-card"><small>Moyenne de vos plats</small><strong>${avgKcal} · ${avgProt} prot</strong></div>
  `;

  document.getElementById('prefs-modal').hidden = false;
  document.body.style.overflow = 'hidden';
}

function closePrefsModal() {
  document.getElementById('prefs-modal').hidden = true;
  document.body.style.overflow = '';
}

// ==================== EVENT WIRING ====================
function wireEvents() {
  // Navigation tabs
  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
  document.querySelector('.brand').addEventListener('click', (e) => {
    e.preventDefault();
    switchTab('discover');
  });

  // Swipe filters & buttons
  document.getElementById('swipe-category-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-swipe-cat]');
    if (!btn) return;
    ui.swipeCategory = btn.dataset.swipeCat;
    renderDiscover();
  });

  document.getElementById('btn-like').addEventListener('click', () => commitSwipe('like'));
  document.getElementById('btn-nope').addEventListener('click', () => commitSwipe('dislike'));
  document.getElementById('btn-undo').addEventListener('click', undoLastSwipe);
  document.getElementById('btn-shuffle-deck')?.addEventListener('click', () => {
    ui.shuffleSeed = Date.now() % 100000;
    renderDiscover();
    showToast('🎲 Ordre des recettes mélangé !');
  });
  document.getElementById('btn-peek').addEventListener('click', () => {
    const topCard = document.querySelector('#card-deck .swipe-card.is-top');
    if (topCard) openRecipeModal(topCard.dataset.recipeId);
  });

  // Keyboard shortcuts for Discover tab & modals
  document.addEventListener('keydown', (e) => {
    const isTyping = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
    if (e.key === 'Escape') {
      if (!document.getElementById('recipe-modal').hidden) closeRecipeModal();
      if (!document.getElementById('prefs-modal').hidden) closePrefsModal();
      return;
    }
    if (isTyping || !document.getElementById('recipe-modal').hidden || !document.getElementById('prefs-modal').hidden) {
      return;
    }
    if (ui.activeTab !== 'discover') return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      commitSwipe('like');
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      commitSwipe('dislike');
    } else if (e.key === 'ArrowUp' || e.key === 'Enter') {
      const topCard = document.querySelector('#card-deck .swipe-card.is-top');
      if (topCard) {
        e.preventDefault();
        openRecipeModal(topCard.dataset.recipeId);
      }
    } else if (e.key.toLowerCase() === 'z') {
      undoLastSwipe();
    }
  });

  // Recipes view controls
  document.querySelectorAll('[data-scope]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.recipesScope = btn.dataset.scope;
      renderRecipesView();
    });
  });

  document.getElementById('recipe-search').addEventListener('input', (e) => {
    ui.recipesSearch = e.target.value;
    renderRecipesView();
  });

  document.getElementById('recipe-tag-filter').addEventListener('change', (e) => {
    ui.recipesTag = e.target.value;
    renderRecipesView();
  });

  document.getElementById('recipe-sort').addEventListener('change', (e) => {
    ui.recipesSort = e.target.value;
    renderRecipesView();
  });

  document.getElementById('recipes-category-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-rec-cat]');
    if (!btn) return;
    ui.recipesCategory = btn.dataset.recCat;
    renderRecipesView();
  });

  // Delegated clicks inside Recipes grid
  document.getElementById('recipes-content').addEventListener('click', (e) => {
    const likeBtn = e.target.closest('[data-toggle-like]');
    if (likeBtn) {
      e.stopPropagation();
      toggleLikeRecipe(likeBtn.dataset.toggleLike);
      return;
    }
    const cartBtn = e.target.closest('[data-toggle-cart]');
    if (cartBtn) {
      e.stopPropagation();
      toggleCartRecipe(cartBtn.dataset.toggleCart);
      return;
    }
    const card = e.target.closest('[data-open-recipe]');
    if (card) {
      openRecipeModal(card.dataset.openRecipe);
    }
  });

  // Shopping view controls
  document.getElementById('btn-auto-plan').addEventListener('click', suggestBalancedMenu);
  document.getElementById('btn-copy-list').addEventListener('click', copyGroceryList);
  document.getElementById('btn-print-list').addEventListener('click', () => window.print());

  document.getElementById('btn-clear-menu').addEventListener('click', () => {
    if (Object.keys(state.shoppingPlan).length === 0) return;
    state.shoppingPlan = {};
    state.checkedItems = {};
    persist();
    renderShoppingView();
    showToast('Menu de la semaine vidé.');
  });

  document.getElementById('btn-uncheck-all').addEventListener('click', () => {
    state.checkedItems = {};
    state.customItems.forEach((c) => {
      c.checked = false;
    });
    persist();
    renderShoppingView();
  });

  document.getElementById('planned-recipes-list').addEventListener('click', (e) => {
    const dec = e.target.closest('[data-plan-dec]');
    if (dec) {
      const id = dec.dataset.planDec;
      if (state.shoppingPlan[id] > 1) {
        state.shoppingPlan[id] -= 1;
        persist();
        renderShoppingView();
      }
      return;
    }
    const inc = e.target.closest('[data-plan-inc]');
    if (inc) {
      const id = inc.dataset.planInc;
      if (state.shoppingPlan[id] < 12) {
        state.shoppingPlan[id] += 1;
        persist();
        renderShoppingView();
      }
      return;
    }
    const rem = e.target.closest('[data-plan-remove]');
    if (rem) {
      delete state.shoppingPlan[rem.dataset.planRemove];
      persist();
      renderShoppingView();
      return;
    }
    const open = e.target.closest('[data-open-recipe]');
    if (open) openRecipeModal(open.dataset.openRecipe);
  });

  document.querySelectorAll('[data-picker-scope]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.pickerScope = btn.dataset.pickerScope;
      renderShoppingPicker();
    });
  });

  document.getElementById('picker-search').addEventListener('input', (e) => {
    ui.pickerSearch = e.target.value;
    renderShoppingPicker();
  });

  document.getElementById('picker-recipes-list').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-picker-toggle]');
    if (!btn) return;
    toggleCartRecipe(btn.dataset.pickerToggle);
  });

  document.getElementById('custom-item-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('custom-item-input');
    const val = input.value.trim();
    if (!val) return;
    state.customItems.push({
      id: `custom_${Date.now()}`,
      label: val,
      checked: false
    });
    input.value = '';
    persist();
    renderShoppingView();
  });

  document.getElementById('grocery-list-container').addEventListener('change', (e) => {
    const autoCb = e.target.closest('[data-check-item]');
    if (autoCb) {
      const key = autoCb.dataset.checkItem;
      if (autoCb.checked) state.checkedItems[key] = true;
      else delete state.checkedItems[key];
      persist();
      renderShoppingView();
      return;
    }
    const customCb = e.target.closest('[data-check-custom]');
    if (customCb) {
      const item = state.customItems.find((c) => c.id === customCb.dataset.checkCustom);
      if (item) {
        item.checked = customCb.checked;
        persist();
        renderShoppingView();
      }
    }
  });

  document.getElementById('grocery-list-container').addEventListener('click', (e) => {
    const rem = e.target.closest('[data-remove-custom]');
    if (!rem) return;
    state.customItems = state.customItems.filter((c) => c.id !== rem.dataset.removeCustom);
    persist();
    renderShoppingView();
  });

  // Modals close
  document.getElementById('btn-close-recipe-modal').addEventListener('click', closeRecipeModal);
  document.getElementById('recipe-modal').addEventListener('click', (e) => {
    if (e.target.id === 'recipe-modal') closeRecipeModal();
  });

  document.getElementById('btn-open-prefs').addEventListener('click', openPrefsModal);
  document.getElementById('btn-close-prefs-modal').addEventListener('click', closePrefsModal);
  document.getElementById('prefs-modal').addEventListener('click', (e) => {
    if (e.target.id === 'prefs-modal') closePrefsModal();
  });

  // Preferences controls
  document.getElementById('pref-vegan-only').addEventListener('change', (e) => {
    state.preferences.veganOnly = e.target.checked;
    persist();
    renderDiscover();
  });
  document.getElementById('pref-gluten-free').addEventListener('change', (e) => {
    state.preferences.glutenFreeOnly = e.target.checked;
    persist();
    renderDiscover();
  });
  document.getElementById('pref-max-kcal').addEventListener('input', (e) => {
    state.preferences.maxKcal = Number(e.target.value);
    document.getElementById('pref-max-kcal-val').textContent = `${state.preferences.maxKcal} kcal`;
    persist();
    renderDiscover();
  });

  document.getElementById('btn-export-data').addEventListener('click', () => {
    exportStateFile(state);
    showToast('⬇ Préférences exportées en fichier JSON !');
  });

  document.getElementById('input-import-data').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      state = parseImportedState(text);
      persist();
      closePrefsModal();
      renderDiscover();
      renderRecipesView();
      renderShoppingView();
      showToast('⬆ Préférences importées avec succès !');
    } catch {
      showToast('Fichier invalide — impossible d’importer.');
    }
    e.target.value = '';
  });

  document.getElementById('btn-reset-skipped').addEventListener('click', () => {
    resetSkippedRecipes();
    closePrefsModal();
  });

  document.getElementById('btn-reset-all').addEventListener('click', () => {
    if (!window.confirm('Voulez-vous vraiment effacer toutes vos recettes validées, préférences et votre liste de courses ?')) {
      return;
    }
    state = cloneDefault();
    persist();
    closePrefsModal();
    renderDiscover();
    renderRecipesView();
    renderShoppingView();
    showToast('Toutes les préférences ont été réinitialisées.');
  });
}

// ==================== INIT ====================
wireEvents();
updateBadges();
renderDiscover();
})();
