import React from 'react';
import { StyleSheet, Text, View, Pressable, useColorScheme } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants/theme';

export default function ProjectDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];
  const router = useRouter();

  return (
    <ScreenContainer>
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <Pressable
          style={[styles.iconButton, { backgroundColor: theme.surface }]}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={20} color={theme.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Project Details</Text>
        <View style={styles.placeholderSpace} />
      </View>

      <View style={styles.body}>
        <View style={[styles.placeholderCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Ionicons name="folder-open-outline" size={40} color={theme.primary} />
          <Text style={[styles.title, { color: theme.text }]}>Project Detail Placeholder</Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Viewing project details for ID: <Text style={{ fontWeight: '700' }}>{id ?? 'unknown'}</Text>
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
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderSpace: {
    width: 36,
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
