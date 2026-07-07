import React from 'react';
import { View, Platform, StyleSheet } from 'react-native';
import { colors } from '@config/colors';

/**
 * AppShell centers the app in a phone-width frame on web (the app is a mobile-first
 * PWA), so it doesn't stretch edge-to-edge on desktop browsers. On native it renders
 * children directly (no-op / zero overhead). Wraps the whole app — content AND the
 * bottom tab bar — so everything stays aligned inside the frame.
 */
const MAX_WIDTH = 480;

export function AppShell({ children }: { children: React.ReactNode }) {
  if (Platform.OS !== 'web') {
    return <>{children}</>;
  }

  return (
    <View style={styles.backdrop}>
      <View style={styles.frame}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.neutral[100],
  },
  frame: {
    flex: 1,
    width: '100%',
    maxWidth: MAX_WIDTH,
    // Positioning context so the absolute bottom tab bar aligns to the frame
    // (not the full viewport) on desktop.
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: colors.surface.DEFAULT,
    // On desktop the frame reads as a device; on phone widths it's full-bleed.
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
  },
});
