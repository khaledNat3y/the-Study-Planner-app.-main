import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '../../theme/colors';

type Props = { title: string; onPress: () => void; variant?: 'primary' | 'light' };

export default function AppButton({ title, onPress, variant = 'primary' }: Props) {
  return (
    <Pressable onPress={onPress} style={[styles.button, variant === 'light' && styles.light]}>
      <Text style={[styles.text, variant === 'light' && styles.lightText]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { backgroundColor: colors.primary, paddingVertical: 13, paddingHorizontal: 16, borderRadius: 13, alignItems: 'center' },
  light: { backgroundColor: colors.primaryLight },
  text: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  lightText: { color: colors.primary },
});
