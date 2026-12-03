import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  type ScrollViewInstance,
} from 'react-native';

import { Screen } from '../../src/components/Screen';
import { QuickOrderButton } from '../../src/components/QuickOrderButton';
import { useStore } from '../../src/state/StoreProvider';
import { colors } from '../../src/theme/colors';

export default function ProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const {
    products,
    favorites,
    toggleFavorite,
    addToCart,
  } = useStore();
  const product = products.find((item) => item.id === id);
  const gallery = product?.gallery?.length ? product.gallery : [product?.image ?? ''];
  const imageWidth = width;
  const galleryRef = useRef<ScrollViewInstance | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedCordDiameter, setSelectedCordDiameter] = useState<string | null>(
    null,
  );

  if (!product) {
    return (
      <Screen>
        <Pressable onPress={() => router.back()} style={styles.back}>
          <Feather name="arrow-left" size={18} color={colors.text} />
          <Text style={styles.backText}>Назад</Text>
        </Pressable>
        <Text style={styles.missing}>Изделие не найдено</Text>
      </Screen>
    );
  }

  const isFavorite = favorites.includes(product.id);
  const selection = {
    size: selectedSize,
    color: selectedColor,
    cordDiameter: selectedCordDiameter,
  };

  const validateSelection = () => {
    if (product.sizes?.length && !selectedSize) {
      Alert.alert('Выберите размер', 'Укажите размер запястья перед добавлением.');
      return false;
    }
    if (product.colors?.length && !selectedColor) {
      Alert.alert('Выберите цвет', 'Укажите цвет шнура перед добавлением.');
      return false;
    }
    if (product.cordDiameters?.length && !selectedCordDiameter) {
      Alert.alert('Выберите диаметр шнура', 'Укажите вариант перед добавлением.');
      return false;
    }
    return true;
  };

  const handleAddToCart = async () => {
    if (!validateSelection()) return;
    const added = await addToCart(product.id, selection);
    if (added) router.push('/(tabs)/cart');
  };

  return (
    <Screen>
      <Pressable onPress={() => router.back()} style={styles.back}>
        <Feather name="arrow-left" size={18} color={colors.text} />
        <Text style={styles.backText}>Назад</Text>
      </Pressable>

      <ScrollView
        ref={galleryRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        style={styles.gallery}
        onMomentumScrollEnd={(event) => {
          setActiveImage(
            Math.round(event.nativeEvent.contentOffset.x / imageWidth),
          );
        }}
      >
        {gallery.map((uri, index) => (
          <Image
            key={`${uri}-${index}`}
            source={{ uri }}
            style={[styles.image, { width: imageWidth }]}
            contentFit="cover"
            cachePolicy="memory-disk"
            transition={180}
          />
        ))}
      </ScrollView>

      {gallery.length > 1 ? (
        <>
          <View style={styles.galleryMeta}>
            <Text style={styles.galleryCount}>
              ФОТО {String(activeImage + 1).padStart(2, '0')} /{' '}
              {String(gallery.length).padStart(2, '0')}
            </Text>
            <Text style={styles.swipeHint}>Листайте, чтобы рассмотреть детали</Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.thumbnails}
          >
            {gallery.map((uri, index) => (
              <Pressable
                key={`${uri}-thumbnail`}
                onPress={() => {
                  setActiveImage(index);
                  galleryRef.current?.scrollTo({
                    x: index * imageWidth,
                    animated: true,
                  });
                }}
                style={[
                  styles.thumbnailWrap,
                  activeImage === index && styles.activeThumbnail,
                ]}
              >
                <Image
                  source={{ uri }}
                  style={styles.thumbnail}
                  contentFit="cover"
                  cachePolicy="memory-disk"
                />
              </Pressable>
            ))}
          </ScrollView>
        </>
      ) : null}

      <View style={styles.productHeading}>
        <View style={styles.titleColumn}>
          <Text style={styles.article}>{product.article}</Text>
          <Text style={styles.title}>{product.name}</Text>
        </View>
        <Pressable
          onPress={() => void toggleFavorite(product.id)}
          style={styles.favoriteButton}
          accessibilityLabel={isFavorite ? 'Убрать из избранного' : 'В избранное'}
        >
          <Feather
            name="heart"
            size={18}
            color={isFavorite ? colors.danger : colors.text}
            fill={isFavorite ? colors.danger : 'transparent'}
          />
        </Pressable>
      </View>
      <Text style={styles.price}>от {product.price.toLocaleString('ru-RU')} ₽</Text>

      {product.sizes?.length ? (
        <OptionGroup
          title="Размер запястья"
          unit="см"
          options={product.sizes}
          selected={selectedSize}
          onSelect={setSelectedSize}
        />
      ) : null}
      {product.cordDiameters?.length ? (
        <OptionGroup
          title="Диаметр шнура"
          unit="мм"
          options={product.cordDiameters}
          selected={selectedCordDiameter}
          onSelect={setSelectedCordDiameter}
        />
      ) : null}
      {product.colors?.length ? (
        <View style={styles.optionGroup}>
          <Text style={styles.optionTitle}>Цвет шнура</Text>
          <View style={styles.colorOptions}>
            {product.colors.map((color) => (
              <Pressable
                key={color.name}
                onPress={() => setSelectedColor(color.name)}
                style={[
                  styles.colorOption,
                  selectedColor === color.name && styles.selectedColorOption,
                ]}
                accessibilityRole="button"
                accessibilityLabel={`Выбрать цвет ${color.name}`}
              >
                <View
                  style={[styles.colorSwatch, { backgroundColor: color.value }]}
                />
                <Text style={styles.colorLabel}>{color.name}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      ) : null}

      <View style={styles.divider} />
      <Text style={styles.detailHeading}>Материал</Text>
      <Text style={styles.detailText}>{product.material}</Text>
      {product.description ? (
        <Text style={styles.description}>{product.description}</Text>
      ) : null}
      <View style={styles.note}>
        <Feather name="truck" size={18} color={colors.accent} />
        <Text style={styles.noteText}>
          Бесплатная доставка по России. Срок и наличие изделия уточнит менеджер.
        </Text>
      </View>
      <Pressable onPress={() => void handleAddToCart()} style={styles.addButton}>
        <Text style={styles.addText}>Добавить в корзину</Text>
        <Feather name="arrow-right" size={16} color={colors.background} />
      </Pressable>
      <QuickOrderButton
        product={product}
        selection={selection}
        onBeforeOpen={validateSelection}
      />
    </Screen>
  );
}

function OptionGroup({
  title,
  unit,
  options,
  selected,
  onSelect,
}: {
  title: string;
  unit: string;
  options: string[];
  selected: string | null;
  onSelect: (value: string) => void;
}) {
  return (
    <View style={styles.optionGroup}>
      <Text style={styles.optionTitle}>{title}</Text>
      <View style={styles.options}>
        {options.map((option) => (
          <Pressable
            key={option}
            onPress={() => onSelect(option)}
            style={[styles.option, selected === option && styles.selectedOption]}
          >
            <Text
              style={[
                styles.optionText,
                selected === option && styles.selectedOptionText,
              ]}
            >
              {option} {unit}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  back: { flexDirection: 'row', alignItems: 'center', gap: 9, paddingVertical: 12 },
  backText: { color: colors.text, fontSize: 12 },
  gallery: { marginHorizontal: -20 },
  image: {
    aspectRatio: 0.9,
    backgroundColor: colors.surface,
    marginBottom: 8,
  },
  galleryMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  galleryCount: { color: colors.accent, fontSize: 9, letterSpacing: 1.4 },
  swipeHint: { color: colors.muted, fontSize: 9 },
  thumbnails: { gap: 8, paddingVertical: 12 },
  thumbnailWrap: { borderWidth: 1, borderColor: 'transparent', padding: 2 },
  activeThumbnail: { borderColor: colors.accent },
  thumbnail: { width: 48, height: 55, backgroundColor: colors.surface },
  productHeading: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginTop: 12,
  },
  titleColumn: { flex: 1 },
  article: { color: colors.accent, fontSize: 10, letterSpacing: 1.5 },
  title: { color: colors.text, fontSize: 22, lineHeight: 29, marginTop: 7 },
  favoriteButton: {
    width: 42,
    height: 42,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  price: { color: colors.text, fontSize: 19, fontWeight: '600', marginTop: 12 },
  optionGroup: { marginTop: 23 },
  optionTitle: { color: colors.text, fontSize: 12, marginBottom: 10 },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  option: {
    minWidth: 56,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  selectedOption: {
    borderColor: colors.accentLight,
    backgroundColor: 'rgba(145,133,117,0.18)',
  },
  optionText: { color: colors.muted, fontSize: 11 },
  selectedOptionText: { color: colors.accentLight, fontWeight: '600' },
  colorOptions: { flexDirection: 'row', gap: 12 },
  colorOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  selectedColorOption: { borderColor: colors.accentLight },
  colorSwatch: { width: 17, height: 17, borderRadius: 9 },
  colorLabel: { color: colors.text, fontSize: 11 },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: 20 },
  detailHeading: { color: colors.muted, fontSize: 11 },
  detailText: { color: colors.text, fontSize: 13, marginTop: 7 },
  description: { color: colors.muted, fontSize: 12, lineHeight: 19, marginTop: 14 },
  note: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.surface,
    padding: 14,
    marginTop: 20,
  },
  noteText: { flex: 1, color: colors.muted, fontSize: 11, lineHeight: 17 },
  addButton: {
    height: 50,
    backgroundColor: colors.accentLight,
    marginTop: 18,
    marginBottom: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  addText: { color: colors.background, fontSize: 12, fontWeight: '600' },
  missing: { color: colors.text, textAlign: 'center', marginTop: 48 },
});
