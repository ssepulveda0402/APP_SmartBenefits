import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../../../store/auth.store';
import { CompanyLogo } from '../../../shared/components/CompanyLogo';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { spacing, typography, radius, shadows, baseColors } from '../../../shared/theme';
import type { PolicyPeriod } from '../../../data/models/auth.model';

function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split('-');
  const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  return `${day} ${months[parseInt(month, 10) - 1]} ${year}`;
}

function PolicyCard({
  policy,
  primaryColor,
  dimmed = false,
}: {
  policy: PolicyPeriod;
  primaryColor: string;
  dimmed?: boolean;
}) {
  const iconColor = dimmed ? baseColors.gray400 : primaryColor;
  const iconBg    = dimmed ? baseColors.gray100  : `${primaryColor}15`;

  return (
    <View style={[styles.policyCard, shadows.md, dimmed && styles.policyCardDimmed]}>
      <View style={styles.policyCardHeader}>
        <View style={styles.policyTypeRow}>
          <View style={[styles.policyIcon, { backgroundColor: iconBg }]}>
            <Ionicons name="document-text" size={18} color={iconColor} />
          </View>
          <View style={styles.policyTypeInfo}>
            <Text style={[styles.policyType, dimmed && styles.textDimmed]} numberOfLines={1}>
              {policy.coverageType}
            </Text>
            <Text style={styles.policyNumber}>{policy.policyNumber}</Text>
          </View>
        </View>
        <StatusBadge status={policy.status} size="sm" />
      </View>

      <View style={styles.policyDivider} />

      <View style={styles.datesRow}>
        <View style={styles.dateBlock}>
          <Text style={styles.dateLabel}>Inicio de Vigencia</Text>
          <Text style={[styles.dateValue, { color: iconColor }]}>
            {formatDate(policy.startDate)}
          </Text>
        </View>
        <View style={styles.dateSeparator}>
          <Ionicons name="arrow-forward" size={14} color={baseColors.gray300} />
        </View>
        <View style={[styles.dateBlock, styles.dateBlockRight]}>
          <Text style={[styles.dateLabel, { textAlign: 'right' }]}>Fin de Vigencia</Text>
          <Text style={[styles.dateValue, { color: iconColor, textAlign: 'right' }]}>
            {formatDate(policy.endDate)}
          </Text>
        </View>
      </View>

      <View style={styles.insurerRow}>
        <Ionicons name="business-outline" size={13} color={baseColors.gray400} />
        <Text style={styles.insurerText}>{policy.insurer}</Text>
        {policy.daysRemaining > 0 && (
          <View style={styles.daysChip}>
            <Text style={styles.daysText}>{policy.daysRemaining} días restantes</Text>
          </View>
        )}
      </View>
    </View>
  );
}

export function HomeScreen() {
  const { session, company, policyPeriods } = useAuthStore();

  if (!session || !company) return null;

  const user      = session.user;
  const theme     = company.theme;
  const firstName = user.fullName.split(' ')[0];

  const activePolicy    = policyPeriods.find((p) => p.status === 'active');
  const historicalPolicies = policyPeriods.filter((p) => p.status !== 'active');

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <LinearGradient colors={theme.gradient} style={styles.headerGradient}>
        <View style={styles.headerContent}>
          <View style={styles.headerTop}>
            <View style={styles.greetingBlock}>
              <Text style={styles.greeting}>Bienvenido,</Text>
              <Text style={styles.userName}>{firstName}</Text>
              <Text style={styles.userPosition}>{user.position}</Text>
            </View>
            <CompanyLogo
              companyId={company.id}
              logoUrl={company.logoUrl}
              size="md"
              color="#FFFFFF"
              onDark
            />
          </View>
          <View style={styles.companyBanner}>
            <Ionicons name="business" size={13} color="rgba(255,255,255,0.65)" />
            <Text style={styles.companyName} numberOfLines={1}>{company.name}</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Vigencia actual */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Vigencia Actual</Text>
        </View>

        {activePolicy ? (
          <PolicyCard policy={activePolicy} primaryColor={theme.primary} />
        ) : (
          <View style={styles.emptyBox}>
            <Ionicons name="alert-circle-outline" size={28} color={baseColors.gray300} />
            <Text style={styles.emptyText}>Sin vigencia activa</Text>
          </View>
        )}

        {/* Vigencias históricas */}
        {historicalPolicies.length > 0 && (
          <>
            <View style={[styles.sectionHeader, { marginTop: spacing.lg }]}>
              <Text style={styles.sectionTitle}>Vigencia Anterior</Text>
            </View>
            {historicalPolicies.map((policy) => (
              <PolicyCard
                key={policy.policyNumber}
                policy={policy}
                primaryColor={theme.primary}
                dimmed
              />
            ))}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerGradient: {
    paddingTop: 60,
    paddingBottom: spacing.xl,
  },
  headerContent: {
    paddingHorizontal: spacing.lg,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  greetingBlock: { flex: 1, marginRight: spacing.md },
  greeting: {
    fontSize: typography.fontSizes.md,
    color: 'rgba(255,255,255,0.7)',
    fontWeight: typography.fontWeights.regular,
  },
  userName: {
    fontSize: typography.fontSizes.xxxl,
    fontWeight: typography.fontWeights.bold,
    color: '#FFFFFF',
    marginTop: 2,
  },
  userPosition: {
    fontSize: typography.fontSizes.sm,
    color: 'rgba(255,255,255,0.65)',
    marginTop: 2,
    fontWeight: typography.fontWeights.medium,
  },
  companyBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  companyName: {
    fontSize: typography.fontSizes.xs,
    color: 'rgba(255,255,255,0.65)',
    flex: 1,
  },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  sectionHeader: {
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    fontSize: typography.fontSizes.md,
    fontWeight: typography.fontWeights.bold,
    color: baseColors.gray800,
  },
  policyCard: {
    backgroundColor: baseColors.white,
    borderRadius: radius.lg,
    padding: spacing.md + 2,
    marginBottom: spacing.md,
  },
  policyCardDimmed: {
    opacity: 0.65,
  },
  policyCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  policyTypeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: spacing.sm,
  },
  policyIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  policyTypeInfo: { flex: 1 },
  policyType: {
    fontSize: typography.fontSizes.md,
    fontWeight: typography.fontWeights.semibold,
    color: baseColors.gray800,
  },
  textDimmed: {
    color: baseColors.gray500,
  },
  policyNumber: {
    fontSize: typography.fontSizes.xs,
    color: baseColors.gray400,
    marginTop: 2,
  },
  policyDivider: {
    height: 1,
    backgroundColor: baseColors.gray100,
    marginVertical: spacing.md,
  },
  datesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  dateBlock: { flex: 1 },
  dateBlockRight: { alignItems: 'flex-end' },
  dateLabel: {
    fontSize: typography.fontSizes.xs,
    color: baseColors.gray400,
    marginBottom: 3,
    fontWeight: typography.fontWeights.medium,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  dateValue: {
    fontSize: typography.fontSizes.md,
    fontWeight: typography.fontWeights.bold,
  },
  dateSeparator: {
    paddingHorizontal: spacing.sm,
  },
  insurerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  insurerText: {
    fontSize: typography.fontSizes.xs,
    color: baseColors.gray400,
    flex: 1,
  },
  daysChip: {
    backgroundColor: baseColors.successLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.round,
  },
  daysText: {
    fontSize: typography.fontSizes.xs,
    color: baseColors.success,
    fontWeight: typography.fontWeights.semibold,
  },
  emptyBox: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.xl,
    backgroundColor: baseColors.white,
    borderRadius: radius.lg,
    marginBottom: spacing.md,
  },
  emptyText: {
    fontSize: typography.fontSizes.sm,
    color: baseColors.gray400,
  },
});
