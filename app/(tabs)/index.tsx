import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import { useRef, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  type ScrollViewInstance,
} from 'react-native';

import { CatalogSection } from '../../src/components/CatalogSection';
import { HomeCarousel } from '../../src/components/HomeCarousel';
import { ProductCard } from '../../src/components/ProductCard';
import { Screen } from '../../src/components/Screen';
import { SectionHeading } from '../../src/components/SectionHeading';
import { categories, collections } from '../../src/data/catalog';
import { useStore } from '../../src/state/StoreProvider';
import { colors } from '../../src/theme/colors';

const slides = [
  {
    brand: 'ДМИТРИЙ ФЁДОРОВ',
    eyebrow: 'БЕСТСЕЛЛЕР · АРТ. 016',
    title: 'Украшения\nсо смыслом',
    subtitle: 'Браслет 016: серебро, золото 585 и шнур.',
    image:
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/a72/1050_700_1/ushtb8ol0p5eyxcd97z2vvvqmg8ona8z.jpg',
    href: '/product/bracelet-016' as const,
    action: 'Смотреть браслет',
  },
  {
    eyebrow: 'ХИТ · АРТ. 062',
    title: 'Святые\nвоины',
    subtitle: 'Серебряный браслет — символ мужества, веры и внутренней опоры.',
    image:
      'https://fedorov-jeweler.ru/upload/resize_cache/iblock/357/1050_700_1/wwdehqrkezff9auxi4usztgx8j4j4o07.jpg',
    href: '/product/bracelet-062' as const,
    action: 'Открыть изделие',
  },
  {
    eyebrow: 'АВТОРСКИЕ КОЛЛЕКЦИИ',
    title: 'Истории,\nставшие формой',
    subtitle: 'Собрание украшений, в которых встречаются искусство и традиция.',
    image:
      'https://fedorov-jeweler.ru/upload/iblock/d80/wnsussdk5zn87s7ldw7pglu71a7xcpoa.jpg',
    href: '/collections' as const,
    action: 'Исследовать коллекции',
  },
];

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const { products, favorites, toggleFavorite, ready, error } = useStore();
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const scrollRef = useRef<ScrollViewInstance | null>(null);
  const categoryCards = categories.slice(1).flatMap((category) => {
    const product = products.find((item) => item.category === category);
    return product ? [{ category, image: product.image }] : [];
  });
  const popularBracelets = products.filter(
    (product) => product.category === 'Браслеты',
  );

  if (!ready) {
    return (
      <Screen>
        <Text style={styles.status}>
          {error ? `Ошибка базы данных: ${error}` : 'Загружаем коллекцию…'}
        </Text>
      </Screen>
    );
  }

  return (
    <Screen scroll={false} padded={false} topSafeArea={false}>
      <ScrollView
        ref={scrollRef}
        style={styles.homeScroll}
        contentContainerStyle={styles.homeContent}
        showsVerticalScrollIndicator={false}
      >
        <HomeCarousel slides={slides} />

        <View style={styles.sections}>
          <View style={styles.categoriesSection}>
            <SectionHeading title="Найти своё" detail="ИЗДЕЛИЯ ДОМА" />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoryRow}
            >
              {categoryCards.map(({ category, image }) => (
                <Pressable
                  key={category}
                  onPress={() => {
                    setSelectedCategory(category);
                    scrollRef.current?.scrollToEnd({ animated: true });
                  }}
                  style={styles.categoryCard}
                >
                  <Image
                    source={{ uri: image }}
                    style={styles.categoryImage}
                    contentFit="cover"
                    cachePolicy="memory-disk"
                    transition={180}
                  />
                  <LinearGradient
                    colors={['transparent', 'rgba(12,12,12,0.82)']}
                    locations={[0.35, 1]}
                    style={StyleSheet.absoluteFill}
                  />
                  <View style={styles.categoryCopy}>
                    <Text style={styles.categoryText}>{category}</Text>
                    <Feather name="arrow-up-right" size={14} color={colors.white} />
                  </View>
                </Pressable>
              ))}
            </ScrollView>
          </View>

          <View style={styles.productsSection}>
            <SectionHeading title="Популярные браслеты" detail="ХИТЫ ДОМА" />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.productRow}
            >
              {popularBracelets.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  width={width * 0.49}
                  favorite={favorites.includes(product.id)}
                  onToggleFavorite={() => void toggleFavorite(product.id)}
                />
              ))}
            </ScrollView>
          </View>

          <View style={styles.collectionsSection}>
            <View style={styles.collectionsHeading}>
              <SectionHeading
                title="Коллекции"
                detail="ИСТОРИИ И СМЫСЛЫ"
                stacked
              />
              <Link href="/collections" asChild>
                <Pressable
                  style={styles.allCollections}
                  accessibilityLabel="Открыть все коллекции"
                >
                  <Feather name="arrow-right" size={14} color={colors.accent} />
                </Pressable>
              </Link>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.collectionRow}
            >
              {collections.slice(0, 4).map((collection, index) => (
                <Link
                  key={collection.id}
                  href={`/collections/${collection.id}`}
                  asChild
                >
                  <Pressable
                    style={StyleSheet.flatten([
                      styles.collectionCard,
                      { width: Math.min(width * 0.68, 260) },
                    ])}
                  >
                    <Image
                      source={{ uri: collection.image }}
                      style={styles.collectionImage}
                      contentFit="cover"
                      cachePolicy="memory-disk"
                      transition={180}
                    />
                    <LinearGradient
                      colors={['rgba(12,12,12,0.08)', 'transparent', 'rgba(12,12,12,0.9)']}
                      locations={[0, 0.38, 1]}
                      style={StyleSheet.absoluteFill}
                    />
                    <View style={styles.collectionTopline}>
                      <Text style={styles.collectionEyebrow}>АВТОРСКАЯ ИСТОРИЯ</Text>
                      <Text style={styles.collectionNumber}>
                        {String(index + 1).padStart(2, '0')}
                      </Text>
                    </View>
                    <View style={styles.collectionBottom}>
                      <Text style={styles.collectionTitle} numberOfLines={3}>
                        {collection.title}
                      </Text>
                      <View style={styles.collectionArrow}>
                        <Feather
                          name="arrow-up-right"
                          size={15}
                          color={colors.background}
                        />
                      </View>
                    </View>
                  </Pressable>
                </Link>
              ))}
            </ScrollView>
          </View>

          <Link href="/journal" asChild>
            <Pressable style={styles.journalLink}>
              <View style={styles.journalIcon}>
                <Feather name="book-open" size={19} color={colors.accentLight} />
              </View>
              <View style={styles.journalCopy}>
                <Text style={styles.eyebrow}>ЖУРНАЛ ЮВЕЛИРНОГО ДОМА</Text>
                <Text style={styles.journalTitle}>Истории и традиции</Text>
              </View>
              <Feather name="arrow-right" size={18} color={colors.accentLight} />
            </Pressable>
          </Link>

          <CatalogSection
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  status: { color: colors.muted, marginTop: 50, textAlign: 'center' },
  homeScroll: { flex: 1, minHeight: 0 },
  homeContent: { flexGrow: 1, paddingBottom: 28 },
  sections: { paddingHorizontal: 20 },
  categoriesSection: { marginTop: 28 },
  categoryRow: { gap: 10, paddingRight: 20 },
  categoryCard: {
    width: 148,
    height: 116,
    justifyContent: 'flex-end',
    backgroundColor: colors.surface,
    borderRadius: 3,
    overflow: 'hidden',
  },
  categoryImage: { ...StyleSheet.absoluteFill },
  categoryCopy: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  categoryText: { color: colors.white, fontSize: 13, fontWeight: '500' },
  productsSection: { marginTop: 32 },
  productRow: { gap: 12, paddingRight: 20 },
  collectionsSection: { marginTop: 24 },
  collectionsHeading: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  allCollections: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  collectionRow: { gap: 12, paddingRight: 20 },
  collectionCard: {
    height: 226,
    justifyContent: 'flex-end',
    backgroundColor: colors.surface,
    borderRadius: 3,
    overflow: 'hidden',
  },
  collectionImage: { ...StyleSheet.absoluteFill },
  collectionTopline: {
    position: 'absolute',
    top: 14,
    left: 14,
    right: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  collectionEyebrow: {
    color: colors.accentLight,
    fontSize: 8,
    letterSpacing: 1.3,
  },
  collectionNumber: {
    color: 'rgba(255,255,255,0.76)',
    fontSize: 10,
    letterSpacing: 1,
  },
  collectionBottom: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 12,
    paddingHorizontal: 15,
    paddingBottom: 15,
  },
  collectionTitle: {
    color: colors.white,
    flex: 1,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '500',
  },
  collectionArrow: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.accentLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  journalLink: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 12,
    gap: 12,
  },
  journalIcon: {
    width: 38,
    height: 38,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  journalCopy: { flex: 1 },
  eyebrow: {
    color: colors.accentLight,
    fontSize: 8,
    letterSpacing: 1.5,
    marginBottom: 5,
  },
  journalTitle: { color: colors.text, fontSize: 14, fontWeight: '500' },
});
