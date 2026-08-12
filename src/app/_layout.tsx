import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  const colorScheme = useColorScheme() ?? 'light';

  return (
    <SafeAreaProvider>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="task/new"
          options={{
            presentation: 'modal',
            title: 'New Task',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="task/[id]"
          options={{
            title: 'Task Details',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="project/new"
          options={{
            presentation: 'modal',
            title: 'New Project',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="project/[id]"
          options={{
            title: 'Project Details',
            headerShown: false,
          }}
        />
      </Stack>
    </SafeAreaProvider>
  );
}
