import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, softShadow, spacing } from '../theme/colors';
import { Task } from '../types/task';

interface TaskItemProps {
  task: Task;
  onPress: () => void;
  onToggle: () => void;
}

/** A single task row: round checkbox, title/description and a soft status pill. */
export function TaskItem({ task, onPress, onToggle }: TaskItemProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.container,
        softShadow,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
    >
      <Pressable
        onPress={onToggle}
        hitSlop={10}
        style={[styles.checkbox, task.completed && styles.checkboxChecked]}
      >
        {task.completed && <Text style={styles.checkmark}>✓</Text>}
      </Pressable>

      <View style={styles.content}>
        <Text
          style={[styles.title, task.completed && styles.titleCompleted]}
          numberOfLines={1}
        >
          {task.title}
        </Text>
        {!!task.description && (
          <Text style={styles.description} numberOfLines={1}>
            {task.description}
          </Text>
        )}

        <View style={styles.pillRow}>
          <View
            style={[
              styles.pill,
              task.completed ? styles.pillDone : styles.pillActive,
            ]}
          >
            <View
              style={[
                styles.dot,
                { backgroundColor: task.completed ? colors.done : colors.pending },
              ]}
            />
            <Text
              style={[
                styles.pillText,
                { color: task.completed ? colors.done : colors.pending },
              ]}
            >
              {task.completed ? 'completed' : 'active'}
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  pressed: {
    opacity: 0.92,
    transform: [{ scale: 0.995 }],
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: radius.pill,
    borderWidth: 2,
    borderColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: colors.accent,
  },
  checkmark: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '800',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16.5,
    fontWeight: '700',
    color: colors.text,
    letterSpacing: 0.1,
  },
  titleCompleted: {
    color: colors.textMuted,
  },
  description: {
    fontSize: 13.5,
    color: colors.textMuted,
    marginTop: 3,
  },
  pillRow: {
    flexDirection: 'row',
    marginTop: spacing.sm,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  pillActive: {
    backgroundColor: colors.pendingSoft,
  },
  pillDone: {
    backgroundColor: colors.doneSoft,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: radius.pill,
    marginRight: 6,
  },
  pillText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
