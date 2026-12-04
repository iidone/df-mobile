import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Link, type Href } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Animated,
  Pressable,
  Platform,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '../theme/colors';

export type HomeSlide = {
  brand?: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  href: Href;
  action: string;
};

export function HomeCarousel({ slides }: { slides: HomeSlide[] }) {
  const { width } = useWindowDimensions();
  const { top: safeAreaTop } = useSafeAreaInsets();
  const slideWidth = width;
  const slideHeight = 410 + safeAreaTop;
  const interval = slideWidth + 12;
  const [scrollX] = useState(() => new Animated.Value(0));
  const [entrance] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const animation = Animated.timing(entrance, {
      toValue: 1,
      duration: 520,
      useNativeDriver: Platform.OS !== 'web',
    });
    animation.start();
    return () => animation.stop();
  }, [entrance]);

  return (
    <View style={styles.container}>
      <Animated.ScrollView
        horizontal
        pagingEnabled={false}
        snapToInterval={interval}
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.carousel}
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: Platform.OS !== 'web' },
        )}
      >
        {slides.map((slide, index) => {
          const inputRange = [
            (index - 1) * interval,
            index * interval,
            (index + 1) * interval,
          ];
          const scale = scrollX.interpolate({
            inputRange,
            outputRange: [0.96, 1, 0.96],
            extrapolate: 'clamp',
          });
          return (
            <Link key={slide.title} href={slide.href} asChild>
              <Pressable>
                <Animated.View
                  style={[
                    styles.slide,
                    { width: slideWidth, height: slideHeight },
                    {
                      opacity: entrance,
                      transform: [
                        {
                          translateY: entrance.interpolate({
                            inputRange: [0, 1],
                            outputRange: [12, 0],
                          }),
                        },
                        { scale },
                      ],
                    },
                  ]}
                >
                  <Image
                    source={{ uri: slide.image }}
                    style={StyleSheet.absoluteFill}
                    contentFit="cover"
                    cachePolicy="memory-disk"
                    transition={250}
                  />
                  <LinearGradient
                    colors={[
                      'rgba(14,14,14,0.2)',
                      'rgba(14,14,14,0.03)',
                      'rgba(14,14,14,0.78)',
                      colors.background,
                    ]}
                    locations={[0, 0.46, 0.8, 1]}
                    style={StyleSheet.absoluteFill}
                  />
                  {slide.brand ? (
                    <View style={[styles.brand, { top: safeAreaTop + 21 }]}>
                      <Text style={styles.brandName}>{slide.brand}</Text>
                      <Text style={styles.brandCaption}>ЮВЕЛИРНЫЙ ДОМ</Text>
                    </View>
                  ) : null}
                  <View style={styles.copy}>
                    <Text style={styles.eyebrow}>{slide.eyebrow}</Text>
                    <Text style={styles.title}>{slide.title}</Text>
                    <Text style={styles.subtitle}>{slide.subtitle}</Text>
                    <View style={styles.action}>
                      <Text style={styles.actionText}>{slide.action}</Text>
                      <Feather name="arrow-right" size={15} color={colors.background} />
                    </View>
                  </View>
                  <Text style={[styles.counter, { top: safeAreaTop + 17 }]}>
                    0{index + 1}
                  </Text>
                </Animated.View>
              </Pressable>
            </Link>
          );
        })}
      </Animated.ScrollView>
      <View style={styles.dots}>
        {slides.map((slide, index) => {
          const inputRange = [
            (index - 1) * interval,
            index * interval,
            (index + 1) * interval,
          ];
          return (
            <Animated.View
              key={slide.title}
              style={[
                styles.dot,
                {
                  transform: [
                    {
                      scaleX: scrollX.interpolate({
                        inputRange,
                        outputRange: [1 / 3, 1, 1 / 3],
                        extrapolate: 'clamp',
                      }),
                    },
                  ],
                  opacity: scrollX.interpolate({
                    inputRange,
                    outputRange: [0.4, 1, 0.4],
                    extrapolate: 'clamp',
                  }),
                },
              ]}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignSelf: 'stretch' },
  carousel: { gap: 12 },
  slide: {
    borderRadius: 0,
    backgroundColor: colors.surface,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  brand: {
    position: 'absolute',
    top: 21,
    left: 22,
  },
  brandName: {
    color: colors.white,
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 2,
  },
  brandCaption: {
    color: colors.accentLight,
    fontSize: 8,
    letterSpacing: 2.5,
    marginTop: 5,
  },
  copy: { paddingHorizontal: 22, paddingBottom: 25, maxWidth: 330 },
  eyebrow: {
    color: colors.accentLight,
    fontSize: 9,
    letterSpacing: 2,
    marginBottom: 10,
  },
  title: {
    color: colors.white,
    fontSize: 31,
    lineHeight: 38,
    fontWeight: '500',
  },
  subtitle: {
    color: '#E4E0DB',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 9,
    marginBottom: 17,
  },
  action: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: colors.accentLight,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  actionText: { color: colors.background, fontSize: 10, fontWeight: '600' },
  counter: {
    position: 'absolute',
    top: 17,
    right: 17,
    color: colors.white,
    fontSize: 10,
    letterSpacing: 1.5,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    paddingTop: 13,
  },
  dot: {
    width: 18,
    height: 4,
    borderRadius: 3,
    backgroundColor: colors.accentLight,
  },
});
