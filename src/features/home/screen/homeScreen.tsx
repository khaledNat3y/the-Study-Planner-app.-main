import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppLoader from '../../../components/common/AppLoader';
import { colors } from '../../../theme/colors';
import { useHomeOverview } from '../hooks/useHomeOverview';
import { HomeCategory, HomeTask } from '../types/public.types';
import type { MainTabParamList } from '../../../navigation/MainTabNavigator';

const CATEGORY_ICONS: { icon: keyof typeof Ionicons.glyphMap; color: string; bg: string }[] = [
  { icon: 'briefcase-outline', color: '#DB2777', bg: '#FFE4F2' },
  { icon: 'person-outline', color: '#7C3AED', bg: '#EDE4FF' },
  { icon: 'book-outline', color: '#EA580C', bg: '#FFE6D4' },
  { icon: 'newspaper-outline', color: '#CA8A04', bg: '#FFF6D4' },
];
const DUO_BACKGROUNDS = ['#E7F3FF', '#FFE9E1'];

function CountBadge({ count }: { count: number }) {
  return (
    <View style={styles.countBadge}>
      <Text style={styles.countBadgeText}>{count}</Text>
    </View>
  );
}

function taskCountForCategory(tasks: HomeTask[], categoryId: string) {
  return tasks.filter(t => String(t.category_id) === String(categoryId)).length;
}

function CategoryIcon({ index, size = 14 }: { index: number; size?: number }) {
  const meta = CATEGORY_ICONS[index % CATEGORY_ICONS.length];
  return (
    <View style={[styles.miniChip, { backgroundColor: meta.bg }]}>
      <Ionicons name={meta.icon} size={size} color={meta.color} />
    </View>
  );
}

export default function HomeScreen() {
  const navigation = useNavigation<BottomTabNavigationProp<MainTabParamList>>();
  const { overview, loading, error } = useHomeOverview();
  const { stats, categories, tasks, activeCount, userName } = overview;

  if (loading) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <AppLoader message="Loading your dashboard…" />
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.root}>
      {/* decorative blobs */}
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <View style={[styles.blob, styles.blobTopLeft]} />
        <View style={[styles.blob, styles.blobTopRight]} />
        <View style={[styles.blob, styles.blobMid]} />
      </View>

      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* header */}
          <View style={styles.header}>
            <Image source={require('../../../../assets/avatar.png')} style={styles.avatar} />
            <View style={styles.greeting}>
              <Text style={styles.hello}>Hello!</Text>
              <Text style={styles.name} numberOfLines={1}>
                {(userName ?? 'there').toUpperCase()}
              </Text>
            </View>
            <Ionicons name="notifications-outline" size={24} color={colors.text} />
          </View>

          {error && (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          {/* progress card */}
          <View style={styles.progressCard}>
            <View style={styles.progressLeft}>
              <Text style={styles.progressTitle}>
                {stats.percent >= 100 ? 'All Done!' : 'Your Today is\nAlmost Done!'}
              </Text>
              <Pressable
                style={styles.viewTasks}
                onPress={() => navigation.navigate('Tasks')}
              >
                <Text style={styles.viewTasksText}>View Tasks</Text>
              </Pressable>
            </View>
            <View style={styles.ringOuter}>
              <View style={styles.ringInner}>
                <Text style={styles.ringText}>{stats.percent}%</Text>
              </View>
            </View>
            <Ionicons name="ellipsis-horizontal" size={24} color="#FFFFFF" style={styles.moreIcon} />
          </View>

          {/* in progress */}
          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>In Progress</Text>
            <CountBadge count={activeCount} />
          </View>
          {categories.length === 0 ? (
            <Text style={styles.emptyHint}>
              No categories yet — create some from the Categories tab.
            </Text>
          ) : (
            <View style={styles.duoRow}>
              {categories.slice(0, 2).map((c, i) => (
                <Pressable
                  key={c.id}
                  style={[styles.duoCard, { backgroundColor: DUO_BACKGROUNDS[i % 2] }]}
                  onPress={() => navigation.navigate('Categories')}
                >
                  <CategoryIcon index={i} />
                  <Text style={styles.duoName} numberOfLines={1}>
                    {c.name}
                  </Text>
                  <Text style={styles.duoCount}>{taskCountForCategory(tasks, c.id)} tasks</Text>
                </Pressable>
              ))}
            </View>
          )}

          {/* task groups */}
          <View style={[styles.sectionRow, { marginTop: 16 }]}>
            <Text style={styles.sectionTitle}>Task Groups</Text>
            <CountBadge count={categories.length} />
          </View>
          <View style={styles.groups}>
            {categories.map((c: HomeCategory, i: number) => (
              <Pressable
                key={c.id}
                style={styles.groupCard}
                onPress={() => navigation.navigate('Categories')}
              >
                <CategoryIcon index={i} size={20} />
                <View style={styles.groupText}>
                  <Text style={styles.groupName} numberOfLines={1}>
                    {c.name}
                  </Text>
                  <Text style={styles.groupCount}>{taskCountForCategory(tasks, c.id)} Tasks</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.muted} />
              </Pressable>
            ))}
            {categories.length === 0 && (
              <Text style={styles.emptyHint}>No task groups yet.</Text>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  safe: { flex: 1 },
  scroll: { padding: 18, paddingBottom: 120, gap: 0 },
  blob: {
    position: 'absolute',
    borderRadius: 999,
    opacity: 0.5,
  },
  blobTopLeft: {
    width: 220,
    height: 220,
    top: -70,
    left: -60,
    backgroundColor: '#EDE4FF',
  },
  blobTopRight: {
    width: 180,
    height: 180,
    top: -40,
    right: -50,
    backgroundColor: '#FFE4F2',
  },
  blobMid: {
    width: 160,
    height: 160,
    top: 330,
    right: -70,
    backgroundColor: '#E7F3FF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  avatar: { width: 46, height: 46, borderRadius: 23 },
  greeting: { flex: 1 },
  hello: { color: colors.text, fontSize: 14 },
  name: { color: colors.text, fontSize: 19, fontWeight: '700' },
  errorBox: {
    marginTop: 12,
    backgroundColor: '#FEF2F2',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  errorText: { color: colors.danger, fontSize: 13, textAlign: 'center' },
  progressCard: {
    marginTop: 24,
    minHeight: 146,
    borderRadius: 24,
    backgroundColor: colors.primary,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressLeft: { flex: 1, gap: 18 },
  progressTitle: { color: '#FFFFFF', fontSize: 14, lineHeight: 19, fontWeight: '600' },
  viewTasks: {
    alignSelf: 'flex-start',
    backgroundColor: '#EEE9FF',
    borderRadius: 9,
    paddingHorizontal: 18,
    paddingVertical: 9,
  },
  viewTasksText: { color: colors.primary, fontSize: 14, fontWeight: '700' },
  ringOuter: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#8764FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringInner: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#EEE9FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringText: { color: colors.primary, fontSize: 14, fontWeight: '700' },
  moreIcon: { position: 'absolute', top: 16, right: 16 },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 24,
  },
  sectionTitle: { color: colors.text, fontSize: 19, fontWeight: '700' },
  countBadge: {
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#EDE8FF',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  countBadgeText: { color: colors.primary, fontSize: 11 },
  emptyHint: { color: colors.muted, fontSize: 13, marginTop: 12 },
  duoRow: { flexDirection: 'row', gap: 16, marginTop: 16 },
  duoCard: {
    flex: 1,
    minHeight: 101,
    borderRadius: 19,
    padding: 16,
    gap: 4,
  },
  duoName: { color: colors.muted, fontSize: 11, marginTop: 8 },
  duoCount: { color: '#130F26', fontSize: 14 },
  groups: { marginTop: 16, gap: 16 },
  groupCard: {
    minHeight: 66,
    borderRadius: 15,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  miniChip: {
    width: 24,
    height: 24,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  groupText: { flex: 1 },
  groupName: { color: colors.text, fontSize: 14 },
  groupCount: { color: colors.muted, fontSize: 11, marginTop: 4 },
});
