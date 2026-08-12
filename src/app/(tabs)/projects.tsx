import React from 'react';
import { StyleSheet, Text, View, Pressable, useColorScheme } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { Header } from '../../components/layout/Header';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants/theme';

export default function ProjectsScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];
  const router = useRouter();

  return (
    <ScreenContainer>
      <Header
        title="Projects"
        subtitle="Group and track project progress"
        rightElement={
          <Pressable
            style={[styles.actionButton, { backgroundColor: theme.primary }]}
            onPress={() => router.push('/project/new')}
          >
            <Ionicons name="add" size={20} color="#FFFFFF" />
          </Pressable>
        }
      />

      <View style={styles.container}>
        <View style={[styles.emptyCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Ionicons name="folder-open-outline" size={48} color={theme.textMuted} />
          <Text style={[styles.emptyTitle, { color: theme.text }]}>No projects yet</Text>
          <Text style={[styles.emptyDescription, { color: theme.textSecondary }]}>
            Create a project to organize your tasks into focused areas.
          </Text>
          <Pressable
            style={[styles.createBtn, { backgroundColor: theme.primary }]}
            onPress={() => router.push('/project/new')}
          >
            <Text style={styles.createBtnText}>Create Project</Text>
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
