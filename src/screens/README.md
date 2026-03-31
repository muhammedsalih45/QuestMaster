# ⚔️ QuestMaster — Gamified Task Manager

Günlük sorumluluklarını efsanevi bir maceraya dönüştür!

## 📱 Özellikler

### 🎮 Oyunlaştırma
- **XP & Seviye Sistemi** — Görev tamamladıkça XP kazan, seviye atla
- **Dinamik Başlık Sistemi** — "Acemi Kaşif"ten "Tanrısal Varlık"a 10 unvan
- **HP (Can) Sistemi** — Karakterin canını yönet
- **İstatistik Sistemi** — Güç, Zeka, Sosyal, Verimlilik, İrade
- **Başarı Sistemi** — 6 farklı başarım kilidi

### 📋 Görev Yönetimi
- **Özel Görevler** — Kendi görevlerini ekle, ikon/zorluk/kategori seç
- **🌍 Dünya Görev Tahtası** — 12 hazır görev (Başlangıç → Efsanevi)
- **4 Zorluk Seviyesi** — Kolay (50XP), Orta (100XP), Zor (200XP), Efsanevi (500XP)
- **5 Kategori** — Sağlık, Zeka, Sosyal, Verimlilik, Zihin

### 🎨 Tasarım
- **Karanlık / Aydınlık Tema** — Kullanıcı tercihine göre, AsyncStorage'da kaydedilir
- **Animasyonlar** — Giriş animasyonları, progress bar geçişleri, level-up modal
- **Parlayan Progress Bar'lar** — XP ve HP için glow efektleri
- **Kategori Renk Sistemi** — Her kategori kendi rengine sahip

---

## 🚀 Kurulum ve Çalıştırma

### Gereksinimler
- Node.js 18+
- npm veya yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac) veya Android Emulator — **veya Expo Go uygulaması**

### Adımlar

```bash
# 1. Bağımlılıkları yükle
npm install

# 2. Uygulamayı başlat
npx expo start

# 3. Telefonda test etmek için:
#    - Expo Go uygulamasını indir (App Store / Play Store)
#    - QR kodu tara

# iOS Simulator:
npx expo start --ios

# Android Emulator:
npx expo start --android
```

---

## 📁 Proje Yapısı

```
QuestMaster/
├── App.js                      # Ana uygulama, navigator
├── app.json                    # Expo konfigürasyonu
├── package.json
└── src/
    ├── theme/
    │   ├── colors.js           # Karanlık & Aydınlık tema renkleri
    │   └── ThemeContext.js     # Tema yönetimi (Context + AsyncStorage)
    ├── store/
    │   └── gameStore.js        # Tüm oyun state'i (Context + useReducer)
    ├── components/
    │   └── UI.js               # Paylaşılan bileşenler
    └── screens/
        ├── HomeScreen.js       # Ana ekran (avatar + aktif görevler)
        ├── QuestBoardScreen.js # Dünya Görev Tahtası
        ├── AddQuestScreen.js   # Yeni görev ekleme
        └── ProfileScreen.js    # Profil, istatistikler, ayarlar
```

---

## 🎮 Oyun Mekanikleri

### XP & Seviye Sistemi
Her seviye için gereken XP, öncekinin 1.5 katıdır:
- Seviye 1→2: 100 XP
- Seviye 2→3: 150 XP
- Seviye 3→4: 225 XP
- ...

### İstatistikler
| Kategori | İstatistik | Renk |
|----------|-----------|------|
| Sağlık   | Güç       | 🟠 Turuncu |
| Zeka     | Zeka      | 🔵 Mavi |
| Sosyal   | Sosyal    | 🩷 Pembe |
| Verimlilik | Verimlilik | 🟢 Yeşil |
| Zihin    | İrade     | 🟣 Mor |

### Dünya Görevleri (12 Hazır Görev)
| Görev | Zorluk | XP |
|-------|--------|----|
| Sabah Yürüyüşü | Başlangıç | 75 |
| Su İçme | Başlangıç | 50 |
| Kitap Okuma | Başlangıç | 60 |
| Meditasyon | Orta | 80 |
| Yabancıya İltifat | Orta | 100 |
| Dijital Detoks | Orta | 120 |
| Egzersiz Rutini | Zor | 200 |
| Kitap Bitir | Zor | 250 |
| Şeker Detoksu (7 gün) | Efsanevi | 500 |
| Erken Kalkış (7 gün) | Efsanevi | 450 |

---

## 🛠️ Teknik Detaylar

- **State Yönetimi**: React Context + useReducer (Redux-like)
- **Kalıcı Depolama**: AsyncStorage (tema + oyun verisi)
- **Animasyonlar**: React Native Animated API
- **Navigation**: Özel tab navigator (ekstra bağımlılık yok)
- **Framework**: Expo (React Native)

---

## 🔮 Gelecek Özellikler (Roadmap)

- [ ] Push bildirimleri (Expo Notifications)
- [ ] Liderlik tablosu (Firebase backend)
- [ ] Arkadaş ekleme sistemi
- [ ] Animasyonlar (Lottie entegrasyonu)
- [ ] Günlük/haftalık görev serisi
- [ ] Avatar kostüm sistemi
- [ ] Streak takibi
- [ ] Detaylı istatistik grafikleri
