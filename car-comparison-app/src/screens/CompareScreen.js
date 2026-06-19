import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, borderRadius, shadows } from '../styles/theme';
import { formatPrice } from '../data/cars';

const SECTIONS = ['Precio y plan', 'Motorización', 'Desempeño', 'Ventajas'];

const CompareCell = ({ value, best, worst, isText, center }) => {
  let cellStyle = styles.cell;
  if (!isText && best) cellStyle = { ...styles.cell, ...styles.cellBest };
  if (!isText && worst) cellStyle = { ...styles.cell, ...styles.cellWorst };

  return (
    <View style={[cellStyle, center && { alignItems: 'center' }]}>
      <Text style={[styles.cellText, !isText && best && styles.cellTextBest, !isText && worst && styles.cellTextWorst]}>
        {value}
      </Text>
    </View>
  );
};

const SectionHeader = ({ title }) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionHeaderText}>{title}</Text>
  </View>
);

const CompareRow = ({ label, values, type }) => {
  let bestIndex = -1;
  let worstIndex = -1;

  if (type === 'price_low') {
    const nums = values.map((v) => parseFloat(v.toString().replace(/[^0-9.]/g, '')));
    bestIndex = nums.indexOf(Math.min(...nums));
    worstIndex = nums.indexOf(Math.max(...nums));
  } else if (type === 'price_high' || type === 'number_high') {
    const nums = values.map((v) => parseFloat(v.toString().replace(/[^0-9.]/g, '')));
    bestIndex = nums.indexOf(Math.max(...nums));
    worstIndex = nums.indexOf(Math.min(...nums));
  } else if (type === 'number_low') {
    const nums = values.map((v) => parseFloat(v.toString().replace(/[^0-9.]/g, '')));
    bestIndex = nums.indexOf(Math.min(...nums));
    worstIndex = nums.indexOf(Math.max(...nums));
  }

  return (
    <View style={styles.compareRow}>
      <View style={styles.rowLabel}>
        <Text style={styles.rowLabelText}>{label}</Text>
      </View>
      {values.map((val, i) => (
        <CompareCell
          key={i}
          value={val}
          best={bestIndex === i}
          worst={worstIndex === i}
          isText={type === 'text' || type === 'bool'}
        />
      ))}
    </View>
  );
};

const AdjCell = ({ adjudicada }) => (
  <View style={[styles.cell, { alignItems: 'center' }]}>
    <View style={[styles.adjChip, { backgroundColor: adjudicada ? colors.adjudicada : colors.noAdjudicada }]}>
      <Ionicons name={adjudicada ? 'checkmark' : 'close'} size={14} color={colors.white} />
      <Text style={styles.adjChipText}>{adjudicada ? 'Sí' : 'No'}</Text>
    </View>
  </View>
);

export default function CompareScreen({ route, navigation }) {
  const { cars } = route.params;
  const [activeSection, setActiveSection] = useState('Precio y plan');

  const renderSection = () => {
    switch (activeSection) {
      case 'Precio y plan':
        return (
          <View>
            <CompareRow label="Precio" values={cars.map((c) => formatPrice(c.price))} type="price_low" />
            <View style={styles.compareRow}>
              <View style={styles.rowLabel}>
                <Text style={styles.rowLabelText}>Adj. Pactada</Text>
              </View>
              {cars.map((c, i) => <AdjCell key={i} adjudicada={c.plan.adjudicacionPactada} />)}
            </View>
            <CompareRow label="Tipo de plan" values={cars.map((c) => c.plan.type)} type="text" />
            <CompareRow label="Cuotas" values={cars.map((c) => `${c.plan.cuotas}`)} type="number_low" />
            <CompareRow label="Anticipo" values={cars.map((c) => `${c.plan.cuotaInicial}%`)} type="number_low" />
            <CompareRow label="Tasa financ." values={cars.map((c) => c.plan.tasaFinanciamiento)} type="text" />
          </View>
        );

      case 'Motorización':
        return (
          <View>
            <CompareRow label="Motor" values={cars.map((c) => `${c.engine.displacement} ${c.engine.type}`)} type="text" />
            <CompareRow label="Potencia" values={cars.map((c) => c.engine.power)} type="number_high" />
            <CompareRow label="Torque" values={cars.map((c) => c.engine.torque)} type="number_high" />
            <CompareRow label="Transmisión" values={cars.map((c) => c.engine.transmission)} type="text" />
            <CompareRow label="Combustible" values={cars.map((c) => c.engine.fuel)} type="text" />
            <CompareRow label="Consumo" values={cars.map((c) => c.engine.fuelConsumption)} type="number_low" />
          </View>
        );

      case 'Desempeño':
        return (
          <View>
            <CompareRow label="Vel. máxima" values={cars.map((c) => c.specs.velocidadMax)} type="number_high" />
            <CompareRow label="0-100 km/h" values={cars.map((c) => c.specs.aceleracion)} type="number_low" />
            <CompareRow label="Tracción" values={cars.map((c) => c.specs.traccion)} type="text" />
            <CompareRow label="Maletero" values={cars.map((c) => c.specs.maletero)} type="number_high" />
            <CompareRow label="Peso" values={cars.map((c) => c.specs.peso)} type="number_low" />
            <CompareRow label="Rating" values={cars.map((c) => `${c.rating} / 5`)} type="number_high" />
          </View>
        );

      case 'Ventajas':
        return (
          <View style={styles.advantagesContainer}>
            {cars.map((car, i) => (
              <View key={i} style={[styles.advantageCard, { borderTopColor: car.color }]}>
                <Text style={[styles.advantageCarName, { color: car.color }]}>{car.brand} {car.model}</Text>

                <Text style={styles.advantageLabel}>Ventajas</Text>
                {car.advantages.map((adv, j) => (
                  <View key={j} style={styles.advantageItem}>
                    <Ionicons name="checkmark-circle" size={14} color={colors.success} />
                    <Text style={styles.advantageText}>{adv}</Text>
                  </View>
                ))}

                <Text style={[styles.advantageLabel, { marginTop: spacing.sm }]}>Desventajas</Text>
                {car.disadvantages.map((dis, j) => (
                  <View key={j} style={styles.advantageItem}>
                    <Ionicons name="close-circle" size={14} color={colors.danger} />
                    <Text style={styles.advantageText}>{dis}</Text>
                  </View>
                ))}
              </View>
            ))}
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Comparativa</Text>
        <View style={{ width: 36 }} />
      </View>

      <View style={styles.carHeaders}>
        <View style={styles.labelCol} />
        {cars.map((car, i) => (
          <View key={i} style={[styles.carHeaderCell, { borderTopColor: car.color }]}>
            <Text style={styles.carHeaderBrand}>{car.brand}</Text>
            <Text style={styles.carHeaderModel}>{car.model}</Text>
            <Text style={styles.carHeaderYear}>{car.year}</Text>
          </View>
        ))}
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.sectionScroll} contentContainerStyle={styles.sectionScrollContent}>
        {SECTIONS.map((s) => (
          <TouchableOpacity
            key={s}
            style={[styles.sectionTab, activeSection === s && styles.sectionTabActive]}
            onPress={() => setActiveSection(s)}
          >
            <Text style={[styles.sectionTabText, activeSection === s && styles.sectionTabTextActive]}>{s}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent} showsVerticalScrollIndicator={false}>
        {renderSection()}

        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: colors.success }]} />
            <Text style={styles.legendText}>Mejor valor</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: colors.danger }]} />
            <Text style={styles.legendText}>Peor valor</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    color: colors.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
  carHeaders: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  labelCol: {
    width: 100,
  },
  carHeaderCell: {
    flex: 1,
    padding: spacing.sm,
    borderTopWidth: 4,
    alignItems: 'center',
  },
  carHeaderBrand: {
    fontSize: 10,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontWeight: '600',
  },
  carHeaderModel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
  },
  carHeaderYear: {
    fontSize: 11,
    color: colors.gray,
  },
  sectionScroll: {
    backgroundColor: colors.white,
    maxHeight: 44,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  sectionScrollContent: {
    paddingHorizontal: spacing.sm,
    alignItems: 'center',
  },
  sectionTab: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  sectionTabActive: {
    borderBottomWidth: 3,
    borderBottomColor: colors.highlight,
  },
  sectionTabText: {
    fontSize: 13,
    color: colors.gray,
    fontWeight: '500',
  },
  sectionTabTextActive: {
    color: colors.highlight,
    fontWeight: '700',
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    paddingBottom: spacing.xxl,
  },
  compareRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.white,
  },
  rowLabel: {
    width: 100,
    padding: spacing.sm,
    justifyContent: 'center',
    backgroundColor: colors.lightGray,
  },
  rowLabelText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  cell: {
    flex: 1,
    padding: spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cellBest: {
    backgroundColor: '#e8f5e9',
  },
  cellWorst: {
    backgroundColor: '#ffebee',
  },
  cellText: {
    fontSize: 12,
    color: colors.text,
    textAlign: 'center',
    fontWeight: '500',
  },
  cellTextBest: {
    color: colors.success,
    fontWeight: '700',
  },
  cellTextWorst: {
    color: colors.danger,
    fontWeight: '700',
  },
  adjChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: borderRadius.round,
    gap: 3,
  },
  adjChipText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '700',
  },
  sectionHeader: {
    backgroundColor: colors.accent,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  sectionHeaderText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  advantagesContainer: {
    padding: spacing.md,
    gap: spacing.md,
  },
  advantageCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    borderTopWidth: 4,
    ...shadows.card,
  },
  advantageCarName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: spacing.sm,
  },
  advantageLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 6,
  },
  advantageItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    marginBottom: 6,
  },
  advantageText: {
    flex: 1,
    fontSize: 13,
    color: colors.text,
    lineHeight: 18,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.lg,
    padding: spacing.md,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});
