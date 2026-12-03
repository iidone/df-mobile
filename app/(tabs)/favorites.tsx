import { Text, StyleSheet, View } from 'react-native';

import { EmptyState } from '../../src/components/EmptyState';
import { ProductCard } from '../../src/components/ProductCard';
import { Screen } from '../../src/components/Screen';
import { useStore } from '../../src/state/StoreProvider';
import { colors } from '../../src/theme/colors';

export default function FavoritesScreen() {
  const { products, favorites, toggleFavorite } = useStore();
  const savedProducts = products.filter((product) => favorites.includes(product.id));

  return (
    <Screen>
      <Text style={styles.eyebrow}>ВАША ПОДБОРКА</Text>
      <Text style={styles.title}>Избранное</Text>
      {savedProducts.length === 0 ? (
        <EmptyState
          icon="heart"
          title="Пока здесь пусто"
          subtitle="Сохраняйте украшения, которые вам понравились, чтобы вернуться к ним позже."
        />
      ) : (
        <View style={styles.grid}>
          {savedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              favorite
              onToggleFavorite={() => void toggleFavorite(product.id)}
            />
          ))}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  eyebrow: { color: colors.accent, fontSize: 9, letterSpacing: 1.8, marginTop: 16 },
  title: { color: colors.text, fontSize: 30, fontWeight: '500', marginTop: 8, marginBottom: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 16 },
});
