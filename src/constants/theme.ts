export const Colors = {
  light: {
    background: '#F8FAFC',
    surface: '#FFFFFF',
    card: '#FFFFFF',
    text: '#0F172A',
    textSecondary: '#64748B',
    textMuted: '#94A3B8',
    border: '#E2E8F0',
    primary: '#4F46E5',
    primaryLight: '#EEF2FF',
    success: '#10B981',
    successLight: '#ECFDF5',
    warning: '#F59E0B',
    warningLight: '#FFFBEB',
    danger: '#EF4444',
    dangerLight: '#FEF2F2',
    tabBar: '#FFFFFF',
    tabBarBorder: '#E2E8F0',
    activeTab: '#4F46E5',
    inactiveTab: '#94A3B8',
  },
  dark: {
    background: '#0F172A',
    surface: '#1E293B',
    card: '#1E293B',
    text: '#F8FAFC',
    textSecondary: '#94A3B8',
    textMuted: '#64748B',
    border: '#334155',
    primary: '#6366F1',
    primaryLight: '#1E1B4B',
    success: '#34D399',
    successLight: '#064E3B',
    warning: '#FBBF24',
    warningLight: '#78350F',
    danger: '#F87171',
    dangerLight: '#7F1D1D',
    tabBar: '#0F172A',
    tabBarBorder: '#1E293B',
    activeTab: '#818CF8',
    inactiveTab: '#64748B',
  },
};

export const PriorityColors = {
  low: {
    light: { bg: '#ECFDF5', text: '#059669', border: '#A7F3D0' },
    dark: { bg: '#064E3B', text: '#34D399', border: '#047857' },
  },
  medium: {
    light: { bg: '#FFFBEB', text: '#D97706', border: '#FDE68A' },
    dark: { bg: '#78350F', text: '#FBBF24', border: '#B45309' },
  },
  high: {
    light: { bg: '#FEF2F2', text: '#DC2626', border: '#FECACA' },
    dark: { bg: '#7F1D1D', text: '#F87171', border: '#B91C1C' },
  },
};

export const Typography = {
  display: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '700' as const,
  },
  heading: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '600' as const,
  },
  subheading: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '600' as const,
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '400' as const,
  },
  bodyBold: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '600' as const,
  },
  caption: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '400' as const,
  },
  label: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600' as const,
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
  '3xl': 48,
};

export const BorderRadius = {
  sm: 6,
  md: 10,
  lg: 16,
  full: 9999,
};
