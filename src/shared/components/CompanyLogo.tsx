import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import type { CompanyId } from '../../data/models/company.model';
import { typography } from '../theme';

interface Props {
  companyId: CompanyId;
  logoUrl?: string | number;
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  onDark?: boolean;
}

const FALLBACK: Record<CompanyId, { letters: string; name: string }> = {
  cenit:  { letters: 'CN', name: 'CENIT' },
  ocensa: { letters: 'OC', name: 'OCENSA' },
  roche:  { letters: 'RC', name: 'ROCHE' },
};

const SIZES = {
  sm: { container: 40, imgH: 28,  font: 13, showName: false },
  md: { container: 72, imgH: 44,  font: 20, showName: true  },
  lg: { container: 96, imgH: 60,  font: 28, showName: true  },
};

export function CompanyLogo({ companyId, logoUrl, size = 'md', color = '#FFFFFF', onDark = true }: Props) {
  const cfg = FALLBACK[companyId];
  const s   = SIZES[size];
  const hasImage = !!logoUrl;

  return (
    <View style={styles.wrapper}>
      {hasImage ? (
        <View style={[styles.imgBox, { width: s.container, height: s.container }]}>
          <Image
            source={typeof logoUrl === 'string' ? { uri: logoUrl } : logoUrl}
            style={[styles.img, { width: s.container - 8, height: s.imgH }]}
            resizeMode="contain"
            tintColor={onDark ? '#FFFFFF' : undefined}
          />
        </View>
      ) : (
        <View
          style={[
            styles.letterBox,
            {
              width: s.container,
              height: s.container,
              borderRadius: s.container * 0.22,
              borderColor: `${color}35`,
            },
          ]}
        >
          <Text style={[styles.letters, { fontSize: s.font, color }]}>
            {cfg.letters}
          </Text>
        </View>
      )}

      {s.showName && (
        <Text style={[styles.name, { color }]}>{cfg.name}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { alignItems: 'center' },
  imgBox: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  img: {
    borderRadius: 4,
  },
  letterBox: {
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  letters: {
    fontWeight: typography.fontWeights.bold,
    letterSpacing: 2,
  },
  name: {
    marginTop: 6,
    fontSize: typography.fontSizes.xs,
    fontWeight: typography.fontWeights.bold,
    letterSpacing: 4,
  },
});
