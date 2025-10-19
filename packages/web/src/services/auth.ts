import { api } from './api';
import type { TokenResponse } from '../types';

export const authService = {
  /**
   * Register new user
   */
  async register(name: string, email: string, password: string): Promise<{ token: string; refreshToken: string }> {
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
   * Login user - Generate access and refresh tokens
   */
  async login(): Promise<{ token: string; refreshToken: string }> {
    const { data: response } = await api.post<TokenResponse>('/auth/login');
    return {
      token: response.data.accessToken,
      refreshToken: response.data.refreshToken
    };
  },

  /**
   * Get authentication token (legacy endpoint for compatibility)
   */
  async getToken(): Promise<{ token: string; refreshToken: string }> {
    const { data } = await api.get<{
      accessToken: string;
      refreshToken: string;
      expiresIn: string;
      tokenType: string
    }>('/token');
    return {
      token: data.accessToken,
      refreshToken: data.refreshToken
    };
  },

  /**
   * Refresh access token using refresh token
   */
  async refreshToken(refreshToken: string): Promise<{ token: string; refreshToken: string }> {
    const { data: response } = await api.post<TokenResponse>('/auth/refresh', {
      refreshToken
    });
    return {
      token: response.data.accessToken,
      refreshToken: response.data.refreshToken
    };
  },

  /**
   * Logout - Revoke refresh token
   */
  async logout(refreshToken: string): Promise<void> {
    await api.post('/auth/logout', {
      refreshToken
    });
  },

  /**
   * Logout from all devices - Revoke all user's refresh tokens
   */
  async logoutAll(userId: string): Promise<number> {
    const { data } = await api.post<{ status: boolean; message: string; data: { revokedTokens: number } }>(
      '/auth/logout-all',
      {
        userId
      }
    );
    return data.data.revokedTokens;
  }
};
