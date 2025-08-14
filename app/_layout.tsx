import React from 'react';
import { Stack } from 'expo-router';
import { PaperProvider, MD3LightTheme as DefaultTheme } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Definisikan tema kustom sesuai desain Figma
const theme = {
  ...DefaultTheme,
  roundness: 2, // Mengurangi kebulatan sudut
  colors: {
    ...DefaultTheme.colors,
    primary: '#DB3022', 
    background: '#F9F9F9', // Latar belakang sedikit abu-abu
    surface: '#FFFFFF',
    text: '#222222',
    placeholder: '#9B9B9B',
    // Kustomisasi warna untuk TextInput
    onSurfaceVariant: '#9B9B9B', // Warna border saat tidak aktif
    primaryContainer: 'transparent', // Hilangkan highlight
  },
};

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <Stack>
          {/* 'index' sekarang adalah halaman Sign Up */}
          <Stack.Screen name="index" options={{ headerShown: false }} /> 
          {/* Rute baru untuk halaman Login */}
          <Stack.Screen name="login" options={{ headerShown: false }} /> 
          <Stack.Screen name="forgot-password" options={{ headerShown: false }} />
          <Stack.Screen name="reset-password" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        </Stack>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
