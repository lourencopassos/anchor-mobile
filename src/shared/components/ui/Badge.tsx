import React from 'react';
import { View, Text } from 'react-native';

type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'info';
type BadgeSize = 'sm' | 'md';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  size?: BadgeSize;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-neutral-200',
  success: 'bg-success-100',
  warning: 'bg-warning-100',
  error: 'bg-error-100',
  info: 'bg-info-100',
};

const variantTextStyles: Record<BadgeVariant, string> = {
  default: 'text-neutral-700',
  success: 'text-success-700',
  warning: 'text-warning-700',
  error: 'text-error-700',
  info: 'text-info-700',
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5',
  md: 'px-3 py-1',
};

const sizeTextStyles: Record<BadgeSize, string> = {
  sm: 'text-xs',
  md: 'text-sm',
};

export function Badge({
  label,
  variant = 'default',
  size = 'md',
}: BadgeProps) {
  return (
    <View
      className={`
        rounded-full
        ${variantStyles[variant]}
        ${sizeStyles[size]}
      `}
    >
      <Text
        className={`
          font-medium
          ${variantTextStyles[variant]}
          ${sizeTextStyles[size]}
        `}
      >
        {label}
      </Text>
    </View>
  );
}
