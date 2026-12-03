import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ProductCard } from '../../src/components/ProductCard';
import { Screen } from '../../src/components/Screen';
import { getCollections } from '../../src/db/database';
import { openExternalLink } from '../../src/utils/externalLinks';
import type { Collection } from '../../src/types';
import { useStore } from '../../src/state/StoreProvider';
import { colors } from '../../src/theme/colors';

export default function CollectionDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { products, favorites, toggleFavorite } = useStore();
  const [collection, setCollection] = useState<Collection | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const relatedProducts = products.filter(
    (product) => product.collectionId === id,
  );

  useEffect(() => {
    getCollections()
      .then((items) => setCollection(items.find((item) => item.id === id) ?? null))
      .catch((cause: unknown) => {
        console.error('Unable to load collection details', cause);
        setLoadError(
          cause instanceof Error
            ? cause.message
            : 'Не удалось загрузить коллекцию.',
        );
      });
  }, [id]);

  if (!collection) {
    return (
      <Screen>
        <Pressable onPress={() => router.back()} style={styles.back}>
          <Feather name="arrow-left" size={18} color={colors.text} />
          <Text style={styles.backText}>Коллекции</Text>
        </Pressable>
        <Text style={styles.loading}>
          {loadError ? `Ошибка загрузки: ${loadError}` : 'Загружаем коллекцию…'}
        </Text>
      </Screen>
    );
  }

  return (
    <Screen>
      <Pressable onPress={() => router.back()} style={styles.back}>
        <Feather name="arrow-left" size={18} color={colors.text} />
        <Text style={styles.backText}>Коллекции</Text>
      </Pressable>
      <Image
        source={{ uri: collection.image }}
        style={styles.image}
        contentFit="cover"
        cachePolicy="memory-disk"
        transition={180}
      />
      <Text style={styles.eyebrow}>АВТОРСКАЯ КОЛЛЕКЦИЯ</Text>
      <Text style={styles.title}>{collection.title}</Text>
      <Text style={styles.description}>{collection.description}</Text>
      {relatedProducts.length > 0 ? (
        <View style={styles.products}>
          <Text style={styles.sectionTitle}>Изделия коллекции</Text>
          <View style={styles.grid}>
            {relatedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                favorite={favorites.includes(product.id)}
                onToggleFavorite={() => void toggleFavorite(product.id)}
              />
            ))}
          </View>
        </View>
      ) : null}
      <Pressable
        style={styles.siteButton}
        onPress={() =>
          void openExternalLink(
            `https://fedorov-jeweler.ru/kollekcii/${collection.slug}/`,
          )
        }
      >
        <Text style={styles.siteButtonText}>Все изделия коллекции на сайте</Text>
        <Feather name="external-link" size={15} color={colors.background} />
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  back: { flexDirection: 'row', alignItems: 'center', gap: 9, paddingVertical: 12 },
  backText: { color: colors.text, fontSize: 12 },
  image: { width: '100%', aspectRatio: 1.25, backgroundColor: colors.surface },
  eyebrow: { color: colors.accent, fontSize: 9, letterSpacing: 1.7, marginTop: 18 },
  title: { color: colors.text, fontSize: 26, lineHeight: 33, marginTop: 7 },
  description: { color: colors.muted, fontSize: 13, lineHeight: 20, marginTop: 10 },
  products: { marginTop: 24 },
  sectionTitle: { color: colors.text, fontSize: 18, marginBottom: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  siteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.accentLight,
    marginTop: 20,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  siteButtonText: { color: colors.background, fontSize: 11, fontWeight: '600' },
  loading: { color: colors.muted, textAlign: 'center', marginTop: 48 },
});
