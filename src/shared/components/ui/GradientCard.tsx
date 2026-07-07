import React from 'react';
import { Pressable, View, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { haptics } from '@/shared/utils/haptics.utils';
import { colors } from '@config/colors';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const g = colors.gradient;
const VARIANTS = {
  success: {
    colors: [g['success-from'], g['success-to']] as const,
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
  warning: {
    colors: [g['warning-from'], g['warning-to']] as const,
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
  danger: {
    colors: [g['danger-from'], g['danger-to']] as const,
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
  primary: {
    colors: [g['primary-from'], g['primary-to']] as const,
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
  neutral: {
    colors: [g['neutral-from'], g['neutral-to']] as const,
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
  accent: {
    colors: [g['sage-from'], g['sage-to']] as const,
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
} as const;

export interface GradientCardProps {
  variant?: keyof typeof VARIANTS;
  children: React.ReactNode;
  onPress?: () => void;
  animated?: boolean;
  haptic?: boolean;
  className?: string;
  style?: ViewStyle;
  contentClassName?: string;
}

export function GradientCard({
  variant = 'primary',
  children,
  onPress,
  animated = true,
  haptic = true,
  className = '',
  style,
  contentClassName = '',
}: GradientCardProps) {
  const scale = useSharedValue(1);
  const variantStyle = VARIANTS[variant];

  const handlePressIn = () => {
    if (animated && onPress) {
      scale.value = withSpring(0.98, { damping: 15 });
    }
  };

  const handlePressOut = () => {
    if (animated && onPress) {
      scale.value = withSpring(1, { damping: 15 });
    }
  };

  const handlePress = () => {
    if (onPress) {
      if (haptic) {
        haptics.light();
      }
      onPress();
    }
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const content = (
    <LinearGradient
      colors={[...variantStyle.colors]}
      start={variantStyle.start}
      end={variantStyle.end}
      style={[styles.gradient, style]}
    >
      <View className={`p-4 ${contentClassName}`}>
        {children}
      </View>
    </LinearGradient>
  );

  if (onPress) {
    return (
      <AnimatedPressable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        className={className}
        style={[styles.container, animatedStyle]}
      >
        {content}
      </AnimatedPressable>
    );
  }

  return (
    <View className={className} style={styles.container}>
      {content}
    </View>
  );
}

// Lighter gradient card variant for non-hero uses
export function GradientCardLight({
  variant = 'primary',
  children,
  onPress,
  className = '',
  contentClassName = '',
}: Omit<GradientCardProps, 'style'>) {
  const variantColors = {
    success: ['rgba(45, 90, 74, 0.1)', 'rgba(31, 64, 52, 0.15)'],
    warning: ['rgba(212, 165, 116, 0.12)', 'rgba(184, 115, 51, 0.16)'],
    danger: ['rgba(181, 69, 72, 0.1)', 'rgba(154, 58, 61, 0.15)'],
    primary: ['rgba(45, 90, 74, 0.1)', 'rgba(24, 51, 41, 0.15)'],
    neutral: ['rgba(87, 83, 78, 0.1)', 'rgba(68, 64, 60, 0.15)'],
    accent: ['rgba(135, 168, 120, 0.12)', 'rgba(107, 139, 94, 0.16)'],
  } as const;

  return (
    <GradientCard
      variant={variant}
      onPress={onPress}
      className={className}
      contentClassName={contentClassName}
      style={{ opacity: 1 }}
    >
      <LinearGradient
        colors={[...variantColors[variant]]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      {children}
    </GradientCard>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  gradient: {
    borderRadius: 16,
  },
});
