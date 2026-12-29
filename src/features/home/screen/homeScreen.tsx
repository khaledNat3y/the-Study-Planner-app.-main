import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import ScreenContainer from '../../../components/layout/ScreenContainer';
import AppHeader from '../../../components/common/AppHeader';
import { colors } from '../../../theme/colors';

export default function HomeScreen() {
  return (
    <ScreenContainer scrollable>
      <AppHeader title="Home" subtitle="Your study overview" />
      <View style={styles.card}>
        <Text style={styles.text}>
          Home tab content will be implemented in the home feature branch.
        </Text>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  text: { color: colors.muted, fontSize: 14, textAlign: 'center' },
});
