import type { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '../theme/colors';

type ScreenProps = PropsWithChildren<{
  scroll?: boolean;
  padded?: boolean;
  topSafeArea?: boolean;
}>;

export function Screen({
  children,
  scroll = true,
  padded = true,
  topSafeArea = true,
}: ScreenProps) {
  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={topSafeArea ? ['top'] : []}
    >
      {scroll ? (
        <ScrollView
          contentContainerStyle={[styles.content, padded && styles.padded]}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.screenContent, padded && styles.padded]}>
          {children}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1 },
  screenContent: { flex: 1 },
  padded: { paddingHorizontal: 20, paddingBottom: 28 },
});
