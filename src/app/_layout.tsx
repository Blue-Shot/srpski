import { setAudioModeAsync } from 'expo-audio';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { StoreProvider } from '../lib/store';
import { C } from '../ui';

export default function Layout() {
  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: true });
  }, []);
  return (
    <StoreProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: C.bg },
          headerTintColor: C.text,
          headerTitleStyle: { fontWeight: '600' },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: C.bg },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Srpski' }} />
      </Stack>
    </StoreProvider>
  );
}
