(() => {
  "use strict";

  const CATEGORIES = [
    "Action",
    "Adventure",
    "Racing",
    "Puzzle",
    "Horror",
    "Sports",
    "Multiplayer",
    "Arcade",
    "Strategy",
    "Simulation",
  ];

  // Colorful SVG artwork data URIs for Phase 1 thumbnails (full-color art vs monochrome UI)
  function createThumbnailDataUrl(title, bgStart, bgEnd, accent) {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${bgStart}"/>
            <stop offset="100%" stop-color="${bgEnd}"/>
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill="url(#g)"/>
        <circle cx="500" cy="115" r="78" fill="${accent}" opacity="0.85"/>
        <polygon points="80,320 230,150 380,320" fill="${accent}" opacity="0.45"/>
        <rect x="60" y="64" width="170" height="36" rx="18" fill="#000000" opacity="0.45"/>
        <text x="60" y="245" fill="#ffffff" font-family="Arial, sans-serif" font-size="38" font-weight="700">${escapeSvg(title)}</text>
      </svg>
    `.trim();
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  function escapeSvg(str) {
    return str.replace(/[<>&"]/g, (ch) => ({
      "<": "&lt;",
      ">": "&gt;",
      "&": "&amp;",
      '"': "&quot;",
    }[ch]));
  }

  // Self-contained playable HTML5 Canvas games so "Play" loads real games immediately
  function buildPlayableGameHtml(gameId) {
    if (gameId === "neon-drift-sprint") {
      return `<!DOCTYPE html>
<html><head><meta charset="utf-8"><style>
html,body{margin:0;height:100%;background:#090d16;color:#fff;font-family:sans-serif;overflow:hidden}
canvas{display:block;width:100vw;height:100vh}
.hud{position:fixed;top:12px;left:12px;background:rgba(0,0,0,.6);padding:8px 14px;border-radius:999px;font-size:14px}
</style></head><body>
<div class="hud">Score: <span id="s">0</span> &bull; Move: Left/Right or Drag</div>
<canvas id="c"></canvas>
<script>
const c=document.getElementById('c'),x=c.getContext('2d'),sEl=document.getElementById('s');
let w,h,px,score=0,speed=5,obs=[],keys={},alive=true;
function resize(){w=c.width=window.innerWidth;h=c.height=window.innerHeight;if(px==null)px=w/2;}
resize();window.addEventListener('resize',resize);
window.addEventListener('keydown',e=>keys[e.key]=true);
window.addEventListener('keyup',e=>keys[e.key]=false);
c.addEventListener('pointermove',e=>{if(e.buttons)px=e.clientX;});
function spawn(){obs.push({x:Math.random()*(w-90)+45,y:-40,w:42,h:64,col:['#ff4d6d','#ffb703','#38bdf8'][Math.floor(Math.random()*3)]});}
let t=0;
function loop(){
  t++; if(t%42===0) spawn();
  if(alive){
    if(keys['ArrowLeft']||keys['a']) px-=7;
    if(keys['ArrowRight']||keys['d']) px+=7;
    px=Math.max(35,Math.min(w-35,px));
    speed=5+Math.min(8,score*0.08);
    for(let i=obs.length-1;i>=0;i--){
      const o=obs[i]; o.y+=speed;
      if(Math.abs(o.x-px)<34 && Math.abs(o.y-(h-70))<46) alive=false;
      if(o.y>h+60){obs.splice(i,1);score++;sEl.textContent=score;}
    }
  }
  x.fillStyle='#101828';x.fillRect(0,0,w,h);
  x.strokeStyle='#22d3ee';x.lineWidth=3;x.strokeRect(24,0,w-48,h);
  obs.forEach(o=>{x.fillStyle=o.col;x.beginPath();x.roundRect(o.x-o.w/2,o.y-o.h/2,o.w,o.h,8);x.fill();});
  x.fillStyle='#f43f5e';x.beginPath();x.roundRect(px-20,h-92,40,44,10);x.fill();
  if(!alive){
    x.fillStyle='rgba(0,0,0,.75)';x.fillRect(0,0,w,h);
    x.fillStyle='#fff';x.font='bold 28px sans-serif';x.textAlign='center';
    x.fillText('Crash! Score: '+score,w/2,h/2-10);
    x.font='16px sans-serif';x.fillText('Click anywhere to restart',w/2,h/2+24);
  }
  requestAnimationFrame(loop);
}
c.addEventListener('click',()=>{if(!alive){obs=[];score=0;sEl.textContent='0';alive=true;px=w/2;}});
loop();
</script></body></html>`;
    }

    return `<!DOCTYPE html>
<html><head><meta charset="utf-8"><style>
html,body{margin:0;height:100%;background:#12091d;color:#fff;font-family:sans-serif;overflow:hidden}
canvas{display:block;width:100vw;height:100vh}
.hud{position:fixed;top:12px;left:12px;background:rgba(0,0,0,.6);padding:8px 14px;border-radius:999px;font-size:14px}
</style></head><body>
<div class="hud">Gems: <span id="g">0</span> &bull; Move cursor or WASD/Arrows</div>
<canvas id="c"></canvas>
<script>
const c=document.getElementById('c'),x=c.getContext('2d'),gEl=document.getElementById('g');
let w,h,px,py,gems=0,keys={},target={x:200,y:200,col:'#f59e0b'};
function resize(){w=c.width=window.innerWidth;h=c.height=window.innerHeight;if(px==null){px=w/2;py=h/2;newGem();}}
function newGem(){const cols=['#f59e0b','#10b981','#ec4899','#60a5fa'];target={x:Math.random()*(w-80)+40,y:Math.random()*(h-80)+40,col:cols[Math.floor(Math.random()*cols.length)]};}
resize();window.addEventListener('resize',resize);
window.addEventListener('keydown',e=>keys[e.key]=true);
window.addEventListener('keyup',e=>keys[e.key]=false);
c.addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;});
function loop(){
  if(keys['ArrowLeft']||keys['a'])px-=6;
  if(keys['ArrowRight']||keys['d'])px+=6;
  if(keys['ArrowUp']||keys['w'])py-=6;
  if(keys['ArrowDown']||keys['s'])py+=6;
  px=Math.max(24,Math.min(w-24,px));
  py=Math.max(24,Math.min(h-24,py));
  if(Math.hypot(px-target.x,py-target.y)<34){gems++;gEl.textContent=gems;newGem();}
  x.fillStyle='#160d24';x.fillRect(0,0,w,h);
  x.fillStyle=target.col;x.beginPath();x.arc(target.x,target.y,16,0,Math.PI*2);x.fill();
  x.fillStyle='#ffffff';x.beginPath();x.arc(px,py,14,0,Math.PI*2);x.fill();
  requestAnimationFrame(loop);
}
loop();
</script></body></html>`;
  }

  const GAMES = [
    {
      id: "neon-drift-sprint",
      title: "Neon Drift Sprint",
      category: "Racing",
      featured: true,
      description: "Weave through colorful highway traffic and push your speed as far as possible.",
      instructions: "Use Left/Right arrow keys, A/D, or drag on touch screens to steer.",
      thumbnail: createThumbnailDataUrl("Neon Drift Sprint", "#0f172a", "#0284c7", "#fb7185"),
    },
    {
      id: "prism-vault-arcade",
      title: "Prism Vault Arcade",
      category: "Arcade",
      featured: true,
      description: "Collect glowing energy prisms across a vibrant arena in fast arcade runs.",
      instructions: "Move your cursor or use WASD / Arrow keys to collect prisms.",
      thumbnail: createThumbnailDataUrl("Prism Vault Arcade", "#1e1b4b", "#7c3aed", "#34d399"),
    },
  ];

  const FAV_STORAGE_KEY = "gsooq_phase1_favourites";
  const state = {
    activeNav: "home",
    selectedCategory: "",
    searchQuery: "",
    favourites: loadFavourites(),
    currentGame: null,
  };

  function loadFavourites() {
    try {
      const parsed = JSON.parse(localStorage.getItem(FAV_STORAGE_KEY) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveFavourites() {
    try {
      localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(state.favourites));
    } catch {
      // Ignore storage quota errors
    }
  }

  function toggleFavourite(gameId) {
    if (state.favourites.includes(gameId)) {
      state.favourites = state.favourites.filter((id) => id !== gameId);
    } else {
      state.favourites.push(gameId);
    }
    saveFavourites();
    renderAllGames();
    updateFavBadge();
  }

  function updateFavBadge() {
    const badge = document.getElementById("favourites-count-badge");
    if (badge) {
      const n = state.favourites.length;
      badge.textContent = `${n} Favourite${n === 1 ? "" : "s"} Saved`;
    }
  }

  function createGameCard(game) {
    const isFav = state.favourites.includes(game.id);
    const card = document.createElement("article");
    card.className = "glass-panel game-card";

    const thumbWrap = document.createElement("div");
    thumbWrap.className = "game-thumb-wrap";

    const img = document.createElement("img");
    img.className = "game-thumb";
    img.src = game.thumbnail;
    img.alt = `${game.title} thumbnail`;
    img.loading = "lazy";

    const tag = document.createElement("span");
    tag.className = "game-category-tag";
    tag.textContent = game.category;

    thumbWrap.append(img, tag);

    const body = document.createElement("div");
    body.className = "game-card-body";

    const title = document.createElement("h3");
    title.className = "game-card-title";
    title.textContent = game.title;

    const desc = document.createElement("p");
    desc.className = "game-card-desc";
    desc.textContent = game.description;

    const actions = document.createElement("div");
    actions.className = "game-card-actions";

    const playBtn = document.createElement("button");
    playBtn.type = "button";
    playBtn.className = "btn btn-primary btn-sm";
    playBtn.textContent = "Play";
    playBtn.addEventListener("click", () => openGamePlayer(game));

    const favBtn = document.createElement("button");
    favBtn.type = "button";
    favBtn.className = `btn btn-secondary btn-sm fav-btn ${isFav ? "is-active" : ""}`;
    favBtn.textContent = isFav ? "Favourited" : "Favourite";
    favBtn.setAttribute("aria-pressed", String(isFav));
    favBtn.addEventListener("click", () => toggleFavourite(game.id));

    actions.append(playBtn, favBtn);
    body.append(title, desc, actions);
    card.append(thumbWrap, body);
    return card;
  }

  function renderCategories() {
    const grid = document.getElementById("categories-grid");
    if (!grid) return;
    grid.innerHTML = "";

    CATEGORIES.forEach((category) => {
      const count = GAMES.filter((g) => g.category === category).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "glass-panel category-card";
      btn.innerHTML = `
        <span class="category-card__name"></span>
        <span class="category-card__meta"></span>
      `;
      btn.querySelector(".category-card__name").textContent = category;
      btn.querySelector(".category-card__meta").textContent =
        count > 0 ? `${count} playable now` : "More titles coming soon";
      btn.addEventListener("click", () => {
        state.selectedCategory = category;
        renderDiscovery();
        document.getElementById("discovery-results-section")?.scrollIntoView({ behavior: "smooth" });
      });
      grid.appendChild(btn);
    });
  }

  function renderAllGames() {
    const featuredGrid = document.getElementById("featured-grid");
    const catalogGrid = document.getElementById("catalog-grid");

    if (featuredGrid) {
      featuredGrid.innerHTML = "";
      GAMES.filter((g) => g.featured).forEach((g) => featuredGrid.appendChild(createGameCard(g)));
    }

    if (catalogGrid) {
      catalogGrid.innerHTML = "";
      GAMES.forEach((g) => catalogGrid.appendChild(createGameCard(g)));
    }

    renderDiscovery();
  }

  function renderDiscovery() {
    const section = document.getElementById("discovery-results-section");
    const grid = document.getElementById("discovery-grid");
    const emptyNote = document.getElementById("discovery-empty");
    const heading = document.getElementById("discovery-heading");
    if (!section || !grid || !emptyNote || !heading) return;

    const q = state.searchQuery.trim().toLowerCase();
    const cat = state.selectedCategory;
    const hasFilter = Boolean(q || cat);

    section.hidden = !hasFilter;
    if (!hasFilter) return;

    const matches = GAMES.filter((game) => {
      const matchesCat = !cat || game.category.toLowerCase() === cat.toLowerCase();
      const matchesQuery =
        !q ||
        game.title.toLowerCase().includes(q) ||
        game.category.toLowerCase().includes(q) ||
        game.description.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    heading.textContent = cat && q
      ? `${cat} — "${state.searchQuery.trim()}"`
      : cat || `Search: "${state.searchQuery.trim()}"`;

    grid.innerHTML = "";
    matches.forEach((g) => grid.appendChild(createGameCard(g)));
    emptyNote.hidden = matches.length > 0;
  }

  function openGamePlayer(game) {
    state.currentGame = game;
    const modal = document.getElementById("game-player-modal");
    const title = document.getElementById("player-game-title");
    const category = document.getElementById("player-game-category");
    const instructions = document.getElementById("player-game-instructions");
    const loading = document.getElementById("player-loading");
    const errorEl = document.getElementById("player-error");
    const iframe = document.getElementById("player-iframe");

    if (!modal || !title || !category || !instructions || !loading || !errorEl || !iframe) return;

    title.textContent = game.title;
    category.textContent = game.category;
    instructions.textContent = game.instructions;
    errorEl.hidden = true;
    loading.hidden = false;
    iframe.hidden = true;
    modal.hidden = false;

    window.setTimeout(() => {
      try {
        iframe.srcdoc = buildPlayableGameHtml(game.id);
        iframe.onload = () => {
          loading.hidden = true;
          iframe.hidden = false;
        };
      } catch {
        loading.hidden = true;
        errorEl.hidden = false;
      }
    }, 350);
  }

  function closeGamePlayer() {
    const modal = document.getElementById("game-player-modal");
    const iframe = document.getElementById("player-iframe");
    if (iframe) {
      iframe.srcdoc = "";
      iframe.hidden = true;
    }
    if (modal) {
      modal.hidden = true;
    }
    state.currentGame = null;
  }

  function openInfoModal(titleText, paragraphs) {
    const modal = document.getElementById("info-modal");
    const titleEl = document.getElementById("info-modal-title");
    const bodyEl = document.getElementById("info-modal-body");
    if (!modal || !titleEl || !bodyEl) return;

    titleEl.textContent = titleText;
    bodyEl.innerHTML = "";
    paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      bodyEl.appendChild(p);
    });
    modal.hidden = false;
  }

  function closeInfoModal() {
    const modal = document.getElementById("info-modal");
    if (modal) modal.hidden = true;
  }

  function setActiveNav(navKey) {
    state.activeNav = navKey;
    document.querySelectorAll("[data-nav]").forEach((el) => {
      const target = el.getAttribute("data-nav");
      el.classList.toggle("is-active", target === navKey);
    });
  }

  function handleNav(navKey) {
    setActiveNav(navKey);
    closeMobileDrawer();

    const targetMap = {
      home: "home",
      games: "games",
      categories: "categories",
      multiplayer: "multiplayer",
      leaderboard: "leaderboard",
      community: "community",
      studio: "studio",
    };

    const sectionId = targetMap[navKey] || "home";
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  }

  function openMobileDrawer() {
    const drawer = document.getElementById("mobile-drawer");
    const backdrop = document.getElementById("mobile-drawer-backdrop");
    const toggle = document.getElementById("mobile-menu-toggle");
    if (drawer) drawer.hidden = false;
    if (backdrop) backdrop.hidden = false;
    if (toggle) toggle.setAttribute("aria-expanded", "true");
  }

  function closeMobileDrawer() {
    const drawer = document.getElementById("mobile-drawer");
    const backdrop = document.getElementById("mobile-drawer-backdrop");
    const toggle = document.getElementById("mobile-menu-toggle");
    if (drawer) drawer.hidden = true;
    if (backdrop) backdrop.hidden = true;
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }

  function bindEvents() {
    document.querySelectorAll("[data-nav]").forEach((el) => {
      el.addEventListener("click", (e) => {
        const navKey = el.getAttribute("data-nav");
        if (el.tagName === "A") e.preventDefault();
        if (navKey) handleNav(navKey);
      });
    });

    const desktopSearch = document.getElementById("desktop-search-input");
    const mobileSearch = document.getElementById("mobile-search-input");
    const clearSearchBtn = document.getElementById("clear-search-btn");

    const syncSearch = (val) => {
      state.searchQuery = val;
      if (desktopSearch && desktopSearch.value !== val) desktopSearch.value = val;
      if (mobileSearch && mobileSearch.value !== val) mobileSearch.value = val;
      if (clearSearchBtn) clearSearchBtn.hidden = val.length === 0;
      renderDiscovery();
    };

    desktopSearch?.addEventListener("input", (e) => syncSearch(e.target.value));
    mobileSearch?.addEventListener("input", (e) => syncSearch(e.target.value));
    clearSearchBtn?.addEventListener("click", () => {
      syncSearch("");
      desktopSearch?.focus();
    });

    document.getElementById("mobile-search-toggle")?.addEventListener("click", (e) => {
      const bar = document.getElementById("mobile-search-bar");
      if (!bar) return;
      const nextHidden = !bar.hidden;
      bar.hidden = nextHidden;
      e.currentTarget.setAttribute("aria-expanded", String(!nextHidden));
      if (!nextHidden) document.getElementById("mobile-search-input")?.focus();
    });

    document.getElementById("mobile-menu-toggle")?.addEventListener("click", openMobileDrawer);
    document.getElementById("mobile-drawer-close")?.addEventListener("click", closeMobileDrawer);
    document.getElementById("mobile-drawer-backdrop")?.addEventListener("click", closeMobileDrawer);

    document.getElementById("hero-explore-btn")?.addEventListener("click", () => handleNav("games"));
    document.getElementById("hero-discover-btn")?.addEventListener("click", () => handleNav("categories"));
    document.getElementById("show-all-games-btn")?.addEventListener("click", () => {
      state.selectedCategory = "";
      state.searchQuery = "";
      if (desktopSearch) desktopSearch.value = "";
      if (mobileSearch) mobileSearch.value = "";
      renderDiscovery();
      handleNav("games");
    });

    document.getElementById("reset-discovery-btn")?.addEventListener("click", () => {
      state.selectedCategory = "";
      state.searchQuery = "";
      if (desktopSearch) desktopSearch.value = "";
      if (mobileSearch) mobileSearch.value = "";
      renderDiscovery();
    });

    const showAccountInfo = () => {
      closeMobileDrawer();
      openInfoModal("Account & Backend Configuration", [
        "Authentication, cloud profiles, XP, and leaderboards are not faked with local storage.",
        "They will be connected in Phase 3 using Supabase (or a comparable auth + PostgreSQL backend) with environment variables configured on your deployment host.",
        "Guest players can already browse and play available games right now.",
      ]);
    };

    document.getElementById("account-btn")?.addEventListener("click", showAccountInfo);
    document.getElementById("drawer-account-btn")?.addEventListener("click", showAccountInfo);
    document.getElementById("community-account-btn")?.addEventListener("click", showAccountInfo);

    document.getElementById("player-close-btn")?.addEventListener("click", closeGamePlayer);
    document.getElementById("player-retry-btn")?.addEventListener("click", () => {
      if (state.currentGame) openGamePlayer(state.currentGame);
    });
    document.getElementById("player-fullscreen-btn")?.addEventListener("click", () => {
      const stage = document.getElementById("player-stage");
      if (stage?.requestFullscreen) {
        stage.requestFullscreen().catch(() => {});
      }
    });

    const footerDetails = {
      about: [
        "GSOOQ (https://gsooq.com) is building a browser gaming platform around PLAY. COMPETE. CONNECT.",
        "Our brand spans GSOOQ, GSOOQ Games, GSOOQ Studio, and GSOOQ Community.",
      ],
      contact: [
        "Official domain: https://gsooq.com",
        "Dedicated studio and support contact channels will be published alongside launch configuration.",
      ],
      privacy: [
        "GSOOQ follows privacy-conscious data practices and avoids exposing sensitive keys in frontend code.",
        "Full account and cookie/analytics disclosures will be finalized when backend services are enabled.",
      ],
      terms: [
        "Only legitimate or licensed browser games should be published to GSOOQ.",
        "Full terms of service govern platform access and user conduct.",
      ],
      guidelines: [
        "Keep community interactions respectful, lawful, and free from spam or abuse.",
        "Moderation tools and reporting flows are planned for Phase 5 and Phase 6.",
      ],
    };

    document.querySelectorAll("[data-info]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-info");
        const label = btn.textContent?.trim() || "GSOOQ";
        openInfoModal(label, footerDetails[key] || ["Information coming soon."]);
      });
    });

    document.getElementById("info-modal-close")?.addEventListener("click", closeInfoModal);
    document.getElementById("info-modal")?.addEventListener("click", (e) => {
      if (e.target === e.currentTarget) closeInfoModal();
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeGamePlayer();
        closeInfoModal();
        closeMobileDrawer();
      }
    });
  }

  function hideLoadingScreen() {
    const loader = document.getElementById("loading-screen");
    if (!loader) return;
    window.setTimeout(() => {
      loader.classList.add("is-hidden");
      loader.setAttribute("aria-hidden", "true");
    }, 350);
  }

  function init() {
    const yearEl = document.getElementById("copyright-year");
    if (yearEl) yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));

    renderCategories();
    renderAllGames();
    updateFavBadge();
    bindEvents();
    hideLoadingScreen();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
