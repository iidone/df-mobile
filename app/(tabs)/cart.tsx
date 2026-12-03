import { Feather } from '@expo/vector-icons';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { Link } from 'expo-router';

import { EmptyState } from '../../src/components/EmptyState';
import { Screen } from '../../src/components/Screen';
import { useStore } from '../../src/state/StoreProvider';
import { colors } from '../../src/theme/colors';

export default function CartScreen() {
  const { cart, setCartQuantity } = useStore();
  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  return (
    <Screen>
      <Text style={styles.eyebrow}>ВАШ ВЫБОР</Text>
      <Text style={styles.title}>Корзина</Text>
      {cart.length === 0 ? (
        <EmptyState
          icon="shopping-bag"
          title="Корзина пока пуста"
          subtitle="Посмотрите коллекцию — возможно, в ней уже есть ваше украшение."
        />
      ) : (
        <>
          {cart.map(({ variantKey, product, quantity, size, color, cordDiameter }) => (
            <View key={variantKey} style={styles.item}>
              <Image
                source={{ uri: product.image }}
                style={styles.image}
                contentFit="cover"
                cachePolicy="memory-disk"
              />
              <View style={styles.itemContent}>
                <Text style={styles.article}>{product.article}</Text>
                <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
                {size || color || cordDiameter ? (
                  <Text style={styles.variant}>
                    {[size ? `Запястье ${size} см` : null, color?.name, cordDiameter ? `${cordDiameter} мм` : null]
                      .filter(Boolean)
                      .join(' · ')}
                  </Text>
                ) : null}
                <Text style={styles.price}>
                  {(product.price * quantity).toLocaleString('ru-RU')} ₽
                </Text>
                <View style={styles.quantity}>
                  <Pressable
                    onPress={() => void setCartQuantity(variantKey, quantity - 1)}
                    accessibilityLabel="Уменьшить количество"
                    hitSlop={8}
                  >
                    <Feather name="minus" size={15} color={colors.text} />
                  </Pressable>
                  <Text style={styles.quantityText}>{quantity}</Text>
                  <Pressable
                    onPress={() => void setCartQuantity(variantKey, quantity + 1)}
                    accessibilityLabel="Увеличить количество"
                    hitSlop={8}
                  >
                    <Feather name="plus" size={15} color={colors.text} />
                  </Pressable>
                </View>
              </View>
              <Pressable
                onPress={() => void setCartQuantity(variantKey, 0)}
                accessibilityLabel="Удалить из корзины"
                hitSlop={8}
              >
                <Feather name="x" size={17} color={colors.muted} />
              </Pressable>
            </View>
          ))}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Итого</Text>
            <Text style={styles.total}>{total.toLocaleString('ru-RU')} ₽</Text>
          </View>
          <Pressable
            style={styles.checkout}
            onPress={() =>
              Alert.alert(
                'Оформление заказа',
                'Для оформления заказа свяжитесь с нами по телефону +7 (800) 301-70-05.',
              )
            }
          >
            <Text style={styles.checkoutText}>Перейти к оформлению</Text>
            <Feather name="arrow-right" size={16} color={colors.background} />
          </Pressable>
          <Text style={styles.note}>
            Менеджер уточнит наличие изделия и согласует удобный способ доставки.
          </Text>
          <Link href="/info?section=offer" asChild>
            <Pressable>
              <Text style={styles.offerLink}>Публичная оферта</Text>
            </Pressable>
          </Link>
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  eyebrow: { color: colors.accent, fontSize: 9, letterSpacing: 1.8, marginTop: 16 },
  title: { color: colors.text, fontSize: 30, fontWeight: '500', marginTop: 8, marginBottom: 10 },
  item: {
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  image: { width: 86, height: 100, backgroundColor: colors.surface },
  itemContent: { flex: 1 },
  article: { color: colors.accent, fontSize: 9, letterSpacing: 1.2, marginBottom: 5 },
  name: { color: colors.text, fontSize: 12, lineHeight: 18 },
  variant: { color: colors.muted, fontSize: 10, lineHeight: 15, marginTop: 4 },
  price: { color: colors.text, fontSize: 14, fontWeight: '600', marginTop: 7 },
  quantity: { flexDirection: 'row', alignItems: 'center', gap: 16, marginTop: 10 },
  quantityText: { color: colors.text, fontSize: 12 },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  totalLabel: { color: colors.muted, fontSize: 13 },
  total: { color: colors.text, fontSize: 17, fontWeight: '600' },
  checkout: {
    backgroundColor: colors.accentLight,
    marginTop: 18,
    paddingHorizontal: 18,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  checkoutText: { color: colors.background, fontSize: 12, fontWeight: '600' },
  note: { color: colors.muted, fontSize: 11, lineHeight: 17, marginTop: 12 },
  offerLink: {
    color: colors.accentLight,
    fontSize: 11,
    textDecorationLine: 'underline',
    marginTop: 14,
  },
});
