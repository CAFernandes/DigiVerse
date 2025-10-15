import { api } from './api';
import type { LevelResponse, Level } from '../types';

export const levelService = {
  /**
   * Get all levels
   */
  async getAll(): Promise<Level[]> {
    const { data } = await api.get<LevelResponse>('/levels');
    return data.levels || [];
  },

  /**
   * Get level by ID
   */
  async getById(id: number): Promise<Level> {
    const { data } = await api.get<LevelResponse>(`/levels/${id}`);
    if (!data.level) {
      throw new Error('Level not found');
    }
    return data.level;
  },

  /**
   * Get Digimons by level
   */
  async getDigimonsByLevel(levelId: number) {
    const { data } = await api.get(`/levels/${levelId}/digimons`);
    return data;
  }
};
