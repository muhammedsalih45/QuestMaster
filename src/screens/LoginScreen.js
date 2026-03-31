import React, { useState, useRef } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  SafeAreaView, KeyboardAvoidingView, Platform, ScrollView,
  Alert, ActivityIndicator, Animated, Dimensions,
} from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { useGame } from '../store/gameStore';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

/* ── Tek input bileşeni ── */
function InputField({ icon, placeholder, value, onChangeText, secureTextEntry, keyboardType, autoCapitalize, focused, onFocus, onBlur, maxLength }) {
  const { theme } = useTheme();
  return (
    <View
      style={[
        styles.inputWrapper,
        {
          backgroundColor: theme.card,
          borderColor: focused ? theme.primary : theme.cardBorder,
          shadowColor: focused ? theme.primary : 'transparent',
          shadowOpacity: focused ? 0.35 : 0,
          shadowRadius: focused ? 10 : 0,
          elevation: focused ? 6 : 0,
        },
      ]}
    >
      <Text style={styles.inputIcon}>{icon}</Text>
      <TextInput
        style={[styles.input, { color: theme.textPrimary }]}
        placeholder={placeholder}
        placeholderTextColor={theme.textMuted}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType || 'default'}
        autoCapitalize={autoCapitalize || 'none'}
        autoCorrect={false}
        onFocus={onFocus}
        onBlur={onBlur}
        maxLength={maxLength}
      />
    </View>
  );
}

/* ── Ana Bileşen ── */
export default function LoginScreen() {
  const { theme } = useTheme();
  const { auth } = useGame();

  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail]         = useState('');
  const [password, setPassword]   = useState('');
  const [confirm, setConfirm]     = useState('');
  const [nickname, setNickname]   = useState('');
  const [loading, setLoading]     = useState(false);

  /* hangi input odakta? */
  const [focused, setFocused] = useState(null);

  /* tab geçiş animasyonu */
  const slideAnim = useRef(new Animated.Value(0)).current;
  const switchTab = (login) => {
    setIsLogin(login);
    Animated.spring(slideAnim, {
      toValue: login ? 0 : 1,
      useNativeDriver: false,
      tension: 60,
      friction: 10,
    }).start();
  };

  const tabIndicatorLeft = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['2%', '52%'],
  });

  /* ── Doğrulama & İşlem ── */
  const handleAuth = async () => {
    const trimEmail    = email.trim();
    const trimPassword = password.trim();
    const trimNick     = nickname.trim();

    if (!trimEmail || !trimPassword) {
      Alert.alert('Eksik Bilgi', 'Lütfen e-posta ve şifrenizi girin.');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(trimEmail)) {
      Alert.alert('Geçersiz E-posta', 'Lütfen geçerli bir e-posta adresi girin.');
      return;
    }
    if (!isLogin) {
      if (trimPassword.length < 6) {
        Alert.alert('Zayıf Şifre', 'Şifren en az 6 karakter olmalı.');
        return;
      }
      if (password !== confirm) {
        Alert.alert('Şifre Uyuşmuyor', 'Girdiğin şifreler birbiriyle eşleşmiyor.');
        return;
      }
      if (!trimNick) {
        Alert.alert('Eksik Bilgi', 'Lütfen bir takma ad girin.');
        return;
      }
    }

    setLoading(true);
    let result;
    if (isLogin) {
      result = await auth.loginUser(trimEmail, trimPassword);
    } else {
      result = await auth.registerUser(trimEmail, trimPassword, trimNick);
    }
    setLoading(false);

    if (!result.success) {
      Alert.alert('Hata', result.message);
    }
  };

  const canSubmit = isLogin
    ? email && password && !loading
    : email && password && confirm && nickname && !loading;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Arka plan dekoratif ışımalar */}
      <View style={styles.glowTopLeft} />
      <View style={styles.glowBottomRight} />

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.content}>

            {/* ── Logo ── */}
            <View style={styles.logoArea}>
              <LinearGradient
                colors={['#6366f1', '#a855f7']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.logoGradient}
              >
                <Text style={styles.logoEmoji}>⚔️</Text>
              </LinearGradient>
              <Text style={[styles.appName, { color: theme.textPrimary }]}>QuestMaster</Text>
              <Text style={[styles.tagline, { color: theme.textMuted }]}>
                Kendi destanını yaz, kendi efsaneni yarat.
              </Text>
            </View>

            {/* ── Kart ── */}
            <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>

              {/* Tab Switcher */}
              <View style={[styles.tabBar, { backgroundColor: theme.background }]}>
                <Animated.View
                  style={[
                    styles.tabIndicator,
                    { left: tabIndicatorLeft, backgroundColor: theme.primary },
                  ]}
                />
                <TouchableOpacity style={styles.tabBtn} onPress={() => switchTab(true)} activeOpacity={0.8}>
                  <Text style={[styles.tabText, { color: isLogin ? '#fff' : theme.textMuted }]}>
                    🗝️  Giriş Yap
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.tabBtn} onPress={() => switchTab(false)} activeOpacity={0.8}>
                  <Text style={[styles.tabText, { color: !isLogin ? '#fff' : theme.textMuted }]}>
                    🛡️  Kayıt Ol
                  </Text>
                </TouchableOpacity>
              </View>

              {/* ── Form Alanları ── */}
              <View style={styles.form}>

                {/* Takma Ad — sadece kayıt */}
                {!isLogin && (
                  <InputField
                    icon="👤"
                    placeholder="Takma Adın (Kahraman İsmi)"
                    value={nickname}
                    onChangeText={setNickname}
                    maxLength={25}
                    focused={focused === 'nick'}
                    onFocus={() => setFocused('nick')}
                    onBlur={() => setFocused(null)}
                  />
                )}

                {/* E-posta */}
                <InputField
                  icon="📧"
                  placeholder="E-posta Adresin"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  focused={focused === 'email'}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused(null)}
                />

                {/* Şifre */}
                <InputField
                  icon="🔒"
                  placeholder="Şifren"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  focused={focused === 'pass'}
                  onFocus={() => setFocused('pass')}
                  onBlur={() => setFocused(null)}
                />

                {/* Şifre Tekrarı — sadece kayıt */}
                {!isLogin && (
                  <InputField
                    icon="🔑"
                    placeholder="Şifreni Tekrar Gir"
                    value={confirm}
                    onChangeText={setConfirm}
                    secureTextEntry
                    focused={focused === 'confirm'}
                    onFocus={() => setFocused('confirm')}
                    onBlur={() => setFocused(null)}
                  />
                )}

                {/* Şifre eşleşme uyarısı */}
                {!isLogin && confirm.length > 0 && password !== confirm && (
                  <Text style={styles.matchError}>⚠️ Şifreler eşleşmiyor</Text>
                )}
                {!isLogin && confirm.length > 0 && password === confirm && (
                  <Text style={styles.matchOk}>✅ Şifreler eşleşiyor</Text>
                )}

                {/* ── Giriş / Kayıt Butonu ── */}
                <TouchableOpacity
                  onPress={handleAuth}
                  disabled={!canSubmit}
                  activeOpacity={0.85}
                  style={{ marginTop: 8 }}
                >
                  <LinearGradient
                    colors={canSubmit ? ['#6366f1', '#a855f7'] : ['#334155', '#334155']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.submitBtn}
                  >
                    {loading ? (
                      <ActivityIndicator color="#fff" size="small" />
                    ) : (
                      <Text style={styles.submitText}>
                        {isLogin ? '⚔️  Maceraya Giriş Yap' : '🛡️  Karakteri Yarat'}
                      </Text>
                    )}
                  </LinearGradient>
                </TouchableOpacity>

              </View>
            </View>

            {/* Alt metin */}
            <Text style={[styles.footerText, { color: theme.textMuted }]}>
              {isLogin
                ? 'Hesabın yok mu? '
                : 'Zaten bir hesabın var mı? '}
              <Text
                style={{ color: theme.primary, fontWeight: '700' }}
                onPress={() => switchTab(!isLogin)}
              >
                {isLogin ? 'Kayıt Ol' : 'Giriş Yap'}
              </Text>
            </Text>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

/* ── Stiller ── */
const styles = StyleSheet.create({
  container: { flex: 1 },

  /* dekoratif glow */
  glowTopLeft: {
    position: 'absolute', top: -80, left: -80,
    width: 250, height: 250, borderRadius: 125,
    backgroundColor: '#6366f120',
  },
  glowBottomRight: {
    position: 'absolute', bottom: -100, right: -80,
    width: 280, height: 280, borderRadius: 140,
    backgroundColor: '#a855f715',
  },

  scrollContent: { flexGrow: 1 },
  content: {
    flex: 1, justifyContent: 'center',
    paddingHorizontal: 20, paddingVertical: 48,
  },

  /* logo */
  logoArea: { alignItems: 'center', marginBottom: 32 },
  logoGradient: {
    width: 88, height: 88, borderRadius: 26,
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 14,
    shadowColor: '#6366f1', shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5, shadowRadius: 20, elevation: 10,
  },
  logoEmoji: { fontSize: 42 },
  appName: { fontSize: 28, fontWeight: '900', letterSpacing: 1, marginBottom: 6 },
  tagline: { fontSize: 13, textAlign: 'center', lineHeight: 18, paddingHorizontal: 24 },

  /* kart */
  card: {
    borderRadius: 24, borderWidth: 1,
    paddingHorizontal: 20, paddingTop: 8, paddingBottom: 24,
    shadowColor: '#000', shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3, shadowRadius: 16, elevation: 10,
  },

  /* tab */
  tabBar: {
    flexDirection: 'row', borderRadius: 14,
    padding: 4, marginBottom: 24, position: 'relative',
  },
  tabIndicator: {
    position: 'absolute', top: 4, bottom: 4,
    width: '46%', borderRadius: 10,
  },
  tabBtn: { flex: 1, paddingVertical: 11, alignItems: 'center', zIndex: 1 },
  tabText: { fontSize: 13, fontWeight: '800' },

  /* input */
  inputWrapper: {
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1.5, borderRadius: 16,
    paddingHorizontal: 16, marginBottom: 14, height: 58,
  },
  inputIcon: { fontSize: 20, marginRight: 12 },
  input: { flex: 1, fontSize: 15, fontWeight: '600' },

  /* eşleşme mesajları */
  matchError: { color: '#ef4444', fontSize: 12, fontWeight: '600', marginBottom: 8, marginLeft: 4 },
  matchOk:    { color: '#10b981', fontSize: 12, fontWeight: '600', marginBottom: 8, marginLeft: 4 },

  /* buton */
  submitBtn: {
    height: 56, borderRadius: 16,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: '#6366f1', shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4, shadowRadius: 12, elevation: 8,
  },
  submitText: { color: '#fff', fontSize: 16, fontWeight: '900', letterSpacing: 0.5 },

  /* alt link */
  footerText: { textAlign: 'center', fontSize: 13, marginTop: 20 },
});
