import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../../../store/auth.store';
import { CompanyLogo } from '../../../shared/components/CompanyLogo';
import { authService } from '../../../data/services/auth.service';
import { spacing, typography, radius, shadows, baseColors } from '../../../shared/theme';

interface MenuItemProps {
  icon: string;
  label: string;
  value?: string;
  onPress?: () => void;
  color?: string;
  showChevron?: boolean;
}

function MenuItem({ icon, label, value, onPress, color, showChevron = true }: MenuItemProps) {
  return (
    <TouchableOpacity
      style={styles.menuItem}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
      disabled={!onPress}
    >
      <View style={[styles.menuIcon, { backgroundColor: color ? `${color}15` : baseColors.gray100 }]}>
        <Ionicons name={icon as any} size={18} color={color ?? baseColors.gray500} />
      </View>
      <View style={styles.menuContent}>
        <Text style={styles.menuLabel}>{label}</Text>
        {value && <Text style={styles.menuValue} numberOfLines={1}>{value}</Text>}
      </View>
      {showChevron && onPress && (
        <Ionicons name="chevron-forward" size={16} color={baseColors.gray300} />
      )}
    </TouchableOpacity>
  );
}

export function ProfileScreen() {
  const { session, company, clearSession, setLoading, isLoading } = useAuthStore();

  if (!session || !company) return null;

  const user = session.user;
  const theme = company.theme;

  const handleLogout = () => {
    Alert.alert(
      'Cerrar sesión',
      '¿Está seguro que desea salir de la aplicación?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Salir',
          style: 'destructive',
          onPress: async () => {
            setLoading(true);
            await authService.logout();
            clearSession();
            setLoading(false);
          },
        },
      ]
    );
  };

  if (isLoading) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={theme.primary} style={styles.loadingCenter} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <LinearGradient colors={theme.gradient} style={styles.headerGradient}>
        <View style={styles.headerContent}>
          <View style={styles.companyRow}>
            <CompanyLogo companyId={company.id} logoUrl={company.logoUrl} size="md" color="#FFFFFF" onDark />
          </View>
          <View style={styles.headerDivider} />
          <Text style={styles.userName}>{user.fullName}</Text>
          <Text style={styles.userPosition}>{user.position}</Text>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.section, shadows.sm]}>
          <Text style={styles.sectionTitle}>Información Personal</Text>
          <MenuItem icon="person-outline" label="Nombre completo" value={user.fullName} showChevron={false} />
          <View style={styles.itemDivider} />
          <MenuItem icon="mail-outline" label="Correo corporativo" value={user.email} showChevron={false} />
          <View style={styles.itemDivider} />
          <MenuItem icon="briefcase-outline" label="Cargo" value={user.position} showChevron={false} />
        </View>

        <View style={[styles.section, shadows.sm]}>
          <Text style={styles.sectionTitle}>Empresa</Text>
          <MenuItem
            icon="business-outline"
            label="Razón social"
            value={company.name}
            showChevron={false}
          />
        </View>

        <View style={[styles.section, shadows.sm]}>
          <Text style={styles.sectionTitle}>Sesión</Text>
          <MenuItem
            icon="shield-checkmark-outline"
            label="Estado de sesión"
            value="Activa y segura"
            showChevron={false}
            color={baseColors.success}
          />
        </View>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          activeOpacity={0.85}
        >
          <Ionicons name="log-out-outline" size={20} color={baseColors.danger} />
          <Text style={styles.logoutText}>Cerrar sesión</Text>
        </TouchableOpacity>

        <Text style={styles.version}>SmartBenefits v1.0.0</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  loadingCenter: { flex: 1, alignSelf: 'center', marginTop: '50%' },
  headerGradient: { paddingTop: 52, paddingBottom: spacing.xl + 8 },
  headerContent: { alignItems: 'center', paddingHorizontal: spacing.lg },
  userName: {
    fontSize: typography.fontSizes.xl,
    fontWeight: typography.fontWeights.bold,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  userPosition: {
    fontSize: typography.fontSizes.sm,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 3,
    textAlign: 'center',
  },
  companyRow: { marginBottom: spacing.sm },
  headerDivider: {
    width: 32,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginBottom: spacing.sm,
  },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  section: {
    backgroundColor: baseColors.white,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: typography.fontSizes.xs,
    fontWeight: typography.fontWeights.bold,
    color: baseColors.gray400,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: spacing.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    gap: spacing.md,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuContent: { flex: 1 },
  menuLabel: {
    fontSize: typography.fontSizes.sm,
    color: baseColors.gray600,
  },
  menuValue: {
    fontSize: typography.fontSizes.sm,
    fontWeight: typography.fontWeights.medium,
    color: baseColors.gray800,
    marginTop: 1,
  },
  itemDivider: {
    height: 1,
    backgroundColor: baseColors.gray100,
    marginLeft: 52,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: baseColors.dangerLight,
    borderRadius: radius.lg,
    paddingVertical: spacing.md + 2,
    marginBottom: spacing.lg,
  },
  logoutText: {
    fontSize: typography.fontSizes.md,
    fontWeight: typography.fontWeights.semibold,
    color: baseColors.danger,
  },
  version: {
    textAlign: 'center',
    fontSize: typography.fontSizes.xs,
    color: baseColors.gray300,
  },
});
