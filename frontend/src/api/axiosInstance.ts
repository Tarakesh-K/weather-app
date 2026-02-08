import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_ENDPOINT,
    headers: {
        'Content-Type': 'application/json',
    },
});

// REQUEST INTERCEPTOR: Inject token into every call automatically
axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('accessToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// RESPONSE INTERCEPTOR: Global Error Handling
axiosInstance.interceptors.response.use(
    (response) => response, // If 2xx, just return the data
    (error) => {
        if (error.response?.status === 401) {
            // Token is invalid/expired
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
            window.location.href = '/'; // Force redirect to login
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;