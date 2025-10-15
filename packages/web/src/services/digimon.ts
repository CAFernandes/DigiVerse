import { api } from './api';
import type { DigimonResponse, DigimonDetails, Digimon } from '../types';

export const digimonService = {
  /**
   * Get all Digimons
   */
  async getAll(): Promise<Digimon[]> {
    const { data } = await api.get<DigimonResponse>('/digimon');
    return data.digimons || [];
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
  }
};
