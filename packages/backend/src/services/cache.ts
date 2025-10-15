import Redis from 'ioredis';

class CacheService {
  private redis: Redis | null = null;
  private isConnected = false;
  private initialized = false;

  constructor() {
    // Inicialização lazy - só quando necessário
  }

  private async initializeRedis(): Promise<void> {
    if (this.initialized) return;
    this.initialized = true;

    const redisUrl = process.env.REDIS_URL;

    if (!redisUrl) {
      console.log('⚠️  Redis não configurado. Cache desabilitado.');
      return;
    }

    try {
      this.redis = new Redis(redisUrl, {
        maxRetriesPerRequest: 3,
        lazyConnect: true,
        reconnectOnError: (err) => {
          console.warn('Redis reconnection error:', err.message);
          return err.message.includes('READONLY');
        }
      });

      this.redis.on('connect', () => {
        console.log('✅ Redis conectado com sucesso');
        this.isConnected = true;
      });

      this.redis.on('error', (err) => {
        console.error('❌ Erro no Redis:', err.message);
        this.isConnected = false;
      });

      this.redis.on('close', () => {
        console.log('🔌 Conexão Redis fechada');
        this.isConnected = false;
      });

      // Tenta conectar
      await this.redis.connect();
    } catch (error) {
      console.error('❌ Falha ao inicializar Redis:', error);
    }
  }

  async get<T>(key: string): Promise<T | null> {
    await this.initializeRedis();
    if (!this.isConnected || !this.redis) {
      return null;
    }

    try {
      const data = await this.redis.get(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Erro ao buscar cache:', error);
      return null;
    }
  }

  async set(key: string, value: any, ttlSeconds?: number): Promise<boolean> {
    await this.initializeRedis();
    if (!this.isConnected || !this.redis) {
      return false;
    }

    try {
      const serializedValue = JSON.stringify(value);
      if (ttlSeconds) {
        await this.redis.setex(key, ttlSeconds, serializedValue);
      } else {
        await this.redis.set(key, serializedValue);
      }
      return true;
    } catch (error) {
      console.error('Erro ao salvar cache:', error);
      return false;
    }
  }

  async delete(key: string): Promise<boolean> {
    await this.initializeRedis();
    if (!this.isConnected || !this.redis) {
      return false;
    }

    try {
      await this.redis.del(key);
      return true;
    } catch (error) {
      console.error('Erro ao deletar cache:', error);
      return false;
    }
  }

  async deleteByPattern(pattern: string): Promise<boolean> {
    await this.initializeRedis();
    if (!this.isConnected || !this.redis) {
      return false;
    }

    try {
      const keys = await this.redis.keys(pattern);
      if (keys.length > 0) {
        await this.redis.del(...keys);
      }
      return true;
    } catch (error) {
      console.error('Erro ao deletar cache por padrão:', error);
      return false;
    }
  }

  async clear(): Promise<boolean> {
    await this.initializeRedis();
    if (!this.isConnected || !this.redis) {
      return false;
    }

    try {
      await this.redis.flushall();
      return true;
    } catch (error) {
      console.error('Erro ao limpar cache:', error);
      return false;
    }
  }

  async isEnabled(): Promise<boolean> {
    await this.initializeRedis();
    return this.isConnected;
  }

  async disconnect(): Promise<void> {
    if (this.redis) {
      await this.redis.quit();
    }
  }

  // Método para gerar chaves de cache consistentes
  generateKey(prefix: string, ...params: any[]): string {
    const paramString = params.map((p) => String(p)).join(':');
    return `${prefix}:${paramString}`;
  }
}

// Singleton instance
const cacheService = new CacheService();

export default cacheService;
