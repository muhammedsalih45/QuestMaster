import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

export const ProgressBar = ({ progress, color, glow }) => {
  const { theme } = useTheme();
  return (
    <View style={[styles.progressBg, { backgroundColor: theme.cardBorder }]}>
      <View style={[styles.progressFill, { width: `${progress * 100}%`, backgroundColor: color }, glow && { shadowColor: color, shadowOpacity: 0.8, shadowRadius: 5, elevation: 5 }]} />
    </View>
  );
};

export const StatBadge = ({ icon, label, value, color }) => {
  const { theme } = useTheme();
  return (
    <View style={[styles.statBadge, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
      <Text style={styles.statIcon}>{icon}</Text>
      <View>
        <Text style={[styles.statValue, { color }]}>{value}</Text>
        <Text style={[styles.statLabel, { color: theme.textMuted }]}>{label}</Text>
      </View>
    </View>
  );
};

export const HPBar = ({ current, max }) => {
  const { theme } = useTheme();
  const progress = current / max;
  return (
    <View style={styles.hpContainer}>
      <View style={styles.hpRow}>
        <Text style={styles.hpLabel}>❤️ HP</Text>
        <Text style={[styles.hpValue, { color: theme.textSecondary }]}>{current} / {max}</Text>
      </View>
      <ProgressBar progress={progress} color={theme.danger} />
    </View>
  );
};

export const DifficultyBadge = ({ difficulty, label }) => {
  const colors = { easy: '#10B981', medium: '#F59E0B', hard: '#EF4444', legendary: '#FF6B35' };
  const color = colors[difficulty] || '#3B82F6';
  return (
    <View style={[styles.badge, { backgroundColor: color + '20', borderColor: color }]} >
      <Text style={[styles.badgeText, { color }]}>{label || difficulty}</Text>
    </View>
  );
};

export const CategoryBadge = ({ category }) => {
  const { theme } = useTheme();
  return (
    <View style={[styles.badge, { backgroundColor: theme.primary + '20', borderColor: theme.primary }]}>
      <Text style={[styles.badgeText, { color: theme.primary }]}>{category}</Text>
    </View>
  );
};

export const XPPill = ({ value }) => {
  const { theme } = useTheme();
  return (
    <View style={[styles.xpPill, { backgroundColor: theme.xpColor + '20' }]}>
      <Text style={[styles.xpPillText, { color: theme.xpColor }]}>+{value} XP</Text>
    </View>
  );
};

export const Button = ({ label, icon, onPress, outline, small }) => {
  const { theme } = useTheme();
  return (
    <TouchableOpacity
      style={[
        styles.button,
        outline ? { backgroundColor: 'transparent', borderWidth: 1, borderColor: theme.primary } : { backgroundColor: theme.primary },
        small && { paddingVertical: 8, paddingHorizontal: 12 }
      ]}
      onPress={onPress}
    >
      {icon && <Text style={[styles.btnIcon, outline && { color: theme.primary }]}>{icon}</Text>}
      <Text style={[styles.btnText, outline && { color: theme.primary }]}>{label}</Text>
    </TouchableOpacity>
  );
};

export const Card = ({ children }) => {
  const { theme } = useTheme();
  return (
    <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
      {children}
    </View>
  );
};

export const SectionHeader = ({ title, subtitle, action, onAction }) => {
  const { theme } = useTheme();
  return (
    <View style={styles.sectionHeader}>
      <View style={{ flex: 1 }}>
        <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>{title}</Text>
        {subtitle && <Text style={[styles.sectionSubtitle, { color: theme.textMuted }]}>{subtitle}</Text>}
      </View>
      {action && (
        <TouchableOpacity onPress={onAction}>
          <Text style={[styles.sectionAction, { color: theme.primary }]}>{action}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  progressBg: { height: 8, borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 4 },
  statBadge: { flexDirection: 'row', alignItems: 'center', padding: 10, borderRadius: 12, borderWidth: 1, marginRight: 10, minWidth: 90 },
  statIcon: { fontSize: 24, marginRight: 8 },
  statValue: { fontSize: 16, fontWeight: 'bold' },
  statLabel: { fontSize: 11 },
  hpContainer: { width: '100%' },
  hpRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  hpLabel: { fontSize: 12, fontWeight: 'bold', color: '#EF4444' },
  hpValue: { fontSize: 12 },
  badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, borderWidth: 1 },
  badgeText: { fontSize: 10, fontWeight: 'bold', textTransform: 'uppercase' },
  xpPill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  xpPillText: { fontSize: 12, fontWeight: 'bold' },
  button: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 12, paddingHorizontal: 16, borderRadius: 8 },
  btnIcon: { color: '#fff', marginRight: 6, fontSize: 14 },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  card: { padding: 16, borderRadius: 16, borderWidth: 1, marginBottom: 16 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, marginTop: 24 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold' },
  sectionSubtitle: { fontSize: 12, marginTop: 2 },
  sectionAction: { fontSize: 14, fontWeight: 'bold' },
});
