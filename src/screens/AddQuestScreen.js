import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { useGame } from '../store/gameStore';
import { Button, SectionHeader } from '../components/UI';

const CATEGORIES = [
  { id: 'Sağlık', icon: '🏃' },
  { id: 'Zeka', icon: '🧠' },
  { id: 'Sosyal', icon: '👥' },
  { id: 'Verim', icon: '⚡' },
  { id: 'Diğer', icon: '📌' }
];

const DURATIONS = [
  { label: '5 Dakika', value: 5, unit: 'm' },
  { label: '1 Saat', value: 1, unit: 'h' },
  { label: '6 Saat', value: 6, unit: 'h' },
  { label: '12 Saat', value: 12, unit: 'h' }
];

const DIFFICULTIES = [
  { id: 'easy', label: 'Kolay', xpRow: 30, color: '#10B981' },
  { id: 'medium', label: 'Orta', xpRow: 50, color: '#F59E0B' },
  { id: 'hard', label: 'Zor', xpRow: 100, color: '#EF4444' },
  { id: 'legendary', label: 'Efsanevi', xpRow: 250, color: '#FF6B35' }
];

export default function AddQuestScreen({ navigation }) {
  const { theme } = useTheme();
  const { dispatch } = useGame();

  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [category, setCategory] = useState('Diğer');
  const [difficulty, setDifficulty] = useState('medium');
  const [durationIndex, setDurationIndex] = useState(1); // Varsayılan 1 Saat

  const handleSave = () => {
    if (!name.trim()) return;

    const diffObj = DIFFICULTIES.find(d => d.id === difficulty);
    const catObj = CATEGORIES.find(c => c.id === category);
    const durObj = DURATIONS[durationIndex];

    const durationMs = durObj.unit === 'm' 
      ? durObj.value * 60000 
      : durObj.value * 3600000;

    dispatch({
      type: 'ADD_QUEST',
      payload: {
        name: name.trim(),
        desc: desc.trim(),
        category,
        difficulty,
        diffLabel: diffObj.label,
        xpReward: diffObj.xpRow,
        icon: catObj.icon,
        deadline: Date.now() + durationMs
      }
    });

    navigation.navigate('Ana Sayfa');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={{ width: 50 }} />
        <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>Yeni Görev Ekle</Text>
        <TouchableOpacity onPress={handleSave} disabled={!name.trim()} style={{ opacity: name.trim() ? 1 : 0.5 }}>
          <Text style={[styles.saveButtonText, { color: theme.primary }]}>Kaydet</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          <SectionHeader title="Görev Bilgileri" subtitle="Ne başarmak istiyorsun?" />
          <View style={[styles.inputBox, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <TextInput
              style={[styles.input, { color: theme.textPrimary }]}
              placeholder="Görev Başlığı (Gündelik 2 litre su, vb.)"
              placeholderTextColor={theme.textMuted}
              value={name}
              onChangeText={setName}
            />
          </View>
          <View style={[styles.inputBox, { backgroundColor: theme.card, borderColor: theme.cardBorder, minHeight: 100 }]}>
            <TextInput
              style={[styles.input, { color: theme.textPrimary, textAlignVertical: 'top' }]}
              placeholder="Açıklama veya ek notlar (İsteğe Bağlı)"
              placeholderTextColor={theme.textMuted}
              multiline
              value={desc}
              onChangeText={setDesc}
            />
          </View>

          <SectionHeader title="Tamamlama Süresi" subtitle="Görev ne zaman sona ermeli?" />
          <View style={styles.catRow}>
            {DURATIONS.map((dur, idx) => {
               const isActive = durationIndex === idx;
               return (
                <TouchableOpacity
                  key={idx}
                  style={[
                    styles.catBadge,
                    { borderColor: theme.cardBorder, backgroundColor: theme.card, paddingVertical: 10 },
                    isActive && { borderColor: theme.accent, backgroundColor: theme.accent + '20' }
                  ]}
                  onPress={() => setDurationIndex(idx)}
                >
                  <Text style={[styles.catBadgeText, { color: isActive ? theme.accent : theme.textMuted }]}>{dur.label}</Text>
                </TouchableOpacity>
               );
            })}
          </View>

          <SectionHeader title="Zorluk Seviyesi" subtitle="Zorluğa göre XP kazanırsın." />
          <View style={styles.diffRow}>
            {DIFFICULTIES.map(diff => {
              const isActive = difficulty === diff.id;
              return (
                <TouchableOpacity
                  key={diff.id}
                  style={[
                    styles.diffBadge,
                    { borderColor: theme.cardBorder, backgroundColor: theme.card },
                    isActive && { borderColor: diff.color, backgroundColor: diff.color + '20' }
                  ]}
                  onPress={() => setDifficulty(diff.id)}
                >
                  <Text style={[styles.diffBadgeText, { color: isActive ? diff.color : theme.textMuted }]}>{diff.label}</Text>
                  <Text style={[styles.diffBadgeXp, { color: isActive ? diff.color : theme.textMuted }]}>+{diff.xpRow} XP</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <SectionHeader title="Kategori" subtitle="Hangi becerini geliştiriyor?" />
          <View style={styles.catRow}>
            {CATEGORIES.map(cat => {
              const isActive = category === cat.id;
              return (
                <TouchableOpacity
                  key={cat.id}
                  style={[
                    styles.catBadge,
                    { borderColor: theme.cardBorder, backgroundColor: theme.card },
                    isActive && { borderColor: theme.primary, backgroundColor: theme.primary + '20' }
                  ]}
                  onPress={() => setCategory(cat.id)}
                >
                  <Text style={styles.catEmoji}>{cat.icon}</Text>
                  <Text style={[styles.catBadgeText, { color: isActive ? theme.primary : theme.textMuted }]}>{cat.id}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={{ height: 40 }} />
          <Button label="Görevi Master'a İlet" icon="✨" onPress={handleSave} disabled={!name.trim()} />

          <View style={{ height: 140 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 20, paddingTop: 16, paddingBottom: 16,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)'
  },
  backButtonText: { fontSize: 16, fontWeight: 'bold' },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  saveButtonText: { fontSize: 16, fontWeight: 'bold' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 10 },
  inputBox: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, marginBottom: 12 },
  input: { fontSize: 16 },
  diffRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  diffBadge: { width: '48%', borderWidth: 1, borderRadius: 12, padding: 16, alignItems: 'center' },
  diffBadgeText: { fontSize: 14, fontWeight: 'bold', marginBottom: 4 },
  diffBadgeXp: { fontSize: 12, fontWeight: '600' },
  catRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 10 },
  catBadge: { borderWidth: 1, borderRadius: 12, padding: 12, alignItems: 'center', minWidth: '22%', flex: 1 },
  catEmoji: { fontSize: 24, marginBottom: 4 },
  catBadgeText: { fontSize: 12, fontWeight: '600' }
});
