import { api } from './api';
import type { TokenResponse } from '../types';

export const authService = {
  /**
   * Login user
   */
  async login(email: string, password: string): Promise<{ token: string; refreshToken?: string }> {
    const { data: response } = await api.post<TokenResponse>('/auth/login', {
      email,
      password
    });
    return {
      token: response.data.accessToken,
      refreshToken: response.data.refreshToken
    };
  },

  /**
   * Register new user
   */
  async register(
    name: string,
    email: string,
    password: string
  ): Promise<{ token: string; refreshToken?: string }> {
    const { data: response } = await api.post<TokenResponse>('/auth/register', {
      name,
      email,
      password
    });
    return {
      token: response.data.accessToken,
      refreshToken: response.data.refreshToken
    };
  },

  /**
   * Get authentication token
   */
  async getToken(): Promise<string> {
    const { data: response } = await api.get<{ accessToken: string; refreshToken: string; expiresIn: string; tokenType: string }>('/token');
    return response.accessToken;
  },

  /**
   * Refresh access token
   */
  async refreshToken(refreshToken: string): Promise<{ token: string; refreshToken: string }> {
    const { data: response } = await api.post<TokenResponse>('/auth/refresh', {
      refreshToken
    });
    return {
      token: response.data.accessToken,
      refreshToken: response.data.refreshToken || ''
    };
  }
};
