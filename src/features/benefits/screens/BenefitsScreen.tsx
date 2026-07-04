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
import { benefitService } from '../../../data/services/benefit.service';
import type { Benefit, BenefitCategory } from '../../../data/models/benefit.model';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { spacing, typography, radius, shadows, baseColors } from '../../../shared/theme';

const CATEGORY_ICONS: Record<BenefitCategory, string> = {
  Salud: 'medkit',
  Vida: 'heart',
  Autos: 'car',
  Odontológico: 'happy',
  Visión: 'eye',
  Exequial: 'flower',
  Invalidez: 'accessibility',
  Educación: 'school',
  Transporte: 'bus',
  Accidentes: 'warning',
};

const CATEGORY_COLORS: Record<BenefitCategory, string> = {
  Salud: '#059669',
  Vida: '#DC2626',
  Autos: '#2563EB',
  Odontológico: '#7C3AED',
  Visión: '#0891B2',
  Exequial: '#64748B',
  Invalidez: '#D97706',
  Educación: '#0369A1',
  Transporte: '#4F46E5',
  Accidentes: '#EA580C',
};

function formatCurrency(value: number): string {
  if (value >= 1000000000) {
    return `$${(value / 1000000000).toFixed(1)} Mil M`;
  }
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(0)} M`;
  }
  return `$${value.toLocaleString('es-CO')}`;
}

function formatDate(d: string): string {
  const [year, month, day] = d.split('-');
  const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  return `${day} ${months[parseInt(month, 10) - 1]} ${year}`;
}

function BenefitCard({ benefit, primaryColor }: { benefit: Benefit; primaryColor: string }) {
  const [expanded, setExpanded] = useState(false);
  const catColor = CATEGORY_COLORS[benefit.category];
  const catIcon = CATEGORY_ICONS[benefit.category];

  return (
    <TouchableOpacity
      style={[styles.card, shadows.sm]}
      onPress={() => setExpanded(!expanded)}
      activeOpacity={0.9}
    >
      <View style={styles.cardHeader}>
        <View style={[styles.catIconBox, { backgroundColor: `${catColor}15` }]}>
          <Ionicons name={catIcon as any} size={22} color={catColor} />
        </View>
        <View style={styles.cardInfo}>
          <Text style={styles.benefitName} numberOfLines={2}>{benefit.name}</Text>
          <View style={styles.categoryRow}>
            <View style={[styles.categoryChip, { backgroundColor: `${catColor}12` }]}>
              <Text style={[styles.categoryText, { color: catColor }]}>{benefit.category}</Text>
            </View>
            {benefit.plan && (
              <View style={styles.planChip}>
                <Ionicons name="ribbon-outline" size={10} color={baseColors.gray500} />
                <Text style={styles.planText}>{benefit.plan}</Text>
              </View>
            )}
          </View>
        </View>
        <Ionicons
          name={expanded ? 'chevron-up' : 'chevron-down'}
          size={16}
          color={baseColors.gray400}
        />
      </View>

      <View style={styles.valueRow}>
        <View>
          <Text style={styles.valueLabel}>Valor asegurado</Text>
          <Text style={[styles.valueAmount, { color: primaryColor }]}>
            {formatCurrency(benefit.value)}
          </Text>
        </View>
        <StatusBadge status={benefit.status} size="sm" />
      </View>

      {expanded && (
        <View style={styles.expandedSection}>
          <View style={styles.expandedDivider} />

          <Text style={styles.expandedSectionTitle}>Detalles de cobertura</Text>
          {benefit.coverageDetails.map((detail, i) => (
            <View key={i} style={styles.detailRow}>
              <View style={styles.detailDot} />
              <Text style={styles.detailLabel} numberOfLines={2}>{detail.label}</Text>
              <Text style={styles.detailValue}>{detail.value}</Text>
            </View>
          ))}

          <View style={styles.metaGrid}>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Aseguradora</Text>
              <Text style={styles.metaValue}>{benefit.insurer}</Text>
            </View>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Póliza</Text>
              <Text style={styles.metaValue}>{benefit.policyNumber}</Text>
            </View>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Inicio</Text>
              <Text style={styles.metaValue}>{formatDate(benefit.startDate)}</Text>
            </View>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Vencimiento</Text>
              <Text style={styles.metaValue}>{formatDate(benefit.endDate)}</Text>
            </View>
            {benefit.deductible && (
              <View style={styles.metaItem}>
                <Text style={styles.metaLabel}>Deducible</Text>
                <Text style={styles.metaValue}>{formatCurrency(benefit.deductible)}</Text>
              </View>
            )}
            {benefit.annualLimit && (
              <View style={styles.metaItem}>
                <Text style={styles.metaLabel}>Límite anual</Text>
                <Text style={styles.metaValue}>{formatCurrency(benefit.annualLimit)}</Text>
              </View>
            )}
          </View>

          <View style={styles.descriptionBox}>
            <Ionicons name="information-circle-outline" size={14} color={baseColors.gray400} />
            <Text style={styles.descriptionText}>{benefit.description}</Text>
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
}

export function BenefitsScreen() {
  const { session, company } = useAuthStore();
  const [benefits, setBenefits] = useState<Benefit[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<BenefitCategory | 'Todos'>('Todos');

  useEffect(() => {
    if (!session) return;
    benefitService.getBenefits(session.user.id).then((data) => {
      setBenefits(data);
      setLoading(false);
    });
  }, [session]);

  if (!company || !session) return null;

  const theme = company.theme;
  const categories = ['Todos', ...Array.from(new Set(benefits.map((b) => b.category)))] as (BenefitCategory | 'Todos')[];
  const filtered = activeFilter === 'Todos' ? benefits : benefits.filter((b) => b.category === activeFilter);
  const totalValue = benefits.reduce((acc, b) => acc + b.value, 0);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.primary }]}>
        <Text style={styles.headerTitle}>Mis Beneficios</Text>
        <Text style={styles.headerSubtitle}>Coberturas de seguro adquiridas</Text>
        <View style={styles.totalRow}>
          <View style={styles.totalItem}>
            <Text style={styles.totalValue}>{benefits.length}</Text>
            <Text style={styles.totalLabel}>Beneficios</Text>
          </View>
          <View style={styles.totalDivider} />
          <View style={styles.totalItem}>
            <Text style={styles.totalValue}>{formatCurrency(totalValue)}</Text>
            <Text style={styles.totalLabel}>Cobertura total</Text>
          </View>
          <View style={styles.totalDivider} />
          <View style={styles.totalItem}>
            <Text style={styles.totalValue}>
              {benefits.filter((b) => b.status === 'active').length}
            </Text>
            <Text style={styles.totalLabel}>Activos</Text>
          </View>
        </View>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.primary} />
          <Text style={styles.loadingText}>Cargando beneficios...</Text>
        </View>
      ) : (
        <>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filterScrollWrapper}
            contentContainerStyle={styles.filterScroll}
          >
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.filterChip,
                  activeFilter === cat && { backgroundColor: theme.primary },
                ]}
                onPress={() => setActiveFilter(cat)}
              >
                {cat !== 'Todos' && (
                  <Ionicons
                    name={CATEGORY_ICONS[cat as BenefitCategory] as any}
                    size={10}
                    color={activeFilter === cat ? '#FFFFFF' : baseColors.gray500}
                  />
                )}
                <Text
                  style={[
                    styles.filterText,
                    activeFilter === cat && { color: '#FFFFFF', fontWeight: typography.fontWeights.semibold },
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.listSummary}>
              {filtered.length} beneficio{filtered.length !== 1 ? 's' : ''} · Toque para ver detalles
            </Text>
            {filtered.map((benefit) => (
              <BenefitCard
                key={benefit.id}
                benefit={benefit}
                primaryColor={theme.primary}
              />
            ))}
          </ScrollView>
        </>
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
  totalRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: radius.md,
    padding: spacing.md,
  },
  totalItem: { flex: 1, alignItems: 'center' },
  totalValue: {
    fontSize: typography.fontSizes.xl,
    fontWeight: typography.fontWeights.bold,
    color: '#FFFFFF',
  },
  totalLabel: {
    fontSize: typography.fontSizes.xs,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 2,
  },
  totalDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginHorizontal: spacing.sm,
  },
  filterScrollWrapper: {
    maxHeight: 40,
  },
  filterScroll: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs,
    gap: spacing.xs,
    alignItems: 'center',
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: radius.round,
    backgroundColor: baseColors.gray100,
  },
  filterText: {
    fontSize: typography.fontSizes.xs,
    color: baseColors.gray600,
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
    paddingBottom: spacing.xxl,
  },
  listSummary: {
    fontSize: typography.fontSizes.xs,
    color: baseColors.gray400,
    marginBottom: spacing.md,
    fontWeight: typography.fontWeights.medium,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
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
    marginBottom: spacing.sm,
  },
  catIconBox: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  cardInfo: { flex: 1, marginRight: spacing.sm },
  benefitName: {
    fontSize: typography.fontSizes.md,
    fontWeight: typography.fontWeights.semibold,
    color: baseColors.gray900,
    marginBottom: 5,
    lineHeight: 20,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    flexWrap: 'wrap',
  },
  categoryChip: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.round,
  },
  categoryText: {
    fontSize: typography.fontSizes.xs,
    fontWeight: typography.fontWeights.semibold,
  },
  planChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: baseColors.gray100,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.round,
  },
  planText: {
    fontSize: typography.fontSizes.xs,
    color: baseColors.gray500,
    fontWeight: typography.fontWeights.medium,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  valueLabel: {
    fontSize: typography.fontSizes.xs,
    color: baseColors.gray400,
    marginBottom: 2,
    fontWeight: typography.fontWeights.medium,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  valueAmount: {
    fontSize: typography.fontSizes.xl,
    fontWeight: typography.fontWeights.bold,
  },
  expandedSection: { marginTop: spacing.xs },
  expandedDivider: {
    height: 1,
    backgroundColor: baseColors.gray100,
    marginVertical: spacing.md,
  },
  expandedSectionTitle: {
    fontSize: typography.fontSizes.xs,
    color: baseColors.gray400,
    fontWeight: typography.fontWeights.semibold,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.sm,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  detailDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: baseColors.gray300,
    marginTop: 6,
  },
  detailLabel: {
    flex: 1,
    fontSize: typography.fontSizes.sm,
    color: baseColors.gray600,
    lineHeight: 18,
  },
  detailValue: {
    fontSize: typography.fontSizes.sm,
    fontWeight: typography.fontWeights.semibold,
    color: baseColors.gray800,
    textAlign: 'right',
    maxWidth: '40%',
  },
  metaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: baseColors.gray50,
    borderRadius: radius.md,
    padding: spacing.md,
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  metaItem: { width: '47%' },
  metaLabel: {
    fontSize: typography.fontSizes.xs,
    color: baseColors.gray400,
    fontWeight: typography.fontWeights.medium,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
    marginBottom: 2,
  },
  metaValue: {
    fontSize: typography.fontSizes.sm,
    color: baseColors.gray800,
    fontWeight: typography.fontWeights.medium,
  },
  descriptionBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.xs,
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: baseColors.gray100,
  },
  descriptionText: {
    flex: 1,
    fontSize: typography.fontSizes.xs,
    color: baseColors.gray500,
    lineHeight: 18,
  },
});
