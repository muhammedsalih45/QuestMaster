// src/components/UI.js
import React, { useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Animated, Dimensions
} from 'react-native';
import { useTheme } from '../theme/ThemeContext';

const { width } = Dimensions.get('window');

// ─── Glowing Progress Bar ─────────────────────────────────────────────────────
export const ProgressBar = ({ progress, color, backgroundColor, height = 8, glow = false }) => {
  const { theme } = useTheme();
  const animVal = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animVal, {
      toValue: Math.min(progress, 1),
      duration: 800,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  const widthInterp = animVal.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={[styles.progressTrack, { backgroundColor: backgroundColor || theme.cardBorder, height, borderRadius: height / 2 }]}>
      <Animated.View style={[
        styles.progressFill,
        { width: widthInterp, backgroundColor: color, borderRadius: height / 2 },
        glow && { shadowColor: color, shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.8, shadowRadius: 6, elevation: 6 }
      ]} />
    </View>
  );
};

// ─── Stat Badge ───────────────────────────────────────────────────────────────
export const StatBadge = ({ icon, label, value, color }) => {
  const { theme } = useTheme();
  return (
    <View style={[styles.statBadge, { backgroundColor: theme.surfaceElevated, borderColor: color + '40' }]}>
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: theme.textMuted }]}>{label}</Text>
    </View>
  );
};

// ─── Difficulty Badge ─────────────────────────────────────────────────────────
export const DifficultyBadge = ({ difficulty, label }) => {
  const colors = {
    easy: '#10B981',
    medium: '#F59E0B',
    hard: '#EF4444',
    legendary: '#FF6B35',
  };
  const color = colors[difficulty] || colors.easy;
  return (
    <View style={[styles.diffBadge, { borderColor: color, backgroundColor: color + '20' }]}>
      <Text style={[styles.diffText, { color }]}>{label || difficulty}</Text>
    </View>
  );
};

// ─── Category Badge ───────────────────────────────────────────────────────────
export const CategoryBadge = ({ category }) => {
  const { theme } = useTheme();
  const configs = {
    health: { icon: '❤️', label: 'Sağlık', color: theme.statStr },
    intelligence: { icon: '🧠', label: 'Zeka', color: theme.statInt },
    social: { icon: '👥', label: 'Sosyal', color: theme.statSoc },
    productivity: { icon: '⚡', label: 'Verimlilik', color: theme.statProd },
    mind: { icon: '🎯', label: 'Zihin', color: theme.primaryLight },
    default: { icon: '📌', label: 'Görev', color: theme.textSecondary },
  };
  const cfg = configs[category] || configs.default;
  return (
    <View style={[styles.catBadge, { backgroundColor: cfg.color + '20' }]}>
      <Text style={styles.catIcon}>{cfg.icon}</Text>
      <Text style={[styles.catText, { color: cfg.color }]}>{cfg.label}</Text>
    </View>
  );
};

// ─── Pulse Animation Wrapper ──────────────────────────────────────────────────
export const PulseView = ({ children, color }) => {
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scale, { toValue: 1.05, duration: 1000, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 1, duration: 1000, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      {children}
    </Animated.View>
  );
};

// ─── XP Pill ──────────────────────────────────────────────────────────────────
export const XPPill = ({ value }) => {
  const { theme } = useTheme();
  return (
    <View style={[styles.xpPill, { backgroundColor: theme.primary + '30', borderColor: theme.primary + '60' }]}>
      <Text style={[styles.xpText, { color: theme.xpColor }]}>+{value} XP</Text>
    </View>
  );
};

// ─── HP Bar ───────────────────────────────────────────────────────────────────
export const HPBar = ({ current, max }) => {
  const { theme } = useTheme();
  const pct = current / max;
  const color = pct > 0.6 ? theme.success : pct > 0.3 ? theme.accent : theme.danger;
  return (
    <View style={styles.hpContainer}>
      <Text style={styles.hpIcon}>❤️</Text>
      <View style={styles.hpBarWrap}>
        <ProgressBar progress={pct} color={color} height={10} glow />
      </View>
      <Text style={[styles.hpText, { color: theme.textSecondary }]}>{current}/{max}</Text>
    </View>
  );
};

// ─── Button ──────────────────────────────────────────────────────────────────
export const Button = ({ onPress, label, color, icon, outline, small, disabled }) => {
  const { theme } = useTheme();
  const scale = useRef(new Animated.Value(1)).current;
  const bg = color || theme.primary;

  const onIn = () => Animated.spring(scale, { toValue: 0.96, useNativeDriver: true }).start();
  const onOut = () => Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <TouchableOpacity
        onPress={onPress}
        onPressIn={onIn}
        onPressOut={onOut}
        disabled={disabled}
        activeOpacity={0.9}
        style={[
          styles.btn,
          small && styles.btnSmall,
          outline
            ? { borderWidth: 1.5, borderColor: bg, backgroundColor: 'transparent' }
            : { backgroundColor: disabled ? theme.textMuted : bg },
        ]}
      >
        {icon && <Text style={styles.btnIcon}>{icon}</Text>}
        <Text style={[
          styles.btnText,
          small && styles.btnTextSmall,
          outline && { color: bg },
          !outline && { color: '#fff' }
        ]}>{label}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

// ─── Card ─────────────────────────────────────────────────────────────────────
export const Card = ({ children, style }) => {
  const { theme } = useTheme();
  return (
    <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }, style]}>
      {children}
    </View>
  );
};

// ─── Section Header ───────────────────────────────────────────────────────────
export const SectionHeader = ({ title, subtitle, action, onAction }) => {
  const { theme } = useTheme();
  return (
    <View style={styles.sectionHeader}>
      <View>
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
  progressTrack: { overflow: 'hidden', width: '100%' },
  progressFill: { height: '100%' },

  statBadge: {
    alignItems: 'center', paddingVertical: 10, paddingHorizontal: 12,
    borderRadius: 12, borderWidth: 1, minWidth: 70, margin: 4,
  },
  statIcon: { fontSize: 22, marginBottom: 2 },
  statValue: { fontSize: 18, fontWeight: '700' },
  statLabel: { fontSize: 10, marginTop: 2, fontWeight: '500' },

  diffBadge: {
    borderWidth: 1, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3,
  },
  diffText: { fontSize: 11, fontWeight: '700', letterSpacing: 0.5 },

  catBadge: {
    flexDirection: 'row', alignItems: 'center', borderRadius: 8,
    paddingHorizontal: 8, paddingVertical: 4,
  },
  catIcon: { fontSize: 12, marginRight: 4 },
  catText: { fontSize: 11, fontWeight: '600' },

  xpPill: {
    borderWidth: 1, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4,
  },
  xpText: { fontSize: 12, fontWeight: '700' },

  hpContainer: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  hpIcon: { fontSize: 16 },
  hpBarWrap: { flex: 1 },
  hpText: { fontSize: 12, fontWeight: '600', minWidth: 45, textAlign: 'right' },

  btn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    paddingVertical: 14, paddingHorizontal: 24, borderRadius: 14,
    gap: 6,
  },
  btnSmall: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 10 },
  btnIcon: { fontSize: 16 },
  btnText: { fontSize: 15, fontWeight: '700', letterSpacing: 0.3 },
  btnTextSmall: { fontSize: 13 },

  card: { borderRadius: 16, padding: 16, borderWidth: 1, marginBottom: 12 },

  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end',
    marginBottom: 12, marginTop: 4,
  },
  sectionTitle: { fontSize: 18, fontWeight: '700' },
  sectionSubtitle: { fontSize: 12, marginTop: 2 },
  sectionAction: { fontSize: 13, fontWeight: '600' },
});
