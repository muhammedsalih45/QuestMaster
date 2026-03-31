// src/screens/QuestBoardScreen.js
import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Animated, Alert, Dimensions
} from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { useGame } from '../store/gameStore';
import { DifficultyBadge, CategoryBadge, XPPill, SectionHeader } from '../components/UI';

const { width } = Dimensions.get('window');

const TABS = ['Tümü', 'Başlangıç', 'Orta', 'Zor', 'Efsanevi'];
const TAB_FILTERS = {
  'Tümü': null,
  'Başlangıç': 'easy',
  'Orta': 'medium',
  'Zor': 'hard',
  'Efsanevi': 'legendary',
};

const GlobalQuestCard = ({ quest, isAccepted, onAccept, index }) => {
  const { theme } = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, delay: index * 60, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 400, delay: index * 60, useNativeDriver: true }),
    ]).start();
  }, []);

  const diffColors = {
    easy: '#10B981', medium: '#F59E0B', hard: '#EF4444', legendary: '#FF6B35'
  };
  const borderColor = diffColors[quest.difficulty] || theme.cardBorder;

  const isLegendary = quest.difficulty === 'legendary';

  return (
    <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
      <View style={[
        styles.gqCard,
        { backgroundColor: theme.card, borderColor: borderColor + (isLegendary ? 'AA' : '50') },
        isLegendary && { borderWidth: 2 },
      ]}>
        {isLegendary && (
          <View style={[styles.legendaryBanner, { backgroundColor: borderColor }]}>
            <Text style={styles.legendaryText}>⚡ EFSANEVİ GÖREV ⚡</Text>
          </View>
        )}

        <View style={[styles.gqTop, isLegendary && { marginTop: 8 }]}>
          <View style={[styles.gqIconWrap, { backgroundColor: borderColor + '25' }]}>
            <Text style={styles.gqIcon}>{quest.icon}</Text>
          </View>
          <View style={styles.gqMeta}>
            <Text style={[styles.gqName, { color: theme.textPrimary }]}>{quest.name}</Text>
            <Text style={[styles.gqDesc, { color: theme.textSecondary }]}>{quest.desc}</Text>
            {quest.duration && (
              <Text style={[styles.gqDuration, { color: theme.accent }]}>
                ⏱️ {quest.duration} günlük görev
              </Text>
            )}
          </View>
        </View>

        <View style={styles.gqFooter}>
          <View style={styles.gqBadges}>
            <DifficultyBadge difficulty={quest.difficulty} label={quest.diffLabel} />
            <CategoryBadge category={quest.category} />
          </View>
          <XPPill value={quest.xpReward} />
        </View>

        {/* Stat rewards */}
        <View style={styles.gqRewards}>
          <Text style={[styles.rewardLabel, { color: theme.textMuted }]}>🎁 Ödül:</Text>
          {Object.entries(quest.statReward).map(([stat, val]) => (
            <View key={stat} style={[styles.rewardChip, { backgroundColor: theme.surfaceElevated }]}>
              <Text style={[styles.rewardChipText, { color: theme.textSecondary }]}>+{val} {statLabel(stat)}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={[
            styles.acceptBtn,
            {
              backgroundColor: isAccepted ? theme.surfaceElevated : borderColor,
              borderColor: borderColor,
              borderWidth: isAccepted ? 1.5 : 0,
            }
          ]}
          onPress={() => !isAccepted && onAccept(quest)}
          disabled={isAccepted}
        >
          <Text style={[styles.acceptBtnText, { color: isAccepted ? theme.textMuted : '#fff' }]}>
            {isAccepted ? '✓ Kabul Edildi' : '⚔️ Kabul Et'}
          </Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
};

function statLabel(key) {
  const labels = {
    strength: 'Güç', intelligence: 'Zeka', social: 'Sosyal',
    productivity: 'Verim', willpower: 'İrade'
  };
  return labels[key] || key;
}

export default function QuestBoardScreen() {
  const { theme } = useTheme();
  const { state, dispatch, GLOBAL_QUESTS, auth } = useGame();
  const [activeTab, setActiveTab] = useState('Tümü');

  const filtered = GLOBAL_QUESTS.filter(q => {
    const tabFilter = TAB_FILTERS[activeTab];
    if (!tabFilter) return true;
    return q.difficulty === tabFilter;
  });

  const isAccepted = (quest) => {
    return state.activeGlobalQuests.some(q => q.id === quest.id) ||
      state.completedQuests.some(q => q.id === quest.id);
  };

  const handleAccept = (quest) => {
    dispatch({ type: 'ACCEPT_GLOBAL_QUEST', payload: quest });
    Alert.alert(
      '⚔️ Görev Kabul Edildi!',
      `"${quest.name}" görevi aktif görevlerine eklendi. Başarılar!`,
      [{ text: 'Hazır!' }]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.cardBorder }]}>
        <View>
          <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>🌍 Dünya Görev Tahtası</Text>
          <Text style={[styles.headerSubtitle, { color: theme.textMuted }]}>
            {GLOBAL_QUESTS.length} görev seni bekliyor
          </Text>
        </View>
      </View>

      {/* ── Filter Tab Bar ── */}
      <View style={[styles.tabBarWrapper, { borderBottomColor: theme.cardBorder }]}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabContent}
        >
          {TABS.map(tab => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[
                styles.tab,
                {
                  backgroundColor: activeTab === tab ? theme.primary : theme.card,
                  borderColor: activeTab === tab ? theme.primary : theme.cardBorder,
                }
              ]}
            >
              <Text style={[styles.tabText, { color: activeTab === tab ? '#fff' : theme.textSecondary }]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Quest List */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      >
        <Text style={[styles.filterCount, { color: theme.textMuted }]}>
          {filtered.length} görev listeleniyor
        </Text>
        {filtered.map((q, i) => (
          <GlobalQuestCard
            key={q.id}
            quest={q}
            index={i}
            isAccepted={isAccepted(q)}
            onAccept={handleAccept}
          />
        ))}
        <View style={{ height: 120 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 55,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  headerTitle: { fontSize: 22, fontWeight: '800' },
  headerSubtitle: { fontSize: 13, marginTop: 2 },
  logoutBtn: {
    width: 44, height: 44, borderRadius: 22,
    justifyContent: 'center', alignItems: 'center',
    borderWidth: 1,
  },

  /* ── Filter Tab Bar ── */
  tabBarWrapper: {
    borderBottomWidth: 1,
    paddingVertical: 10,
  },
  tabContent: {
    paddingHorizontal: 16,
    gap: 8,
    alignItems: 'center',
    flexDirection: 'row',
  },
  tab: {
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 20,
    borderWidth: 1.5,
    minWidth: 70,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabText: { fontSize: 13, fontWeight: '700' },

  listContent: { paddingHorizontal: 16, paddingTop: 10 },
  filterCount: { fontSize: 12, marginBottom: 12 },

  gqCard: { borderRadius: 16, borderWidth: 1, marginBottom: 14, overflow: 'hidden' },
  legendaryBanner: { paddingVertical: 5, alignItems: 'center' },
  legendaryText: { color: '#fff', fontSize: 11, fontWeight: '800', letterSpacing: 2 },

  gqTop: { flexDirection: 'row', padding: 14, paddingBottom: 0 },
  gqIconWrap: { width: 56, height: 56, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  gqIcon: { fontSize: 28 },
  gqMeta: { flex: 1 },
  gqName: { fontSize: 16, fontWeight: '700' },
  gqDesc: { fontSize: 12, marginTop: 4, lineHeight: 18 },
  gqDuration: { fontSize: 12, marginTop: 4, fontWeight: '600' },

  gqFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 14, paddingTop: 10 },
  gqBadges: { flexDirection: 'row', gap: 6 },

  gqRewards: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', paddingHorizontal: 14, paddingTop: 8, gap: 6 },
  rewardLabel: { fontSize: 12 },
  rewardChip: { borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  rewardChipText: { fontSize: 11, fontWeight: '600' },

  acceptBtn: { margin: 14, marginTop: 12, paddingVertical: 12, borderRadius: 12, alignItems: 'center' },
  acceptBtnText: { fontSize: 14, fontWeight: '700' },
});
