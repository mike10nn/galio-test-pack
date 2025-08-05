import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="auto" />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="typography" options={{ title: 'Typography' }} />
        <Stack.Screen name="icons" options={{ title: 'Icons' }} />
        <Stack.Screen name="buttons" options={{ title: 'Buttons' }} />
        <Stack.Screen name="inputs" options={{ title: 'Inputs' }} />
        <Stack.Screen name="cards" options={{ title: 'Cards' }} />
        <Stack.Screen name="forms" options={{ title: 'Forms' }} />
        <Stack.Screen name="navigation" options={{ title: 'Navigation' }} />
        <Stack.Screen name="advanced" options={{ title: 'Advanced' }} />
        <Stack.Screen name="components" options={{ title: 'Components' }} />
      </Stack>
    </>
  );
} 