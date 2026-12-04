import { Feather } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { ProductCard } from './ProductCard';
import { SectionHeading } from './SectionHeading';
import { categories } from '../data/catalog';
import { useStore } from '../state/StoreProvider';
import { colors } from '../theme/colors';

type CatalogSectionProps = {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
};

export function CatalogSection({
  selectedCategory,
  onCategoryChange,
}: CatalogSectionProps) {
  const { products, favorites, toggleFavorite } = useStore();
  const [query, setQuery] = useState('');
  const visibleProducts = useMemo(
    () =>
      products.filter((product) => {
        const categoryMatches =
          selectedCategory === 'Все' || product.category === selectedCategory;
        const searchMatches = `${product.name} ${product.article} ${product.material}`
          .toLowerCase()
          .includes(query.trim().toLowerCase());
        return categoryMatches && searchMatches;
      }),
    [products, query, selectedCategory],
  );

  return (
    <View style={styles.section}>
      <Text style={styles.eyebrow}>ЮВЕЛИРНЫЙ ДОМ «ДМИТРИЙ ФЁДОРОВ»</Text>
      <SectionHeading title="Каталог" detail="ИЗДЕЛИЯ РУЧНОЙ РАБОТЫ" />
      <Text style={styles.subtitle}>Изделия ручной работы со смыслом</Text>
      <View style={styles.search}>
        <Feather name="search" size={17} color={colors.muted} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Найти украшение"
          placeholderTextColor={colors.muted}
          style={styles.searchInput}
          returnKeyType="search"
        />
        {query.length > 0 ? (
          <Pressable onPress={() => setQuery('')} hitSlop={8}>
            <Feather name="x" size={17} color={colors.muted} />
          </Pressable>
        ) : null}
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipScroll}
        contentContainerStyle={styles.chips}
      >
        {categories.map((category) => (
          <Pressable
            key={category}
            onPress={() => onCategoryChange(category)}
            style={[
              styles.chip,
              selectedCategory === category && styles.activeChip,
            ]}
          >
            <Text
              style={[
                styles.chipText,
                selectedCategory === category && styles.activeChipText,
              ]}
            >
              {category}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
      <View style={styles.resultRow}>
        <Text style={styles.resultText}>
          {visibleProducts.length}{' '}
          {visibleProducts.length === 1 ? 'изделие' : 'изделий'}
        </Text>
        <Feather name="sliders" size={16} color={colors.accent} />
      </View>
      {visibleProducts.length ? (
        <View style={styles.grid}>
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              favorite={favorites.includes(product.id)}
              onToggleFavorite={() => void toggleFavorite(product.id)}
            />
          ))}
        </View>
      ) : (
        <Text style={styles.noResults}>По вашему запросу ничего не найдено</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: 32 },
  eyebrow: {
    color: colors.accent,
    fontSize: 9,
    letterSpacing: 1.8,
    marginBottom: 8,
  },
  subtitle: { color: colors.muted, fontSize: 12, marginTop: -7, marginBottom: 18 },
  search: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 13,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: { flex: 1, color: colors.text, fontSize: 13, paddingVertical: 0 },
  chipScroll: { marginHorizontal: -20, marginTop: 16, maxHeight: 39 },
  chips: { paddingHorizontal: 20, gap: 8 },
  chip: {
    paddingHorizontal: 14,
    height: 32,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
  },
  activeChip: {
    backgroundColor: colors.accentLight,
    borderColor: colors.accentLight,
  },
  chipText: { color: colors.muted, fontSize: 11 },
  activeChipText: { color: colors.background, fontWeight: '600' },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 18,
    marginBottom: 12,
  },
  resultText: { color: colors.muted, fontSize: 11 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  noResults: { color: colors.muted, textAlign: 'center', marginTop: 44 },
});
