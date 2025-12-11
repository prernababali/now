import axios from "axios";
import { setAuthToken } from "./taskService";

const API_URL = "http://192.168.0.105:4000/api";

export const registerUser = async (userData: any) => {
    const res = await axios.post(`${API_URL}/users/register`, userData);
    if (res.data.token) {
        setAuthToken(res.data.token);
    }
    return res.data;
};

export const loginUser = async (userData: any) => {
    const res = await axios.post(`${API_URL}/users/login`, userData);
    if (res.data.token) {
        setAuthToken(res.data.token);
    }
    return res.data;
};

export const logoutUser = async () => {
    setAuthToken(null);
};
