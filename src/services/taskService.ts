import axios from "axios";

// Change this to your backend URL
const API_URL = "http://192.168.0.105:4000/api";// For Android emulator


// ===============================
// 🔐 Set auth token for all requests
// ===============================
export const setAuthToken = (token: string | null) => {
    if (token) {
        axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
        delete axios.defaults.headers.common["Authorization"];
    }
};

// ===============================
// ➕ Create a new task
// ===============================
export const createTask = async (taskData: any) => {
    const res = await axios.post(`${API_URL}/tasks`, taskData);
    return res.data;
};

// ===============================
// 📌 Get all tasks for logged-in user
// ===============================
export const getTasks = async () => {
    const res = await axios.get(`${API_URL}/tasks`);
    return res.data;
};

// ===============================
// ✏ Update task (edit title, desc, etc.)
// ===============================
export const updateTask = async (taskId: string, updates: any) => {
    const res = await axios.put(`${API_URL}/tasks/${taskId}`, updates);
    return res.data;
};

// ===============================
// ✔ Mark task as completed
// ===============================
export const markCompleted = async (taskId: string) => {
    const res = await axios.patch(`${API_URL}/tasks/${taskId}/complete`);
    return res.data;
};

// ===============================
// 🗑 Delete a task
// ===============================
export const deleteTask = async (taskId: string) => {
    const res = await axios.delete(`${API_URL}/tasks/${taskId}`);
    return res.data;
};
