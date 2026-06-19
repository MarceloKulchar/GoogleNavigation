import React, { useState, useMemo } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, TextInput, StyleSheet,
  StatusBar, ScrollView, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import CarCard from '../components/CarCard';
import { cars, BRANDS, PLAN_TYPES } from '../data/cars';
import { colors, spacing, borderRadius, shadows } from '../styles/theme';

const FILTERS = ['Todos', 'Adj. Pactada', 'Sin Adj.', 'Menor precio', 'Mayor precio', 'Mejor rating'];

export default function HomeScreen({ navigation }) {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('Todos');
  const [selectedCars, setSelectedCars] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState('Todas');

  const brands = ['Todas', ...Object.values(BRANDS)];

  const filtered = useMemo(() => {
    let result = [...cars];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (c) => c.brand.toLowerCase().includes(q) || c.model.toLowerCase().includes(q)
      );
    }

    if (selectedBrand !== 'Todas') {
      result = result.filter((c) => c.brand === selectedBrand);
    }

    switch (activeFilter) {
      case 'Adj. Pactada':
        result = result.filter((c) => c.plan.adjudicacionPactada);
        break;
      case 'Sin Adj.':
        result = result.filter((c) => !c.plan.adjudicacionPactada);
        break;
      case 'Menor precio':
        result = result.sort((a, b) => a.price - b.price);
        break;
      case 'Mayor precio':
        result = result.sort((a, b) => b.price - a.price);
        break;
      case 'Mejor rating':
        result = result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return result;
  }, [search, activeFilter, selectedBrand]);

  const toggleCompare = (car) => {
    if (selectedCars.find((c) => c.id === car.id)) {
      setSelectedCars(selectedCars.filter((c) => c.id !== car.id));
    } else {
      if (selectedCars.length >= 3) {
        Alert.alert('Máximo 3 autos', 'Podés comparar hasta 3 autos a la vez.');
        return;
      }
      setSelectedCars([...selectedCars, car]);
    }
  };

  const goToCompare = () => {
    if (selectedCars.length < 2) {
      Alert.alert('Seleccioná al menos 2 autos', 'Elegí 2 o 3 autos para comparar.');
      return;
    }
    navigation.navigate('Compare', { cars: selectedCars });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />

      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Comparador</Text>
          <Text style={styles.headerSubtitle}>de Autos 🚗</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Favorites')}>
          <Ionicons name="heart-outline" size={26} color={colors.white} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchRow}>
        <Ionicons name="search-outline" size={18} color={colors.gray} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar marca o modelo..."
          placeholderTextColor={colors.gray}
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Ionicons name="close-circle" size={18} color={colors.gray} />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.brandScroll} contentContainerStyle={styles.brandScrollContent}>
        {brands.map((b) => (
          <TouchableOpacity
            key={b}
            style={[styles.brandChip, selectedBrand === b && styles.brandChipActive]}
            onPress={() => setSelectedBrand(b)}
          >
            <Text style={[styles.brandChipText, selectedBrand === b && styles.brandChipTextActive]}>{b}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll} contentContainerStyle={styles.filterScrollContent}>
        {FILTERS.map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterChip, activeFilter === f && styles.filterChipActive]}
            onPress={() => setActiveFilter(f)}
          >
            <Text style={[styles.filterChipText, activeFilter === f && styles.filterChipTextActive]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.resultsRow}>
        <Text style={styles.resultsText}>{filtered.length} autos encontrados</Text>
        {selectedCars.length > 0 && (
          <Text style={styles.selectedText}>{selectedCars.length} seleccionados</Text>
        )}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CarCard
            car={item}
            onPress={(car) => navigation.navigate('CarDetail', { car })}
            onCompare={toggleCompare}
            isSelected={!!selectedCars.find((c) => c.id === item.id)}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      {selectedCars.length >= 2 && (
        <View style={styles.compareBar}>
          <View style={styles.compareBarLeft}>
            <Ionicons name="git-compare-outline" size={20} color={colors.white} />
            <Text style={styles.compareBarText}>{selectedCars.length} autos seleccionados</Text>
          </View>
          <TouchableOpacity style={styles.compareBarBtn} onPress={goToCompare}>
            <Text style={styles.compareBarBtnText}>Comparar ahora</Text>
            <Ionicons name="arrow-forward" size={16} color={colors.primary} />
          </TouchableOpacity>
        </View>
      )}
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
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.white,
  },
  headerSubtitle: {
    fontSize: 16,
    color: colors.highlight,
    fontWeight: '500',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    ...shadows.card,
  },
  searchIcon: {
    marginRight: spacing.sm,
  },
  searchInput: {
    flex: 1,
    height: 44,
    fontSize: 15,
    color: colors.text,
  },
  brandScroll: {
    marginTop: spacing.sm,
    maxHeight: 40,
  },
  brandScrollContent: {
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
    alignItems: 'center',
  },
  brandChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: borderRadius.round,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  brandChipActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  brandChipText: {
    fontSize: 12,
    color: colors.darkGray,
    fontWeight: '500',
  },
  brandChipTextActive: {
    color: colors.white,
  },
  filterScroll: {
    marginTop: spacing.sm,
    maxHeight: 38,
  },
  filterScrollContent: {
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
    alignItems: 'center',
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: borderRadius.round,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterChipActive: {
    backgroundColor: colors.highlight,
    borderColor: colors.highlight,
  },
  filterChipText: {
    fontSize: 12,
    color: colors.darkGray,
    fontWeight: '500',
  },
  filterChipTextActive: {
    color: colors.white,
    fontWeight: '700',
  },
  resultsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  resultsText: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  selectedText: {
    fontSize: 13,
    color: colors.highlight,
    fontWeight: '600',
  },
  listContent: {
    paddingBottom: 100,
  },
  compareBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    paddingBottom: spacing.lg,
    ...shadows.strong,
  },
  compareBarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  compareBarText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '500',
  },
  compareBarBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.gold,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    gap: 6,
  },
  compareBarBtnText: {
    color: colors.primary,
    fontWeight: 'bold',
    fontSize: 14,
  },
});
