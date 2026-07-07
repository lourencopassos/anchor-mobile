import React from 'react';
import { Text as RNText, TextProps as RNTextProps } from 'react-native';

/**
 * Typography primitive bound to the brand's semantic font-size scale
 * (tailwind.config.js `fontSize`) and the two brand families:
 *   - Fraunces (display serif)  — reserved for `display` / `headline`
 *   - Plus Jakarta Sans (body)  — everything else
 *
 * Additive: new UI should use <Text variant=… />. Existing raw <RNText> +
 * inline `fontFamily` usages migrate to this opportunistically.
 *
 * Usage:
 *   <Text variant="headline">Your progress</Text>
 *   <Text variant="body" color="neutral-500">Subtitle</Text>
 *   <Text variant="title" weight="bold" font="display">Serif heading</Text>
 */
type Variant =
  | 'display' | 'headline' | 'title'
  | 'body-lg' | 'body' | 'caption' | 'micro' | 'overline';
type Weight = 'regular' | 'medium' | 'semibold' | 'bold';
type Font = 'sans' | 'display' | 'mono';

const VARIANT_CLASS: Record<Variant, string> = {
  display: 'text-display',
  headline: 'text-headline',
  title: 'text-title',
  'body-lg': 'text-body-lg',
  body: 'text-body',
  caption: 'text-caption',
  micro: 'text-micro',
  overline: 'text-overline',
};

// Font family names as registered in app/_layout.tsx (underscore convention).
const FONT: Record<Font, Record<Weight, string>> = {
  sans: {
    regular: 'PlusJakartaSans_400Regular',
    medium: 'PlusJakartaSans_500Medium',
    semibold: 'PlusJakartaSans_600SemiBold',
    bold: 'PlusJakartaSans_700Bold',
  },
  display: {
    regular: 'Fraunces_400Regular',
    medium: 'Fraunces_500Medium',
    semibold: 'Fraunces_600SemiBold',
    bold: 'Fraunces_700Bold',
  },
  // JetBrainsMono is not loaded yet — fall back to sans so numbers still render.
  mono: {
    regular: 'PlusJakartaSans_400Regular',
    medium: 'PlusJakartaSans_500Medium',
    semibold: 'PlusJakartaSans_600SemiBold',
    bold: 'PlusJakartaSans_700Bold',
  },
};

export interface TextProps extends RNTextProps {
  variant?: Variant;
  weight?: Weight;
  /** Defaults to Fraunces for display/headline, Plus Jakarta Sans otherwise. */
  font?: Font;
  /** Brand color token suffix, e.g. 'neutral-900', 'primary', 'error', 'info-700'. */
  color?: string;
  className?: string;
}

export function Text({
  variant = 'body',
  weight = 'regular',
  font,
  color = 'neutral-900',
  className = '',
  style,
  children,
  ...rest
}: TextProps) {
  const resolvedFont: Font =
    font ?? (variant === 'display' || variant === 'headline' ? 'display' : 'sans');
  const classes = `${VARIANT_CLASS[variant]} text-${color} ${className}`.trim();
  return (
    <RNText
      className={classes}
      style={[{ fontFamily: FONT[resolvedFont][weight] }, style]}
      {...rest}
    >
      {children}
    </RNText>
  );
}
