/* ==========================================================================
   [01] КОНФИГУРАЦИЯ, ПАЛИТРА (11 ЦВЕТОВ) И СТАРТОВЫЕ ДАННЫЕ
   ========================================================================== */
const STORAGE_KEY = 'timegrid_v2_db';
const THEME_KEY = 'timegrid_v2_theme';
const SYNC_CFG_KEY = 'timegrid_v2_sync_cfg';
const TASK_DND_MIME = 'application/x-timegrid-task';
const MAX_TASKS_PER_SLOT = 4;
const MAX_CATEGORIES = 12;

const COLOR_POOL = [
  { id: 'blue',    name: 'Синий',      bgLight: '#DBEAFE', stroke: '#76B2FB' },
  { id: 'emerald', name: 'Изумрудный', bgLight: '#D1FAE5', stroke: '#34D399' },
  { id: 'coral',   name: 'Коралловый', bgLight: '#FFE4E6', stroke: '#F87171' },
  { id: 'purple',  name: 'Сиреневый',  bgLight: '#EDE4FF', stroke: '#B59DFB' },
  { id: 'amber',   name: 'Янтарный',   bgLight: '#FEF3C7', stroke: '#FBBF24' },
  { id: 'orange',  name: 'Оранжевый',  bgLight: '#FFEDD5', stroke: '#FB923C' },
  { id: 'cyan',    name: 'Голубой',    bgLight: '#CFFAFE', stroke: '#22D3EE' },
  { id: 'pink',    name: 'Розовый',    bgLight: '#F9D5E8', stroke: '#F472B6' },
  { id: 'indigo',  name: 'Индиго',     bgLight: '#D8E0FF', stroke: '#818CF8' },
  { id: 'teal',    name: 'Бирюзовый',  bgLight: '#C8ECEF', stroke: '#2DD4BF' },
  { id: 'sage',    name: 'Шалфейный',  bgLight: '#DCEAD9', stroke: '#A3E635' },
  { id: 'gray',    name: 'Серый',      bgLight: '#E2E8F0', stroke: '#94A3B8', systemOnly: true }
];

const ICON_POOL = [
  { id: 'briefcase', name: 'Работа',     svg: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>' },
  { id: 'home',      name: 'Дом',        svg: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/>' },
  { id: 'bolt',      name: 'Активность', svg: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>' },
  { id: 'coffee',    name: 'Отдых',      svg: '<path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/>' },
  { id: 'book',      name: 'Учёба',      svg: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>' },
  { id: 'heart',     name: 'Здоровье',   svg: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>' },
  { id: 'wallet',    name: 'Финансы',    svg: '<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>' },
  { id: 'cart',      name: 'Покупки',    svg: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>' },
  { id: 'code',      name: 'Проекты',    svg: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>' },
  { id: 'car',       name: 'Дорога',     svg: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>' },
  { id: 'users',     name: 'Семья',      svg: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>' },
  { id: 'phone',     name: 'Звонки',     svg: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>' },
  { id: 'utensils',  name: 'Еда',        svg: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>' },
  { id: 'music',     name: 'Хобби',      svg: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>' },
  { id: 'sun',       name: 'Прогулка',   svg: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>' },
  { id: 'sparkles',  name: 'Важное',     svg: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>' },
  { id: 'wrench',    name: 'Дела',       svg: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>' },
  { id: 'plane',     name: 'Поездки',    svg: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>' },
  { id: 'palette',   name: 'Творчество', svg: '<circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>' },
  { id: 'folder',    name: 'Другое',     svg: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>' }
];

const DEFAULT_CATEGORIES = [
  { id: 'cat_work',     name: 'Работа',     colorId: 'blue',    iconId: 'briefcase', isSystem: false },
  { id: 'cat_home',     name: 'Дом',        colorId: 'amber',   iconId: 'home',      isSystem: false },
  { id: 'cat_activity', name: 'Активность', colorId: 'emerald', iconId: 'bolt',      isSystem: false },
  { id: 'cat_rest',     name: 'Отдых',      colorId: 'purple',  iconId: 'coffee',    isSystem: false },
  { id: 'cat_other',    name: 'Другое',     colorId: 'gray',    iconId: 'folder',    isSystem: true  }
];


function createDefaultDB() {
  return {
    version: 2,
    updatedAt: new Date().toISOString(),
    settings: {
      startHour: 8,
      endHour: 22
    },
    categories: JSON.parse(JSON.stringify(DEFAULT_CATEGORIES)),
    days: {},
    backlog: [],
    templates: [
      { id: 'tpl_init_1', title: 'Утренняя зарядка',      categoryId: 'cat_activity' },
      { id: 'tpl_init_2', title: 'Разбор почты и задач', categoryId: 'cat_work' },
      { id: 'tpl_init_3', title: 'Чтение книг',          categoryId: 'cat_rest' }
    ]
  };
}

// Глобальное состояние приложения в памяти
let db = createDefaultDB();
let currentDateStr = getTodayStr();
let clipboardTask = null;   // Буфер для Ctrl+C / Ctrl+V на ПК
let hoveredTaskData = null; // Данные карточки под курсором для Ctrl+C
let hoveredSlotHour = null; // Час под курсором для Ctrl+V
let pickerContext = null;   // Контекст для мобильного пикера часа 🕒

/* ==========================================================================
   [02] ЯДРО БД, LOCAL-FIRST ХРАНИЛИЩЕ, ВАЛИДАЦИЯ И МИГРАЦИЯ ИЗ V1
   ========================================================================== */
function uid(prefix = 'id') {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function getColorById(colorId) {
  return COLOR_POOL.find((c) => c.id === colorId) || COLOR_POOL[COLOR_POOL.length - 1];
}

function getIconById(iconId) {
  return ICON_POOL.find((i) => i.id === iconId) || ICON_POOL[ICON_POOL.length - 1];
}

function renderCategoryPill(cat, color) {
  const icon = getIconById(cat.iconId);
  const pill = document.createElement('span');
  pill.className = 'tag-pill';
  pill.title = cat.name;
  pill.innerHTML = `
    <span class="tag-pill-text">${cat.name}</span>
    <svg class="tag-pill-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="${color.stroke}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon.svg}</svg>
  `;
  return pill;
}

function getCategoryById(catId) {
  return db.categories.find((c) => c.id === catId)
    || db.categories.find((c) => c.isSystem)
    || db.categories[0];
}

function loadDB() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      db = createDefaultDB();
      saveDB(false);
      return;
    }
    const parsed = JSON.parse(raw);
    db = normalizeAndMigrateDB(parsed);
  } catch (err) {
    console.error('Ошибка чтения БД, инициализация новой:', err);
    db = createDefaultDB();
  }
}

function saveDB(triggerCloudSync = true) {
  db.updatedAt = new Date().toISOString();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch (err) {
    showToast('Ошибка сохранения в память браузера');
  }
  if (triggerCloudSync && typeof scheduleAutoSync === 'function') {
    scheduleAutoSync();
  }
}

// Строгая проверка структуры импортируемого файла (защита от чужих и битых JSON)
function validateImportedJSON(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { valid: false, reason: 'Файл не содержит корректный объект данных TimeGrid' };
  }

  const hasV2Signature = input.version === 2 && (
    Array.isArray(input.categories) ||
    (input.days && typeof input.days === 'object') ||
    Array.isArray(input.backlog) ||
    Array.isArray(input.templates)
  );

  const hasV1Signature =
    (input.days && typeof input.days === 'object' && !Array.isArray(input.days)) ||
    (input.schedule && typeof input.schedule === 'object' && !Array.isArray(input.schedule)) ||
    Array.isArray(input.backlog) ||
    Array.isArray(input.templates);

  if (!hasV2Signature && !hasV1Signature) {
    return { valid: false, reason: 'Структура файла не распознана как резервная копия TimeGrid' };
  }

  return { valid: true };
}

// Разрежённый доступ к слотам дня (пустые массивы удаляются)
function getDaySlots(dateStr) {
  return (db.days[dateStr] && db.days[dateStr].slots) ? db.days[dateStr].slots : {};
}

function getSlotTasks(dateStr, hour) {
  const slots = getDaySlots(dateStr);
  return Array.isArray(slots[String(hour)]) ? slots[String(hour)] : [];
}

function setSlotTasks(dateStr, hour, tasks) {
  const hKey = String(hour);
  if (!tasks || tasks.length === 0) {
    if (db.days[dateStr] && db.days[dateStr].slots) {
      delete db.days[dateStr].slots[hKey];
      const hasNotes = Boolean(db.days[dateStr].notes && db.days[dateStr].notes.trim());
      if (Object.keys(db.days[dateStr].slots).length === 0 && !hasNotes) {
        delete db.days[dateStr];
      }
    }
    return;
  }
  if (!db.days[dateStr]) db.days[dateStr] = { slots: {} };
  if (!db.days[dateStr].slots) db.days[dateStr].slots = {};
  db.days[dateStr].slots[hKey] = tasks.slice(0, MAX_TASKS_PER_SLOT);
}

// Мягкая миграция из v1 и санитизация v2
function normalizeAndMigrateDB(input) {
  if (!input || typeof input !== 'object') return createDefaultDB();

  // Если это уже формат v2
  if (input.version === 2 && Array.isArray(input.categories)) {
    const clean = createDefaultDB();
    clean.updatedAt = typeof input.updatedAt === 'string' ? input.updatedAt : new Date().toISOString();
    clean.settings = {
      startHour: Number.isInteger(input.settings?.startHour) ? input.settings.startHour : 8,
      endHour: Number.isInteger(input.settings?.endHour) ? input.settings.endHour : 22
    };

    const validCats = input.categories.filter((c) => c && typeof c === 'object' && typeof c.name === 'string' && c.name.trim());
    clean.categories = validCats.length ? validCats : clean.categories;
    if (!clean.categories.some((c) => c.isSystem)) {
      clean.categories.push({ id: 'cat_other', name: 'Другое', colorId: 'gray', isSystem: true });
    }

    clean.days = {};
    if (input.days && typeof input.days === 'object' && !Array.isArray(input.days)) {
      Object.entries(input.days).forEach(([dateKey, dayVal]) => {
        if (!dayVal || typeof dayVal !== 'object') return;
        const cleanDay = { slots: {} };
        if (typeof dayVal.notes === 'string' && dayVal.notes.trim()) {
          cleanDay.notes = dayVal.notes;
        }
        if (dayVal.slots && typeof dayVal.slots === 'object') {
          Object.entries(dayVal.slots).forEach(([hKey, list]) => {
            if (!Array.isArray(list)) return;
            const validTasks = list
              .filter((t) => t && typeof t === 'object' && typeof t.title === 'string' && t.title.trim())
              .map((t) => ({
                id: typeof t.id === 'string' ? t.id : uid('t'),
                title: t.title.trim(),
                categoryId: typeof t.categoryId === 'string' ? t.categoryId : 'cat_other',
                done: Boolean(t.done)
              }))
              .slice(0, MAX_TASKS_PER_SLOT);
            if (validTasks.length) cleanDay.slots[hKey] = validTasks;
          });
        }
        if (Object.keys(cleanDay.slots).length > 0 || cleanDay.notes) {
          clean.days[dateKey] = cleanDay;
        }
      });
    }

    clean.backlog = Array.isArray(input.backlog)
      ? input.backlog
          .filter((b) => b && typeof b === 'object' && typeof b.title === 'string' && b.title.trim())
          .map((b) => ({
            id: typeof b.id === 'string' ? b.id : uid('b'),
            title: b.title.trim(),
            categoryId: typeof b.categoryId === 'string' ? b.categoryId : 'cat_other'
          }))
      : [];

    clean.templates = Array.isArray(input.templates)
      ? input.templates
          .filter((tpl) => tpl && typeof tpl === 'object' && typeof tpl.title === 'string' && tpl.title.trim())
          .map((tpl) => ({
            id: typeof tpl.id === 'string' ? tpl.id : uid('tpl'),
            title: tpl.title.trim(),
            categoryId: typeof tpl.categoryId === 'string' ? tpl.categoryId : 'cat_other'
          }))
      : [];

    return clean;
  }

  // Миграция из v1
  const migrated = createDefaultDB();
  const tagMap = {
    'работа': 'cat_work',
    'work': 'cat_work',
    'дом': 'cat_home',
    'home': 'cat_home',
    'активность': 'cat_activity',
    'спорт': 'cat_activity',
    'activity': 'cat_activity',
    'отдых': 'cat_rest',
    'rest': 'cat_rest'
  };

  const mapTag = (rawTag) => {
    if (!rawTag) return 'cat_other';
    const key = String(rawTag).trim().toLowerCase();
    return tagMap[key] || 'cat_other';
  };

  const rawDays = input.days || input.schedule || {};
  Object.entries(rawDays).forEach(([dateKey, dayObj]) => {
    if (!dayObj || typeof dayObj !== 'object') return;
    const rawSlots = dayObj.slots || dayObj;
    Object.entries(rawSlots).forEach(([timeKey, slotVal]) => {
      const hour = parseInt(timeKey.split(':')[0], 10);
      if (isNaN(hour) || hour < 0 || hour > 23) return;

      const bucket = [];
      const pushV1Item = (item) => {
        if (!item) return;
        const title = typeof item === 'string' ? item : (item.title || item.text || '').trim();
        if (!title) return;
        bucket.push({
          id: item.id || uid('t'),
          title,
          categoryId: mapTag(item.tag || item.category),
          done: Boolean(item.done || item.completed)
        });
      };

      if (Array.isArray(slotVal)) {
        slotVal.forEach(pushV1Item);
      } else if (slotVal && typeof slotVal === 'object') {
        if (slotVal.main) pushV1Item(slotVal.main);
        if (slotVal.backup) pushV1Item(slotVal.backup);
        if (!slotVal.main && !slotVal.backup && (slotVal.title || slotVal.text)) {
          pushV1Item(slotVal);
        }
      }

      if (bucket.length > 0) {
        const existing = getSlotTasks(dateKey, hour);
        const merged = [...existing, ...bucket].slice(0, MAX_TASKS_PER_SLOT);
        if (!migrated.days[dateKey]) migrated.days[dateKey] = { slots: {} };
        migrated.days[dateKey].slots[String(hour)] = merged;
      }
    });
  });

  if (Array.isArray(input.backlog)) {
    migrated.backlog = input.backlog
      .map((item) => ({
        id: item?.id || uid('b'),
        title: (typeof item === 'string' ? item : (item?.title || item?.text || '')).trim(),
        categoryId: mapTag(item?.tag || item?.category)
      }))
      .filter((x) => x.title);
  }

  if (Array.isArray(input.templates)) {
    migrated.templates = input.templates
      .map((item) => ({
        id: item?.id || uid('tpl'),
        title: (typeof item === 'string' ? item : (item?.title || item?.text || '')).trim(),
        categoryId: mapTag(item?.tag || item?.category)
      }))
      .filter((x) => x.title);
  }

  return migrated;
}

/* ==========================================================================
   СЕКЦИЯ 3: ТЕМА ОФОРМЛЕНИЯ И НАВИГАЦИЯ ПО ДАТАМ
   ========================================================================== */
function getTodayStr() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function shiftDate(dateStr, deltaDays) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d + deltaDays);
  const ny = dt.getFullYear();
  const nm = String(dt.getMonth() + 1).padStart(2, '0');
  const nd = String(dt.getDate()).padStart(2, '0');
  return `${ny}-${nm}-${nd}`;
}

function formatHumanDate(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  const formatted = dt.toLocaleDateString('ru-RU', {
    weekday: 'short',
    day: 'numeric',
    month: 'long'
  });
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}
function applyTheme(theme) {
  const safeTheme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', safeTheme);
  localStorage.setItem(THEME_KEY, safeTheme);
  const metaTheme = document.getElementById('metaThemeColor');
  if (metaTheme) {
    metaTheme.setAttribute('content', safeTheme === 'dark' ? '#16181D' : '#F6F5F0');
  }
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved) {
    applyTheme(saved);
  } else {
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? 'dark' : 'light');
  }
}
/* ==========================================================================
   СЕКЦИЯ 4: МОДАЛЬНЫЕ ОКНА, ТОСТЫ И ЭКСПОРТ / ИМПОРТ JSON
   ========================================================================== */
function showToast(message, duration = 2600) {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.2s';
    setTimeout(() => el.remove(), 220);
  }, duration);
}

function openModal(modalId) {
  const backdrop = document.getElementById('modalBackdrop');
  if (!backdrop) return;
  backdrop.querySelectorAll('.modal-dialog').forEach((dlg) => {
    dlg.hidden = dlg.id !== modalId;
  });
  backdrop.hidden = false;
}

function closeAllModals() {
  const backdrop = document.getElementById('modalBackdrop');
  if (!backdrop) return;
  backdrop.hidden = true;
  backdrop.querySelectorAll('.modal-dialog').forEach((dlg) => {
    dlg.hidden = true;
  });
}

function exportBackupJSON() {
  const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `timegrid-backup-${getTodayStr()}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Резервная копия JSON скачана');
}

function importBackupJSON(file) {
  if (!file) return;
  const reader = new FileReader();

  reader.onerror = () => {
    showToast('Не удалось прочитать файл', 3200);
  };

  reader.onload = (e) => {
    try {
      const rawText = String(e.target?.result || '').trim();
      if (!rawText) {
        showToast('Файл пустой: выберите корректный JSON-бэкап', 3400);
        return;
      }

      const parsed = JSON.parse(rawText);
      const check = validateImportedJSON(parsed);
      if (!check.valid) {
        showToast(`Импорт отменён: ${check.reason}`, 3800);
        return;
      }

      db = normalizeAndMigrateDB(parsed);
      saveDB(true);
      if (typeof renderAll === 'function') renderAll();
      showToast('Данные успешно импортированы');
    } catch (err) {
      showToast('Ошибка: файл повреждён или не является корректным JSON', 3800);
    }
  };

  reader.readAsText(file);
}

/* ==========================================================================
   СЕКЦИЯ 5: АВТОНОМНЫЙ ГЕНЕРАТОР QR-КОДА (CANVAS БЕЗ ВНЕШНИХ БИБЛИОТЕК)
   ========================================================================== */
function renderProjectQR() {
  const canvas = document.getElementById('qrCanvas');
  if (!canvas) return;
  const shareUrl = window.location.origin + window.location.pathname;
  drawSimpleQR(canvas, shareUrl);

  const shareBtn = document.getElementById('nativeShareBtn');
  if (shareBtn) {
    shareBtn.hidden = !navigator.share;
  }
}

function drawSimpleQR(canvas, text) {
  const ctx = canvas.getContext('2d');
  const size = canvas.width;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, size, size);

  const modules = 33; // QR Version 4-L (33x33, до 78 байт)
  const grid = Array.from({ length: modules }, () => Array(modules).fill(null));

  const placeFinder = (r, c) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const rr = r + dr;
        const cc = c + dc;
        if (rr < 0 || rr >= modules || cc < 0 || cc >= modules) continue;
        const inBorder = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const isBlack = inBorder && (
          dr === 0 || dr === 6 || dc === 0 || dc === 6 ||
          (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4)
        );
        grid[rr][cc] = isBlack ? 1 : 0;
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, modules - 7);
  placeFinder(modules - 7, 0);

  // Выравнивающий узор (Alignment pattern) на (26, 26) для Version 4
  for (let dr = -2; dr <= 2; dr++) {
    for (let dc = -2; dc <= 2; dc++) {
      const isBlack = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0);
      grid[26 + dr][26 + dc] = isBlack ? 1 : 0;
    }
  }

  // Полосы синхронизации (Timing patterns)
  for (let i = 8; i < modules - 8; i++) {
    const bitVal = i % 2 === 0 ? 1 : 0;
    if (grid[6][i] === null) grid[6][i] = bitVal;
    if (grid[i][6] === null) grid[i][6] = bitVal;
  }

  // Резерв под форматную информацию и тёмный модуль
  for (let i = 0; i < 9; i++) {
    if (grid[8][i] === null) grid[8][i] = 0;
    if (grid[i][8] === null) grid[i][8] = 0;
  }
  for (let i = 0; i < 8; i++) {
    const tail = modules - 1 - i;
    if (grid[8][tail] === null) grid[8][tail] = 0;
    if (grid[tail][8] === null) grid[tail][8] = 0;
  }
  grid[modules - 8][8] = 1;

  // Кодирование данных для Version 4-L: 80 байт данных + 20 байт Рида-Соломона
  const bytes = new TextEncoder().encode(text.slice(0, 78));
  const bits = '0,1,0,0'.split(',').map(Number);
  for (let i = 7; i >= 0; i--) bits.push((bytes.length >> i) & 1);
  bytes.forEach((b) => {
    for (let i = 7; i >= 0; i--) bits.push((b >> i) & 1);
  });
  for (let i = 0; i < 4 && bits.length < 640; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const dataCodewords = [];
  for (let i = 0; i < bits.length; i += 8) {
    let val = 0;
    for (let b = 0; b < 8; b++) val = (val << 1) | bits[i + b];
    dataCodewords.push(val);
  }
  const padBytes = [0xEC, 0x11];
  let padIdx = 0;
  while (dataCodewords.length < 80) {
    dataCodewords.push(padBytes[padIdx++ % 2]);
  }

  // Арифметика поля Галуа GF(256) и генераторный полином степени 20
  const gfExp = new Uint8Array(512);
  const gfLog = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    gfExp[i] = x;
    gfLog[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) gfExp[i] = gfExp[i - 255];
  const gfMul = (a, b) => (a === 0 || b === 0 ? 0 : gfExp[gfLog[a] + gfLog[b]]);

  let gen = Array.of(1);
  for (let i = 0; i < 20; i++) {
    const nextGen = new Array(gen.length + 1).fill(0);
    const factor = gfExp[i];
    for (let j = 0; j < gen.length; j++) {
      nextGen[j] ^= gen[j];
      nextGen[j + 1] ^= gfMul(gen[j], factor);
    }
    gen = nextGen;
  }

  const msg = [...dataCodewords, ...new Array(20).fill(0)];
  for (let i = 0; i < 80; i++) {
    const coef = msg[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) {
        msg[i + j] ^= gfMul(gen[j], coef);
      }
    }
  }
  const allCodewords = [...dataCodewords, ...msg.slice(80)];

  const finalBits = [];
  allCodewords.forEach((cw) => {
    for (let i = 7; i >= 0; i--) finalBits.push((cw >> i) & 1);
  });

  // Заполнение модулей змейкой с маской 0: (r + c) % 2 === 0
  let bitCursor = 0;
  let upward = true;
  for (let col = modules - 1; col > 0; col -= 2) {
    if (col === 6) col--;
    for (let step = 0; step < modules; step++) {
      const r = upward ? modules - 1 - step : step;
      for (let dc = 0; dc < 2; dc++) {
        const c = col - dc;
        if (grid[r][c] === null) {
          const rawBit = finalBits[bitCursor++] || 0;
          grid[r][c] = ((r + c) % 2 === 0) ? (rawBit ^ 1) : rawBit;
        }
      }
    }
    upward = !upward;
  }

  // Форматная информация: ECC L (01) + маска 0 (000) -> 111011111000100
  const fmtBits = '1,1,1,0,1,1,1,1,1,0,0,0,1,0,0'.split(',').map(Number);
  const f1Rows = '8,8,8,8,8,8,8,8,7,5,4,3,2,1,0'.split(',').map(Number);
  const f1Cols = '0,1,2,3,4,5,7,8,8,8,8,8,8,8,8'.split(',').map(Number);
  const f2Rows = [
    modules - 1, modules - 2, modules - 3, modules - 4, modules - 5, modules - 6, modules - 7,
    8, 8, 8, 8, 8, 8, 8, 8
  ];
  const f2Cols = [
    8, 8, 8, 8, 8, 8, 8,
    modules - 8, modules - 7, modules - 6, modules - 5, modules - 4, modules - 3, modules - 2, modules - 1
  ];

  fmtBits.forEach((b, idx) => {
    grid[f1Rows[idx]][f1Cols[idx]] = b;
    grid[f2Rows[idx]][f2Cols[idx]] = b;
  });

  const quiet = 3;
  const total = modules + quiet * 2;
  const cell = size / total;
  ctx.fillStyle = '#16181D';
  for (let r = 0; r < modules; r++) {
    for (let c = 0; c < modules; c++) {
      if (grid[r][c] === 1) {
        ctx.fillRect(
          Math.floor((c + quiet) * cell),
          Math.floor((r + quiet) * cell),
          Math.ceil(cell),
          Math.ceil(cell)
        );
      }
    }
  }
}


/* ==========================================================================
   СЕКЦИЯ 6: РЕНДЕР ЕДИНОГО РАСПИСАНИЯ (1–4 КАРТОЧКИ) И ПРОГРЕСС ДНЯ
   ========================================================================== */
function getTimeOfDay(hour) {
  if (hour >= 0 && hour < 6) return 'night';
  if (hour >= 6 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 18) return 'day';
  return 'evening';
}

function formatHour(hour) {
  return `${String(hour).padStart(2, '0')}:00`;
}

function getProgressStepColor(pct) {
  if (pct < 20) return '#E07A76'; // кораллово-розовый
  if (pct < 40) return '#E8A87C'; // тёплый персиковый
  if (pct < 60) return '#EED98D'; // песочно-жёлтый
  if (pct < 80) return '#A8CFA0'; // шалфейный
  return '#6FA883';               // мягкий изумрудный
}

function updateDayProgress() {
  const slots = getDaySlots(currentDateStr);
  let total = 0;
  let completed = 0;

  Object.values(slots).forEach((tasks) => {
    if (!Array.isArray(tasks)) return;
    tasks.forEach((t) => {
      total++;
      if (t.done) completed++;
    });
  });

  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
  const textEl = document.getElementById('dayProgressText');
  const fillEl = document.getElementById('dayProgressFill');
  if (textEl) textEl.textContent = `${pct}% (${completed}/${total} задач)`;

  if (fillEl) {
    fillEl.style.width = `${pct}%`;
    const isComplete = total > 0 && completed === total;
    if (isComplete) {
      fillEl.classList.add('is-complete');
      fillEl.style.backgroundColor = '#6FA883';
    } else {
      fillEl.classList.remove('is-complete');
      fillEl.style.backgroundColor = total === 0 ? 'transparent' : getProgressStepColor(pct);
    }
  }
}

function renderNotes() {
  const notesEl = document.getElementById('dayNotesInput');
  if (!notesEl) return;
  notesEl.value = (db.days[currentDateStr] && db.days[currentDateStr].notes) ? db.days[currentDateStr].notes : '';
}

function renderSchedule() {
  const grid = document.getElementById('scheduleGrid');
  const titleEl = document.getElementById('scheduleDateTitle');
  const dateInput = document.getElementById('datePicker');
  if (!grid) return;

  if (titleEl) titleEl.textContent = formatHumanDate(currentDateStr);
  if (dateInput) dateInput.value = currentDateStr;

  const isToday = currentDateStr === getTodayStr();
  const currentHour = new Date().getHours();

  grid.innerHTML = '';
  const start = db.settings.startHour;
  const end = db.settings.endHour;

  for (let h = start; h <= end; h++) {
    const row = document.createElement('div');
    const isNow = isToday && h === currentHour;
    row.className = `slot-row${isNow ? ' is-current-slot' : ''}`;
    row.dataset.tod = getTimeOfDay(h);
    row.dataset.hour = String(h);

    const label = document.createElement('div');
    label.className = 'slot-time';
    label.innerHTML = `${isNow ? '<span class="now-dot"></span>' : ''}<span>${formatHour(h)}</span>`;

    const slot = document.createElement('div');
    const tasks = getSlotTasks(currentDateStr, h);
    label.title = 'Добавить задачу в этот час';
    label.addEventListener('click', () => {
      if (tasks.length >= MAX_TASKS_PER_SLOT) {
        showToast('В этом часе уже максимум 4 задачи');
        return;
      }
      openInlineSlotAdder(slot, h);
    });
    slot.className = `hour-slot drop-zone${tasks.length === 0 ? ' is-empty' : ''}`;
    slot.dataset.zone = 'slot';
    slot.dataset.hour = String(h);
    slot.dataset.count = String(tasks.length);

    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'slot-add-mini';
    addBtn.title = 'Добавить ещё задачу в этот час';
    addBtn.textContent = '+';

    if (tasks.length === 0) {
      slot.innerHTML = `<span class="empty-hint">+ Добавить задачу</span>`;
      slot.addEventListener('click', (e) => {
        if (e.target === slot || e.target.classList.contains('empty-hint')) {
          openInlineSlotAdder(slot, h);
        }
      });
      addBtn.classList.add('is-hidden');
    } else {
      tasks.forEach((task, idx) => {
        slot.appendChild(createSlotTaskCard(task, h, idx));
      });
      if (tasks.length < MAX_TASKS_PER_SLOT) {
        addBtn.addEventListener('click', () => openInlineSlotAdder(slot, h));
      } else {
        addBtn.classList.add('is-hidden');
      }
    }

    slot.addEventListener('mouseenter', () => { hoveredSlotHour = h; });
    slot.addEventListener('mouseleave', () => {
      if (hoveredSlotHour === h) hoveredSlotHour = null;
    });

    row.appendChild(label);
    row.appendChild(slot);
    row.appendChild(addBtn);
    grid.appendChild(row);
  }

  updateDayProgress();
  renderNotes();
}

function createSlotTaskCard(task, hour, index) {
  const cat = getCategoryById(task.categoryId);
  const color = getColorById(cat.colorId);

  const card = document.createElement('div');
  card.className = `task-card${task.done ? ' done' : ''}`;
  card.draggable = true;
  card.style.setProperty('--card-bg-light', color.bgLight);
  card.style.setProperty('--card-stroke', color.stroke);

  card.addEventListener('mouseenter', () => {
    hoveredTaskData = { title: task.title, categoryId: task.categoryId };
  });
  card.addEventListener('mouseleave', () => { hoveredTaskData = null; });

  card.addEventListener('dragstart', (e) => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData(TASK_DND_MIME, JSON.stringify({
      source: 'slot',
      hour,
      index,
      task
    }));
  });

  const left = document.createElement('div');
  left.style.cssText = 'display:flex;align-items:center;gap:6px;min-width:0;flex:1;';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = Boolean(task.done);
  checkbox.addEventListener('change', () => {
    const list = getSlotTasks(currentDateStr, hour);
    if (list.at(index)) {
      list.at(index).done = checkbox.checked;
      setSlotTasks(currentDateStr, hour, list);
      saveDB(true);
      renderSchedule();
      renderStats();
    }
  });

  const titleSpan = document.createElement('span');
  titleSpan.className = 'task-title';
  titleSpan.textContent = task.title;
  titleSpan.style.cssText = 'flex:1;min-width:0;word-break:break-word;cursor:pointer;';
  titleSpan.title = 'Нажмите, чтобы изменить';
  titleSpan.addEventListener('click', () => editSlotTask(card, hour, index));

  left.appendChild(checkbox);
  left.appendChild(titleSpan);

  const right = document.createElement('div');
  right.style.cssText = 'display:flex;align-items:center;gap:3px;flex-shrink:0;';

  const pill = renderCategoryPill(cat, color);

  const moveBtn = document.createElement('button');
  moveBtn.type = 'button';
  moveBtn.className = 'icon-mini-btn';
  moveBtn.title = 'Перенести на другой час или в отложенные задачи';
  moveBtn.textContent = '🕒';
  moveBtn.addEventListener('click', () => openHourPicker({ source: 'slot', hour, index, task }));

  const delBtn = document.createElement('button');
  delBtn.type = 'button';
  delBtn.className = 'del-btn';
  delBtn.title = 'Удалить задачу';
  delBtn.textContent = '×';
  delBtn.addEventListener('click', () => {
    const list = getSlotTasks(currentDateStr, hour);
    list.splice(index, 1);
    setSlotTasks(currentDateStr, hour, list);
    saveDB(true);
    renderSchedule();
    renderStats();
  });

  right.appendChild(pill);
  right.appendChild(moveBtn);
  right.appendChild(delBtn);

  card.appendChild(left);
  card.appendChild(right);
  return card;
}
/* ==========================================================================
   СЕКЦИЯ 7: КАСТОМНЫЙ ПИКЕР С КРУЖКАМИ, ИНЛАЙН-РЕДАКТОР, ОТЛОЖЕННЫЕ И ШАБЛОНЫ
   ========================================================================== */
function createColorPicker({ items, selectedId, disabled = false, onChange }) {
  const wrap = document.createElement('div');
  wrap.className = 'color-picker';
  let currentId = selectedId || (items.at(0)?.id || '');

  const getSelected = () => items.find((i) => i.id === currentId) || items.at(0);

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'color-picker-btn';
  if (disabled) btn.disabled = true;

  const menu = document.createElement('div');
  menu.className = 'color-picker-menu';

  const updateBtnView = () => {
    const cur = getSelected();
    if (!cur) return;
    btn.innerHTML = `
      <span class="color-picker-val">
        <span class="cp-dot" style="background:${cur.stroke};"></span>
        <span>${cur.name}</span>
      </span>
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
    `;
  };

  items.forEach((item) => {
    const opt = document.createElement('button');
    opt.type = 'button';
    opt.className = `color-picker-option${item.id === currentId ? ' selected' : ''}`;
    opt.innerHTML = `
      <span class="cp-dot" style="background:${item.stroke};"></span>
      <span>${item.name}</span>
    `;
    opt.addEventListener('click', (e) => {
      e.stopPropagation();
      currentId = item.id;
      menu.querySelectorAll('.color-picker-option').forEach((o) => o.classList.remove('selected'));
      opt.classList.add('selected');
      updateBtnView();
      wrap.classList.remove('open');
      if (onChange) onChange(currentId);
    });
    menu.appendChild(opt);
  });

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (disabled) return;
    const wasOpen = wrap.classList.contains('open');
    document.querySelectorAll('.color-picker.open').forEach((el) => {
      el.classList.remove('open', 'open-up');
    });
    if (!wasOpen) {
      const rect = btn.getBoundingClientRect();
      const parentModal = btn.closest('.modal-dialog');
      const bottomLimit = parentModal ? parentModal.getBoundingClientRect().bottom : window.innerHeight;
      if (bottomLimit - rect.bottom < 210) {
        wrap.classList.add('open-up');
      }
      wrap.classList.add('open');
    }
  });

  updateBtnView();
  wrap.appendChild(btn);
  wrap.appendChild(menu);
  wrap.getValue = () => currentId;
  return wrap;
}

function getCategoryPickerItems() {
  return db.categories.map((c) => ({
    id: c.id,
    name: c.name,
    stroke: getColorById(c.colorId).stroke
  }));
}

let templateCatPickerWidget = null;
let backlogCatPickerWidget = null;

function populateCategorySelects() {
  const items = getCategoryPickerItems();
  const tplBox = document.getElementById('templateCatPicker');
  if (tplBox) {
    const prev = templateCatPickerWidget?.getValue();
    tplBox.innerHTML = '';
    templateCatPickerWidget = createColorPicker({ items, selectedId: prev });
    tplBox.appendChild(templateCatPickerWidget);
  }
  const bklBox = document.getElementById('backlogCatPicker');
  if (bklBox) {
    const prev = backlogCatPickerWidget?.getValue();
    bklBox.innerHTML = '';
    backlogCatPickerWidget = createColorPicker({ items, selectedId: prev });
    bklBox.appendChild(backlogCatPickerWidget);
  }
}

function openInlineSlotAdder(slotEl, hour) {
  if (slotEl.querySelector('.inline-slot-form')) return;
  const hint = slotEl.querySelector('.empty-hint');
  const miniBtn = slotEl.querySelector('.slot-add-mini');
  if (hint) hint.hidden = true;
  if (miniBtn) miniBtn.hidden = true;

  const form = document.createElement('form');
  form.className = 'inline-slot-form';
  form.style.cssText = 'display:flex;gap:6px;width:100%;grid-column:1/-1;align-items:center;';

  const input = document.createElement('input');
  input.type = 'text';
  input.placeholder = 'Название задачи...';
  input.required = true;
  input.style.cssText = 'flex:1;min-width:0;';

  const picker = createColorPicker({ items: getCategoryPickerItems() });

  const okBtn = document.createElement('button');
  okBtn.type = 'submit';
  okBtn.textContent = 'ОК';

  const cancelBtn = document.createElement('button');
  cancelBtn.type = 'button';
  cancelBtn.textContent = '×';
  cancelBtn.addEventListener('click', () => renderSchedule());

  form.appendChild(input);
  form.appendChild(picker);
  form.appendChild(okBtn);
  form.appendChild(cancelBtn);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = input.value.trim();
    if (!title) return;
    const list = getSlotTasks(currentDateStr, hour);
    if (list.length >= MAX_TASKS_PER_SLOT) {
      showToast('В слоте уже максимум 4 задачи');
      return;
    }
    list.push({ id: uid('t'), title, categoryId: picker.getValue(), done: false });
    setSlotTasks(currentDateStr, hour, list);
    saveDB(true);
    renderSchedule();
    renderStats();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') renderSchedule();
  });

  slotEl.appendChild(form);
  input.focus();
}

function editSlotTask(cardEl, hour, index) {
  const list = getSlotTasks(currentDateStr, hour);
  const task = list.at(index);
  if (!task) return;

  cardEl.draggable = false;
  cardEl.innerHTML = '';
  const form = document.createElement('form');
  form.style.cssText = 'display:flex;gap:6px;width:100%;align-items:center;';

  const input = document.createElement('input');
  input.type = 'text';
  input.value = task.title;
  input.required = true;
  input.style.cssText = 'flex:1;min-width:0;';

  const picker = createColorPicker({
    items: getCategoryPickerItems(),
    selectedId: task.categoryId
  });

  const okBtn = document.createElement('button');
  okBtn.type = 'submit';
  okBtn.textContent = '✓';

  form.appendChild(input);
  form.appendChild(picker);
  form.appendChild(okBtn);
  cardEl.appendChild(form);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const newTitle = input.value.trim();
    if (!newTitle) return;
    task.title = newTitle;
    task.categoryId = picker.getValue();
    setSlotTasks(currentDateStr, hour, list);
    saveDB(true);
    renderSchedule();
    renderStats();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') renderSchedule();
  });

  input.focus();
  input.select();
}
function editSideItem(cardEl, zoneName, index) {
  const items = zoneName === 'backlog' ? db.backlog : db.templates;
  const item = items.at(index);
  if (!item) return;

  cardEl.draggable = false;
  cardEl.innerHTML = '';
  const form = document.createElement('form');
  form.style.cssText = 'display:flex;gap:6px;width:100%;align-items:center;';

  const input = document.createElement('input');
  input.type = 'text';
  input.value = item.title;
  input.required = true;
  input.style.cssText = 'flex:1;min-width:0;';

  const picker = createColorPicker({
    items: getCategoryPickerItems(),
    selectedId: item.categoryId
  });

  const okBtn = document.createElement('button');
  okBtn.type = 'submit';
  okBtn.textContent = '✓';

  form.appendChild(input);
  form.appendChild(picker);
  form.appendChild(okBtn);
  cardEl.appendChild(form);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const newTitle = input.value.trim();
    if (!newTitle) return;
    item.title = newTitle;
    item.categoryId = picker.getValue();
    saveDB(true);
    renderSideLists();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') renderSideLists();
  });

  input.focus();
  input.select();
}

function renderSideLists() {
  populateCategorySelects();
  renderSideZone('backlog', 'backlogList', db.backlog);
  renderSideZone('templates', 'templatesList', db.templates);
}

function renderSideZone(zoneName, containerId, items) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';

  if (!items.length) {
    const empty = document.createElement('div');
    empty.className = 'muted-text';
    empty.style.cssText = 'text-align:center;padding:8px 0;font-size:12px;';
    empty.textContent = zoneName === 'backlog' ? 'Отложенных задач пока нет' : 'Шаблонов пока нет';
    container.appendChild(empty);
    return;
  }

  items.forEach((item, index) => {
    const cat = getCategoryById(item.categoryId);
    const color = getColorById(cat.colorId);

    const card = document.createElement('div');
    card.className = 'list-item task-card';
    card.draggable = true;
    card.dataset.index = String(index);
    card.style.setProperty('--card-bg-light', color.bgLight);
    card.style.setProperty('--card-stroke', color.stroke);

    card.addEventListener('mouseenter', () => {
      hoveredTaskData = { title: item.title, categoryId: item.categoryId };
    });
    card.addEventListener('mouseleave', () => { hoveredTaskData = null; });

    card.addEventListener('dragstart', (e) => {
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData(TASK_DND_MIME, JSON.stringify({
        source: zoneName,
        index,
        task: item
      }));
    });

    // Пилюля категории слева + текст задачи (кликабельная зона для редактирования)
    const left = document.createElement('div');
    left.style.cssText = 'display:flex;align-items:center;gap:8px;min-width:0;flex:1;cursor:pointer;';
    left.title = 'Нажмите, чтобы изменить';
    left.addEventListener('click', () => editSideItem(card, zoneName, index));

    const pill = document.createElement('span');
    pill.className = 'tag-pill';
    pill.textContent = cat.name;

    const titleEl = document.createElement('span');
    titleEl.className = 'task-title';
    titleEl.textContent = item.title;
    titleEl.style.cssText = 'flex:1;min-width:0;word-break:break-word;';

    left.appendChild(pill);
    left.appendChild(titleEl);

    const right = document.createElement('div');
    right.style.cssText = 'display:flex;align-items:center;gap:2px;flex-shrink:0;';

    const pickBtn = document.createElement('button');
    pickBtn.type = 'button';
    pickBtn.className = 'icon-mini-btn';
    pickBtn.title = 'Назначить на час';
    pickBtn.textContent = '🕒';
    pickBtn.addEventListener('click', () => openHourPicker({ source: zoneName, index, task: item }));

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'del-btn';
    delBtn.title = 'Удалить';
    delBtn.textContent = '×';
    delBtn.addEventListener('click', () => {
      items.splice(index, 1);
      saveDB(true);
      renderSideLists();
    });

    right.appendChild(pickBtn);
    right.appendChild(delBtn);

    card.appendChild(left);
    card.appendChild(right);
    container.appendChild(card);
  });
}
/* ==========================================================================
   СЕКЦИЯ 8: DRAG-AND-DROP (3 ЗОНЫ), CTRL+C / CTRL+V И ПИКЕР ЧАСА 🕒
   ========================================================================== */
function isTaskDragEvent(e) {
  const types = e.dataTransfer?.types;
  return Boolean(types && Array.from(types).includes(TASK_DND_MIME));
}

function initDragAndDrop() {
  document.addEventListener('dragover', (e) => {
    if (isTaskDragEvent(e) && e.target.closest('input, textarea, select')) {
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = 'none';
      return;
    }

    const zone = e.target.closest('.drop-zone');
    if (!zone) return;
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
    zone.classList.add('drag-over');
  });

  document.addEventListener('dragleave', (e) => {
    const zone = e.target.closest('.drop-zone');
    if (zone && !zone.contains(e.relatedTarget)) {
      zone.classList.remove('drag-over');
    }
  });

  document.addEventListener('drop', (e) => {
    document.querySelectorAll('.drag-over').forEach((el) => el.classList.remove('drag-over'));

    if (isTaskDragEvent(e) && e.target.closest('input, textarea, select')) {
      e.preventDefault();
      return;
    }

    const zone = e.target.closest('.drop-zone');
    if (!zone) return;
    e.preventDefault();

    let payload = null;
    try {
      const raw = e.dataTransfer.getData(TASK_DND_MIME);
      if (!raw) return;
      payload = JSON.parse(raw);
    } catch (err) {
      return;
    }
    if (!payload || !payload.task) return;

    const targetZone = zone.dataset.zone;

    // 1. Бросок в часовой слот расписания
    if (targetZone === 'slot') {
      const targetHour = parseInt(zone.dataset.hour, 10);
      if (isNaN(targetHour)) return;
      if (payload.source === 'slot' && payload.hour === targetHour) return;

      const targetList = getSlotTasks(currentDateStr, targetHour);
      if (targetList.length >= MAX_TASKS_PER_SLOT) {
        showToast('В этом часе уже максимум 4 задачи');
        return;
      }

      const newTask = {
        id: payload.source === 'templates' ? uid('t') : (payload.task.id || uid('t')),
        title: payload.task.title,
        categoryId: payload.task.categoryId,
        done: payload.source === 'slot' ? Boolean(payload.task.done) : false
      };

      // Удаляем из источника (кроме шаблонов — они копируются)
      if (payload.source === 'slot') {
        const srcList = getSlotTasks(currentDateStr, payload.hour);
        srcList.splice(payload.index, 1);
        setSlotTasks(currentDateStr, payload.hour, srcList);
      } else if (payload.source === 'backlog') {
        db.backlog.splice(payload.index, 1);
      }

      targetList.push(newTask);
      setSlotTasks(currentDateStr, targetHour, targetList);
      saveDB(true);
      renderSchedule();
      renderSideLists();
      renderStats();
      return;
    }

    // 2. Бросок в Отложенные задачи или Шаблоны (включая внутреннюю сортировку)
    if (targetZone === 'backlog' || targetZone === 'templates') {
      const targetArr = targetZone === 'backlog' ? db.backlog : db.templates;
      const overCard = e.target.closest('.task-card');
      const toIndex = overCard && overCard.dataset.index !== undefined
        ? parseInt(overCard.dataset.index, 10)
        : targetArr.length;

      // Сортировка внутри того же списка
      if (payload.source === targetZone) {
        const moved = targetArr.splice(payload.index, 1).at(0);
        if (!moved) return;
        const insertAt = payload.index < toIndex ? Math.max(0, toIndex - 1) : toIndex;
        targetArr.splice(insertAt, 0, moved);
        saveDB(true);
        renderSideLists();
        return;
      }

      // Перенос из другой зоны
      const copyItem = {
        id: uid(targetZone === 'backlog' ? 'b' : 'tpl'),
        title: payload.task.title,
        categoryId: payload.task.categoryId
      };

      if (payload.source === 'slot') {
        const srcList = getSlotTasks(currentDateStr, payload.hour);
        srcList.splice(payload.index, 1);
        setSlotTasks(currentDateStr, payload.hour, srcList);
      } else if (payload.source === 'backlog') {
        db.backlog.splice(payload.index, 1);
      }

      targetArr.splice(toIndex, 0, copyItem);
      saveDB(true);
      renderSchedule();
      renderSideLists();
      renderStats();
    }
  });
}

function initKeyboardCopyPaste() {
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    const isMod = e.ctrlKey || e.metaKey;
    if (!isMod) return;

    if (e.code === 'KeyC' && hoveredTaskData) {
      clipboardTask = { ...hoveredTaskData };
      showToast(`Скопировано: «${clipboardTask.title}»`);
    }

    if (e.code === 'KeyV' && clipboardTask && hoveredSlotHour !== null) {
      e.preventDefault();
      const list = getSlotTasks(currentDateStr, hoveredSlotHour);
      if (list.length >= MAX_TASKS_PER_SLOT) {
        showToast('В этом слоте уже 4 задачи');
        return;
      }
      list.push({
        id: uid('t'),
        title: clipboardTask.title,
        categoryId: clipboardTask.categoryId,
        done: false
      });
      setSlotTasks(currentDateStr, hoveredSlotHour, list);
      saveDB(true);
      renderSchedule();
      renderStats();
      showToast(`Вставлено на ${formatHour(hoveredSlotHour)}`);
    }
  });
}

function openHourPicker(context) {
  pickerContext = context;
  const body = document.getElementById('hourPickerBody');
  if (!body) return;

  const start = db.settings.startHour;
  const end = db.settings.endHour;

  let html = `<p class="muted-text" style="margin-top:0;">Задача: <strong>${context.task.title}</strong></p>`;
  html += `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px;">`;

  for (let h = start; h <= end; h++) {
    const count = getSlotTasks(currentDateStr, h).length;
    const isFull = count >= MAX_TASKS_PER_SLOT;
    const isSame = context.source === 'slot' && context.hour === h;
    const disabled = isFull || isSame;

    html += `
      <button type="button" class="btn-secondary btn-sm" data-pick-hour="${h}" ${disabled ? 'disabled style="opacity:0.45;cursor:not-allowed;"' : ''}>
        ${formatHour(h)} (${count}/4)
      </button>
    `;
  }
  html += `</div>`;

  if (context.source !== 'backlog') {
    html += `
      <button type="button" class="btn-secondary" id="pickerToBacklogBtn" style="width:100%;">
        Перенести в отложенные задачи
      </button>
    `;
  }

  body.innerHTML = html;

  body.querySelectorAll('[data-pick-hour]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetHour = parseInt(btn.dataset.pickHour, 10);
      applyHourPickerMove(targetHour);
    });
  });

  const toBacklogBtn = document.getElementById('pickerToBacklogBtn');
  if (toBacklogBtn) {
    toBacklogBtn.addEventListener('click', () => {
      db.backlog.push({
        id: uid('b'),
        title: context.task.title,
        categoryId: context.task.categoryId
      });
      if (context.source === 'slot') {
        const srcList = getSlotTasks(currentDateStr, context.hour);
        srcList.splice(context.index, 1);
        setSlotTasks(currentDateStr, context.hour, srcList);
      }
      saveDB(true);
      renderSchedule();
      renderSideLists();
      renderStats();
      closeAllModals();
      showToast('Перенесено в отложенные задачи');
    });
  }

  openModal('hourPickerModal');
}

function applyHourPickerMove(targetHour) {
  if (!pickerContext) return;
  const targetList = getSlotTasks(currentDateStr, targetHour);
  if (targetList.length >= MAX_TASKS_PER_SLOT) return;

  targetList.push({
    id: pickerContext.source === 'templates' ? uid('t') : (pickerContext.task.id || uid('t')),
    title: pickerContext.task.title,
    categoryId: pickerContext.task.categoryId,
    done: pickerContext.source === 'slot' ? Boolean(pickerContext.task.done) : false
  });
  setSlotTasks(currentDateStr, targetHour, targetList);

  if (pickerContext.source === 'slot') {
    const srcList = getSlotTasks(currentDateStr, pickerContext.hour);
    srcList.splice(pickerContext.index, 1);
    setSlotTasks(currentDateStr, pickerContext.hour, srcList);
  } else if (pickerContext.source === 'backlog') {
    db.backlog.splice(pickerContext.index, 1);
  }

  saveDB(true);
  renderSchedule();
  renderSideLists();
  renderStats();
  closeAllModals();
  showToast(`Назначено на ${formatHour(targetHour)}`);
}

/* ==========================================================================
   СЕКЦИЯ 9: НАСТРОЙКИ СЕТКИ ЧАСОВ, КАТЕГОРИИ (11 ЦВЕТОВ + ИКОНКИ) И СТАТИСТИКА
   ========================================================================== */
function createIconPicker({ selectedId, disabled = false, onChange }) {
  const wrap = document.createElement('div');
  wrap.className = 'color-picker icon-picker';
  let currentId = selectedId || 'folder';

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'color-picker-btn icon-picker-btn';
  btn.title = 'Выбрать иконку для мобильной версии';
  if (disabled) btn.disabled = true;

  const menu = document.createElement('div');
  menu.className = 'color-picker-menu icon-picker-menu';

  const updateBtnView = () => {
    const cur = getIconById(currentId);
    btn.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${cur.svg}</svg>
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
    `;
  };

  ICON_POOL.forEach((ic) => {
    const opt = document.createElement('button');
    opt.type = 'button';
    opt.className = `color-picker-option icon-picker-opt${ic.id === currentId ? ' selected' : ''}`;
    opt.title = ic.name;
    opt.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ic.svg}</svg>`;
    opt.addEventListener('click', (e) => {
      e.stopPropagation();
      currentId = ic.id;
      menu.querySelectorAll('.color-picker-option').forEach((o) => o.classList.remove('selected'));
      opt.classList.add('selected');
      updateBtnView();
      wrap.classList.remove('open');
      if (onChange) onChange(currentId);
    });
    menu.appendChild(opt);
  });

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (disabled) return;
    const wasOpen = wrap.classList.contains('open');
    document.querySelectorAll('.color-picker.open').forEach((el) => {
      el.classList.remove('open', 'open-up');
    });
    if (!wasOpen) {
      const rect = btn.getBoundingClientRect();
      const parentModal = btn.closest('.modal-dialog');
      const bottomLimit = parentModal ? parentModal.getBoundingClientRect().bottom : window.innerHeight;
      if (bottomLimit - rect.bottom < 190) {
        wrap.classList.add('open-up');
      }
      wrap.classList.add('open');
    }
  });

  updateBtnView();
  wrap.appendChild(btn);
  wrap.appendChild(menu);
  wrap.getValue = () => currentId;
  return wrap;
}

function openSettingsModal() {
  const body = document.getElementById('settingsModalBody');
  if (!body) return;

  const userColors = COLOR_POOL.filter((c) => !c.systemOnly);
  const hourOptions = (selected) => Array.from({ length: 24 }, (_, h) =>
    `<option value="${h}"${h === selected ? ' selected' : ''}>${formatHour(h)}</option>`
  ).join('');

  body.innerHTML = `
    <div style="margin-bottom:18px;">
      <h4 style="margin:0 0 8px;">Диапазон часов расписания</h4>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <label>С <select id="cfgStartHour">${hourOptions(db.settings.startHour)}</select></label>
        <label>по <select id="cfgEndHour">${hourOptions(db.settings.endHour)}</select></label>
        <button type="button" id="saveHoursBtn">Применить</button>
      </div>
      <p class="muted-text" style="margin:6px 0 0;">Скрытые при сужении сетки задачи сохраняются в памяти.</p>
    </div>

    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <h4 style="margin:0;">Категории (${db.categories.length} / ${MAX_CATEGORIES})</h4>
      </div>
      <div id="categoriesManageList" style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px;"></div>
      <div id="addCategoryBox"></div>
    </div>
  `;

  const listEl = document.getElementById('categoriesManageList');
  db.categories.forEach((cat) => {
    const row = document.createElement('div');
    row.style.cssText = 'display:flex;align-items:center;gap:6px;padding:6px 8px;border-radius:8px;border:1px solid var(--border-color);background:var(--bg-subtle);';

    const nameInp = document.createElement('input');
    nameInp.type = 'text';
    nameInp.value = cat.name;
    nameInp.style.cssText = 'flex:1;min-width:0;';
    nameInp.addEventListener('change', () => {
      const val = nameInp.value.trim();
      if (val) {
        cat.name = val;
        saveDB(true);
        renderAll();
      }
    });

    const iconPicker = createIconPicker({
      selectedId: cat.iconId || 'folder',
      disabled: Boolean(cat.isSystem),
      onChange: (newIconId) => {
        if (!cat.isSystem) {
          cat.iconId = newIconId;
          saveDB(true);
          renderAll();
        }
      }
    });

    const pickerItems = cat.isSystem
      ? [getColorById('gray')]
      : userColors;

    const colorPicker = createColorPicker({
      items: pickerItems,
      selectedId: cat.colorId,
      disabled: Boolean(cat.isSystem),
      onChange: (newColorId) => {
        if (!cat.isSystem) {
          cat.colorId = newColorId;
          saveDB(true);
          renderAll();
        }
      }
    });

    row.appendChild(nameInp);
    row.appendChild(iconPicker);
    row.appendChild(colorPicker);

    const rightCell = document.createElement('div');
    rightCell.className = 'cat-right-cell';
    rightCell.style.cssText = 'width:76px;display:flex;justify-content:flex-end;align-items:center;flex-shrink:0;';
    if (cat.isSystem) {
      const badge = document.createElement('span');
      badge.className = 'muted-text';
      badge.style.cssText = 'font-size:11px;padding:0 4px;';
      badge.textContent = 'Системная';
      rightCell.appendChild(badge);
    } else {
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'del-btn';
      delBtn.title = 'Удалить категорию';
      delBtn.textContent = '×';
      delBtn.addEventListener('click', () => {
        const sysCat = db.categories.find((c) => c.isSystem);
        const fallbackId = sysCat ? sysCat.id : 'cat_other';

        Object.values(db.days).forEach((dayObj) => {
          if (!dayObj || !dayObj.slots) return;
          Object.values(dayObj.slots).forEach((list) => {
            list.forEach((t) => { if (t.categoryId === cat.id) t.categoryId = fallbackId; });
          });
        });
        db.backlog.forEach((t) => { if (t.categoryId === cat.id) t.categoryId = fallbackId; });
        db.templates.forEach((t) => { if (t.categoryId === cat.id) t.categoryId = fallbackId; });

        db.categories = db.categories.filter((c) => c.id !== cat.id);
        saveDB(true);
        openSettingsModal();
        renderAll();
        showToast('Категория удалена, задачи перенесены в «Другое»');
      });
      rightCell.appendChild(delBtn);
    }
    row.appendChild(rightCell);

    listEl.appendChild(row);
  });
  if (db.categories.length < MAX_CATEGORIES) {
    const addBox = document.getElementById('addCategoryBox');
    const form = document.createElement('form');
    form.style.cssText = 'display:flex;gap:6px;align-items:center;';

    const newNameInp = document.createElement('input');
    newNameInp.type = 'text';
    newNameInp.placeholder = 'Новая категория...';
    newNameInp.required = true;
    newNameInp.style.cssText = 'flex:1;min-width:0;';

    const newIconPicker = createIconPicker({ selectedId: 'sparkles' });
    const newColorPicker = createColorPicker({ items: userColors });

    const addBtn = document.createElement('button');
    addBtn.type = 'submit';
    addBtn.textContent = 'Добавить';
    addBtn.className = 'cat-add-btn';
    addBtn.style.cssText = 'width:76px;flex-shrink:0;';

    form.appendChild(newNameInp);
    form.appendChild(newIconPicker);
    form.appendChild(newColorPicker);
    form.appendChild(addBtn);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = newNameInp.value.trim();
      if (!name || db.categories.length >= MAX_CATEGORIES) return;
      db.categories.push({
        id: uid('cat'),
        name,
        colorId: newColorPicker.getValue(),
        iconId: newIconPicker.getValue(),
        isSystem: false
      });
      saveDB(true);
      openSettingsModal();
      renderAll();
    });

    addBox.appendChild(form);
  }

  document.getElementById('saveHoursBtn')?.addEventListener('click', () => {
    const startH = parseInt(document.getElementById('cfgStartHour').value, 10);
    const endH = parseInt(document.getElementById('cfgEndHour').value, 10);
    if (startH > endH) {
      showToast('Начальный час не может быть больше конечного');
      return;
    }
    db.settings.startHour = startH;
    db.settings.endHour = endH;
    saveDB(true);
    renderSchedule();
    showToast('Диапазон часов обновлён');
  });

  openModal('settingsModal');
}

function renderStats() {
  const chartWidth = Math.min(390, Math.max(200, db.categories.length * 42));
  const distBox = document.getElementById('chartDistribution');
  const compBox = document.getElementById('chartCompletion');
  if (!distBox || !compBox) return;

  const monthPrefix = currentDateStr.slice(0, 7);
  const lbl1 = document.getElementById('statsMonthLabel1');
  const lbl2 = document.getElementById('statsMonthLabel2');
  if (lbl1) lbl1.textContent = monthPrefix;
  if (lbl2) lbl2.textContent = monthPrefix;

  const totals = new Map();
  const doneCounts = new Map();
  let grandTotal = 0;

  db.categories.forEach((c) => {
    totals.set(c.id, 0);
    doneCounts.set(c.id, 0);
  });

  Object.entries(db.days).forEach(([dateKey, dayObj]) => {
    if (!dateKey.startsWith(monthPrefix) || !dayObj?.slots) return;
    Object.values(dayObj.slots).forEach((tasks) => {
      if (!Array.isArray(tasks)) return;
      tasks.forEach((t) => {
        const cat = getCategoryById(t.categoryId);
        totals.set(cat.id, (totals.get(cat.id) || 0) + 1);
        if (t.done) doneCounts.set(cat.id, (doneCounts.get(cat.id) || 0) + 1);
        grandTotal++;
      });
    });
  });

  // 1. Бублик (Donut chart) — Распределение по категориям
  let curDeg = 0;
  const gradStops = [];
  db.categories.forEach((cat) => {
    const count = totals.get(cat.id) || 0;
    if (count > 0 && grandTotal > 0) {
      const deg = (count / grandTotal) * 360;
      const color = getColorById(cat.colorId);
      gradStops.push(`${color.stroke} ${curDeg.toFixed(1)}deg ${(curDeg + deg).toFixed(1)}deg`);
      curDeg += deg;
    }
  });
  const donutBg = gradStops.length ? `conic-gradient(${gradStops.join(', ')})` : 'var(--track-bg)';

  const distLegend = db.categories.map((cat) => {
    const count = totals.get(cat.id) || 0;
    const pct = grandTotal > 0 ? Math.round((count / grandTotal) * 100) : 0;
    const color = getColorById(cat.colorId);
    return `
      <div class="legend-item">
        <span class="legend-dot" style="background:${color.stroke};"></span>
        <span>${cat.name}: <strong>${pct}%</strong> (${count})</span>
      </div>
    `;
  }).join('');

  distBox.innerHTML = `
    <div class="donut-chart" style="background:${donutBg};">
      <div class="donut-hole">
        <span>Всего</span>
        <strong>${grandTotal}</strong>
      </div>
    </div>
    <button type="button" class="legend-toggle-btn" aria-expanded="false">Показать легенду ▾</button>
    <div class="legend-list">${distLegend}</div>
  `;

  // 2. Вертикальные столбцы (Column chart) — Выполнение задач по категориям
  const barsHTML = db.categories.map((cat) => {
    const count = totals.get(cat.id) || 0;
    const done = doneCounts.get(cat.id) || 0;
    const pct = count > 0 ? Math.round((done / count) * 100) : 0;
    const color = getColorById(cat.colorId);
    return `
      <div class="col-item">
        <span class="col-val">${pct}%</span>
        <div class="col-bar" style="height:${Math.max(4, pct)}%;background:${color.stroke};"></div>
      </div>
    `;
  }).join('');

  const compLegend = db.categories.map((cat) => {
    const count = totals.get(cat.id) || 0;
    const done = doneCounts.get(cat.id) || 0;
    const pct = count > 0 ? Math.round((done / count) * 100) : 0;
    const color = getColorById(cat.colorId);
    return `
      <div class="legend-item">
        <span class="legend-dot" style="background:${color.stroke};"></span>
        <span>${cat.name}: <strong>${pct}%</strong> (${done}/${count})</span>
      </div>
    `;
  }).join('');

  compBox.innerHTML = `
    <div class="columns-chart" style="width:${chartWidth}px;">${barsHTML}</div>
    <button type="button" class="legend-toggle-btn" aria-expanded="false">Показать легенду ▾</button>
    <div class="legend-list">${compLegend}</div>
  `;

  [distBox, compBox].forEach((box) => {
    const btn = box.querySelector('.legend-toggle-btn');
    btn?.addEventListener('click', () => {
      const opened = box.classList.toggle('legend-open');
      btn.setAttribute('aria-expanded', String(opened));
      btn.textContent = opened ? 'Скрыть легенду ▴' : 'Показать легенду ▾';
    });
  });

}


/* ==========================================================================
   СЕКЦИЯ 10: ОБЛАЧНАЯ СИНХРОНИЗАЦИЯ (GITHUB GIST ADAPTER) И ИНИЦИАЛИЗАЦИЯ APP
   ========================================================================== */
const GIST_FILENAME = 'timegrid-state.json';
const GIST_API_BASE = 'https://' + 'api.' + 'github.com' + '/gists';
let syncDebounceTimer = null;
let isSyncInProgress = false;

function getSyncConfig() {
  try {
    const raw = localStorage.getItem(SYNC_CFG_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      token: parsed.token || '',
      gistId: parsed.gistId || '',
      etag: parsed.etag || '',
      pendingSync: Boolean(parsed.pendingSync),
      lastSyncAt: parsed.lastSyncAt || ''
    };
  } catch (err) {
    return { token: '', gistId: '', etag: '', pendingSync: false, lastSyncAt: '' };
  }
}

function saveSyncConfig(cfg) {
  localStorage.setItem(SYNC_CFG_KEY, JSON.stringify(cfg));
  updateSyncIndicator();
}

function updateSyncIndicator(state = 'idle') {
  const txt = document.getElementById('syncStatusText');
  const icon = document.getElementById('cloudMenuIcon');
  const dot = document.getElementById('headerSyncDot');
  const cfg = getSyncConfig();

  if (!cfg.token) {
    if (txt) txt.textContent = 'Облако не подключено';
    if (icon) icon.setAttribute('stroke', '#F87171');
    if (dot) {
      dot.className = 'sync-dot';
      dot.title = 'Облако не подключено';
    }
    return;
  }

  if (state === 'syncing') {
    if (txt) txt.textContent = 'Синхронизация...';
    if (icon) icon.setAttribute('stroke', '#FBBF24');
    if (dot) {
      dot.className = 'sync-dot is-syncing';
      dot.title = 'Синхронизация...';
    }
  } else if (state === 'error') {
    if (txt) txt.textContent = 'Ошибка облака';
    if (icon) icon.setAttribute('stroke', '#F87171');
    if (dot) {
      dot.className = 'sync-dot';
      dot.title = 'Ошибка синхронизации';
    }
  } else {
    if (txt) txt.textContent = 'GitHub Gist подключён';
    if (icon) icon.setAttribute('stroke', '#34D399');
    if (dot) {
      dot.className = 'sync-dot is-online';
      dot.title = cfg.gistId ? `Gist ID: ${cfg.gistId}` : 'GitHub Gist подключён';
    }
  }
}

// Изолированный адаптер облачного хранилища (легко заменить на свой сервер позже)
const CloudAdapter = {
  buildHeaders(token, extra = {}) {
    return {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28',
      ...extra
    };
  },

  async pull(cfg) {
    if (!cfg.gistId) return { status: 'no_remote' };

    const headers = this.buildHeaders(
      cfg.token,
      cfg.etag ? { 'If-None-Match': cfg.etag } : {}
    );
    const res = await fetch(`${GIST_API_BASE}/${encodeURIComponent(cfg.gistId)}`, {
      method: 'GET',
      headers,
      cache: 'no-store'
    });

    if (res.status === 304) {
      return { status: 'not_modified', etag: cfg.etag };
    }
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const newEtag = res.headers.get('ETag') || '';
    const gist = await res.json();
    const fileObj = gist.files?.[GIST_FILENAME] || Object.values(gist.files || {}).at(0);
    if (!fileObj) {
      return { status: 'empty_remote', etag: newEtag };
    }

    let rawContent = fileObj.content || '';
    if (fileObj.truncated && fileObj.raw_url) {
      const rawRes = await fetch(fileObj.raw_url);
      if (rawRes.ok) rawContent = await rawRes.text();
    }

    const parsed = JSON.parse(rawContent);
    return { status: 'ok', stateData: parsed, etag: newEtag };
  },

  async push(cfg, stateData, { keepalive = false } = {}) {
    const payload = {
      description: 'TimeGrid — облачная синхронизация',
      public: false,
      files: {
        [GIST_FILENAME]: {
          content: JSON.stringify(stateData, null, 2)
        }
      }
    };

    const isCreate = !cfg.gistId;
    const url = isCreate ? GIST_API_BASE : `${GIST_API_BASE}/${encodeURIComponent(cfg.gistId)}`;
    const method = isCreate ? 'POST' : 'PATCH';

    const res = await fetch(url, {
      method,
      headers: this.buildHeaders(cfg.token, { 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload),
      keepalive
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    if (keepalive) {
      return { gistId: cfg.gistId, etag: '' };
    }

    const newEtag = res.headers.get('ETag') || '';
    const data = await res.json();
    return { gistId: data.id || cfg.gistId, etag: newEtag };
  }
};

function scheduleAutoSync() {
  const cfg = getSyncConfig();
  if (!cfg.token) return;

  cfg.pendingSync = true;
  localStorage.setItem(SYNC_CFG_KEY, JSON.stringify(cfg));

  clearTimeout(syncDebounceTimer);
  syncDebounceTimer = setTimeout(() => {
    syncWithCloud(true);
  }, 3000);
}

// Экстренная доотправка при закрытии или сворачивании вкладки (включая мобильные PWA)
function flushSyncOnPageExit() {
  const cfg = getSyncConfig();
  if (!cfg.token || !cfg.gistId || !cfg.pendingSync || !navigator.onLine) return;

  clearTimeout(syncDebounceTimer);
  cfg.pendingSync = false;
  cfg.lastSyncAt = new Date().toISOString();
  localStorage.setItem(SYNC_CFG_KEY, JSON.stringify(cfg));

  CloudAdapter.push(cfg, db, { keepalive: true }).catch(() => {});
}

async function syncWithCloud(silent = false, { preferRemoteOnInit = false } = {}) {
  const cfg = getSyncConfig();
  if (!cfg.token || !navigator.onLine || isSyncInProgress) return;

  isSyncInProgress = true;
  updateSyncIndicator('syncing');

  try {
    // 1. Если Gist ещё не создан — создаём приватный Gist и отправляем локальные данные
    if (!cfg.gistId) {
      const created = await CloudAdapter.push(cfg, db);
      cfg.gistId = created.gistId;
      cfg.etag = created.etag;
      cfg.pendingSync = false;
      cfg.lastSyncAt = new Date().toISOString();
      saveSyncConfig(cfg);
      updateSyncIndicator('ok');
      if (!silent) showToast('Создан приватный Gist и данные отправлены');
      return;
    }

    // 2. Проверяем удалённую версию (с учётом ETag, чтобы не гонять лишний трафик)
    const remote = await CloudAdapter.pull(cfg);

    if (remote.status === 'ok' && remote.stateData) {
      const check = validateImportedJSON(remote.stateData);
      if (check.valid) {
        const remoteTime = Date.parse(remote.stateData.updatedAt || 0) || 0;
        const localTime = Date.parse(db.updatedAt || 0) || 0;

        if (preferRemoteOnInit || remoteTime > localTime) {
          db = normalizeAndMigrateDB(remote.stateData);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
          renderAll();
          cfg.etag = remote.etag;
          cfg.pendingSync = false;
          cfg.lastSyncAt = new Date().toISOString();
          saveSyncConfig(cfg);
          updateSyncIndicator('ok');
          if (!silent) showToast('Загружены свежие данные из GitHub Gist');
          return;
        }
      }
    }

    // 3. Если локальные данные новее или есть несинхронизированные правки — пушим в Gist
    const remoteUpdated = remote.stateData ? (Date.parse(remote.stateData.updatedAt || 0) || 0) : 0;
    const localUpdated = Date.parse(db.updatedAt || 0) || 0;

    if (cfg.pendingSync || remote.status === 'empty_remote' || localUpdated > remoteUpdated) {
      const pushed = await CloudAdapter.push(cfg, db);
      cfg.etag = pushed.etag;
      cfg.pendingSync = false;
      cfg.lastSyncAt = new Date().toISOString();
      saveSyncConfig(cfg);
      updateSyncIndicator('ok');
      if (!silent) showToast('Данные сохранены в GitHub Gist');
      return;
    }

    // 4. Всё актуально (304 Not Modified или равные updatedAt)
    cfg.pendingSync = false;
    cfg.lastSyncAt = new Date().toISOString();
    saveSyncConfig(cfg);
    updateSyncIndicator('ok');
    if (!silent) showToast('Данные уже актуальны');
  } catch (err) {
    updateSyncIndicator('error');
    if (!silent) showToast(`Ошибка облака: ${err.message}`);
  } finally {
    isSyncInProgress = false;
  }
}
function openCloudModal() {
  const body = document.getElementById('cloudModalBody');
  if (!body) return;
  const cfg = getSyncConfig();

  if (cfg.token) {
    body.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:12px;">
        <div style="padding:10px 12px;border-radius:10px;background:var(--bg-subtle);border:1px solid var(--border-color);">
          <div style="font-weight:600;margin-bottom:4px;">GitHub Gist подключён</div>
            <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">
            <span class="muted-text" style="font-size:12px;flex-shrink:0;">Gist ID:</span>
            <code style="font-size:12px;background:var(--bg-card);padding:3px 6px;border-radius:4px;border:1px solid var(--border-color);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${cfg.gistId || 'создаётся...'}</code>
            ${cfg.gistId ? `<button type="button" id="copyGistIdBtn" title="Скопировать Gist ID" aria-label="Скопировать Gist ID" style="padding:4px 6px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
            </button>` : ''}
          </div>
          <div class="muted-text" style="font-size:0.8rem;">Последний обмен: ${cfg.lastSyncAt ? new Date(cfg.lastSyncAt).toLocaleString('ru-RU') : 'ещё не выполнялся'}</div>
        </div>
        <button type="button" class="btn-primary" id="manualSyncNowBtn">Синхронизировать сейчас</button>
        <button type="button" class="btn-secondary" id="cloudLogoutBtn" style="background:var(--bg-subtle);border-color:var(--border-color);">Выйти из аккаунта</button>
      </div>
    `;

    document.getElementById('copyGistIdBtn')?.addEventListener('click', async () => {
      if (!cfg.gistId) return;
      await navigator.clipboard.writeText(cfg.gistId);
      showToast('Gist ID скопирован');
    });

    document.getElementById('manualSyncNowBtn')?.addEventListener('click', () => syncWithCloud(false));

    document.getElementById('cloudLogoutBtn')?.addEventListener('click', () => {
      if (!confirm('Отключить синхронизацию на этом устройстве? Локальные данные и Gist на GitHub сохранятся.')) {
        return;
      }
      saveSyncConfig({ token: '', gistId: '', etag: '', pendingSync: false, lastSyncAt: '' });
      openCloudModal();
      showToast('Синхронизация отключена');
    });

    openModal('cloudModal');
    return;
  }

  body.innerHTML = `
    <form id="cloudAuthForm" style="display:flex;flex-direction:column;gap:10px;">
      <div>
        <label for="cloudTokenInput" style="font-size:12px;color:var(--text-muted);display:block;margin-bottom:4px;">
          GitHub Token (с правом <code>gist</code>)
        </label>
        <div style="display:flex;gap:4px;">
          <input type="password" id="cloudTokenInput" placeholder="ghp_... или github_pat_..." required style="flex:1;min-width:0;" />
          <button type="button" id="toggleTokenVisBtn" title="Показать или скрыть токен" style="padding:0 8px;background:var(--bg-subtle);border-color:var(--border-color);">👁</button>
        </div>
      </div>

      <label style="font-size:12px;color:var(--text-muted);">
        Gist ID (необязательно)
        <input type="text" id="cloudGistIdInput" placeholder="Оставьте пустым для автосоздания" style="width:100%;margin-top:4px;" />
      </label>

      <p class="muted-text" style="margin:0;font-size:11.5px;line-height:1.4;">
        На первом устройстве оставьте Gist ID пустым — создастся приватный Gist. На втором устройстве вставьте тот же токен и полученный Gist ID.
      </p>

      <button type="submit" style="margin-top:4px;">Подключить GitHub Gist</button>
    </form>
  `;

  document.getElementById('toggleTokenVisBtn')?.addEventListener('click', (e) => {
    e.preventDefault();
    const inp = document.getElementById('cloudTokenInput');
    if (!inp) return;
    inp.type = inp.type === 'password' ? 'text' : 'password';
    inp.focus();
  });

  document.getElementById('cloudAuthForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const token = document.getElementById('cloudTokenInput').value.trim();
    const rawGistInput = document.getElementById('cloudGistIdInput').value.trim();
    // Если пользователь вставил полную ссылку на Gist — извлекаем ID из конца
    const gistId = rawGistInput.includes('/') ? rawGistInput.split('/').filter(Boolean).pop() : rawGistInput;

    if (!token) return;

    saveSyncConfig({
      token,
      gistId,
      etag: '',
      pendingSync: !gistId,
      lastSyncAt: ''
    });

    closeAllModals();
    await syncWithCloud(false, { preferRemoteOnInit: Boolean(gistId) });
  });

  openModal('cloudModal');
}

function renderAll() {
  renderSchedule();
  renderSideLists();
  renderStats();
}

function initApp() {
  initTheme();
  loadDB();
  renderAll();
  updateSyncIndicator();
  initDragAndDrop();
  initKeyboardCopyPaste();

  // Навигация по датам и тема
  document.getElementById('prevDayBtn')?.addEventListener('click', () => {
    currentDateStr = shiftDate(currentDateStr, -1);
    renderSchedule();
  });
  document.getElementById('nextDayBtn')?.addEventListener('click', () => {
    currentDateStr = shiftDate(currentDateStr, 1);
    renderSchedule();
  });
  document.getElementById('todayBtn')?.addEventListener('click', () => {
    currentDateStr = getTodayStr();
    renderSchedule();
  });
  document.getElementById('datePicker')?.addEventListener('change', (e) => {
    if (e.target.value) {
      currentDateStr = e.target.value;
      renderSchedule();
    }
  });
  document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme');
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  });

  // Выпадающее меню «Настройки»
  const dropdown = document.getElementById('dataDropdown');
  document.getElementById('dataMenuBtn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown?.classList.toggle('open');
  });
  document.addEventListener('click', () => {
    dropdown?.classList.remove('open');
    document.querySelectorAll('.color-picker.open').forEach((el) => el.classList.remove('open'));
  });

  document.getElementById('openSettingsBtn')?.addEventListener('click', openSettingsModal);
  document.getElementById('openCloudBtn')?.addEventListener('click', openCloudModal);
  document.getElementById('exportJsonBtn')?.addEventListener('click', exportBackupJSON);
  document.getElementById('importJsonBtn')?.addEventListener('click', () => {
    document.getElementById('importFileInput')?.click();
  });
  document.getElementById('importFileInput')?.addEventListener('change', (e) => {
    importBackupJSON(e.target.files?.item(0));
    e.target.value = '';
  });
  document.getElementById('openQrModalBtn')?.addEventListener('click', () => {
    renderProjectQR();
    openModal('qrModal');
  });

  // Кнопки внутри QR-модалки
  document.getElementById('copyShareUrlBtn')?.addEventListener('click', async () => {
    const url = window.location.origin + window.location.pathname;
    await navigator.clipboard.writeText(url);
    showToast('Ссылка скопирована в буфер обмена');
  });
  document.getElementById('nativeShareBtn')?.addEventListener('click', () => {
    navigator.share?.({
      title: 'TimeGrid — Планер дня',
      url: window.location.origin + window.location.pathname
    });
  });

  // Закрытие модалок
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });
  let backdropMouseDownTarget = null;
  const modalBackdropEl = document.getElementById('modalBackdrop');
  modalBackdropEl?.addEventListener('mousedown', (e) => {
    backdropMouseDownTarget = e.target;
  });
  modalBackdropEl?.addEventListener('click', (e) => {
    if (e.target.id === 'modalBackdrop' && backdropMouseDownTarget?.id === 'modalBackdrop') {
      closeAllModals();
    }
    backdropMouseDownTarget = null;
  });

  // Сохранение «Заметок дня» по мере ввода
  let notesTimer = null;
  document.getElementById('dayNotesInput')?.addEventListener('input', (e) => {
    const val = e.target.value;
    if (!db.days[currentDateStr]) db.days[currentDateStr] = { slots: {} };
    db.days[currentDateStr].notes = val;
    if (!val && (!db.days[currentDateStr].slots || Object.keys(db.days[currentDateStr].slots).length === 0)) {
      delete db.days[currentDateStr];
    }
    clearTimeout(notesTimer);
    notesTimer = setTimeout(() => saveDB(true), 500);
  });

  // Добавление в Отложенные задачи и Шаблоны
  document.getElementById('backlogAddForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = document.getElementById('backlogInput');
    const title = inp.value.trim();
    const catId = backlogCatPickerWidget?.getValue() || db.categories.at(0)?.id || 'cat_other';
    if (!title) return;
    db.backlog.push({ id: uid('b'), title, categoryId: catId });
    inp.value = '';
    saveDB(true);
    renderSideLists();
  });

  document.getElementById('templateAddForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = document.getElementById('templateInput');
    const title = inp.value.trim();
    const catId = templateCatPickerWidget?.getValue() || db.categories.at(0)?.id || 'cat_other';
    if (!title) return;
    db.templates.push({ id: uid('tpl'), title, categoryId: catId });
    inp.value = '';
    saveDB(true);
    renderSideLists();
  });

  // Обновляем статистику при смене даты, если поменялся месяц
  ['prevDayBtn', 'nextDayBtn', 'todayBtn'].forEach((btnId) => {
    document.getElementById(btnId)?.addEventListener('click', renderStats);
  });
  document.getElementById('datePicker')?.addEventListener('change', renderStats);

  // Автосинхронизация при старте, возврате сети и закрытии/сворачивании вкладки
  window.addEventListener('online', () => syncWithCloud(true));
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      flushSyncOnPageExit();
    } else if (document.visibilityState === 'visible') {
    syncWithCloud(true);
    }
    });
    window.addEventListener('pagehide', flushSyncOnPageExit);
    // Первичная фоновая синхронизация при открытии приложения
    syncWithCloud(true);
    // Регистрация Service Worker для офлайн-режима PWA
    if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
    }
    document.addEventListener('DOMContentLoaded', initApp);