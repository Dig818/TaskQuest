import React from 'react';
import { StyleSheet, Text, View, Pressable, useColorScheme } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { Header } from '../../components/layout/Header';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants/theme';

export default function SettingsScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];

  return (
    <ScreenContainer>
      <Header title="Settings" subtitle="App preferences and info" />

      <View style={styles.container}>
        {/* Appearance Group */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>APPEARANCE</Text>
          <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <View style={styles.row}>
              <View style={styles.rowLeft}>
                <Ionicons name="moon-outline" size={20} color={theme.primary} />
                <Text style={[styles.rowText, { color: theme.text }]}>Active System Theme</Text>
              </View>
              <Text style={[styles.rowValue, { color: theme.textSecondary }]}>
                {colorScheme === 'dark' ? 'Dark' : 'Light'}
              </Text>
            </View>
          </View>
        </View>

        {/* Data & Storage */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>DATA & STORAGE</Text>
          <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <View style={styles.row}>
              <View style={styles.rowLeft}>
                <Ionicons name="server-outline" size={20} color={theme.primary} />
                <Text style={[styles.rowText, { color: theme.text }]}>Local Engine</Text>
              </View>
              <Text style={[styles.rowValue, { color: theme.textSecondary }]}>SQLite Ready</Text>
            </View>
            <View style={[styles.divider, { backgroundColor: theme.border }]} />
            <Pressable style={styles.row} onPress={() => {}}>
              <View style={styles.rowLeft}>
                <Ionicons name="trash-outline" size={20} color={theme.danger} />
                <Text style={[styles.rowText, { color: theme.danger }]}>Reset Local Data</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={theme.textMuted} />
            </Pressable>
          </View>
        </View>

        {/* App Info */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>ABOUT</Text>
          <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <View style={styles.row}>
              <View style={styles.rowLeft}>
                <Ionicons name="information-circle-outline" size={20} color={theme.primary} />
                <Text style={[styles.rowText, { color: theme.text }]}>TaskFlow Version</Text>
              </View>
              <Text style={[styles.rowValue, { color: theme.textSecondary }]}>v1.0.0 (Phase 1)</Text>
            </View>
          </View>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    ...Typography.label,
    marginBottom: Spacing.xs,
    marginLeft: Spacing.xs,
  },
  card: {
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.md,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  rowText: {
    ...Typography.body,
  },
  rowValue: {
    ...Typography.body,
  },
  divider: {
    height: 1,
  },
});
