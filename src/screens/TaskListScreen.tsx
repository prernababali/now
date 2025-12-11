import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React, { useEffect } from 'react';
import {
    ActivityIndicator,
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../context/TasksContext';

export default function TaskListScreen() {
    const { tasks, isLoading, refreshTasks, toggleTaskCompletion, removeTask } =
        useTasks();

    const { logout } = useAuth();
    const navigation = useNavigation<any>();

    useEffect(() => {
        refreshTasks();
    }, [refreshTasks]);

    const renderItem = ({ item }: { item: any }) => (
        <View style={styles.taskItem}>
           <TouchableOpacity
    style={styles.checkButton}
    onPress={() => {
        if (item.completed) {
            Alert.alert(
                "Mark as Incomplete?",
                "Do you want to mark this task as NOT completed?",
                [
                    { text: "No" },
                    { text: "Yes", onPress: () => toggleTaskCompletion(item._id) }
                ]
            );
        } else {
            Alert.alert(
                "Mark as Completed?",
                "Are you sure this task is completed?",
                [
                    { text: "No" },
                    { text: "Yes", onPress: () => toggleTaskCompletion(item._id) }
                ]
            );
        }
    }}
>

                <Ionicons
                    name={item.completed ? 'checkbox' : 'square-outline'}
                    size={24}
                    color="#007BFF"
                />
            </TouchableOpacity>

            <View style={styles.taskContent}>
                <Text
                    style={[styles.taskTitle, item.completed && styles.completedText]}
                >
                    {item.title}
                </Text>

                {item.description ? (
                    <Text style={styles.taskDesc}>{item.description}</Text>
                ) : null}

                {item.deadline ? (
                    <Text style={styles.deadline}>
                        📅 {new Date(item.deadline).toDateString()}
                    </Text>
                ) : null}

                {item.priority ? (
                    <Text style={[styles.priority, getPriorityStyle(item.priority)]}>
                        ⚡ Priority: {item.priority.toUpperCase()}
                    </Text>
                ) : null}
            </View>

            <View style={styles.actionsContainer}>
                <TouchableOpacity
                    onPress={() => navigation.navigate('AddTask', { task: item })}
                    style={styles.actionButton}
                >
                    <Ionicons name="pencil-outline" size={24} color="#FF9500" />
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => removeTask(item._id)}
                    style={styles.actionButton}
                >
                    <Ionicons name="trash-outline" size={24} color="#FF3B30" />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>My Tasks</Text>
                <TouchableOpacity onPress={logout}>
                    <Ionicons name="log-out-outline" size={28} color="#000" />
                </TouchableOpacity>
            </View>

            {isLoading && tasks.length === 0 ? (
                <ActivityIndicator size="large" style={{ marginTop: 20 }} />
            ) : (
                <FlatList
                    data={tasks}
                    keyExtractor={(item) => item._id}
                    renderItem={renderItem}
                    contentContainerStyle={styles.list}
                    ListEmptyComponent={
                        <Text style={styles.emptyText}>No tasks yet. Add one!</Text>
                    }
                />
            )}

            <TouchableOpacity
                style={styles.fab}
                onPress={() => navigation.navigate('AddTask')}
            >
                <Ionicons name="add" size={32} color="#fff" />
            </TouchableOpacity>
        </View>
    );
}

function getPriorityStyle(priority: string) {
    switch (priority) {
        case 'high':
            return { color: '#FF3B30' };
        case 'medium':
            return { color: '#FF9500' };
        case 'low':
            return { color: '#34C759' };
        default:
            return { color: '#007BFF' };
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        paddingTop: 60,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    list: {
        padding: 20,
    },
    taskItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 12,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    checkButton: {
        marginRight: 10,
    },
    taskContent: {
        flex: 1,
    },
    taskTitle: {
        fontSize: 18,
        fontWeight: '600',
    },
    completedText: {
        textDecorationLine: 'line-through',
        color: '#aaa',
    },
    taskDesc: {
        fontSize: 14,
        color: '#666',
        marginTop: 2,
    },
    deadline: {
        fontSize: 13,
        color: '#444',
        marginTop: 6,
    },
    priority: {
        fontSize: 13,
        marginTop: 3,
        fontWeight: '600',
    },
    actionsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    actionButton: {
        marginLeft: 10,
        padding: 5,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 50,
        color: '#888',
        fontSize: 16,
    },
    fab: {
        position: 'absolute',
        right: 20,
        bottom: 30,
        backgroundColor: '#007BFF',
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
    },
});
