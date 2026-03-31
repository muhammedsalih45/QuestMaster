import React, { createContext, useContext, useReducer, useEffect, useState } from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// ─── Constants ─────────────────────────────────────────────────────────────
const MASTER_USERS_KEY = '@qm_users';
const ACTIVE_USR_KEY = '@qm_active';

// ─── Global Quests (Dünya Görev Tahtası) ────────────────────────────────────
export const GLOBAL_QUESTS = [
  { id: 'gq1', name: '7 Günlük Kitap Okuma', desc: 'Her gün en az 20 sayfa kitap oku.', difficulty: 'easy', diffLabel: 'Kolay', category: 'Zeka', xpReward: 500, icon: '📚', duration: 7, statReward: { intelligence: 5 } },
  { id: 'gq2', name: 'Günlük 10.000 Adım', desc: 'Bir hafta boyunca her gün 10.000 adım at.', difficulty: 'medium', diffLabel: 'Orta', category: 'Sağlık', xpReward: 800, icon: '🏃', duration: 7, statReward: { strength: 4, willpower: 2 } },
  { id: 'gq3', name: 'Meditasyon Ustası', desc: '7 gün boyunca sabah meditasyonu yap.', difficulty: 'medium', diffLabel: 'Orta', category: 'Sağlık', xpReward: 700, icon: '🧘', duration: 7, statReward: { willpower: 5 } },
  { id: 'gq4', name: 'Sosyal Bağlantı', desc: 'Bu hafta 3 farklı arkadaşınla iletişime geç.', difficulty: 'easy', diffLabel: 'Kolay', category: 'Sosyal', xpReward: 400, icon: '👥', duration: 3, statReward: { social: 4 } },
  { id: 'gq5', name: 'Verimlilik Maratonu', desc: 'Pomodoro tekniğiyle 5 gün çalış.', difficulty: 'hard', diffLabel: 'Zor', category: 'Verim', xpReward: 1200, icon: '⏱️', duration: 5, statReward: { productivity: 6, willpower: 3 } },
  { id: 'gq6', name: 'Dijital Detoks', desc: '3 gün boyunca sosyal medyadan uzak dur.', difficulty: 'hard', diffLabel: 'Zor', category: 'Sağlık', xpReward: 1000, icon: '📵', duration: 3, statReward: { willpower: 8 } },
  { id: 'gq7', name: 'Yabancı Dil Günlüğü', desc: 'Bir hafta boyunca her gün 15 dakika yabancı dil öğren.', difficulty: 'medium', diffLabel: 'Orta', category: 'Zeka', xpReward: 900, icon: '🌍', duration: 7, statReward: { intelligence: 6 } },
  { id: 'gq8', name: 'Efsane Meydan Okuma', desc: '30 günlük fitness programını tamamla.', difficulty: 'legendary', diffLabel: 'Efsanevi', category: 'Sağlık', xpReward: 5000, icon: '🏆', duration: 30, statReward: { strength: 15, willpower: 10 } },
  { id: 'gq9', name: 'Kod Ustası', desc: 'Bu hafta 3 farklı programlama alıştırması yap.', difficulty: 'medium', diffLabel: 'Orta', category: 'Zeka', xpReward: 750, icon: '💻', duration: 5, statReward: { intelligence: 5, productivity: 3 } },
  { id: 'gq10', name: 'Şükran Günlüğü', desc: '7 gün boyunca her gün 3 şükran yaz.', difficulty: 'easy', diffLabel: 'Kolay', category: 'Sosyal', xpReward: 350, icon: '📔', duration: 7, statReward: { social: 3, willpower: 2 } },
];

const initialState = {
  avatar: {
    email: '',               // Unique identifier
    name: '',                // Avatar ismi
    title: 'Acemi Maceracı',
    customTitle: null,
    level: 1,
    xp: 0,
    xpToNext: 100,
    totalXp: 0,
    hp: 100,
    maxHp: 100,
    leveledUp: false,
    stats: { strength: 10, intelligence: 10, social: 10, productivity: 10, willpower: 10 },
    inventory: [],
    equippedEmoji: '⚔️',
    customAvatarUri: null,
    equippedFrame: null,
    profileColor: null,
    equippedEffect: null,
  },
  quests: [
    { id: 'q1', name: 'Su İçme Görevi', desc: 'Güne güzel bir başlangıç.', difficulty: 'easy', diffLabel: 'Kolay', category: 'Sağlık', xpReward: 30, icon: '💧', deadline: Date.now() + 86400000 },
    { id: 'q2', name: 'Kitap Okuma', desc: 'En az 20 sayfa kitap oku.', difficulty: 'medium', diffLabel: 'Orta', category: 'Zeka', xpReward: 50, icon: '📚', deadline: Date.now() + 43200000 },
  ],
  completedQuests: [],
  activeGlobalQuests: [],
};

const DEFAULT_TITLES = ['Acemi Maceracı', 'Gezgin', 'Savaşçı', 'Şövalye', 'Büyücü', 'Bilge', 'Usta Savaşçı', 'Kahraman', 'Efsane', 'Yarı Tanrı'];
const getLevelTitle = (level) => DEFAULT_TITLES[Math.min(Math.floor((level - 1) / 2), DEFAULT_TITLES.length - 1)];
const CATEGORY_STAT = { Sağlık: 'strength', Zeka: 'intelligence', Sosyal: 'social', Verim: 'productivity' };

// Avatara bir item kuşandır
function equipItem(av, item) {
  const next = { ...av };
  switch (item.type) {
    case 'emoji':
      next.equippedEmoji = item.value || item.icon;
      next.customAvatarUri = null;
      break;
    case 'color':
      next.profileColor = item.value;
      break;
    case 'frame':
      next.equippedFrame = item.value;
      break;
    case 'title':
      next.customTitle = item.value;
      break;
    case 'effect':
      next.equippedEffect = item.value;
      break;
  }
  return next;
}

// ─── Reducer ─────────────────────────────────────────────────────────────────
function gameReducer(state, action) {
  switch (action.type) {

    case 'LOAD_STATE': {
      const saved = action.payload;
      const sa = saved.avatar || {};
      return {
        ...initialState,
        ...saved,
        avatar: {
          ...initialState.avatar,
          ...sa,
          email: sa.email || '',
          name: sa.name || '',
          totalXp: Number(sa.totalXp) || 0,
          xp: Number(sa.xp) || 0,
          level: Number(sa.level) || 1,
          xpToNext: Number(sa.xpToNext) || 100,
          hp: Number(sa.hp) || 100,
          maxHp: Number(sa.maxHp) || 100,
          inventory: Array.isArray(sa.inventory) ? sa.inventory : [],
          stats: { ...initialState.avatar.stats, ...(sa.stats || {}) },
          equippedEmoji: sa.equippedEmoji || '⚔️',
          profileColor: sa.profileColor || null,
          equippedFrame: sa.equippedFrame || null,
          equippedEffect: sa.equippedEffect || null,
          customTitle: sa.customTitle || null,
          customAvatarUri: sa.customAvatarUri || null,
        },
        quests: Array.isArray(saved.quests) ? saved.quests : initialState.quests,
        completedQuests: Array.isArray(saved.completedQuests) ? saved.completedQuests : [],
        activeGlobalQuests: Array.isArray(saved.activeGlobalQuests) ? saved.activeGlobalQuests : [],
      };
    }

    // Auth actions
    case 'SET_USER': {
      return {
        ...state,
        avatar: { ...state.avatar, email: action.payload.email, name: action.payload.name }
      };
    }
    
    case 'LOGOUT_USER': {
      return initialState;
    }

    case 'SET_AVATAR_NAME':
      return { ...state, avatar: { ...state.avatar, name: String(action.payload) } };

    case 'ADD_QUEST':
      return { ...state, quests: [{ ...action.payload, id: Date.now().toString() }, ...state.quests] };

    case 'COMPLETE_QUEST': {
      const quest = action.payload;
      const av = state.avatar;
      const earned = Number(quest.xpReward) || 0;
      const newXp = (Number(av.xp) || 0) + earned;
      const xpToNext = Number(av.xpToNext) || 100;
      const leveledUp = newXp >= xpToNext;
      const newLevel = leveledUp ? (Number(av.level) || 1) + 1 : (Number(av.level) || 1);
      const newStats = { ...av.stats };
      const statKey = CATEGORY_STAT[quest.category] || 'willpower';
      newStats[statKey] = (Number(newStats[statKey]) || 0) + 2;
      return {
        ...state,
        avatar: {
          ...av,
          xp: leveledUp ? newXp - xpToNext : newXp,
          level: newLevel,
          title: getLevelTitle(newLevel),
          xpToNext: leveledUp ? Math.floor(xpToNext * 1.5) : xpToNext,
          totalXp: (Number(av.totalXp) || 0) + earned,
          leveledUp,
          stats: newStats,
        },
        quests: state.quests.filter(q => q.id !== quest.id),
        completedQuests: [...state.completedQuests, { ...quest, completedAt: Date.now() }],
      };
    }

    case 'DELETE_QUEST':
      return { ...state, quests: state.quests.filter(q => q.id !== action.payload) };

    case 'FAIL_QUEST': {
      const quest = state.quests.find(q => q.id === action.payload);
      if (!quest) return state;
      const pen = quest.difficulty === 'hard' || quest.difficulty === 'legendary' ? 20 : 10;
      return {
        ...state,
        avatar: {
          ...state.avatar,
          hp: Math.max(0, (Number(state.avatar.hp) || 0) - pen),
          xp: Math.max(0, (Number(state.avatar.xp) || 0) - Math.floor((Number(quest.xpReward) || 0) * 0.5)),
        },
        quests: state.quests.filter(q => q.id !== action.payload),
      };
    }

    case 'CLEAR_LEVELED_UP':
      return { ...state, avatar: { ...state.avatar, leveledUp: false } };

    case 'BUY_ITEM': {
      const item = action.payload;
      if (!item || !item.id || !item.type) return state;
      const av = state.avatar;
      const inventory = Array.isArray(av.inventory) ? [...av.inventory] : [];
      const currentXp = Number(av.totalXp) || 0;
      const itemPrice = Number(item.price) || 0;
      const isOwned = inventory.includes(item.id);
      if (!isOwned) {
        if (currentXp < itemPrice) return state;
        return {
          ...state,
          avatar: equipItem({
            ...av,
            totalXp: currentXp - itemPrice,
            inventory: [...inventory, item.id],
          }, item),
        };
      }
      return { ...state, avatar: equipItem({ ...av }, item) };
    }

    case 'EQUIP_ITEM': {
      const item = action.payload;
      if (!item || !item.id) return state;
      const av = state.avatar;
      const inventory = Array.isArray(av.inventory) ? av.inventory : [];
      if (!inventory.includes(item.id)) return state;
      return { ...state, avatar: equipItem({ ...av }, item) };
    }

    case 'UNEQUIP_ITEM': {
      const item = action.payload;
      if (!item) return state;
      const av = { ...state.avatar };
      if (item.type === 'emoji') { av.equippedEmoji = '⚔️'; av.customAvatarUri = null; }
      else if (item.type === 'color') av.profileColor = null;
      else if (item.type === 'frame') av.equippedFrame = null;
      else if (item.type === 'title') av.customTitle = null;
      else if (item.type === 'effect') av.equippedEffect = null;
      return { ...state, avatar: av };
    }

    case 'BUY_CUSTOM_AVATAR': {
      const { uri, price } = action.payload;
      const av = state.avatar;
      const currentXp = Number(av.totalXp) || 0;
      const itemPrice = Number(price) || 0;
      const inventory = Array.isArray(av.inventory) ? [...av.inventory] : [];
      const alreadyHas = inventory.includes('custom_avatar');
      
      if (!alreadyHas && currentXp < itemPrice) return state;
      return {
        ...state,
        avatar: {
          ...av,
          totalXp: alreadyHas ? currentXp : currentXp - itemPrice,
          inventory: alreadyHas ? inventory : [...inventory, 'custom_avatar'],
          customAvatarUri: uri,
          equippedEmoji: '📷',
        },
      };
    }

    case 'REMOVE_CUSTOM_AVATAR': {
      const av = { ...state.avatar };
      av.customAvatarUri = null;
      av.equippedEmoji = '⚔️';
      return { ...state, avatar: av };
    }

    case 'ACCEPT_GLOBAL_QUEST': {
      const gq = action.payload;
      const alreadyActive = state.activeGlobalQuests.some(q => q.id === gq.id);
      if (alreadyActive) return state;
      // Global görevi normal görevler listesine de ekle
      const newQuest = {
        ...gq,
        id: `gq_${gq.id}_${Date.now()}`,
        deadline: Date.now() + (gq.duration || 1) * 86400000,
        isGlobal: true,
      };
      return {
        ...state,
        quests: [newQuest, ...state.quests],
        activeGlobalQuests: [...state.activeGlobalQuests, gq],
      };
    }

    case 'EXIT_GAME':
    case 'LOGOUT_USER': {
      return initialState;
    }

    default:
      return state;
  }
}

// ─── Provider & Context ───────────────────────────────────────────────────────
const GameContext = createContext(null);

export const GameProvider = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const [isReady, setIsReady] = useState(false);

  // Uygulama açılışında kimin aktif olduğuna bak
  useEffect(() => {
    const checkActiveSession = async () => {
      try {
        const activeEmail = await AsyncStorage.getItem(ACTIVE_USR_KEY);
        if (activeEmail) {
          const uStateData = await AsyncStorage.getItem(`@qm_data_${activeEmail}`);
          if (uStateData) {
            dispatch({ type: 'LOAD_STATE', payload: JSON.parse(uStateData) });
          } else {
            // Eğer session dosyası silinmişse master listeden ismini bul
            const masterUsersRaw = await AsyncStorage.getItem(MASTER_USERS_KEY);
            const masterUsers = masterUsersRaw ? JSON.parse(masterUsersRaw) : {};
            if (masterUsers[activeEmail]) {
              dispatch({ type: 'SET_USER', payload: { email: activeEmail, name: masterUsers[activeEmail].name } });
            }
          }
        }
      } catch (e) {
        console.error("Auth Load Error:", e);
      }
      setIsReady(true);
    };
    checkActiveSession();
  }, []);

  // State değiştikçe eğer aktif bir kullanıcı varsa o kişinin storage keyine kaydet
  useEffect(() => {
    if (isReady && state.avatar.email) {
      AsyncStorage.setItem(`@qm_data_${state.avatar.email}`, JSON.stringify(state)).catch(() => {});
    }
  }, [state, isReady]);

  // Deadline checker
  useEffect(() => {
    if (!isReady || !state.avatar.email) return;
    const id = setInterval(() => {
      const now = Date.now();
      let hasChange = false;
      state.quests.forEach(q => {
        if (q.deadline && now > q.deadline) {
          dispatch({ type: 'FAIL_QUEST', payload: q.id });
          hasChange = true;
        }
      });
    }, 60000);
    return () => clearInterval(id);
  }, [state.quests, isReady, state.avatar.email]);

  // ─── Kimlik Doğrulama Fonksiyonları ──────────────────────────────────────────

  const registerUser = async (email, password, name) => {
    try {
      const masterUsersRaw = await AsyncStorage.getItem(MASTER_USERS_KEY);
      const masterUsers = masterUsersRaw ? JSON.parse(masterUsersRaw) : {};
      
      const emailLower = email.toLowerCase().trim();
      
      if (masterUsers[emailLower]) {
        return { success: false, message: 'Bu e-posta adresi ile zaten bir hesap var.' };
      }
      
      // Master listeye kaydet
      masterUsers[emailLower] = { password, name };
      await AsyncStorage.setItem(MASTER_USERS_KEY, JSON.stringify(masterUsers));
      
      // Aktif kullanıcıyı ayarla
      await AsyncStorage.setItem(ACTIVE_USR_KEY, emailLower);
      
      // Temiz state başlat
      dispatch({ type: 'LOAD_STATE', payload: { ...initialState, avatar: { ...initialState.avatar, email: emailLower, name: name } } });
      
      return { success: true };
    } catch (e) {
      return { success: false, message: 'Kayıt sırasında bir hata oluştu.' };
    }
  };

  const loginUser = async (email, password) => {
    try {
      const masterUsersRaw = await AsyncStorage.getItem(MASTER_USERS_KEY);
      const masterUsers = masterUsersRaw ? JSON.parse(masterUsersRaw) : {};
      
      const emailLower = email.toLowerCase().trim();
      
      if (!masterUsers[emailLower]) {
        return { success: false, message: 'Kullanıcı bulunamadı.' };
      }
      
      if (masterUsers[emailLower].password !== password) {
        return { success: false, message: 'Hatalı şifre.' };
      }
      
      // Giriş başarılı
      await AsyncStorage.setItem(ACTIVE_USR_KEY, emailLower);
      
      // Kullanıcının verisini yükle
      const uStateData = await AsyncStorage.getItem(`@qm_data_${emailLower}`);
      if (uStateData) {
        dispatch({ type: 'LOAD_STATE', payload: JSON.parse(uStateData) });
      } else {
        // İlk defa giriyorsa fallback
        dispatch({ type: 'LOAD_STATE', payload: { ...initialState, avatar: { ...initialState.avatar, email: emailLower, name: masterUsers[emailLower].name } } });
      }
      
      return { success: true };
    } catch (e) {
      return { success: false, message: 'Giriş sırasında bir hata oluştu.' };
    }
  };

  const logoutUser = async () => {
    try {
      await AsyncStorage.removeItem(ACTIVE_USR_KEY);
      dispatch({ type: 'LOGOUT_USER' });
    } catch(e) {}
  };

  if (!isReady) return null;

  return (
    <GameContext.Provider value={{ 
      state, 
      dispatch, 
      allActiveQuests: state.quests,
      GLOBAL_QUESTS,
      auth: { registerUser, loginUser, logoutUser }
    }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);
