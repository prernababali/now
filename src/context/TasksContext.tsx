import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { createTask, deleteTask, getTasks, updateTask as serviceUpdateTask } from "../services/taskService";
import { useAuth } from "./AuthContext";

interface Task {
    _id: string;
    title: string;
    description: string;
    deadline: string;
    priority: string;
    completed: boolean;
}

export interface TasksContextType {
    tasks: Task[];
    isLoading: boolean;
    addNewTask: (task: any) => Promise<void>;
    updateTask: (id: string, updates: any) => Promise<void>;
    removeTask: (id: string) => Promise<void>;
    toggleTaskCompletion: (id: string) => Promise<void>;
    refreshTasks: () => Promise<void>;
}

export const TasksContext = createContext<TasksContextType | undefined>(undefined);

export const TasksProvider = ({ children }: { children: React.ReactNode }) => {
    const { token } = useAuth();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    // ⭐ SORTING FUNCTION (Priority + Deadline)
    function sortTasks(tasks: Task[]) {
        const priorityScore: any = { high: 3, medium: 2, low: 1 };

        return tasks.sort((a, b) => {
            // Sort by Priority
            const pA = priorityScore[a.priority] || 0;
            const pB = priorityScore[b.priority] || 0;
            if (pA !== pB) return pB - pA;

            // Sort by Deadline
            const dA = a.deadline ? new Date(a.deadline).getTime() : Infinity;
            const dB = b.deadline ? new Date(b.deadline).getTime() : Infinity;
            return dA - dB;
        });
    }

    const refreshTasks = useCallback(async () => {
        if (!token) {
            setTasks([]);
            return;
        }

        setIsLoading(true);
        try {
            const data = await getTasks();
            setTasks(sortTasks(data)); // ⭐ apply sorting here
        } catch (error) {
            console.error("Failed to load tasks", error);
        } finally {
            setIsLoading(false);
        }
    }, [token]);

    useEffect(() => {
        refreshTasks();
    }, [refreshTasks]);

    const addNewTask = async (task: any) => {
        try {
            const newTask = await createTask(task);
            setTasks((prev) => sortTasks([...prev, newTask])); // ⭐ keep sorted
        } catch (error) {
            console.error("Failed to add task", error);
            throw error;
        }
    };

    const updateTask = async (id: string, updates: any) => {
        try {
            const updated = await serviceUpdateTask(id, updates);
            setTasks((prev) =>
                sortTasks(prev.map((t) => (t._id === id ? updated : t)))
            );
        } catch (error) {
            console.error("Failed to update task", error);
            throw error;
        }
    };

    const removeTask = async (id: string) => {
        try {
            await deleteTask(id);
            setTasks((prev) => prev.filter((t) => t._id !== id));
        } catch (error) {
            console.error("Failed to delete task", error);
            throw error;
        }
    };

    const toggleTaskCompletion = async (id: string) => {
        const task = tasks.find((t) => t._id === id);
        if (task) {
            try {
                const updated = await serviceUpdateTask(id, { completed: !task.completed });
                setTasks((prev) =>
                    sortTasks(prev.map((t) => (t._id === id ? updated : t)))
                );
            } catch (error) {
                console.error("Failed to toggle task", error);
            }
        }
    };

    return (
        <TasksContext.Provider
            value={{
                tasks,
                isLoading,
                addNewTask,
                updateTask,
                removeTask,
                toggleTaskCompletion,
                refreshTasks,
            }}
        >
            {children}
        </TasksContext.Provider>
    );
};

export const useTasks = (): TasksContextType => {
    const context = useContext(TasksContext);
    if (!context) {
        throw new Error("useTasks must be used within a TasksProvider");
    }
    return context;
};
