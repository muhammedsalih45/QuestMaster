import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, SafeAreaView, StatusBar } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

const QuestDetailScreen = ({ navigation }) => {
  const { theme } = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle="light-content" />
      
      {/* Header with Back Button */}
      <View style={[styles.header, { borderColor: theme.cardBorder }]}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={[styles.backButtonText, { color: theme.primary }]}>← Geri Dön</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>Görev Detayları</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={[styles.statusBadge, { backgroundColor: theme.primary + '20' }]}>
            <Text style={[styles.statusText, { color: theme.primary }]}>AKTİF</Text>
          </View>
          <Text style={[styles.questTitle, { color: theme.textPrimary }]}>Kadir Gecesi Hazırlığı</Text>
          <Text style={[styles.questDesc, { color: theme.textSecondary }]}>Bu gece için en iyi rotayı belirle ve ekipmanlarını hazırla.</Text>
          
          <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />
          
          <View style={styles.taskItem}>
            <Text style={[styles.taskText, { color: theme.textPrimary }]}>✔️ Ekipman Kontrolü</Text>
          </View>
          <View style={styles.taskItem}>
            <Text style={[styles.taskText, { color: theme.textPrimary }]}>⭕ Rota Planlama</Text>
          </View>
          <View style={styles.taskItem}>
            <Text style={[styles.taskText, { color: theme.textPrimary }]}>⭕ İletişim Testi</Text>
          </View>
        </View>

        <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.primary }]}>
          <Text style={styles.actionButtonText}>Görevi Tamamla</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default QuestDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
  },
  backButton: {
    marginRight: 16,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  scrollContent: {
    padding: 24,
  },
  card: {
    borderRadius: 24,
    padding: 30,
    borderWidth: 1,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  questTitle: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 12,
  },
  questDesc: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 30,
  },
  divider: {
    height: 1,
    marginBottom: 24,
  },
  taskItem: {
    marginBottom: 16,
  },
  taskText: {
    fontSize: 16,
    fontWeight: '500',
  },
  actionButton: {
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 40,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  actionButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
