import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { useGame } from '../store/gameStore';
import { SectionHeader } from '../components/UI';

const MARKET_ITEMS = [
  { id: 'skin_1', name: 'Ninja İkonu', price: 100, icon: '🥷', type: 'avatar' },
  { id: 'skin_2', name: 'Büyücü İkonu', price: 250, icon: '🧙', type: 'avatar' },
  { id: 'skin_3', name: 'Aslan Kalpli', price: 500, icon: '🦁', type: 'avatar' },
  { id: 'skin_4', name: 'Süper Kahraman', price: 1000, icon: '🦸', type: 'avatar' },
  { id: 'skin_5', name: 'Mistik Ejder', price: 2500, icon: '🐲', type: 'avatar' },
  { id: 'skin_6', name: 'Uzay Maceracısı', price: 5000, icon: '👨‍🚀', type: 'avatar' },
];

export default function MarketScreen() {
  const { theme } = useTheme();
  const { state, dispatch } = useGame();
  const { avatar } = state;

  const handleBuy = (item) => {
    const isOwned = (avatar.inventory || []).includes(item.id);
    if (isOwned) {
      dispatch({ type: 'BUY_ITEM', payload: item });
      Alert.alert('Bilgi', `${item.name} başarıyla kuşandın!`);
      return;
    }

    if (avatar.totalXp < item.price) {
      Alert.alert('Yetersiz XP', 'Bu eşya için yeterli XP puanın yok. Görev yaparak kazanabilirsin!');
      return;
    }

    Alert.alert(
      'Satın Al',
      `${item.name} eşyasını ${item.price} XP'ye almak istediğine emin misin?`,
      [
        { text: 'Vazgeç', style: 'cancel' },
        {
          text: 'Satın Al',
          onPress: () => {
            dispatch({ type: 'BUY_ITEM', payload: item });
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.marketHeader}>
        <Text style={[styles.marketTitle, { color: theme.textPrimary }]}>Maceracı Pazarı</Text>
        <View style={[styles.goldBadge, { backgroundColor: theme.xpColor + '20' }]}>
          <Text style={[styles.goldText, { color: theme.xpColor }]}>🛡️ {avatar.totalXp} XP</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <SectionHeader title="Karakter Görünümleri" subtitle="XP'lerin altınına dönüştü, karakterini süsle!" />

        <View style={styles.itemGrid}>
          {MARKET_ITEMS.map(item => {
            const isOwned = avatar.inventory.includes(item.id);
            const isActive = avatar.equippedEmoji === item.icon || avatar.equippedEmoji === item.value;

            return (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.itemCard,
                  { backgroundColor: theme.card, borderColor: theme.cardBorder },
                  isActive && { borderColor: theme.primary, borderWidth: 2 }
                ]}
                onPress={() => handleBuy(item)}
              >
                <View style={[styles.iconBox, { backgroundColor: theme.primary + '10' }]}>
                  <Text style={styles.itemEmoji}>{item.icon}</Text>
                </View>
                <Text style={[styles.itemName, { color: theme.textPrimary }]}>{item.name}</Text>

                {isOwned ? (
                  <Text style={[styles.ownedText, { color: isActive ? theme.primary : theme.success }]}>
                    {isActive ? 'KUŞANILDI' : 'SAHİPSİN'}
                  </Text>
                ) : (
                  <View style={[styles.priceTag, { backgroundColor: theme.xpColor }]}>
                    <Text style={styles.priceText}>{item.price} XP</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={{ height: 140 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  marketHeader: {
    padding: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)'
  },
  marketTitle: { fontSize: 24, fontWeight: '900' },
  goldBadge: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  goldText: { fontWeight: 'bold', fontSize: 16 },
  scrollContent: { padding: 20 },
  itemGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 15, justifyContent: 'space-between' },
  itemCard: { width: '47%', borderRadius: 20, borderWidth: 1, padding: 20, alignItems: 'center', marginBottom: 5 },
  iconBox: { width: 80, height: 80, borderRadius: 40, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  itemEmoji: { fontSize: 40 },
  itemName: { fontSize: 14, fontWeight: '700', marginBottom: 8, textAlign: 'center' },
  priceTag: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 10 },
  priceText: { color: '#000', fontWeight: 'bold', fontSize: 12 },
  ownedText: { fontSize: 10, fontWeight: '900', letterSpacing: 1 },
});
