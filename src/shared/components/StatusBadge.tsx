import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { baseColors, typography, spacing, radius } from '../theme';

type Status = 'active' | 'expiring' | 'expired' | 'suspended' | 'pending';

interface Props {
  status: Status;
  size?: 'sm' | 'md';
}

const STATUS_CONFIG: Record<Status, { label: string; bg: string; text: string; dot: string }> = {
  active: { label: 'Activo', bg: baseColors.successLight, text: baseColors.success, dot: baseColors.success },
  expiring: { label: 'Por vencer', bg: baseColors.warningLight, text: baseColors.warning, dot: baseColors.warning },
  expired: { label: 'Vencido', bg: baseColors.dangerLight, text: baseColors.danger, dot: baseColors.danger },
  suspended: { label: 'Suspendido', bg: baseColors.dangerLight, text: baseColors.danger, dot: baseColors.danger },
  pending: { label: 'Pendiente', bg: baseColors.infoLight, text: baseColors.info, dot: baseColors.info },
};

export function StatusBadge({ status, size = 'md' }: Props) {
  const config = STATUS_CONFIG[status];
  const isSmall = size === 'sm';

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: config.bg },
        isSmall && styles.badgeSm,
      ]}
    >
      <View style={[styles.dot, { backgroundColor: config.dot }, isSmall && styles.dotSm]} />
      <Text
        style={[
          styles.label,
          { color: config.text },
          isSmall && styles.labelSm,
        ]}
      >
        {config.label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: radius.round,
    alignSelf: 'flex-start',
  },
  badgeSm: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: spacing.xs,
  },
  dotSm: {
    width: 5,
    height: 5,
  },
  label: {
    fontSize: typography.fontSizes.sm,
    fontWeight: typography.fontWeights.semibold,
  },
  labelSm: {
    fontSize: typography.fontSizes.xs,
  },
});
