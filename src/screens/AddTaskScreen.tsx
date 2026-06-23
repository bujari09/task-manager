import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from 'react-native';

import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { useTasks } from '../context/TaskContext';
import { colors, spacing } from '../theme/colors';
import { AddTaskScreenProps } from '../navigation/types';

const TITLE_MAX_LENGTH = 60;

export function AddTaskScreen({ navigation }: AddTaskScreenProps) {
  const { addTask } = useTasks();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [titleError, setTitleError] = useState<string | undefined>();

  const validate = (): boolean => {
    const trimmed = title.trim();
    if (trimmed.length === 0) {
      setTitleError('Title is required.');
      return false;
    }
    if (trimmed.length > TITLE_MAX_LENGTH) {
      setTitleError(`Title must be ${TITLE_MAX_LENGTH} characters or fewer.`);
      return false;
    }
    setTitleError(undefined);
    return true;
  };

  const handleSave = () => {
    if (!validate()) {
      return;
    }
    addTask({ title, description });
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Input
          label="Title *"
          value={title}
          onChangeText={(text) => {
            setTitle(text);
            if (titleError) {
              setTitleError(undefined);
            }
          }}
          placeholder="e.g. Buy groceries"
          error={titleError}
          maxLength={TITLE_MAX_LENGTH}
          autoFocus
        />

        <Input
          label="Description"
          value={description}
          onChangeText={setDescription}
          placeholder="Optional details about the task"
          multiline
          numberOfLines={4}
          style={styles.descriptionInput}
        />

        <Button title="Save task" onPress={handleSave} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.md,
  },
  descriptionInput: {
    height: 100,
    textAlignVertical: 'top',
  },
});
