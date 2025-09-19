import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Интерцептор для добавления токена
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Token ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Экспортируем методы для API
export const api = {
  // Получение токена
  login(username, password) {
    return apiClient.post('/api-token-auth/', { username, password });
  },

  // Строительные объекты
  getSites(page = 1) {
    return apiClient.get(`/sites/?page=${page}`);
  },

  // Отчеты
  getReports(page = 1) {
    return apiClient.get(`/reports/?page=${page}`);
  },

  // Сотрудники
  getEmployees(page = 1) {
    return apiClient.get(`/employees/?page=${page}`);
  },

  // Статистика
  getOverallStatistics() {
    return apiClient.get('/statistics/overall/');
  }
};

export default apiClient;
