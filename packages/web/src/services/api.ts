import axios, { AxiosError } from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('@digimon:token');

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config;

    // Don't intercept errors from /token or /auth/refresh endpoints
    if (
      originalRequest?.url?.includes('/token') ||
      originalRequest?.url?.includes('/auth/refresh') ||
      originalRequest?.url?.includes('/auth/login')
    ) {
      return Promise.reject(error);
    }

    if (error.response?.status === 401) {
      // Token expired, try to refresh
      const refreshToken = localStorage.getItem('@digimon:refreshToken');

      if (refreshToken) {
        try {
          const response = await axios.post(
            `${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/auth/refresh`,
            {
              refreshToken
            }
          );

          const { token, refreshToken: newRefreshToken } = response.data;

          localStorage.setItem('@digimon:token', token);
          if (newRefreshToken) {
            localStorage.setItem('@digimon:refreshToken', newRefreshToken);
          }

          // Retry original request
          if (error.config) {
            error.config.headers.Authorization = `Bearer ${token}`;
            return api.request(error.config);
          }
        } catch (refreshError) {
          // Refresh failed, clear storage and redirect to login
          localStorage.removeItem('@digimon:token');
          localStorage.removeItem('@digimon:refreshToken');
          window.location.href = '/login';
        }
      } else {
        // No refresh token, redirect to login
        localStorage.removeItem('@digimon:token');
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  }
);

export { api };
