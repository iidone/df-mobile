import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { useEffect, useState } from 'react';

import { EmptyState } from '../../src/components/EmptyState';
import { Screen } from '../../src/components/Screen';
import { getArticles } from '../../src/db/database';
import { useStore } from '../../src/state/StoreProvider';
import { colors } from '../../src/theme/colors';

type Article = Awaited<ReturnType<typeof getArticles>>[number];

export default function JournalScreen() {
  const { ready } = useStore();
  const [items, setItems] = useState<Article[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!ready) return;
    getArticles()
      .then(setItems)
      .catch((cause: unknown) => {
        setError(
          cause instanceof Error ? cause.message : 'Не удалось загрузить статьи.',
        );
      });
  }, [ready]);

  return (
    <Screen>
      <Text style={styles.eyebrow}>ЖУРНАЛ ЮВЕЛИРНОГО ДОМА</Text>
      <Text style={styles.title}>Статьи и новости</Text>
      <Text style={styles.subtitle}>Истории о мастерстве, смыслах и традициях</Text>
      {error ? <Text style={styles.error}>Ошибка загрузки: {error}</Text> : null}
      {items.length === 0 && !error ? (
        <EmptyState
          icon="book-open"
          title="Статьи скоро появятся"
          subtitle="Материалы журнала будут доступны после обновления каталога."
        />
      ) : (
        items.map((article) => (
          <View key={article.id} style={styles.card}>
            <Image source={{ uri: article.image }} style={styles.image} />
            <Text style={styles.articleMeta}>
              {article.category.toUpperCase()}  ·  {article.date}
            </Text>
            <Text style={styles.cardTitle}>{article.title}</Text>
            <Text style={styles.summary}>{article.summary}</Text>
          </View>
        ))
      )}
      <Link href="/(tabs)" asChild>
        <Pressable style={styles.back}>
          <Text style={styles.backText}>На главную</Text>
        </Pressable>
      </Link>
    </Screen>
  );
}

const styles = StyleSheet.create({
  eyebrow: { color: colors.accent, fontSize: 9, letterSpacing: 1.8, marginTop: 16 },
  title: { color: colors.text, fontSize: 28, fontWeight: '500', marginTop: 8 },
  subtitle: { color: colors.muted, fontSize: 12, lineHeight: 18, marginTop: 8, marginBottom: 22 },
  card: { marginBottom: 24 },
  image: { width: '100%', aspectRatio: 1.65, backgroundColor: colors.surface },
  articleMeta: { color: colors.accent, fontSize: 9, letterSpacing: 1.1, marginTop: 12 },
  cardTitle: { color: colors.text, fontSize: 16, lineHeight: 23, fontWeight: '500', marginTop: 7 },
  summary: { color: colors.muted, fontSize: 12, lineHeight: 19, marginTop: 7 },
  error: { color: colors.danger, fontSize: 12, marginBottom: 12 },
  back: { paddingVertical: 14, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  backText: { color: colors.text, fontSize: 12 },
});
