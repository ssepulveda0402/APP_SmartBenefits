import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../../../store/auth.store';
import { beneficiaryService } from '../../../data/services/beneficiary.service';
import type { Beneficiary } from '../../../data/models/beneficiary.model';
import { spacing, typography, radius, shadows, baseColors } from '../../../shared/theme';

const RELATIONSHIP_ICONS: Record<string, string> = {
  'Cónyuge': 'heart',
  'Hijo(a)': 'person',
  'Padre': 'people',
  'Madre': 'people',
  'Hermano(a)': 'people-outline',
  'Otro': 'person-outline',
};

function BeneficiaryCard({
  beneficiary,
  primaryColor,
  onPress,
}: {
  beneficiary: Beneficiary;
  primaryColor: string;
  onPress: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const iconName = RELATIONSHIP_ICONS[beneficiary.relationship] ?? 'person-outline';

  return (
    <TouchableOpacity
      style={[styles.card, shadows.sm]}
      onPress={() => setExpanded(!expanded)}
      activeOpacity={0.9}
    >
      <View style={styles.cardHeader}>
        <View style={[styles.avatarBox, { backgroundColor: `${primaryColor}15` }]}>
          <Text style={[styles.avatarInitials, { color: primaryColor }]}>
            {beneficiary.firstName[0]}{beneficiary.lastName[0]}
          </Text>
        </View>
        <View style={styles.mainInfo}>
          <Text style={styles.fullName}>
            {beneficiary.firstName} {beneficiary.lastName}
          </Text>
          <View style={styles.metaRow}>
            <View style={[styles.relationshipChip, { backgroundColor: `${primaryColor}12` }]}>
              <Ionicons name={iconName as any} size={11} color={primaryColor} />
              <Text style={[styles.relationshipText, { color: primaryColor }]}>
                {beneficiary.relationship}
              </Text>
            </View>
            <Text style={styles.ageText}>{beneficiary.age} años</Text>
          </View>
        </View>
        <Ionicons
          name={expanded ? 'chevron-up' : 'chevron-down'}
          size={16}
          color={baseColors.gray400}
        />
      </View>

      {expanded && (
        <View style={styles.expandedContent}>
          <View style={styles.expandedDivider} />
          <View style={styles.fixedFields}>
            <View style={styles.fieldRow}>
              <Ionicons name="calendar-outline" size={14} color={baseColors.gray400} />
              <Text style={styles.fieldLabel}>Fecha de nacimiento</Text>
              <Text style={styles.fieldValue}>{beneficiary.birthDate}</Text>
            </View>
          </View>
          {beneficiary.dynamicFields.length > 0 && (
            <>
              <View style={styles.dynamicSeparator}>
                <View style={styles.dynamicSeparatorLine} />
                <Text style={styles.dynamicSeparatorText}>Información adicional</Text>
                <View style={styles.dynamicSeparatorLine} />
              </View>
              {beneficiary.dynamicFields.map((field) => (
                <View key={field.key} style={styles.fieldRow}>
                  <Ionicons
                    name="ellipse-outline"
                    size={14}
                    color={baseColors.gray400}
                  />
                  <Text style={styles.fieldLabel}>{field.label}</Text>
                  <Text style={styles.fieldValue}>{field.value}</Text>
                </View>
              ))}
            </>
          )}
        </View>
      )}
    </TouchableOpacity>
  );
}

export function BeneficiariesScreen() {
  const { session, company } = useAuthStore();
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session) return;
    beneficiaryService.getBeneficiaries(session.user.id).then((data) => {
      setBeneficiaries(data);
      setLoading(false);
    });
  }, [session]);

  if (!company || !session) return null;
  const theme = company.theme;

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.primary }]}>
        <Text style={styles.headerTitle}>Beneficiarios</Text>
        <Text style={styles.headerSubtitle}>Grupo familiar registrado</Text>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{beneficiaries.length}</Text>
            <Text style={styles.statLabel}>Registrados</Text>
          </View>
        </View>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.primary} />
          <Text style={styles.loadingText}>Cargando beneficiarios...</Text>
        </View>
      ) : (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.listHeader}>
            <Text style={styles.listTitle}>
              {beneficiaries.length} beneficiario{beneficiaries.length !== 1 ? 's' : ''} registrado{beneficiaries.length !== 1 ? 's' : ''}
            </Text>
            <Text style={styles.listHint}>Toque una tarjeta para ver detalles</Text>
          </View>

          {beneficiaries.map((b) => (
            <BeneficiaryCard
              key={b.id}
              beneficiary={b}
              primaryColor={theme.primary}
              onPress={() => {}}
            />
          ))}

          <View style={styles.disclaimer}>
            <Ionicons name="information-circle-outline" size={14} color={baseColors.gray400} />
            <Text style={styles.disclaimerText}>
              Para modificar los beneficiarios, comuníquese con su área de Recursos Humanos.
            </Text>
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingTop: 60,
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  headerTitle: {
    fontSize: typography.fontSizes.xxl,
    fontWeight: typography.fontWeights.bold,
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: typography.fontSizes.sm,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 3,
    marginBottom: spacing.lg,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: radius.md,
    padding: spacing.md,
  },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: {
    fontSize: typography.fontSizes.xl,
    fontWeight: typography.fontWeights.bold,
    color: '#FFFFFF',
  },
  statLabel: {
    fontSize: typography.fontSizes.xs,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginHorizontal: spacing.sm,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
  },
  loadingText: {
    fontSize: typography.fontSizes.sm,
    color: baseColors.gray500,
  },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  listHeader: { marginBottom: spacing.md },
  listTitle: {
    fontSize: typography.fontSizes.md,
    fontWeight: typography.fontWeights.semibold,
    color: baseColors.gray800,
  },
  listHint: {
    fontSize: typography.fontSizes.xs,
    color: baseColors.gray400,
    marginTop: 2,
  },
  card: {
    backgroundColor: baseColors.white,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  avatarInitials: {
    fontSize: typography.fontSizes.lg,
    fontWeight: typography.fontWeights.bold,
  },
  mainInfo: { flex: 1 },
  fullName: {
    fontSize: typography.fontSizes.md,
    fontWeight: typography.fontWeights.semibold,
    color: baseColors.gray900,
    marginBottom: 5,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    flexWrap: 'wrap',
  },
  relationshipChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.round,
  },
  relationshipText: {
    fontSize: typography.fontSizes.xs,
    fontWeight: typography.fontWeights.semibold,
  },
  ageText: {
    fontSize: typography.fontSizes.xs,
    color: baseColors.gray500,
  },
  primaryBadge: {
    backgroundColor: baseColors.successLight,
    paddingHorizontal: spacing.xs,
    paddingVertical: 1,
    borderRadius: radius.round,
  },
  primaryText: {
    fontSize: typography.fontSizes.xs,
    color: baseColors.success,
    fontWeight: typography.fontWeights.semibold,
  },
  rightColumn: { alignItems: 'flex-end' },
  coveragePercent: {
    fontSize: typography.fontSizes.xl,
    fontWeight: typography.fontWeights.bold,
  },
  coverageLabel: {
    fontSize: typography.fontSizes.xs,
    color: baseColors.gray400,
  },
  chevron: { marginTop: spacing.xs },
  expandedContent: { marginTop: spacing.sm },
  expandedDivider: {
    height: 1,
    backgroundColor: baseColors.gray100,
    marginBottom: spacing.md,
  },
  fixedFields: { marginBottom: spacing.xs },
  fieldRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.xs + 1,
  },
  fieldLabel: {
    flex: 1,
    fontSize: typography.fontSizes.sm,
    color: baseColors.gray600,
  },
  fieldValue: {
    fontSize: typography.fontSizes.sm,
    fontWeight: typography.fontWeights.medium,
    color: baseColors.gray800,
    maxWidth: '45%',
    textAlign: 'right',
  },
  dynamicSeparator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.sm,
    gap: spacing.sm,
  },
  dynamicSeparatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: baseColors.gray100,
  },
  dynamicSeparatorText: {
    fontSize: typography.fontSizes.xs,
    color: baseColors.gray400,
    fontWeight: typography.fontWeights.medium,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  disclaimer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.xs,
    marginTop: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
  disclaimerText: {
    flex: 1,
    fontSize: typography.fontSizes.xs,
    color: baseColors.gray400,
    lineHeight: 18,
  },
});
