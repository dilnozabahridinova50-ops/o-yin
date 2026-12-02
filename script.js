
(() => {
  const CATALOG = [
    { id: "memory-cards", title: "Rangli Xotira Kartalari", genre: "Memory Game", age: "6-9", ageLabel: "6–9 yosh", timeLimit: 25, icon: "🧠", desc: "Yashirin quvnoq rasmlarni topib, juftliklarni moslang." },
    { id: "shape-buddy", title: "Shakllar Uyunchog‘i", genre: "Shape Puzzle", age: "6-9", ageLabel: "6–9 yosh", timeLimit: 20, icon: "🔺", desc: "Geometrik shakllarni tezda aniqlang." },
    { id: "spot-diff-kids", title: "Farqni Top: Bog‘cha Olami", genre: "Find the Difference", age: "6-9", ageLabel: "6–9 yosh", timeLimit: 25, icon: "🔎", desc: "Qator orasidagi farqni toping." },
    { id: "focus-star", title: "Yulduzcha Diqqati", genre: "Attention Test", age: "6-9", ageLabel: "6–9 yosh", timeLimit: 20, icon: "⭐", desc: "Kerakli belgilarni diqqat bilan sanang." },
    { id: "math-sprint", title: "Tezkor Matematika", genre: "Math Challenge", age: "9-14", ageLabel: "9–14 yosh", timeLimit: 25, icon: "🧮", desc: "Tezkor matematik hisob-kitob o‘yini." },
    { id: "pattern-finder", title: "Ketma-Ketlik Sirri", genre: "Pattern Recognition", age: "9-14", ageLabel: "9–14 yosh", timeLimit: 25, icon: "🔁", desc: "Sonli ketma-ketlik qonuniyatini toping." },
    { id: "word-decoder", title: "So‘z Jumboq Ustasi", genre: "Word Puzzle", age: "9-14", ageLabel: "9–14 yosh", timeLimit: 30, icon: "🔤", desc: "Harflardan to‘g‘ri so‘zni tuzing." },
    { id: "reaction-reflex", title: "Chaqmoq Reaksiya", genre: "Reaction Test", age: "9-14", ageLabel: "9–14 yosh", timeLimit: 20, icon: "⚡", desc: "Yashil signal yonganda tez bosing." },
    { id: "logic-deduction", title: "Mantiqiy Xulosa", genre: "Logic Puzzle", age: "14-19", ageLabel: "14–19 yosh", timeLimit: 30, icon: "🧩", desc: "Mantiqiy shartlar asosida xulosa chiqaring." },
    { id: "number-matrix", title: "Sonli Jumboq Piramidasi", genre: "Number Puzzle", age: "14-19", ageLabel: "14–19 yosh", timeLimit: 30, icon: "🔢", desc: "Sonlar bog‘lanishini toping." },
    { id: "tic-tac-strategy", title: "3x3 Strategik Duel", genre: "Strategy Games", age: "14-19", ageLabel: "14–19 yosh", timeLimit: 30, icon: "♟️", desc: "3 ta ketma-ket chiziq tuzib yuting." },
    { id: "brain-gauntlet", title: "Aql Sinovi: Miks", genre: "Brain Challenge", age: "14-19", ageLabel: "14–19 yosh", timeLimit: 35, icon: "🎓", desc: "Aralash intellektual savollar to‘plami." },
    { id: "stroop-attention", title: "Diqqat Konsentratsiyasi", genre: "Attention Test", age: "19+", ageLabel: "19+ yosh", timeLimit: 25, icon: "🎯", desc: "So‘zning yozilgan rangini aniqlang." },
    { id: "advanced-logic", title: "Murakkab Mantiqiy Masalalar", genre: "Logic Puzzle", age: "19+", ageLabel: "19+ yosh", timeLimit: 35, icon: "🏛️", desc: "Murakkab mantiqiy masalalarni yeching." },
    { id: "nim-strategy", title: "21-Tosh Strategiyasi", genre: "Strategy Games", age: "19+", ageLabel: "19+ yosh", timeLimit: 35, icon: "🎲", desc: "Oxirgi toshni raqibga qoldiring." },
    { id: "master-brain", title: "Grossmeyster Intellekt Testi", genre: "Brain Challenge", age: "19+", ageLabel: "19+ yosh", timeLimit: 35, icon: "👑", desc: "Yuqori darajadagi aqliy sinov." }
  ];

  const DIFF_MULT = { easy: 1, medium: 1.25, hard: 1.6 };

  const shuffle = (arr) => {
    const c = arr.slice();
    for (let i = c.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [c[i], c[j]] = [c[j], c[i]];
    }
    return c;
  };

  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  const BANKS = {
    "shape-buddy": [
      { q: "3 ta burchagi bor shakl qaysi?", opts: ["Uchburchak ▲", "Kvadrat ■", "Doira ●"], ans: "Uchburchak ▲" },
      { q: "Dumaloq shakl qaysi?", opts: ["Doira ●", "Romb ◆", "Uchburchak ▲"], ans: "Doira ●" },
      { q: "4 ta teng tomonli shakl qaysi?", opts: ["Kvadrat ■", "Uchburchak ▲", "Yulduz ★"], ans: "Kvadrat ■" },
      { q: "Yulduzcha belgisi qaysi?", opts: ["Yulduz ★", "Kvadrat ■", "Chiziq —"], ans: "Yulduz ★" }
    ],
    "spot-diff-kids": [
      { q: "Farqli mevani toping: [ 🍎 🍎 🍌 🍎 ]", opts: ["🍌 (Banan)", "🍎 (Olma)", "🍊 (Apelsin)"], ans: "🍌 (Banan)" },
      { q: "Farqli hayvonni toping: [ 🐶 🐶 🐶 🐱 ]", opts: ["🐱 (Mushuk)", "🐶 (Kuchuk)", "🐻 (Ayiq)"], ans: "🐱 (Mushuk)" },
      { q: "Farqli transport: [ 🚗 🚗 🚌 🚗 ]", opts: ["🚌 (Avtobus)", "🚗 (Mashina)", "🚲 (Velosiped)"], ans: "🚌 (Avtobus)" },
      { q: "Farqli rasm: [ 🌞 🌞 🌙 🌞 ]", opts: ["🌙 (Oy)", "🌞 (Quyosh)", "⭐ (Yulduz)"], ans: "🌙 (Oy)" }
    ],
    "focus-star": [
      { q: "Nechta ★ bor? [ ★ ☆ ★ ★ ☆ ★ ]", opts: ["4 ta", "3 ta", "5 ta"], ans: "4 ta" },
      { q: "Nechta ❤️ bor? [ 💙 ❤️ 💚 ❤️ ❤️ 💛 ]", opts: ["3 ta", "2 ta", "4 ta"], ans: "3 ta" },
      { q: "Nechta 🎈 bor? [ 🎈 🎁 🎈 🎈 🎈 🎁 ]", opts: ["4 ta", "5 ta", "3 ta"], ans: "4 ta" },
      { q: "Nechta 🟢 bor? [ 🟢 🔴 🟢 🟡 🟢 🟢 ]", opts: ["4 ta", "3 ta", "2 ta"], ans: "4 ta" }
    ],
    "pattern-finder": [
      { q: "2, 4, 8, 16, ?", opts: ["32", "24", "20"], ans: "32" },
      { q: "5, 10, 20, 40, ?", opts: ["80", "60", "50"], ans: "80" },
      { q: "3, 6, 12, 24, ?", opts: ["48", "36", "30"], ans: "48" },
      { q: "100, 90, 80, 70, ?", opts: ["60", "65", "50"], ans: "60" }
    ],
    "word-decoder": [
      { q: "Harflardan so‘z tuzing: K - I - T - O - B", opts: ["KITOB", "TOBIK", "BOKIT"], ans: "KITOB" },
      { q: "Harflardan so‘z tuzing: M - A - K - T - A - B", opts: ["MAKTAB", "TABMAK", "KAMTAB"], ans: "MAKTAB" },
      { q: "Harflardan so‘z tuzing: B - I - L - I - M", opts: ["BILIM", "LIMBI", "MILIB"], ans: "BILIM" },
      { q: "Harflardan so‘z tuzing: S - A - M - A - R - Q - A - N - D", opts: ["SAMARQAND", "QANDSAMAR", "ANDSAMARQ"], ans: "SAMARQAND" }
    ],
    "logic-deduction": [
      { q: "Ali Validan baland, Vali Sardordan baland. Eng past bo‘yli kim?", opts: ["Sardor", "Vali", "Ali"], ans: "Sardor" },
      { q: "Bugun chorshanba bo‘lsa, 10 kundan keyin qaysi kun?", opts: ["Shanba", "Juma", "Yakshanba"], ans: "Shanba" },
      { q: "3 mushuk 3 sichqonni 3 daqiqada tutsa, 6 mushuk 6 sichqonni necha daqiqada tutadi?", opts: ["3 daqiqa", "6 daqiqa", "9 daqiqa"], ans: "3 daqiqa" },
      { q: "Barcha A-lar B bo‘lsa, ba’zi B-lar C bo‘lsa, qaysi gap to‘g‘ri?", opts: ["Ba’zi B-lar A-dir", "Barcha C-lar A-dir", "Hech bir A C emas"], ans: "Ba’zi B-lar A-dir" }
    ],
    "number-matrix": [
      { q: "(2 + 3) × 4 = ? | (4 + 1) × 6 = 30 | (3 + 5) × 3 = ?", opts: ["24", "20", "18"], ans: "24" },
      { q: "1, 4, 9, 16, 25, ?", opts: ["36", "30", "49"], ans: "36" },
      { q: "[12, 18, ?] o‘rtachasi 20 bo‘lsa, ? = ?", opts: ["30", "25", "24"], ans: "30" },
      { q: "10, 20, 35, 55, ?", opts: ["80", "75", "85"], ans: "80" }
    ],
    "brain-gauntlet": [
      { q: "12 ning 25% i nechaga teng?", opts: ["3", "4", "6"], ans: "3" },
      { q: "Tub sonni toping:", opts: ["17", "15", "21"], ans: "17" },
      { q: "x + 7 = 19 bo‘lsa, 2x − 4 = ?", opts: ["20", "24", "16"], ans: "20" },
      { q: "1 soatda necha soniya bor?", opts: ["3600", "600", "360"], ans: "3600" }
    ],
    "advanced-logic": [
      { q: "4 ta chiroqdan bittasi o‘chirilsa, nechta yonib turadi?", opts: ["3 ta", "4 ta", "1 ta"], ans: "3 ta" },
      { q: "120 km/soat tezlikda 30 minutda necha km yuriladi?", opts: ["60 km", "40 km", "90 km"], ans: "60 km" },
      { q: "Rim raqamida qaysi son yo‘q?", opts: ["0 (Nol)", "5 (V)", "10 (X)"], ans: "0 (Nol)" },
      { q: "Bir yilda necha oyda 28 kun bor?", opts: ["12 oyda", "1 oyda", "2 oyda"], ans: "12 oyda" }
    ],
    "master-brain": [
      { q: "1, 1, 2, 3, 5, 8, 13 dan keyingi ikki son?", opts: ["21 va 34", "20 va 33", "21 va 29"], ans: "21 va 34" },
      { q: "3x² = 75 bo‘lsa, musbat x = ?", opts: ["5", "15", "25"], ans: "5" },
      { q: "1 dan 100 gacha sonlar yig‘indisi?", opts: ["5050", "5000", "4950"], ans: "5050" },
      { q: "5 ishchi 5 detalni 5 soatda qilsa, 10 ishchi 10 detalni necha soatda qiladi?", opts: ["5 soat", "10 soat", "2.5 soat"], ans: "5 soat" }
    ]
  };

  function makeMath(diff) {
    const m = diff === "hard" ? 3 : diff === "medium" ? 2 : 1;
    const a = randInt(4 * m, 12 * m);
    const b = randInt(2, 8 * m);
    const c = randInt(2, 7);
    const ans = a + b * c;
    const opts = shuffle([ans, ans + 2, Math.max(1, ans - 2)]).map(String);
    return { q: `Hisoblang: ${a} + ${b} × ${c} = ?`, opts, ans: String(ans) };
  }

  function makeStroop() {
    const colors = [
      { name: "QIZIL", hex: "#ef4444" },
      { name: "KO‘K", hex: "#2563eb" },
      { name: "YASHIL", hex: "#16a34a" },
      { name: "SARIQ", hex: "#eab308" }
    ];
    const w = colors[randInt(0, 3)];
    const ink = colors[randInt(0, 3)];
    return { word: w.name, hex: ink.hex, ans: ink.name, opts: colors.map((x) => x.name) };
  }

  // HAR BIR BRAUZER UCHUN ALOHIDA PROFIL
  const KEY = "aql_hub_individual_profile_v2";

  const ACHIEVEMENTS = [
    { id: "g1", title: "Birinchi Qadam", check: (s) => s.gamesPlayed >= 1 },
    { id: "s500", title: "Zukko", check: (s) => s.totalScore >= 500 },
    { id: "s1500", title: "Aql Chempioni", check: (s) => s.totalScore >= 1500 },
    { id: "g5", title: "Izchil Mashqchi", check: (s) => s.gamesPlayed >= 5 }
  ];

  const LEADERS = [
    { name: "Madina K.", age: "14–19", score: 1840 },
    { name: "Javohir T.", age: "19+", score: 1520 },
    { name: "Aziza R.", age: "9–14", score: 1190 },
    { name: "Bilolbek", age: "6–9", score: 860 },
    { name: "Sarvinoz", age: "14–19", score: 640 }
  ];

  function createDefaultState(name) {
    return {
      playerName: name,
      theme: "light",
      sound: true,
      totalScore: 0,
      bestScore: 0,
      gamesPlayed: 0,
      favorites: [],
      history: []
    };
  }

  function loadProfile() {
    try {
      const saved = localStorage.getItem(KEY);

      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...createDefaultState("O‘yinchi"),
          ...parsed
        };
      }
    } catch (error) {
      console.warn("Profilni o‘qishda xatolik:", error);
    }

    let name = prompt("AQL HUB platformasiga xush kelibsiz! Ismingizni kiriting:");

    if (!name || !name.trim()) {
      name = "O‘yinchi";
    }

    return createDefaultState(name.trim().slice(0, 24));
  }

  let state = loadProfile();

  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (error) {
      console.error("Profilni saqlashda xatolik:", error);
    }
  };

  // Yangi profil birinchi kirishda ham saqlanadi
  save();

  let audioCtx = null;

  function beep(freq, dur, type = "sine", delay = 0) {
    if (!state.sound) return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    const t = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.11, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + dur);
  }

  function playSound(kind) {
    if (kind === "click") beep(520, 0.07, "triangle");
    else if (kind === "tick") beep(880, 0.07, "square");
    else if (kind === "correct") {
      beep(587.33, 0.12, "triangle", 0);
      beep(783.99, 0.18, "triangle", 0.11);
    } else if (kind === "wrong") {
      beep(230, 0.15, "sawtooth", 0);
      beep(170, 0.2, "sawtooth", 0.14);
    } else if (kind === "finish") {
      beep(523.25, 0.12, "triangle", 0);
      beep(659.25, 0.12, "triangle", 0.12);
      beep(783.99, 0.24, "triangle", 0.24);
    }
  }

  const gamesGrid = document.getElementById("gamesGrid");
  const gamesCountLabel = document.getElementById("gamesCountLabel");
  const searchInput = document.getElementById("searchInput");
  const ageFilter = document.getElementById("ageFilter");
  const genreFilter = document.getElementById("genreFilter");
  const favFilterBtn = document.getElementById("favFilterBtn");
  const resetFilterBtn = document.getElementById("resetFilterBtn");

  const modalEl = document.getElementById("gameModal");
  const modal = new bootstrap.Modal(modalEl);
  const stageEl = document.getElementById("gameStage");
  const feedbackText = document.getElementById("feedbackText");
  const nextRoundBtn = document.getElementById("nextRoundBtn");
  const restartBtn = document.getElementById("restartBtn");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const difficultySelect = document.getElementById("difficultySelect");
  const timerBadge = document.getElementById("timerBadge");
  const timerText = document.getElementById("timerText");
  const liveScoreText = document.getElementById("liveScoreText");

  let onlyFavs = false;
  let currentGame = null;
  let timerId = null;
  let remTime = 25;
  let timeoutFn = null;
  let nextFn = null;

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const dark = state.theme === "dark";
    document.getElementById("themeIcon").className = dark ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
    document.getElementById("themeText").textContent = dark ? "Yorug‘" : "Qorong‘i";
  }

  function applySound() {
    const ic = state.sound ? "bi bi-volume-up-fill" : "bi bi-volume-mute-fill";
    document.getElementById("soundIcon").className = ic;
    document.getElementById("modalSoundIcon").className = ic;
    document.getElementById("soundText").textContent = state.sound ? "Ovoz: Yoniq" : "Ovoz: O‘chiq";
  }

  function renderHub() {
    document.getElementById("navPlayerName").textContent = state.playerName;
    document.getElementById("navScore").textContent = String(state.totalScore);
    document.getElementById("profileName").textContent = state.playerName;
    document.getElementById("statTotalScore").textContent = String(state.totalScore);
    document.getElementById("statGamesPlayed").textContent = String(state.gamesPlayed);
    document.getElementById("statBestScore").textContent = String(state.bestScore);

    document.getElementById("achievementsBox").innerHTML = ACHIEVEMENTS.map((a) => {
      const ok = a.check(state);
      return `<span class="badge-pill-item ${ok ? "badge-unlocked" : "badge-locked"}"><i class="bi ${ok ? "bi-check-circle-fill" : "bi-lock-fill"} me-1"></i>${a.title}</span>`;
    }).join("");

    const favs = CATALOG.filter((g) => state.favorites.includes(g.id));
    document.getElementById("favoritesBox").innerHTML = favs.length
      ? favs.map((g) => `<button type="button" class="btn btn-sm btn-outline-primary rounded-pill me-1 mb-1 open-game" data-id="${g.id}">${g.icon} ${g.title}</button>`).join("")
      : `<span class="text-muted-custom">Hali sevimli o‘yin qo‘shilmagan.</span>`;

    const missions = [
      { text: "1 ta o‘yinni yakunlang", done: state.gamesPlayed >= 1 },
      { text: "200 ball jamg‘aring", done: state.totalScore >= 200 }
    ];

    document.getElementById("missionsBox").innerHTML = missions.map((m) => `
      <div class="p-3 rounded-3 bg-body-tertiary d-flex justify-content-between align-items-center">
        <span class="small fw-semibold ${m.done ? "text-decoration-line-through text-muted-custom" : ""}">${m.text}</span>
        <span class="badge ${m.done ? "bg-success" : "bg-secondary-subtle text-secondary"} rounded-pill">${m.done ? "Bajarildi" : "Faol"}</span>
      </div>
    `).join("");

    document.getElementById("historyBox").innerHTML = state.history.length
      ? state.history.slice(0, 6).map((h) => `<div class="d-flex justify-content-between py-1 border-bottom"><span><strong>${h.title}</strong> (${h.ageLabel})</span><span class="fw-bold text-primary">+${h.score}</span></div>`).join("")
      : `Hali o‘yin o‘ynalmagan.`;

    const board = [...LEADERS, { name: state.playerName, age: "Siz", score: state.totalScore }]
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);

    document.getElementById("leaderboardBody").innerHTML = board.map((r, i) => `
      <tr class="${r.age === "Siz" ? "table-primary fw-bold" : ""}">
        <td>${i + 1}</td>
        <td>${r.name}</td>
        <td><span class="badge bg-body-secondary text-body-emphasis">${r.age}</span></td>
        <td class="text-end">${r.score}</td>
      </tr>
    `).join("");
  }

  function renderCatalog() {
    const q = searchInput.value.trim().toLowerCase();
    const a = ageFilter.value;
    const g = genreFilter.value;

    const list = CATALOG.filter((item) => {
      if (a !== "all" && item.age !== a) return false;
      if (g !== "all" && item.genre !== g) return false;
      if (onlyFavs && !state.favorites.includes(item.id)) return false;
      if (q && !item.title.toLowerCase().includes(q) && !item.genre.toLowerCase().includes(q)) return false;
      return true;
    });

    gamesCountLabel.textContent = `${list.length} ta o‘yin ko‘rsatilmoqda`;

    gamesGrid.innerHTML = list.map((item) => {
      const isFav = state.favorites.includes(item.id);
      return `
        <div class="col-md-6 col-xl-3">
          <div class="game-card">
            <div class="d-flex justify-content-between align-items-start mb-3">
              <div class="game-icon-wrap">${item.icon}</div>
              <button type="button" class="fav-btn ${isFav ? "active" : ""}" data-fav="${item.id}"><i class="bi ${isFav ? "bi-heart-fill" : "bi-heart"}"></i></button>
            </div>
            <div class="d-flex flex-wrap gap-1 mb-2">
              <span class="badge bg-primary-subtle text-primary rounded-pill">${item.ageLabel}</span>
              <span class="badge bg-body-tertiary text-body-emphasis rounded-pill">${item.genre}</span>
              <span class="badge bg-warning-subtle text-warning-emphasis rounded-pill">${item.timeLimit}s</span>
            </div>
            <h5 class="fw-bold mb-1">${item.title}</h5>
            <p class="small text-muted-custom flex-grow-1 mb-3">${item.desc}</p>
            <button type="button" class="btn btn-primary w-100 rounded-pill fw-semibold open-game" data-id="${item.id}">
              <i class="bi bi-play-fill me-1"></i> Boshlash
            </button>
          </div>
        </div>
      `;
    }).join("");
  }

  function clearTimer() {
    if (timerId) clearInterval(timerId);
    timerId = null;
    timeoutFn = null;
    timerBadge.classList.remove("timer-warning");
  }

  function startTimer(sec, onDone) {
    clearTimer();
    remTime = sec;
    timeoutFn = onDone;
    timerText.textContent = `${remTime}s`;

    timerId = setInterval(() => {
      remTime -= 1;
      timerText.textContent = `${Math.max(0, remTime)}s`;

      if (remTime <= 6 && remTime > 0) {
        timerBadge.classList.add("timer-warning");
        playSound("tick");
      }

      if (remTime <= 0) {
        const fn = timeoutFn;
        clearTimer();
        if (fn) fn();
      }
    }, 1000);
  }

  function startSession(game, difficulty, cb) {
    let score = 0;
    let round = 1;
    const maxRounds = 4;
    let locked = false;

    function finish() {
      cb.onRoundEnd();
      cb.playSound("finish");
      cb.onGameFinish(score);
    }

    function nextOrFinish() {
      if (round >= maxRounds) finish();
      else {
        round += 1;
        renderRound();
      }
    }

    function submitAnswer(ok, ansText, rem) {
      if (locked) return;
      locked = true;
      cb.onRoundEnd();

      if (ok) {
        const pts = Math.round((100 + Math.max(0, rem * 2)) * (DIFF_MULT[difficulty] || 1));
        score += pts;
        cb.addScore(pts);
        cb.playSound("correct");
        cb.setFeedback(`To‘g‘ri! +${pts} ball`, "success");
      } else {
        cb.playSound("wrong");
        cb.stageEl.classList.add("shake-anim");
        setTimeout(() => cb.stageEl.classList.remove("shake-anim"), 400);
        cb.setFeedback(`Noto‘g‘ri. Javob: ${ansText}`, "danger");
      }

      if (round >= maxRounds) setTimeout(finish, 900);
      else cb.showNextButton(nextOrFinish);
    }

    function renderMemory() {
      const icons = shuffle(["🐶", "🦊", "🐼", "🐸", "🦁", "🦄"]).slice(0, 4);
      const deck = shuffle([...icons, ...icons]);
      let first = null;
      let busy = false;
      let matched = 0;

      cb.stageEl.innerHTML = `<div class="text-center mb-3 fw-bold">Juft rasmlarni toping</div><div class="memory-grid" id="memGrid"></div>`;
      const grid = cb.stageEl.querySelector("#memGrid");

      deck.forEach((em, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "memory-tile";
        btn.textContent = "?";

        btn.addEventListener("click", () => {
          if (busy || btn.classList.contains("matched") || first === idx) return;
          cb.playSound("click");
          btn.classList.add("revealed");
          btn.textContent = em;

          if (first === null) {
            first = idx;
          } else {
            const pIdx = first;
            const pBtn = grid.children[pIdx];
            first = null;

            if (deck[pIdx] === em) {
              pBtn.classList.add("matched");
              btn.classList.add("matched");
              matched += 1;
              score += 35;
              cb.addScore(35);
              cb.playSound("correct");

              if (matched === icons.length) {
                cb.onRoundEnd();
                cb.setFeedback("Barcha juftliklar topildi! +140 ball", "success");
                setTimeout(nextOrFinish, 800);
              }
            } else {
              busy = true;
              cb.playSound("wrong");

              setTimeout(() => {
                pBtn.classList.remove("revealed");
                btn.classList.remove("revealed");
                pBtn.textContent = "?";
                btn.textContent = "?";
                busy = false;
              }, 600);
            }
          }
        });

        grid.appendChild(btn);
      });
    }

    function renderReaction() {
      let mode = "wait";
      let t0 = 0;

      cb.stageEl.innerHTML = `
        <div class="reaction-box bg-danger text-white shadow" id="reactBox">
          <div class="fs-2 mb-2">🛑</div>
          <div class="fs-4 fw-bold" id="reactTitle">Yashil rangga o‘zgarguncha kuting!</div>
          <div class="small opacity-90 mt-1">Hozir bosmang</div>
        </div>
      `;

      const box = cb.stageEl.querySelector("#reactBox");
      const title = cb.stageEl.querySelector("#reactTitle");

      const id = setTimeout(() => {
        if (locked || mode !== "wait") return;
        mode = "go";
        t0 = performance.now();
        box.className = "reaction-box bg-success text-white shadow pop-anim";
        title.textContent = "HOZIR BOSING!";
        cb.playSound("tick");
      }, randInt(1200, 2500));

      box.addEventListener("click", () => {
        if (locked) return;

        if (mode === "wait") {
          clearTimeout(id);
          submitAnswer(false, "Yashil rang yonganda bosing", 0);
        } else if (mode === "go") {
          mode = "done";
          const ms = Math.round(performance.now() - t0);
          const pts = Math.max(60, 220 - Math.floor(ms / 4));
          locked = true;
          cb.onRoundEnd();
          score += pts;
          cb.addScore(pts);
          cb.playSound("correct");
          box.className = "reaction-box bg-primary text-white shadow";
          title.textContent = `Reaksiya: ${ms} ms (+${pts} ball)`;
          cb.setFeedback(`Natija: ${ms} ms`, "success");

          if (round >= maxRounds) setTimeout(finish, 900);
          else cb.showNextButton(nextOrFinish);
        }
      });
    }

    function renderTicTac() {
      const b = Array(9).fill("");
      let done = false;
      const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

      const winner = () => {
        for (const [x,y,z] of lines) {
          if (b[x] && b[x] === b[y] && b[y] === b[z]) return b[x];
        }
        return b.includes("") ? null : "draw";
      };

      cb.stageEl.innerHTML = `<div class="text-center mb-3 fw-bold">Siz: ✕ | Raqib: ◯</div><div class="strat-grid" id="tttGrid"></div>`;
      const grid = cb.stageEl.querySelector("#tttGrid");

      const btns = b.map((_, i) => {
        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "strat-cell";

        cell.addEventListener("click", () => {
          if (done || locked || b[i]) return;
          b[i] = "X";
          cell.textContent = "✕";
          cb.playSound("click");

          let w = winner();

          if (w === "X") {
            done = true;
            submitAnswer(true, "G‘alaba", 10);
            return;
          }

          if (w === "draw") {
            done = true;
            score += 70;
            cb.addScore(70);
            cb.onRoundEnd();
            cb.setFeedback("Durang! +70 ball", "info");
            if (round >= maxRounds) setTimeout(finish, 800);
            else cb.showNextButton(nextOrFinish);
            return;
          }

          const free = b.map((v, idx) => (!v ? idx : -1)).filter((idx) => idx !== -1);

          if (free.length) {
            const ai = free[randInt(0, free.length - 1)];
            b[ai] = "O";
            btns[ai].textContent = "◯";
            w = winner();

            if (w === "O") {
              done = true;
              submitAnswer(false, "3 ta ketma-ket ✕", 0);
            }
          }
        });

        grid.appendChild(cell);
        return cell;
      });
    }

    function renderNim() {
      let stones = 21;

      cb.stageEl.innerHTML = `
        <div class="text-center">
          <div class="fw-bold mb-2">Toshlar: <span class="badge bg-primary" id="nimNum">21</span></div>
          <div class="small text-muted-custom mb-3">1–3 ta tosh oling. Oxirgi toshni olgan yutqazadi!</div>
          <div class="d-flex justify-content-center gap-2">
            ${[1,2,3].map((n) => `<button type="button" class="btn btn-outline-primary rounded-pill px-4 fw-bold nim-b" data-n="${n}">${n} ta</button>`).join("")}
          </div>
        </div>
      `;

      const numEl = cb.stageEl.querySelector("#nimNum");

      cb.stageEl.querySelectorAll(".nim-b").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (locked) return;
          const take = Number(btn.dataset.n);
          if (take > stones) return;

          stones -= take;
          numEl.textContent = String(stones);

          if (stones <= 0) {
            submitAnswer(false, "Oxirgi tosh raqibda qolishi kerak", 0);
            return;
          }

          const ai = Math.min(stones, randInt(1, Math.min(3, stones)));
          stones -= ai;
          numEl.textContent = String(stones);

          if (stones <= 0) submitAnswer(true, "Strategik g‘alaba", 10);
          else cb.setFeedback(`Siz ${take} ta, raqib ${ai} ta oldi.`, "info");
        });
      });
    }

    function renderMcq(item) {
      cb.stageEl.innerHTML = `<div class="pop-anim"><h5 class="fw-bold mb-4">${item.q}</h5><div class="d-flex flex-column gap-2" id="optsWrap"></div></div>`;
      const wrap = cb.stageEl.querySelector("#optsWrap");

      shuffle(item.opts).forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-choice-btn";
        btn.textContent = opt;

        btn.addEventListener("click", () => {
          const ok = opt === item.ans;

          wrap.querySelectorAll("button").forEach((b) => {
            b.disabled = true;
            if (b.textContent === item.ans) b.classList.add("correct-choice");
            else if (b === btn && !ok) b.classList.add("wrong-choice");
          });

          cb.onRoundStart((r) => submitAnswer(ok, item.ans, r), true);
        });

        wrap.appendChild(btn);
      });
    }

    function renderStroop() {
      const s = makeStroop();

      cb.stageEl.innerHTML = `
        <div class="text-center pop-anim">
          <div class="small text-muted-custom mb-2">Yozilgan RANGNI tanlang:</div>
          <div class="display-3 fw-extrabold my-3" style="color:${s.hex}">${s.word}</div>
          <div class="row g-2 justify-content-center" id="stWrap"></div>
        </div>
      `;

      const wrap = cb.stageEl.querySelector("#stWrap");

      s.opts.forEach((cName) => {
        const col = document.createElement("div");
        col.className = "col-6 col-sm-3";

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn btn-outline-secondary w-100 py-2 fw-bold rounded-3";
        btn.textContent = cName;

        btn.addEventListener("click", () => {
          cb.onRoundStart((r) => submitAnswer(cName === s.ans, s.ans, r), true);
        });

        col.appendChild(btn);
        wrap.appendChild(col);
      });
    }

    function renderRound() {
      locked = false;
      cb.setFeedback("", "");
      cb.hideNextButton();
      cb.updateRound(round, maxRounds);

      const onTimeOut = (fallbackAns) => {
        locked = true;
        cb.playSound("wrong");
        cb.setFeedback(fallbackAns ? `Vaqt tugadi! Javob: ${fallbackAns}` : "Vaqt tugadi!", "danger");
        setTimeout(nextOrFinish, 950);
      };

      if (game.id === "memory-cards") {
        renderMemory();
        cb.onRoundStart(() => onTimeOut(""));
        return;
      }

      if (game.id === "reaction-reflex") {
        renderReaction();
        cb.onRoundStart(() => onTimeOut(""));
        return;
      }

      if (game.id === "tic-tac-strategy") {
        renderTicTac();
        cb.onRoundStart(() => onTimeOut(""));
        return;
      }

      if (game.id === "nim-strategy") {
        renderNim();
        cb.onRoundStart(() => onTimeOut(""));
        return;
      }

      if (game.id === "stroop-attention") {
        renderStroop();
        cb.onRoundStart(() => onTimeOut(""));
        return;
      }

      const qData = game.id === "math-sprint"
        ? makeMath(difficulty)
        : (BANKS[game.id] || BANKS["brain-gauntlet"])[(round - 1 + randInt(0, 3)) % 4];

      renderMcq(qData);
      cb.onRoundStart(() => onTimeOut(qData.ans));
    }

    renderRound();
  }

  function openGame(gameId) {
    const game = CATALOG.find((x) => x.id === gameId);
    if (!game) return;

    currentGame = game;
    playSound("click");

    document.getElementById("modalTitle").textContent = game.title;
    document.getElementById("modalGenre").textContent = game.genre;
    document.getElementById("modalAge").textContent = game.ageLabel;
    liveScoreText.textContent = "0";
    feedbackText.textContent = "";
    nextRoundBtn.classList.add("d-none");

    startSession(game, difficultySelect.value, {
      stageEl,
      playSound,

      setFeedback: (msg, type) => {
        feedbackText.textContent = msg;
        feedbackText.className = `fw-semibold small text-${type === "danger" ? "danger" : type === "success" ? "success" : "primary"}`;
      },

      addScore: (pts) => {
        liveScoreText.textContent = String((Number(liveScoreText.textContent) || 0) + pts);
      },

      updateRound: (r, maxR) => {
        document.getElementById("modalRound").textContent = `Bosqich ${r}/${maxR}`;
      },

      hideNextButton: () => {
        nextRoundBtn.classList.add("d-none");
        nextFn = null;
      },

      showNextButton: (fn) => {
        nextFn = fn;
        nextRoundBtn.classList.remove("d-none");
      },

      onRoundStart: (onTimeout, immediate = false) => {
        if (immediate) {
          const rTime = remTime;
          clearTimer();
          onTimeout(rTime);
        } else {
          startTimer(game.timeLimit, () => onTimeout(0));
        }
      },

      onRoundEnd: clearTimer,

      onGameFinish: (finalPts) => {
        clearTimer();
        nextRoundBtn.classList.add("d-none");

        state.totalScore += finalPts;
        state.gamesPlayed += 1;

        if (finalPts > state.bestScore) {
          state.bestScore = finalPts;
        }

        state.history.unshift({
          title: game.title,
          ageLabel: game.ageLabel,
          score: finalPts
        });

        state.history = state.history.slice(0, 30);

        save();
        renderHub();

        stageEl.innerHTML = `
          <div class="text-center py-4 pop-anim">
            <div class="display-3 mb-2">🏆</div>
            <h3 class="fw-extrabold mb-2">O‘yin Yakunlandi!</h3>
            <p class="text-muted-custom mb-3">Yakuniy ball:</p>
            <div class="display-5 fw-extrabold text-primary mb-4">${finalPts}</div>
            <button type="button" class="btn btn-primary btn-lg rounded-pill px-5 fw-bold" id="replayNowBtn">Yana O‘ynash</button>
          </div>
        `;

        document.getElementById("replayNowBtn").addEventListener("click", () => openGame(game.id));
      }
    });

    modal.show();
  }

  nextRoundBtn.addEventListener("click", () => {
    playSound("click");
    if (nextFn) nextFn();
  });

  restartBtn.addEventListener("click", () => {
    if (currentGame) openGame(currentGame.id);
  });

  difficultySelect.addEventListener("change", () => {
    if (currentGame && modalEl.classList.contains("show")) {
      openGame(currentGame.id);
    }
  });

  closeModalBtn.addEventListener("click", () => {
    clearTimer();
    modal.hide();
  });

  modalEl.addEventListener("hidden.bs.modal", clearTimer);

  document.addEventListener("click", (e) => {
    const gBtn = e.target.closest(".open-game");

    if (gBtn) {
      openGame(gBtn.dataset.id);
      return;
    }

    const fBtn = e.target.closest("[data-fav]");

    if (fBtn) {
      const id = fBtn.dataset.fav;
      playSound("click");

      state.favorites = state.favorites.includes(id)
        ? state.favorites.filter((x) => x !== id)
        : [...state.favorites, id];

      save();
      renderCatalog();
      renderHub();
    }
  });

  document.querySelectorAll(".age-card").forEach((c) => {
    c.addEventListener("click", () => {
      playSound("click");
      ageFilter.value = c.dataset.age;
      renderCatalog();
      document.getElementById("games-catalog").scrollIntoView({ behavior: "smooth" });
    });
  });

  searchInput.addEventListener("input", renderCatalog);
  ageFilter.addEventListener("change", renderCatalog);
  genreFilter.addEventListener("change", renderCatalog);

  favFilterBtn.addEventListener("click", () => {
    onlyFavs = !onlyFavs;
    favFilterBtn.classList.toggle("btn-danger", onlyFavs);
    favFilterBtn.classList.toggle("text-white", onlyFavs);
    favFilterBtn.classList.toggle("btn-outline-secondary", !onlyFavs);
    renderCatalog();
  });

  resetFilterBtn.addEventListener("click", () => {
    searchInput.value = "";
    ageFilter.value = "all";
    genreFilter.value = "all";
    onlyFavs = false;
    favFilterBtn.classList.remove("btn-danger", "text-white");
    favFilterBtn.classList.add("btn-outline-secondary");
    renderCatalog();
  });

  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    save();
    applyTheme();
    playSound("click");
  });

  const toggleAudio = () => {
    state.sound = !state.sound;
    save();
    applySound();
    if (state.sound) playSound("click");
  };

  document.getElementById("soundToggleBtn").addEventListener("click", toggleAudio);
  document.getElementById("modalSoundBtn").addEventListener("click", toggleAudio);

  document.getElementById("editNameBtn").addEventListener("click", () => {
    const val = prompt("Ismingizni kiriting:", state.playerName);

    if (val && val.trim()) {
      state.playerName = val.trim().slice(0, 24);
      save();
      renderHub();
      playSound("click");
    }
  });

  document.getElementById("quickProfileBtn").addEventListener("click", () => {
    document.getElementById("user-hub").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("playFeaturedBtn").addEventListener("click", () => openGame("memory-cards"));
  document.getElementById("startDailyBtn").addEventListener("click", () => openGame("math-sprint"));

  // Sahifa ishga tushishi
  applyTheme();
  applySound();
  renderCatalog();
  renderHub();
})();
