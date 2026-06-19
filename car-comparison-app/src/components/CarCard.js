import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows } from '../styles/theme';
import { formatPrice } from '../data/cars';

const StarRating = ({ rating }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <Ionicons
        key={i}
        name={i <= Math.floor(rating) ? 'star' : i - 0.5 <= rating ? 'star-half' : 'star-outline'}
        size={14}
        color={colors.gold}
      />
    );
  }
  return <View style={{ flexDirection: 'row' }}>{stars}</View>;
};

const AdjudicacionBadge = ({ adjudicada }) => (
  <View style={[styles.badge, { backgroundColor: adjudicada ? colors.adjudicada : colors.noAdjudicada }]}>
    <Ionicons
      name={adjudicada ? 'checkmark-circle' : 'close-circle'}
      size={12}
      color={colors.white}
    />
    <Text style={styles.badgeText}>
      {adjudicada ? 'Adj. Pactada' : 'Sin Adj. Pactada'}
    </Text>
  </View>
);

export default function CarCard({ car, onPress, onCompare, isSelected }) {
  return (
    <TouchableOpacity
      style={[styles.card, isSelected && styles.cardSelected]}
      onPress={() => onPress(car)}
      activeOpacity={0.9}
    >
      <View style={[styles.brandStripe, { backgroundColor: car.color }]} />

      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.titleBlock}>
            <Text style={styles.brand}>{car.brand}</Text>
            <Text style={styles.model}>{car.model}</Text>
            <Text style={styles.year}>{car.year}</Text>
          </View>
          <View style={styles.priceBlock}>
            <Text style={styles.price}>{formatPrice(car.price)}</Text>
            <StarRating rating={car.rating} />
          </View>
        </View>

        <View style={styles.engineRow}>
          <Ionicons name="speedometer-outline" size={14} color={colors.textSecondary} />
          <Text style={styles.engineText}>
            {car.engine.displacement} {car.engine.type} · {car.engine.power}
          </Text>
        </View>

        <View style={styles.badgeRow}>
          <AdjudicacionBadge adjudicada={car.plan.adjudicacionPactada} />
          <View style={styles.planBadge}>
            <Text style={styles.planText}>{car.plan.type}</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.detailBtn} onPress={() => onPress(car)}>
            <Text style={styles.detailBtnText}>Ver detalles</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.compareBtn, isSelected && styles.compareBtnActive]}
            onPress={() => onCompare(car)}
          >
            <Ionicons
              name={isSelected ? 'checkmark' : 'git-compare-outline'}
              size={16}
              color={isSelected ? colors.white : colors.accent}
            />
            <Text style={[styles.compareBtnText, isSelected && styles.compareBtnTextActive]}>
              {isSelected ? 'Seleccionado' : 'Comparar'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.cardBg,
    borderRadius: borderRadius.md,
    marginHorizontal: spacing.md,
    marginVertical: spacing.sm,
    overflow: 'hidden',
    flexDirection: 'row',
    ...shadows.card,
  },
  cardSelected: {
    borderWidth: 2,
    borderColor: colors.highlight,
  },
  brandStripe: {
    width: 6,
  },
  content: {
    flex: 1,
    padding: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  titleBlock: {
    flex: 1,
  },
  brand: {
    fontSize: 12,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontWeight: '600',
  },
  model: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 2,
  },
  year: {
    fontSize: 13,
    color: colors.gray,
    marginTop: 2,
  },
  priceBlock: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 4,
  },
  engineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    gap: 4,
  },
  engineText: {
    fontSize: 12,
    color: colors.textSecondary,
    marginLeft: 4,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: spacing.sm,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: borderRadius.round,
    gap: 4,
  },
  badgeText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '600',
  },
  planBadge: {
    backgroundColor: colors.lightGray,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: borderRadius.round,
    borderWidth: 1,
    borderColor: colors.border,
  },
  planText: {
    color: colors.darkGray,
    fontSize: 11,
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  detailBtn: {
    flex: 1,
    backgroundColor: colors.primary,
    paddingVertical: 8,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
  },
  detailBtnText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '600',
  },
  compareBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: borderRadius.sm,
    borderWidth: 1.5,
    borderColor: colors.accent,
    gap: 4,
  },
  compareBtnActive: {
    backgroundColor: colors.highlight,
    borderColor: colors.highlight,
  },
  compareBtnText: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: '600',
  },
  compareBtnTextActive: {
    color: colors.white,
  },
});
