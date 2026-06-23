/**
 * Warm, soft visual identity for the app.
 * Cream backgrounds, terracotta accent, olive "done" state and warm neutrals.
 * Centralized so the whole app stays consistent and easy to retheme.
 */
export const colors = {
  // Surfaces
  background: '#F4EFE6', // warm cream
  surface: '#FFFDF8', // off-white card
  surfaceSunken: '#EDE6D8', // inset / pressed
  border: '#E7DECE', // soft beige hairline

  // Text
  text: '#2B2622', // warm near-black
  textMuted: '#8C8275', // warm gray

  // Accent (terracotta)
  accent: '#E07A5F',
  accentDark: '#C9684F',
  accentSoft: '#F8E5DC', // pale terracotta fill

  // Status: done (olive)
  done: '#6F8F5F',
  doneSoft: '#E7EDDB',

  // Status: active (warm sand)
  pending: '#B07A3C',
  pendingSoft: '#F3E7CF',

  danger: '#B5462F',
  white: '#FFFFFF',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radius = {
  sm: 10,
  md: 16,
  lg: 22,
  pill: 999,
} as const;

/**
 * Soft, warm shadow used instead of hard borders to give a cozy, lifted feel.
 * Includes Android elevation so it renders on both platforms.
 */
export const softShadow = {
  shadowColor: '#8A6E54',
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.12,
  shadowRadius: 12,
  elevation: 2,
} as const;
