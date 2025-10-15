import CacheService from '../../../src/services/cache';
import Redis from 'ioredis';

// Mock do Redis
jest.mock('ioredis');

describe('CacheService', () => {
  let cacheService: typeof CacheService;
  let mockRedis: jest.Mocked<Redis>;

  beforeEach(() => {
    jest.clearAllMocks();

    // Criar nova instância do cache service para cada teste
    jest.resetModules();
    const CacheServiceModule = require('../../../src/services/cache');
    cacheService = CacheServiceModule.default;
  });

  describe('get', () => {
    it('deve retornar dados do cache quando existem', async () => {
      const key = 'test:key';
      const cachedData = { message: 'cached data' };

      // Mock Redis get
      const mockGet = jest.fn().mockResolvedValue(JSON.stringify(cachedData));
      (cacheService as any).redis = {
        get: mockGet
      };
      (cacheService as any).isConnected = true;

      const result = await cacheService.get(key);

      expect(result).toEqual(cachedData);
      expect(mockGet).toHaveBeenCalledWith(key);
    });

    it('deve retornar null quando não há dados no cache', async () => {
      const key = 'test:key';

      const mockGet = jest.fn().mockResolvedValue(null);
      (cacheService as any).redis = {
        get: mockGet
      };
      (cacheService as any).isConnected = true;

      const result = await cacheService.get(key);

      expect(result).toBeNull();
    });

    it('deve retornar null quando Redis não está conectado', async () => {
      (cacheService as any).isConnected = false;

      const result = await cacheService.get('any-key');

      expect(result).toBeNull();
    });

    it('deve retornar null em caso de erro', async () => {
      const key = 'test:key';

      const mockGet = jest.fn().mockRejectedValue(new Error('Redis error'));
      (cacheService as any).redis = {
        get: mockGet
      };
      (cacheService as any).isConnected = true;

      const result = await cacheService.get(key);

      expect(result).toBeNull();
    });
  });

  describe('set', () => {
    it('deve salvar dados no cache sem TTL', async () => {
      const key = 'test:key';
      const value = { message: 'test data' };

      const mockSet = jest.fn().mockResolvedValue('OK');
      (cacheService as any).redis = {
        set: mockSet
      };
      (cacheService as any).isConnected = true;

      const result = await cacheService.set(key, value);

      expect(result).toBe(true);
      expect(mockSet).toHaveBeenCalledWith(key, JSON.stringify(value));
    });

    it('deve salvar dados no cache com TTL', async () => {
      const key = 'test:key';
      const value = { message: 'test data' };
      const ttl = 300;

      const mockSetex = jest.fn().mockResolvedValue('OK');
      (cacheService as any).redis = {
        setex: mockSetex
      };
      (cacheService as any).isConnected = true;

      const result = await cacheService.set(key, value, ttl);

      expect(result).toBe(true);
      expect(mockSetex).toHaveBeenCalledWith(key, ttl, JSON.stringify(value));
    });

    it('deve retornar false quando Redis não está conectado', async () => {
      (cacheService as any).isConnected = false;

      const result = await cacheService.set('any-key', 'any-value');

      expect(result).toBe(false);
    });

    it('deve retornar false em caso de erro', async () => {
      const key = 'test:key';
      const value = { message: 'test data' };

      const mockSet = jest.fn().mockRejectedValue(new Error('Redis error'));
      (cacheService as any).redis = {
        set: mockSet
      };
      (cacheService as any).isConnected = true;

      const result = await cacheService.set(key, value);

      expect(result).toBe(false);
    });
  });

  describe('delete', () => {
    it('deve deletar uma chave do cache', async () => {
      const key = 'test:key';

      const mockDel = jest.fn().mockResolvedValue(1);
      (cacheService as any).redis = {
        del: mockDel
      };
      (cacheService as any).isConnected = true;

      const result = await cacheService.delete(key);

      expect(result).toBe(true);
      expect(mockDel).toHaveBeenCalledWith(key);
    });

    it('deve retornar false quando Redis não está conectado', async () => {
      (cacheService as any).isConnected = false;

      const result = await cacheService.delete('any-key');

      expect(result).toBe(false);
    });

    it('deve retornar false em caso de erro', async () => {
      const key = 'test:key';

      const mockDel = jest.fn().mockRejectedValue(new Error('Redis error'));
      (cacheService as any).redis = {
        del: mockDel
      };
      (cacheService as any).isConnected = true;

      const result = await cacheService.delete(key);

      expect(result).toBe(false);
    });
  });

  describe('deleteByPattern', () => {
    it('deve deletar todas as chaves que correspondem ao padrão', async () => {
      const pattern = 'test:*';
      const keys = ['test:1', 'test:2', 'test:3'];

      const mockKeys = jest.fn().mockResolvedValue(keys);
      const mockDel = jest.fn().mockResolvedValue(3);
      (cacheService as any).redis = {
        keys: mockKeys,
        del: mockDel
      };
      (cacheService as any).isConnected = true;

      const result = await cacheService.deleteByPattern(pattern);

      expect(result).toBe(true);
      expect(mockKeys).toHaveBeenCalledWith(pattern);
      expect(mockDel).toHaveBeenCalledWith(...keys);
    });

    it('deve retornar true quando não há chaves para deletar', async () => {
      const pattern = 'test:*';

      const mockKeys = jest.fn().mockResolvedValue([]);
      (cacheService as any).redis = {
        keys: mockKeys
      };
      (cacheService as any).isConnected = true;

      const result = await cacheService.deleteByPattern(pattern);

      expect(result).toBe(true);
      expect(mockKeys).toHaveBeenCalledWith(pattern);
    });

    it('deve retornar false quando Redis não está conectado', async () => {
      (cacheService as any).isConnected = false;

      const result = await cacheService.deleteByPattern('any-pattern');

      expect(result).toBe(false);
    });
  });

  describe('clear', () => {
    it('deve limpar todo o cache', async () => {
      const mockFlushall = jest.fn().mockResolvedValue('OK');
      (cacheService as any).redis = {
        flushall: mockFlushall
      };
      (cacheService as any).isConnected = true;

      const result = await cacheService.clear();

      expect(result).toBe(true);
      expect(mockFlushall).toHaveBeenCalled();
    });

    it('deve retornar false quando Redis não está conectado', async () => {
      (cacheService as any).isConnected = false;

      const result = await cacheService.clear();

      expect(result).toBe(false);
    });
  });

  describe('isEnabled', () => {
    it('deve retornar true quando Redis está conectado', async () => {
      (cacheService as any).isConnected = true;
      (cacheService as any).initialized = true;

      const result = await cacheService.isEnabled();

      expect(result).toBe(true);
    });

    it('deve retornar false quando Redis não está conectado', async () => {
      (cacheService as any).isConnected = false;
      (cacheService as any).initialized = true;

      const result = await cacheService.isEnabled();

      expect(result).toBe(false);
    });
  });

  describe('generateKey', () => {
    it('deve gerar chave com um parâmetro', () => {
      const key = cacheService.generateKey('digimon', '1');

      expect(key).toBe('digimon:1');
    });

    it('deve gerar chave com múltiplos parâmetros', () => {
      const key = cacheService.generateKey('digimon', 'search', 'agumon');

      expect(key).toBe('digimon:search:agumon');
    });

    it('deve converter números para string', () => {
      const key = cacheService.generateKey('digimon', 123, 'details');

      expect(key).toBe('digimon:123:details');
    });

    it('deve lidar com parâmetros vazios', () => {
      const key = cacheService.generateKey('prefix');

      expect(key).toBe('prefix:');
    });
  });
});
