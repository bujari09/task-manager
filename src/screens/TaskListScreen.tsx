import React, { useLayoutEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  PanGestureHandler,
  PanGestureHandlerStateChangeEvent,
  State,
} from 'react-native-gesture-handler';

import { Button } from '../components/Button';
import { EmptyState } from '../components/EmptyState';
import { FilterTabs } from '../components/FilterTabs';
import { SearchBar } from '../components/SearchBar';
import { TaskItem } from '../components/TaskItem';
import { useTasks } from '../context/TaskContext';
import { colors, spacing } from '../theme/colors';
import { TaskFilter } from '../types/task';
import { TaskListScreenProps } from '../navigation/types';

/** Order of the filter views, used for swiping left/right between them. */
const FILTER_ORDER: TaskFilter[] = ['all', 'active', 'completed'];

/** Minimum horizontal distance (px) to count as a swipe. */
const SWIPE_THRESHOLD = 60;

export function TaskListScreen({ navigation }: TaskListScreenProps) {
  const { tasks, isLoading, isImporting, toggleTask, importSampleTasks } =
    useTasks();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<TaskFilter>('all');

  // Move to the next / previous filter view, clamped at the ends.
  const shiftFilter = (direction: 1 | -1) => {
    setFilter((current) => {
      const nextIndex = FILTER_ORDER.indexOf(current) + direction;
      if (nextIndex < 0 || nextIndex >= FILTER_ORDER.length) {
        return current;
      }
      return FILTER_ORDER[nextIndex];
    });
  };

  const handleSwipe = (event: PanGestureHandlerStateChangeEvent) => {
    if (event.nativeEvent.state !== State.END) {
      return;
    }
    const { translationX } = event.nativeEvent;
    if (translationX <= -SWIPE_THRESHOLD) {
      shiftFilter(1); // swipe left → next view (e.g. Active → Completed)
    } else if (translationX >= SWIPE_THRESHOLD) {
      shiftFilter(-1); // swipe right → previous view
    }
  };

  const handleImport = async () => {
    try {
      const added = await importSampleTasks();
      Alert.alert(
        'Tasks imported',
        `Added ${added} task${added === 1 ? '' : 's'} from the public API.`,
      );
    } catch {
      Alert.alert(
        'Import failed',
        'Could not load tasks from the API. Please check your internet connection and try again.',
      );
    }
  };

  // Keep the "Import from API" action always available in the header.
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () =>
        isImporting ? (
          <ActivityIndicator color={colors.accent} style={styles.headerAction} />
        ) : (
          <Pressable
            onPress={handleImport}
            hitSlop={8}
            style={styles.headerAction}
          >
            <Text style={styles.headerActionText}>Import</Text>
          </Pressable>
        ),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigation, isImporting]);

  // Apply the status filter and the title search together.
  const visibleTasks = useMemo(() => {
    const query = search.trim().toLowerCase();
    return tasks.filter((task) => {
      const matchesFilter =
        filter === 'all' ||
        (filter === 'completed' && task.completed) ||
        (filter === 'active' && !task.completed);
      const matchesSearch =
        query.length === 0 || task.title.toLowerCase().includes(query);
      return matchesFilter && matchesSearch;
    });
  }, [tasks, filter, search]);

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  const hasAnyTasks = tasks.length > 0;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <SearchBar value={search} onChangeText={setSearch} />
        <View style={styles.filterRow}>
          <FilterTabs value={filter} onChange={setFilter} />
        </View>
      </View>

      <PanGestureHandler
        activeOffsetX={[-20, 20]}
        failOffsetY={[-15, 15]}
        onHandlerStateChange={handleSwipe}
      >
        <View style={styles.listWrapper}>
          <FlatList
            data={visibleTasks}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <TaskItem
                task={item}
                onPress={() =>
                  navigation.navigate('TaskDetails', { taskId: item.id })
                }
                onToggle={() => toggleTask(item.id)}
              />
            )}
            ListEmptyComponent={
              hasAnyTasks ? (
                <EmptyState
                  icon="⌕"
                  title="Nothing here"
                  message="No tasks match this view."
                />
              ) : (
                <EmptyState
                  icon="✎"
                  title="Your list is empty"
                  message="Add your first task, or tap Import to pull a few samples from the API."
                />
              )
            }
          />
        </View>
      </PanGestureHandler>

      <View style={styles.footer}>
        <Button
          title="+  New task"
          onPress={() => navigation.navigate('AddTask')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  headerAction: {
    paddingHorizontal: spacing.xs,
  },
  headerActionText: {
    color: colors.accent,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  filterRow: {
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  listWrapper: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    flexGrow: 1,
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },
});
