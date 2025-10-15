describe('API Integration Tests', () => {
  const BASE_URL = 'http://localhost:3000';

  // Note: These tests assume the server is already running
  // Run 'npm run dev' in a separate terminal before running these tests

  describe('GET /token', () => {
    it('should generate JWT token', async () => {
      const response = await fetch(`${BASE_URL}/token`);
      expect(response.status).toBe(200);

      const data = await response.json();
      expect(data).toHaveProperty('token');
      expect(typeof data.token).toBe('string');
      expect(data.token.length).toBeGreaterThan(0);
    });
  });

  describe('GET /digimon', () => {
    it('should return all digimons with authentication', async () => {
      // First get token
      const tokenResponse = await fetch(`${BASE_URL}/token`);
      const { token } = await tokenResponse.json();

      // Then get digimons
      const response = await fetch(`${BASE_URL}/digimon`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      expect(response.status).toBe(200);
      const data = await response.json();
      expect(data.status).toBe(true);
                  expect(data.message).toBe('Digimon(s) encontrado(s)');
      expect(Array.isArray(data.digimons)).toBe(true);
      expect(data.founds).toBeGreaterThan(0);
    });

    it('should return 403 without authentication', async () => {
      const response = await fetch(`${BASE_URL}/digimon`);
      expect(response.status).toBe(403);
    });
  });

  describe('GET /digimon/:id', () => {
    it('should return specific digimon with authentication', async () => {
      // First get token
      const tokenResponse = await fetch(`${BASE_URL}/token`);
      const { token } = await tokenResponse.json();

      // Then get specific digimon
      const response = await fetch(`${BASE_URL}/digimon/1`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      expect(response.status).toBe(200);
      const data = await response.json();
      expect(data.status).toBe(true);
      expect(data.message).toBe('Digimon encontrado');
      expect(data.digimon).toHaveProperty('id', 1);
      expect(data.digimon).toHaveProperty('name');
      expect(data.digimon).toHaveProperty('digievoltuions');
      expect(data.digimon).toHaveProperty('degeevolutions');
    });

    it('should return 404 for non-existent digimon', async () => {
      // First get token
      const tokenResponse = await fetch(`${BASE_URL}/token`);
      const { token } = await tokenResponse.json();

      // Then try to get non-existent digimon
      const response = await fetch(`${BASE_URL}/digimon/99999`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      expect(response.status).toBe(404);
      const data = await response.json();
      expect(data.status).toBe(false);
    });
  });

  describe('GET /digimon/search/:name', () => {
    it('should search digimons by name', async () => {
      // First get token
      const tokenResponse = await fetch(`${BASE_URL}/token`);
      const { token } = await tokenResponse.json();

      // Then search for Agumon
      const response = await fetch(`${BASE_URL}/digimon/search/Agumon`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      expect(response.status).toBe(200);
      const data = await response.json();
      expect(data.status).toBe(true);
      expect(data.founds).toBeGreaterThan(0);
      expect(Array.isArray(data.digimons)).toBe(true);
      // Check that all results contain "Agumon" in name
      data.digimons.forEach((digimon: any) => {
        expect(digimon.name.toLowerCase()).toContain('agumon');
      });
    });

    it('should return 202 for no search results', async () => {
      // First get token
      const tokenResponse = await fetch(`${BASE_URL}/token`);
      const { token } = await tokenResponse.json();

      // Then search for non-existent digimon
      const response = await fetch(`${BASE_URL}/digimon/search/NonExistentDigimon`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      expect(response.status).toBe(202);
      const data = await response.json();
      expect(data.status).toBe(false);
      expect(data.founds).toBe(0);
      expect(data.digimons).toEqual([]);
    });
  });
});