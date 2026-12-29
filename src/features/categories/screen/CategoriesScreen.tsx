import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScreenContainer from '../../../components/layout/ScreenContainer';
import AppHeader from '../../../components/common/AppHeader';
import { colors } from '../../../theme/colors';

const categories = [
  { name: 'University', count: 8, icon: 'school-outline' as const, color: '#4F46E5', bg: '#EEF2FF' },
  { name: 'Personal', count: 4, icon: 'person-outline' as const, color: '#0D9488', bg: '#CCFBF1' },
  { name: 'Project', count: 6, icon: 'laptop-outline' as const, color: '#D97706', bg: '#FEF3C7' },
  { name: 'Reading', count: 3, icon: 'book-outline' as const, color: '#DB2777', bg: '#FCE7F3' },
];

export default function CategoriesScreen() {
  return (
    <ScreenContainer scrollable>
      <AppHeader title="Categories" subtitle="Keep your tasks organized" />
      <View style={styles.grid}>
        {categories.map(item => (
          <View key={item.name} style={styles.card}>
            <View style={[styles.icon, { backgroundColor: item.bg }]}>
              <Ionicons name={item.icon} size={24} color={item.color} />
            </View>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.count}>{item.count} tasks</Text>
          </View>
        ))}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  card: { width: '47%', minHeight: 150, backgroundColor: colors.surface, borderRadius: 18, padding: 16, borderWidth: 1, borderColor: colors.border, justifyContent: 'center', gap: 8 },
  icon: { width: 48, height: 48, borderRadius: 15, alignItems: 'center', justifyContent: 'center', marginBottom: 5 },
  name: { color: colors.text, fontSize: 15, fontWeight: '800' },
  count: { color: colors.muted, fontSize: 12 },
});
