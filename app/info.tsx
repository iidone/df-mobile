import { Feather } from '@expo/vector-icons';
import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { EmptyState } from '../src/components/EmptyState';
import { MessengerLinks } from '../src/components/MessengerLinks';
import { Screen } from '../src/components/Screen';
import { colors } from '../src/theme/colors';
import { openExternalLink } from '../src/utils/externalLinks';

const content: Record<string, { title: string; paragraphs: string[] }> = {
  delivery: {
    title: 'Оплата и доставка',
    paragraphs: [
      'Изделия в наличии оплачиваются полностью при оформлении заказа. Для изготовления украшения на заказ требуется предоплата 50%, остаток — после готовности изделия.',
      'Доставка по России осуществляется службой СДЭК, бесплатно и с полной страховкой. Ориентировочный срок — от 2 до 7 рабочих дней.',
      'Международная доставка выполняется EMS. Стоимость рассчитывается индивидуально.',
      'Доступна рассрочка до 500 000 ₽ через Т-Банк и сервис «Долями».',
    ],
  },
  about: {
    title: 'Ювелирный дом',
    paragraphs: [
      'Дмитрий Сергеевич Фёдоров — основатель и художественный руководитель Ювелирного дома.',
      'Более семи лет команда мастеров создаёт авторские изделия из золота, платины, серебра, агата и эбена.',
      'Новейшие технологии и ручная работа помогают воплощать идеи и передавать вечные ценности через ювелирную форму.',
    ],
  },
  contacts: {
    title: 'Контакты',
    paragraphs: [
      'Бесплатный звонок по России: +7 (800) 301-70-05.',
      'Мы на связи ежедневно с 9:00 до 21:00.',
      'Почта: mail@fedorov-jeweler.ru',
      'Бутики и социальные сети доступны на fedorov-jeweler.ru/contacts/.',
    ],
  },
  offer: {
    title: 'Публичная оферта',
    paragraphs: [
      'Публичный договор-оферта о продаже товаров Ювелирного дома «Дмитрий Фёдоров».',
      'Актуальный текст договора доступен на официальном сайте. Перед оформлением заказа ознакомьтесь с его условиями.',
    ],
  },
};

export default function InfoScreen() {
  const { section } = useLocalSearchParams<{ section?: string }>();
  const router = useRouter();
  const selected = section ?? 'about';
  const page = content[selected];

  return (
    <Screen>
      <Pressable onPress={() => router.back()} style={styles.back}>
        <Feather name="arrow-left" size={18} color={colors.text} />
        <Text style={styles.backText}>Назад</Text>
      </Pressable>
      {selected === 'reviews' || selected === 'certificates' ? (
        <>
          <Text style={styles.eyebrow}>ЮВЕЛИРНЫЙ ДОМ</Text>
          <Text style={styles.title}>
            {selected === 'reviews' ? 'Отзывы клиентов' : 'Сертификаты'}
          </Text>
          <EmptyState
            icon={selected === 'reviews' ? 'message-circle' : 'award'}
            title={
              selected === 'reviews'
                ? 'Отзывы скоро появятся'
                : 'Сертификаты скоро появятся'
            }
            subtitle="Раздел подготовлен. Данные будут загружаться из базы сайта после подключения серверного API."
          />
        </>
      ) : (
        <>
          <Text style={styles.eyebrow}>ЮВЕЛИРНЫЙ ДОМ</Text>
          <Text style={styles.title}>{page?.title}</Text>
          {page?.paragraphs.map((paragraph) => (
            <Text key={paragraph} style={styles.paragraph}>
              {paragraph}
            </Text>
          ))}
          {selected === 'offer' ? (
            <Pressable
              style={styles.callButton}
              onPress={() =>
                void openExternalLink('https://fedorov-jeweler.ru/oferta/')
              }
            >
              <Feather name="external-link" size={16} color={colors.background} />
              <Text style={styles.callText}>Открыть полный текст оферты</Text>
            </Pressable>
          ) : null}
          {selected === 'contacts' ? (
            <>
              <Link href="tel:+78003017005" asChild>
                <Pressable style={styles.callButton}>
                  <Feather name="phone" size={16} color={colors.background} />
                  <Text style={styles.callText}>Позвонить в ювелирный дом</Text>
                </Pressable>
              </Link>
              <MessengerLinks />
            </>
          ) : null}
        </>
      )}
      <View style={styles.foot}>
        <Text style={styles.site}>Подробности: fedorov-jeweler.ru</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  back: { flexDirection: 'row', alignItems: 'center', gap: 9, paddingVertical: 12 },
  backText: { color: colors.text, fontSize: 12 },
  eyebrow: { color: colors.accent, fontSize: 9, letterSpacing: 1.8, marginTop: 18 },
  title: { color: colors.text, fontSize: 28, fontWeight: '500', marginTop: 8, marginBottom: 15 },
  paragraph: { color: colors.muted, fontSize: 13, lineHeight: 21, marginBottom: 14 },
  callButton: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accentLight,
    paddingVertical: 14,
    marginTop: 8,
  },
  callText: { color: colors.background, fontSize: 12, fontWeight: '600' },
  foot: { borderTopWidth: 1, borderTopColor: colors.border, marginTop: 22, paddingTop: 14 },
  site: { color: colors.muted, fontSize: 11 },
});
