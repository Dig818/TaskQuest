import React from 'react';
import { StyleSheet, Text, View, Pressable, useColorScheme } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { Header } from '../../components/layout/Header';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants/theme';

export default function TasksScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];
  const router = useRouter();

  return (
    <ScreenContainer>
      <Header
        title="Tasks"
        subtitle="Manage and organize your work"
        rightElement={
          <Pressable
            style={[styles.actionButton, { backgroundColor: theme.primary }]}
            onPress={() => router.push('/task/new')}
          >
            <Ionicons name="add" size={20} color="#FFFFFF" />
          </Pressable>
        }
      />

      <View style={styles.container}>
        <View style={[styles.emptyCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Ionicons name="checkbox-outline" size={48} color={theme.textMuted} />
          <Text style={[styles.emptyTitle, { color: theme.text }]}>No tasks yet</Text>
          <Text style={[styles.emptyDescription, { color: theme.textSecondary }]}>
            Create your first task to get started organizing your day.
          </Text>
          <Pressable
            style={[styles.createBtn, { backgroundColor: theme.primary }]}
            onPress={() => router.push('/task/new')}
          >
            <Text style={styles.createBtnText}>Create Task</Text>
          </Pressable>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    justifyContent: 'center',
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    alignItems: 'center',
  },
  emptyTitle: {
    ...Typography.subheading,
    marginTop: Spacing.md,
  },
  emptyDescription: {
    ...Typography.body,
    textAlign: 'center',
    marginTop: Spacing.xs,
    marginBottom: Spacing.lg,
  },
  createBtn: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
  },
  createBtnText: {
    ...Typography.bodyBold,
    color: '#FFFFFF',
  },
});
