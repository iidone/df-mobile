import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import {
  QuickOrderModal,
  type QuickOrderContact,
} from './QuickOrderModal';
import { useStore } from '../state/StoreProvider';
import { colors } from '../theme/colors';
import type { Product } from '../types';
import { openExternalLink } from '../utils/externalLinks';
import type { CartSelection } from '../db/database';

const emptySelection: CartSelection = {
  size: null,
  color: null,
  cordDiameter: null,
};

type QuickOrderButtonProps = {
  product: Product;
  selection?: CartSelection;
  onBeforeOpen?: () => boolean;
  compact?: boolean;
};

export function QuickOrderButton({
  product,
  selection = emptySelection,
  onBeforeOpen,
  compact = false,
}: QuickOrderButtonProps) {
  const { saveQuickOrder } = useStore();
  const [visible, setVisible] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async ({ name, phone }: QuickOrderContact) => {
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      Alert.alert(
        'Проверьте номер',
        'Введите номер телефона в международном формате.',
      );
      return;
    }

    setSubmitting(true);
    try {
      const saved = await saveQuickOrder({
        productId: product.id,
        customerName: name,
        phone,
        selection,
      });
      if (!saved) return;

      setVisible(false);
      const needsVariantConfirmation = Boolean(
        (product.sizes?.length && !selection.size) ||
          (product.colors?.length && !selection.color) ||
          (product.cordDiameters?.length && !selection.cordDiameter),
      );
      const message = [
        'Здравствуйте! Хочу купить в 1 клик:',
        product.name,
        `Артикул: ${product.article}`,
        `Цена: ${product.price.toLocaleString('ru-RU')} ₽`,
        needsVariantConfirmation
          ? 'Параметры не выбраны, прошу уточнить доступный вариант.'
          : '',
        selection.size ? `Размер запястья: ${selection.size} см` : '',
        selection.color ? `Цвет шнура: ${selection.color}` : '',
        selection.cordDiameter
          ? `Диаметр шнура: ${selection.cordDiameter} мм`
          : '',
        name ? `Имя: ${name}` : '',
        `Телефон: ${phone}`,
      ]
        .filter(Boolean)
        .join('\n');
      void openExternalLink(
        `https://wa.me/79258478881?text=${encodeURIComponent(message)}`,
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View>
      <Pressable
        onPress={() => {
          if (!onBeforeOpen || onBeforeOpen()) setVisible(true);
        }}
        style={[styles.button, compact && styles.compactButton]}
        accessibilityRole="button"
        accessibilityLabel={`Купить ${product.name} в 1 клик`}
      >
        <Feather name="zap" size={compact ? 13 : 15} color={colors.accentLight} />
        <Text style={styles.buttonText} numberOfLines={1}>
          Купить в 1 клик
        </Text>
      </Pressable>
      {visible ? (
        <QuickOrderModal
          visible
          productName={product.name}
          productPrice={product.price}
          submitting={submitting}
          onClose={() => setVisible(false)}
          onSubmit={handleSubmit}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    borderWidth: 1,
    borderColor: colors.accentLight,
    marginBottom: 12,
  },
  compactButton: {
    minHeight: 38,
    borderColor: colors.border,
    marginTop: 10,
    paddingHorizontal: 8,
  },
  buttonText: { color: colors.accentLight, fontSize: 11, fontWeight: '600' },
});
