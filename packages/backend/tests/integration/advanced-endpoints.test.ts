import { describe, it, expect, beforeAll } from '@jest/globals';

describe('Advanced Endpoints Integration Tests', () => {
  const BASE_URL = 'http://localhost:3000';
  let authToken: string;

  // Helper function to get authentication token
  beforeAll(async () => {
    const tokenResponse = await fetch(`${BASE_URL}/token`);
    const tokenData = await tokenResponse.json();
    authToken = tokenData.accessToken;
  });

  describe('GET /levels', () => {
    it('should return all levels (public endpoint)', async () => {
      const response = await fetch(`${BASE_URL}/levels`);
      expect(response.status).toBe(200);

      const data = await response.json();
      expect(data.status).toBe(true);
      expect(Array.isArray(data.levels)).toBe(true);
    });
  });

  describe('GET /types', () => {
    it('should return all types with authentication', async () => {
      const response = await fetch(`${BASE_URL}/types`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      expect(response.status).toBe(200);

      const data = await response.json();
      expect(data.status).toBe(true);
      expect(Array.isArray(data.types)).toBe(true);
    });
  });

  describe('GET /attributes', () => {
    it('should return all attributes with authentication', async () => {
      const response = await fetch(`${BASE_URL}/attributes`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      expect(response.status).toBe(200);

      const data = await response.json();
      expect(data.status).toBe(true);
      expect(Array.isArray(data.attributes)).toBe(true);
    });
  });

  describe('GET /digimon/filter', () => {
    it('should filter digimons with authentication', async () => {
      const response = await fetch(`${BASE_URL}/digimon/filter`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      expect(response.status).toBe(200);

      const data = await response.json();
      expect(data.status).toBe(true);
      expect(Array.isArray(data.digimons)).toBe(true);
    });

    it('should filter by name with authentication', async () => {
      const response = await fetch(`${BASE_URL}/digimon/filter?name=Agumon`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      expect(response.status).toBe(200);

      const data = await response.json();
      expect(data.status).toBe(true);
      expect(Array.isArray(data.digimons)).toBe(true);
    });

    it('should filter by levelId with authentication', async () => {
      const response = await fetch(`${BASE_URL}/digimon/filter?levelId=3`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      expect(response.status).toBe(200);

      const data = await response.json();
      expect(data.status).toBe(true);
      expect(Array.isArray(data.digimons)).toBe(true);
    });

    it('should filter by typeId with authentication', async () => {
      const response = await fetch(`${BASE_URL}/digimon/filter?typeId=1`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      expect(response.status).toBe(200);

      const data = await response.json();
      expect(data.status).toBe(true);
      expect(Array.isArray(data.digimons)).toBe(true);
    });
  });

  describe('GET /digimon/:id/evolution-tree', () => {
    it('should return evolution tree with authentication', async () => {
      const response = await fetch(`${BASE_URL}/digimon/1/evolution-tree`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      expect(response.status).toBe(200);

      const data = await response.json();
      expect(data.status).toBe(true);
      expect(data.tree).toHaveProperty('id');
      expect(data.tree).toHaveProperty('name');
      expect(data.tree).toHaveProperty('level');
    });
  });

  describe('GET /levels/:id/digimons', () => {
    it('should return digimons for a specific level with authentication', async () => {
      const response = await fetch(`${BASE_URL}/levels/3/digimons`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      expect(response.status).toBe(200);

      const data = await response.json();
      expect(data.status).toBe(true);
      expect(Array.isArray(data.digimons)).toBe(true);
    });
  });
});
