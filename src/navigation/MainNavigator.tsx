import React from 'react';
import { Text, Platform, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { HomeScreen } from '../features/home/screens/HomeScreen';
import { BeneficiariesScreen } from '../features/beneficiaries/screens/BeneficiariesScreen';
import { BenefitsScreen } from '../features/benefits/screens/BenefitsScreen';
import { PortalScreen } from '../features/portal/screens/PortalScreen';
import { ProfileScreen } from '../features/profile/screens/ProfileScreen';
import { useAuthStore } from '../store/auth.store';
import { baseColors, typography } from '../shared/theme';

const Tab = createBottomTabNavigator();

const TAB_CONFIG: Record<string, { label: string; icon: string; iconOutline: string }> = {
  Home:          { label: 'Inicio',     icon: 'home',              iconOutline: 'home-outline' },
  Beneficiaries: { label: 'Familia',    icon: 'people',            iconOutline: 'people-outline' },
  Benefits:      { label: 'Beneficios', icon: 'shield-checkmark',  iconOutline: 'shield-checkmark-outline' },
  Portal:        { label: 'Gestionar',  icon: 'grid',              iconOutline: 'grid-outline' },
  Profile:       { label: 'Mi Perfil',  icon: 'person',            iconOutline: 'person-outline' },
};

export function MainNavigator() {
  const { company } = useAuthStore();
  const primaryColor = company?.theme.primary ?? '#1B3A6B';

  return (
    <Tab.Navigator
      screenOptions={({ route }) => {
        const config = TAB_CONFIG[route.name];
        return {
          headerShown: false,
          tabBarActiveTintColor: primaryColor,
          tabBarInactiveTintColor: baseColors.gray400,
          tabBarStyle: styles.tabBar,
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons
              name={(focused ? config.icon : config.iconOutline) as any}
              size={size}
              color={color}
            />
          ),
          tabBarLabel: ({ color }) => (
            <Text style={[styles.tabLabel, { color }]}>
              {config.label}
            </Text>
          ),
        };
      }}
    >
      <Tab.Screen name="Home"          component={HomeScreen} />
      <Tab.Screen name="Beneficiaries" component={BeneficiariesScreen} />
      <Tab.Screen name="Benefits"      component={BenefitsScreen} />
      <Tab.Screen name="Portal"        component={PortalScreen} />
      <Tab.Screen name="Profile"       component={ProfileScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    borderTopWidth: 1,
    borderTopColor: baseColors.gray100,
    paddingTop: 6,
    paddingBottom: Platform.OS === 'ios' ? 24 : 10,
    height: Platform.OS === 'ios' ? 84 : 66,
    backgroundColor: baseColors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 12,
  },
  tabLabel: {
    fontSize: typography.fontSizes.xs,
    fontWeight: typography.fontWeights.medium,
    marginTop: 2,
  },
});
