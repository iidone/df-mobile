import { Feather } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '../../src/components/Screen';
import { MessengerLinks } from '../../src/components/MessengerLinks';
import { colors } from '../../src/theme/colors';

const links = [
  { title: 'Статьи и новости', icon: 'book-open', href: '/journal' },
  { title: 'Коллекции', icon: 'layers', href: '/collections' },
  { title: 'Отзывы клиентов', icon: 'message-circle', href: '/info?section=reviews' },
  { title: 'Сертификаты', icon: 'award', href: '/info?section=certificates' },
  { title: 'Публичная оферта', icon: 'file-text', href: '/info?section=offer' },
  { title: 'Оплата и доставка', icon: 'truck', href: '/info?section=delivery' },
  { title: 'О ювелирном доме', icon: 'info', href: '/info?section=about' },
  { title: 'Контакты', icon: 'phone', href: '/info?section=contacts' },
] as const;

export default function ProfileScreen() {
  return (
    <Screen>
      <Text style={styles.eyebrow}>ЮВЕЛИРНЫЙ ДОМ</Text>
      <Text style={styles.title}>Дмитрий Фёдоров</Text>
      <Text style={styles.subtitle}>
        Авторские высокохудожественные изделия со смыслом
      </Text>
      <View style={styles.links}>
        {links.map(({ title, icon, href }) => (
          <Link key={title} href={href} asChild>
            <Pressable style={styles.row}>
              <View style={styles.iconBox}>
                <Feather name={icon} size={17} color={colors.accent} />
              </View>
              <Text style={styles.rowTitle}>{title}</Text>
              <Feather name="chevron-right" size={18} color={colors.muted} />
            </Pressable>
          </Link>
        ))}
      </View>
      <View style={styles.contact}>
        <Text style={styles.contactEyebrow}>МЫ НА СВЯЗИ</Text>
        <Text style={styles.phone}>+7 (800) 301-70-05</Text>
        <Text style={styles.hours}>Ежедневно с 9:00 до 21:00</Text>
        <MessengerLinks />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  eyebrow: { color: colors.accent, fontSize: 9, letterSpacing: 1.8, marginTop: 16 },
  title: { color: colors.text, fontSize: 28, fontWeight: '500', marginTop: 8 },
  subtitle: { color: colors.muted, fontSize: 12, lineHeight: 18, marginTop: 8 },
  links: { marginTop: 24 },
  row: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: 13,
  },
  iconBox: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  rowTitle: { flex: 1, color: colors.text, fontSize: 13 },
  contact: { backgroundColor: colors.surface, padding: 18, marginTop: 28 },
  contactEyebrow: { color: colors.accent, fontSize: 9, letterSpacing: 1.5 },
  phone: { color: colors.text, fontSize: 20, fontWeight: '500', marginTop: 10 },
  hours: { color: colors.muted, fontSize: 11, marginTop: 6 },
});
