import { api } from './api';

export interface Attribute {
  id: number;
  name: string;
}

export interface AttributeResponse {
  status: boolean;
  message: string;
  attributes?: Attribute[];
}

export const attributeService = {
  /**
   * Get all Digimon attributes
   */
  async getAll(): Promise<Attribute[]> {
    const { data } = await api.get<AttributeResponse>('/attributes');
    return data.attributes || [];
  }
};
