import DateTimePicker from '@react-native-community/datetimepicker';
import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Alert, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppButton from '../../../components/common/AppButton';
import AppInput from '../../../components/common/AppInput';
import { colors } from '../../../theme/colors';
import { tasksService } from '../service/tasks.service';
import { Category, Priority, Task } from '../types/task.types';

const PRIORITIES: { key: Priority; label: string; color: string }[] = [
  { key: 'low', label: 'Low', color: colors.primary },
  { key: 'medium', label: 'Medium', color: colors.warning },
  { key: 'high', label: 'High', color: colors.danger },
];

function toISODateLocal(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function formatDate(d?: Date | null) {
  if (!d) return 'Select a due date';
  return d.toLocaleDateString([], { day: 'numeric', month: 'short', year: 'numeric' });
}

function parseDueDate(value?: string | null): Date | null {
  if (!value) return null;
  const d = new Date(value.length === 10 ? `${value}T00:00:00` : value);
  return isNaN(d.getTime()) ? null : d;
}

function FieldCard({
  label,
  value,
  onPress,
  children,
}: {
  label: string;
  value?: string;
  onPress?: () => void;
  children?: React.ReactNode;
}) {
  const inner = (
    <View style={styles.card}>
      <View style={styles.cardText}>
        <Text style={styles.cardLabel}>{label}</Text>
        {value !== undefined && <Text style={styles.cardValue} numberOfLines={1}>{value}</Text>}
      </View>
      {children}
      {onPress && <Ionicons name="chevron-down" size={20} color={colors.muted} style={styles.chevron} />}
    </View>
  );
  return onPress ? (
    <Pressable onPress={onPress} style={({ pressed }) => pressed && { opacity: 0.85 }}>
      {inner}
    </Pressable>
  ) : (
    inner
  );
}

type Props = {
  mode: 'add' | 'edit';
  taskId?: string;
  onSaved?: () => void;
  onDeleted?: () => void;
};

export default function TaskForm({ mode, taskId, onSaved, onDeleted }: Props) {
  const isEdit = mode === 'edit';
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [priority, setPriority] = useState<Priority>('medium');
  const [dueDate, setDueDate] = useState<Date | null>(null);
  const [loadingTask, setLoadingTask] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPicker, setShowPicker] = useState(false);
  const [categoryModal, setCategoryModal] = useState(false);
  const [newCategoryModal, setNewCategoryModal] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [creatingCategory, setCreatingCategory] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    tasksService.getCategories().then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    if (!isEdit || !taskId) return;
    (async () => {
      try {
        const t = await tasksService.get(taskId);
        setTitle(t.title);
        setDescription(t.description ?? '');
        setPriority(t.priority);
        setCategoryId(t.categoryId != null ? String(t.categoryId) : null);
        setDueDate(parseDueDate(t.dueDate));
      } catch (e: any) {
        setError(e?.message ?? 'Could not load task');
      } finally {
        setLoadingTask(false);
      }
    })();
  }, [isEdit, taskId]);

  const selectedCategory = useMemo(
    () => categories.find(c => c.id === categoryId) ?? null,
    [categories, categoryId]
  );

  const save = async () => {
    if (!title.trim()) {
      setError('Please enter a task title');
      return;
    }
    if (!dueDate) {
      setError('Please choose a due date — every task needs a deadline');
      return;
    }
    setSaving(true);
    setError(null);
    const payload = {
      title: title.trim(),
      description: description.trim() || undefined,
      priority,
      due_date: toISODateLocal(dueDate),
      category_id: categoryId,
    };
    try {
      if (isEdit && taskId) await tasksService.update(taskId, payload);
      else await tasksService.create(payload);
      onSaved?.();
    } catch (e: any) {
      setError(e?.message ?? 'Could not save task');
    } finally {
      setSaving(false);
    }
  };

  const remove = () => {
    if (!taskId) return;
    Alert.alert('Delete task', 'Are you sure you want to delete this task?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          setSaving(true);
          setError(null);
          try {
            await tasksService.remove(taskId);
            onDeleted?.();
          } catch (e: any) {
            setError(e?.message ?? 'Could not delete task');
            setSaving(false);
          }
        },
      },
    ]);
  };

  const createCategory = async () => {
    const name = newCategoryName.trim();
    if (!name) return;
    setCreatingCategory(true);
    try {
      const cat = await tasksService.createCategory(name);
      setCategories(current => [...current, cat]);
      setCategoryId(cat.id);
      setNewCategoryModal(false);
      setNewCategoryName('');
    } catch (e: any) {
      setError(e?.message ?? 'Could not create category');
    } finally {
      setCreatingCategory(false);
    }
  };

  if (loadingTask) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.body}>
      <ScrollView contentContainerStyle={styles.form} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <FieldCard
          label="Task Group"
          value={selectedCategory?.name ?? 'No category'}
          onPress={() => setCategoryModal(true)}
        />

        <FieldCard label="Task Title">
          <TextInput
            style={styles.titleInput}
            value={title}
            onChangeText={setTitle}
            placeholder="e.g. Finish chapter 5 problems"
            placeholderTextColor={colors.muted}
          />
        </FieldCard>

        <FieldCard label="Description">
          <TextInput
            style={styles.descInput}
            value={description}
            onChangeText={setDescription}
            multiline
            placeholder="Description"
            placeholderTextColor={colors.muted}
            textAlignVertical="top"
          />
        </FieldCard>

        <FieldCard label="Priority">
          <View style={styles.priorityRow}>
            {PRIORITIES.map(p => {
              const active = priority === p.key;
              return (
                <Pressable
                  key={p.key}
                  onPress={() => setPriority(p.key)}
                  style={[styles.priorityChip, active && { backgroundColor: colors.primary }]}
                >
                  <Text style={[styles.priorityText, { color: active ? '#FFFFFF' : p.color }]}>
                    {p.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </FieldCard>

        <FieldCard
          label="Due Date"
          value={formatDate(dueDate)}
          onPress={() => setShowPicker(true)}
        />

        {error && <Text style={styles.errorText}>{error}</Text>}
      </ScrollView>

      <View style={styles.actions}>
        {isEdit && (
          <View style={styles.deleteWrap}>
            <AppButton title="Delete" variant="light" onPress={remove} />
          </View>
        )}
        <View style={styles.saveWrap}>
          <AppButton
            title={saving ? 'Saving…' : isEdit ? 'Save' : 'Add Task'}
            onPress={save}
          />
        </View>
      </View>

      {showPicker && Platform.OS !== 'web' && (
        <DateTimePicker
          value={dueDate ?? new Date()}
          mode="date"
          display="default"
          onChange={(event, date) => {
            setShowPicker(false);
            if (event.type === 'set' && date) setDueDate(date);
          }}
        />
      )}
      {showPicker && Platform.OS === 'web' && (
        <WebDateModal
          initial={dueDate}
          onSubmit={d => {
            setDueDate(d);
            setShowPicker(false);
          }}
          onCancel={() => setShowPicker(false)}
        />
      )}

      {/* category picker */}
      <Modal visible={categoryModal} transparent animationType="fade" onRequestClose={() => setCategoryModal(false)}>
        <View style={styles.modalRoot}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setCategoryModal(false)} />
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>Task Group</Text>
            <ScrollView style={{ maxHeight: 320 }}>
              <Pressable style={styles.sheetRow} onPress={() => { setCategoryId(null); setCategoryModal(false); }}>
                <Text style={styles.sheetRowText}>No category</Text>
                {!categoryId && <Ionicons name="checkmark" size={18} color={colors.primary} />}
              </Pressable>
              {categories.map(c => (
                <Pressable
                  key={c.id}
                  style={styles.sheetRow}
                  onPress={() => { setCategoryId(c.id); setCategoryModal(false); }}
                >
                  <Text style={styles.sheetRowText}>{c.name}</Text>
                  {c.id === categoryId && <Ionicons name="checkmark" size={18} color={colors.primary} />}
                </Pressable>
              ))}
            </ScrollView>
            <Pressable style={styles.sheetRow} onPress={() => { setCategoryModal(false); setNewCategoryModal(true); }}>
              <Text style={[styles.sheetRowText, { color: colors.primary }]}>+ New category</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* new category */}
      <Modal visible={newCategoryModal} transparent animationType="fade" onRequestClose={() => setNewCategoryModal(false)}>
        <View style={styles.modalRoot}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setNewCategoryModal(false)} />
          <View style={[styles.sheet, { padding: 20 }]}>
            <Text style={styles.sheetTitle}>New Category</Text>
            <AppInput
              label="Category name"
              value={newCategoryName}
              onChangeText={setNewCategoryName}
              placeholder="e.g. Exams"
              autoFocus
            />
            {error && <Text style={styles.errorText}>{error}</Text>}
            <View style={styles.modalButtons}>
              <Pressable style={[styles.miniBtn, { backgroundColor: colors.primaryLight }]} onPress={() => setNewCategoryModal(false)}>
                <Text style={[styles.miniBtnText, { color: colors.primary }]}>Cancel</Text>
              </Pressable>
              <Pressable style={[styles.miniBtn, styles.miniBtnPrimary, creatingCategory && { opacity: 0.6 }]} onPress={createCategory} disabled={creatingCategory}>
                <Text style={styles.miniBtnText}>{creatingCategory ? 'Adding…' : 'Add'}</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function WebDateModal({ initial, onSubmit, onCancel }: { initial: Date | null; onSubmit: (d: Date | null) => void; onCancel: () => void }) {
  const [text, setText] = useState(initial ? toISODateLocal(initial) : '');
  return (
    <Modal visible transparent animationType="fade" onRequestClose={onCancel}>
      <View style={styles.modalRoot}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onCancel} />
        <View style={[styles.sheet, { padding: 20 }]}>
          <Text style={styles.sheetTitle}>Due date (YYYY-MM-DD)</Text>
          <AppInput label="Date" value={text} onChangeText={setText} placeholder="2026-12-31" autoFocus />
          <View style={styles.modalButtons}>
            <Pressable style={[styles.miniBtn, { backgroundColor: colors.primaryLight }]} onPress={onCancel}>
              <Text style={[styles.miniBtnText, { color: colors.primary }]}>Cancel</Text>
            </Pressable>
            <Pressable
              style={[styles.miniBtn, styles.miniBtnPrimary]}
              onPress={() => {
                const d = new Date(text);
                onSubmit(isNaN(d.getTime()) ? null : d);
              }}
            >
              <Text style={styles.miniBtnText}>OK</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  body: { flex: 1 },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  form: { padding: 18, gap: 16, paddingBottom: 24 },
  card: {
    minHeight: 63,
    borderRadius: 15,
    backgroundColor: colors.surface,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
  },
  cardText: { gap: 4 },
  cardLabel: { color: colors.muted, fontSize: 9 },
  cardValue: { color: colors.text, fontSize: 14, marginTop: 3 },
  chevron: { position: 'absolute', right: 16, top: 22 },
  titleInput: { color: colors.text, fontSize: 14, padding: 0, marginTop: 4 },
  descInput: {
    color: colors.text,
    fontSize: 12,
    padding: 0,
    marginTop: 6,
    minHeight: 76,
  },
  priorityRow: { flexDirection: 'row', gap: 8, marginTop: 8 },
  priorityChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  priorityText: { fontSize: 12 },
  errorText: { color: colors.danger, fontSize: 13, textAlign: 'center' },
  actions: { flexDirection: 'row', gap: 10, paddingHorizontal: 18, paddingBottom: 18 },
  deleteWrap: { flex: 0.6 },
  saveWrap: { flex: 1 },
  modalRoot: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  sheet: {
    width: '100%',
    maxWidth: 340,
    borderRadius: 15,
    backgroundColor: colors.surface,
    padding: 16,
  },
  sheetTitle: { color: colors.text, fontSize: 18, fontWeight: '700', marginBottom: 12 },
  sheetRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  sheetRowText: { color: colors.text, fontSize: 15 },
  modalButtons: { flexDirection: 'row', gap: 10, marginTop: 16 },
  miniBtn: { paddingHorizontal: 18, paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  miniBtnPrimary: { backgroundColor: colors.primary, flex: 1 },
  miniBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
});
