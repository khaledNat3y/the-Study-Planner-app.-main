import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScreenContainer from '../../../components/layout/ScreenContainer';
import AppHeader from '../../../components/common/AppHeader';
import AppLoader from '../../../components/common/AppLoader';
import EmptyState from '../../../components/common/EmptyState';
import { colors } from '../../../theme/colors';
import { useProgress } from '../hooks/useProgress';
import ProgressCard from '../components/ProgressCard';
import CompletedTaskCard from '../components/CompletedTaskCard';
import { progressStyles as styles } from '../styles/styles';

export default function ProgressScreen() {
  const { stats, recentTasks, loading, error } = useProgress();

  if (loading && !stats) {
    return (
      <ScreenContainer>
        <AppHeader title="My Progress" subtitle="A little progress every day adds up" />
        <AppLoader message="Loading your progress…" />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer scrollable>
      <AppHeader title="My Progress" subtitle="A little progress every day adds up" />

      {error && (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {stats && <ProgressCard stats={stats} />}

      {stats && (
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Ionicons name="checkmark-circle-outline" size={22} color={colors.success} />
            <Text style={styles.statValue}>{stats.completedTasks}</Text>
            <Text style={styles.statLabel}>Completed</Text>
          </View>
          <View style={styles.stat}>
            <Ionicons name="time-outline" size={22} color={colors.warning} />
            <Text style={styles.statValue}>{stats.pendingTasks}</Text>
            <Text style={styles.statLabel}>Pending</Text>
          </View>
          <View style={styles.stat}>
            <Ionicons name="layers-outline" size={22} color={colors.primary} />
            <Text style={styles.statValue}>{stats.totalTasks}</Text>
            <Text style={styles.statLabel}>Total tasks</Text>
          </View>
        </View>
      )}

      <Text style={styles.section}>Recent activity</Text>
      {recentTasks.length === 0 ? (
        <EmptyState
          title="No completed tasks yet"
          message="Finish a task and it will show up here."
        />
      ) : (
        <View style={styles.activityList}>
          {recentTasks.slice(0, 5).map(task => (
            <CompletedTaskCard key={task.id} task={task} />
          ))}
        </View>
      )}
    </ScreenContainer>
  );
}
