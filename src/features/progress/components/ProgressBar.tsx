import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors } from '../../../theme/colors';

type Props = { percent: number };

export default function ProgressBar({ percent }: Props) {
  const clamped = Math.max(0, Math.min(100, percent));
  return (
    <View style={styles.track}>
      <View style={[styles.fill, { width: `${clamped}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 9,
    backgroundColor: '#818CF8',
    borderRadius: 9,
    overflow: 'hidden',
  },
  fill: {
    height: 9,
    backgroundColor: '#FFFFFF',
    borderRadius: 9,
  },
});
