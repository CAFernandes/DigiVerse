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

    console.log('[API Interceptor] Token from localStorage:', token ? 'presente' : 'ausente');
    console.log('[API Interceptor] Request URL:', config.url);

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('[API Interceptor] Token adicionado ao header');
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

    // Don't intercept errors from /token or /auth/* endpoints
    if (
      originalRequest?.url?.includes('/token') ||
      originalRequest?.url?.includes('/auth/')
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

          const { data } = response.data;
          const newAccessToken = data.accessToken;
          const newRefreshToken = data.refreshToken;

          localStorage.setItem('@digimon:token', newAccessToken);
          if (newRefreshToken) {
            localStorage.setItem('@digimon:refreshToken', newRefreshToken);
          }

          // Retry original request
          if (error.config && error.config.headers) {
            error.config.headers.Authorization = `Bearer ${newAccessToken}`;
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
