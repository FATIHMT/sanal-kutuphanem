const USERS_KEY = "sanal_kutuphanem_users_v1";
const SESSION_KEY = "sanal_kutuphanem_session_v1";
const booksKey = (uid) => `sanal_kutuphanem_books_${uid}`;
const shelvesKey = (uid) => `sanal_kutuphanem_shelves_${uid}`;
const metaKey = (uid) => `sanal_kutuphanem_meta_${uid}`;

// İsteğe bağlı Supabase bulut eşitleme (boş bırakılırsa sadece yerel çalışır)
const SUPABASE_URL = "";
const SUPABASE_ANON_KEY = "";

const DEFAULT_SHELVES = [
  { id: "upper-1", label: "Upper Gallery • I", tier: "upper", tone: "walnut", sort: "custom" },
  { id: "upper-2", label: "Upper Gallery • II", tier: "upper", tone: "mahogany", sort: "custom" },
  { id: "lower-1", label: "Main Wall • I", tier: "lower", tone: "walnut", sort: "custom" },
  { id: "lower-2", label: "Main Wall • II", tier: "lower", tone: "oak", sort: "custom" },
];

const DOT_COLORS = ["#9c4a2e", "#2d6a4f", "#3b5998", "#d4a857", "#6b4e71", "#8c5a3c", "#3a3d42"];
const FILLER_COLORS = ["#5e2321", "#233d32", "#2b374d", "#4f3824", "#3b2c3d", "#7a5b3b", "#8f3f2d"];

const GENRE_LABELS = {
  tr: {
    Fiction: "Kurgu",
    "Non-fiction": "Kurgu Dışı",
    Poetry: "Şiir",
    History: "Tarih",
    Philosophy: "Felsefe",
    Science: "Bilim",
    Biography: "Biyografi",
    Essays: "Deneme",
  },
  en: {
    Fiction: "Fiction",
    "Non-fiction": "Non-fiction",
    Poetry: "Poetry",
    History: "History",
    Philosophy: "Philosophy",
    Science: "Science",
    Biography: "Biography",
    Essays: "Essays",
  },
};

const I18N = {
  tr: {
    brand: "Sanal Kütüphanem",
    authSub: "Hesabını aç; raflarını ve katalog kartlarını sıfırdan oluştur.",
    login: "Giriş Yap",
    register: "Kayıt Ol",
    createAccount: "Hesap Oluştur",
    user: "Kullanıcı Adı",
    pass: "Şifre / PIN",
    userExists: "Bu kullanıcı adı zaten kayıtlı.",
    badCreds: "Kullanıcı adı veya şifre hatalı.",
    goal: "HEDEF",
    targetBtn: "Hedef",
    goalPrompt: "Yıllık okuma hedefin kaç kitap?",
    wideView: "Geniş Görünüm",
    shelfView: "Raf Görünümü",
    addBook: "+ Kitap Ekle",
    logout: "Çıkış",
    shelvesTab: "Raflar",
    settingsTab: "Ayarlar",
    backupTab: "Yedek",
    shelvesTitle: "Raf Katları",
    shelvesHint: "Raf ekleyebilir veya adını değiştirebilirsin. Kitap bulunan raf silinemez.",
    shelfName: "Raf Adı",
    tier: "Kat",
    upperTier: "Üst Kat",
    lowerTier: "Alt Kat",
    tone: "Ahşap Tonu",
    walnut: "Ceviz",
    mahogany: "Maun",
    oak: "Meşe",
    ebony: "Abanoz",
    addShelf: "+ Raf Ekle",
    rename: "Adı Değiştir",
    renamePrompt: "Yeni raf adını gir:",
    locked: "Kitap Var",
    shelfHasBooks: "Bu rafta kitap var; boşaltmadan silemezsin.",
    resetShelfBlocked: "Varsayılana dönülemez: varsayılan raflarda olmayan kitaplar var.",
    settingsTitle: "Ayarlar",
    lang: "Dil / Language",
    parallax: "Parallax Derinlik",
    evening: "Akşam / Banker Lambası",
    depth3d: "3D Cilt & Perspektif Derinliği",
    fillers: "Boş Raflarda Dekoratif Ciltler",
    audioTitle: "Ses Ayarları",
    sfx: "Hover & Buton Sesleri",
    sfxVol: "Efekt Sesi",
    music: "Klasik Fon Müziği (Yavaş)",
    musicVol: "Müzik Sesi",
    backupTitle: "Yedekleme",
    importMode: "JSON Yükleme Modu",
    replace: "Mevcut Verinin Üzerine Yaz",
    merge: "Mevcut Veriyle Birleştir",
    importBtn: "JSON Yedek Yükle",
    resetAcct: "Hesabı Sıfırla",
    resetConfirm: "Bu hesaptaki tüm kitaplar ve raflar sıfırlansın mı?",
    shareTitle: "Paylaşım & Bulut",
    copyShowcase: "Salt-Okunur Vitrin Linki Kopyala",
    syncCloud: "Bulutla Eşitle (Supabase)",
    cloudHint: "Bulut için app.js başındaki SUPABASE_URL ve SUPABASE_ANON_KEY alanlarını doldur.",
    showcaseCopied: "Salt-okunur vitrin linki kopyalandı!",
    copyLinkPrompt: "Bu linki kopyala:",
    cloudMissing: "Bulut eşitleme için app.js içindeki SUPABASE_URL ve SUPABASE_ANON_KEY alanlarını doldur.",
    cloudOk: "Bulut eşitleme tamamlandı!",
    cloudFail: "Bulut eşitleme başarısız.",
    openCard: "Katalog Kartı",
    shareStory: "PNG Story",
    returnBook: "Rafa Bırak",
    undo: "← Geri",
    redo: "İleri →",
    defaultShelf: "Varsayılan",
    allShelves: "Tüm Raflar",
    allStatus: "Durum: Tümü",
    toRead: "Okunacak",
    reading: "Okunuyor",
    finished: "Bitti",
    searchPh: "Kitap, yazar ara... (/)",
    cardHeader: "KATALOG KARTI",
    uploadCover: "Kapak Yükle",
    removeCover: "Kapağı Kaldır",
    spineColor: "Sırt Rengi",
    isbnNotFound: "ISBN bulunamadı.",
    isbnFail: "Open Library isteği başarısız.",
    title: "Başlık",
    author: "Yazar",
    started: "Başlangıç",
    finishedDate: "Bitiş",
    pages: "Sayfa",
    of: "/",
    status: "Durum",
    genre: "Tür",
    shelfField: "Raf",
    rating: "Puan",
    loanedTo: "Ödünç Verilen",
    quotePage: "Alıntı Sayfası",
    notes: "Notlar / Alıntılar",
    saveCard: "Rafa Koy",
    cancel: "İptal",
    delete: "Sil",
    deleteConfirm: "Bu kitabı raftan kaldırmak istiyor musun?",
    requiredMsg: "Kitap adı ve yazar zorunlu.",
    invalidJson: "Geçersiz JSON dosyası.",
    importedOk: "Yedek başarıyla yüklendi.",
    emptyShelf: "Bu rafta henüz kitap yok.",
    upperGallery: "ÜST GALERİ",
    mainWall: "ANA DUVAR",
    sortCustom: "Sıra: Özel",
    sortAlpha: "Alfabetik (A–Z)",
    sortPagesDesc: "Sayfa: Çoktan Aza",
    sortPagesAsc: "Sayfa: Azdan Çoka",
    deskHint: "Kitabı sürükleyerek rafa taşı • Tıklayıp öne çek • Kısayollar: / L Esc",
    statsBooks: "Kitap",
    statsFinished: "Biten",
    statsPages: "Okunan Sayfa",
    statsLoaned: "Ödünç",
    showcaseSuffix: "Vitrin",
  },
  en: {
    brand: "Sanal Kütüphanem",
    authSub: "Open your account; build shelves and catalogue cards from scratch.",
    login: "Sign In",
    register: "Sign Up",
    createAccount: "Create Account",
    user: "Username",
    pass: "Password / PIN",
    userExists: "This username is already taken.",
    badCreds: "Invalid username or password.",
    goal: "GOAL",
    targetBtn: "Goal",
    goalPrompt: "What is your reading goal?",
    wideView: "Wide view",
    shelfView: "Shelf view",
    addBook: "+ Add Book",
    logout: "Sign Out",
    shelvesTab: "Shelves",
    settingsTab: "Settings",
    backupTab: "Backup",
    shelvesTitle: "Shelf Tiers",
    shelvesHint: "Add or rename shelves. Shelves containing books cannot be deleted.",
    shelfName: "Shelf Name",
    tier: "Tier",
    upperTier: "Upper Gallery",
    lowerTier: "Main Wall",
    tone: "Wood Tone",
    walnut: "Walnut",
    mahogany: "Mahogany",
    oak: "Oak",
    ebony: "Ebony",
    addShelf: "+ Add Shelf",
    rename: "Rename",
    renamePrompt: "Enter new shelf name:",
    locked: "Locked",
    shelfHasBooks: "This shelf has books; empty it before deleting.",
    resetShelfBlocked: "Cannot reset: books exist on non-default shelves.",
    settingsTitle: "Settings",
    lang: "Language / Dil",
    parallax: "Parallax Depth",
    evening: "Evening / Banker Lamps",
    depth3d: "3D Spine & Perspective Depth",
    fillers: "Decorative Filler Spines",
    audioTitle: "Audio Settings",
    sfx: "Hover & Click Sounds",
    sfxVol: "SFX Volume",
    music: "Slow Classical Background Music",
    musicVol: "Music Volume",
    backupTitle: "Backup",
    importMode: "JSON Import Mode",
    replace: "Overwrite Current Data",
    merge: "Merge With Current Data",
    importBtn: "Import JSON Backup",
    resetAcct: "Reset Account",
    resetConfirm: "Reset all books and shelves for this account?",
    shareTitle: "Sharing & Cloud",
    copyShowcase: "Copy Read-Only Showcase Link",
    syncCloud: "Sync With Cloud (Supabase)",
    cloudHint: "Fill SUPABASE_URL and SUPABASE_ANON_KEY at the top of app.js to enable cloud sync.",
    showcaseCopied: "Read-only showcase link copied!",
    copyLinkPrompt: "Copy this link:",
    cloudMissing: "Fill SUPABASE_URL and SUPABASE_ANON_KEY at the top of app.js to enable cloud sync.",
    cloudOk: "Cloud sync completed!",
    cloudFail: "Cloud sync failed.",
    openCard: "Catalogue Card",
    shareStory: "PNG Story",
    returnBook: "Return to Shelf",
    undo: "← Undo",
    redo: "Redo →",
    defaultShelf: "Default",
    allShelves: "All Shelves",
    allStatus: "Status: All",
    toRead: "To read",
    reading: "Reading",
    finished: "Finished",
    searchPh: "Search title, author... (/)",
    cardHeader: "CATALOGUE CARD",
    uploadCover: "Upload cover",
    removeCover: "Remove Cover",
    spineColor: "Spine Color",
    isbnNotFound: "ISBN not found.",
    isbnFail: "Open Library request failed.",
    title: "Title",
    author: "Author",
    started: "Started",
    finishedDate: "Finished",
    pages: "Pages",
    of: "of",
    status: "Status",
    genre: "Genre",
    shelfField: "Shelf",
    rating: "Rating",
    loanedTo: "Loaned to",
    quotePage: "Quote page",
    notes: "Notes / Quotes",
    saveCard: "File on shelf",
    cancel: "Cancel",
    delete: "Delete",
    deleteConfirm: "Remove this book from the shelf?",
    requiredMsg: "Title and author are required.",
    invalidJson: "Invalid JSON file.",
    importedOk: "Backup imported.",
    emptyShelf: "No books on this shelf yet.",
    upperGallery: "UPPER GALLERY",
    mainWall: "MAIN WALL",
    sortCustom: "Sort: Custom",
    sortAlpha: "Alphabetical (A–Z)",
    sortPagesDesc: "Pages: High to Low",
    sortPagesAsc: "Pages: Low to High",
    deskHint: "Drag spines across shelves • Click to pull out • Shortcuts: / L Esc",
    statsBooks: "Books",
    statsFinished: "Finished",
    statsPages: "Pages logged",
    statsLoaned: "Loaned",
    showcaseSuffix: "Showcase",
  },
};

const AudioEngine = (() => {
  let ctx = null, sfxGain = null, musicGain = null, musicTimer = null, stepIndex = 0;
  const NOTES = [293.66, 349.23, 440.0, 523.25, 440.0, 349.23, 261.63, 329.63, 392.0, 523.25, 392.0, 329.63];

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      sfxGain = ctx.createGain();
      musicGain = ctx.createGain();
      sfxGain.connect(ctx.destination);
      musicGain.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    return ctx;
  }

  function applyVolumes(metaCfg) {
    if (!ctx) return;
    const sVol = metaCfg.sfxEnabled ? (Number(metaCfg.sfxVol) || 0) / 100 : 0;
    const mVol = metaCfg.musicEnabled ? (Number(metaCfg.musicVol) || 0) / 100 : 0;
    sfxGain.gain.setTargetAtTime(sVol * 0.35, ctx.currentTime, 0.03);
    musicGain.gain.setTargetAtTime(mVol * 0.14, ctx.currentTime, 0.15);
  }

  function playHover(metaCfg) {
    if (!metaCfg.sfxEnabled) return;
    const c = ensure(); if (!c) return;
    applyVolumes(metaCfg);
    const now = c.currentTime;
    const osc = c.createOscillator(); const g = c.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(520 + Math.random() * 140, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.045);
    g.gain.setValueAtTime(0.001, now);
    g.gain.exponentialRampToValueAtTime(0.25, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    osc.connect(g); g.connect(sfxGain);
    osc.start(now); osc.stop(now + 0.055);
  }

  function playClick(metaCfg) {
    if (!metaCfg.sfxEnabled) return;
    const c = ensure(); if (!c) return;
    applyVolumes(metaCfg);
    const now = c.currentTime;
    const osc = c.createOscillator(); const g = c.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.07);
    g.gain.setValueAtTime(0.001, now);
    g.gain.exponentialRampToValueAtTime(0.45, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
    osc.connect(g); g.connect(sfxGain);
    osc.start(now); osc.stop(now + 0.085);
  }

  function playMusicNote(metaCfg) {
    if (!metaCfg.musicEnabled) return;
    const c = ensure(); if (!c) return;
    applyVolumes(metaCfg);
    const now = c.currentTime;
    const freq = NOTES[stepIndex % NOTES.length];
    stepIndex += 1;
    const osc = c.createOscillator(); const g = c.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.55, now + 0.28);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 2.3);
    osc.connect(g); g.connect(musicGain);
    osc.start(now); osc.stop(now + 2.4);
  }

  function syncMusic(metaCfg) {
    if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
    if (!metaCfg.musicEnabled) return;
    playMusicNote(metaCfg);
    musicTimer = setInterval(() => playMusicNote(metaCfg), 1950);
  }

  return { ensure, applyVolumes, playHover, playClick, syncMusic };
})();

// DOM
const authModal = document.getElementById("authModal");
const appShell = document.getElementById("appShell");
const authTabLogin = document.getElementById("authTabLogin");
const authTabRegister = document.getElementById("authTabRegister");
const authForm = document.getElementById("authForm");
const authUsernameEl = document.getElementById("authUsername");
const authPasswordEl = document.getElementById("authPassword");
const authSubmitBtn = document.getElementById("authSubmitBtn");
const authErrorEl = document.getElementById("authError");
const activeUserLabel = document.getElementById("activeUserLabel");
const logoutBtn = document.getElementById("logoutBtn");

const shelfFilterSelect = document.getElementById("shelfFilterSelect");
const statusFilterSelect = document.getElementById("statusFilterSelect");
const searchInput = document.getElementById("searchInput");
const goalTextEl = document.getElementById("goalText");
const goalEditBtn = document.getElementById("goalEditBtn");
const viewModeBtn = document.getElementById("viewModeBtn");
const addBookOpenBtn = document.getElementById("addBookOpenBtn");

const wallViewport = document.getElementById("wallViewport");
const wallStage = document.getElementById("wallStage");
const wallLayersEl = document.getElementById("wallLayers");
const hoverTooltipEl = document.getElementById("hoverTooltip");

const pulledShowcaseEl = document.getElementById("pulledShowcase");
const pulledCoverEl = document.getElementById("pulledCover");
const pulledTitleEl = document.getElementById("pulledTitle");
const pulledAuthorEl = document.getElementById("pulledAuthor");
const openCardFromPullBtn = document.getElementById("openCardFromPullBtn");
const shareStoryBtn = document.getElementById("shareStoryBtn");
const returnBookBtn = document.getElementById("returnBookBtn");

const undoShelfBtn = document.getElementById("undoShelfBtn");
const redoShelfBtn = document.getElementById("redoShelfBtn");
const resetShelvesBtn = document.getElementById("resetShelvesBtn");
const deskHintEl = document.getElementById("deskHint");

const drawerTabs = document.querySelectorAll(".tab[data-drawer]");
const drawerSections = {
  shelves: document.getElementById("drawer-shelves"),
  settings: document.getElementById("drawer-settings"),
  backup: document.getElementById("drawer-backup"),
};

const shelfForm = document.getElementById("shelfForm");
const shelfLabelInput = document.getElementById("shelfLabelInput");
const shelfTierSelect = document.getElementById("shelfTierSelect");
const shelfToneSelect = document.getElementById("shelfToneSelect");
const shelfListEl = document.getElementById("shelfList");
const shelfMsgEl = document.getElementById("shelfMsg");

const langSelect = document.getElementById("langSelect");
const cfgParallaxEl = document.getElementById("cfgParallax");
const cfgEveningEl = document.getElementById("cfgEvening");
const cfgDepth3DEl = document.getElementById("cfgDepth3D");
const cfgFillersEl = document.getElementById("cfgFillers");
const cfgSfxEnabledEl = document.getElementById("cfgSfxEnabled");
const cfgSfxVolEl = document.getElementById("cfgSfxVol");
const cfgMusicEnabledEl = document.getElementById("cfgMusicEnabled");
const cfgMusicVolEl = document.getElementById("cfgMusicVol");
const readingSummaryEl = document.getElementById("readingSummary");

const importModeSelect = document.getElementById("importModeSelect");
const exportJsonBtn = document.getElementById("exportJsonBtn");
const importJsonInput = document.getElementById("importJsonInput");
const clearAccountBtn = document.getElementById("clearAccountBtn");
const copyShowcaseBtn = document.getElementById("copyShowcaseBtn");
const syncCloudBtn = document.getElementById("syncCloudBtn");

const cardModal = document.getElementById("cardModal");
const cardNumberEl = document.getElementById("cardNumber");
const closeCardBtn = document.getElementById("closeCardBtn");
const cancelCardBtn = document.getElementById("cancelCardBtn");
const saveCardBtn = document.getElementById("saveCardBtn");
const deleteCardBtn = document.getElementById("deleteCardBtn");
const cardBookIdEl = document.getElementById("cardBookId");
const coverPreviewEl = document.getElementById("coverPreview");
const coverPlaceholderEl = document.getElementById("coverPlaceholder");
const coverFileInput = document.getElementById("coverFileInput");
const clearCoverBtn = document.getElementById("clearCoverBtn");
const cardColorEl = document.getElementById("cardColor");
const isbnInputEl = document.getElementById("isbnInput");
const isbnFetchBtn = document.getElementById("isbnFetchBtn");
const cardTitleEl = document.getElementById("cardTitle");
const cardAuthorEl = document.getElementById("cardAuthor");
const cardStartedEl = document.getElementById("cardStarted");
const cardFinishedEl = document.getElementById("cardFinished");
const cardReadPagesEl = document.getElementById("cardReadPages");
const cardTotalPagesEl = document.getElementById("cardTotalPages");
const cardProgressBarEl = document.getElementById("cardProgressBar");
const cardProgressPctEl = document.getElementById("cardProgressPct");
const cardShelfEl = document.getElementById("cardShelf");
const cardLoanedToEl = document.getElementById("cardLoanedTo");
const cardQuotePageEl = document.getElementById("cardQuotePage");
const cardNotesEl = document.getElementById("cardNotes");
const ratingStarsEl = document.getElementById("ratingStars");
const dotSwatchesEl = document.getElementById("dotSwatches");

let authMode = "login";
let currentUser = null;
let isShowcaseMode = false;
let shelves = JSON.parse(JSON.stringify(DEFAULT_SHELVES));
let books = [];
let meta = {
  goal: 10,
  evening: true,
  parallax: true,
  depth3d: true,
  fillers: true,
  lang: "tr",
  sfxEnabled: true,
  sfxVol: 45,
  musicEnabled: true,
  musicVol: 22,
};
let selectedBookId = null;
let draggedBookId = null;
let shelfHistory = [];
let shelfHistoryIndex = -1;

let draftCoverDataUrl = "";
let draftStatus = "to-read";
let draftGenres = [];
let draftRating = 0;
let draftDot = DOT_COLORS[0];

const clone = (v) => JSON.parse(JSON.stringify(v));
const t = () => I18N[meta.lang] || I18N.tr;

document.addEventListener("click", (e) => {
  if (e.target.closest("button")) AudioEngine.playClick(meta);
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => {}));
}

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
function getUsers() { try { return JSON.parse(localStorage.getItem(USERS_KEY) || "[]"); } catch { return []; } }
function saveUsers(u) { localStorage.setItem(USERS_KEY, JSON.stringify(u)); }

function setAuthMode(mode) {
  authMode = mode;
  authTabLogin.classList.toggle("active", mode === "login");
  authTabRegister.classList.toggle("active", mode === "register");
  authSubmitBtn.textContent = mode === "login" ? t().login : t().createAccount;
  authErrorEl.classList.add("hidden");
}
authTabLogin.addEventListener("click", () => setAuthMode("login"));
authTabRegister.addEventListener("click", () => setAuthMode("register"));

authForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  authErrorEl.classList.add("hidden");
  const username = authUsernameEl.value.trim().toLowerCase();
  const password = authPasswordEl.value;
  if (!username || password.length < 4) return;
  const users = getUsers();
  const hash = await sha256(`${username}:${password}`);

  if (authMode === "register") {
    if (users.some((u) => u.username === username)) { authErrorEl.textContent = t().userExists; authErrorEl.classList.remove("hidden"); return; }
    const newUser = { id: `u-${Date.now()}`, username, hash };
    users.push(newUser); saveUsers(users); enterSession(newUser);
  } else {
    const found = users.find((u) => u.username === username && u.hash === hash);
    if (!found) { authErrorEl.textContent = t().badCreds; authErrorEl.classList.remove("hidden"); return; }
    enterSession(found);
  }
});

function enterSession(user) {
  isShowcaseMode = false;
  currentUser = { id: user.id, username: user.username };
  localStorage.setItem(SESSION_KEY, JSON.stringify(currentUser));
  activeUserLabel.textContent = currentUser.username;
  authModal.classList.add("hidden");
  appShell.classList.remove("hidden");
  addBookOpenBtn.classList.remove("hidden");
  logoutBtn.classList.remove("hidden");
  document.querySelector(".side-drawer")?.classList.remove("hidden");

  try { shelves = JSON.parse(localStorage.getItem(shelvesKey(user.id)) || "null") || clone(DEFAULT_SHELVES); } catch { shelves = clone(DEFAULT_SHELVES); }
  try { books = JSON.parse(localStorage.getItem(booksKey(user.id)) || "[]"); } catch { books = []; }
  try { meta = { ...meta, ...JSON.parse(localStorage.getItem(metaKey(user.id)) || "{}") }; } catch {}

  selectedBookId = null;
  shelfHistory = []; shelfHistoryIndex = -1; recordShelfHistory(shelves);
  syncSettingsUI(); applyI18n(); refreshShelfSelects(); renderAll();
  AudioEngine.syncMusic(meta);
}

logoutBtn.addEventListener("click", () => {
  localStorage.removeItem(SESSION_KEY);
  currentUser = null; books = []; selectedBookId = null;
  pulledShowcaseEl.classList.add("hidden");
  authPasswordEl.value = "";
  appShell.classList.add("hidden"); authModal.classList.remove("hidden");
});

function persistAll() {
  if (!currentUser || isShowcaseMode) return;
  localStorage.setItem(booksKey(currentUser.id), JSON.stringify(books));
  localStorage.setItem(shelvesKey(currentUser.id), JSON.stringify(shelves));
  localStorage.setItem(metaKey(currentUser.id), JSON.stringify(meta));
}

function syncSettingsUI() {
  langSelect.value = meta.lang || "tr";
  cfgParallaxEl.checked = Boolean(meta.parallax);
  cfgEveningEl.checked = Boolean(meta.evening);
  cfgDepth3DEl.checked = Boolean(meta.depth3d);
  cfgFillersEl.checked = Boolean(meta.fillers);
  cfgSfxEnabledEl.checked = Boolean(meta.sfxEnabled);
  cfgSfxVolEl.value = String(meta.sfxVol ?? 45);
  cfgMusicEnabledEl.checked = Boolean(meta.musicEnabled);
  cfgMusicVolEl.value = String(meta.musicVol ?? 22);
}

function applyI18n() {
  const tr = t();
  const gMap = GENRE_LABELS[meta.lang] || GENRE_LABELS.tr;
  document.documentElement.lang = meta.lang;

  document.getElementById("authHeading").textContent = tr.brand;
  document.getElementById("authSubtitle").textContent = tr.authSub;
  authTabLogin.textContent = tr.login;
  authTabRegister.textContent = tr.register;
  document.getElementById("lblAuthUser").textContent = tr.user;
  document.getElementById("lblAuthPass").textContent = tr.pass;
  authSubmitBtn.textContent = authMode === "login" ? tr.login : tr.createAccount;

  document.querySelector(".logo").textContent = tr.brand;
  searchInput.placeholder = tr.searchPh;
  statusFilterSelect.innerHTML = `
    <option value="all">${tr.allStatus}</option>
    <option value="to-read">${tr.toRead}</option>
    <option value="reading">${tr.reading}</option>
    <option value="finished">${tr.finished}</option>
  `;
  document.getElementById("lblGoal").textContent = tr.goal;
  goalEditBtn.textContent = tr.targetBtn;
  viewModeBtn.textContent = appShell.classList.contains("wide-view") ? tr.shelfView : tr.wideView;
  addBookOpenBtn.textContent = tr.addBook;
  logoutBtn.textContent = tr.logout;
  deskHintEl.textContent = tr.deskHint;

  undoShelfBtn.textContent = tr.undo;
  redoShelfBtn.textContent = tr.redo;
  resetShelvesBtn.textContent = tr.defaultShelf;
  openCardFromPullBtn.textContent = tr.openCard;
  shareStoryBtn.textContent = tr.shareStory;
  returnBookBtn.textContent = tr.returnBook;

  document.querySelector('[data-drawer="shelves"]').textContent = tr.shelvesTab;
  document.querySelector('[data-drawer="settings"]').textContent = tr.settingsTab;
  document.querySelector('[data-drawer="backup"]').textContent = tr.backupTab;

  document.getElementById("lblShelvesTitle").textContent = tr.shelvesTitle;
  document.getElementById("lblShelvesHint").textContent = tr.shelvesHint;
  document.getElementById("lblShelfName").textContent = tr.shelfName;
  document.getElementById("lblTier").textContent = tr.tier;
  shelfTierSelect.options[0].textContent = tr.upperTier;
  shelfTierSelect.options[1].textContent = tr.lowerTier;
  document.getElementById("lblTone").textContent = tr.tone;
  shelfToneSelect.options[0].textContent = tr.walnut;
  shelfToneSelect.options[1].textContent = tr.mahogany;
  shelfToneSelect.options[2].textContent = tr.oak;
  shelfToneSelect.options[3].textContent = tr.ebony;
  document.getElementById("addShelfBtn").textContent = tr.addShelf;

  document.getElementById("lblSettingsTitle").textContent = tr.settingsTitle;
  document.getElementById("lblLang").textContent = tr.lang;
  document.getElementById("lblCfgParallax").textContent = tr.parallax;
  document.getElementById("lblCfgEvening").textContent = tr.evening;
  document.getElementById("lblCfgDepth3D").textContent = tr.depth3d;
  document.getElementById("lblCfgFillers").textContent = tr.fillers;
  document.getElementById("lblAudioTitle").textContent = tr.audioTitle;
  document.getElementById("lblCfgSfx").textContent = tr.sfx;
  document.getElementById("lblSfxVol").textContent = tr.sfxVol;
  document.getElementById("lblCfgMusic").textContent = tr.music;
  document.getElementById("lblMusicVol").textContent = tr.musicVol;

  document.getElementById("lblBackupTitle").textContent = tr.backupTitle;
  document.getElementById("lblImportMode").textContent = tr.importMode;
  importModeSelect.options[0].textContent = tr.replace;
  importModeSelect.options[1].textContent = tr.merge;
  document.getElementById("lblImportBtn").textContent = tr.importBtn;
  clearAccountBtn.textContent = tr.resetAcct;
  document.getElementById("lblShareTitle").textContent = tr.shareTitle;
  copyShowcaseBtn.textContent = tr.copyShowcase;
  syncCloudBtn.textContent = tr.syncCloud;
  document.getElementById("lblCloudHint").textContent = tr.cloudHint;

  document.getElementById("cardHeaderTitle").textContent = tr.cardHeader;
  document.getElementById("coverPlaceholder").textContent = tr.uploadCover;
  document.getElementById("lblUploadCover").textContent = tr.uploadCover;
  clearCoverBtn.textContent = tr.removeCover;
  document.getElementById("lblSpineColor").textContent = tr.spineColor;
  document.getElementById("lblTitle").textContent = tr.title;
  document.getElementById("lblAuthor").textContent = tr.author;
  document.getElementById("lblStarted").textContent = tr.started;
  document.getElementById("lblFinished").textContent = tr.finishedDate;
  document.getElementById("lblPages").textContent = tr.pages;
  document.getElementById("lblOf").textContent = tr.of;
  document.getElementById("lblStatus").textContent = tr.status;
  document.getElementById("lblGenre").textContent = tr.genre;
  document.getElementById("lblShelfField").textContent = tr.shelfField;
  document.getElementById("lblRating").textContent = tr.rating;
  document.getElementById("lblLoanedTo").textContent = tr.loanedTo;
  document.getElementById("lblQuotePage").textContent = tr.quotePage;
  document.getElementById("lblNotes").textContent = tr.notes;
  saveCardBtn.textContent = tr.saveCard;
  cancelCardBtn.textContent = tr.cancel;
  deleteCardBtn.textContent = tr.delete;

  document.querySelector('.seg-btn[data-status="to-read"]').textContent = tr.toRead;
  document.querySelector('.seg-btn[data-status="reading"]').textContent = tr.reading;
  document.querySelector('.seg-btn[data-status="finished"]').textContent = tr.finished;
  document.querySelectorAll(".pill").forEach((p) => { p.textContent = gMap[p.dataset.genre] || p.dataset.genre; });
}

function applyMetaUI() {
  const tr = t();
  const finished = books.filter((b) => b.status === "finished").length;
  const totalPagesRead = books.reduce((acc, b) => acc + (Number(b.readPages) || 0), 0);
  const loanedCount = books.filter((b) => b.loanedTo).length;
  goalTextEl.textContent = `${finished} / ${meta.goal}`;
  wallViewport.classList.toggle("evening", Boolean(meta.evening));
  wallViewport.classList.toggle("depth-3d", Boolean(meta.depth3d));
  if (!meta.parallax) wallStage.style.transform = "translate3d(0,0,0)";
  readingSummaryEl.innerHTML = `
    <div>${tr.statsBooks}: <strong>${books.length}</strong></div>
    <div>${tr.statsFinished}: <strong>${finished}</strong></div>
    <div>${tr.statsPages}: <strong>${totalPagesRead}</strong></div>
    <div>${tr.statsLoaned}: <strong>${loanedCount}</strong></div>
  `;
  AudioEngine.applyVolumes(meta);
}

langSelect.addEventListener("change", () => { meta.lang = langSelect.value; persistAll(); applyI18n(); refreshShelfSelects(); renderAll(); });
cfgParallaxEl.addEventListener("change", () => { meta.parallax = cfgParallaxEl.checked; persistAll(); applyMetaUI(); });
cfgEveningEl.addEventListener("change", () => { meta.evening = cfgEveningEl.checked; persistAll(); applyMetaUI(); });
cfgDepth3DEl.addEventListener("change", () => { meta.depth3d = cfgDepth3DEl.checked; persistAll(); applyMetaUI(); });
cfgFillersEl.addEventListener("change", () => { meta.fillers = cfgFillersEl.checked; persistAll(); renderWall(); });

cfgSfxEnabledEl.addEventListener("change", () => { meta.sfxEnabled = cfgSfxEnabledEl.checked; persistAll(); AudioEngine.applyVolumes(meta); });
cfgSfxVolEl.addEventListener("input", () => { meta.sfxVol = Number(cfgSfxVolEl.value); persistAll(); AudioEngine.applyVolumes(meta); });
cfgMusicEnabledEl.addEventListener("change", () => { meta.musicEnabled = cfgMusicEnabledEl.checked; persistAll(); AudioEngine.syncMusic(meta); });
cfgMusicVolEl.addEventListener("input", () => { meta.musicVol = Number(cfgMusicVolEl.value); persistAll(); AudioEngine.applyVolumes(meta); });

document.querySelectorAll("[data-lamp]").forEach((el) => el.addEventListener("click", () => {
  meta.evening = !meta.evening; cfgEveningEl.checked = meta.evening; persistAll(); applyMetaUI();
}));

viewModeBtn.addEventListener("click", () => {
  const wide = appShell.classList.toggle("wide-view");
  viewModeBtn.textContent = wide ? t().shelfView : t().wideView;
});

goalEditBtn.addEventListener("click", () => {
  const next = Number(prompt(t().goalPrompt, String(meta.goal)));
  if (Number.isFinite(next) && next > 0) { meta.goal = Math.round(next); persistAll(); applyMetaUI(); }
});

wallViewport.addEventListener("mousemove", (e) => {
  if (!meta.parallax) return;
  const r = wallViewport.getBoundingClientRect();
  const nx = (e.clientX - r.left) / r.width - 0.5;
  const ny = (e.clientY - r.top) / r.height - 0.5;
  wallStage.style.transform = `translate3d(${(-nx * 18).toFixed(1)}px, ${(-ny * 10).toFixed(1)}px, 0)`;
});

window.addEventListener("keydown", (e) => {
  if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) {
    if (e.key === "Escape") cardModal.classList.add("hidden");
    return;
  }
  if (e.key === "Escape") { cardModal.classList.add("hidden"); selectedBookId = null; syncPulledShowcase(); renderWall(); }
  if (e.key === "/") { e.preventDefault(); searchInput.focus(); }
  if (e.key.toLowerCase() === "l" && currentUser) { meta.evening = !meta.evening; cfgEveningEl.checked = meta.evening; persistAll(); applyMetaUI(); }
});

function updateUndoRedo() { undoShelfBtn.disabled = shelfHistoryIndex <= 0; redoShelfBtn.disabled = shelfHistoryIndex >= shelfHistory.length - 1; }
function recordShelfHistory(snap) {
  const copy = clone(snap);
  shelfHistory = shelfHistory.slice(0, shelfHistoryIndex + 1);
  if (shelfHistory[shelfHistoryIndex] && JSON.stringify(shelfHistory[shelfHistoryIndex]) === JSON.stringify(copy)) { updateUndoRedo(); return; }
  shelfHistory.push(copy);
  if (shelfHistory.length > 40) shelfHistory.shift();
  shelfHistoryIndex = shelfHistory.length - 1;
  updateUndoRedo();
}
undoShelfBtn.addEventListener("click", () => { if (shelfHistoryIndex <= 0) return; shelfHistoryIndex -= 1; shelves = clone(shelfHistory[shelfHistoryIndex]); persistAll(); refreshShelfSelects(); renderAll(); updateUndoRedo(); });
redoShelfBtn.addEventListener("click", () => { if (shelfHistoryIndex >= shelfHistory.length - 1) return; shelfHistoryIndex += 1; shelves = clone(shelfHistory[shelfHistoryIndex]); persistAll(); refreshShelfSelects(); renderAll(); updateUndoRedo(); });
resetShelvesBtn.addEventListener("click", () => {
  if (books.some((b) => !DEFAULT_SHELVES.some((s) => s.id === b.shelf))) { shelfMsgEl.textContent = t().resetShelfBlocked; shelfMsgEl.classList.remove("hidden"); return; }
  shelves = clone(DEFAULT_SHELVES); persistAll(); recordShelfHistory(shelves); refreshShelfSelects(); renderAll();
});

drawerTabs.forEach((tab) => tab.addEventListener("click", () => {
  drawerTabs.forEach((t) => t.classList.toggle("active", t === tab));
  Object.entries(drawerSections).forEach(([k, el]) => el.classList.toggle("hidden", k !== tab.dataset.drawer));
}));

function refreshShelfSelects() {
  const tr = t();
  const prev = shelfFilterSelect.value;
  shelfFilterSelect.innerHTML = `<option value="all">${tr.allShelves}</option>`;
  cardShelfEl.innerHTML = "";
  shelves.forEach((s) => {
    const o1 = document.createElement("option"); o1.value = s.id; o1.textContent = s.label; shelfFilterSelect.appendChild(o1);
    const o2 = document.createElement("option"); o2.value = s.id; o2.textContent = s.label; cardShelfEl.appendChild(o2);
  });
  if ([...shelfFilterSelect.options].some((o) => o.value === prev)) shelfFilterSelect.value = prev;
}

shelfFilterSelect.addEventListener("change", renderWall);
statusFilterSelect.addEventListener("change", renderWall);
searchInput.addEventListener("input", renderWall);

shelfForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const label = shelfLabelInput.value.trim(); if (!label) return;
  shelves.push({ id: `sh-${Date.now().toString().slice(-5)}`, label, tier: shelfTierSelect.value, tone: shelfToneSelect.value, sort: "custom" });
  shelfLabelInput.value = ""; shelfMsgEl.classList.add("hidden");
  persistAll(); recordShelfHistory(shelves); refreshShelfSelects(); renderAll();
});

function renderShelfDrawer() {
  const tr = t();
  shelfListEl.innerHTML = "";
  shelves.forEach((s) => {
    const count = books.filter((b) => b.shelf === s.id).length;
    const card = document.createElement("div"); card.className = "shelf-card";
    card.innerHTML = `<h3>${s.label} (${count})</h3><p>${s.tier === "upper" ? tr.upperTier : tr.lowerTier} • ${tr[s.tone] || s.tone}</p><div class="card-actions"><button class="btn mini rename-btn" type="button">${tr.rename}</button><button class="btn mini danger del-btn" type="button" ${count > 0 ? "disabled" : ""}>${count > 0 ? tr.locked : tr.delete}</button></div>`;
    card.querySelector(".rename-btn").addEventListener("click", () => {
      const next = prompt(tr.renamePrompt, s.label); if (!next?.trim()) return;
      s.label = next.trim(); persistAll(); recordShelfHistory(shelves); refreshShelfSelects(); renderAll();
    });
    card.querySelector(".del-btn").addEventListener("click", () => {
      if (books.some((b) => b.shelf === s.id)) { shelfMsgEl.textContent = tr.shelfHasBooks; shelfMsgEl.classList.remove("hidden"); return; }
      shelves = shelves.filter((x) => x.id !== s.id); shelfMsgEl.classList.add("hidden");
      persistAll(); recordShelfHistory(shelves); refreshShelfSelects(); renderAll();
    });
    shelfListEl.appendChild(card);
  });
}

function syncPulledShowcase() {
  const book = books.find((b) => b.id === selectedBookId);
  if (!book) { pulledShowcaseEl.classList.add("hidden"); return; }
  pulledTitleEl.textContent = book.title; pulledAuthorEl.textContent = book.author;
  if (book.cover) { pulledCoverEl.style.backgroundImage = `url(${book.cover})`; pulledCoverEl.style.backgroundColor = "transparent"; }
  else { pulledCoverEl.style.backgroundImage = "none"; pulledCoverEl.style.backgroundColor = book.color || "#6b2725"; }
  pulledShowcaseEl.classList.remove("hidden");
}
openCardFromPullBtn.addEventListener("click", () => { const b = books.find((x) => x.id === selectedBookId); if (b) openCardModal(b); });
returnBookBtn.addEventListener("click", () => { selectedBookId = null; syncPulledShowcase(); renderWall(); });

function downloadBookStoryPNG(book) {
  const c = document.createElement("canvas"); c.width = 1080; c.height = 1920;
  const g = c.getContext("2d");
  const bg = g.createRadialGradient(540, 620, 120, 540, 960, 1180);
  bg.addColorStop(0, "#3b2316"); bg.addColorStop(1, "#0d0806");
  g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = "rgba(212, 168, 87, 0.55)"; g.lineWidth = 4; g.strokeRect(56, 56, c.width - 112, c.height - 112);
  g.fillStyle = "#d4a857"; g.font = "italic 44px Georgia, serif"; g.textAlign = "center"; g.fillText(t().brand, 540, 165);

  const drawTextAndSave = () => {
    g.fillStyle = "#fff6e5"; g.font = "bold 62px Georgia, serif"; g.fillText(book.title.slice(0, 28), 540, 1170);
    g.fillStyle = "#e6cfa2"; g.font = "italic 40px Georgia, serif"; g.fillText(book.author, 540, 1245);
    const stars = "★".repeat(book.rating || 0) + "☆".repeat(5 - (book.rating || 0));
    g.fillStyle = "#d4a857"; g.font = "54px sans-serif"; g.fillText(stars, 540, 1345);
    if (book.notes) {
      g.fillStyle = "#dfd2c0"; g.font = "34px Georgia, serif";
      const quote = `"${book.notes.slice(0, 110)}${book.notes.length > 110 ? "…" : ""}"`;
      g.fillText(quote, 540, 1465, 860);
    }
    const a = document.createElement("a");
    a.download = `story-${book.title.toLowerCase().replace(/\s+/g, "-")}.png`;
    a.href = c.toDataURL("image/png"); a.click();
  };

  const cw = 460, ch = 680, cx = (1080 - cw) / 2, cy = 320;
  g.fillStyle = book.color || "#6b2725"; g.fillRect(cx, cy, cw, ch);
  if (book.cover) {
    const img = new Image(); img.crossOrigin = "anonymous";
    img.onload = () => { g.drawImage(img, cx, cy, cw, ch); drawTextAndSave(); };
    img.onerror = drawTextAndSave; img.src = book.cover;
  } else {
    g.strokeStyle = "rgba(245, 224, 175, 0.7)"; g.lineWidth = 3; g.strokeRect(cx + 22, cy + 22, cw - 44, ch - 44);
    drawTextAndSave();
  }
}
shareStoryBtn.addEventListener("click", () => { const b = books.find((x) => x.id === selectedBookId); if (b) downloadBookStoryPNG(b); });

function sortShelfBooks(list, mode) {
  const copy = [...list];
  if (mode === "alpha") return copy.sort((a, b) => a.title.localeCompare(b.title, meta.lang === "tr" ? "tr" : "en"));
  if (mode === "pages-desc") return copy.sort((a, b) => (Number(b.totalPages) || 0) - (Number(a.totalPages) || 0));
  if (mode === "pages-asc") return copy.sort((a, b) => (Number(a.totalPages) || 0) - (Number(b.totalPages) || 0));
  return copy;
}

function renderWall() {
  const tr = t();
  wallLayersEl.innerHTML = "";
  const q = searchInput.value.trim().toLowerCase();
  const fs = shelfFilterSelect.value;
  const st = statusFilterSelect.value;

  [{ id: "upper", title: tr.upperGallery, rail: true }, { id: "lower", title: tr.mainWall, rail: false }].forEach((tier) => {
    const tierShelves = shelves.filter((s) => s.tier === tier.id && (fs === "all" || s.id === fs));
    if (!tierShelves.length) return;

    const section = document.createElement("section"); section.className = "tier-section";
    section.innerHTML = `<div class="tier-header"><span>${tier.title}</span><span>${tierShelves.length}</span></div>`;

    tierShelves.forEach((shelf) => {
      const row = document.createElement("div"); row.className = `shelf-row tone-${shelf.tone || "walnut"}`;
      row.addEventListener("dragover", (e) => { if (isShowcaseMode) return; e.preventDefault(); row.classList.add("drag-over"); });
      row.addEventListener("dragleave", () => row.classList.remove("drag-over"));
      row.addEventListener("drop", (e) => {
        if (isShowcaseMode) return;
        e.preventDefault(); row.classList.remove("drag-over");
        if (!draggedBookId) return;
        const b = books.find((x) => x.id === draggedBookId);
        if (b) { b.shelf = shelf.id; shelf.sort = "custom"; persistAll(); renderAll(); }
        draggedBookId = null;
      });

      const toolbar = document.createElement("div"); toolbar.className = "shelf-toolbar";
      const plate = document.createElement("div"); plate.className = "shelf-nameplate"; plate.textContent = shelf.label;
      plate.addEventListener("click", () => { if (!isShowcaseMode) openCardModal(null, shelf.id); });

      const sortSel = document.createElement("select"); sortSel.className = "shelf-sort-select";
      sortSel.innerHTML = `
        <option value="custom">${tr.sortCustom}</option>
        <option value="alpha">${tr.sortAlpha}</option>
        <option value="pages-desc">${tr.sortPagesDesc}</option>
        <option value="pages-asc">${tr.sortPagesAsc}</option>
      `;
      sortSel.value = shelf.sort || "custom";
      sortSel.addEventListener("change", () => { shelf.sort = sortSel.value; persistAll(); renderWall(); });

      toolbar.appendChild(plate); toolbar.appendChild(sortSel);
      row.appendChild(toolbar);

      const strip = document.createElement("div"); strip.className = "books-strip";
      const filtered = books.filter((b) => {
        if (b.shelf !== shelf.id) return false;
        if (st !== "all" && b.status !== st) return false;
        if (!q) return true;
        return b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || (b.genres || []).some((g) => g.toLowerCase().includes(q));
      });
      const shelfBooks = sortShelfBooks(filtered, shelf.sort || "custom");

      if (!shelfBooks.length) {
        const empty = document.createElement("div"); empty.className = "empty-shelf-note"; empty.textContent = tr.emptyShelf;
        strip.appendChild(empty);
      } else {
        shelfBooks.forEach((book, idx) => {
          const spine = document.createElement("div");
          spine.draggable = !isShowcaseMode;
          const seed = (book.id.charCodeAt(book.id.length - 1) + idx * 7) % 100;
          spine.className = `book-spine ${selectedBookId === book.id ? "selected" : ""} ${book.loanedTo ? "loaned" : ""}`;
          spine.style.height = `${78 + (seed % 34)}px`;
          spine.style.width = `${19 + (seed % 15)}px`;
          spine.style.background = book.color || FILLER_COLORS[idx % FILLER_COLORS.length];
          spine.innerHTML = `<span class="spine-label">${book.title}</span>`;

          spine.addEventListener("dragstart", () => { draggedBookId = book.id; });
          spine.addEventListener("mouseenter", (e) => {
            AudioEngine.playHover(meta);
            hoverTooltipEl.textContent = `${book.title} — ${book.author}${book.loanedTo ? ` (${book.loanedTo})` : ""}`;
            hoverTooltipEl.style.left = `${e.clientX + 12}px`; hoverTooltipEl.style.top = `${e.clientY + 12}px`;
            hoverTooltipEl.classList.remove("hidden");
          });
          spine.addEventListener("mousemove", (e) => { hoverTooltipEl.style.left = `${e.clientX + 12}px`; hoverTooltipEl.style.top = `${e.clientY + 12}px`; });
          spine.addEventListener("mouseleave", () => hoverTooltipEl.classList.add("hidden"));
          spine.addEventListener("click", () => { AudioEngine.playClick(meta); selectedBookId = book.id; renderWall(); syncPulledShowcase(); });
          strip.appendChild(spine);
        });
      }

      if (meta.fillers && shelfBooks.length > 0 && shelfBooks.length < 16) {
        for (let i = 0; i < 4; i++) {
          const f = document.createElement("div");
          f.className = "book-spine filler";
          f.style.height = `${72 + ((i * 9) % 24)}px`;
          f.style.width = `${14 + ((i * 5) % 8)}px`;
          f.style.background = FILLER_COLORS[(i + shelf.label.length) % FILLER_COLORS.length];
          strip.appendChild(f);
        }
      }

      row.appendChild(strip); section.appendChild(row);
    });

    wallLayersEl.appendChild(section);
    if (tier.rail) { const rail = document.createElement("div"); rail.className = "balcony-rail"; wallLayersEl.appendChild(rail); }
  });
}

function renderAll() { renderWall(); renderShelfDrawer(); syncPulledShowcase(); applyMetaUI(); }

function compressImageToDataUrl(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement("canvas");
        const ratio = Math.min(280 / img.width, 400 / img.height, 1);
        c.width = Math.round(img.width * ratio); c.height = Math.round(img.height * ratio);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL("image/jpeg", 0.72));
      };
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  });
}

isbnFetchBtn.addEventListener("click", async () => {
  const isbn = isbnInputEl.value.trim().replace(/[^0-9X]/gi, "");
  if (!isbn) return;
  try {
    const res = await fetch(`https://openlibrary.org/api/books?bibkeys=ISBN:${isbn}&format=json&jscmd=data`);
    const info = (await res.json())[`ISBN:${isbn}`];
    if (!info) { alert(t().isbnNotFound); return; }
    if (info.title) cardTitleEl.value = info.title;
    if (info.authors?.[0]?.name) cardAuthorEl.value = info.authors[0].name;
    if (info.number_of_pages) { cardTotalPagesEl.value = info.number_of_pages; updateProgressUI(); }
    if (info.cover?.medium) { draftCoverDataUrl = info.cover.medium; syncCoverPreview(); }
  } catch { alert(t().isbnFail); }
});

function buildRatingAndDots() {
  ratingStarsEl.innerHTML = "";
  for (let i = 1; i <= 5; i++) { const s = document.createElement("span"); s.textContent = i <= draftRating ? "★" : "☆"; s.addEventListener("click", () => { draftRating = i; buildRatingAndDots(); }); ratingStarsEl.appendChild(s); }
  dotSwatchesEl.innerHTML = "";
  DOT_COLORS.forEach((c) => { const d = document.createElement("button"); d.type = "button"; d.className = `dot-swatch ${draftDot === c ? "active" : ""}`; d.style.background = c; d.addEventListener("click", () => { draftDot = c; buildRatingAndDots(); }); dotSwatchesEl.appendChild(d); });
}

function updateProgressUI() {
  const r = Math.max(0, Number(cardReadPagesEl.value) || 0);
  const tot = Math.max(1, Number(cardTotalPagesEl.value) || 1);
  const pct = Math.min(100, Math.round((r / tot) * 100));
  cardProgressBarEl.style.width = `${pct}%`; cardProgressPctEl.textContent = `${pct}%`;
}

function syncCoverPreview() {
  if (draftCoverDataUrl) { coverPreviewEl.style.backgroundImage = `url(${draftCoverDataUrl})`; coverPlaceholderEl.classList.add("hidden"); }
  else { coverPreviewEl.style.backgroundImage = "none"; coverPreviewEl.style.backgroundColor = cardColorEl.value || "#6b2725"; coverPlaceholderEl.classList.remove("hidden"); }
}

function openCardModal(book, defaultShelfId) {
  const idx = book ? books.findIndex((b) => b.id === book.id) : books.length;
  cardNumberEl.textContent = `No. ${String(idx + 1).padStart(2, "0")}`;
  cardBookIdEl.value = book?.id || "";
  cardTitleEl.value = book?.title || "";
  cardAuthorEl.value = book?.author || "";
  cardStartedEl.value = book?.started || "";
  cardFinishedEl.value = book?.finished || "";
  cardReadPagesEl.value = book?.readPages ?? 0;
  cardTotalPagesEl.value = book?.totalPages ?? 320;
  cardShelfEl.value = book?.shelf || defaultShelfId || shelves[0]?.id || "";
  cardLoanedToEl.value = book?.loanedTo || "";
  cardQuotePageEl.value = book?.quotePage || "";
  cardNotesEl.value = book?.notes || "";
  cardColorEl.value = book?.color || "#6b2725";
  isbnInputEl.value = book?.isbn || "";

  draftCoverDataUrl = book?.cover || ""; draftStatus = book?.status || "to-read";
  draftGenres = Array.isArray(book?.genres) ? [...book.genres] : [];
  draftRating = book?.rating || 0; draftDot = book?.dot || DOT_COLORS[0];

  document.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.status === draftStatus));
  document.querySelectorAll(".pill").forEach((p) => p.classList.toggle("active", draftGenres.includes(p.dataset.genre)));
  deleteCardBtn.classList.toggle("hidden", !book);
  syncCoverPreview(); updateProgressUI(); buildRatingAndDots();
  cardModal.classList.remove("hidden");
}

addBookOpenBtn.addEventListener("click", () => openCardModal(null, shelfFilterSelect.value !== "all" ? shelfFilterSelect.value : shelves[0]?.id));
closeCardBtn.addEventListener("click", () => cardModal.classList.add("hidden"));
cancelCardBtn.addEventListener("click", () => cardModal.classList.add("hidden"));
cardReadPagesEl.addEventListener("input", updateProgressUI);
cardTotalPagesEl.addEventListener("input", updateProgressUI);
cardColorEl.addEventListener("input", syncCoverPreview);

document.querySelectorAll(".seg-btn").forEach((btn) => btn.addEventListener("click", () => { draftStatus = btn.dataset.status; document.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.status === draftStatus)); }));
document.querySelectorAll(".pill").forEach((pill) => pill.addEventListener("click", () => { const g = pill.dataset.genre; draftGenres = draftGenres.includes(g) ? draftGenres.filter((x) => x !== g) : [...draftGenres, g]; pill.classList.toggle("active", draftGenres.includes(g)); }));

coverFileInput.addEventListener("change", async (e) => {
  const file = e.target.files?.[0]; if (!file) return;
  draftCoverDataUrl = await compressImageToDataUrl(file);
  syncCoverPreview(); coverFileInput.value = "";
});
clearCoverBtn.addEventListener("click", () => { draftCoverDataUrl = ""; syncCoverPreview(); });

saveCardBtn.addEventListener("click", () => {
  const title = cardTitleEl.value.trim(); const author = cardAuthorEl.value.trim();
  if (!title || !author) { alert(t().requiredMsg); return; }
  const id = cardBookIdEl.value || `bk-${Date.now()}`;
  const payload = {
    id, title, author, isbn: isbnInputEl.value.trim(),
    started: cardStartedEl.value, finished: cardFinishedEl.value,
    readPages: Math.max(0, Number(cardReadPagesEl.value) || 0),
    totalPages: Math.max(1, Number(cardTotalPagesEl.value) || 320),
    status: draftStatus, genres: [...draftGenres], rating: draftRating, dot: draftDot,
    shelf: cardShelfEl.value, loanedTo: cardLoanedToEl.value.trim(), quotePage: cardQuotePageEl.value.trim(),
    color: cardColorEl.value || "#6b2725", cover: draftCoverDataUrl, notes: cardNotesEl.value.trim(),
  };
  const idx = books.findIndex((b) => b.id === id);
  if (idx >= 0) books[idx] = payload; else books.push(payload);
  selectedBookId = id; persistAll(); cardModal.classList.add("hidden"); renderAll();
});

deleteCardBtn.addEventListener("click", () => {
  const id = cardBookIdEl.value; if (!id || !confirm(t().deleteConfirm)) return;
  books = books.filter((b) => b.id !== id);
  if (selectedBookId === id) selectedBookId = null;
  persistAll(); cardModal.classList.add("hidden"); renderAll();
});

exportJsonBtn.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify({ app: "Sanal Kütüphanem", shelves, books, meta }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob); const a = document.createElement("a");
  a.href = url; a.download = `sanal-kutuphanem-${currentUser?.username || "backup"}.json`; a.click(); URL.revokeObjectURL(url);
});

importJsonInput.addEventListener("change", async (e) => {
  const file = e.target.files?.[0]; if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    const incomingBooks = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.books) ? parsed.books : null;
    if (!incomingBooks) throw new Error("Format");
    if (importModeSelect.value === "merge") {
      const map = new Map(books.map((b) => [b.id, b]));
      incomingBooks.forEach((b) => map.set(b.id, b));
      books = [...map.values()];
    } else {
      books = incomingBooks;
      if (Array.isArray(parsed?.shelves) && parsed.shelves.length) { shelves = parsed.shelves; recordShelfHistory(shelves); }
      if (parsed?.meta) meta = { ...meta, ...parsed.meta };
    }
    persistAll(); syncSettingsUI(); applyI18n(); refreshShelfSelects(); renderAll(); AudioEngine.syncMusic(meta); alert(t().importedOk);
  } catch { alert(t().invalidJson); }
  importJsonInput.value = "";
});

clearAccountBtn.addEventListener("click", () => {
  if (!currentUser || !confirm(t().resetConfirm)) return;
  books = []; shelves = clone(DEFAULT_SHELVES);
  meta = { ...meta, goal: 10, evening: true, parallax: true, depth3d: true, fillers: true };
  selectedBookId = null; shelfHistory = []; shelfHistoryIndex = -1; recordShelfHistory(shelves);
  persistAll(); refreshShelfSelects(); renderAll();
});

copyShowcaseBtn.addEventListener("click", async () => {
  const lightBooks = books.map(({ cover, ...rest }) => rest);
  const payload = { shelves, books: lightBooks, owner: currentUser?.username || "Library" };
  const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
  const url = `${location.origin}${location.pathname}?showcase=${encoded}`;
  try { await navigator.clipboard.writeText(url); alert(t().showcaseCopied); }
  catch { prompt(t().copyLinkPrompt, url); }
});

syncCloudBtn.addEventListener("click", async () => {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !currentUser) { alert(t().cloudMissing); return; }
  const res = await fetch(`${SUPABASE_URL}/rest/v1/libraries`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      Prefer: "resolution=merge-duplicates",
    },
    body: JSON.stringify({ user_key: currentUser.username, shelves, books, meta, updated_at: new Date().toISOString() }),
  });
  alert(res.ok ? t().cloudOk : t().cloudFail);
});

(function init() {
  const raw = new URLSearchParams(location.search).get("showcase");
  if (raw) {
    try {
      const data = JSON.parse(decodeURIComponent(escape(atob(raw))));
      isShowcaseMode = true;
      authModal.classList.add("hidden");
      appShell.classList.remove("hidden");
      shelves = data.shelves || clone(DEFAULT_SHELVES);
      books = data.books || [];
      activeUserLabel.textContent = `${data.owner} (${t().showcaseSuffix})`;
      addBookOpenBtn.classList.add("hidden");
      logoutBtn.classList.add("hidden");
      document.querySelector(".side-drawer")?.classList.add("hidden");
      applyI18n(); refreshShelfSelects(); renderAll();
      return;
    } catch {}
  }
  applyI18n();
  try { const s = JSON.parse(localStorage.getItem(SESSION_KEY) || "null"); if (s?.id && s?.username) enterSession(s); } catch (_) {}
})();