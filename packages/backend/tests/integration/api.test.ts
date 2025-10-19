import { describe, it, expect } from '@jest/globals';

describe('API Integration Tests', () => {
  const BASE_URL = 'http://localhost:3000';

  describe('GET /token', () => {
    it('should generate JWT token', async () => {
      const response = await fetch(`${BASE_URL}/token`);
      expect(response.status).toBe(200);

      const data = await response.json();
      expect(data).toHaveProperty('accessToken');
      expect(data).toHaveProperty('refreshToken');
      expect(data).toHaveProperty('tokenType');
      expect(data.tokenType).toBe('Bearer');
    });
  });

  describe('GET /digimon', () => {
    it('should return all digimons (public endpoint)', async () => {
      const response = await fetch(`${BASE_URL}/digimon`);
      expect(response.status).toBe(200);

      const data = await response.json();
      expect(data.status).toBe(true);
      expect(Array.isArray(data.digimons)).toBe(true);
    });
  });

  describe('GET /digimon/:id', () => {
    it('should return specific digimon', async () => {
      const response = await fetch(`${BASE_URL}/digimon/1`);
      expect(response.status).toBe(200);

      const data = await response.json();
      expect(data.digimon).toHaveProperty('id');
      expect(data.digimon).toHaveProperty('name');
    });
  });
});
