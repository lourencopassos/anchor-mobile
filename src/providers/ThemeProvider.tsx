import React from 'react';

/**
 * The app is light-mode only for now (a mobile-first PWA). This provider is a
 * thin passthrough kept as a mount point for a future theming system; it no
 * longer pulls in the stale Material palette that used to live in
 * src/config/theme.ts. Brand tokens live in src/config/colors.js + tailwind.config.js.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
