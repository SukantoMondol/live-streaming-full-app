import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { Platform } from 'react-native';

// API Base URL - change this to your backend URL
const API_BASE_URL = Platform.OS === 'android' ? 'http://10.0.2.2:3001' : 'http://192.168.0.100:3001';

// Create axios instance
const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add auth token
api.interceptors.request.use(
    async (config) => {
        const token = await AsyncStorage.getItem('auth_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        if (error.response?.status === 401) {
            // Token expired, clear storage
            await AsyncStorage.removeItem('auth_token');
            await AsyncStorage.removeItem('user');
        }
        return Promise.reject(error);
    }
);

export { api, API_BASE_URL };
export default api;
