(() => {
  "use strict";

  /* =========================================================
     Données & constantes
     ========================================================= */

  const STORAGE_KEY = "le-petit-creneau.activities.v1";
  const VIEW_KEY = "le-petit-creneau.view.v1";
  const SEED_VERSION_KEY = "le-petit-creneau.seed-version.v1";
  const CURRENT_SEED_VERSION = 2;
  const SEED_V2_IDS = ["seed-ceramique"];

  const TYPES = {
    bouger: { label: "Bouger", color: "#FF9A8B", icon: "bolt" },
    "se-poser": { label: "Se poser", color: "#A9C4FF", icon: "moon" },
    creer: { label: "Créer", color: "#FFD97D", icon: "spark" },
    sortir: { label: "Sortir", color: "#C9B6FF", icon: "pin" },
    partager: { label: "Partager", color: "#FFB3D1", icon: "users" },
    cuisiner: { label: "Cuisiner", color: "#9EE6C8", icon: "pot" },
  };
  const TYPE_KEYS = Object.keys(TYPES);

  const SEASONS = {
    printemps: { label: "Printemps", order: 0 },
    ete: { label: "Été", order: 1 },
    automne: { label: "Automne", order: 2 },
    hiver: { label: "Hiver", order: 3 },
    all: { label: "Toute l'année", order: 4 },
  };
  const SEASON_ORDER = ["printemps", "ete", "automne", "hiver", "all"];
  const SEASON_CONTEXT = {
    printemps: "au printemps",
    ete: "en été",
    automne: "en automne",
    hiver: "en hiver",
  };

  const COMPANIONS = {
    solo: { label: "En solo", context: "en solo", icon: "user" },
    couple: { label: "En couple", context: "en couple", icon: "heart" },
    amis: { label: "Entre amis", context: "entre amis", icon: "users" },
    all: { label: "Peu importe", context: "", icon: "spark" },
  };
  const COMPANION_ORDER = ["solo", "couple", "amis", "all"];

  const MOMENTS = {
    now: { label: "Maintenant", full: "À faire maintenant" },
    plan: { label: "À prévoir", full: "À prévoir" },
  };

  const DURATION_FILTERS = {
    all: { label: "Toutes les durées", context: "" },
    short: { label: "Moins de 30 min", context: "moins de 30 min" },
    medium: { label: "30 min à 1 h", context: "entre 30 min et 1 h" },
    long: { label: "1 h à 2 h", context: "entre 1 h et 2 h" },
    xl: { label: "Plus de 2 h", context: "plus de 2 h" },
  };

  const SORT_OPTIONS = [
    { value: "recent", label: "Ajout récent" },
    { value: "duration-asc", label: "Durée croissante" },
    { value: "duration-desc", label: "Durée décroissante" },
    { value: "season", label: "Saison" },
    { value: "type", label: "Type" },
    { value: "companions", label: "Avec qui" },
    { value: "moment-now", label: "À faire maintenant d'abord" },
    { value: "moment-plan", label: "À prévoir d'abord" },
  ];

  const SEED_ACTIVITIES = [
    {
      id: "seed-chocolat",
      title: "Préparer un chocolat chaud",
      description:
        "Faites fondre le chocolat doucement, ajoutez une pincée de cannelle et installez-vous près de la fenêtre.",
      type: "cuisiner",
      duration: 20,
      seasons: ["hiver"],
      moment: "now",
      companions: ["solo", "couple"],
    },
    {
      id: "seed-marche",
      title: "Marcher sans musique",
      description:
        "Juste le bruit des pas et le ciel. Prenez la rue que vous ne prenez jamais.",
      type: "bouger",
      duration: 45,
      seasons: ["all"],
      moment: "now",
      companions: ["solo"],
    },
    {
      id: "seed-lecture",
      title: "Lire dix pages au chaud",
      description:
        "Un plaid, un thé, et le livre abandonné sur la table de nuit. On ne demande rien de plus.",
      type: "se-poser",
      duration: 15,
      seasons: ["automne", "hiver"],
      moment: "now",
      companions: ["solo", "couple"],
    },
    {
      id: "seed-soupe",
      title: "Mijoter une soupe de saison",
      description:
        "Courge, oignon, une pointe de gingembre. Mixez, goûtez, ajustez.",
      type: "cuisiner",
      duration: 60,
      seasons: ["automne", "hiver"],
      moment: "now",
      companions: ["solo", "couple"],
    },
    {
      id: "seed-orange",
      title: "Sécher des rondelles d'orange",
      description:
        "Glissez-les au four à feu très doux : la maison sentira bon pour toute la soirée.",
      type: "creer",
      duration: 180,
      seasons: ["automne", "hiver"],
      moment: "now",
      companions: ["solo", "couple", "amis"],
    },
    {
      id: "seed-appel",
      title: "Appeler quelqu'un que vous n'avez pas vu depuis longtemps",
      description:
        "Pas de message cette fois : un vrai appel, même court, pour prendre des nouvelles.",
      type: "partager",
      duration: 20,
      seasons: ["all"],
      moment: "now",
      companions: ["solo"],
    },
    {
      id: "seed-carte",
      title: "Écrire une carte postale à la main",
      description:
        "Un mot de trois lignes, un timbre et une boîte aux lettres. Le plaisir est dans l'attente.",
      type: "creer",
      duration: 25,
      seasons: ["all"],
      moment: "now",
      companions: ["solo"],
    },
    {
      id: "seed-respiration",
      title: "S'offrir cinq minutes de respiration",
      description:
        "Fermez les yeux, respirez quatre temps, expirez six. Rien d'autre à réussir.",
      type: "se-poser",
      duration: 10,
      seasons: ["all"],
      moment: "now",
      companions: ["solo"],
    },
    {
      id: "seed-mediatheque",
      title: "Flâner à la médiathèque",
      description:
        "Pas de liste de lecture : laissez-vous surprendre par la première couverture qui vous arrête.",
      type: "sortir",
      duration: 45,
      seasons: ["all"],
      moment: "now",
      companions: ["solo", "couple", "amis"],
    },
    {
      id: "seed-crepes",
      title: "Cuisiner des crêpes pour le goûter",
      description:
        "La pâte repose une heure pendant que vous choisissez la garniture. Sucre-citron, évidemment.",
      type: "cuisiner",
      duration: 45,
      seasons: ["all"],
      moment: "now",
      companions: ["solo", "couple", "amis"],
    },
    {
      id: "seed-bowling",
      title: "Réserver une soirée bowling",
      description:
        "Un mardi soir, c'est souvent moins cher. Choisissez une date et prévenez les amis.",
      type: "partager",
      duration: 90,
      seasons: ["all"],
      moment: "plan",
      companions: ["couple", "amis"],
    },
    {
      id: "seed-cinema",
      title: "S'offrir une séance de cinéma",
      description:
        "Regardez les horaires du quartier, prenez la séance du dimanche et restez jusqu'au bout du générique.",
      type: "sortir",
      duration: 120,
      seasons: ["all"],
      moment: "plan",
      companions: ["solo", "couple", "amis"],
    },
    {
      id: "seed-expo",
      title: "Visiter l'exposition du moment",
      description:
        "Jetez un œil à l'agenda culturel de la ville et bloquez une heure pour y aller.",
      type: "sortir",
      duration: 75,
      seasons: ["all"],
      moment: "plan",
      companions: ["solo", "couple", "amis"],
    },
    {
      id: "seed-jeux",
      title: "Organiser une soirée jeux de société",
      description:
        "Sortez deux jeux, prévoyez de quoi grignoter et laissez quelqu'un choisir la musique.",
      type: "partager",
      duration: 90,
      seasons: ["all"],
      moment: "plan",
      companions: ["couple", "amis"],
    },
    {
      id: "seed-ceramique",
      title: "Réserver un atelier de peinture sur céramique",
      description:
        "Choisissez une pièce, peignez-la à votre goût et récupérez-la après cuisson.",
      type: "creer",
      duration: 120,
      seasons: ["all"],
      moment: "plan",
      companions: ["couple", "amis"],
    },
    {
      id: "seed-patinoire",
      title: "Aller à la patinoire",
      description:
        "Même sans savoir patiner. Les premiers tours sont les plus drôles.",
      type: "bouger",
      duration: 90,
      seasons: ["hiver"],
      moment: "plan",
      companions: ["couple", "amis"],
    },
    {
      id: "seed-playlist",
      title: "Composer une playlist de printemps",
      description:
        "Dix titres qui donnent envie d'ouvrir les fenêtres. À écouter dans l'ordre, tant pis.",
      type: "creer",
      duration: 30,
      seasons: ["printemps"],
      moment: "now",
      companions: ["solo"],
    },
    {
      id: "seed-pique-nique",
      title: "Pique-niquer au parc",
      description:
        "Chacun apporte quelque chose à partager. Le drap de plage, c'est vous.",
      type: "partager",
      duration: 120,
      seasons: ["printemps", "ete"],
      moment: "plan",
      companions: ["couple", "amis"],
    },
    {
      id: "seed-baignade",
      title: "Se baigner au lac",
      description:
        "Repérez un coin tranquille, emportez une serviette et n'oubliez pas de prendre votre temps.",
      type: "bouger",
      duration: 90,
      seasons: ["ete"],
      moment: "plan",
      companions: ["solo", "couple", "amis"],
    },
    {
      id: "seed-barbecue",
      title: "Faire un barbecue partagé",
      description:
        "Les uns apportent les légumes, les autres la salade. Vous, vous vous occupez du feu.",
      type: "partager",
      duration: 180,
      seasons: ["ete"],
      moment: "plan",
      companions: ["couple", "amis"],
    },
    {
      id: "seed-cocktail",
      title: "Préparer un cocktail sans alcool",
      description:
        "Citron vert, menthe fraîche, gingembre et beaucoup de glace. À boire au soleil.",
      type: "cuisiner",
      duration: 15,
      seasons: ["ete"],
      moment: "now",
      companions: ["solo", "couple", "amis"],
    },
    {
      id: "seed-feuilles",
      title: "Cueillir des feuilles pour les faire sécher",
      description:
        "Prenez les plus belles, glissez-les dans un gros livre et attendez quelques jours.",
      type: "creer",
      duration: 30,
      seasons: ["automne"],
      moment: "now",
      companions: ["solo", "couple", "amis"],
    },
    {
      id: "seed-velo",
      title: "Faire une balade à vélo au lever du jour",
      description:
        "Sortez avant que la ville ne s'éveille. Le petit-déjeuner aura un autre goût au retour.",
      type: "bouger",
      duration: 60,
      seasons: ["printemps", "ete"],
      moment: "plan",
      companions: ["solo", "couple", "amis"],
    },
  ];

  const collator = new Intl.Collator("fr", { sensitivity: "base" });
  const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobileQuery = window.matchMedia("(max-width: 640px)");

  /* =========================================================
     État
     ========================================================= */

  const state = {
    activities: [],
    filters: { moment: "now", season: "all", duration: "all", type: "all", companions: "all" },
    sort: "recent",
    selectedId: null,
    editingId: null,
    isDrawing: false,
  };

  let drawTimer = null;
  let drawToken = 0;
  let toastTimer = null;
  let quickPickFrame = null;
  let mobileFiltersOpen = false;
  let deferredInstallPrompt = null;

  /* =========================================================
     Raccourcis DOM
     ========================================================= */

  const byId = (id) => document.getElementById(id);

  const els = {
    today: byId("today-label"),
    openAddTop: byId("open-add-top"),

    pickCard: byId("pick-card"),
    pickSerial: byId("pick-serial"),
    pickBody: byId("pick-body"),
    pickKicker: byId("pick-kicker"),
    pickTitle: byId("pick-title"),
    pickDesc: byId("pick-desc"),
    pickMeta: byId("pick-meta"),
    pickEmpty: byId("pick-empty"),
    pickEmptyKicker: byId("pick-empty-kicker"),
    pickEmptyTitle: byId("pick-empty-title"),
    pickEmptyDesc: byId("pick-empty-desc"),
    emptyShowAll: byId("empty-show-all"),
    emptyAdd: byId("empty-add"),
    pickBottom: byId("pick-bottom"),
    pickBtn: byId("pick-btn"),
    pickBtnLabel: byId("pick-btn-label"),
    pickHint: byId("pick-hint"),
    quickPick: byId("quick-pick-btn"),
    quickPickLabel: byId("quick-pick-label"),

    sortSelect: byId("sort-select"),
    typeFilter: byId("type-filter"),
    durationFilter: byId("duration-filter"),
    showAllBtn: byId("show-all-btn"),
    filtersPanel: byId("filters-panel"),
    filtersToggle: byId("filters-toggle"),
    filtersCount: byId("filters-count"),
    mobileShowAll: byId("mobile-show-all-btn"),
    carnetContext: byId("carnet-context"),
    resultCount: byId("result-count"),
    activityList: byId("activity-list"),
    listEmpty: byId("list-empty"),
    listEmptyTitle: byId("list-empty-title"),
    listEmptyText: byId("list-empty-text"),
    emptyListShowAll: byId("empty-list-show-all"),
    emptyListAdd: byId("empty-list-add"),

    installBtn: byId("install-btn"),
    resetBtn: byId("reset-btn"),

    activityDialog: byId("activity-dialog"),
    activityDialogEyebrow: byId("activity-dialog-eyebrow"),
    activityDialogTitle: byId("activity-dialog-title"),
    activityForm: byId("activity-form"),
    titleInput: byId("activity-title-input"),
    descInput: byId("activity-desc-input"),
    descCount: byId("desc-count"),
    typeInput: byId("activity-type-input"),
    durationInput: byId("activity-duration-input"),
    durationPresets: byId("duration-presets"),
    seasonOptions: byId("season-options"),
    companionOptions: byId("companion-options"),
    momentOptions: byId("moment-options"),
    titleError: byId("title-error"),
    typeError: byId("type-error"),
    durationError: byId("duration-error"),
    seasonsError: byId("seasons-error"),
    companionsError: byId("companions-error"),
    momentError: byId("moment-error"),
    activitySubmit: byId("activity-submit"),

    resetDialog: byId("reset-dialog"),
    confirmReset: byId("confirm-reset"),

    toast: byId("toast"),
    liveRegion: byId("live-region"),
  };

  const momentButtons = Array.from(document.querySelectorAll("[data-moment]"));
  const seasonButtons = Array.from(document.querySelectorAll("[data-season]"));
  const companionButtons = Array.from(document.querySelectorAll("[data-companion]"));
  const presetButtons = Array.from(els.durationPresets.querySelectorAll("[data-duration]"));
  const seasonCheckboxes = Array.from(els.seasonOptions.querySelectorAll('input[name="season"]'));
  const companionCheckboxes = Array.from(
    els.companionOptions.querySelectorAll('input[name="companion"]'),
  );
  const momentRadios = Array.from(els.activityForm.querySelectorAll('input[name="moment"]'));
  const allDialogs = Array.from(document.querySelectorAll("dialog"));

  /* =========================================================
     Utilitaires
     ========================================================= */

  function getSeasonForDate(date) {
    const month = date.getMonth();
    if (month >= 2 && month <= 4) return "printemps";
    if (month >= 5 && month <= 7) return "ete";
    if (month >= 8 && month <= 10) return "automne";
    return "hiver";
  }

  const currentSeason = getSeasonForDate(new Date());

  function capitalizeFirst(text) {
    return text ? text.charAt(0).toUpperCase() + text.slice(1) : text;
  }

  function createId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return `act-${window.crypto.randomUUID()}`;
    }
    return `act-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      };
      return entities[character];
    });
  }

  function cssEscape(value) {
    if (window.CSS && typeof window.CSS.escape === "function") {
      return window.CSS.escape(value);
    }
    return String(value).replace(/["\\]/g, "\\$&");
  }

  function iconMarkup(name) {
    const isStar = name === "star";
    return `<svg class="icon${isStar ? " icon--star" : ""}" viewBox="${isStar ? "0 0 48 48" : "0 0 24 24"}" aria-hidden="true" focusable="false"><use href="#icon-${name}"></use></svg>`;
  }

  function formatDuration(minutes) {
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;
    return rest === 0 ? `${hours} h` : `${hours} h ${String(rest).padStart(2, "0")}`;
  }

  function formatSeasons(seasons) {
    if (seasons.includes("all")) return "Toute l'année";
    return SEASON_ORDER.filter((season) => season !== "all" && seasons.includes(season))
      .map((season) => SEASONS[season].label)
      .join(" · ");
  }

  function formatCompanions(companions) {
    if (companions.includes("all")) return COMPANIONS.all.label;
    return COMPANION_ORDER.filter((companion) => companion !== "all" && companions.includes(companion))
      .map((companion) => COMPANIONS[companion].label)
      .join(" · ");
  }

  function companionIcon(companions) {
    if (companions.includes("all")) return COMPANIONS.all.icon;
    const selected = COMPANION_ORDER.filter((companion) => companions.includes(companion));
    return selected.length === 1 ? COMPANIONS[selected[0]].icon : "users";
  }

  function cleanCompanions(value) {
    if (!Array.isArray(value)) return [];
    const valid = value.filter((companion) =>
      Object.prototype.hasOwnProperty.call(COMPANIONS, companion),
    );
    if (!valid.length) return [];
    return valid.includes("all")
      ? ["all"]
      : COMPANION_ORDER.filter((companion) => companion !== "all" && valid.includes(companion));
  }

  function announce(message) {
    els.liveRegion.textContent = "";
    window.setTimeout(() => {
      els.liveRegion.textContent = message;
    }, 50);
  }

  function pluralizeIdeas(count) {
    return `${count} idée${count > 1 ? "s" : ""}`;
  }

  /* =========================================================
     Stockage local
     ========================================================= */

  function seedActivities() {
    const base = Date.now();
    return SEED_ACTIVITIES.map((activity, index) => ({
      ...activity,
      seasons: [...activity.seasons],
      companions: [...activity.companions],
      createdAt: base - index * 60000,
    }));
  }

  function normalizeActivity(raw) {
    if (!raw || typeof raw !== "object") return null;

    const title = typeof raw.title === "string" ? raw.title.trim().slice(0, 60) : "";
    if (!title) return null;
    if (!TYPE_KEYS.includes(raw.type)) return null;

    const duration = Number(raw.duration);
    if (!Number.isFinite(duration) || duration < 5 || duration > 720) return null;

    const seasons = Array.isArray(raw.seasons)
      ? raw.seasons.filter((season) => Object.prototype.hasOwnProperty.call(SEASONS, season))
      : [];
    if (!seasons.length) return null;

    const cleanSeasons = seasons.includes("all")
      ? ["all"]
      : SEASON_ORDER.filter((season) => season !== "all" && seasons.includes(season));

    const moment = raw.moment === "plan" ? "plan" : raw.moment === "now" ? "now" : null;
    if (!moment) return null;

    let cleanCompanionList = cleanCompanions(raw.companions);
    if (!cleanCompanionList.length) {
      // Migration douce : les idées du carnet de départ récupèrent leurs tags,
      // les activités ajoutées avant cette version restent valables avec « Peu importe ».
      const seedMatch = SEED_ACTIVITIES.find((activity) => activity.id === raw.id);
      cleanCompanionList = seedMatch ? [...seedMatch.companions] : ["all"];
    }

    return {
      id: typeof raw.id === "string" && raw.id ? raw.id : createId(),
      title,
      description: typeof raw.description === "string" ? raw.description.trim().slice(0, 180) : "",
      type: raw.type,
      duration: Math.round(duration),
      seasons: cleanSeasons,
      companions: cleanCompanionList,
      moment,
      createdAt: Number.isFinite(Number(raw.createdAt)) ? Number(raw.createdAt) : Date.now(),
    };
  }

  function loadActivitiesFromRaw(raw) {
    if (raw === null) return seedActivities();

    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) throw new Error("Le carnet n'est pas une liste.");
      if (parsed.length === 0) return [];

      const valid = parsed.map(normalizeActivity).filter(Boolean);
      return valid.length ? valid : seedActivities();
    } catch (error) {
      console.warn("Carnet local illisible, retour au carnet de départ.", error);
      return seedActivities();
    }
  }

  function readSeedVersion() {
    try {
      return Number(window.localStorage.getItem(SEED_VERSION_KEY)) || 1;
    } catch (error) {
      return CURRENT_SEED_VERSION;
    }
  }

  function persistSeedVersion() {
    try {
      window.localStorage.setItem(SEED_VERSION_KEY, String(CURRENT_SEED_VERSION));
    } catch (error) {
      console.warn("Enregistrement de la version du carnet impossible.", error);
    }
  }

  // Ajoute une seule fois les idées arrivées après la première version du carnet,
  // sans ressusciter celles que l'utilisateur a supprimées ni écraser ses créations.
  function applySeedUpdates(activities) {
    if (readSeedVersion() >= CURRENT_SEED_VERSION) return activities;

    if (activities.length > 0) {
      const base = Date.now();
      let changed = false;

      SEED_V2_IDS.forEach((id, index) => {
        if (activities.some((activity) => activity.id === id)) return;
        const seed = SEED_ACTIVITIES.find((activity) => activity.id === id);
        if (!seed) return;
        activities.push({
          ...seed,
          seasons: [...seed.seasons],
          companions: [...seed.companions],
          createdAt: base - index * 60000,
        });
        changed = true;
      });

      if (changed) {
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(activities));
        } catch (error) {
          console.warn("Mise à jour du carnet local impossible.", error);
        }
      }
    }

    persistSeedVersion();
    return activities;
  }

  function loadActivities() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw === null) {
        const seeded = seedActivities();
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
        } catch (error) {
          console.warn("Enregistrement initial impossible.", error);
        }
        persistSeedVersion();
        return seeded;
      }
      return applySeedUpdates(loadActivitiesFromRaw(raw));
    } catch (error) {
      console.warn("Accès au stockage local impossible.", error);
      return seedActivities();
    }
  }

  function persist() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.activities));
      return true;
    } catch (error) {
      console.warn("Enregistrement local impossible.", error);
      showToast("L'enregistrement local est indisponible : les modifications resteront pour cette session.");
      return false;
    }
  }

  function parseView(raw) {
    if (raw === null) return null;

    try {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return null;

      const f = parsed.filters || {};
      const moment = ["all", "now", "plan"].includes(f.moment) ? f.moment : null;
      const season =
        f.season === "all" || (typeof f.season === "string" && Object.prototype.hasOwnProperty.call(SEASONS, f.season))
          ? f.season
          : null;
      const duration =
        typeof f.duration === "string" && Object.prototype.hasOwnProperty.call(DURATION_FILTERS, f.duration)
          ? f.duration
          : null;
      const type =
        f.type === "all" || TYPE_KEYS.includes(f.type) ? f.type : null;
      const companions =
        typeof f.companions === "undefined"
          ? "all"
          : typeof f.companions === "string" && COMPANION_ORDER.includes(f.companions)
            ? f.companions
            : null;
      const sort = SORT_OPTIONS.some((option) => option.value === parsed.sort)
        ? parsed.sort
        : "recent";

      if (!moment || !season || !duration || !type || !companions) return null;
      return { filters: { moment, season, duration, type, companions }, sort };
    } catch (error) {
      console.warn("Préférences d'affichage illisibles, retour aux filtres par défaut.", error);
      return null;
    }
  }

  function loadView() {
    try {
      return parseView(window.localStorage.getItem(VIEW_KEY));
    } catch (error) {
      console.warn("Lecture des préférences d'affichage impossible.", error);
      return null;
    }
  }

  function persistView() {
    try {
      window.localStorage.setItem(
        VIEW_KEY,
        JSON.stringify({ filters: state.filters, sort: state.sort }),
      );
    } catch (error) {
      console.warn("Enregistrement des préférences d'affichage impossible.", error);
    }
  }

  /* =========================================================
     Filtres, tri & sélection
     ========================================================= */

  function getAllFilters() {
    return { moment: "all", season: "all", duration: "all", type: "all", companions: "all" };
  }

  function getDefaultFilters() {
    return {
      moment: "now",
      season: currentSeason,
      duration: "all",
      type: "all",
      companions: "all",
    };
  }

  function resetFiltersToAll() {
    state.filters = getAllFilters();
  }

  function applyDefaultFilters() {
    state.filters = getDefaultFilters();
  }

  function hasActiveFilters() {
    return ["moment", "season", "duration", "type", "companions"].some(
      (key) => state.filters[key] !== "all",
    );
  }

  function activeFilterCount() {
    return ["moment", "season", "duration", "type", "companions"].filter(
      (key) => state.filters[key] !== "all",
    ).length;
  }

  function syncFiltersPanel() {
    const isMobile = mobileQuery.matches;
    if (!isMobile) mobileFiltersOpen = false;
    els.filtersPanel.classList.toggle("is-collapsed", isMobile && !mobileFiltersOpen);
    els.filtersToggle.setAttribute("aria-expanded", String(isMobile && mobileFiltersOpen));
    updateQuickPick();
  }

  function closeMobileFilters() {
    if (!mobileQuery.matches || !mobileFiltersOpen) return;
    mobileFiltersOpen = false;
    syncFiltersPanel();
  }

  function matchesDuration(minutes, bucket) {
    if (bucket === "short") return minutes < 30;
    if (bucket === "medium") return minutes >= 30 && minutes <= 60;
    if (bucket === "long") return minutes > 60 && minutes <= 120;
    if (bucket === "xl") return minutes > 120;
    return true;
  }

  function matchesFilters(activity) {
    const { moment, season, duration, type, companions } = state.filters;

    if (moment !== "all" && activity.moment !== moment) return false;
    if (season !== "all" && !activity.seasons.includes(season) && !activity.seasons.includes("all")) {
      return false;
    }
    if (
      companions !== "all" &&
      !activity.companions.includes(companions) &&
      !activity.companions.includes("all")
    ) {
      return false;
    }
    if (duration !== "all" && !matchesDuration(activity.duration, duration)) return false;
    if (type !== "all" && activity.type !== type) return false;
    return true;
  }

  function momentRank(activity) {
    return activity.moment === "now" ? 0 : 1;
  }

  function seasonSortIndex(activity) {
    return Math.min(...activity.seasons.map((season) => SEASON_ORDER.indexOf(season)));
  }

  function companionSortIndex(activity) {
    return Math.min(...activity.companions.map((companion) => COMPANION_ORDER.indexOf(companion)));
  }

  function sortActivities(list) {
    const sorted = [...list];

    switch (state.sort) {
      case "duration-asc":
        sorted.sort((a, b) => a.duration - b.duration || collator.compare(a.title, b.title));
        break;
      case "duration-desc":
        sorted.sort((a, b) => b.duration - a.duration || collator.compare(a.title, b.title));
        break;
      case "season":
        sorted.sort(
          (a, b) => seasonSortIndex(a) - seasonSortIndex(b) || collator.compare(a.title, b.title),
        );
        break;
      case "type":
        sorted.sort(
          (a, b) =>
            TYPE_KEYS.indexOf(a.type) - TYPE_KEYS.indexOf(b.type) ||
            collator.compare(a.title, b.title),
        );
        break;
      case "companions":
        sorted.sort(
          (a, b) =>
            companionSortIndex(a) - companionSortIndex(b) || collator.compare(a.title, b.title),
        );
        break;
      case "moment-now":
        sorted.sort(
          (a, b) => momentRank(a) - momentRank(b) || collator.compare(a.title, b.title),
        );
        break;
      case "moment-plan":
        sorted.sort(
          (a, b) => momentRank(b) - momentRank(a) || collator.compare(a.title, b.title),
        );
        break;
      case "recent":
      default:
        sorted.sort((a, b) => b.createdAt - a.createdAt || collator.compare(a.title, b.title));
        break;
    }

    return sorted;
  }

  function getCandidates() {
    return sortActivities(state.activities.filter(matchesFilters));
  }

  function ensureSelection(candidates = getCandidates()) {
    if (candidates.some((activity) => activity.id === state.selectedId)) return;
    state.selectedId = candidates.length ? candidates[0].id : null;
  }

  function buildContextText() {
    const { moment, season, duration, type, companions } = state.filters;
    const parts = [];

    if (moment !== "all") parts.push(MOMENTS[moment].full);
    if (season !== "all") parts.push(SEASON_CONTEXT[season]);
    if (companions !== "all") parts.push(COMPANIONS[companions].context);
    if (type !== "all") parts.push(`type ${TYPES[type].label.toLowerCase()}`);
    if (duration !== "all") parts.push(DURATION_FILTERS[duration].context);

    if (!parts.length) return "Tout le carnet, sans filtre.";
    return `${capitalizeFirst(parts.join(" · "))}.`;
  }

  function syncFilterControls() {
    momentButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.moment === state.filters.moment));
    });
    seasonButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.season === state.filters.season));
    });
    companionButtons.forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.companion === state.filters.companions),
      );
    });
    els.typeFilter.value = state.filters.type;
    els.durationFilter.value = state.filters.duration;
    els.sortSelect.value = state.sort;
    const allFiltersShown = !hasActiveFilters();
    const showAllLabel = allFiltersShown ? "Revenir aux filtres de départ" : "Tout afficher";
    const activeCount = activeFilterCount();

    els.showAllBtn.hidden = state.activities.length === 0;
    els.showAllBtn.textContent = showAllLabel;
    els.mobileShowAll.hidden = state.activities.length === 0;
    els.mobileShowAll.textContent = showAllLabel;
    els.filtersCount.textContent = String(activeCount);
    els.filtersCount.hidden = activeCount === 0;
  }

  /* =========================================================
     Rendu de la pioche
     ========================================================= */

  function paintPicker(activity, candidates) {
    const index = candidates.findIndex((item) => item.id === activity.id);
    const type = TYPES[activity.type];
    const seasonLabel = formatSeasons(activity.seasons);
    const companionsLabel = formatCompanions(activity.companions);

    els.pickSerial.textContent = index >= 0 ? `N° ${String(index + 1).padStart(2, "0")}` : "—";
    els.pickKicker.textContent = MOMENTS[activity.moment].full;
    els.pickTitle.textContent = activity.title;
    els.pickDesc.textContent =
      activity.description || "Une idée à piocher quand le moment s'y prête.";

    els.pickMeta.innerHTML = [
      `<span class="meta-pill">${iconMarkup("clock")}${escapeHtml(formatDuration(activity.duration))}</span>`,
      `<span class="meta-pill">${iconMarkup("calendar")}${escapeHtml(seasonLabel)}</span>`,
      `<span class="meta-pill">${iconMarkup(companionIcon(activity.companions))}${escapeHtml(companionsLabel)}</span>`,
      `<span class="meta-pill"><span class="meta-dot" style="background:${type.color}"></span>${escapeHtml(type.label)}</span>`,
    ].join("");

    if (!state.isDrawing) {
      els.pickHint.textContent =
        candidates.length > 1
          ? `${candidates.length} idées possibles avec ces filtres.`
          : "Une seule idée avec ces filtres.";
    }
  }

  function renderPicker({ landed = false, candidates = null } = {}) {
    const pool = candidates || getCandidates();
    const pick = pool.find((activity) => activity.id === state.selectedId) || null;

    if (!pick) {
      els.pickCard.classList.remove("is-drawing", "is-landed");
      els.pickCard.setAttribute("aria-busy", "false");
      els.pickBody.hidden = true;
      els.pickBottom.hidden = true;
      els.pickEmpty.hidden = false;
      els.pickSerial.textContent = "—";
      els.pickCard.setAttribute("aria-labelledby", "pick-empty-title");

      const isEmpty = state.activities.length === 0;
      els.pickEmptyKicker.textContent = isEmpty ? "À vous de jouer" : "La pioche est vide";
      els.pickEmptyTitle.textContent = isEmpty ? "Votre carnet est vide." : "Rien dans ce créneau.";
      els.pickEmptyDesc.textContent = isEmpty
        ? "Ajoutez une première idée : elle apparaîtra ici, prête à être piochée."
        : "Aucune activité ne correspond à ces filtres. Élargissez la sélection ou ajoutez une idée.";
      els.emptyShowAll.hidden = isEmpty;
      els.emptyAdd.classList.toggle("btn--sun", isEmpty);
      els.emptyAdd.classList.toggle("btn--ghost-light", !isEmpty);
      return;
    }

    els.pickBody.hidden = false;
    els.pickBottom.hidden = false;
    els.pickEmpty.hidden = true;
    els.pickCard.setAttribute("aria-labelledby", "pick-title");
    paintPicker(pick, pool);

    if (landed) {
      els.pickCard.classList.remove("is-landed");
      void els.pickCard.offsetWidth;
      els.pickCard.classList.add("is-landed");
    }
  }

  /* =========================================================
     Rendu du carnet
     ========================================================= */

  function activityCardTemplate(activity, index) {
    const type = TYPES[activity.type];
    const selected = activity.id === state.selectedId;
    const title = escapeHtml(activity.title);

    return `
      <li class="activity-card${selected ? " is-selected" : ""}" data-id="${escapeHtml(activity.id)}" style="--i:${Math.min(index, 9)}; --type-color:${type.color}">
        <button type="button" class="activity-card__main" data-action="select" aria-pressed="${selected}" aria-label="Choisir « ${title} »">
          <span class="type-badge" aria-hidden="true">${iconMarkup(type.icon)}</span>
          <span class="activity-card__content">
            <span class="activity-card__top">
              <span class="activity-card__title">${title}</span>
              ${selected ? `<span class="selected-flag">${iconMarkup("star")}Sur la pioche</span>` : ""}
            </span>
            ${activity.description ? `<span class="activity-card__desc">${escapeHtml(activity.description)}</span>` : ""}
            <span class="activity-card__meta">
              <span class="meta-item">${iconMarkup("clock")}${escapeHtml(formatDuration(activity.duration))}</span>
              <span class="meta-item">${iconMarkup("calendar")}${escapeHtml(formatSeasons(activity.seasons))}</span>
              <span class="meta-item">${iconMarkup(companionIcon(activity.companions))}${escapeHtml(formatCompanions(activity.companions))}</span>
              <span class="meta-item"><span class="meta-dot" style="background:${type.color}"></span>${escapeHtml(type.label)}</span>
              <span class="moment-tag moment-tag--${activity.moment}">${MOMENTS[activity.moment].label}</span>
            </span>
          </span>
        </button>
        <div class="activity-card__actions">
          <button type="button" class="icon-btn icon-btn--edit" data-action="edit" aria-label="Modifier « ${title} »" title="Modifier">
            ${iconMarkup("edit")}
          </button>
          <button type="button" class="icon-btn icon-btn--delete" data-action="delete" aria-label="Supprimer « ${title} »" title="Supprimer">
            ${iconMarkup("trash")}
          </button>
        </div>
      </li>
    `;
  }

  function renderList({ animate = false } = {}) {
    const candidates = getCandidates();
    const count = candidates.length;

    const isEmpty = state.activities.length === 0;

    els.resultCount.textContent = pluralizeIdeas(count);
    els.carnetContext.textContent =
      count === 0 && isEmpty ? "Votre carnet attend sa première idée." : buildContextText();

    if (count === 0) {
      els.activityList.classList.remove("is-animating");
      els.activityList.innerHTML = "";
      els.activityList.hidden = true;
      els.listEmpty.hidden = false;
      els.listEmptyTitle.textContent = isEmpty ? "Votre carnet est vide." : "Rien dans ce créneau.";
      els.listEmptyText.textContent = isEmpty
        ? "Ajoutez une première idée : elle apparaîtra ici, prête à être piochée."
        : "Élargissez les filtres ou ajoutez une nouvelle idée au carnet.";
      els.emptyListShowAll.hidden = isEmpty;
      els.emptyListAdd.classList.toggle("btn--ink", isEmpty);
      els.emptyListAdd.classList.toggle("btn--ghost", !isEmpty);
      return;
    }

    els.listEmpty.hidden = true;
    els.activityList.hidden = false;
    els.activityList.classList.toggle("is-animating", animate && count > 0);
    els.activityList.innerHTML = candidates
      .map((activity, index) => activityCardTemplate(activity, index))
      .join("");
  }

  function renderAll({ animateList = false } = {}) {
    const candidates = getCandidates();
    ensureSelection(candidates);
    syncFilterControls();
    renderPicker({ candidates });
    renderList({ animate: animateList });
    updateQuickPick();
  }

  /* =========================================================
     Focus & défilement
     ========================================================= */

  function focusSelectedCard() {
    window.requestAnimationFrame(() => {
      const target =
        els.activityList.querySelector(".activity-card.is-selected .activity-card__main") ||
        els.activityList.querySelector(".activity-card__main") ||
        els.emptyListAdd ||
        els.pickBtn;
      if (target) target.focus({ preventScroll: true });
    });
  }

  function focusCardAction(id, action = "edit") {
    window.requestAnimationFrame(() => {
      const card = els.activityList.querySelector(`.activity-card[data-id="${cssEscape(id)}"]`);
      const target = card ? card.querySelector(`[data-action="${action}"]`) : null;
      if (target) target.focus({ preventScroll: true });
    });
  }

  function focusIfLost(fallback) {
    const isUsefulFocus = (element) =>
      Boolean(
        element &&
          element !== document.body &&
          element !== document.documentElement &&
          element !== fallback &&
          document.contains(element) &&
          element.getClientRects().length > 0 &&
          !element.closest("dialog:not([open])"),
      );

    const tryFocus = () => {
      if (isUsefulFocus(document.activeElement)) return;
      if (fallback && document.contains(fallback) && fallback.getClientRects().length > 0) {
        fallback.focus({ preventScroll: true });
      }
    };

    // Le navigateur restaure le focus de façon asynchrone à la fermeture d'un <dialog>.
    // On repasse une fois après cette restauration pour ne pas laisser le focus sur <body>.
    window.requestAnimationFrame(() => {
      tryFocus();
      window.setTimeout(tryFocus, 80);
    });
  }

  /* =========================================================
     Tirage au sort
     ========================================================= */

  function isPickBtnMostlyVisible() {
    if (els.pickBottom.hidden) return false;
    const rect = els.pickBtn.getBoundingClientRect();
    if (!rect.height) return false;
    const viewport = window.innerHeight || document.documentElement.clientHeight;
    const visible = Math.min(rect.bottom, viewport) - Math.max(rect.top, 0);
    return visible / rect.height >= 0.5;
  }

  function updateQuickPick() {
    const show =
      !els.pickBottom.hidden &&
      !(mobileQuery.matches && mobileFiltersOpen) &&
      getCandidates().length > 0 &&
      !isPickBtnMostlyVisible();
    const wasVisible = els.quickPick.classList.contains("is-visible");

    if (!show && wasVisible && document.activeElement === els.quickPick) {
      els.pickBtn.focus({ preventScroll: true });
    }

    els.quickPick.classList.toggle("is-visible", show);
  }

  function scheduleQuickPickUpdate() {
    if (quickPickFrame !== null) return;
    quickPickFrame = window.requestAnimationFrame(() => {
      quickPickFrame = null;
      updateQuickPick();
    });
  }

  function bringPickerIntoView() {
    const cardRect = els.pickCard.getBoundingClientRect();
    const viewport = window.innerHeight || document.documentElement.clientHeight;
    const margin = 14;

    if (cardRect.top >= margin && cardRect.bottom <= viewport - margin) return;

    let top;
    if (cardRect.height <= viewport - margin * 2) {
      top = cardRect.top + window.scrollY - margin;
    } else {
      const btnRect = els.pickBtn.getBoundingClientRect();
      top = btnRect.bottom + window.scrollY - viewport + 18;
    }

    window.scrollTo({
      top: Math.max(0, top),
      behavior: reduceMotionQuery.matches ? "auto" : "smooth",
    });
  }

  function setDrawingUi(active) {
    state.isDrawing = active;

    els.pickCard.classList.toggle("is-drawing", active);
    els.pickCard.setAttribute("aria-busy", String(active));

    [els.pickBtn, els.quickPick].forEach((button) => {
      button.classList.toggle("is-spinning", active);
      if (active) button.setAttribute("aria-disabled", "true");
      else button.removeAttribute("aria-disabled");
    });

    els.pickBtnLabel.textContent = active ? "On cherche…" : "Choisir pour moi";
    els.quickPickLabel.textContent = active ? "On cherche…" : "Choisir pour moi";
  }

  function drawFromQuickPick() {
    if (state.isDrawing) return;
    if (!getCandidates().length) return;

    bringPickerIntoView();
    els.pickBtn.focus({ preventScroll: true });
    drawForMe();
  }

  function randomIndex(length) {
    if (window.crypto && typeof window.crypto.getRandomValues === "function") {
      const buffer = new Uint32Array(1);
      window.crypto.getRandomValues(buffer);
      return buffer[0] % length;
    }
    return Math.floor(Math.random() * length);
  }

  function chooseRandomCandidate(candidates) {
    if (!candidates.length) return null;
    let pool = candidates;

    if (candidates.length > 1) {
      const withoutCurrent = candidates.filter((activity) => activity.id !== state.selectedId);
      if (withoutCurrent.length) pool = withoutCurrent;
    }

    return pool[randomIndex(pool.length)];
  }

  function cancelDraw() {
    if (!state.isDrawing) return;
    window.clearTimeout(drawTimer);
    drawTimer = null;
    drawToken += 1;
    setDrawingUi(false);
  }

  function cancelDrawAndRefresh() {
    if (!state.isDrawing) return;
    cancelDraw();
    ensureSelection();
    renderAll();
  }

  function finishDraw(winner, token, candidates) {
    if (token !== drawToken) return;

    window.clearTimeout(drawTimer);
    drawTimer = null;
    setDrawingUi(false);
    state.selectedId = winner.id;

    renderPicker({ landed: true, candidates });
    renderList();
    announce(`Nouvelle idée : ${winner.title}.`);
  }

  function drawForMe() {
    if (state.isDrawing) return;

    const candidates = getCandidates();
    if (!candidates.length) return;

    const winner = chooseRandomCandidate(candidates);
    if (!winner) return;

    if (reduceMotionQuery.matches || candidates.length === 1) {
      state.selectedId = winner.id;
      renderPicker({ landed: true, candidates });
      renderList();
      announce(`Nouvelle idée : ${winner.title}.`);
      return;
    }

    drawToken += 1;
    const token = drawToken;

    setDrawingUi(true);
    els.pickCard.classList.remove("is-landed");
    els.pickHint.textContent = "On mélange les idées…";

    const totalSteps = 11;
    let step = 0;
    let lastId = state.selectedId;

    const tick = () => {
      if (token !== drawToken) return;

      const pool = candidates.filter((activity) => activity.id !== lastId);
      const next = pool[randomIndex(pool.length)] || candidates[0];
      lastId = next.id;
      state.selectedId = next.id;
      paintPicker(next, candidates);

      step += 1;

      if (step < totalSteps) {
        drawTimer = window.setTimeout(tick, 42 + step * 5);
      } else {
        finishDraw(winner, token, candidates);
      }
    };

    tick();
  }

  /* =========================================================
     Sélection, suppression & restauration
     ========================================================= */

  function selectActivity(id) {
    const activity = state.activities.find((item) => item.id === id);
    if (!activity) return;

    cancelDraw();
    state.selectedId = id;
    renderPicker({ landed: true });
    renderList();
    focusSelectedCard();

    if (window.matchMedia("(max-width: 980px)").matches) {
      window.requestAnimationFrame(() => {
        const top = els.pickCard.getBoundingClientRect().top + window.scrollY - 14;
        window.scrollTo({ top, behavior: reduceMotionQuery.matches ? "auto" : "smooth" });
      });
    }

    announce(`Activité sélectionnée : ${activity.title}.`);
  }

  function deleteActivity(id) {
    const index = state.activities.findIndex((activity) => activity.id === id);
    if (index === -1) return;

    cancelDraw();
    const [removed] = state.activities.splice(index, 1);

    if (state.selectedId === id) state.selectedId = null;
    persist();
    ensureSelection();
    renderAll();
    focusSelectedCard();

    showToast(`L'idée « ${removed.title} » a été supprimée.`, {
      actionLabel: "Annuler",
      duration: 6500,
      onAction: () => restoreActivity(removed, index),
    });
  }

  function restoreActivity(activity, index) {
    cancelDraw();
    if (state.activities.some((item) => item.id === activity.id)) return;

    const targetIndex = Math.min(Math.max(index, 0), state.activities.length);
    state.activities.splice(targetIndex, 0, activity);

    if (!matchesFilters(activity)) resetFiltersToAll();
    state.selectedId = activity.id;

    persist();
    ensureSelection();
    renderAll({ animateList: true });
    focusSelectedCard();
    showToast("L'idée est de retour dans le carnet.");
    announce(`Idée restaurée : ${activity.title}.`);
  }

  /* =========================================================
     Filtres
     ========================================================= */

  function setFilter(key, value) {
    if (state.filters[key] === value) return;
    cancelDraw();
    state.filters[key] = value;
    persistView();
    ensureSelection();
    renderAll({ animateList: true });
  }

  function focusFirstResult() {
    window.requestAnimationFrame(() => {
      const target =
        els.activityList.querySelector(".activity-card__main") || els.emptyListAdd;
      if (target) target.focus();
    });
  }

  function showAllFilters() {
    cancelDraw();
    resetFiltersToAll();
    persistView();
    ensureSelection();
    renderAll({ animateList: true });
    closeMobileFilters();
    focusFirstResult();
  }

  function restoreInitialView() {
    cancelDraw();
    applyDefaultFilters();
    persistView();
    ensureSelection();
    renderAll({ animateList: true });
    closeMobileFilters();
    focusFirstResult();
  }

  function handleShowAllClick() {
    if (hasActiveFilters()) showAllFilters();
    else restoreInitialView();
  }

  /* =========================================================
     Toast
     ========================================================= */

  function hideToast() {
    window.clearTimeout(toastTimer);
    toastTimer = null;
    els.toast.classList.remove("is-visible");
    document.body.classList.remove("has-toast");
    document.body.style.removeProperty("--toast-lift");
  }

  function showToast(message, { actionLabel = null, onAction = null, duration = 4800 } = {}) {
    window.clearTimeout(toastTimer);
    els.toast.textContent = "";

    const text = document.createElement("span");
    text.textContent = message;
    els.toast.append(text);

    if (actionLabel && typeof onAction === "function") {
      const action = document.createElement("button");
      action.type = "button";
      action.className = "toast__action";
      action.textContent = actionLabel;
      action.addEventListener(
        "click",
        () => {
          hideToast();
          onAction();
        },
        { once: true },
      );
      els.toast.append(action);
    }

    els.toast.classList.toggle("is-plain", !actionLabel);
    els.toast.classList.add("is-visible");
    document.body.classList.add("has-toast");
    // Le bouton flottant se cale juste au-dessus de la notification, quelle que soit sa hauteur.
    const toastLift = Math.ceil(els.toast.getBoundingClientRect().height) + 14;
    document.body.style.setProperty("--toast-lift", `${toastLift}px`);
    toastTimer = window.setTimeout(hideToast, duration);
  }

  /* =========================================================
     Dialogues
     ========================================================= */

  function syncBodyLock() {
    document.body.classList.toggle("is-locked", allDialogs.some((dialog) => dialog.open));
  }

  function openDialog(dialog) {
    if (!dialog.open) dialog.showModal();
    document.body.classList.add("is-locked");
  }

  function setupDialogs() {
    allDialogs.forEach((dialog) => {
      dialog.addEventListener("close", syncBodyLock);
      dialog.addEventListener("click", (event) => {
        if (event.target === dialog) dialog.close();
      });
    });

    document.querySelectorAll("[data-close-dialog]").forEach((button) => {
      button.addEventListener("click", () => {
        const dialog = button.closest("dialog");
        if (dialog) dialog.close();
      });
    });

    els.activityDialog.addEventListener("close", () => {
      state.editingId = null;
    });
  }

  /* =========================================================
     Formulaire d'activité
     ========================================================= */

  function updateDescCount() {
    const length = els.descInput.value.length;
    els.descCount.textContent = `${length} / 180`;
    els.descCount.classList.toggle("is-near", length >= 160);
  }

  function updatePresetStates() {
    const current = els.durationInput.value.trim();
    presetButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.duration === current));
    });
  }

  function clearInputError(input, errorElement) {
    input.removeAttribute("aria-invalid");
    errorElement.textContent = "";
    errorElement.classList.remove("is-visible");
  }

  function clearFieldError(name) {
    if (name === "title") clearInputError(els.titleInput, els.titleError);
    if (name === "type") clearInputError(els.typeInput, els.typeError);
    if (name === "duration") clearInputError(els.durationInput, els.durationError);
    if (name === "seasons") {
      els.seasonsError.textContent = "";
      els.seasonsError.classList.remove("is-visible");
      els.seasonOptions.classList.remove("is-invalid");
      seasonCheckboxes.forEach((checkbox) => checkbox.removeAttribute("aria-invalid"));
    }
    if (name === "companions") {
      els.companionsError.textContent = "";
      els.companionsError.classList.remove("is-visible");
      els.companionOptions.classList.remove("is-invalid");
      companionCheckboxes.forEach((checkbox) => checkbox.removeAttribute("aria-invalid"));
    }
    if (name === "moment") {
      els.momentError.textContent = "";
      els.momentError.classList.remove("is-visible");
      els.momentOptions.classList.remove("is-invalid");
      momentRadios.forEach((radio) => radio.removeAttribute("aria-invalid"));
    }
  }

  function clearFormErrors() {
    clearFieldError("title");
    clearFieldError("type");
    clearFieldError("duration");
    clearFieldError("seasons");
    clearFieldError("companions");
    clearFieldError("moment");
  }

  function setInputError(input, errorElement, message) {
    errorElement.textContent = message;
    errorElement.classList.add("is-visible");
    input.setAttribute("aria-invalid", "true");
  }

  function openActivityDialog(activityId = null) {
    cancelDrawAndRefresh();

    const activity = activityId
      ? state.activities.find((item) => item.id === activityId) || null
      : null;
    state.editingId = activity ? activity.id : null;

    els.activityForm.reset();
    clearFormErrors();

    els.activityDialogEyebrow.textContent = activity ? "Modifier l'idée" : "Nouvelle idée";
    els.activityDialogTitle.textContent = activity
      ? "Qu'est-ce qu'on ajuste ?"
      : "Qu'est-ce qu'on ajoute ?";
    els.activitySubmit.textContent = activity
      ? "Enregistrer les modifications"
      : "Ajouter au carnet";

    if (activity) {
      els.titleInput.value = activity.title;
      els.descInput.value = activity.description || "";
      els.typeInput.value = activity.type;
      els.durationInput.value = String(activity.duration);
      seasonCheckboxes.forEach((checkbox) => {
        checkbox.checked = activity.seasons.includes(checkbox.value);
      });
      companionCheckboxes.forEach((checkbox) => {
        checkbox.checked = activity.companions.includes(checkbox.value);
      });
      momentRadios.forEach((radio) => {
        radio.checked = radio.value === activity.moment;
      });
    } else {
      els.typeInput.value = TYPE_KEYS[0];
      els.durationInput.value = "";
      momentRadios.forEach((radio) => {
        radio.checked = radio.value === "now";
      });
    }

    updateDescCount();
    updatePresetStates();

    openDialog(els.activityDialog);

    window.requestAnimationFrame(() => {
      els.titleInput.focus({ preventScroll: true });
      const end = els.titleInput.value.length;
      els.titleInput.setSelectionRange(end, end);
    });
  }

  function collectActivityForm() {
    const durationRaw = els.durationInput.value.trim();
    const selectedMoment = momentRadios.find((radio) => radio.checked);

    return {
      title: els.titleInput.value.trim(),
      description: els.descInput.value.trim(),
      type: els.typeInput.value,
      durationRaw,
      duration: Number(durationRaw),
      seasons: seasonCheckboxes.filter((checkbox) => checkbox.checked).map((checkbox) => checkbox.value),
      companions: companionCheckboxes
        .filter((checkbox) => checkbox.checked)
        .map((checkbox) => checkbox.value),
      moment: selectedMoment ? selectedMoment.value : "",
    };
  }

  function validateActivityForm(data) {
    const errors = {};

    if (!data.title) {
      errors.title = "Donnez un titre à votre idée.";
    } else if (data.title.length < 2) {
      errors.title = "Le titre doit contenir au moins 2 caractères.";
    } else if (data.title.length > 60) {
      errors.title = "Le titre ne peut pas dépasser 60 caractères.";
    }

    if (!TYPE_KEYS.includes(data.type)) {
      errors.type = "Choisissez un type d'activité.";
    }

    if (data.durationRaw === "" || !Number.isFinite(data.duration)) {
      errors.duration = "Indiquez une durée en minutes.";
    } else if (!Number.isInteger(data.duration) || data.duration < 5 || data.duration > 720) {
      errors.duration = "Choisissez une durée entre 5 et 720 minutes (12 h maximum).";
    }

    const hasAll = data.seasons.includes("all");
    const hasOther = data.seasons.some((season) => season !== "all");
    if (!data.seasons.length) {
      errors.seasons = "Choisissez au moins une saison.";
    } else if (hasAll && hasOther) {
      errors.seasons = "Choisissez « Toute l'année » ou une saison, pas les deux.";
    }

    const hasAllCompanions = data.companions.includes("all");
    const hasOtherCompanions = data.companions.some((companion) => companion !== "all");
    if (!data.companions.length) {
      errors.companions = "Choisissez au moins une option (ou « Peu importe »).";
    } else if (hasAllCompanions && hasOtherCompanions) {
      errors.companions = "Choisissez « Peu importe » ou une compagnie, pas les deux.";
    }

    if (!data.moment) {
      errors.moment = "Indiquez si c'est pour maintenant ou à prévoir.";
    }

    return errors;
  }

  function showFormErrors(errors) {
    clearFormErrors();
    let firstInvalid = null;

    if (errors.title) {
      setInputError(els.titleInput, els.titleError, errors.title);
      firstInvalid = firstInvalid || els.titleInput;
    }
    if (errors.type) {
      setInputError(els.typeInput, els.typeError, errors.type);
      firstInvalid = firstInvalid || els.typeInput;
    }
    if (errors.duration) {
      setInputError(els.durationInput, els.durationError, errors.duration);
      firstInvalid = firstInvalid || els.durationInput;
    }
    if (errors.seasons) {
      els.seasonsError.textContent = errors.seasons;
      els.seasonsError.classList.add("is-visible");
      els.seasonOptions.classList.add("is-invalid");
      seasonCheckboxes.forEach((checkbox) => checkbox.setAttribute("aria-invalid", "true"));
      firstInvalid = firstInvalid || seasonCheckboxes[0];
    }
    if (errors.companions) {
      els.companionsError.textContent = errors.companions;
      els.companionsError.classList.add("is-visible");
      els.companionOptions.classList.add("is-invalid");
      companionCheckboxes.forEach((checkbox) => checkbox.setAttribute("aria-invalid", "true"));
      firstInvalid = firstInvalid || companionCheckboxes[0];
    }
    if (errors.moment) {
      els.momentError.textContent = errors.moment;
      els.momentError.classList.add("is-visible");
      els.momentOptions.classList.add("is-invalid");
      momentRadios.forEach((radio) => radio.setAttribute("aria-invalid", "true"));
      firstInvalid = firstInvalid || momentRadios[0];
    }

    if (firstInvalid) firstInvalid.focus();
  }

  function handleActivitySubmit(event) {
    event.preventDefault();

    const data = collectActivityForm();
    const errors = validateActivityForm(data);
    if (Object.keys(errors).length > 0) {
      showFormErrors(errors);
      return;
    }

    const payload = {
      title: data.title,
      description: data.description,
      type: data.type,
      duration: data.duration,
      seasons: data.seasons.includes("all")
        ? ["all"]
        : SEASON_ORDER.filter((season) => data.seasons.includes(season)),
      companions: data.companions.includes("all")
        ? ["all"]
        : COMPANION_ORDER.filter((companion) => companion !== "all" && data.companions.includes(companion)),
      moment: data.moment,
    };

    const editingId = state.editingId;
    cancelDraw();

    if (editingId) {
      const index = state.activities.findIndex((activity) => activity.id === editingId);
      if (index === -1) {
        els.activityDialog.close();
        return;
      }

      const updated = { ...state.activities[index], ...payload, updatedAt: Date.now() };
      state.activities[index] = updated;
      persist();

      els.activityDialog.close();

      if (!matchesFilters(updated)) resetFiltersToAll();
      persistView();
      state.selectedId = updated.id;
      ensureSelection();
      renderAll({ animateList: true });
      focusCardAction(updated.id, "edit");
      showToast("L'idée a été modifiée.");
      return;
    }

    const created = { id: createId(), ...payload, createdAt: Date.now() };
    state.activities.unshift(created);
    persist();

    state.sort = "recent";
    resetFiltersToAll();
    persistView();
    state.selectedId = created.id;
    ensureSelection();

    els.activityDialog.close();
    renderAll({ animateList: true });

    const firstCardMain = els.activityList.querySelector(".activity-card__main");
    focusIfLost(firstCardMain || els.pickBtn);
    showToast("L'idée a été ajoutée au carnet.");
  }

  function applyExclusiveAll(checkbox, group) {
    if (!checkbox.checked) return;

    if (checkbox.value === "all") {
      group.forEach((item) => {
        if (item !== checkbox) item.checked = false;
      });
    } else {
      const allCheckbox = group.find((item) => item.value === "all");
      if (allCheckbox) allCheckbox.checked = false;
    }
  }

  function handleSeasonChange(event) {
    const changed = event.target;
    if (!changed || changed.name !== "season") return;
    applyExclusiveAll(changed, seasonCheckboxes);
    clearFieldError("seasons");
  }

  function handleCompanionChange(event) {
    const changed = event.target;
    if (!changed || changed.name !== "companion") return;
    applyExclusiveAll(changed, companionCheckboxes);
    clearFieldError("companions");
  }

  /* =========================================================
     Réinitialisation
     ========================================================= */

  function resetToSeed() {
    cancelDraw();
    state.activities = seedActivities();
    state.sort = "recent";
    applyDefaultFilters();
    state.selectedId = null;
    state.editingId = null;
    persist();
    persistSeedVersion();
    persistView();

    els.resetDialog.close();
    ensureSelection();
    renderAll({ animateList: true });
    showToast("Le carnet de départ est de retour.");
  }

  /* =========================================================
     Construction des listes déroulantes
     ========================================================= */

  function buildDynamicControls() {
    const typeOptions = TYPE_KEYS.map(
      (key) => `<option value="${key}">${TYPES[key].label}</option>`,
    ).join("");

    els.typeFilter.innerHTML = `<option value="all">Tous les types</option>${typeOptions}`;
    els.typeInput.innerHTML = typeOptions;

    els.durationFilter.innerHTML = Object.entries(DURATION_FILTERS)
      .map(([value, item]) => `<option value="${value}">${item.label}</option>`)
      .join("");

    els.sortSelect.innerHTML = SORT_OPTIONS.map(
      (item) => `<option value="${item.value}">${item.label}</option>`,
    ).join("");
  }

  function updateToday() {
    const now = new Date();
    const weekday = new Intl.DateTimeFormat("fr-FR", { weekday: "long" }).format(now);
    const month = new Intl.DateTimeFormat("fr-FR", { month: "long" }).format(now);
    const day = now.getDate() === 1 ? "1er" : String(now.getDate());
    els.today.textContent = capitalizeFirst(`${weekday} ${day} ${month}`);
  }

  /* =========================================================
     Événements
     ========================================================= */

  function bindEvents() {
    els.openAddTop.addEventListener("click", () => openActivityDialog());
    els.emptyAdd.addEventListener("click", () => openActivityDialog());
    els.emptyListAdd.addEventListener("click", () => openActivityDialog());

    els.pickBtn.addEventListener("click", drawForMe);
    els.quickPick.addEventListener("click", drawFromQuickPick);
    window.addEventListener("scroll", scheduleQuickPickUpdate, { passive: true });
    window.addEventListener("resize", scheduleQuickPickUpdate);

    momentButtons.forEach((button) => {
      button.addEventListener("click", () => setFilter("moment", button.dataset.moment));
    });
    seasonButtons.forEach((button) => {
      button.addEventListener("click", () => setFilter("season", button.dataset.season));
    });
    companionButtons.forEach((button) => {
      button.addEventListener("click", () => setFilter("companions", button.dataset.companion));
    });
    els.typeFilter.addEventListener("change", () => setFilter("type", els.typeFilter.value));
    els.durationFilter.addEventListener("change", () =>
      setFilter("duration", els.durationFilter.value),
    );

    els.sortSelect.addEventListener("change", () => {
      cancelDraw();
      state.sort = els.sortSelect.value;
      persistView();
      ensureSelection();
      renderAll({ animateList: true });
    });

    els.showAllBtn.addEventListener("click", handleShowAllClick);
    els.mobileShowAll.addEventListener("click", handleShowAllClick);
    els.emptyShowAll.addEventListener("click", showAllFilters);
    els.emptyListShowAll.addEventListener("click", showAllFilters);

    els.filtersToggle.addEventListener("click", () => {
      mobileFiltersOpen = !mobileFiltersOpen;
      syncFiltersPanel();
    });
    if (typeof mobileQuery.addEventListener === "function") {
      mobileQuery.addEventListener("change", syncFiltersPanel);
    } else if (typeof mobileQuery.addListener === "function") {
      mobileQuery.addListener(syncFiltersPanel);
    }

    els.activityList.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-action]");
      if (!button) return;
      const card = button.closest(".activity-card");
      if (!card) return;

      const { id } = card.dataset;
      const { action } = button.dataset;

      if (action === "select") selectActivity(id);
      if (action === "edit") openActivityDialog(id);
      if (action === "delete") deleteActivity(id);
    });

    els.titleInput.addEventListener("input", () => clearFieldError("title"));
    els.descInput.addEventListener("input", updateDescCount);
    els.typeInput.addEventListener("change", () => clearFieldError("type"));

    els.durationInput.addEventListener("input", () => {
      clearFieldError("duration");
      updatePresetStates();
    });

    presetButtons.forEach((button) => {
      button.addEventListener("click", () => {
        els.durationInput.value = button.dataset.duration;
        clearFieldError("duration");
        updatePresetStates();
      });
    });

    seasonCheckboxes.forEach((checkbox) => {
      checkbox.addEventListener("change", handleSeasonChange);
    });
    companionCheckboxes.forEach((checkbox) => {
      checkbox.addEventListener("change", handleCompanionChange);
    });
    momentRadios.forEach((radio) => {
      radio.addEventListener("change", () => clearFieldError("moment"));
    });

    els.activityForm.addEventListener("submit", handleActivitySubmit);

    els.resetBtn.addEventListener("click", () => {
      cancelDrawAndRefresh();
      openDialog(els.resetDialog);
    });
    els.confirmReset.addEventListener("click", resetToSeed);

    window.addEventListener("storage", (event) => {
      if (event.key !== STORAGE_KEY) return;
      cancelDraw();
      state.activities = loadActivitiesFromRaw(event.newValue);
      ensureSelection();
      renderAll();
    });
  }

  /* =========================================================
     PWA : installation & mode hors ligne
     ========================================================= */

  function registerServiceWorker() {
    if (!("serviceWorker" in navigator) || !window.isSecureContext) return;

    const register = () => {
      navigator.serviceWorker.register("./sw.js").catch((error) => {
        console.warn("Service worker non enregistré.", error);
      });
    };

    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });
  }

  function isStandalone() {
    return (
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true
    );
  }

  function setupInstallPrompt() {
    if (isStandalone()) {
      els.installBtn.hidden = true;
      return;
    }

    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      deferredInstallPrompt = event;
      els.installBtn.hidden = false;
    });

    els.installBtn.addEventListener("click", async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      try {
        await deferredInstallPrompt.userChoice;
      } finally {
        deferredInstallPrompt = null;
        els.installBtn.hidden = true;
      }
    });

    window.addEventListener("appinstalled", () => {
      deferredInstallPrompt = null;
      els.installBtn.hidden = true;
      showToast("L'application est installée.");
    });
  }

  /* =========================================================
     Démarrage
     ========================================================= */

  function init() {
    buildDynamicControls();
    updateToday();
    setupDialogs();

    state.activities = loadActivities();

    const savedView = loadView();
    if (savedView) {
      state.filters = savedView.filters;
      state.sort = savedView.sort;
    } else {
      state.sort = "recent";
      applyDefaultFilters();
    }

    bindEvents();
    setupInstallPrompt();
    registerServiceWorker();
    syncFiltersPanel();
    ensureSelection();
    renderAll({ animateList: true });
  }

  init();
})();
