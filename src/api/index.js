import axios from 'axios';

const api = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getRecipes = (params) => api.get('/recipes', { params });
export const searchRecipes = (params) => api.get('/recipes/search', { params });

export default api;
