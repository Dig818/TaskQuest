import React from 'react';
import { StyleSheet, Text, View, Pressable, useColorScheme } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { Header } from '../../components/layout/Header';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants/theme';

export default function HomeScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];
  const router = useRouter();

  return (
    <ScreenContainer>
      <Header
        title="Dashboard"
        subtitle="Welcome to TaskFlow"
        rightElement={
          <Pressable
            style={[styles.addButton, { backgroundColor: theme.primary }]}
            onPress={() => router.push('/task/new')}
            accessibilityLabel="Quick Add Task"
          >
            <Ionicons name="add" size={20} color="#FFFFFF" />
          </Pressable>
        }
      />

      <View style={styles.content}>
        {/* Metric Cards Row */}
        <View style={styles.statsRow}>
          <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.statNumber, { color: theme.primary }]}>0</Text>
            <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Today&apos;s Tasks</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.statNumber, { color: theme.success }]}>0</Text>
            <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Completed</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.statNumber, { color: theme.text }]}>0</Text>
            <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Remaining</Text>
          </View>
        </View>

        {/* Section Banner Placeholder */}
        <View style={[styles.banner, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <View style={styles.bannerHeader}>
            <Ionicons name="sparkles" size={20} color={theme.primary} />
            <Text style={[styles.bannerTitle, { color: theme.text }]}>Phase 1 — Foundation Active</Text>
          </View>
          <Text style={[styles.bannerText, { color: theme.textSecondary }]}>
            Navigation, design tokens, Expo Router, and themes are initialized. Ready for Phase 2 UI components.
          </Text>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  statCard: {
    flex: 1,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  statNumber: {
    ...Typography.heading,
  },
  statLabel: {
    ...Typography.caption,
    marginTop: Spacing.xs,
  },
  banner: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
  },
  bannerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginBottom: Spacing.xs,
  },
  bannerTitle: {
    ...Typography.subheading,
  },
  bannerText: {
    ...Typography.body,
    marginTop: Spacing.xs,
  },
});
