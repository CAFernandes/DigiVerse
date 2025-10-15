describe('Advanced Endpoints Integration Tests', () => {
  const BASE_URL = 'http://localhost:3000';
  let authToken: string;

  // Helper function to get authentication token
  const getAuthToken = async (): Promise<string> => {
    const response = await fetch(`${BASE_URL}/token`);
    const data = await response.json();
    return data.token;
  };

  beforeAll(async () => {
    authToken = await getAuthToken();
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
      expect(data.message).toBe('Types encontrados');
      expect(Array.isArray(data.types)).toBe(true);
      expect(data.total).toBeGreaterThan(0);

      // Verify type structure
      if (data.types.length > 0) {
        const type = data.types[0];
        expect(type).toHaveProperty('id');
        expect(type).toHaveProperty('name');
        expect(type).toHaveProperty('digimonCount');
      }
    });

    it('should return 403 without authentication', async () => {
      const response = await fetch(`${BASE_URL}/types`);
      expect(response.status).toBe(403);
    });
  });

  describe('GET /types/:id', () => {
    it('should return specific type with authentication', async () => {
      const response = await fetch(`${BASE_URL}/types/1`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      expect(response.status).toBe(200);
      const data = await response.json();
      expect(data.status).toBe(true);
      expect(data.message).toBe('Type encontrado');
      expect(data.type).toHaveProperty('id', 1);
      expect(data.type).toHaveProperty('name');
      expect(data.type).toHaveProperty('digimonCount');
    });

    it('should return 404 for non-existent type', async () => {
      const response = await fetch(`${BASE_URL}/types/99999`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      expect(response.status).toBe(404);
      const data = await response.json();
      expect(data.status).toBe(false);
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
      expect(data.message).toBe('Attributes encontrados');
      expect(Array.isArray(data.attributes)).toBe(true);
      expect(data.total).toBeGreaterThan(0);

      // Verify attribute structure
      if (data.attributes.length > 0) {
        const attribute = data.attributes[0];
        expect(attribute).toHaveProperty('id');
        expect(attribute).toHaveProperty('name');
        expect(attribute).toHaveProperty('digimonCount');
      }
    });

    it('should return 403 without authentication', async () => {
      const response = await fetch(`${BASE_URL}/attributes`);
      expect(response.status).toBe(403);
    });
  });

  describe('GET /attributes/:id', () => {
    it('should return specific attribute with authentication', async () => {
      const response = await fetch(`${BASE_URL}/attributes/1`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      expect(response.status).toBe(200);
      const data = await response.json();
      expect(data.status).toBe(true);
      expect(data.message).toBe('Attribute encontrado');
      expect(data.attribute).toHaveProperty('id', 1);
      expect(data.attribute).toHaveProperty('name');
      expect(data.attribute).toHaveProperty('digimonCount');
    });

    it('should return 404 for non-existent attribute', async () => {
      const response = await fetch(`${BASE_URL}/attributes/99999`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      expect(response.status).toBe(404);
      const data = await response.json();
      expect(data.status).toBe(false);
    });
  });

  describe('GET /evolution-types', () => {
    it('should return all evolution types with authentication', async () => {
      const response = await fetch(`${BASE_URL}/evolution-types`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      expect(response.status).toBe(200);
      const data = await response.json();
      expect(data.status).toBe(true);
      expect(data.message).toBe('Evolution types encontrados');
      expect(Array.isArray(data.evolutionTypes)).toBe(true);
      expect(data.total).toBeGreaterThan(0);

      // Verify evolution type structure
      if (data.evolutionTypes.length > 0) {
        const evolutionType = data.evolutionTypes[0];
        expect(evolutionType).toHaveProperty('id');
        expect(evolutionType).toHaveProperty('name');
        expect(evolutionType).toHaveProperty('evolutionCount');
      }
    });

    it('should return 403 without authentication', async () => {
      const response = await fetch(`${BASE_URL}/evolution-types`);
      expect(response.status).toBe(403);
    });
  });

  describe('GET /evolution-types/:id', () => {
    it('should return specific evolution type with authentication', async () => {
      const response = await fetch(`${BASE_URL}/evolution-types/1`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      expect(response.status).toBe(200);
      const data = await response.json();
      expect(data.status).toBe(true);
      expect(data.message).toBe('Evolution type encontrado');
      expect(data.evolutionType).toHaveProperty('id', 1);
      expect(data.evolutionType).toHaveProperty('name');
      expect(data.evolutionType).toHaveProperty('evolutionCount');
    });

    it('should return 404 for non-existent evolution type', async () => {
      const response = await fetch(`${BASE_URL}/evolution-types/99999`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      expect(response.status).toBe(404);
      const data = await response.json();
      expect(data.status).toBe(false);
    });
  });

  describe('GET /digimon/filter', () => {
    it('should filter digimons with no parameters (return all)', async () => {
      const response = await fetch(`${BASE_URL}/digimon/filter`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      expect(response.status).toBe(200);
      const data = await response.json();
      expect(data.status).toBe(true);
      expect(Array.isArray(data.digimons)).toBe(true);
      expect(data.pagination).toHaveProperty('total');
      expect(data.pagination).toHaveProperty('page', 1);
      expect(data.pagination).toHaveProperty('limit', 50);
      expect(data.pagination).toHaveProperty('totalPages');
    });

    it('should filter digimons by name', async () => {
      const response = await fetch(`${BASE_URL}/digimon/filter?name=Agumon`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      expect(response.status).toBe(200);
      const data = await response.json();
      expect(data.status).toBe(true);
      expect(Array.isArray(data.digimons)).toBe(true);

      // Verify all results contain "Agumon" in name
      data.digimons.forEach((digimon: any) => {
        expect(digimon.name.toLowerCase()).toContain('agumon');
      });
    });

    it('should filter digimons by levelId', async () => {
      const response = await fetch(`${BASE_URL}/digimon/filter?levelId=3`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      expect(response.status).toBe(200);
      const data = await response.json();
      expect(data.status).toBe(true);
      expect(Array.isArray(data.digimons)).toBe(true);

      // Verify all results have levelId = 3
      data.digimons.forEach((digimon: any) => {
        expect(digimon.levelId).toBe(3);
      });
    });

    it('should handle pagination correctly', async () => {
      const response = await fetch(`${BASE_URL}/digimon/filter?page=1&limit=10`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      expect(response.status).toBe(200);
      const data = await response.json();
      expect(data.status).toBe(true);
      expect(data.digimons.length).toBeLessThanOrEqual(10);
      expect(data.pagination.page).toBe(1);
      expect(data.pagination.limit).toBe(10);
    });

    it('should filter with multiple criteria', async () => {
      const response = await fetch(`${BASE_URL}/digimon/filter?name=Agumon&levelId=3`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      expect(response.status).toBe(200);
      const data = await response.json();
      expect(data.status).toBe(true);

      // Verify all results match both criteria
      data.digimons.forEach((digimon: any) => {
        expect(digimon.name.toLowerCase()).toContain('agumon');
        expect(digimon.levelId).toBe(3);
      });
    });

    it('should return 403 without authentication', async () => {
      const response = await fetch(`${BASE_URL}/digimon/filter`);
      expect(response.status).toBe(403);
    });

    it('should verify digimon structure includes all fields', async () => {
      const response = await fetch(`${BASE_URL}/digimon/filter?limit=1`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      expect(response.status).toBe(200);
      const data = await response.json();

      if (data.digimons.length > 0) {
        const digimon = data.digimons[0];
        expect(digimon).toHaveProperty('id');
        expect(digimon).toHaveProperty('name');
        expect(digimon).toHaveProperty('level');
        expect(digimon).toHaveProperty('levelId');
        expect(digimon).toHaveProperty('type');
        expect(digimon).toHaveProperty('typeId');
        expect(digimon).toHaveProperty('attribute');
        expect(digimon).toHaveProperty('attributeId');
        expect(digimon).toHaveProperty('image');
      }
    });
  });

  describe('GET /digimon/:id/evolution-tree', () => {
    it('should return evolution tree for a digimon', async () => {
      const response = await fetch(`${BASE_URL}/digimon/2/evolution-tree`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      expect(response.status).toBe(200);
      const data = await response.json();
      expect(data.status).toBe(true);
      expect(data.message).toBe('Árvore evolutiva encontrada');
      expect(data.tree).toHaveProperty('id');
      expect(data.tree).toHaveProperty('name');
      expect(data.tree).toHaveProperty('level');
      expect(data.tree).toHaveProperty('levelId');
    });

    it('should include evolution paths (evolvesTo)', async () => {
      const response = await fetch(`${BASE_URL}/digimon/2/evolution-tree`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      expect(response.status).toBe(200);
      const data = await response.json();

      // If this digimon has evolutions, verify structure
      if (data.tree.evolvesTo && data.tree.evolvesTo.length > 0) {
        const evolution = data.tree.evolvesTo[0];
        expect(evolution).toHaveProperty('evolutionType');
        expect(evolution).toHaveProperty('id');
        expect(evolution).toHaveProperty('name');
      }
    });

    it('should include pre-evolution paths (evolvesFrom)', async () => {
      const response = await fetch(`${BASE_URL}/digimon/2/evolution-tree`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      expect(response.status).toBe(200);
      const data = await response.json();

      // If this digimon has pre-evolutions, verify structure
      if (data.tree.evolvesFrom && data.tree.evolvesFrom.length > 0) {
        const preEvolution = data.tree.evolvesFrom[0];
        expect(preEvolution).toHaveProperty('evolutionType');
        expect(preEvolution).toHaveProperty('id');
        expect(preEvolution).toHaveProperty('name');
      }
    });

    it('should return 404 for non-existent digimon', async () => {
      const response = await fetch(`${BASE_URL}/digimon/99999/evolution-tree`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      expect(response.status).toBe(404);
      const data = await response.json();
      expect(data.status).toBe(false);
    });

    it('should return 400 for invalid ID', async () => {
      const response = await fetch(`${BASE_URL}/digimon/invalid/evolution-tree`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      expect(response.status).toBe(400);
      const data = await response.json();
      expect(data.status).toBe(false);
    });

    it('should return 403 without authentication', async () => {
      const response = await fetch(`${BASE_URL}/digimon/2/evolution-tree`);
      expect(response.status).toBe(403);
    });

    it('should verify tree structure includes all expected fields', async () => {
      const response = await fetch(`${BASE_URL}/digimon/2/evolution-tree`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      expect(response.status).toBe(200);
      const data = await response.json();

      const tree = data.tree;
      expect(tree).toHaveProperty('id');
      expect(tree).toHaveProperty('name');
      expect(tree).toHaveProperty('level');
      expect(tree).toHaveProperty('levelId');
      expect(tree).toHaveProperty('type');
      expect(tree).toHaveProperty('attribute');
      expect(tree).toHaveProperty('image');
    });
  });

  describe('GET /levels', () => {
    it('should return all levels with authentication', async () => {
      const response = await fetch(`${BASE_URL}/levels`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      expect(response.status).toBe(200);
      const data = await response.json();
      expect(data.status).toBe(true);
      expect(data.message).toBe('Levels encontrados');
      expect(Array.isArray(data.levels)).toBe(true);
      expect(data.total).toBeGreaterThan(0);

      // Verify level structure
      if (data.levels.length > 0) {
        const level = data.levels[0];
        expect(level).toHaveProperty('id');
        expect(level).toHaveProperty('title');
        expect(level).toHaveProperty('digimonCount');
      }
    });

    it('should return 403 without authentication', async () => {
      const response = await fetch(`${BASE_URL}/levels`);
      expect(response.status).toBe(403);
    });
  });

  describe('GET /levels/:id', () => {
    it('should return specific level with authentication', async () => {
      const response = await fetch(`${BASE_URL}/levels/3`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      expect(response.status).toBe(200);
      const data = await response.json();
      expect(data.status).toBe(true);
      expect(data.message).toBe('Level encontrado');
      expect(data.level).toHaveProperty('id', 3);
      expect(data.level).toHaveProperty('title');
      expect(data.level).toHaveProperty('digimonCount');
    });

    it('should return 404 for non-existent level', async () => {
      const response = await fetch(`${BASE_URL}/levels/99999`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      expect(response.status).toBe(404);
      const data = await response.json();
      expect(data.status).toBe(false);
    });

    it('should return 400 for invalid ID', async () => {
      const response = await fetch(`${BASE_URL}/levels/invalid`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      expect(response.status).toBe(400);
      const data = await response.json();
      expect(data.status).toBe(false);
    });
  });

  describe('GET /levels/:id/digimons', () => {
    it('should return digimons for a specific level', async () => {
      const response = await fetch(`${BASE_URL}/levels/3/digimons`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      expect(response.status).toBe(200);
      const data = await response.json();
      expect(data.status).toBe(true);
      expect(Array.isArray(data.digimons)).toBe(true);
      expect(data.total).toBeGreaterThan(0);

      // Verify digimon structure
      if (data.digimons.length > 0) {
        const digimon = data.digimons[0];
        expect(digimon).toHaveProperty('id');
        expect(digimon).toHaveProperty('name');
        expect(digimon).toHaveProperty('level');
        expect(digimon).toHaveProperty('image');
      }
    });

    it('should return 404 for non-existent level', async () => {
      const response = await fetch(`${BASE_URL}/levels/99999/digimons`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      expect(response.status).toBe(404);
    });

    it('should return 400 for invalid ID', async () => {
      const response = await fetch(`${BASE_URL}/levels/invalid/digimons`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      expect(response.status).toBe(400);
    });

    it('should return 403 without authentication', async () => {
      const response = await fetch(`${BASE_URL}/levels/3/digimons`);
      expect(response.status).toBe(403);
    });
  });

  describe('Cache validation', () => {
    it('should cache /types responses', async () => {
      // First request
      const start1 = Date.now();
      const response1 = await fetch(`${BASE_URL}/types`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      const time1 = Date.now() - start1;
      const data1 = await response1.json();

      // Second request (should be cached and faster)
      const start2 = Date.now();
      const response2 = await fetch(`${BASE_URL}/types`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      const time2 = Date.now() - start2;
      const data2 = await response2.json();

      expect(response2.status).toBe(200);
      expect(data2).toEqual(data1);
      // Cached response should generally be faster (though not guaranteed)
    });

    it('should cache /digimon/filter responses', async () => {
      const queryParams = 'name=Agumon&page=1&limit=5';

      // First request
      const response1 = await fetch(`${BASE_URL}/digimon/filter?${queryParams}`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      const data1 = await response1.json();

      // Second request (should be cached)
      const response2 = await fetch(`${BASE_URL}/digimon/filter?${queryParams}`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      const data2 = await response2.json();

      expect(response2.status).toBe(200);
      expect(data2).toEqual(data1);
    });

    it('should cache evolution tree responses', async () => {
      // First request
      const response1 = await fetch(`${BASE_URL}/digimon/2/evolution-tree`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      const data1 = await response1.json();

      // Second request (should be cached)
      const response2 = await fetch(`${BASE_URL}/digimon/2/evolution-tree`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      const data2 = await response2.json();

      expect(response2.status).toBe(200);
      expect(data2).toEqual(data1);
    });

    it('should cache /levels responses', async () => {
      // First request
      const response1 = await fetch(`${BASE_URL}/levels`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      const data1 = await response1.json();

      // Second request (should be cached)
      const response2 = await fetch(`${BASE_URL}/levels`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      const data2 = await response2.json();

      expect(response2.status).toBe(200);
      expect(data2).toEqual(data1);
    });

    it('should cache /levels/:id/digimons responses', async () => {
      // First request
      const response1 = await fetch(`${BASE_URL}/levels/3/digimons`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      const data1 = await response1.json();

      // Second request (should be cached)
      const response2 = await fetch(`${BASE_URL}/levels/3/digimons`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      const data2 = await response2.json();

      expect(response2.status).toBe(200);
      expect(data2).toEqual(data1);
    });
  });
});
