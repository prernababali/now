import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTasks } from '../context/TasksContext';


console.log("USING BLUE UI VERSION");


type ParamList = {
  AddTask: { task?: any };
};

export default function AddTaskScreen() {
  const route = useRoute<RouteProp<ParamList, 'AddTask'>>();
  const taskToEdit = route.params?.task;

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [deadline, setDeadline] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const { addNewTask, updateTask } = useTasks();
  const navigation = useNavigation();

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDescription(taskToEdit.description || '');
      setPriority(taskToEdit.priority || 'medium');
      setDeadline(taskToEdit.deadline ? new Date(taskToEdit.deadline) : null);
    }
  }, [taskToEdit]);

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Validation', 'Title is required');
      return;
    }

    const taskData = {
      title,
      description,
      priority,
      deadline: deadline ? deadline.toISOString() : null,
    };

    try {
      if (taskToEdit) {
        await updateTask(taskToEdit._id, taskData);
      } else {
        await addNewTask({ ...taskData, completed: false });
      }
      navigation.goBack();
    } catch (e) {
      console.log(e);
      Alert.alert('Error', 'Could not save task');
    }
  };

  const onChangeDate = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setDeadline(selectedDate);
      if (Platform.OS === 'android') setShowDatePicker(false);
    } else {
      if (Platform.OS === 'android') setShowDatePicker(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={28} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{taskToEdit ? 'Edit Task' : 'New Task'}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.form}>
        <Text style={styles.label}>Title</Text>
        <TextInput
          style={styles.input}
          placeholder="What needs to be done?"
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Additional details..."
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />

        <Text style={styles.label}>Priority</Text>
        <View style={styles.priorityContainer}>
          {(['low', 'medium', 'high'] as const).map((p) => (
            <TouchableOpacity
              key={p}
              style={[
                styles.priorityButton,
                priority === p && styles.priorityActive,
                {
                  backgroundColor:
                    priority === p ? getPriorityColor(p) : '#f0f0f0',
                },
              ]}
              onPress={() => setPriority(p)}
            >
              <Text
                style={[
                  styles.priorityText,
                  priority === p && { color: '#fff' },
                ]}
              >
                {p.toUpperCase()}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Deadline</Text>
        <TouchableOpacity style={styles.dateDataButton} onPress={() => setShowDatePicker(true)}>
          <Ionicons name="calendar-outline" size={20} color="#555" />
          <Text style={styles.dateText}>
            {deadline ? deadline.toDateString() : 'Set Deadline'}
          </Text>
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            value={deadline || new Date()}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={onChangeDate}
            minimumDate={new Date()}
          />
        )}

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>{taskToEdit ? 'Update Task' : 'Save Task'}</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

function getPriorityColor(priority: string) {
  switch (priority) {
    case 'high':
      return '#FF3B30';
    case 'medium':
      return '#FF9500';
    case 'low':
      return '#34C759';
    default:
      return '#007BFF';
  }
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  backButton: { marginRight: 15 },
  headerTitle: { fontSize: 20, fontWeight: 'bold' },
  form: { padding: 20, paddingBottom: 100 },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    borderRadius: 12,
    backgroundColor: '#f9f9f9',
    fontSize: 16,
  },
  textArea: { height: 100 },
  priorityContainer: { flexDirection: 'row', marginBottom: 10, gap: 10 },
  priorityButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  priorityActive: { borderColor: '#000' },
  priorityText: { fontWeight: '600', color: '#333' },
  dateDataButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 20,
  },
  dateText: { marginLeft: 10, fontSize: 16, color: '#333' },
  saveButton: {
    backgroundColor: '#007BFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 30,
    elevation: 5,
  },
  saveButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
});
