import React from 'react';
import { StyleSheet, Text, View, Pressable, useColorScheme } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants/theme';

export default function NewTaskModal() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];
  const router = useRouter();

  return (
    <ScreenContainer>
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <Text style={[styles.headerTitle, { color: theme.text }]}>New Task</Text>
        <Pressable
          style={[styles.closeButton, { backgroundColor: theme.surface }]}
          onPress={() => router.back()}
        >
          <Ionicons name="close" size={20} color={theme.text} />
        </Pressable>
      </View>

      <View style={styles.body}>
        <View style={[styles.placeholderCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Ionicons name="create-outline" size={40} color={theme.primary} />
          <Text style={[styles.title, { color: theme.text }]}>Task Form Placeholder</Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Phase 1 placeholder for task creation modal route (`/task/new`). Form components will be added in Phase 3.
          </Text>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
  },
  headerTitle: {
    ...Typography.subheading,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    padding: Spacing.lg,
    justifyContent: 'center',
  },
  placeholderCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    alignItems: 'center',
  },
  title: {
    ...Typography.subheading,
    marginTop: Spacing.md,
  },
  subtitle: {
    ...Typography.body,
    textAlign: 'center',
    marginTop: Spacing.xs,
  },
});
