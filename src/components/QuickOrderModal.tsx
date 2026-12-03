import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '../theme/colors';

export type QuickOrderContact = {
  name: string;
  phone: string;
};

type QuickOrderModalProps = {
  visible: boolean;
  productName: string;
  productPrice: number;
  submitting: boolean;
  onClose: () => void;
  onSubmit: (contact: QuickOrderContact) => void | Promise<void>;
};

export function QuickOrderModal({
  visible,
  productName,
  productPrice,
  submitting,
  onClose,
  onSubmit,
}: QuickOrderModalProps) {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Закрыть форму быстрого заказа"
        />
        <KeyboardAvoidingView
          style={styles.keyboard}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          pointerEvents="box-none"
        >
          <View
            style={[
              styles.sheet,
              {
                maxHeight: height * 0.9,
                paddingBottom: Math.max(insets.bottom, 20),
              },
            ]}
          >
            <ScrollView
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.content}
            >
              <View style={styles.handle} />
              <View style={styles.heading}>
                <View style={styles.headingCopy}>
                  <Text style={styles.title}>Купить в 1 клик</Text>
                  <Text style={styles.productName} numberOfLines={2}>
                    {productName}
                  </Text>
                  <Text style={styles.price}>
                    {productPrice.toLocaleString('ru-RU')} ₽
                  </Text>
                </View>
                <Pressable
                  onPress={onClose}
                  style={styles.close}
                  accessibilityRole="button"
                  accessibilityLabel="Закрыть"
                  hitSlop={8}
                >
                  <Feather name="x" size={19} color={colors.text} />
                </Pressable>
              </View>

              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Ваше имя (необязательно)"
                placeholderTextColor={colors.muted}
                autoCapitalize="words"
                autoComplete="name"
                returnKeyType="next"
                style={styles.input}
                accessibilityLabel="Ваше имя"
              />
              <TextInput
                value={phone}
                onChangeText={setPhone}
                placeholder="Номер телефона"
                placeholderTextColor={colors.muted}
                keyboardType="phone-pad"
                textContentType="telephoneNumber"
                autoComplete="tel"
                maxLength={24}
                returnKeyType="done"
                style={styles.input}
                accessibilityLabel="Номер телефона"
              />

              <Text style={styles.note}>
                Заявка сохранится в приложении, затем откроется WhatsApp с
                готовым сообщением. Чтобы передать запрос менеджеру, нажмите
                «Отправить» в чате.
              </Text>
              <Pressable
                onPress={() => void onSubmit({ name: name.trim(), phone: phone.trim() })}
                disabled={submitting}
                style={[styles.submit, submitting && styles.submitDisabled]}
              >
                <Text style={styles.submitText}>
                  {submitting ? 'Сохраняем заявку…' : 'Продолжить в WhatsApp'}
                </Text>
                <Feather
                  name="arrow-up-right"
                  size={16}
                  color={colors.background}
                />
              </Pressable>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.64)',
  },
  keyboard: { flex: 1, justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: colors.background,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    borderTopWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 22,
    paddingTop: 12,
  },
  content: { paddingBottom: 8 },
  handle: {
    alignSelf: 'center',
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
    marginBottom: 22,
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 22,
  },
  headingCopy: { flex: 1 },
  title: { color: colors.text, fontSize: 21, fontWeight: '600' },
  productName: { color: colors.muted, fontSize: 12, lineHeight: 18, marginTop: 7 },
  price: { color: colors.accentLight, fontSize: 15, fontWeight: '600', marginTop: 5 },
  close: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    color: colors.text,
    fontSize: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 13,
    marginBottom: 10,
  },
  note: { color: colors.muted, fontSize: 10, lineHeight: 16, marginTop: 5 },
  submit: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.accentLight,
    paddingHorizontal: 16,
    marginTop: 17,
  },
  submitDisabled: { opacity: 0.65 },
  submitText: { color: colors.background, fontSize: 12, fontWeight: '600' },
});
