// ─── Kategoriler ─────────────────────────────────────────────────────────────
export const CATEGORIES = [
  { id: 'emoji',  label: 'Avatarlar',    icon: '👤' },
  { id: 'color',  label: 'Kart Rengi',   icon: '🎨' },
  { id: 'frame',  label: 'Çerçeve',      icon: '🖼️' },
  { id: 'title',  label: 'Unvan',        icon: '🏅' },
  { id: 'effect', label: 'Efekt',        icon: '✨' },
];

// ─── Mağaza Eşyaları ─────────────────────────────────────────────────────────
export const SHOP_ITEMS = {
  // Avatarlar
  emoji: [
    { id: 'emoji_sword',   name: 'Demir Savaşçı',   type: 'emoji', value: '⚔️',  price: 0,    icon: '⚔️',  desc: 'Başlangıç avatarı — ücretsiz!' },
    { id: 'emoji_lion',    name: 'Aslan Ruhu',       type: 'emoji', value: '🦁',  price: 150,  icon: '🦁',  desc: 'Aslan cesareti ile mücadele et.' },
    { id: 'emoji_pirate',  name: 'Deniz Kurdu',      type: 'emoji', value: '🏴‍☠️', price: 250,  icon: '🏴‍☠️', desc: 'Denizlerin efsanevi kaptanı.' },
    { id: 'emoji_ghost',   name: 'Ruhani Varlık',    type: 'emoji', value: '👻',  price: 300,  icon: '👻',  desc: 'Görünmez, hissedilemez.' },
    { id: 'emoji_robot',   name: 'Siber Mekanik',    type: 'emoji', value: '🤖',  price: 450,  icon: '🤖',  desc: 'Yapay zeka ile güçlendirilmiş.' },
    { id: 'emoji_dragon',  name: 'Ejderha Ateşi',    type: 'emoji', value: '🐲',  price: 500,  icon: '🐲',  desc: 'Efsanevi ejderha gücü.' },
    { id: 'emoji_ninja',   name: 'Gölge Ninja',      type: 'emoji', value: '🥷',  price: 600,  icon: '🥷',  desc: 'Sessizce hareket eder.' },
    { id: 'emoji_angel',   name: 'Gökyüzü Meleği',   type: 'emoji', value: '👼',  price: 700,  icon: '👼',  desc: 'Işığın koruyucusu.' },
    { id: 'emoji_vampire', name: 'Kan Lordu',         type: 'emoji', value: '🧛',  price: 800,  icon: '🧛',  desc: 'Karanlığın efendisi.' },
    { id: 'emoji_wizard',  name: 'Yüce Büyücü',      type: 'emoji', value: '🧙',  price: 900,  icon: '🧙',  desc: 'Büyünün ustası.' },
    { id: 'emoji_phoenix', name: 'Anka Kuşu',         type: 'emoji', value: '🦅',  price: 1100, icon: '🦅',  desc: 'Küllerden yeniden doğar.' },
    { id: 'emoji_alien',   name: 'Galaksi Varlığı',  type: 'emoji', value: '👽',  price: 1300, icon: '👽',  desc: 'Uzayın derinliklerinden geldi.' },
    { id: 'emoji_demon',   name: 'Kızıl Iblis',      type: 'emoji', value: '😈',  price: 1500, icon: '😈',  desc: 'Cehennemin efendisi.' },
    { id: 'emoji_skull',   name: 'Ölüm Efendisi',    type: 'emoji', value: '💀',  price: 2000, icon: '💀',  desc: 'Hiçbir şey onu durduramaz.' },
  ],

  // Kart Renkleri
  color: [
    { id: 'color_midnight', name: 'Gece Yarısı',      type: 'color', value: '#1E293B', price: 200,  icon: '🌑',  desc: 'Karanlığın huzuru.' },
    { id: 'color_gold',     name: 'Altın Çağ',        type: 'color', value: '#B8960C', price: 300,  icon: '🌟',  desc: 'Zafer ve refah rengi.' },
    { id: 'color_royal',    name: 'Kraliyet Moru',    type: 'color', value: '#6B21A8', price: 400,  icon: '👑',  desc: 'Asaletin rengi.' },
    { id: 'color_emerald',  name: 'Zümrüt Orman',     type: 'color', value: '#065F46', price: 450,  icon: '🌿',  desc: 'Doğanın derinliği.' },
    { id: 'color_ruby',     name: 'Yakut Alevi',      type: 'color', value: '#9B1C1C', price: 500,  icon: '💎',  desc: 'Tutku ve güç.' },
    { id: 'color_ocean',    name: 'Derin Okyanus',    type: 'color', value: '#1E3A5F', price: 550,  icon: '🌊',  desc: 'Sonsuz derinlik.' },
    { id: 'color_sunset',   name: 'Gün Batımı',       type: 'color', value: '#C2410C', price: 600,  icon: '🌅',  desc: 'Turuncu alev.' },
    { id: 'color_pink',     name: 'Neon Pembe',       type: 'color', value: '#9D174D', price: 650,  icon: '💗',  desc: 'Canlı ve parlak.' },
    { id: 'color_cosmic',   name: 'Kozmik Mor',       type: 'color', value: '#3B0764', price: 750,  icon: '🔮',  desc: 'Evrenin sırrı.' },
    { id: 'color_lava',     name: 'Lav Çukuru',       type: 'color', value: '#7C2D12', price: 800,  icon: '🌋',  desc: 'Yanardağın ateşi.' },
    { id: 'color_ice',      name: 'Buz Sarayı',       type: 'color', value: '#0C4A6E', price: 900,  icon: '❄️',  desc: 'Dondurucu soğuk.' },
    { id: 'color_shadow',   name: 'Karanlık Gölge',   type: 'color', value: '#0F0F0F', price: 1200, icon: '🖤',  desc: 'Mutlak karanlık.' },
  ],

  // Çerçeveler
  frame: [
    { id: 'frame_silver',   name: 'Gümüş Hâle',       type: 'frame', value: '#94A3B8', price: 300,  icon: '⚪',  desc: 'Zarif gümüş parıltı.' },
    { id: 'frame_gold',     name: 'Altın Hüzme',      type: 'frame', value: '#F59E0B', price: 500,  icon: '🌟',  desc: 'Kudretin altın ışığı.' },
    { id: 'frame_green',    name: 'Orman Muhafızı',   type: 'frame', value: '#059669', price: 600,  icon: '🌿',  desc: 'Doğanın kolları.' },
    { id: 'frame_red',      name: 'Kızıl Alev',       type: 'frame', value: '#EF4444', price: 650,  icon: '🔥',  desc: 'Alevlerin sarışı.' },
    { id: 'frame_blue',     name: 'Mavi Buz',         type: 'frame', value: '#3B82F6', price: 700,  icon: '💠',  desc: 'Buzun kristal mavisi.' },
    { id: 'frame_purple',   name: 'Neon Işık',        type: 'frame', value: '#A855F7', price: 800,  icon: '✨',  desc: 'Büyünün ışığı.' },
    { id: 'frame_orange',   name: 'Şafak Işığı',      type: 'frame', value: '#F97316', price: 900,  icon: '🌄',  desc: 'Şafağın turuncu ışığı.' },
    { id: 'frame_pink',     name: 'Pembe Sis',        type: 'frame', value: '#EC4899', price: 950,  icon: '🌸',  desc: 'Pembenin büyüsü.' },
    { id: 'frame_cyan',     name: 'Buz Kristali',     type: 'frame', value: '#06B6D4', price: 1000, icon: '❄️',  desc: 'Parlak cyan ışığı.' },
    { id: 'frame_void',     name: 'Boşluk Kapısı',   type: 'frame', value: '#4338CA', price: 1200, icon: '🌌',  desc: 'Karanlık evrenin kapısı.' },
    { id: 'frame_rainbow',  name: 'Gökkuşağı',        type: 'frame', value: '#FF6B6B', price: 1500, icon: '🌈',  desc: 'Tüm renklerin birliği.' },
    { id: 'frame_diamond',  name: 'Elmas Kalkan',     type: 'frame', value: '#67E8F9', price: 2000, icon: '💎',  desc: 'Efsanevi elmas parıltısı.' },
  ],

  // Unvanlar
  title: [
    { id: 'title_shadow',   name: 'Gölgenin Efendisi', type: 'title', value: 'Gölgenin Efendisi', price: 400,  icon: '🖤', desc: 'Karanlıkta bile güçlü.' },
    { id: 'title_flame',    name: 'Alevlerin Efendisi',type: 'title', value: 'Alevlerin Efendisi', price: 500,  icon: '🔥', desc: 'Ateşin doğasını taşıyan.' },
    { id: 'title_thunder',  name: 'Fırtına Lordu',     type: 'title', value: 'Fırtına Lordu',     price: 600,  icon: '⚡', desc: 'Şimşeğin gücünü kontrol eder.' },
    { id: 'title_iron',     name: 'Demir İrade',       type: 'title', value: 'Demir İrade',       price: 700,  icon: '💪', desc: 'Hiçbir şey onu kıramaz.' },
    { id: 'title_star',     name: 'Yıldız Avcısı',    type: 'title', value: 'Yıldız Avcısı',    price: 800,  icon: '⭐', desc: 'Gökyüzündeki en parlak yıldız.' },
    { id: 'title_dragon',   name: 'Ejderha Bindi',     type: 'title', value: 'Ejderha Bindi',    price: 1000, icon: '🐲', desc: 'Ejderha üzerinde savaşır.' },
    { id: 'title_phantom',  name: 'Hayalet Suikastçı', type: 'title', value: 'Hayalet Suikastçı',price: 1200, icon: '🥷', desc: 'Iz bırakmadan geçer.' },
    { id: 'title_cosmos',   name: 'Evren Yürüyücüsü', type: 'title', value: 'Evren Yürüyücüsü', price: 1500, icon: '🌌', desc: 'Galaksiler arası seyahat eder.' },
    { id: 'title_legend',   name: 'Efsane Ötesi',      type: 'title', value: 'Efsane Ötesi',     price: 2500, icon: '👑', desc: 'Efsanelerin bile konuştuğu isim.' },
  ],

  // Efektler
  effect: [
    { id: 'effect_glow',    name: 'Parıltı Efekti',   type: 'effect', value: 'glow',    price: 500,  icon: '💫', desc: 'Avatarın etrafında büyülü parıltı.' },
    { id: 'effect_fire',    name: 'Ateş Halkası',     type: 'effect', value: 'fire',    price: 700,  icon: '🔥', desc: 'Avatarın etrafında alevler.' },
    { id: 'effect_ice',     name: 'Buz Aura',         type: 'effect', value: 'ice',     price: 900,  icon: '❄️', desc: 'Dondurucu buz aurası.' },
    { id: 'effect_thunder', name: 'Şimşek Aurası',    type: 'effect', value: 'thunder', price: 1100, icon: '⚡', desc: 'Elektrik yüklü etki.' },
    { id: 'effect_galaxy',  name: 'Galaksi Aura',     type: 'effect', value: 'galaxy',  price: 1500, icon: '🌌', desc: 'Uzay çift sarmalı aura.' },
    { id: 'effect_rainbow', name: 'Gökkuşağı Aura',   type: 'effect', value: 'rainbow', price: 2000, icon: '🌈', desc: 'Tüm spektrumu yansıtır.' },
  ],
};

export const ALL_ITEMS = [
  ...SHOP_ITEMS.emoji,
  ...SHOP_ITEMS.color,
  ...SHOP_ITEMS.frame,
  ...SHOP_ITEMS.title,
  ...SHOP_ITEMS.effect,
];

// Fotoğraf/GIF yükleme özelliğinin XP fiyatı
export const CUSTOM_AVATAR_PRICE = 1000;
