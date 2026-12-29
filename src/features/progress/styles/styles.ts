import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';

export const progressStyles = StyleSheet.create({
  stats: { flexDirection: 'row', gap: 9 },
  stat: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 15,
    padding: 12,
    alignItems: 'center',
    gap: 7,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statValue: { color: colors.text, fontSize: 20, fontWeight: '800' },
  statLabel: { color: colors.muted, fontSize: 10, textAlign: 'center' },
  section: { color: colors.text, fontSize: 18, fontWeight: '800', marginTop: 4 },
  activityList: { gap: 10 },
  errorBox: {
    backgroundColor: '#FEF2F2',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  errorText: { color: colors.danger, fontSize: 13, textAlign: 'center' },
});
