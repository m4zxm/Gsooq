const SUPABASE_CONFIG = {
  url: "https://uanrbgievqzuaeckcbho.supabase.co",
  anonKey: "sb_publishable_ehTF4oVgGJ57UKv9PVeF0A_jnDD5RBo",

  isConfigured() {
    return Boolean(this.url && this.anonKey);
  },
};
  const supabaseClient =
    window.supabase?.createClient
      ? window.supabase.createClient(
          SUPABASE_CONFIG.url,
          SUPABASE_CONFIG.anonKey
        )
      : null;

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

  function escapeXml(str) {
    return String(str).replace(/[<>&"]/g, (ch) => ({
      "<": "&lt;",
      ">": "&gt;",
      "&": "&amp;",
      '"': "&quot;",
    }[ch]));
  }

  function createColorfulArtwork(title, subtitle, c1, c2, c3) {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${c1}"/>
            <stop offset="100%" stop-color="${c2}"/>
          </linearGradient>
        </defs>
        <rect width="800" height="500" fill="url(#bg)"/>
        <circle cx="630" cy="145" r="105" fill="${c3}" opacity="0.82"/>
        <polygon points="90,415 290,185 495,415" fill="${c3}" opacity="0.38"/>
        <polygon points="360,415 545,225 730,415" fill="#ffffff" opacity="0.16"/>
        <text x="64" y="305" fill="#ffffff" font-family="Arial, sans-serif" font-size="46" font-weight="800">${escapeXml(title)}</text>
        <text x="66" y="348" fill="#ffffff" opacity="0.88" font-family="Arial, sans-serif" font-size="20">${escapeXml(subtitle)}</text>
      </svg>
    `.trim();
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  // Self-contained playable HTML5 Canvas engines for every listed game
  function buildPlayableGameHtml(gameId) {
    const baseHead = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
      html,body{margin:0;height:100%;background:#090d16;color:#fff;font-family:sans-serif;overflow:hidden;user-select:none}
      canvas{display:block;width:100vw;height:100vh}
      .hud{position:fixed;top:12px;left:12px;background:rgba(0,0,0,.65);padding:8px 14px;border-radius:999px;font-size:14px}
    </style></head><body>`;

    switch (gameId) {
      case "neon-drift-sprint":
        return `${baseHead}<div class="hud">Score: <span id="s">0</span> &bull; Left/Right or Drag</div><canvas id="c"></canvas><script>
          const c=document.getElementById('c'),x=c.getContext('2d'),sEl=document.getElementById('s');
          let w,h,px,score=0,obs=[],keys={},alive=true,t=0;
          function resize(){w=c.width=innerWidth;h=c.height=innerHeight;if(px==null)px=w/2;}
          resize();addEventListener('resize',resize);
          addEventListener('keydown',e=>keys[e.key]=true);addEventListener('keyup',e=>keys[e.key]=false);
          c.addEventListener('pointermove',e=>{if(e.buttons)px=e.clientX;});
          c.addEventListener('click',()=>{if(!alive){obs=[];score=0;sEl.textContent='0';alive=true;px=w/2;}});
          (function loop(){
            t++;if(t%38===0)obs.push({x:Math.random()*(w-90)+45,y:-40,col:['#fb7185','#fbbf24','#38bdf8'][t%3]});
            if(alive){
              if(keys.ArrowLeft||keys.a)px-=7;if(keys.ArrowRight||keys.d)px+=7;
              px=Math.max(36,Math.min(w-36,px));
              const sp=5+Math.min(9,score*0.1);
              for(let i=obs.length-1;i>=0;i--){
                const o=obs[i];o.y+=sp;
                if(Math.abs(o.x-px)<34&&Math.abs(o.y-(h-75))<46)alive=false;
                if(o.y>h+50){obs.splice(i,1);score++;sEl.textContent=score;}
              }
            }
            x.fillStyle='#0f172a';x.fillRect(0,0,w,h);
            obs.forEach(o=>{x.fillStyle=o.col;x.beginPath();x.roundRect(o.x-20,o.y-30,40,60,8);x.fill();});
            x.fillStyle='#f43f5e';x.beginPath();x.roundRect(px-20,h-95,40,46,10);x.fill();
            if(!alive){x.fillStyle='rgba(0,0,0,.75)';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='bold 26px sans-serif';x.textAlign='center';x.fillText('Final Score: '+score+' (Click to retry)',w/2,h/2);}
            requestAnimationFrame(loop);
          })();
        </script></body></html>`;

      case "prism-vault-arcade":
        return `${baseHead}<div class="hud">Prisms: <span id="s">0</span> &bull; Move Pointer or WASD/Arrows</div><canvas id="c"></canvas><script>
          const c=document.getElementById('c'),x=c.getContext('2d'),sEl=document.getElementById('s');
          let w,h,px,py,score=0,keys={},gem={x:180,y:180,col:'#34d399'};
          function resize(){w=c.width=innerWidth;h=c.height=innerHeight;if(px==null){px=w/2;py=h/2;}}
          resize();addEventListener('resize',resize);
          addEventListener('keydown',e=>keys[e.key]=true);addEventListener('keyup',e=>keys[e.key]=false);
          c.addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;});
          (function loop(){
            if(keys.ArrowLeft||keys.a)px-=6;if(keys.ArrowRight||keys.d)px+=6;
            if(keys.ArrowUp||keys.w)py-=6;if(keys.ArrowDown||keys.s)py+=6;
            px=Math.max(20,Math.min(w-20,px));py=Math.max(20,Math.min(h-20,py));
            if(Math.hypot(px-gem.x,py-gem.y)<34){score++;sEl.textContent=score;gem={x:Math.random()*(w-80)+40,y:Math.random()*(h-80)+40,col:['#34d399','#f59e0b','#ec4899','#60a5fa'][score%4]};}
            x.fillStyle='#1e1b4b';x.fillRect(0,0,w,h);
            x.fillStyle=gem.col;x.beginPath();x.arc(gem.x,gem.y,16,0,Math.PI*2);x.fill();
            x.fillStyle='#fff';x.beginPath();x.arc(px,py,14,0,Math.PI*2);x.fill();
            requestAnimationFrame(loop);
          })();
        </script></body></html>`;

      case "shadow-corridor":
        return `${baseHead}<div class="hud">Relics Found: <span id="s">0</span> &bull; Explore with Pointer or Arrows</div><canvas id="c"></canvas><script>
          const c=document.getElementById('c'),x=c.getContext('2d'),sEl=document.getElementById('s');
          let w,h,px,py,score=0,keys={},relic={x:260,y:220};
          function resize(){w=c.width=innerWidth;h=c.height=innerHeight;if(px==null){px=w/2;py=h/2;}}
          resize();addEventListener('resize',resize);
          addEventListener('keydown',e=>keys[e.key]=true);addEventListener('keyup',e=>keys[e.key]=false);
          c.addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;});
          (function loop(){
            if(keys.ArrowLeft||keys.a)px-=5;if(keys.ArrowRight||keys.d)px+=5;
            if(keys.ArrowUp||keys.w)py-=5;if(keys.ArrowDown||keys.s)py+=5;
            if(Math.hypot(px-relic.x,py-relic.y)<36){score++;sEl.textContent=score;relic={x:Math.random()*(w-100)+50,y:Math.random()*(h-100)+50};}
            x.fillStyle='#09050d';x.fillRect(0,0,w,h);
            const g=x.createRadialGradient(px,py,10,px,py,170);
            g.addColorStop(0,'rgba(244,63,94,0.35)');g.addColorStop(1,'rgba(0,0,0,0)');
            x.fillStyle=g;x.fillRect(0,0,w,h);
            if(Math.hypot(px-relic.x,py-relic.y)<165){x.fillStyle='#fb7185';x.beginPath();x.arc(relic.x,relic.y,13,0,Math.PI*2);x.fill();}
            x.fillStyle='#fff';x.beginPath();x.arc(px,py,10,0,Math.PI*2);x.fill();
            requestAnimationFrame(loop);
          })();
        </script></body></html>`;

      case "solaris-arena":
        return `${baseHead}<div class="hud">Targets Cleared: <span id="s">0</span> &bull; Click / Tap Targets</div><canvas id="c"></canvas><script>
          const c=document.getElementById('c'),x=c.getContext('2d'),sEl=document.getElementById('s');
          let w,h,score=0,tx=240,ty=200;
          function resize(){w=c.width=innerWidth;h=c.height=innerHeight;}
          resize();addEventListener('resize',resize);
          c.addEventListener('pointerdown',e=>{if(Math.hypot(e.clientX-tx,e.clientY-ty)<38){score++;sEl.textContent=score;tx=Math.random()*(w-100)+50;ty=Math.random()*(h-100)+50;}});
          (function loop(){
            x.fillStyle='#172554';x.fillRect(0,0,w,h);
            x.fillStyle='#f97316';x.beginPath();x.arc(tx,ty,30,0,Math.PI*2);x.fill();
            x.fillStyle='#fff';x.beginPath();x.arc(tx,ty,12,0,Math.PI*2);x.fill();
            requestAnimationFrame(loop);
          })();
        </script></body></html>`;

      case "apex-striker":
        return `${baseHead}<div class="hud">Goals: <span id="s">0</span> &bull; Click Anywhere to Kick</div><canvas id="c"></canvas><script>
          const c=document.getElementById('c'),x=c.getContext('2d'),sEl=document.getElementById('s');
          let w,h,score=0,bx,by,vx=0,vy=0,gx=0,gd=3;
          function resetBall(){bx=w/2;by=h-90;vx=0;vy=0;}
          function resize(){w=c.width=innerWidth;h=c.height=innerHeight;gx=w/2;resetBall();}
          resize();addEventListener('resize',resize);
          c.addEventListener('pointerdown',e=>{if(vy===0){vx=(e.clientX-bx)*0.04;vy=-11;}});
          (function loop(){
            gx+=gd;if(gx<120||gx>w-120)gd*=-1;
            bx+=vx;by+=vy;
            if(by<75){if(Math.abs(bx-gx)<90){score++;sEl.textContent=score;}resetBall();}
            x.fillStyle='#064e3b';x.fillRect(0,0,w,h);
            x.fillStyle='#ffffff';x.fillRect(gx-90,45,180,14);
            x.fillStyle='#facc15';x.beginPath();x.arc(bx,by,15,0,Math.PI*2);x.fill();
            requestAnimationFrame(loop);
          })();
        </script></body></html>`;

      default:
        return `${baseHead}<div class="hud">Energy Nodes Linked: <span id="s">0</span> &bull; Click to Place Nodes</div><canvas id="c"></canvas><script>
          const c=document.getElementById('c'),x=c.getContext('2d'),sEl=document.getElementById('s');
          let w,h,nodes=[];
          function resize(){w=c.width=innerWidth;h=c.height=innerHeight;}
          resize();addEventListener('resize',resize);
          c.addEventListener('pointerdown',e=>{nodes.push({x:e.clientX,y:e.clientY});sEl.textContent=nodes.length;});
          (function loop(){
            x.fillStyle='#0c4a6e';x.fillRect(0,0,w,h);
            x.strokeStyle='#38bdf8';x.lineWidth=2;
            for(let i=1;i<nodes.length;i++){x.beginPath();x.moveTo(nodes[i-1].x,nodes[i-1].y);x.lineTo(nodes[i].x,nodes[i].y);x.stroke();}
            nodes.forEach(n=>{x.fillStyle='#fde047';x.beginPath();x.arc(n.x,n.y,11,0,Math.PI*2);x.fill();});
            requestAnimationFrame(loop);
          })();
        </script></body></html>`;
    }
  }

  const GAMES = [
    {
      id: "neon-drift-sprint",
      title: "Neon Drift Sprint",
      category: "Racing",
      mode: "single-player",
      featured: true,
      addedOrder: 6,
      publisher: "GSOOQ Studio",
      description: "High-speed traffic dodging across a vibrant highway circuit.",
      instructions: "Use Left/Right arrow keys, A/D, or drag across the road to steer clear of traffic.",
      thumbnail: createColorfulArtwork("Neon Drift Sprint", "HIGH-SPEED ARCADE RACING", "#0f172a", "#0284c7", "#fb7185"),
    },
    {
      id: "prism-vault-arcade",
      title: "Prism Vault Arcade",
      category: "Arcade",
      mode: "single-player",
      featured: true,
      addedOrder: 5,
      publisher: "GSOOQ Studio",
      description: "Chain rapid prism pickups in a colorful kinetic arena.",
      instructions: "Move your cursor or use WASD / Arrow keys to collect glowing prisms.",
      thumbnail: createColorfulArtwork("Prism Vault Arcade", "KINETIC ARENA COLLECTOR", "#1e1b4b", "#7c3aed", "#34d399"),
    },
    {
      id: "shadow-corridor",
      title: "Shadow Corridor",
      category: "Horror",
      mode: "single-player",
      featured: false,
      addedOrder: 4,
      publisher: "GSOOQ Studio",
      description: "Navigate a pitch-dark labyrinth using your crimson lantern to uncover relics.",
      instructions: "Sweep your lantern beam with the mouse, touch, or arrow keys to locate hidden relics.",
      thumbnail: createColorfulArtwork("Shadow Corridor", "ATMOSPHERIC LABYRINTH", "#1f091d", "#9f1239", "#fb7185"),
    },
    {
      id: "solaris-arena",
      title: "Solaris Arena",
      category: "Action",
      mode: "multiplayer",
      featured: true,
      addedOrder: 3,
      publisher: "GSOOQ Studio",
      description: "Precision reflex skirmish built for competitive arena rounds.",
      instructions: "Click or tap targets as quickly as possible. Realtime multiplayer rooms activate once backend is connected.",
      thumbnail: createColorfulArtwork("Solaris Arena", "COMPETITIVE REFLEX ACTION", "#172554", "#ea580c", "#facc15"),
    },
    {
      id: "apex-striker",
      title: "Apex Striker",
      category: "Sports",
      mode: "multiplayer",
      featured: false,
      addedOrder: 2,
      publisher: "GSOOQ Studio",
      description: "Time your shots past a moving crossbar target on the emerald pitch.",
      instructions: "Click or tap anywhere on the pitch to aim and strike the ball toward the moving goal.",
      thumbnail: createColorfulArtwork("Apex Striker", "PRECISION PENALTY SPORTS", "#064e3b", "#10b981", "#facc15"),
    },
    {
      id: "orbit-colony",
      title: "Orbit Colony",
      category: "Strategy",
      mode: "single-player",
      featured: false,
      addedOrder: 1,
      publisher: "GSOOQ Studio",
      description: "Construct connected orbital relay networks across deep space.",
      instructions: "Click or tap across the sector map to deploy and link solar relay nodes.",
      thumbnail: createColorfulArtwork("Orbit Colony", "ORBITAL NETWORK STRATEGY", "#0c4a6e", "#0369a1", "#fde047"),
    },
  ];

  const STORAGE_KEYS = {
    favourites: "gsooq_favourites_v1",
    history: "gsooq_history_v1",
    plays: "gsooq_session_plays_v1",
    searches: "gsooq_recent_searches_v1",
    reports: "gsooq_broken_reports_v1",
  };

  function readJson(key, fallback) {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || "null");
      return parsed ?? fallback;
    } catch {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage limits
    }
  }

  const state = {
    route: "home",
    selectedGameId: null,
    collection: "all",
    categoryFilter: "",
    modeFilter: "",
    sortBy: "recent",
    searchQuery: "",
    favourites: readJson(STORAGE_KEYS.favourites, []),
    history: readJson(STORAGE_KEYS.history, []),
    sessionPlays: readJson(STORAGE_KEYS.plays, {}),
    recentSearches: readJson(STORAGE_KEYS.searches, []),
    reports: readJson(STORAGE_KEYS.reports, []),
    currentPlayerGame: null,
  };

  function toggleFavourite(gameId) {
    if (state.favourites.includes(gameId)) {
      state.favourites = state.favourites.filter((id) => id !== gameId);
    } else {
      state.favourites.push(gameId);
    }
    writeJson(STORAGE_KEYS.favourites, state.favourites);
    renderCurrentView();
  }

  function recordGameLaunch(gameId) {
    state.sessionPlays[gameId] = (state.sessionPlays[gameId] || 0) + 1;
    writeJson(STORAGE_KEYS.plays, state.sessionPlays);

    state.history = [gameId, ...state.history.filter((id) => id !== gameId)].slice(0, 12);
    writeJson(STORAGE_KEYS.history, state.history);
  }

  function recordSearchTerm(term) {
    const clean = term.trim();
    if (clean.length < 2) return;
    state.recentSearches = [
      clean,
      ...state.recentSearches.filter((t) => t.toLowerCase() !== clean.toLowerCase()),
    ].slice(0, 6);
    writeJson(STORAGE_KEYS.searches, state.recentSearches);
  }

  function getTrendingGames() {
    return [...GAMES].sort((a, b) => {
      const diff = (state.sessionPlays[b.id] || 0) - (state.sessionPlays[a.id] || 0);
      return diff !== 0 ? diff : b.addedOrder - a.addedOrder;
    });
  }

  function createGameCard(game) {
    const isFav = state.favourites.includes(game.id);
    const plays = state.sessionPlays[game.id] || 0;

    const card = document.createElement("article");
    card.className = "glass-panel game-card";

    const thumbWrap = document.createElement("div");
    thumbWrap.className = "game-thumb-wrap";
    thumbWrap.addEventListener("click", () => openGameDetail(game.id));

    const img = document.createElement("img");
    img.className = "game-thumb";
    img.src = game.thumbnail;
    img.alt = `${game.title} cover artwork`;
    img.loading = "lazy";

    const catTag = document.createElement("span");
    catTag.className = "game-category-tag";
    catTag.textContent = game.category;

    const modeTag = document.createElement("span");
    modeTag.className = "game-mode-tag";
    modeTag.textContent = plays > 0 ? `${plays} session play${plays === 1 ? "" : "s"}` : game.mode;

    thumbWrap.append(img, catTag, modeTag);

    const body = document.createElement("div");
    body.className = "game-card-body";

    const title = document.createElement("h3");
    title.className = "game-card-title";
    title.textContent = game.title;
    title.addEventListener("click", () => openGameDetail(game.id));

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
    favBtn.textContent = isFav ? "Saved" : "Favourite";
    favBtn.setAttribute("aria-pressed", String(isFav));
    favBtn.addEventListener("click", () => toggleFavourite(game.id));

    const infoBtn = document.createElement("button");
    infoBtn.type = "button";
    infoBtn.className = "btn btn-ghost btn-sm";
    infoBtn.textContent = "Info";
    infoBtn.addEventListener("click", () => openGameDetail(game.id));

    actions.append(playBtn, favBtn, infoBtn);
    body.append(title, desc, actions);
    card.append(thumbWrap, body);
    return card;
  }

  function renderGameGrid(containerId, list) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = "";
    list.forEach((game) => el.appendChild(createGameCard(game)));
  }

  function renderCategoriesGrid(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = "";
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
        count > 0 ? `${count} playable game${count === 1 ? "" : "s"}` : "0 games yet";
      btn.addEventListener("click", () => {
        state.collection = "all";
        state.categoryFilter = category;
        navigateTo("games");
      });
      el.appendChild(btn);
    });
  }

  function renderHomeView() {
    renderGameGrid("home-featured-grid", GAMES.filter((g) => g.featured));
    renderCategoriesGrid("home-categories-grid");
    renderGameGrid("home-trending-grid", getTrendingGames().slice(0, 3));
    renderGameGrid("home-recent-grid", [...GAMES].sort((a, b) => b.addedOrder - a.addedOrder).slice(0, 3));
    renderGameGrid("home-multiplayer-grid", GAMES.filter((g) => g.mode === "multiplayer"));
  }

  function renderLibraryView() {
    const favCountEl = document.getElementById("tab-fav-count");
    const histCountEl = document.getElementById("tab-history-count");
    if (favCountEl) favCountEl.textContent = String(state.favourites.length);
    if (histCountEl) histCountEl.textContent = String(state.history.length);

    document.querySelectorAll("[data-collection]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-collection") === state.collection);
    });

    const catSelect = document.getElementById("filter-category");
    const modeSelect = document.getElementById("filter-mode");
    const sortSelect = document.getElementById("sort-games");
    if (catSelect) catSelect.value = state.categoryFilter;
    if (modeSelect) modeSelect.value = state.modeFilter;
    if (sortSelect) sortSelect.value = state.sortBy;

    let list = [...GAMES];

    if (state.collection === "featured") list = list.filter((g) => g.featured);
    if (state.collection === "trending") list = getTrendingGames();
    if (state.collection === "recent") list.sort((a, b) => b.addedOrder - a.addedOrder);
    if (state.collection === "multiplayer") list = list.filter((g) => g.mode === "multiplayer");
    if (state.collection === "recommended") list = list.filter((g) => g.featured || state.favourites.includes(g.id));
    if (state.collection === "favourites") list = list.filter((g) => state.favourites.includes(g.id));
    if (state.collection === "history") {
      list = state.history
        .map((id) => GAMES.find((g) => g.id === id))
        .filter(Boolean);
    }

    if (state.categoryFilter) {
      list = list.filter((g) => g.category === state.categoryFilter);
    }
    if (state.modeFilter) {
      list = list.filter((g) => g.mode === state.modeFilter);
    }

    const q = state.searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.category.toLowerCase().includes(q) ||
          g.description.toLowerCase().includes(q)
      );
    }

    if (state.collection !== "history") {
      if (state.sortBy === "recent") list.sort((a, b) => b.addedOrder - a.addedOrder);
      if (state.sortBy === "most-played") {
        list.sort((a, b) => (state.sessionPlays[b.id] || 0) - (state.sessionPlays[a.id] || 0));
      }
      if (state.sortBy === "alpha") list.sort((a, b) => a.title.localeCompare(b.title));
    }

    renderGameGrid("library-grid", list);
    const countPill = document.getElementById("library-results-count");
    if (countPill) countPill.textContent = `${list.length} Game${list.length === 1 ? "" : "s"}`;
    const emptyEl = document.getElementById("library-empty");
    if (emptyEl) emptyEl.hidden = list.length > 0;

    const recentBar = document.getElementById("recent-searches-bar");
    if (recentBar) {
      recentBar.hidden = state.recentSearches.length === 0;
      recentBar.innerHTML = "<span>Recent searches:</span>";
      state.recentSearches.forEach((term) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "icon-btn icon-btn--xs";
        b.textContent = term;
        b.addEventListener("click", () => syncSearch(term, false));
        recentBar.appendChild(b);
      });
    }
  }

  function openGameDetail(gameId) {
    state.selectedGameId = gameId;
    navigateTo("game-detail");
  }

  function renderGameDetailView() {
    const container = document.getElementById("game-detail-container");
    if (!container) return;
    const game = GAMES.find((g) => g.id === state.selectedGameId) || GAMES[0];
    const isFav = state.favourites.includes(game.id);
    const plays = state.sessionPlays[game.id] || 0;
    const related = GAMES.filter((g) => g.id !== game.id).slice(0, 3);

    container.innerHTML = "";

    const backBtn = document.createElement("button");
    backBtn.type = "button";
    backBtn.className = "btn btn-ghost btn-sm mb-md";
    backBtn.textContent = "\u2190 Back to Games Library";
    backBtn.addEventListener("click", () => navigateTo("games"));

    const hero = document.createElement("div");
    hero.className = "glass-panel detail-hero";

    const img = document.createElement("img");
    img.className = "detail-artwork";
    img.src = game.thumbnail;
    img.alt = `${game.title} large cover`;

    const info = document.createElement("div");
    const kicker = document.createElement("p");
    kicker.className = "section-kicker";
    kicker.textContent = `${game.category} \u2022 ${game.publisher}`;

    const h1 = document.createElement("h1");
    h1.className = "section-title";
    h1.textContent = game.title;

    const desc = document.createElement("p");
    desc.className = "section-copy";
    desc.textContent = game.description;

    const instr = document.createElement("p");
    instr.className = "section-copy";
    instr.textContent = `Instructions: ${game.instructions}`;

    const meta = document.createElement("div");
    meta.className = "detail-meta-list";
    meta.innerHTML = `
      <span class="status-pill">Mode: ${escapeXml(game.mode)}</span>
      <span class="status-pill">Publisher: ${escapeXml(game.publisher)}</span>
      <span class="status-pill">Session Plays: ${plays}</span>
    `;

    const actions = document.createElement("div");
    actions.className = "box-actions";

    const playBtn = document.createElement("button");
    playBtn.type = "button";
    playBtn.className = "btn btn-primary";
    playBtn.textContent = "Play Now";
    playBtn.addEventListener("click", () => openGamePlayer(game));

    const favBtn = document.createElement("button");
    favBtn.type = "button";
    favBtn.className = `btn btn-secondary ${isFav ? "is-active" : ""}`;
    favBtn.textContent = isFav ? "Favourited" : "Add to Favourites";
    favBtn.addEventListener("click", () => toggleFavourite(game.id));

    const reportBtn = document.createElement("button");
    reportBtn.type = "button";
    reportBtn.className = "btn btn-ghost";
    reportBtn.textContent = "Report Broken Game";
    reportBtn.addEventListener("click", () => {
      state.reports.push({
        gameId: game.id,
        title: game.title,
        reportedAt: new Date().toISOString(),
      });
      writeJson(STORAGE_KEYS.reports, state.reports);
      openInfoModal("Broken Game Report Recorded", [
        `Your report for "${game.title}" was saved locally.`,
        "When Supabase is connected, reports route directly to the Admin Moderation Dashboard.",
      ]);
    });

    actions.append(playBtn, favBtn, reportBtn);
    info.append(kicker, h1, desc, instr, meta, actions);
    hero.append(img, info);

    const relHeading = document.createElement("h2");
    relHeading.className = "section-title mb-md";
    relHeading.textContent = "Related Games";

    const relGrid = document.createElement("div");
    relGrid.className = "games-grid";
    related.forEach((r) => relGrid.appendChild(createGameCard(r)));

    container.append(backBtn, hero, relHeading, relGrid);
  }

  function renderAccountAndAdminViews() {
    const guestSummary = document.getElementById("guest-summary-copy");
    if (guestSummary) {
      const totalPlays = Object.values(state.sessionPlays).reduce((a, b) => a + b, 0);
      guestSummary.textContent = `Current browser session: ${state.favourites.length} favourited game(s), ${state.history.length} recently played title(s), and ${totalPlays} total game launch(es).`;
    }

    const reportsList = document.getElementById("admin-reports-list");
    if (reportsList) {
      if (state.reports.length === 0) {
        reportsList.textContent = "No broken-game reports submitted in this browser session.";
      } else {
        reportsList.innerHTML = "";
        state.reports.forEach((r) => {
          const p = document.createElement("p");
          p.textContent = `${r.title} (${r.gameId}) — Reported at ${r.reportedAt}`;
          reportsList.appendChild(p);
        });
      }
    }
  }

  function renderCurrentView() {
    document.querySelectorAll(".app-view").forEach((v) => {
      v.hidden = v.id !== `view-${state.route}`;
    });

    document.querySelectorAll("[data-route]").forEach((el) => {
      el.classList.toggle("is-active", el.getAttribute("data-route") === state.route);
    });

    if (state.route === "home") renderHomeView();
    if (state.route === "games") renderLibraryView();
    if (state.route === "categories") renderCategoriesGrid("full-categories-grid");
    if (state.route === "game-detail") renderGameDetailView();
    if (state.route === "multiplayer") {
      renderGameGrid("multiplayer-page-grid", GAMES.filter((g) => g.mode === "multiplayer"));
    }
    if (state.route === "studio") renderGameGrid("studio-games-grid", GAMES);
    if (state.route === "account" || state.route === "admin") renderAccountAndAdminViews();
  }

  function navigateTo(route) {
    state.route = route;
    closeMobileDrawer();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openGamePlayer(game) {
    state.currentPlayerGame = game;
    recordGameLaunch(game.id);
    renderCurrentView();

    const modal = document.getElementById("game-player-modal");
    const title = document.getElementById("player-game-title");
    const cat = document.getElementById("player-game-category");
    const instr = document.getElementById("player-game-instructions");
    const loading = document.getElementById("player-loading");
    const errorEl = document.getElementById("player-error");
    const iframe = document.getElementById("player-iframe");

    if (!modal || !title || !cat || !instr || !loading || !errorEl || !iframe) return;

    title.textContent = game.title;
    cat.textContent = `${game.category} \u2022 ${game.publisher}`;
    instr.textContent = game.instructions;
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
    }, 300);
  }

  function closeGamePlayer() {
    const modal = document.getElementById("game-player-modal");
    const iframe = document.getElementById("player-iframe");
    if (iframe) {
      iframe.srcdoc = "";
      iframe.hidden = true;
    }
    if (modal) modal.hidden = true;
    state.currentPlayerGame = null;
  }

  function openInfoModal(titleText, lines) {
    const modal = document.getElementById("info-modal");
    const titleEl = document.getElementById("info-modal-title");
    const bodyEl = document.getElementById("info-modal-body");
    if (!modal || !titleEl || !bodyEl) return;

    titleEl.textContent = titleText;
    bodyEl.innerHTML = "";
    lines.forEach((line) => {
      const p = document.createElement("p");
      p.textContent = line;
      bodyEl.appendChild(p);
    });
    modal.hidden = false;
  }

  function closeInfoModal() {
    const modal = document.getElementById("info-modal");
    if (modal) modal.hidden = true;
  }

  function openMobileDrawer() {
    document.getElementById("mobile-drawer")?.removeAttribute("hidden");
    document.getElementById("mobile-drawer-backdrop")?.removeAttribute("hidden");
    document.getElementById("mobile-menu-toggle")?.setAttribute("aria-expanded", "true");
  }

  function closeMobileDrawer() {
    document.getElementById("mobile-drawer")?.setAttribute("hidden", "");
    document.getElementById("mobile-drawer-backdrop")?.setAttribute("hidden", "");
    document.getElementById("mobile-menu-toggle")?.setAttribute("aria-expanded", "false");
  }

  function updateSearchSuggestions(query) {
    const box = document.getElementById("search-suggestions");
    if (!box) return;
    const q = query.trim().toLowerCase();
    if (!q) {
      box.hidden = true;
      return;
    }
    const matches = GAMES.filter(
      (g) => g.title.toLowerCase().includes(q) || g.category.toLowerCase().includes(q)
    ).slice(0, 5);

    if (matches.length === 0) {
      box.hidden = true;
      return;
    }

    box.innerHTML = "";
    matches.forEach((game) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "suggestion-item";
      btn.innerHTML = `<span>${escapeXml(game.title)}</span><span class="muted-small">${escapeXml(game.category)}</span>`;
      btn.addEventListener("click", () => {
        box.hidden = true;
        recordSearchTerm(game.title);
        openGameDetail(game.id);
      });
      box.appendChild(btn);
    });
    box.hidden = false;
  }

  function syncSearch(val, switchToLibrary = true) {
    state.searchQuery = val;
    const dInput = document.getElementById("desktop-search-input");
    const mInput = document.getElementById("mobile-search-input");
    const clearBtn = document.getElementById("clear-search-btn");

    if (dInput && dInput.value !== val) dInput.value = val;
    if (mInput && mInput.value !== val) mInput.value = val;
    if (clearBtn) clearBtn.hidden = val.length === 0;

    updateSearchSuggestions(val);

    if (switchToLibrary && val.trim().length > 0 && state.route !== "games") {
      state.collection = "all";
      navigateTo("games");
    } else if (state.route === "games") {
      renderLibraryView();
    }
  }

  function populateCategorySelect() {
    const select = document.getElementById("filter-category");
    if (!select) return;
    CATEGORIES.forEach((cat) => {
      const opt = document.createElement("option");
      opt.value = cat;
      opt.textContent = cat;
      select.appendChild(opt);
    });
  }

  function bindEvents() {
    document.querySelectorAll("[data-route]").forEach((el) => {
      el.addEventListener("click", (e) => {
        if (el.tagName === "A") e.preventDefault();
        const route = el.getAttribute("data-route");
        if (route) navigateTo(route);
      });
    });

    const dInput = document.getElementById("desktop-search-input");
    const mInput = document.getElementById("mobile-search-input");
    dInput?.addEventListener("input", (e) => syncSearch(e.target.value));
    mInput?.addEventListener("input", (e) => syncSearch(e.target.value));
    dInput?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        recordSearchTerm(dInput.value);
        document.getElementById("search-suggestions")?.setAttribute("hidden", "");
      }
    });

    document.getElementById("clear-search-btn")?.addEventListener("click", () => {
      syncSearch("", false);
      dInput?.focus();
    });

    document.getElementById("mobile-search-toggle")?.addEventListener("click", (e) => {
      const bar = document.getElementById("mobile-search-bar");
      if (!bar) return;
      const nextHidden = !bar.hidden;
      bar.hidden = nextHidden;
      e.currentTarget.setAttribute("aria-expanded", String(!nextHidden));
      if (!nextHidden) mInput?.focus();
    });

    document.getElementById("mobile-menu-toggle")?.addEventListener("click", openMobileDrawer);
    document.getElementById("mobile-drawer-close")?.addEventListener("click", closeMobileDrawer);
    document.getElementById("mobile-drawer-backdrop")?.addEventListener("click", closeMobileDrawer);

    document.querySelectorAll("[data-collection]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.collection = btn.getAttribute("data-collection") || "all";
        renderLibraryView();
      });
    });

    document.getElementById("filter-category")?.addEventListener("change", (e) => {
      state.categoryFilter = e.target.value;
      renderLibraryView();
    });
    document.getElementById("filter-mode")?.addEventListener("change", (e) => {
      state.modeFilter = e.target.value;
      renderLibraryView();
    });
    document.getElementById("sort-games")?.addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      renderLibraryView();
    });
    document.getElementById("library-reset-btn")?.addEventListener("click", () => {
      state.collection = "all";
      state.categoryFilter = "";
      state.modeFilter = "";
      state.sortBy = "recent";
      syncSearch("", false);
      renderLibraryView();
    });

    document.querySelectorAll("[data-lb-scope]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-lb-scope]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        const scope = btn.getAttribute("data-lb-scope") || "Global";
        const heading = document.getElementById("lb-scope-title");
        if (heading) heading.textContent = `${scope} Leaderboard`;
      });
    });

    document.getElementById("notifications-btn")?.addEventListener("click", () => {
      const badge = document.getElementById("notif-badge");
      if (badge) badge.textContent = "0";
      openInfoModal("GSOOQ Notification Centre", [
        "1. Welcome to GSOOQ — All 6 starter HTML5 browser games are ready to play.",
        `2. Backend Status: ${
          SUPABASE_CONFIG.isConfigured()
            ? "Connected to Supabase."
            : "Supabase URL and Anon Key not configured yet."
        }`,
      ]);
    });

    document.getElementById("player-close-btn")?.addEventListener("click", closeGamePlayer);
    document.getElementById("player-retry-btn")?.addEventListener("click", () => {
      if (state.currentPlayerGame) openGamePlayer(state.currentPlayerGame);
    });
    document.getElementById("player-fullscreen-btn")?.addEventListener("click", () => {
      const stage = document.getElementById("player-stage");
      if (stage?.requestFullscreen) stage.requestFullscreen().catch(() => {});
    });

    const legalCopy = {
      about: [
        "GSOOQ (https://gsooq.com) is a browser gaming platform built around PLAY. COMPETE. CONNECT.",
        "Divisions: GSOOQ, GSOOQ Games, GSOOQ Studio, and GSOOQ Community.",
      ],
      contact: [
        "Official Domain: https://gsooq.com",
        "Business, studio, and support inquiries can be routed through your configured domain email.",
      ],
      privacy: [
        "GSOOQ minimizes data collection, keeps API secrets off public client files, and enforces Row-Level Security on user data.",
      ],
      terms: [
        "Only original or properly licensed browser games may be distributed on GSOOQ.",
      ],
      guidelines: [
        "Respect players, avoid spam or cheating, and use reporting tools to flag broken games or misconduct.",
      ],
    };

    document.querySelectorAll("[data-info]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-info");
        openInfoModal(btn.textContent?.trim() || "GSOOQ", legalCopy[key] || []);
      });
    });

    document.getElementById("info-modal-close")?.addEventListener("click", closeInfoModal);
    document.getElementById("info-modal")?.addEventListener("click", (e) => {
      if (e.target === e.currentTarget) closeInfoModal();
    });

    document.addEventListener("click", (e) => {
      const wrapper = document.querySelector(".search-wrapper");
      if (wrapper && !wrapper.contains(e.target)) {
        document.getElementById("search-suggestions")?.setAttribute("hidden", "");
      }
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeGamePlayer();
        closeInfoModal();
        closeMobileDrawer();
      }
    });
  }

  function init() {
    const yearEl = document.getElementById("copyright-year");
    if (yearEl) yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));

    populateCategorySelect();
    bindEvents();
    renderCurrentView();

    window.setTimeout(() => {
      const loader = document.getElementById("loading-screen");
      if (loader) {
        loader.classList.add("is-hidden");
        loader.setAttribute("aria-hidden", "true");
      }
    }, 300);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
