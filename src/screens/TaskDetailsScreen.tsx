import React, { useEffect } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '../components/Button';
import { EmptyState } from '../components/EmptyState';
import { useTasks } from '../context/TaskContext';
import { colors, radius, softShadow, spacing } from '../theme/colors';
import { formatDate } from '../utils/date';
import { TaskDetailsScreenProps } from '../navigation/types';

export function TaskDetailsScreen({
  route,
  navigation,
}: TaskDetailsScreenProps) {
  const { taskId } = route.params;
  const { getTaskById, toggleTask, deleteTask } = useTasks();
  const task = getTaskById(taskId);

  // If the task no longer exists (e.g. it was deleted), leave the screen.
  useEffect(() => {
    if (!task) {
      navigation.goBack();
    }
  }, [task, navigation]);

  if (!task) {
    return (
      <View style={styles.container}>
        <EmptyState title="Task not found" message="This task no longer exists." />
      </View>
    );
  }

  const handleDelete = () => {
    Alert.alert('Delete task', 'Are you sure you want to delete this task?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteTask(task.id);
          navigation.goBack();
        },
      },
    ]);
  };

  const statusColor = task.completed ? colors.done : colors.pending;
  const statusBg = task.completed ? colors.doneSoft : colors.pendingSoft;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={[styles.card, softShadow]}>
        <View style={[styles.statusPill, { backgroundColor: statusBg }]}>
          <View style={[styles.dot, { backgroundColor: statusColor }]} />
          <Text style={[styles.statusText, { color: statusColor }]}>
            {task.completed ? 'Completed' : 'Active'}
          </Text>
        </View>

        <Text style={styles.title}>{task.title}</Text>

        <View style={styles.divider} />

        <Text style={styles.sectionLabel}>Description</Text>
        <Text style={styles.description}>
          {task.description || 'No description provided.'}
        </Text>

        <Text style={styles.sectionLabel}>Created</Text>
        <Text style={styles.meta}>{formatDate(task.createdAt)}</Text>
      </View>

      <Button
        title={task.completed ? 'Mark as active' : 'Mark as completed'}
        variant="secondary"
        onPress={() => toggleTask(task.id)}
        style={styles.actionButton}
      />
      <Button title="Delete task" variant="danger" onPress={handleDelete} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.pill,
    marginBottom: spacing.md,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: radius.pill,
    marginRight: 7,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: 0.2,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },
  description: {
    fontSize: 16,
    color: colors.text,
    lineHeight: 23,
  },
  meta: {
    fontSize: 15,
    color: colors.text,
  },
  actionButton: {
    marginBottom: spacing.sm,
  },
});
