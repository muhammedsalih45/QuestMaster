// src/screens/HomeScreen.js
import React, { useRef, useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Animated, Alert, Modal, Dimensions, RefreshControl, Image
} from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { useGame } from '../store/gameStore';
import {
  ProgressBar, StatBadge, HPBar, DifficultyBadge,
  CategoryBadge, XPPill, Button, Card, SectionHeader
} from '../components/UI';

const { width } = Dimensions.get('window');

// ── Avatar Header ─────────────────────────────────────────────────────────────
const AvatarHeader = () => {
  const { theme, isDark } = useTheme();
  const { state } = useGame();
  const { avatar } = state;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(-20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start();
  }, []);

  const xpPercent = avatar.xp / avatar.xpToNext;

  return (
    <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
      <View style={[styles.heroCard, {
        backgroundColor: avatar.profileColor || (isDark ? '#1A0A3E' : '#F3EEFF'),
        borderColor: (avatar.profileColor || theme.primary) + '40',
        borderWidth: 1,
      }]}>
        {/* Decorative orbs */}
        <View style={[styles.orb, { backgroundColor: theme.primary + '20', top: -30, right: -30 }]} />
        <View style={[styles.orb, { backgroundColor: theme.accent + '15', bottom: -20, left: 20, width: 80, height: 80 }]} />

        <View style={styles.heroTop}>
          {/* Avatar Icon with Frame or Custom Image */}
          <View style={[
            styles.avatarCircle,
            { borderColor: avatar.equippedFrame || theme.primary, backgroundColor: theme.primary + '20' },
            avatar.equippedFrame && { borderWidth: 4, shadowColor: avatar.equippedFrame, shadowOpacity: 0.8, shadowRadius: 10, elevation: 10 }
          ]}>
            {avatar.customAvatarUri ? (
              <Image source={{ uri: avatar.customAvatarUri }} style={{ width: 68, height: 68, borderRadius: 34 }} />
            ) : (
              <Text style={styles.avatarEmoji}>{avatar.equippedEmoji || '⚔️'}</Text>
            )}
            <View style={[styles.levelBadge, { backgroundColor: theme.primary }]}>
              <Text style={styles.levelBadgeText}>{avatar.level}</Text>
            </View>
          </View>

          {/* Name & Title */}
          <View style={styles.heroInfo}>
            <Text style={[styles.heroName, { color: theme.textPrimary }]}>{avatar.name}</Text>
            <Text style={[styles.heroTitle, { color: theme.primary }]}>{avatar.customTitle || avatar.title}</Text>
            <View style={styles.heroMeta}>
              {avatar.equippedEffect ? (
                <View style={[styles.effectBadge, { backgroundColor: theme.primary + '30', borderColor: theme.primary }]}>
                  <Text style={[styles.effectBadgeText, { color: theme.primary }]}>
                    {avatar.equippedEffect === 'glow' ? '💫 Parıltı' : avatar.equippedEffect === 'fire' ? '🔥 Ateş' : avatar.equippedEffect === 'ice' ? '❄️ Buz' : avatar.equippedEffect === 'thunder' ? '⚡ Şimşek' : avatar.equippedEffect === 'galaxy' ? '🌌 Galaksi' : '🌈 Gökkuşağı'} Aurası
                  </Text>
                </View>
              ) : (
                <Text style={[styles.metaText, { color: theme.textMuted }]}>
                  🧬 {avatar.totalXp} Mevcut XP
                </Text>
              )}
            </View>
          </View>
        </View>

        {/* XP Bar */}
        <View style={styles.xpSection}>
          <View style={styles.xpRow}>
            <Text style={[styles.xpLabel, { color: theme.xpColor }]}>⚡ Seviye XP</Text>
            <Text style={[styles.xpVal, { color: theme.textSecondary }]}>{avatar.xp} / {avatar.xpToNext}</Text>
          </View>
          <ProgressBar progress={xpPercent} color={theme.primary} glow />
        </View>

        {/* HP Bar */}
        <View style={styles.hpSection}>
          <HPBar current={avatar.hp} max={avatar.maxHp} />
        </View>
      </View>
    </Animated.View>
  );
};

// ── Quest Card ────────────────────────────────────────────────────────────────
const QuestCard = ({ quest, onComplete, onDelete, index }) => {
  const { theme } = useTheme();
  const slideAnim = useRef(new Animated.Value(50)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, delay: index * 80, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 400, delay: index * 80, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleComplete = () => {
    Animated.sequence([
      Animated.spring(scaleAnim, { toValue: 1.05, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 0, duration: 300, useNativeDriver: true }),
    ]).start(() => onComplete(quest));
  };

  const handleDelete = () => {
    Alert.alert('Görevi Sil', 'Bu görevi silmek istediğinden emin misin?', [
      { text: 'İptal', style: 'cancel' },
      { text: 'Sil', style: 'destructive', onPress: () => onDelete(quest.id) },
    ]);
  };

  const diffColors = { easy: '#10B981', medium: '#F59E0B', hard: '#EF4444', legendary: '#FF6B35' };
  const borderColor = diffColors[quest.difficulty] || theme.cardBorder;

  return (
    <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }, { scale: scaleAnim }] }}>
      <View style={[styles.questCard, { backgroundColor: theme.card, borderColor: borderColor + '50' }]}>
        {/* Left accent bar */}
        <View style={[styles.questAccent, { backgroundColor: borderColor }]} />

        <View style={styles.questContent}>
          <View style={styles.questTop}>
            <Text style={styles.questIcon}>{quest.icon || '📌'}</Text>
            <View style={styles.questMeta}>
              <Text style={[styles.questName, { color: theme.textPrimary }]}>{quest.name}</Text>
              {quest.desc && <Text style={[styles.questDesc, { color: theme.textSecondary }]}>{quest.desc}</Text>}
            </View>
          </View>

          <View style={styles.questFooter}>
            <View style={styles.questBadges}>
              <DifficultyBadge difficulty={quest.difficulty} label={quest.diffLabel} />
              {quest.category && <CategoryBadge category={quest.category} />}
            </View>
            <XPPill value={quest.xpReward || 50} />
          </View>

          {/* Kalan Süre Göstergesi */}
          {quest.deadline && (
            <View style={styles.timeBox}>
              <Text style={[styles.timeLabel, { color: theme.textMuted }]}>⏳ Kalan Süre:</Text>
              <Text style={[styles.timeValue, {
                color: (quest.deadline - Date.now()) < 3600000 ? theme.danger : theme.accent
              }]}>
                {(() => {
                  const diff = quest.deadline - Date.now();
                  if (diff <= 0) return "Süre Doldu!";
                  const hours = Math.floor(diff / 3600000);
                  const mins = Math.floor((diff % 3600000) / 60000);
                  return `${hours}s ${mins}dk`;
                })()}
              </Text>
            </View>
          )}

          <View style={styles.questActions}>
            <TouchableOpacity
              style={[styles.completeBtn, { backgroundColor: theme.success }]}
              onPress={handleComplete}
            >
              <Text style={styles.completeBtnText}>✓ Tamamla</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.deleteBtn, { borderColor: theme.danger + '60' }]}
              onPress={handleDelete}
            >
              <Text style={[styles.deleteBtnText, { color: theme.danger }]}>✕</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Animated.View>
  );
};

// ── Level Up Modal ────────────────────────────────────────────────────────────
const LevelUpModal = ({ visible, level, title, onClose }) => {
  const { theme } = useTheme();
  const scaleAnim = useRef(new Animated.Value(0.5)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(scaleAnim, { toValue: 1, friction: 4, useNativeDriver: true }),
        Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
      ]).start();
    } else {
      scaleAnim.setValue(0.5);
      fadeAnim.setValue(0);
    }
  }, [visible]);

  return (
    <Modal visible={visible} transparent animationType="none">
      <Animated.View style={[styles.modalOverlay, { opacity: fadeAnim }]}>
        <Animated.View style={[styles.levelUpCard, { backgroundColor: theme.card, transform: [{ scale: scaleAnim }] }]}>
          <Text style={styles.levelUpEmoji}>🎉</Text>
          <Text style={[styles.levelUpTitle, { color: theme.accent }]}>SEVİYE ATLADI!</Text>
          <Text style={[styles.levelUpLevel, { color: theme.primary }]}>Seviye {level}</Text>
          <Text style={[styles.levelUpTitleText, { color: theme.textPrimary }]}>{title}</Text>
          <TouchableOpacity
            style={[styles.levelUpBtn, { backgroundColor: theme.primary }]}
            onPress={onClose}
          >
            <Text style={styles.levelUpBtnText}>Harika! 🚀</Text>
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
};

// ── Main Screen ───────────────────────────────────────────────────────────────
export default function HomeScreen({ navigation }) {
  const { theme } = useTheme();
  const { state, dispatch, allActiveQuests, auth } = useGame();
  const [levelUpVisible, setLevelUpVisible] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 800);
  }, []);

  useEffect(() => {
    if (state.avatar.leveledUp) {
      setLevelUpVisible(true);
    }
  }, [state.avatar.leveledUp]);

  const handleComplete = (quest) => {
    dispatch({ type: 'COMPLETE_QUEST', payload: quest });
  };

  const handleDelete = (id) => {
    dispatch({ type: 'DELETE_QUEST', payload: id });
  };

  const handleLevelUpClose = () => {
    setLevelUpVisible(false);
    dispatch({ type: 'CLEAR_LEVELED_UP' });
  };

  const stats = state.avatar.stats;

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.primary}
            colors={[theme.primary]}
          />
        }
      >
        {/* Header */}
        <View style={styles.topHeader}>
          <View>
            <Text style={[styles.greeting, { color: theme.textMuted }]}>Hoş geldin,</Text>
            <Text style={[styles.greetingName, { color: theme.textPrimary }]}>{state.avatar.name} ⚔️</Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <TouchableOpacity
              style={[styles.notifBtn, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}
              onPress={() => navigation.navigate('Profil')}
            >
              <Text style={{ fontSize: 20 }}>👤</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Avatar Card */}
        <AvatarHeader />

        {/* Stats Row */}
        <SectionHeader title="İstatistikler" subtitle="Kategorilere göre güç seviyen" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.statsRow}>
          <StatBadge icon="💪" label="Güç" value={stats.strength} color={theme.statStr} />
          <StatBadge icon="🧠" label="Zeka" value={stats.intelligence} color={theme.statInt} />
          <StatBadge icon="👥" label="Sosyal" value={stats.social} color={theme.statSoc} />
          <StatBadge icon="⚡" label="Verim" value={stats.productivity} color={theme.statProd} />
          <StatBadge icon="🎯" label="İrade" value={stats.willpower} color={theme.primaryLight} />
        </ScrollView>

        {/* Active Quests */}
        <SectionHeader
          title={`Aktif Görevler`}
          subtitle={`${allActiveQuests.length} görev seni bekliyor`}
          action="+ Görev Ekle"
          onAction={() => navigation.navigate('Görev Ekle')}
        />

        {allActiveQuests.length === 0 ? (
          <Card>
            <View style={styles.emptyState}>
              <Text style={styles.emptyEmoji}>🗺️</Text>
              <Text style={[styles.emptyTitle, { color: theme.textPrimary }]}>Görev Yok</Text>
              <Text style={[styles.emptyDesc, { color: theme.textMuted }]}>
                Yeni bir görev ekle veya Dünya Tahtasından bir görev kabul et!
              </Text>
              <View style={styles.emptyButtons}>
                <Button
                  label="Görev Ekle"
                  icon="+"
                  onPress={() => navigation.navigate('Görev Ekle')}
                  small
                />
                <Button
                  label="Market"
                  icon="🏪"
                  onPress={() => navigation.navigate('Market')}
                  outline
                  small
                />
              </View>
            </View>
          </Card>
        ) : (
          allActiveQuests.map((q, i) => (
            <QuestCard
              key={q.id}
              quest={q}
              index={i}
              onComplete={handleComplete}
              onDelete={handleDelete}
            />
          ))
        )}

        {/* Completed Today */}
        {state.completedQuests.length > 0 && (
          <>
            <SectionHeader
              title={`Tamamlanan Görevler`}
              subtitle={`Bugüne kadar ${state.completedQuests.length} görev tamamlandı`}
            />
            {state.completedQuests.slice(-3).reverse().map(q => (
              <View key={q.completedAt} style={[styles.completedCard, { backgroundColor: theme.card, borderColor: theme.success + '30' }]}>
                <Text style={styles.completedCheck}>✅</Text>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.completedName, { color: theme.textSecondary }]}>{q.name}</Text>
                </View>
                <XPPill value={q.xpReward || 50} />
              </View>
            ))}
          </>
        )}

        <View style={{ height: 140 }} />
      </ScrollView>

      {/* FAB (İsteğe bağlı, Navigasyonda da var) */}
      <TouchableOpacity
        style={[styles.fab, { backgroundColor: theme.primary }]}
        onPress={() => navigation.navigate('Görev Ekle')}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      <LevelUpModal
        visible={levelUpVisible}
        level={state.avatar.level}
        title={state.avatar.title}
        onClose={handleLevelUpClose}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingTop: 55 },

  topHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  greeting: { fontSize: 13, fontWeight: '500' },
  greetingName: { fontSize: 22, fontWeight: '800' },
  notifBtn: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center', borderWidth: 1 },

  heroCard: { borderRadius: 20, padding: 18, marginBottom: 20, overflow: 'hidden' },
  orb: { position: 'absolute', width: 120, height: 120, borderRadius: 60 },
  heroTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  avatarCircle: {
    width: 72, height: 72, borderRadius: 36, borderWidth: 2.5,
    justifyContent: 'center', alignItems: 'center', marginRight: 14,
  },
  avatarEmoji: { fontSize: 32 },
  levelBadge: {
    position: 'absolute', bottom: -4, right: -4,
    width: 24, height: 24, borderRadius: 12,
    justifyContent: 'center', alignItems: 'center',
  },
  levelBadgeText: { color: '#fff', fontSize: 11, fontWeight: '800' },
  heroInfo: { flex: 1 },
  heroName: { fontSize: 20, fontWeight: '800' },
  heroTitle: { fontSize: 13, fontWeight: '600', marginTop: 2 },
  heroMeta: { flexDirection: 'row', marginTop: 4 },
  metaText: { fontSize: 11 },
  xpSection: { marginTop: 8 },
  xpRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  xpLabel: { fontSize: 12, fontWeight: '700' },
  xpVal: { fontSize: 12 },
  hpSection: { marginTop: 10 },

  statsRow: { marginBottom: 20 },

  questCard: { borderRadius: 16, borderWidth: 1.5, marginBottom: 12, flexDirection: 'row', overflow: 'hidden' },
  questAccent: { width: 4 },
  questContent: { flex: 1, padding: 14 },
  questTop: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  questIcon: { fontSize: 28, marginRight: 10, marginTop: 2 },
  questMeta: { flex: 1 },
  questName: { fontSize: 15, fontWeight: '700' },
  questDesc: { fontSize: 12, marginTop: 3, lineHeight: 17 },
  questFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  questBadges: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  questActions: { flexDirection: 'row', gap: 8 },

  timeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
    padding: 8,
    borderRadius: 8,
    marginBottom: 12,
    gap: 6
  },
  timeLabel: { fontSize: 11, fontWeight: '600' },
  timeValue: { fontSize: 12, fontWeight: 'bold' },

  completeBtn: { flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  completeBtnText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  deleteBtn: { width: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5 },
  deleteBtnText: { fontSize: 16, fontWeight: '700' },

  emptyState: { alignItems: 'center', paddingVertical: 20 },
  emptyEmoji: { fontSize: 48, marginBottom: 12 },
  emptyTitle: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  emptyDesc: { fontSize: 13, textAlign: 'center', lineHeight: 20, marginBottom: 16 },
  emptyButtons: { flexDirection: 'row', gap: 10 },

  completedCard: { flexDirection: 'row', alignItems: 'center', borderRadius: 12, padding: 12, borderWidth: 1, marginBottom: 8, gap: 10 },
  completedCheck: { fontSize: 20 },
  completedName: { fontSize: 14, fontWeight: '500' },

  fab: {
    position: 'absolute', bottom: 90, right: 20,
    width: 56, height: 56, borderRadius: 28,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: '#7C3AED', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5, shadowRadius: 12, elevation: 8,
  },
  fabText: { color: '#fff', fontSize: 28, fontWeight: '300', marginTop: -2 },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', alignItems: 'center' },
  levelUpCard: { borderRadius: 24, padding: 32, alignItems: 'center', margin: 20, width: width - 80 },
  levelUpEmoji: { fontSize: 64, marginBottom: 8 },
  levelUpTitle: { fontSize: 14, fontWeight: '800', letterSpacing: 3, marginBottom: 8 },
  levelUpLevel: { fontSize: 48, fontWeight: '900', marginBottom: 4 },
  levelUpTitleText: { fontSize: 18, fontWeight: '600', marginBottom: 24, textAlign: 'center' },
  levelUpBtn: { paddingHorizontal: 40, paddingVertical: 14, borderRadius: 16 },
  levelUpBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },

  effectBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, borderWidth: 1, marginTop: 4, alignSelf: 'flex-start' },
  effectBadgeText: { fontSize: 10, fontWeight: '800' },
});
