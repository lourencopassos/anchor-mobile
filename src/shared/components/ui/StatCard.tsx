import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { Icon } from './Icon';
import { colors } from '@config/colors';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export interface StatCardProps {
  label: string;
  value: string | number;
  icon: string;
  iconColor?: string;
  trend?: {
    value: number;
    direction: 'up' | 'down' | 'neutral';
  };
  variant?: 'default' | 'highlighted' | 'compact';
  onPress?: () => void;
  className?: string;
}

export function StatCard({
  label,
  value,
  icon,
  iconColor = colors.primary.DEFAULT,
  trend,
  variant = 'default',
  onPress,
  className = '',
}: StatCardProps) {
  const scale = useSharedValue(1);

  const handlePressIn = () => {
    if (onPress) {
      scale.value = withSpring(0.95, { damping: 15 });
    }
  };

  const handlePressOut = () => {
    if (onPress) {
      scale.value = withSpring(1, { damping: 15 });
    }
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const getTrendIcon = () => {
    if (!trend) return null;
    switch (trend.direction) {
      case 'up':
        return { icon: 'trending-up', color: colors.primary[400] };
      case 'down':
        return { icon: 'trending-down', color: colors.error.DEFAULT };
      default:
        return { icon: 'remove', color: colors.neutral[400] };
    }
  };

  const trendInfo = getTrendIcon();

  const isCompact = variant === 'compact';
  const isHighlighted = variant === 'highlighted';

  // Compact cards (e.g. the home 3-across StatsRow) use a vertical layout so the
  // label gets the full card width and never truncates ("Succ..." bug).
  if (isCompact) {
    const compactContent = (
      <View
        style={[styles.container, styles.compact]}
        className={`bg-white ${className}`}
      >
        <View style={[styles.iconContainerCompact, { backgroundColor: `${iconColor}15` }]}>
          <Icon name={icon} size="sm" color={iconColor} />
        </View>
        <Text style={[styles.value, styles.valueCompact]} className="text-neutral-900" numberOfLines={1}>
          {value}
        </Text>
        <Text style={[styles.label, styles.labelCompact, styles.labelCompactCenter]} className="text-neutral-500" numberOfLines={1}>
          {label}
        </Text>
      </View>
    );
    if (onPress) {
      return (
        <AnimatedPressable onPress={onPress} onPressIn={handlePressIn} onPressOut={handlePressOut} style={animatedStyle}>
          {compactContent}
        </AnimatedPressable>
      );
    }
    return compactContent;
  }

  const content = (
    <View
      style={[
        styles.container,
        isHighlighted && styles.highlighted,
      ]}
      className={`bg-white ${className}`}
    >
      <View style={[styles.iconContainer, { backgroundColor: `${iconColor}15` }]}>
        <Icon name={icon} size="md" color={iconColor} />
      </View>
      <View style={styles.content}>
        <Text
          style={styles.value}
          className="text-neutral-900"
          numberOfLines={1}
        >
          {value}
        </Text>
        <View style={styles.labelRow}>
          <Text
            style={styles.label}
            className="text-neutral-500"
            numberOfLines={1}
          >
            {label}
          </Text>
          {trend && trendInfo && (
            <View style={styles.trendContainer}>
              <Icon name={trendInfo.icon} size="xs" color={trendInfo.color} />
              <Text style={[styles.trendValue, { color: trendInfo.color }]}>
                {Math.abs(trend.value)}%
              </Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );

  if (onPress) {
    return (
      <AnimatedPressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={animatedStyle}
      >
        {content}
      </AnimatedPressable>
    );
  }

  return content;
}

// Horizontal row of stat cards
export function StatsRow({
  stats,
  className = '',
}: {
  stats: Array<Omit<StatCardProps, 'variant'>>;
  className?: string;
}) {
  return (
    <View className={`flex-row gap-3 ${className}`}>
      {stats.map((stat, index) => (
        <View key={index} style={styles.statItem}>
          <StatCard {...stat} variant="compact" />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  highlighted: {
    borderWidth: 2,
    borderColor: colors.primary.DEFAULT,
  },
  compact: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  iconContainerCompact: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  labelCompactCenter: {
    textAlign: 'center',
    flex: 0,
  },
  content: {
    flex: 1,
  },
  value: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 2,
  },
  valueCompact: {
    fontSize: 16,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    fontSize: 13,
    flex: 1,
  },
  labelCompact: {
    fontSize: 11,
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  trendValue: {
    fontSize: 11,
    fontWeight: '600',
  },
  statItem: {
    flex: 1,
  },
});
