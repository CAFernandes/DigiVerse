import { api } from './api';
import type { DigimonResponse, DigimonDetails, Digimon } from '../types';

export const digimonService = {
  /**
   * Get all Digimons
   */
  async getAll(): Promise<Digimon[]> {
    const { data } = await api.get<DigimonResponse>('/digimon');
    // Map 'title' from API to 'level' for frontend
    return (data.digimons || []).map(digimon => ({
      ...digimon,
      level: (digimon as any).title || digimon.level || '',
      levelId: digimon.levelId || 0
    }));
  },

  /**
   * Get Digimon by ID with evolution data
   */
  async getById(id: number): Promise<DigimonDetails> {
    const { data } = await api.get<DigimonResponse>(`/digimon/${id}`);
    if (!data.digimon) {
      throw new Error('Digimon not found');
    }
    return data.digimon;
  },

  /**
   * Search Digimons by name
   */
  async searchByName(name: string): Promise<Digimon[]> {
    const { data } = await api.get<DigimonResponse>(`/digimon/search/${name}`);
    return data.digimons || [];
  },

  /**
   * Create new Digimon
   */
  async create(digimon: Partial<Digimon>): Promise<Digimon> {
    const { data } = await api.post<DigimonResponse>('/digimon', digimon);
    if (!data.digimon) {
      throw new Error('Failed to create Digimon');
    }
    return data.digimon;
  },

  /**
   * Update Digimon
   */
  async update(id: number, digimon: Partial<Digimon>): Promise<Digimon> {
    const { data } = await api.put<DigimonResponse>('/digimon', {
      id,
      ...digimon
    });
    if (!data.digimon) {
      throw new Error('Failed to update Digimon');
    }
    return data.digimon;
  },

  /**
   * Delete Digimon
   */
  async delete(id: number): Promise<void> {
    await api.delete('/digimon', {
      data: { id }
    });
  },

  /**
   * Filter Digimons with advanced criteria
   */
  async filter(params: {
    name?: string;
    levelId?: number;
    typeId?: number;
    attributeId?: number;
    page?: number;
    limit?: number;
  }): Promise<{ digimons: Digimon[]; pagination: any }> {
    const { data } = await api.get<any>('/digimon/filter', { params });
    // Map 'title' from API to 'level' for frontend
    const digimons = (data.digimons || []).map((digimon: any) => ({
      ...digimon,
      level: digimon.level || digimon.title || ''
    }));
    return {
      digimons,
      pagination: data.pagination || {}
    };
  }
};
