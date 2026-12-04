import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '../../src/components/Screen';
import { colors } from '../../src/theme/colors';

export default function ConstructorScreen() {
  return (
    <Screen>
      <Text style={styles.eyebrow}>ЮВЕЛИРНЫЙ ДОМ</Text>
      <Text style={styles.title}>Конструктор изделий</Text>
      <View style={styles.card}>
        <View style={styles.icon}>
          <Feather name="tool" size={25} color={colors.accentLight} />
        </View>
        <Text style={styles.comingSoon}>СКОРО</Text>
        <Text style={styles.cardTitle}>Создайте украшение по своему вкусу</Text>
        <Text style={styles.description}>
          Здесь появится конструктор, в котором можно будет подобрать материалы,
          детали и параметры изделия. Расскажите, каким вы хотите его видеть.
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  eyebrow: { color: colors.accent, fontSize: 9, letterSpacing: 1.8, marginTop: 16 },
  title: { color: colors.text, fontSize: 28, fontWeight: '500', marginTop: 8 },
  card: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 24,
    paddingVertical: 38,
    marginTop: 28,
  },
  icon: {
    width: 58,
    height: 58,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 29,
  },
  comingSoon: {
    color: colors.accentLight,
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 22,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 19,
    lineHeight: 26,
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 10,
  },
  description: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: 10,
  },
});
