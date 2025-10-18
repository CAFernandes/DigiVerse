import { api } from './api';

export interface Type {
  id: number;
  name: string;
}

export interface TypeResponse {
  status: boolean;
  message: string;
  types?: Type[];
}

export const typeService = {
  /**
   * Get all Digimon types
   */
  async getAll(): Promise<Type[]> {
    const { data } = await api.get<TypeResponse>('/types');
    return data.types || [];
  }
};
