import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { QuickOrderButton } from './QuickOrderButton';
import { colors } from '../theme/colors';
import type { Product } from '../types';

type ProductCardProps = {
  product: Product;
  favorite: boolean;
  onToggleFavorite: () => void;
  width?: number;
};

export function ProductCard({
  product,
  favorite,
  onToggleFavorite,
  width,
}: ProductCardProps) {
  return (
    <View style={[styles.card, width ? { width } : null]}>
      <View style={styles.imageWrap}>
        <Link href={`/product/${product.id}`} asChild>
          <Pressable accessibilityLabel={`Открыть ${product.name}`}>
            <Image
              source={{ uri: product.image }}
              style={styles.image}
              contentFit="cover"
              cachePolicy="memory-disk"
              transition={160}
            />
          </Pressable>
        </Link>
        {product.isHit ? (
          <View style={styles.hit}>
            <Text style={styles.hitText}>ХИТ</Text>
          </View>
        ) : null}
        <Pressable
          onPress={onToggleFavorite}
          accessibilityRole="button"
          accessibilityLabel={
            favorite ? 'Убрать из избранного' : 'Добавить в избранное'
          }
          style={styles.favorite}
          hitSlop={8}
        >
          <Feather
            name="heart"
            size={18}
            color={favorite ? colors.danger : colors.text}
            fill={favorite ? colors.danger : 'transparent'}
          />
        </Pressable>
      </View>
      <Text style={styles.article}>{product.article}</Text>
      <Link href={`/product/${product.id}`} asChild>
        <Pressable>
          <Text style={styles.name} numberOfLines={2}>
            {product.name}
          </Text>
        </Pressable>
      </Link>
      <Text style={styles.price}>от {product.price.toLocaleString('ru-RU')} ₽</Text>
      <QuickOrderButton product={product} compact />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: '48%', marginBottom: 22 },
  imageWrap: {
    position: 'relative',
    backgroundColor: colors.surface,
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 11,
  },
  image: { width: '100%', aspectRatio: 0.92, backgroundColor: colors.surface },
  favorite: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(22,22,22,0.82)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  hit: {
    position: 'absolute',
    left: 9,
    top: 9,
    backgroundColor: colors.accentLight,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  hitText: { color: colors.background, fontSize: 8, fontWeight: '700', letterSpacing: 1 },
  article: {
    color: colors.accent,
    fontSize: 10,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    marginBottom: 5,
  },
  name: { color: colors.text, fontSize: 12, lineHeight: 18, minHeight: 36 },
  price: { color: colors.text, fontSize: 14, fontWeight: '600', marginTop: 8 },
});
