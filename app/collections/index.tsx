import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { EmptyState } from '../../src/components/EmptyState';
import { Screen } from '../../src/components/Screen';
import { getCollections } from '../../src/db/database';
import type { Collection } from '../../src/types';
import { colors } from '../../src/theme/colors';

export default function CollectionsScreen() {
  const [items, setItems] = useState<Collection[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getCollections()
      .then(setItems)
      .catch((cause: unknown) => {
        setError(
          cause instanceof Error
            ? cause.message
            : 'Не удалось загрузить коллекции.',
        );
      });
  }, []);

  return (
    <Screen>
      <Text style={styles.eyebrow}>ИСТОРИИ И СМЫСЛЫ</Text>
      <Text style={styles.title}>Коллекции</Text>
      <Text style={styles.subtitle}>
        Авторские украшения, объединённые общим замыслом.
      </Text>
      {error ? <Text style={styles.error}>Ошибка загрузки: {error}</Text> : null}
      {items.length === 0 && !error ? (
        <EmptyState
          icon="layers"
          title="Коллекции загружаются"
          subtitle="Пожалуйста, попробуйте открыть раздел ещё раз."
        />
      ) : (
        <View style={styles.list}>
          {items.map((collection) => (
            <Link
              key={collection.id}
              href={`/collections/${collection.id}`}
              asChild
            >
              <Pressable style={styles.card}>
                <Image
                  source={{ uri: collection.image }}
                  style={styles.image}
                  contentFit="cover"
                  cachePolicy="memory-disk"
                  transition={180}
                />
                <View style={styles.copy}>
                  <Text style={styles.name}>{collection.title}</Text>
                  <Text style={styles.description} numberOfLines={2}>
                    {collection.description}
                  </Text>
                  <Text style={styles.open}>Смотреть коллекцию →</Text>
                </View>
              </Pressable>
            </Link>
          ))}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  eyebrow: { color: colors.accent, fontSize: 9, letterSpacing: 1.8, marginTop: 16 },
  title: { color: colors.text, fontSize: 29, fontWeight: '500', marginTop: 8 },
  subtitle: { color: colors.muted, fontSize: 12, lineHeight: 18, marginTop: 7, marginBottom: 20 },
  list: { gap: 12 },
  card: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  image: { width: '100%', aspectRatio: 1.7, backgroundColor: colors.surfaceRaised },
  copy: { padding: 14 },
  name: { color: colors.text, fontSize: 16, fontWeight: '500' },
  description: { color: colors.muted, fontSize: 11, lineHeight: 17, marginTop: 6 },
  open: { color: colors.accentLight, fontSize: 10, marginTop: 10 },
  error: { color: colors.danger, fontSize: 12 },
});
