import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, borderRadius, shadows } from '../styles/theme';
import { formatPrice } from '../data/cars';

const Section = ({ title, icon, children }) => (
  <View style={styles.section}>
    <View style={styles.sectionHeader}>
      <Ionicons name={icon} size={18} color={colors.accent} />
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
    {children}
  </View>
);

const Row = ({ label, value, highlight }) => (
  <View style={styles.row}>
    <Text style={styles.rowLabel}>{label}</Text>
    <Text style={[styles.rowValue, highlight && styles.rowValueHighlight]}>{value}</Text>
  </View>
);

const StarRating = ({ rating }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <Ionicons
        key={i}
        name={i <= Math.floor(rating) ? 'star' : i - 0.5 <= rating ? 'star-half' : 'star-outline'}
        size={18}
        color={colors.gold}
      />
    );
  }
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
      {stars}
      <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
    </View>
  );
};

const TABS = ['General', 'Motorización', 'Plan', 'Ventajas', 'Equipamiento'];

export default function CarDetailScreen({ route, navigation }) {
  const { car } = route.params;
  const [activeTab, setActiveTab] = useState('General');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'General':
        return (
          <View>
            <Section title="Dimensiones y peso" icon="resize-outline">
              <Row label="Largo" value={car.specs.largo} />
              <Row label="Ancho" value={car.specs.ancho} />
              <Row label="Alto" value={car.specs.alto} />
              <Row label="Maletero" value={car.specs.maletero} />
              <Row label="Peso" value={car.specs.peso} />
            </Section>
            <Section title="Desempeño" icon="flash-outline">
              <Row label="Velocidad máxima" value={car.specs.velocidadMax} highlight />
              <Row label="0-100 km/h" value={car.specs.aceleracion} highlight />
              <Row label="Tracción" value={car.specs.traccion} />
            </Section>
          </View>
        );

      case 'Motorización':
        return (
          <Section title="Motor y transmisión" icon="build-outline">
            <Row label="Cilindrada" value={car.engine.displacement} highlight />
            <Row label="Tipo de motor" value={car.engine.type} />
            <Row label="Potencia" value={car.engine.power} highlight />
            <Row label="Torque" value={car.engine.torque} />
            <Row label="Transmisión" value={car.engine.transmission} />
            <Row label="Combustible" value={car.engine.fuel} />
            <Row label="Consumo" value={car.engine.fuelConsumption} highlight />
          </Section>
        );

      case 'Plan':
        return (
          <View>
            <View style={[styles.adjBanner, {
              backgroundColor: car.plan.adjudicacionPactada ? colors.adjudicada : colors.noAdjudicada
            }]}>
              <Ionicons
                name={car.plan.adjudicacionPactada ? 'checkmark-circle' : 'close-circle'}
                size={32}
                color={colors.white}
              />
              <View style={{ marginLeft: spacing.md }}>
                <Text style={styles.adjBannerTitle}>
                  {car.plan.adjudicacionPactada ? 'Adjudicación Pactada' : 'Sin Adjudicación Pactada'}
                </Text>
                <Text style={styles.adjBannerSub}>
                  {car.plan.adjudicacionPactada
                    ? 'Este plan garantiza la entrega del vehículo'
                    : 'La entrega depende de sorteo o licitación'}
                </Text>
              </View>
            </View>

            <Section title="Detalles del plan" icon="card-outline">
              <Row label="Tipo de plan" value={car.plan.type} highlight />
              <Row label="Cantidad de cuotas" value={`${car.plan.cuotas} cuotas`} />
              <Row label="Anticipo inicial" value={`${car.plan.cuotaInicial}%`} />
              <Row label="Tasa de financiamiento" value={car.plan.tasaFinanciamiento} highlight />
            </Section>

            <View style={styles.planDesc}>
              <Ionicons name="information-circle-outline" size={18} color={colors.accent} />
              <Text style={styles.planDescText}>{car.plan.descripcion}</Text>
            </View>
          </View>
        );

      case 'Ventajas':
        return (
          <View>
            <Section title="Ventajas" icon="thumbs-up-outline">
              {car.advantages.map((adv, i) => (
                <View key={i} style={styles.prosRow}>
                  <Ionicons name="checkmark-circle" size={16} color={colors.success} />
                  <Text style={styles.prosText}>{adv}</Text>
                </View>
              ))}
            </Section>
            <Section title="Desventajas" icon="thumbs-down-outline">
              {car.disadvantages.map((dis, i) => (
                <View key={i} style={styles.consRow}>
                  <Ionicons name="close-circle" size={16} color={colors.danger} />
                  <Text style={styles.consText}>{dis}</Text>
                </View>
              ))}
            </Section>
          </View>
        );

      case 'Equipamiento':
        return (
          <Section title="Equipamiento destacado" icon="list-outline">
            {car.features.map((feat, i) => (
              <View key={i} style={styles.featureRow}>
                <Ionicons name="checkmark" size={16} color={colors.accent} />
                <Text style={styles.featureText}>{feat}</Text>
              </View>
            ))}
          </Section>
        );

      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={car.color} />

      <View style={[styles.hero, { backgroundColor: car.color }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color={colors.white} />
        </TouchableOpacity>
        <View style={styles.heroContent}>
          <Text style={styles.heroBrand}>{car.brand}</Text>
          <Text style={styles.heroModel}>{car.model} {car.year}</Text>
          <Text style={styles.heroPrice}>{formatPrice(car.price)}</Text>
          <StarRating rating={car.rating} />
        </View>

        <View style={styles.heroIcon}>
          <Ionicons name="car-sport" size={80} color="rgba(255,255,255,0.15)" />
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabScroll} contentContainerStyle={styles.tabScrollContent}>
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent} showsVerticalScrollIndicator={false}>
        {renderTabContent()}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  hero: {
    padding: spacing.md,
    paddingTop: spacing.sm,
    minHeight: 160,
    overflow: 'hidden',
    position: 'relative',
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  heroContent: {
    gap: 4,
  },
  heroBrand: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 13,
    textTransform: 'uppercase',
    letterSpacing: 2,
    fontWeight: '600',
  },
  heroModel: {
    color: colors.white,
    fontSize: 28,
    fontWeight: 'bold',
  },
  heroPrice: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 20,
    fontWeight: '600',
    marginTop: 4,
  },
  heroIcon: {
    position: 'absolute',
    right: -10,
    bottom: -10,
  },
  ratingText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  tabScroll: {
    backgroundColor: colors.white,
    maxHeight: 48,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  tabScrollContent: {
    paddingHorizontal: spacing.sm,
    alignItems: 'center',
  },
  tab: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginHorizontal: 2,
  },
  tabActive: {
    borderBottomWidth: 3,
    borderBottomColor: colors.highlight,
  },
  tabText: {
    fontSize: 14,
    color: colors.gray,
    fontWeight: '500',
  },
  tabTextActive: {
    color: colors.highlight,
    fontWeight: '700',
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  },
  section: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.card,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
    paddingBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  rowLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    flex: 1,
  },
  rowValue: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '500',
    textAlign: 'right',
  },
  rowValueHighlight: {
    color: colors.accent,
    fontWeight: '700',
  },
  adjBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  adjBannerTitle: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  adjBannerSub: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 12,
    marginTop: 2,
  },
  planDesc: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    gap: spacing.sm,
    ...shadows.card,
  },
  planDescText: {
    flex: 1,
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  prosRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    paddingVertical: 7,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  prosText: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
  },
  consRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    paddingVertical: 7,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  consText: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  featureText: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
  },
});
