import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  SafeAreaView, Alert, Dimensions, Image, Platform, useWindowDimensions,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useTheme } from '../theme/ThemeContext';
import { useGame } from '../store/gameStore';
import { CATEGORIES, SHOP_ITEMS, ALL_ITEMS, CUSTOM_AVATAR_PRICE } from '../store/shopItems';

// ─── Efekt renk haritası ─────────────────────────────────────────────────────
const EFFECT_COLORS = {
  glow:    '#F59E0B',
  fire:    '#EF4444',
  ice:     '#7DD3FC',
  thunder: '#A78BFA',
  galaxy:  '#6366F1',
  rainbow: '#EC4899',
};

// ─── Mağaza Eşya Kartı ───────────────────────────────────────────────────────
function StoreCard({ item, isOwned, canAfford, onPress, theme, cardWidth }) {
  const effectColor = item.type === 'effect' ? EFFECT_COLORS[item.value] : null;

  const borderColor = isOwned
    ? theme.primary + '60'
    : !canAfford
      ? '#ef444430'
      : effectColor
        ? effectColor + '80'
        : theme.xpColor + '60';

  const bgColor = isOwned
    ? theme.card
    : !canAfford
      ? theme.card
      : theme.card;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={isOwned ? 1 : 0.75}
      style={[styles.card, { width: cardWidth, backgroundColor: bgColor, borderColor, opacity: isOwned ? 0.65 : 1 }]}
    >
      {/* Sahip olunmuş şerit */}
      {isOwned && (
        <View style={[styles.ownedRibbon, { backgroundColor: theme.primary }]}>
          <Text style={styles.ownedRibbonText}>✓ SAHİPSİN</Text>
        </View>
      )}

      {/* Kilit simgesi */}
      {!isOwned && !canAfford && (
        <View style={styles.lockOverlay}>
          <Text style={styles.lockEmoji}>🔒</Text>
        </View>
      )}

      {/* Renk/çerçeve preview */}
      {(item.type === 'color' || item.type === 'frame') && (
        <View style={[
          styles.colorPreview,
          item.type === 'color'
            ? { backgroundColor: item.value }
            : { borderWidth: 6, borderColor: item.value, backgroundColor: 'transparent' }
        ]} />
      )}

      {/* Efekt önizleme */}
      {item.type === 'effect' && effectColor && (
        <View style={[styles.effectPreview, { backgroundColor: effectColor + '30', borderColor: effectColor }]}>
          <Text style={{ fontSize: 22 }}>{item.icon}</Text>
        </View>
      )}

      {/* Unvan */}
      {item.type === 'title' && (
        <View style={[styles.titlePreview, { borderColor: theme.accent + '60', backgroundColor: theme.accent + '15' }]}>
          <Text style={[styles.titlePreviewText, { color: theme.accent }]}>{item.value}</Text>
        </View>
      )}

      <Text style={styles.cardEmoji}>{item.icon}</Text>
      <Text style={[styles.cardName, { color: isOwned ? theme.textMuted : theme.textPrimary }]} numberOfLines={2}>
        {item.name}
      </Text>
      {item.desc && (
        <Text style={[styles.cardDesc, { color: theme.textMuted }]} numberOfLines={2}>{item.desc}</Text>
      )}

      {/* Fiyat etiketi */}
      <View style={[
        styles.priceBadge,
        {
          backgroundColor: isOwned
            ? theme.primary + '20'
            : !canAfford
              ? '#ef444415'
              : theme.xpColor + '20',
        }
      ]}>
        <Text style={[
          styles.priceBadgeText,
          { color: isOwned ? theme.primary : !canAfford ? '#ef4444' : theme.xpColor }
        ]}>
          {isOwned ? '✓ Satın Alındı' : item.price === 0 ? '🎁 Ücretsiz' : `💰 ${item.price} XP`}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

// ─── Sahip Olunan Eşya Kartı ─────────────────────────────────────────────────
function OwnedCard({ item, isEquipped, isCustom, onEquip, onRemove, theme, customUri, cardWidth }) {
  const effectColor = item?.type === 'effect' ? EFFECT_COLORS[item.value] : null;
  return (
    <TouchableOpacity
      onPress={onEquip}
      onLongPress={onRemove}
      activeOpacity={0.75}
      style={[
        styles.ownedCard,
        {
          width: cardWidth,
          backgroundColor: isEquipped ? theme.primary + '18' : theme.card,
          borderColor: isEquipped
            ? effectColor || theme.primary
            : theme.cardBorder,
          shadowColor: isEquipped ? effectColor || theme.primary : 'transparent',
          shadowOpacity: isEquipped ? 0.5 : 0,
          shadowRadius: 8,
          elevation: isEquipped ? 6 : 0,
        },
      ]}
    >
      {isEquipped && (
        <View style={[styles.activeTag, { backgroundColor: effectColor || theme.primary }]}>
          <Text style={styles.activeTagText}>⚡ AKTİF</Text>
        </View>
      )}

      {/* Özel fotoğraf ise Image göster */}
      {isCustom && customUri ? (
        <Image source={{ uri: customUri }} style={styles.ownedCustomImg} />
      ) : (
        <>
          {(item.type === 'color' || item.type === 'frame') && (
            <View style={[
              styles.ownedColorDot,
              item.type === 'color'
                ? { backgroundColor: item.value }
                : { borderWidth: 5, borderColor: item.value }
            ]} />
          )}
          {item.type === 'effect' && effectColor && (
            <View style={[styles.effectDot, { backgroundColor: effectColor + '40', borderColor: effectColor }]}>
              <Text style={{ fontSize: 18 }}>{item.icon}</Text>
            </View>
          )}
          {item.type === 'title' && (
            <View style={[styles.titleDot, { backgroundColor: theme.accent + '20', borderColor: theme.accent + '50' }]}>
              <Text style={[styles.titleDotText, { color: theme.accent }]} numberOfLines={1}>
                {item.value}
              </Text>
            </View>
          )}
          <Text style={styles.ownedEmoji}>{item.icon}</Text>
        </>
      )}

      <Text style={[styles.ownedName, { color: theme.textPrimary }]} numberOfLines={2}>
        {isCustom ? 'Özel Avatar' : item.name}
      </Text>
      <Text style={[styles.ownedHint, { color: isEquipped ? theme.primary : theme.textMuted }]}>
        {isEquipped ? 'Aktif' : 'Kuşanmak için dokun'}
      </Text>
      {onRemove && (
        <Text style={[styles.ownedLongPress, { color: theme.textMuted }]}>∙ kaldırmak için basılı tut</Text>
      )}
    </TouchableOpacity>
  );
}

// ─── Fotoğraf/GIF Yükleme Kartı ──────────────────────────────────────────────
function CustomAvatarCard({ hasCustom, customUri, totalXp, onUpload, onRemove, theme }) {
  const price = CUSTOM_AVATAR_PRICE;
  const canAfford = totalXp >= price;
  const isActive = !!customUri;

  return (
    <View style={[styles.customCard, { backgroundColor: theme.card, borderColor: theme.accent + '70' }]}>
      {/* Başlık */}
      <View style={styles.customCardHeader}>
        <Text style={{ fontSize: 28 }}>📸</Text>
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={[styles.customCardTitle, { color: theme.textPrimary }]}>Özel Avatar</Text>
          <Text style={[styles.customCardSub, { color: theme.textMuted }]}>
            Kendi fotoğraf veya GIF'ini yükle
          </Text>
        </View>
        {hasCustom ? (
          <View style={[styles.customOwnedBadge, { backgroundColor: theme.primary + '25', borderColor: theme.primary }]}>
            <Text style={[{ color: theme.primary, fontSize: 11, fontWeight: '800' }]}>SAHİPSİN</Text>
          </View>
        ) : (
          <View style={[styles.customPriceBadge, { backgroundColor: theme.accent + '20' }]}>
            <Text style={[{ color: theme.accent, fontSize: 12, fontWeight: '800' }]}>💰 {price} XP</Text>
          </View>
        )}
      </View>

      {/* Önizleme */}
      {isActive && (
        <View style={styles.customPreviewRow}>
          <Image source={{ uri: customUri }} style={styles.customPreviewImg} />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={[{ color: theme.textPrimary, fontWeight: '700', marginBottom: 6 }]}>Aktif Avatar</Text>
            <TouchableOpacity
              onPress={onUpload}
              style={[styles.customBtn, { backgroundColor: theme.primary }]}
            >
              <Text style={styles.customBtnText}>🔄 Değiştir</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={onRemove}
              style={[styles.customBtn, { backgroundColor: theme.danger + '20', borderColor: theme.danger + '50', borderWidth: 1, marginTop: 6 }]}
            >
              <Text style={[styles.customBtnText, { color: theme.danger }]}>🗑 Kaldır</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Yükleme butonu */}
      {!isActive && (
        <TouchableOpacity
          onPress={onUpload}
          disabled={!hasCustom && !canAfford}
          style={[
            styles.customUploadBtn,
            {
              backgroundColor: hasCustom
                ? theme.primary
                : canAfford
                  ? theme.accent
                  : theme.card,
              borderColor: hasCustom
                ? theme.primary
                : canAfford
                  ? theme.accent
                  : '#ef444460',
              borderWidth: 1.5,
              opacity: !hasCustom && !canAfford ? 0.5 : 1,
            },
          ]}
        >
          <Text style={[styles.customUploadText, {
            color: hasCustom || canAfford ? '#fff' : '#ef4444'
          }]}>
            {hasCustom ? '📁 Fotoğraf / GIF Yükle' : canAfford ? `📁 ${price} XP ile Kilidi Aç` : `❌ Yetersiz XP (${price} XP gerekli)`}
          </Text>
        </TouchableOpacity>
      )}

      <Text style={[styles.customNote, { color: theme.textMuted }]}>
        💡 Bir kez satın alındığında istediğin kadar fotoğraf/GIF yükleyebilirsin.
      </Text>
    </View>
  );
}

// ─── Ana Ekran ────────────────────────────────────────────────────────────────
const MAIN_TABS = [
  { id: 'shop',  label: '🏪 Mağaza' },
  { id: 'owned', label: '🎒 Sahip Olduklarım' },
];

export default function ShopScreen() {
  const { theme } = useTheme();
  const { state, dispatch, auth } = useGame();
  const { avatar } = state;
  const { width } = useWindowDimensions();

  // Responsive padding and gaps
  const paddingHorizontal = 14;
  const gap = 12;
  const columns = width > 1024 ? 5 : width > 768 ? 4 : width > 480 ? 3 : 2;
  const totalGap = (columns - 1) * gap;
  const availableWidth = width - (paddingHorizontal * 2) - totalGap;
  const cardWidth = Math.floor(availableWidth / columns);

  const [activeTab, setActiveTab]     = useState('shop');
  const [activeCat, setActiveCat]     = useState('emoji');
  const [customSection, setCustomSection] = useState(false);

  const inventory  = Array.isArray(avatar.inventory) ? avatar.inventory : [];
  const totalXp    = Number(avatar.totalXp) || 0;
  const hasCustom  = inventory.includes('custom_avatar');
  const customUri  = avatar.customAvatarUri || null;

  // ── Kuşanma kontrolü ─────────────────────────────────────────────────────
  const isEquipped = useCallback((item) => {
    if (!item) return false;
    if (item.type === 'emoji') return avatar.equippedEmoji === item.value || avatar.equippedEmoji === item.icon;
    if (item.type === 'color')  return avatar.profileColor   === item.value;
    if (item.type === 'frame')  return avatar.equippedFrame  === item.value;
    if (item.type === 'title')  return avatar.customTitle    === item.value;
    if (item.type === 'effect') return avatar.equippedEffect === item.value;
    return false;
  }, [avatar]);

  // ── Satın Al ─────────────────────────────────────────────────────────────
  const handleBuy = useCallback((item) => {
    if (inventory.includes(item.id)) return; // Zaten sahip
    if (item.price === 0) {
      dispatch({ type: 'BUY_ITEM', payload: item });
      return;
    }
    if (totalXp < item.price) {
      Alert.alert('❌ Yetersiz XP',
        `Bu eşya için ${item.price} XP gerekiyor.\nŞu an: ${totalXp} XP\nEksik: ${item.price - totalXp} XP`
      );
      return;
    }
    dispatch({ type: 'BUY_ITEM', payload: item });
    Alert.alert(
      '✅ Satın Alındı!',
      `"${item.name}" envanterine eklendi!\nKalan XP: ${totalXp - item.price}`,
      [
        { text: 'Tamam' },
        { text: '🎒 Eşyama Git', onPress: () => setActiveTab('owned') },
      ]
    );
  }, [inventory, totalXp, dispatch]);

  // ── Kuşan / Kuşanmayı Kaldır ─────────────────────────────────────────────
  const handleEquip = useCallback((item) => {
    if (isEquipped(item)) {
      dispatch({ type: 'UNEQUIP_ITEM', payload: item });
    } else {
      dispatch({ type: 'EQUIP_ITEM', payload: item });
    }
  }, [dispatch, isEquipped]);

  // ── Fotoğraf / GIF Yükle ─────────────────────────────────────────────────
  const handleUploadPhoto = useCallback(async () => {
    // İzin iste
    if (Platform.OS !== 'web') {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('İzin Gerekli', 'Fotoğraflarına erişmek için izin vermen gerekiyor.');
        return;
      }
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.3,
      base64: true,
    });

    if (result.canceled) return;
    
    const asset = result.assets?.[0];
    let uri = asset?.uri;
    const base64 = asset?.base64;
    
    if (base64) {
      const mimeType = uri && uri.toLowerCase().endsWith('png') ? 'image/png' : 'image/jpeg';
      uri = `data:${mimeType};base64,${base64}`;
    }
    
    if (!uri) return;

    // Eğer özelliği daha önce almamışsa XP harca
    if (!hasCustom) {
      if (totalXp < CUSTOM_AVATAR_PRICE) {
        Alert.alert('❌ Yetersiz XP', `Özel avatar için ${CUSTOM_AVATAR_PRICE} XP gerekiyor.`);
        return;
      }
    }

    dispatch({ type: 'BUY_CUSTOM_AVATAR', payload: { uri, price: CUSTOM_AVATAR_PRICE } });
    Alert.alert('✅ Avatar Güncellendi!', 'Kendi fotoğrafın avatar olarak ayarlandı.');
  }, [hasCustom, totalXp, dispatch]);

  // ── Özel avatarı kaldır ──────────────────────────────────────────────────
  const handleRemoveCustom = useCallback(() => {
    Alert.alert('Avatarı Kaldır', 'Özel avatarını kaldırmak istiyor musun?', [
      { text: 'İptal', style: 'cancel' },
      { text: 'Kaldır', style: 'destructive', onPress: () => dispatch({ type: 'REMOVE_CUSTOM_AVATAR' }) },
    ]);
  }, [dispatch]);

  // Sahip olunan eşyaları kategoriye göre grupla
  const ownedItems    = ALL_ITEMS.filter(i => inventory.includes(i.id));
  const ownedByGroup  = CATEGORIES.reduce((acc, cat) => {
    acc[cat.id] = ownedItems.filter(i => i.type === cat.id);
    return acc;
  }, {});

  const shopItems = SHOP_ITEMS[activeCat] || [];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>

      {/* ── Üst Bar ────────────────────────────────── */}
      <View style={[styles.topBar, { borderBottomColor: theme.cardBorder }]}>
        <View>
          <Text style={[styles.topTitle, { color: theme.textPrimary }]}>🏪 Maceracı Pazarı</Text>
          <Text style={[styles.topSub, { color: theme.xpColor }]}>💰 {totalXp} XP mevcut</Text>
        </View>
        <View style={styles.topActions}>
          <TouchableOpacity
            onPress={() => { setActiveTab('owned'); }}
            style={[styles.invBtn, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}
          >
            <Text style={[styles.invBtnText, { color: theme.textMuted }]}>🎒 {inventory.length}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ── Ana Sekme ──────────────────────────────── */}
      <View style={[styles.mainTabRow, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
        {MAIN_TABS.map(t => {
          const active = activeTab === t.id;
          return (
            <TouchableOpacity
              key={t.id}
              onPress={() => setActiveTab(t.id)}
              style={[styles.mainTab, active && { backgroundColor: theme.primary }]}
            >
              <Text style={[styles.mainTabTxt, { color: active ? '#fff' : theme.textMuted }]}>
                {t.label}{t.id === 'owned' && inventory.length > 0 ? ` (${inventory.length + (hasCustom ? 0 : 0)})` : ''}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* ════════════════════════════════════════════ */}
      {/*  MAĞAZA SEKMESİ                             */}
      {/* ════════════════════════════════════════════ */}
      {activeTab === 'shop' && (
        <>
          {/* Kategori + Özel Avatar seçici */}
          <View style={[styles.catScrollWrapper, { borderBottomColor: theme.cardBorder }]}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.catScrollContent}
          >
            {CATEGORIES.map(cat => {
              const active = !customSection && activeCat === cat.id;
              return (
                <TouchableOpacity
                  key={cat.id}
                  onPress={() => { setActiveCat(cat.id); setCustomSection(false); }}
                  style={[styles.catChip, {
                    backgroundColor: active ? theme.primary : theme.card,
                    borderColor: active ? theme.primary : theme.cardBorder,
                  }]}
                >
                  <Text style={{ fontSize: 14 }}>{cat.icon}</Text>
                  <Text style={[styles.catChipText, { color: active ? '#fff' : theme.textMuted }]}>
                    {cat.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
            {/* Özel Avatar sekmesi */}
            <TouchableOpacity
              onPress={() => setCustomSection(true)}
              style={[styles.catChip, {
                backgroundColor: customSection ? theme.accent : theme.card,
                borderColor: customSection ? theme.accent : theme.cardBorder,
              }]}
            >
              <Text style={{ fontSize: 14 }}>📸</Text>
              <Text style={[styles.catChipText, { color: customSection ? '#fff' : theme.textMuted }]}>
                Özel Avatar
              </Text>
            </TouchableOpacity>
          </ScrollView>
          </View>

          {/* İçerik */}
          <ScrollView contentContainerStyle={styles.gridScroll} showsVerticalScrollIndicator={false}>
            {customSection ? (
              /* ── Özel Avatar Bölümü ─────────────────── */
              <CustomAvatarCard
                hasCustom={hasCustom}
                customUri={customUri}
                totalXp={totalXp}
                onUpload={handleUploadPhoto}
                onRemove={handleRemoveCustom}
                theme={theme}
              />
            ) : (
              /* ── Normal Eşyalar ─────────────────────── */
              <View style={styles.grid}>
                {shopItems.map(item => (
                  <StoreCard
                    key={item.id}
                    item={item}
                    isOwned={inventory.includes(item.id)}
                    canAfford={totalXp >= Number(item.price)}
                    onPress={() => handleBuy(item)}
                    theme={theme}
                    cardWidth={cardWidth}
                  />
                ))}
              </View>
            )}
            <View style={{ height: 140 }} />
          </ScrollView>
        </>
      )}

      {/* ════════════════════════════════════════════ */}
      {/*  SAHİP OLDUKLARIM SEKMESİ                   */}
      {/* ════════════════════════════════════════════ */}
      {activeTab === 'owned' && (
        <>
          {inventory.length === 0 && !hasCustom ? (
            <View style={styles.emptyOwned}>
              <Text style={{ fontSize: 60 }}>🛒</Text>
              <Text style={[styles.emptyTitle, { color: theme.textPrimary }]}>Henüz Eşyan Yok</Text>
              <Text style={[styles.emptySub, { color: theme.textMuted }]}>
                Mağazadan XP harcayarak eşya satın al!
              </Text>
              <TouchableOpacity
                style={[styles.goShopBtn, { backgroundColor: theme.primary }]}
                onPress={() => setActiveTab('shop')}
              >
                <Text style={styles.goShopBtnTxt}>🏪 Mağazaya Git</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <ScrollView contentContainerStyle={styles.ownedScroll} showsVerticalScrollIndicator={false}>

              {/* Özel Avatar varsa en üstte göster */}
              {hasCustom && (
                <View>
                  <View style={styles.groupHeader}>
                    <Text style={styles.groupIcon}>📸</Text>
                    <Text style={[styles.groupLabel, { color: theme.textPrimary }]}>Özel Avatar</Text>
                  </View>
                  <View style={styles.ownedGrid}>
                    <OwnedCard
                      item={{ id: 'custom_avatar', type: 'emoji', icon: '📸', name: 'Özel Avatar' }}
                      isEquipped={!!customUri}
                      isCustom
                      customUri={customUri}
                      onEquip={handleUploadPhoto}
                      onRemove={handleRemoveCustom}
                      theme={theme}
                      cardWidth={cardWidth}
                    />
                  </View>
                </View>
              )}

              {/* Diğer kategoriler */}
              {CATEGORIES.map(cat => {
                const items = ownedByGroup[cat.id];
                if (!items || items.length === 0) return null;
                return (
                  <View key={cat.id}>
                    <View style={styles.groupHeader}>
                      <Text style={styles.groupIcon}>{cat.icon}</Text>
                      <Text style={[styles.groupLabel, { color: theme.textPrimary }]}>
                        {cat.label} ({items.length})
                      </Text>
                    </View>
                    <View style={styles.ownedGrid}>
                      {items.map(item => (
                        <OwnedCard
                          key={item.id}
                          item={item}
                          isEquipped={isEquipped(item)}
                          onEquip={() => handleEquip(item)}
                          onRemove={null}
                          theme={theme}
                          cardWidth={cardWidth}
                        />
                      ))}
                    </View>
                  </View>
                );
              })}

              <View style={{ height: 140 }} />
            </ScrollView>
          )}
        </>
      )}
    </SafeAreaView>
  );
}

// ─── Stiller ─────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1 },

  topBar: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 18, paddingVertical: 12, borderBottomWidth: 1,
  },
  topTitle: { fontSize: 19, fontWeight: '800' },
  topSub: { fontSize: 13, fontWeight: '700', marginTop: 2 },
  topActions: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  invBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 16, borderWidth: 1, minWidth: 44, minHeight: 44, justifyContent: 'center', alignItems: 'center' },
  invBtnText: { fontSize: 13, fontWeight: '800' },

  mainTabRow: {
    flexDirection: 'row', margin: 12, borderRadius: 14, borderWidth: 1, padding: 4,
  },
  mainTab: { flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  mainTabTxt: { fontSize: 13, fontWeight: '800' },

  catScrollWrapper: { borderBottomWidth: 1, paddingVertical: 10 },
  catScrollContent: { paddingHorizontal: 12, gap: 8, alignItems: 'center' },
  catChip: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: 20, borderWidth: 1,
  },
  catChipText: { fontSize: 12, fontWeight: '700' },

  gridScroll: { paddingHorizontal: 14, paddingTop: 14 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },

  // Mağaza kartı
  card: {
    borderRadius: 22, borderWidth: 2,
    padding: 16, alignItems: 'center', position: 'relative',
    minHeight: 190,
  },
  ownedRibbon: {
    position: 'absolute', top: 0, left: 0, right: 0,
    borderTopLeftRadius: 20, borderTopRightRadius: 20,
    paddingVertical: 5, alignItems: 'center',
  },
  ownedRibbonText: { color: '#fff', fontSize: 9, fontWeight: '900', letterSpacing: 1 },
  lockOverlay: { position: 'absolute', top: 8, right: 10 },
  lockEmoji: { fontSize: 14 },
  colorPreview: { width: 40, height: 40, borderRadius: 20, marginTop: 20, marginBottom: 2 },
  effectPreview: { width: 48, height: 48, borderRadius: 24, borderWidth: 2, justifyContent: 'center', alignItems: 'center', marginTop: 16, marginBottom: 2 },
  titlePreview: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, borderWidth: 1, marginTop: 16, marginBottom: 2 },
  titlePreviewText: { fontSize: 10, fontWeight: '800' },
  cardEmoji: { fontSize: 38, marginTop: 8, marginBottom: 6 },
  cardName: { fontSize: 13, fontWeight: '700', textAlign: 'center', marginBottom: 4, lineHeight: 18 },
  cardDesc: { fontSize: 10, textAlign: 'center', marginBottom: 8, lineHeight: 14 },
  priceBadge: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 12, marginTop: 'auto' },
  priceBadgeText: { fontSize: 11, fontWeight: '800' },

  // Özel avatar kartı
  customCard: {
    borderRadius: 22, borderWidth: 2,
    padding: 20, marginBottom: 16,
  },
  customCardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  customCardTitle: { fontSize: 16, fontWeight: '800', marginBottom: 2 },
  customCardSub: { fontSize: 12, lineHeight: 16 },
  customOwnedBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10, borderWidth: 1 },
  customPriceBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  customPreviewRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 14 },
  customPreviewImg: { width: 80, height: 80, borderRadius: 40, borderWidth: 2, borderColor: '#6366f1' },
  customBtn: { paddingVertical: 10, borderRadius: 12, alignItems: 'center' },
  customBtnText: { color: '#fff', fontWeight: '800', fontSize: 13 },
  customUploadBtn: { paddingVertical: 14, borderRadius: 16, alignItems: 'center', marginBottom: 10 },
  customUploadText: { fontSize: 14, fontWeight: '800' },
  customNote: { fontSize: 11, lineHeight: 16, textAlign: 'center', marginTop: 4 },

  // Sahip olunanlar
  ownedScroll: { paddingHorizontal: 14, paddingTop: 8 },
  groupHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 18, marginBottom: 10 },
  groupIcon: { fontSize: 20 },
  groupLabel: { fontSize: 16, fontWeight: '800' },
  ownedGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },

  ownedCard: {
    borderRadius: 20, borderWidth: 2,
    padding: 14, alignItems: 'center', position: 'relative',
    minHeight: 140,
  },
  activeTag: {
    position: 'absolute', top: -10, alignSelf: 'center',
    paddingHorizontal: 10, paddingVertical: 3, borderRadius: 20,
  },
  activeTagText: { color: '#fff', fontSize: 9, fontWeight: '900', letterSpacing: 0.5 },
  ownedCustomImg: { width: 52, height: 52, borderRadius: 26, marginBottom: 6, marginTop: 10 },
  ownedColorDot: { width: 32, height: 32, borderRadius: 16, marginTop: 10, marginBottom: 4 },
  effectDot: { width: 40, height: 40, borderRadius: 20, borderWidth: 2, justifyContent: 'center', alignItems: 'center', marginTop: 10, marginBottom: 4 },
  titleDot: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 14, borderWidth: 1, marginTop: 10, marginBottom: 4 },
  titleDotText: { fontSize: 9, fontWeight: '800' },
  ownedEmoji: { fontSize: 30, marginBottom: 6, marginTop: 4 },
  ownedName: { fontSize: 11, fontWeight: '700', textAlign: 'center', lineHeight: 15, marginBottom: 4 },
  ownedHint: { fontSize: 10, fontWeight: '600', textAlign: 'center' },
  ownedLongPress: { fontSize: 8, textAlign: 'center', marginTop: 2 },

  // Boş durum
  emptyOwned: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40, gap: 14 },
  emptyTitle: { fontSize: 20, fontWeight: '800' },
  emptySub: { fontSize: 14, textAlign: 'center', lineHeight: 21 },
  goShopBtn: { paddingHorizontal: 28, paddingVertical: 14, borderRadius: 16, marginTop: 8 },
  goShopBtnTxt: { color: '#fff', fontSize: 15, fontWeight: '800' },
});
