import 'react-native-gesture-handler';
import React from 'react';
import { View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';

// Contexts
import { ThemeProvider, useTheme } from './src/theme/ThemeContext';
import { GameProvider, useGame } from './src/store/gameStore';

// Ekranlar
import HomeScreen from './src/screens/HomeScreen';
import QuestDetailScreen from './src/screens/QuestDetailScreen';
import AddQuestScreen from './src/screens/AddQuestScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import LoginScreen from './src/screens/LoginScreen';
import ShopScreen from './src/screens/ShopScreen';
import QuestBoardScreen from './src/screens/QuestBoardScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Bottom Tab Yapılandırması
const MainTabs = () => {
  const { theme } = useTheme();
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: 'rgba(22, 22, 33, 0.98)',
          borderTopColor: theme.cardBorder,
          height: 65,
          paddingBottom: 10,
          paddingTop: 10,
          position: 'absolute',
          bottom: 20,
          left: 20,
          right: 20,
          borderRadius: 25,
          borderWidth: 1,
          borderColor: theme.cardBorder,
          elevation: 10,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 5 },
          shadowOpacity: 0.3,
          shadowRadius: 10,
        },
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.textMuted,
      }}
    >
      <Tab.Screen 
        name="Ana Sayfa" 
        component={HomeScreen} 
        options={{ tabBarIcon: ({ color }) => <Text style={{ fontSize: 22, color }}>🏠</Text> }}
      />
      <Tab.Screen 
        name="Görev Ekle" 
        component={AddQuestScreen} 
        options={{ tabBarIcon: ({ color }) => <Text style={{ fontSize: 22, color }}>✨</Text> }}
      />
      <Tab.Screen 
        name="Görevler" 
        component={QuestBoardScreen} 
        options={{ tabBarIcon: ({ color }) => <Text style={{ fontSize: 22, color }}>🌍</Text> }}
      />
      <Tab.Screen 
        name="Market" 
        component={ShopScreen} 
        options={{ tabBarIcon: ({ color }) => <Text style={{ fontSize: 22, color }}>🏪</Text> }}
      />
      <Tab.Screen 
        name="Profil" 
        component={ProfileScreen} 
        options={{ tabBarIcon: ({ color }) => <Text style={{ fontSize: 22, color }}>👤</Text> }}
      />
    </Tab.Navigator>
  );
};

const AppNav = () => {
  const { theme } = useTheme();
  const { state } = useGame();

  const isLogged = !!state.avatar.email;

  return (
    <NavigationContainer theme={{
      dark: true,
      colors: {
        background: theme.background,
        card: theme.card,
        text: theme.textPrimary,
        border: theme.cardBorder,
        primary: theme.primary,
      }
    }}>
      <StatusBar style="light" />
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: theme.background },
          gestureEnabled: true,
        }}
      >
        {!isLogged ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : (
          <>
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen name="QuestDetail" component={QuestDetailScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <GameProvider>
        <AppNav />
      </GameProvider>
    </ThemeProvider>
  );
}



