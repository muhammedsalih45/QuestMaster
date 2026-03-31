import React from 'react';
import {
  View, Text, Image, StyleSheet, ScrollView, TouchableOpacity,
  SafeAreaView, Alert,
} from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { useGame } from '../store/gameStore';
import { ProgressBar, SectionHeader } from '../components/UI';
import { ALL_ITEMS } from '../store/shopItems';

export default function ProfileScreen() {
  const { theme } = useTheme();
  const { state, dispatch, auth } = useGame();
  const { avatar, completedQuests } = state;
  const xpPercent = avatar.xpToNext > 0 ? Math.min(1, avatar.xp / avatar.xpToNext) : 0;
  const inventory = Array.isArray(avatar.inventory) ? avatar.inventory : [];

  // Bir item aktif mi?
  const isEquipped = (item) => {
    if (item.type === 'emoji') return avatar.equippedEmoji === item.value || avatar.equippedEmoji === item.icon;
    if (item.type === 'color') return avatar.profileColor === item.value;
    if (item.type === 'frame') return avatar.equippedFrame === item.value;
    return false;
  };

  // Envanterdeki eşyaya tıkla → kuşan
  const handleEquip = (item) => {
    dispatch({ type: 'EQUIP_ITEM', payload: item });
    Alert.alert('✅ Kuşanıldı!', `${item.name} aktif olarak ayarlandı.`);
  };

  const stats = [
    { icon: '💪', label: 'Güç', val: avatar.stats?.strength ?? 10, color: theme.statStr },
    { icon: '🧠', label: 'Zeka', val: avatar.stats?.intelligence ?? 10, color: theme.statInt },
    { icon: '👥', label: 'Sosyal', val: avatar.stats?.social ?? 10, color: theme.statSoc },
    { icon: '⚡', label: 'Verim', val: avatar.stats?.productivity ?? 10, color: theme.statProd },
    { icon: '🎯', label: 'İrade', val: avatar.stats?.willpower ?? 10, color: theme.primaryLight },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { borderBottomColor: theme.cardBorder }]}>
        <View style={{ width: 50 }} />
        <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>Profil</Text>
        <View style={{ width: 50 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* ── Profil Kartı ────────────────────────────── */}
        <View style={[styles.profileCard, {
          backgroundColor: avatar.profileColor || theme.card,
          borderColor: avatar.profileColor ? 'rgba(255,255,255,0.25)' : theme.cardBorder,
        }]}>
          {/* Avatar dairesi + çerçeve */}
          <View style={[
            styles.avatarCircle,
            {
              borderColor: avatar.equippedFrame || theme.primary,
              borderWidth: avatar.equippedFrame ? 5 : 3,
              backgroundColor: 'rgba(255,255,255,0.1)',
              shadowColor: avatar.equippedFrame || theme.primary,
              shadowOpacity: avatar.equippedFrame ? 0.8 : 0.3,
              shadowRadius: avatar.equippedFrame ? 18 : 6,
              elevation: avatar.equippedFrame ? 14 : 4,
            }
          ]}>
            {avatar.customAvatarUri ? (
              <Image source={{ uri: avatar.customAvatarUri }} style={{ width: 96, height: 96, borderRadius: 48 }} />
            ) : (
              <Text style={styles.avatarEmoji}>{avatar.equippedEmoji || '⚔️'}</Text>
            )}
          </View>
          {/* Efekt göstergesi */}
          {avatar.equippedEffect && (
            <View style={[styles.effectBadge, { backgroundColor: theme.primary + '30', borderColor: theme.primary }]}>
              <Text style={[styles.effectBadgeText, { color: theme.primary }]}>
                {avatar.equippedEffect === 'glow' ? '💫 Parıltı' : avatar.equippedEffect === 'fire' ? '🔥 Ateş' : avatar.equippedEffect === 'ice' ? '❄️ Buz' : avatar.equippedEffect === 'thunder' ? '⚡ Şimşek' : avatar.equippedEffect === 'galaxy' ? '🌌 Galaksi' : '🌈 Gökkuşağı'} Aurası
              </Text>
            </View>
          )}

          <Text style={[styles.heroName, { color: avatar.profileColor ? '#fff' : theme.textPrimary }]}>
            {avatar.name}
          </Text>
          <Text style={[styles.heroTitle, { color: theme.primary }]}>
            Seviye {avatar.level} — {avatar.customTitle || avatar.title}
          </Text>

          {/* XP çubuğu */}
          <View style={styles.xpBox}>
            <View style={styles.xpRow}>
              <Text style={[styles.xpLabel, { color: theme.xpColor }]}>⚡ Seviye XP</Text>
              <Text style={[styles.xpVal, { color: avatar.profileColor ? 'rgba(255,255,255,0.7)' : theme.textMuted }]}>
                {avatar.xp} / {avatar.xpToNext}
              </Text>
            </View>
            <ProgressBar progress={xpPercent} color={theme.primary} glow />
          </View>
        </View>

        {/* ── Hızlı İstatistikler ─────────────────────── */}
        <View style={styles.quickStats}>
          {[
            { label: 'Görev', val: completedQuests.length, color: theme.success },
            { label: 'Market XP', val: Number(avatar.totalXp) || 0, color: theme.xpColor },
            { label: 'HP', val: avatar.hp, color: theme.danger },
          ].map(s => (
            <View key={s.label} style={[styles.qStat, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
              <Text style={[styles.qStatVal, { color: s.color }]}>{s.val}</Text>
              <Text style={[styles.qStatLabel, { color: theme.textMuted }]}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* ── Yetenek Dağılımı ────────────────────────── */}
        <SectionHeader title="Yetenek Dağılımı" />
        <View style={[styles.attrCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          {stats.map((s, i) => (
            <View key={s.label} style={[styles.attrRow, i === stats.length - 1 && { borderBottomWidth: 0 }]}>
              <Text style={[styles.attrLabel, { color: theme.textPrimary }]}>{s.icon} {s.label}</Text>
              <Text style={[styles.attrVal, { color: s.color }]}>{s.val}</Text>
            </View>
          ))}
        </View>

        {/* ── Envanter (Sahip Olduğum Eşyalar) ──────── */}
        <SectionHeader
          title="Sahip Olduğum Eşyalar"
          subtitle={inventory.length > 0 ? 'Eşyaya dokun → anında kuşan' : undefined}
        />
        {inventory.length === 0 ? (
          <View style={[styles.emptyInv, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <Text style={{ fontSize: 32, marginBottom: 8 }}>🛒</Text>
            <Text style={[styles.emptyInvText, { color: theme.textMuted }]}>
              Henüz bir eşya almadın.{'\n'}Market sekmesine git!
            </Text>
          </View>
        ) : (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.invList}
          >
            {inventory.map(id => {
              const item = ALL_ITEMS.find(i => i.id === id);
              if (!item) return null;
              const equipped = isEquipped(item);
              return (
                <TouchableOpacity
                  key={id}
                  onPress={() => handleEquip(item)}
                  activeOpacity={0.75}
                  style={[
                    styles.invItem,
                    {
                      backgroundColor: equipped ? theme.primary + '18' : theme.card,
                      borderColor: equipped ? theme.primary : theme.cardBorder,
                    }
                  ]}
                >
                  {/* Renk/Çerçeve önizleme */}
                  {(item.type === 'color' || item.type === 'frame') && (
                    <View style={[
                      styles.invColorDot,
                      item.type === 'color'
                        ? { backgroundColor: item.value }
                        : { borderWidth: 4, borderColor: item.value }
                    ]} />
                  )}
                  <Text style={styles.invIcon}>{item.icon}</Text>
                  <Text style={[styles.invName, { color: theme.textPrimary }]} numberOfLines={2}>
                    {item.name}
                  </Text>
                  {equipped ? (
                    <View style={[styles.equippedTag, { backgroundColor: theme.primary }]}>
                      <Text style={styles.equippedTagText}>AKTİF</Text>
                    </View>
                  ) : (
                    <Text style={[styles.tapHint, { color: theme.textMuted }]}>dokun</Text>
                  )}
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        )}

        {/* ── Son Başarılar ────────────────────────────── */}
        <SectionHeader title="Son Başarılar" />
        {completedQuests.length === 0 ? (
          <Text style={[styles.noQuest, { color: theme.textMuted }]}>Henüz tamamlanan görev yok.</Text>
        ) : (
          [...completedQuests].reverse().slice(0, 5).map((q, i) => (
            <View key={i} style={[styles.logRow, { backgroundColor: theme.card, borderLeftColor: theme.success }]}>
              <Text style={[styles.logName, { color: theme.textSecondary }]}>{q.name}</Text>
              <Text style={[styles.logXp, { color: theme.xpColor }]}>+{q.xpReward} XP</Text>
            </View>
          ))
        )}

        {/* ── Çıkış ────────────────────────────────────── */}
        <TouchableOpacity
          style={[styles.logoutBtn, { backgroundColor: theme.danger + '15', borderColor: theme.danger + '40', borderStyle: 'solid' }]}
          onPress={() =>
            Alert.alert('Çıkış Yap', 'Hesabından çıkış yapmak istediğine emin misin?', [
              { text: 'Vazgeç', style: 'cancel' },
              { text: 'Çıkış Yap', style: 'destructive', onPress: () => auth.logoutUser() },
            ])
          }
        >
          <Text style={[styles.logoutText, { color: theme.danger }]}>🚪 Çıkış Yap</Text>
        </TouchableOpacity>

        <View style={{ height: 160 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingVertical: 14, borderBottomWidth: 1,
  },
  headerTitle: { fontSize: 18, fontWeight: '800' },
  scroll: { paddingHorizontal: 20, paddingTop: 20 },

  // Profil kartı
  profileCard: { borderRadius: 22, borderWidth: 1.5, padding: 28, alignItems: 'center', marginBottom: 20 },
  avatarCircle: { width: 110, height: 110, borderRadius: 55, justifyContent: 'center', alignItems: 'center', marginBottom: 14 },
  avatarEmoji: { fontSize: 52 },
  heroName: { fontSize: 26, fontWeight: '900', marginBottom: 4 },
  heroTitle: { fontSize: 14, fontWeight: '600', marginBottom: 18 },
  xpBox: { width: '100%', marginTop: 4 },
  xpRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  xpLabel: { fontSize: 13, fontWeight: '700' },
  xpVal: { fontSize: 13 },

  // Hızlı istatistikler
  quickStats: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  qStat: { flex: 1, borderRadius: 16, borderWidth: 1, paddingVertical: 14, alignItems: 'center' },
  qStatVal: { fontSize: 21, fontWeight: '900', marginBottom: 3 },
  qStatLabel: { fontSize: 11 },

  // Yetenek
  attrCard: { borderRadius: 16, borderWidth: 1, padding: 18, marginBottom: 4 },
  attrRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)' },
  attrLabel: { fontSize: 15, fontWeight: '500' },
  attrVal: { fontSize: 18, fontWeight: '800' },

  // Envanter
  invList: { paddingRight: 20, paddingBottom: 4 },
  invItem: {
    width: 108, minHeight: 125,
    borderRadius: 20, borderWidth: 2,
    padding: 12, alignItems: 'center', justifyContent: 'center',
    marginRight: 10, position: 'relative',
  },
  invColorDot: { width: 28, height: 28, borderRadius: 14, marginBottom: 4 },
  invIcon: { fontSize: 30, marginBottom: 6 },
  invName: { fontSize: 11, fontWeight: '700', textAlign: 'center', lineHeight: 15 },
  equippedTag: { marginTop: 6, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
  equippedTagText: { color: '#fff', fontSize: 8, fontWeight: '900', letterSpacing: 0.5 },
  tapHint: { marginTop: 6, fontSize: 10 },
  emptyInv: { borderRadius: 18, borderWidth: 1, borderStyle: 'dashed', padding: 28, alignItems: 'center', marginBottom: 4 },
  emptyInvText: { fontSize: 13, textAlign: 'center', lineHeight: 20 },

  // Son başarılar
  logRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 14, borderRadius: 10, borderLeftWidth: 4, borderWidth: 1, borderColor: 'transparent', marginBottom: 8 },
  logName: { fontSize: 14, fontWeight: '600', flex: 1 },
  logXp: { fontSize: 14, fontWeight: '800', marginLeft: 8 },
  noQuest: { textAlign: 'center', marginVertical: 10, fontSize: 14 },

  // Çıkış
  logoutBtn: { marginTop: 20, height: 56, borderRadius: 16, borderWidth: 1.5, justifyContent: 'center', alignItems: 'center' },
  logoutText: { fontSize: 16, fontWeight: '800' },

  // Efekt rozeti
  effectBadge: { paddingHorizontal: 14, paddingVertical: 5, borderRadius: 20, borderWidth: 1, marginTop: 6, marginBottom: -8 },
  effectBadgeText: { fontSize: 11, fontWeight: '800' },
});
