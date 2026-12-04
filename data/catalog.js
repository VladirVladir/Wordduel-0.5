// WordDuel Catalog: Sprites, Characters, Enemies, Backgrounds, Frames & Shop
const CHAR_SPRITE_URIS = {
  'boy': 'assets/sprites/boy.png',
  'girl': 'assets/sprites/girl.png',
  'santa': 'assets/sprites/santa.png',
  'barbarian': 'assets/sprites/barbarian.png',
  'druid': 'assets/sprites/druid.png',
  'warrior': 'assets/sprites/warrior.png',
  'snowmaiden': 'assets/sprites/snowmaiden.png',
  'grinch': 'assets/sprites/grinch.png',
  'sorceress': 'assets/sprites/sorceress.png',
  'catfolk': 'assets/sprites/catfolk.png'
};

// --- Word Rarity Config (Bronze / Silver / Gold) ---
const RARITY_META = {
  bronze: { label: 'Бронза', icon: '🥉', xp: 5, weight: 55, borderStyle: 'border: 2px solid rgba(205, 127, 50, 0.85);', badgeCls: 'bg-amber-900/55 text-amber-300 border border-amber-500/40' },
  silver: { label: 'Серебро', icon: '🥈', xp: 10, weight: 30, borderStyle: 'border: 2px solid rgba(226, 232, 240, 0.85);', badgeCls: 'bg-slate-600/55 text-slate-100 border border-slate-300/40' },
  gold:   { label: 'Золото', icon: '🥇', xp: 18, weight: 15, borderStyle: 'border: 2px solid rgba(250, 204, 21, 0.95);', badgeCls: 'bg-yellow-700/55 text-yellow-200 border border-yellow-400/50' }
};


// --- Side-Profile Illustrated Terraria-Style Sprites (64x64, facing right) ---
function buildSideProfileCharacter(cfg) {
  return `
    <!-- Ground shadow -->
    <ellipse cx="32" cy="59" rx="13" ry="3" fill="rgba(0,0,0,0.32)"/>
    <!-- Back hair / ponytail / tail -->
    ${cfg.backLayer || ''}
    <!-- Back arm -->
    <path d="M35 31 L41 39 L39 42 L33 35 Z" fill="${cfg.skinShade || cfg.skin}" stroke="#0b0c14" stroke-width="1.3" stroke-linejoin="round"/>
    <!-- Back leg & boot -->
    <path d="M31 45 L33 54 L39 54 L39 58 L30 58 L28 45 Z" fill="${cfg.pantsShade || cfg.pants}" stroke="#0b0c14" stroke-width="1.3" stroke-linejoin="round"/>
    <path d="M31 53 L39 53 C41 53 41 58 39 58 L30 58 L30 53 Z" fill="${cfg.boots}" stroke="#0b0c14" stroke-width="1.3" stroke-linejoin="round"/>
    <!-- Front leg & boot -->
    <path d="M25 45 L25 54 L33 54 L33 58 L24 58 L23 45 Z" fill="${cfg.pants}" stroke="#0b0c14" stroke-width="1.3" stroke-linejoin="round"/>
    <path d="M24 53 L34 53 C36 53 36 58 34 58 L24 58 Z" fill="${cfg.boots}" stroke="#0b0c14" stroke-width="1.3" stroke-linejoin="round"/>
    <!-- Torso / Dress / Armor (3/4 side view facing right) -->
    ${cfg.dress
      ? `<path d="M24 29 L38 29 L41 52 L22 52 Z" fill="${cfg.shirt}" stroke="#0b0c14" stroke-width="1.5" stroke-linejoin="round"/>
         <path d="M29 30 L37 30 L39 51 L31 51 Z" fill="${cfg.shirtAccent}" opacity="0.45"/>`
      : `<path d="M24 29 C24 27 38 27 38 29 L39 45 L23 45 Z" fill="${cfg.shirt}" stroke="#0b0c14" stroke-width="1.5" stroke-linejoin="round"/>
         <path d="M30 29 L37 29 L38 44 L31 44 Z" fill="${cfg.shirtAccent}" opacity="0.4"/>
         <rect x="23" y="40" width="16" height="3" rx="1" fill="#1e1b18" stroke="#0b0c14" stroke-width="0.9"/>
         <rect x="33" y="40" width="3.5" height="3" rx="0.6" fill="#fbbf24"/>`
    }
    <!-- Side-profile Head (facing right) -->
    <path d="M22 14 C22 8 39 8 39 16 L40 21 L41 22.5 L39.5 23.5 L39 27 C39 29 34 29 29 29 C24 29 22 25 22 21 Z" fill="${cfg.skin}" stroke="#0b0c14" stroke-width="1.5" stroke-linejoin="round"/>
    <!-- Side eye (looking right) -->
    <rect x="33" y="18" width="3" height="4" rx="1" fill="#ffffff" stroke="#0b0c14" stroke-width="0.7"/>
    <rect x="34.5" y="18.8" width="1.6" height="2.6" rx="0.5" fill="${cfg.eye}"/>
    <circle cx="34.7" cy="19.3" r="0.5" fill="#ffffff"/>
    <!-- Subtle smile -->
    <path d="M35 25.5 Q37.5 26 39 25" stroke="#7c2d12" stroke-width="1.1" stroke-linecap="round" fill="none"/>
    <!-- Front Hair / Beard / Helmet -->
    ${cfg.frontLayer}
    <!-- Front arm (pointing slightly forward-right for holding weapons) -->
    <path d="M26 31 C24 31 23 33 24 36 L27 43 C28 44 30 43 30 41 L28 33 Z" fill="${cfg.sleeve || cfg.shirt}" stroke="#0b0c14" stroke-width="1.3" stroke-linejoin="round"/>
    <circle cx="29" cy="42.5" r="2.2" fill="${cfg.skin}" stroke="#0b0c14" stroke-width="1.1"/>
  `;
}



const AVATAR_PRESETS = [
  {
    id: 'boy',
    name: 'Парень',
    role: 'Стартовый герой',
    starter: true, reqLevel: 1, price: 0,
    art: buildSideProfileCharacter({
      skin: '#f7c89c', skinShade: '#dca477', eye: '#1e3a8a',
      shirt: '#3b82f6', shirtAccent: '#93c5fd', pants: '#1e293b', pantsShade: '#0f172a', boots: '#5c3317',
      frontLayer: `
        <path d="M20 19 C19 10 25 6 33 7 C39 7 41 11 40 15 C37 13 34 13 31 15 C29 14 27 16 26 19 C23 18 22 20 20 19 Z" fill="#7c4722" stroke="#0b0c14" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M25 9 Q32 7 37 10" stroke="#a46134" stroke-width="1.4" stroke-linecap="round" fill="none"/>
      `
    })
  },
  {
    id: 'girl',
    name: 'Девушка',
    role: 'Стартовый герой',
    starter: true, reqLevel: 1, price: 0,
    art: buildSideProfileCharacter({
      skin: '#fde0c4', skinShade: '#e5b894', eye: '#047857',
      shirt: '#f472b6', shirtAccent: '#fbcfe8', sleeve: '#f472b6', dress: true,
      pants: '#f472b6', pantsShade: '#db2777', boots: '#7c4722',
      backLayer: `
        <path d="M22 14 C16 14 14 22 16 29 C18 27 21 25 22 21 Z" fill="#b45309" stroke="#0b0c14" stroke-width="1.3" stroke-linejoin="round"/>
        <circle cx="21.5" cy="15" r="1.8" fill="#fb7185" stroke="#0b0c14" stroke-width="0.9"/>
      `,
      frontLayer: `
        <path d="M21 19 C21 9 27 7 34 7 C39 8 41 12 40 16 C37 13 33 13 29 15 C26 15 24 18 21 19 Z" fill="#c2410c" stroke="#0b0c14" stroke-width="1.4" stroke-linejoin="round"/>
      `
    })
  },
  {
    id: 'santa',
    name: 'Дед Мороз',
    role: 'Новогодний стартовый',
    starter: true, reqLevel: 1, price: 0,
    art: buildSideProfileCharacter({
      skin: '#fde0c4', skinShade: '#e5b894', eye: '#0284c7',
      shirt: '#dc2626', shirtAccent: '#f8fafc', sleeve: '#dc2626',
      pants: '#dc2626', pantsShade: '#991b1b', boots: '#1e293b',
      frontLayer: `
        <path d="M20 14 C22 5 29 4 38 7 L40 13 Z" fill="#dc2626" stroke="#0b0c14" stroke-width="1.4" stroke-linejoin="round"/>
        <circle cx="19" cy="12" r="2.6" fill="#f8fafc" stroke="#0b0c14" stroke-width="1.1"/>
        <rect x="21" y="12" width="20" height="4" rx="2" fill="#f8fafc" stroke="#0b0c14" stroke-width="1.2"/>
        <path d="M25 24 C25 32 32 36 39 32 C41 29 40 24 38 23 Z" fill="#f8fafc" stroke="#0b0c14" stroke-width="1.3" stroke-linejoin="round"/>
      `
    })
  },
  {
    id: 'snowmaiden',
    name: 'Снегурочка',
    role: 'Зимняя волшебница',
    starter: false, reqLevel: 3, price: 140,
    art: buildSideProfileCharacter({
      skin: '#ffe4e6', skinShade: '#fecdd3', eye: '#0284c7',
      shirt: '#38bdf8', shirtAccent: '#e0f2fe', sleeve: '#38bdf8', dress: true,
      pants: '#0284c7', pantsShade: '#0369a1', boots: '#f8fafc',
      backLayer: `<path d="M22 14 C16 18 16 32 19 42 L25 40 L25 16 Z" fill="#f8fafc" stroke="#0b0c14" stroke-width="1.3" stroke-linejoin="round"/>`,
      frontLayer: `
        <path d="M21 15 C22 7 30 5 38 9 L40 15 Z" fill="#38bdf8" stroke="#0b0c14" stroke-width="1.4" stroke-linejoin="round"/>
        <rect x="21" y="13" width="19" height="3.5" rx="1.5" fill="#e0f2fe" stroke="#0b0c14" stroke-width="1.1"/>
        <circle cx="34" cy="9" r="1.6" fill="#ffffff"/>
      `
    })
  },
  {
    id: 'druid',
    name: 'Друид',
    role: 'Хранитель леса',
    starter: false, reqLevel: 2, price: 110,
    art: buildSideProfileCharacter({
      skin: '#f7c89c', skinShade: '#dca477', eye: '#15803d',
      shirt: '#16a34a', shirtAccent: '#86efac', sleeve: '#16a34a', dress: true,
      pants: '#15803d', pantsShade: '#166534', boots: '#166534',
      backLayer: `<path d="M21 14 C16 20 16 34 19 44 L25 42 L25 16 Z" fill="#16a34a" stroke="#0b0c14" stroke-width="1.3" stroke-linejoin="round"/>`,
      frontLayer: `
        <path d="M21 18 C21 9 27 7 34 8 C39 8 41 12 40 15 C36 13 31 14 27 17 Z" fill="#22c55e" stroke="#0b0c14" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M22 11 Q31 7 39 11" stroke="#15803d" stroke-width="2.5" stroke-linecap="round" fill="none"/>
        <circle cx="26" cy="9.5" r="2" fill="#f43f5e" stroke="#0b0c14" stroke-width="0.8"/>
        <circle cx="34" cy="9.5" r="2" fill="#fde047" stroke="#0b0c14" stroke-width="0.8"/>
      `
    })
  },
  {
    id: 'grinch',
    name: 'Гринч',
    role: 'Похититель праздников',
    starter: false, reqLevel: 5, price: 220,
    art: buildSideProfileCharacter({
      skin: '#84cc16', skinShade: '#65a30d', eye: '#facc15',
      shirt: '#dc2626', shirtAccent: '#f8fafc', sleeve: '#dc2626',
      pants: '#65a30d', pantsShade: '#4d7c0f', boots: '#1e293b',
      frontLayer: `
        <path d="M21 14 C23 5 30 4 38 7 L40 13 Z" fill="#dc2626" stroke="#0b0c14" stroke-width="1.4" stroke-linejoin="round"/>
        <circle cx="19" cy="12" r="2.4" fill="#f8fafc" stroke="#0b0c14" stroke-width="1.1"/>
        <rect x="21" y="12" width="19" height="3.5" rx="1.5" fill="#f8fafc" stroke="#0b0c14" stroke-width="1.1"/>
        <path d="M32 16 L38 18" stroke="#1a2e05" stroke-width="1.5" stroke-linecap="round"/>
      `
    })
  },
  {
    id: 'warrior',
    name: 'Воин',
    role: 'Солнечный рыцарь',
    starter: false, reqLevel: 4, price: 180,
    art: buildSideProfileCharacter({
      skin: '#f7c89c', skinShade: '#dca477', eye: '#1e293b',
      shirt: '#475569', shirtAccent: '#94a3b8', sleeve: '#64748b',
      pants: '#334155', pantsShade: '#1e293b', boots: '#1e293b',
      frontLayer: `
        <path d="M20 19 C20 8 26 6 34 6 C39 6 41 11 41 16 L35 16 L35 20 L27 20 L27 25 L21 25 Z" fill="#64748b" stroke="#0b0c14" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M27 5 L34 5 L32 9 L26 9 Z" fill="#94a3b8" stroke="#0b0c14" stroke-width="1.1"/>
      `
    })
  },
  {
    id: 'barbarian',
    name: 'Варвар',
    role: 'Северный берсерк',
    starter: false, reqLevel: 6, price: 260,
    art: buildSideProfileCharacter({
      skin: '#f4b584', skinShade: '#d4905c', eye: '#7f1d1d',
      shirt: '#78350f', shirtAccent: '#d6d3d1', sleeve: '#f4b584',
      pants: '#57534e', pantsShade: '#44403c', boots: '#451a03',
      backLayer: `<path d="M20 12 C15 16 15 26 19 32 L24 28 Z" fill="#7c2d12" stroke="#0b0c14" stroke-width="1.3"/>`,
      frontLayer: `
        <path d="M20 19 C19 9 26 6 34 7 C39 7 41 11 40 15 C36 13 30 14 26 18 Z" fill="#9a3412" stroke="#0b0c14" stroke-width="1.4" stroke-linejoin="round"/>
        <path d="M26 25 C27 31 33 34 39 30 L38 24 Z" fill="#7c2d12" stroke="#0b0c14" stroke-width="1.2"/>
      `
    })
  },
  {
    id: 'sorceress',
    name: 'Волшебница',
    role: 'Мастер туманности',
    starter: false, reqLevel: 8, price: 320,
    art: buildSideProfileCharacter({
      skin: '#fde0c4', skinShade: '#e5b894', eye: '#7e22ce',
      shirt: '#7e22ce', shirtAccent: '#c084fc', sleeve: '#7e22ce', dress: true,
      pants: '#581c87', pantsShade: '#3b0764', boots: '#3b0764',
      backLayer: `<path d="M21 15 C16 22 17 34 20 42 L25 40 L25 16 Z" fill="#581c87" stroke="#0b0c14" stroke-width="1.3"/>`,
      frontLayer: `
        <ellipse cx="31" cy="14" rx="13" ry="3" fill="#6b21a8" stroke="#0b0c14" stroke-width="1.3"/>
        <path d="M23 13 L29 2 L38 13 Z" fill="#7e22ce" stroke="#0b0c14" stroke-width="1.3" stroke-linejoin="round"/>
        <rect x="25" y="11" width="12" height="2" fill="#fbbf24"/>
      `
    })
  },
  {
    id: 'catfolk',
    name: 'Человекокот',
    role: 'Кот-разведчик',
    starter: false, reqLevel: 10, price: 420,
    art: buildSideProfileCharacter({
      skin: '#fbbf24', skinShade: '#d97706', eye: '#10b981',
      shirt: '#0284c7', shirtAccent: '#7dd3fc', sleeve: '#0284c7',
      pants: '#78350f', pantsShade: '#451a03', boots: '#451a03',
      backLayer: `<path d="M23 43 Q11 43 13 33 Q15 29 17 34 Q16 39 24 41 Z" fill="#f59e0b" stroke="#0b0c14" stroke-width="1.3"/>`,
      frontLayer: `
        <path d="M23 12 L25 4 L31 10 Z" fill="#f59e0b" stroke="#0b0c14" stroke-width="1.3" stroke-linejoin="round"/>
        <path d="M33 11 L37 4 L39 12 Z" fill="#f59e0b" stroke="#0b0c14" stroke-width="1.3" stroke-linejoin="round"/>
        <path d="M25 10 L26 6 L29 10 Z" fill="#fda4af"/>
        <path d="M22 17 C22 10 27 8 33 8 C38 8 40 11 39 15 C35 13 28 13 22 17 Z" fill="#d97706" stroke="#0b0c14" stroke-width="1.3"/>
      `
    })
  }
];

// --- 50 Unique Enemies in Random Match Pool ---
const ENEMIES_CATALOG = [
  { id: 'enemy_thief', name: 'Вор', role: 'Хитрый карманник', color: '#475569', accent: '#f43f5e', badge: '🗡️', rarity: 'common', trophy: 'Потёртый кинжал вора' },
  { id: 'enemy_orc', name: 'Орк', role: 'Клыкастый громила', color: '#3f6212', accent: '#a3e635', badge: '🪓', rarity: 'common', trophy: 'Клык вождя орков' },
  { id: 'enemy_boss', name: 'Злой начальник', role: 'Повелитель дедлайнов', color: '#1e293b', accent: '#ef4444', badge: '💼', rarity: 'common', trophy: 'Золотой степлер дедлайна' },
  { id: 'enemy_scientist', name: 'Безумный учёный', role: 'Гений хаоса', color: '#0284c7', accent: '#38bdf8', badge: '⚗️', rarity: 'common', trophy: 'Колба синего мутагена' },
  { id: 'enemy_alien', name: 'Пришелец', role: 'Гость с орбиты', color: '#4c1d95', accent: '#a78bfa', badge: '🛸', rarity: 'common', trophy: 'Обломок летающей тарелки' },
  { id: 'enemy_halfdragon', name: 'Полудракон', role: 'Огнедышащий воин', color: '#991b1b', accent: '#fb923c', badge: '🐉', rarity: 'rare', trophy: 'Огненная чешуя дракона' },
  { id: 'enemy_werewolf', name: 'Оборотень', role: 'Волк полнолуния', color: '#57534e', accent: '#fde047', badge: '🐺', rarity: 'common', trophy: 'Серебряный коготь луны' },
  { id: 'enemy_vampire', name: 'Вампир', role: 'Граф ночи', color: '#581c87', accent: '#f43f5e', badge: '🧛', rarity: 'rare', trophy: 'Рубиновый кубок графа' },
  { id: 'enemy_xmas_gremlin', name: 'Рождественский гремлин', role: 'Вредитель гирлянд', color: '#15803d', accent: '#ef4444', badge: '🎄', rarity: 'common', trophy: 'Запутанная гирлянда гремлина' },
  { id: 'enemy_snow_golem', name: 'Снежный голем', role: 'Страж сугробов', color: '#0369a1', accent: '#bae6fd', badge: '⛄', rarity: 'common', trophy: 'Вечная морковка голема' },
  { id: 'enemy_necromancer', name: 'Тёмный некромант', role: 'Магистр теней', color: '#312e81', accent: '#34d399', badge: '💀', rarity: 'rare', trophy: 'Филактерия некроманта' },
  { id: 'enemy_ghost_pirate', name: 'Пират-призрак', role: 'Капитан тумана', color: '#115e59', accent: '#5eead4', badge: '🏴‍☠️', rarity: 'rare', trophy: 'Призрачный компас капитана' },
  { id: 'enemy_mech_goblin', name: 'Механический гоблин', role: 'Паровой изобретатель', color: '#92400e', accent: '#fbbf24', badge: '⚙️', rarity: 'common', trophy: 'Паровая шестерёнка гоблина' },
  { id: 'enemy_cyber_samurai', name: 'Кибер-самурай', role: 'Клинок неона', color: '#831843', accent: '#f472b6', badge: '⚡', rarity: 'rare', trophy: 'Неоновая цуба катаны' },
  { id: 'enemy_ice_lich', name: 'Ледяной лич', role: 'Владыка вечной зимы', color: '#1e3a8a', accent: '#7dd3fc', badge: '❄️', rarity: 'rare', trophy: 'Осколок ледяного скипетра' },
  { id: 'enemy_bigdaddy', name: 'Большой Папочка', role: 'Защитник Восторга (BioShock)', color: '#78350f', accent: '#fbbf24', badge: '🤿', rarity: 'legendary', trophy: 'Бур Большого Папочки' },
  { id: 'enemy_babayaga', name: 'Баба Яга', role: 'Хозяйка избушки на курьих ножках', color: '#3f6212', accent: '#f43f5e', badge: '🧹', rarity: 'legendary', trophy: 'Миниатюрная ступа и метла' },
  { id: 'enemy_voldemort', name: 'Волан-де-Морт', role: 'Тёмный Лорд змееуст', color: '#14532d', accent: '#4ade80', badge: '🐍', rarity: 'legendary', trophy: 'Тисовая палочка Лорда' },
  { id: 'enemy_vader', name: 'Дарт Вейдер', role: 'Владыка ситхов', color: '#0f172a', accent: '#ef4444', badge: '🖤', rarity: 'legendary', trophy: 'Красный кайбер-кристалл' },
  { id: 'enemy_krampus', name: 'Крампус', role: 'Дух зимних испытаний', color: '#7f1d1d', accent: '#fbbf24', badge: '👹', rarity: 'rare', trophy: 'Колокольчик Крампуса' },
  { id: 'enemy_golem', name: 'Обсидиановый голем', role: 'Каменный титан глубин', color: '#312e81', accent: '#c084fc', badge: '🪨', rarity: 'common', trophy: 'Полированный обсидиан' },
  { id: 'enemy_banshee', name: 'Банши', role: 'Вестница туманных холмов', color: '#1e3a8a', accent: '#bae6fd', badge: '👻', rarity: 'common', trophy: 'Эхо серебряного гребня' },
  { id: 'enemy_sphinx', name: 'Древний Сфинкс', role: 'Хранитель великих загадок', color: '#92400e', accent: '#fde047', badge: '🦁', rarity: 'legendary', trophy: 'Золотая загадка Сфинкса' },
  { id: 'enemy_cthulhu', name: 'Ктулху', role: 'Владыка бездны Р’льех', color: '#064e3b', accent: '#2dd4bf', badge: '🐙', rarity: 'legendary', trophy: 'Нефритовый идол бездны' },
  { id: 'enemy_lichking', name: 'Король-лич', role: 'Повелитель ледяного трона', color: '#1e293b', accent: '#38bdf8', badge: '👑', rarity: 'legendary', trophy: 'Корона Ледяного Трона' },
  { id: 'enemy_medusa', name: 'Медуза Горгона', role: 'Владелица каменного взгляда', color: '#166534', accent: '#bef264', badge: '🐍', rarity: 'rare', trophy: 'Зеркальный щит Персея' },
  { id: 'enemy_minotaur', name: 'Минотавр', role: 'Страж Критского лабиринта', color: '#7c2d12', accent: '#fdba74', badge: '🐂', rarity: 'rare', trophy: 'Клубок нити Ариадны' },
  { id: 'enemy_anubis', name: 'Анубис', role: 'Хранитель весов истины', color: '#1e1b4b', accent: '#fbbf24', badge: '🐺', rarity: 'rare', trophy: 'Перо Маат и весы' },
  { id: 'enemy_valkyrie', name: 'Тёмная Валькирия', role: 'Крылатая воительница неба', color: '#334155', accent: '#e2e8f0', badge: '🪽', rarity: 'rare', trophy: 'Серебряное перо валькирии' },
  { id: 'enemy_djinn', name: 'Ифрит-джинн', role: 'Дух пустынной бури', color: '#9a3412', accent: '#fde047', badge: '🪔', rarity: 'rare', trophy: 'Латунная лампа джинна' },
  { id: 'enemy_kraken', name: 'Кракен', role: 'Гроза семи морей', color: '#0f766e', accent: '#99f6e4', badge: '🦑', rarity: 'rare', trophy: 'Жемчужина морской пучины' },
  { id: 'enemy_cyclops', name: 'Циклоп', role: 'Одноглазый кузнец гор', color: '#57534e', accent: '#f97316', badge: '👁️', rarity: 'common', trophy: 'Молот горного циклопа' },
  { id: 'enemy_harpy', name: 'Гарпия', role: 'Похитительница ветров', color: '#6b21a8', accent: '#f0abfc', badge: '🦅', rarity: 'common', trophy: 'Перо штормового ветра' },
  { id: 'enemy_wendigo', name: 'Вендиго', role: 'Дух заснеженной чащи', color: '#365314', accent: '#d9f99d', badge: '🦌', rarity: 'common', trophy: 'Ледяной рог вендиго' },
  { id: 'enemy_joker', name: 'Безумный Шулер', role: 'Мастер краплёных карт', color: '#881337', accent: '#fda4af', badge: '🃏', rarity: 'common', trophy: 'Золотой туз шулера' },
  { id: 'enemy_clockwork', name: 'Часовой Автоматон', role: 'Страж старой башни', color: '#713f12', accent: '#fde047', badge: '🕰️', rarity: 'common', trophy: 'Маятник вечных часов' },
  { id: 'enemy_mummy', name: 'Фараон-Мумия', role: 'Пробуждённый правитель песков', color: '#854d0e', accent: '#fef08a', badge: '🏺', rarity: 'rare', trophy: 'Золотой скарабей фараона' },
  { id: 'enemy_banshee_knight', name: 'Призрачный Паладин', role: 'Рыцарь забытого ордена', color: '#1e3a8a', accent: '#93c5fd', badge: '🛡️', rarity: 'common', trophy: 'Сломанный герб ордена' },
  { id: 'enemy_alchemist', name: 'Тёмный Алхимик', role: 'Искатель философского камня', color: '#4c1d95', accent: '#c084fc', badge: '🧪', rarity: 'rare', trophy: 'Осколок философского камня' },
  { id: 'enemy_oni', name: 'Демон Они', role: 'Рогатый страж ворот', color: '#991b1b', accent: '#fca5a5', badge: '👺', rarity: 'common', trophy: 'Лаковая маска Они' },
  { id: 'enemy_kitsune', name: 'Девятихвостая Кицунэ', role: 'Лиса-оборотень иллюзий', color: '#c2410c', accent: '#fed7aa', badge: '🦊', rarity: 'rare', trophy: 'Огненный фонарик кицунэ' },
  { id: 'enemy_troll', name: 'Мостовой Тролль', role: 'Любитель каверзных загадок', color: '#3f6212', accent: '#bef264', badge: '🌉', rarity: 'common', trophy: 'Ключ от каменного моста' },
  { id: 'enemy_gargoyle', name: 'Ночная Гаргулья', role: 'Каменный страж собора', color: '#334155', accent: '#94a3b8', badge: '🦇', rarity: 'common', trophy: 'Крылатый медальон крыши' },
  { id: 'enemy_hydra', name: 'Лернейская Гидра', role: 'Многоголовый змей болот', color: '#065f46', accent: '#6ee7b7', badge: '🐲', rarity: 'rare', trophy: 'Ядовитый зуб гидры' },
  { id: 'enemy_phantom', name: 'Призрак Оперы', role: 'Маэстро подземных лож', color: '#18181b', accent: '#e4e4e7', badge: '🎭', rarity: 'rare', trophy: 'Белая полумаска оперы' },
  { id: 'enemy_basilisk', name: 'Василиск', role: 'Царь ползучих подземелий', color: '#14532d', accent: '#fde047', badge: '🦎', rarity: 'rare', trophy: 'Коронованный гребень змея' },
  { id: 'enemy_dullahan', name: 'Всадник без головы', role: 'Ночной гонец дорог', color: '#312e81', accent: '#f97316', badge: '🎃', rarity: 'rare', trophy: 'Тыквенный фонарь всадника' },
  { id: 'enemy_siren', name: 'Морская Сирена', role: 'Певица коралловых рифов', color: '#0369a1', accent: '#5eead4', badge: '🧜‍♀️', rarity: 'rare', trophy: 'Раковина морской песни' },
  { id: 'enemy_inquisitor', name: 'Теневой Инквизитор', role: 'Судья запретных книг', color: '#450a0a', accent: '#fca5a5', badge: '📜', rarity: 'rare', trophy: 'Сургучная печать архива' },
  { id: 'enemy_chronomancer', name: 'Хрономант', role: 'Повелитель песков времени', color: '#1e1b4b', accent: '#38bdf8', badge: '⏳', rarity: 'legendary', trophy: 'Песочные часы вечности' }
];

const ENEMY_RARITY_META = {
  common:    { label: 'Обычный', weight: 65, cls: 'text-sky-200' },
  rare:      { label: '💎 Редкий', weight: 25, cls: 'text-violet-300' },
  legendary: { label: '🌟 Культовый', weight: 10, cls: 'text-amber-300' }
};


// --- Character Backgrounds & Frames ---
const CHAR_BACKGROUNDS = [
  { id: 'bg_default', name: 'Небесный стандарт', desc: 'Лёгкий воздушный фон', price: 0, reqLevel: 1, icon: '☁️', css: 'background: linear-gradient(180deg, rgba(56,189,248,0.45), rgba(30,58,138,0.65));' },
  { id: 'bg_forest', name: 'Изумрудный лес', desc: 'Лесная поляна хранителей', price: 100, reqLevel: 2, icon: '🌲', css: 'background: linear-gradient(180deg, #15803d, #064e3b);' },
  { id: 'bg_aurora', name: 'Северное сияние', event: 'newyear', desc: 'Праздничное зимнее сияние', price: 125, reqLevel: 2, icon: '🌌', css: 'background: linear-gradient(135deg, #0d9488, #3b82f6, #7e22ce);' },
  { id: 'bg_snowfall', name: 'Зимний снегопад', event: 'newyear', desc: 'Морозное небо и снежный покров', price: 170, reqLevel: 4, icon: '❄️', css: 'background: radial-gradient(circle at top, #bae6fd, #0284c7 65%, #0f172a);' },
  { id: 'bg_sunset', name: 'Огненный закат', desc: 'Тёплое закатное небо', price: 145, reqLevel: 3, icon: '🌅', css: 'background: linear-gradient(180deg, #f97316, #be123c, #4c1d95);' },
  { id: 'bg_cosmos', name: 'Туманность космоса', desc: 'Глубокий звёздный космос', price: 210, reqLevel: 5, icon: '🪐', css: 'background: radial-gradient(circle at 30% 30%, #9333ea, #1e1b4b 70%, #090d1c);' },
  { id: 'bg_dungeon', name: 'Каменный замок', desc: 'Сумеречные стены крепости', price: 260, reqLevel: 7, icon: '🏰', css: 'background: linear-gradient(180deg, #475569, #1e293b);' },
  { id: 'bg_volcano', name: 'Лавовая кузница', desc: 'Огненное сияние драконов', price: 340, reqLevel: 9, icon: '🌋', css: 'background: linear-gradient(180deg, #7f1d1d, #ea580c, #451a03);' }
];

const CHAR_FRAMES = [
  { id: 'frame_default', name: 'Обычная рамка', desc: 'Полупрозрачная стеклянная рамка', price: 0, reqLevel: 1, icon: '⬜', css: 'border: 2px solid rgba(255,255,255,0.28); box-shadow: none;' },
  { id: 'frame_wood', name: 'Дубовая рамка', desc: 'Тёплая резная оправа', price: 100, reqLevel: 2, icon: '🪵', css: 'border: 3px solid #92400e; box-shadow: inset 0 0 8px rgba(251,191,36,0.3);' },
  { id: 'frame_ice', name: 'Ледяная рамка', event: 'newyear', desc: 'Прозрачная хрустальная кромка', price: 130, reqLevel: 2, icon: '🧊', css: 'border: 3px solid #7dd3fc; box-shadow: 0 0 12px rgba(56,189,248,0.6), inset 0 0 8px rgba(255,255,255,0.5);' },
  { id: 'frame_garland', name: 'Праздничная рамка', event: 'newyear', desc: 'Новогодняя золотая оправа с огоньками', price: 210, reqLevel: 5, icon: '🎄', css: 'border: 3px solid #22c55e; box-shadow: 0 0 12px rgba(250,204,21,0.65), inset 0 0 8px rgba(244,63,94,0.45);' },
  { id: 'frame_bronze', name: 'Бронзовая рамка', desc: 'Благородный бронзовый контур', price: 150, reqLevel: 3, icon: '🥉', css: 'border: 3px solid #d97706; box-shadow: 0 0 10px rgba(217,119,6,0.45);' },
  { id: 'frame_silver', name: 'Серебряная рамка', desc: 'Сияющая стальная оправа', price: 250, reqLevel: 6, icon: '🥈', css: 'border: 3px solid #e2e8f0; box-shadow: 0 0 12px rgba(226,232,240,0.55);' },
  { id: 'frame_neon', name: 'Неоновая рамка', desc: 'Яркое кибер-свечение', price: 330, reqLevel: 8, icon: '⚡', css: 'border: 3px solid #e879f9; box-shadow: 0 0 14px rgba(232,121,249,0.7), inset 0 0 8px rgba(56,189,248,0.5);' },
  { id: 'frame_gold', name: 'Золотая рамка', desc: 'Королевская золотая оправа', price: 390, reqLevel: 9, icon: '👑', css: 'border: 3px solid #fbbf24; box-shadow: 0 0 14px rgba(251,191,36,0.75), inset 0 0 8px rgba(254,240,138,0.5);' },
  { id: 'frame_sakura', name: 'Рамка сакуры', desc: 'Нежное розовое цветение', price: 180, reqLevel: 4, icon: '🌸', css: 'border: 3px solid #f472b6; box-shadow: 0 0 12px rgba(244,114,182,0.65), inset 0 0 8px rgba(251,207,232,0.5);' },
  { id: 'frame_emerald', name: 'Изумрудная руна', desc: 'Сияние лесной магии', price: 220, reqLevel: 5, icon: '💚', css: 'border: 3px solid #34d399; box-shadow: 0 0 12px rgba(52,211,153,0.65), inset 0 0 8px rgba(167,243,208,0.4);' },
  { id: 'frame_fire', name: 'Пламенная оправа', desc: 'Огненный вихрь вокруг героя', price: 290, reqLevel: 7, icon: '🔥', css: 'border: 3px solid #f97316; box-shadow: 0 0 14px rgba(249,115,22,0.75), inset 0 0 8px rgba(253,224,71,0.5);' },
  { id: 'frame_void', name: 'Рамка бездны', desc: 'Тёмно-фиолетовая аура тайн', price: 360, reqLevel: 9, icon: '🕳️', css: 'border: 3px solid #a855f7; box-shadow: 0 0 14px rgba(168,85,247,0.75), inset 0 0 10px rgba(15,23,42,0.85);' },
  { id: 'frame_rainbow', name: 'Радужная призма', desc: 'Переливающийся свет легенд', price: 450, reqLevel: 10, icon: '🌈', css: 'border: 3px solid #38bdf8; box-shadow: 0 0 14px rgba(236,72,153,0.65), 0 0 22px rgba(56,189,248,0.55);' }
];


// --- Shop Catalog: Themes, Soundtrack, Characters, Backgrounds, Frames, Enemies ---
const SHOP_CATALOG = [
  // Themes & Soundtrack
  { id: 'theme_newyear', category: 'theme', event: 'newyear', name: 'Новогоднее меню', desc: 'Бесплатное зимнее оформление меню и гирлянды', price: 0, reqLevel: 1, icon: '🎄', themeClass: 'theme-newyear' },
  // 10 Themed Soundtracks
  { id: 'sound_newyear', category: 'sound', event: 'newyear', name: 'Мелодия: Новогодняя', desc: 'Бесплатная праздничная мелодия для битв', price: 0, reqLevel: 1, icon: '🎄' },
  { id: 'sound_arcade', category: 'sound', name: 'Мелодия: Ретро-аркада', desc: 'Бодрый синтвейв 80-х в духе ретро', price: 110, reqLevel: 2, icon: '🕹️' },
  { id: 'sound_tavern', category: 'sound', name: 'Мелодия: Таверна', desc: 'Уютный средневековый лютневый мотив', price: 120, reqLevel: 2, icon: '🍺' },
  { id: 'sound_sakura', category: 'sound', name: 'Мелодия: Сад сакуры', desc: 'Восточная пентатоника под лепестками', price: 145, reqLevel: 3, icon: '🌸' },
  { id: 'sound_pirate', category: 'sound', name: 'Мелодия: Пиратская бухта', desc: 'Задорный морской ритм приключений', price: 170, reqLevel: 4, icon: '🏴‍☠️' },
  { id: 'sound_cyber', category: 'sound', name: 'Мелодия: Кибер-неон', desc: 'Пульсирующий футуристичный бас', price: 200, reqLevel: 5, icon: '⚡' },
  { id: 'sound_cosmos', category: 'sound', name: 'Мелодия: Космос', desc: 'Атмосферный звёздный синт', price: 230, reqLevel: 6, icon: '🪐' },
  { id: 'sound_dungeon', category: 'sound', name: 'Мелодия: Подземелье', desc: 'Таинственная музыка древних руин', price: 260, reqLevel: 7, icon: '🕯️' },
  { id: 'sound_boss', category: 'sound', name: 'Мелодия: Битва с боссом', desc: 'Напряжённый эпичный ритм дуэли', price: 300, reqLevel: 8, icon: '🔥' },
  { id: 'sound_royal', category: 'sound', name: 'Мелодия: Королевский марш', desc: 'Торжественный фанфарный саундтрек', price: 350, reqLevel: 9, icon: '👑' },

  // 3 Hit Animation Effects
  { id: 'hitfx_confetti', category: 'hitfx', event: 'newyear', name: 'Удар: Новогоднее конфетти', desc: 'Разноцветное конфетти при каждом верном мэтче', price: 130, reqLevel: 2, icon: '🎉' },
  { id: 'hitfx_explosion', category: 'hitfx', name: 'Удар: Взрыв', desc: 'Яркий пиротехнический взрыв искр при попадании', price: 220, reqLevel: 5, icon: '💥' },
  { id: 'hitfx_lightning', category: 'hitfx', name: 'Удар: Небесная молния', desc: 'Разряд молнии с голубыми искрами', price: 320, reqLevel: 8, icon: '⚡' },

  // 2 Purchasable Combo Announcers
  { id: 'ann_newyear', category: 'announcer', event: 'newyear', name: 'Анонсер: Новогодний', desc: 'Праздничные баннеры комбо со снежинками', price: 160, reqLevel: 3, icon: '🎅' },
  { id: 'ann_sakura', category: 'announcer', name: 'Анонсер: Лепестки сакуры', desc: 'Изящные баннеры комбо с японской сакурой', price: 240, reqLevel: 6, icon: '🌸' },
  { id: 'theme_bronze', category: 'theme', name: 'Бронзовое меню', desc: 'Тёплая бронзовая отделка меню и карточек', price: 180, reqLevel: 3, icon: '🥉', themeClass: 'theme-bronze' },
  { id: 'theme_silver', category: 'theme', name: 'Серебряное меню', desc: 'Серебряный стиль меню и карточек', price: 280, reqLevel: 6, icon: '🥈', themeClass: 'theme-silver' },
  { id: 'theme_gold', category: 'theme', name: 'Золотое меню', desc: 'Королевское золотое оформление меню и карточек', price: 390, reqLevel: 9, icon: '🥇', themeClass: 'theme-gold' },

  // All Purchasable Characters
  ...AVATAR_PRESETS.filter((p) => !p.starter).map((p) => ({
    id: 'char_' + p.id,
    category: 'character',
    event: (p.id === 'snowmaiden' || p.id === 'grinch') ? 'newyear' : undefined,
    name: `Герой: ${p.name}`,
    desc: p.role,
    price: p.price,
    reqLevel: p.reqLevel,
    charId: p.id,
    icon: '🧙'
  })),

  // Purchasable Backgrounds
  ...CHAR_BACKGROUNDS.filter((b) => b.price > 0).map((b) => ({
    id: b.id,
    category: 'bg',
    event: b.event,
    name: `Фон: ${b.name}`,
    desc: b.desc,
    price: b.price,
    reqLevel: b.reqLevel,
    icon: b.icon,
    bgCss: b.css
  })),

  // Purchasable Frames
  ...CHAR_FRAMES.filter((f) => f.price > 0).map((f) => ({
    id: f.id,
    category: 'frame',
    event: f.event,
    name: `Рамка: ${f.name}`,
    desc: f.desc,
    price: f.price,
    reqLevel: f.reqLevel,
    icon: f.icon,
    frameCss: f.css
  }))
];

