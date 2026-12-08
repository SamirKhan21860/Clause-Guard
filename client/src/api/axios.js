import axios from 'axios';

const defaultApiUrl =
    import.meta.env.MODE === 'production'
        ? 'https://clauseguard-api.vercel.app/'
        : 'http://localhost:5000/api';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || defaultApiUrl,
    withCredentials: true
});

export default api;
