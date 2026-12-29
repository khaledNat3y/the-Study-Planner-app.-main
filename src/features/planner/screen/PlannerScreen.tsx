import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import ScreenContainer from '../../../components/layout/ScreenContainer';
import AppHeader from '../../../components/common/AppHeader';
import { colors } from '../../../theme/colors';

const days = [
  { day: 'SUN', date: '28', active: false },
  { day: 'MON', date: '29', active: true },
  { day: 'TUE', date: '30', active: false },
  { day: 'WED', date: '31', active: false },
  { day: 'THU', date: '01', active: false },
];

const schedule = [
  { time: '09:00 AM', title: 'React Native lecture', type: 'University', color: '#4F46E5' },
  { time: '12:30 PM', title: 'Work on Study Planner', type: 'Project', color: '#0D9488' },
  { time: '04:00 PM', title: 'Review database notes', type: 'Study', color: '#D97706' },
];

export default function PlannerScreen() {
  return (
    <ScreenContainer scrollable>
      <AppHeader title="Planner" subtitle="Plan your week, one day at a time" />
      <View style={styles.week}>
        {days.map(day => (
          <View key={day.date} style={[styles.day, day.active && styles.activeDay]}>
            <Text style={[styles.dayName, day.active && styles.activeText]}>{day.day}</Text>
            <Text style={[styles.dayDate, day.active && styles.activeText]}>{day.date}</Text>
          </View>
        ))}
      </View>
      <Text style={styles.heading}>Monday's schedule</Text>
      {schedule.map(item => (
        <View key={item.time} style={styles.event}>
          <Text style={styles.time}>{item.time}</Text>
          <View style={[styles.eventLine, { backgroundColor: item.color }]} />
          <View style={styles.eventBody}>
            <Text style={styles.eventTitle}>{item.title}</Text>
            <Text style={styles.eventType}>{item.type}</Text>
          </View>
        </View>
      ))}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  week: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: colors.surface, padding: 12, borderRadius: 18, borderWidth: 1, borderColor: colors.border },
  day: { alignItems: 'center', gap: 7, paddingVertical: 9, paddingHorizontal: 10, borderRadius: 12 },
  activeDay: { backgroundColor: colors.primary },
  dayName: { color: colors.muted, fontSize: 10, fontWeight: '700' },
  dayDate: { color: colors.text, fontSize: 16, fontWeight: '800' },
  activeText: { color: '#FFFFFF' },
  heading: { color: colors.text, fontSize: 18, fontWeight: '800', marginTop: 5 },
  event: { flexDirection: 'row', alignItems: 'center', gap: 13, backgroundColor: colors.surface, borderRadius: 15, padding: 15, borderWidth: 1, borderColor: colors.border },
  time: { color: colors.muted, fontSize: 11, width: 68 },
  eventLine: { width: 4, height: 42, borderRadius: 4 },
  eventBody: { flex: 1, gap: 5 },
  eventTitle: { color: colors.text, fontSize: 14, fontWeight: '700' },
  eventType: { color: colors.muted, fontSize: 11 },
});
