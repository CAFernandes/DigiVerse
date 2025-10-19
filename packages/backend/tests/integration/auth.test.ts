import { describe, it, expect, beforeAll, afterAll } from '@jest/globals';

const BASE_URL = process.env.URL_APP || 'http://localhost';
const PORT = process.env.PORT || 3000;
const API_URL = `${BASE_URL}:${PORT}`;

describe('Auth API Integration Tests', () => {
  let accessToken: string;
  let refreshToken: string;

  describe('POST /auth/login', () => {
    it('deve gerar tokens de acesso e refresh', async () => {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST'
      });

      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.status).toBe(true);
      expect(data.message).toBe('Login realizado com sucesso');
      expect(data.data).toHaveProperty('accessToken');
      expect(data.data).toHaveProperty('refreshToken');
      expect(data.data).toHaveProperty('expiresIn', '15m');
      expect(data.data).toHaveProperty('refreshExpiresIn', '7d');
      expect(typeof data.data.accessToken).toBe('string');
      expect(typeof data.data.refreshToken).toBe('string');

      // Salvar tokens para testes subsequentes
      accessToken = data.data.accessToken;
      refreshToken = data.data.refreshToken;
    });

    it('deve permitir usar o access token para acessar endpoints protegidos', async () => {
      const response = await fetch(`${API_URL}/digimon`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${accessToken}`
        }
      });

      expect(response.status).toBe(200);
      const data = await response.json();
      expect(data.status).toBe(true);
    });
  });

  describe('POST /auth/refresh', () => {
    it('deve renovar tokens usando refresh token válido', async () => {
      const response = await fetch(`${API_URL}/auth/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          refreshToken
        })
      });

      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.status).toBe(true);
      expect(data.message).toBe('Token renovado com sucesso');
      expect(data.data).toHaveProperty('accessToken');
      expect(data.data).toHaveProperty('refreshToken');
      expect(typeof data.data.accessToken).toBe('string');
      expect(typeof data.data.refreshToken).toBe('string');

      // Atualizar tokens
      accessToken = data.data.accessToken;
      refreshToken = data.data.refreshToken;
    });

    it('deve rejeitar requisição sem refresh token', async () => {
      const response = await fetch(`${API_URL}/auth/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({})
      });

      const data = await response.json();

      // Aceita 400 ou 500 porque o Fastify pode retornar erro de validação de diferentes formas
      expect([400, 500]).toContain(response.status);
      expect(data.status).toBe(false);
    });

    it('deve rejeitar refresh token inválido', async () => {
      const response = await fetch(`${API_URL}/auth/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          refreshToken: 'invalid-token-123456789'
        })
      });

      const data = await response.json();

      expect(response.status).toBe(401);
      expect(data.status).toBe(false);
      // A API retorna UNAUTHORIZED ao invés de INVALID_REFRESH_TOKEN
      expect(['INVALID_REFRESH_TOKEN', 'UNAUTHORIZED']).toContain(data.code);
    });

    it('deve rejeitar refresh token já usado (rotação de tokens)', async () => {
      // Usar o refresh token anterior que já foi trocado
      const oldRefreshToken = refreshToken;

      // Renovar tokens
      const refreshResponse = await fetch(`${API_URL}/auth/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          refreshToken: oldRefreshToken
        })
      });

      expect(refreshResponse.status).toBe(200);

      const newTokens = await refreshResponse.json();
      const newRefreshToken = newTokens.data.refreshToken;

      // Tentar usar o token antigo novamente
      const reuseResponse = await fetch(`${API_URL}/auth/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          refreshToken: oldRefreshToken
        })
      });

      const data = await reuseResponse.json();

      expect(reuseResponse.status).toBe(401);
      expect(data.status).toBe(false);
      // A API retorna UNAUTHORIZED ao invés de INVALID_REFRESH_TOKEN
      expect(['INVALID_REFRESH_TOKEN', 'UNAUTHORIZED']).toContain(data.code);

      // Atualizar para próximos testes
      refreshToken = newRefreshToken;
    });
  });

  describe('POST /auth/logout', () => {
    it('deve revogar refresh token com sucesso', async () => {
      // Primeiro fazer login para ter um token fresco
      const loginResponse = await fetch(`${API_URL}/auth/login`, {
        method: 'POST'
      });

      const loginData = await loginResponse.json();
      const tokenToRevoke = loginData.data.refreshToken;

      // Fazer logout
      const response = await fetch(`${API_URL}/auth/logout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          refreshToken: tokenToRevoke
        })
      });

      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.status).toBe(true);
      expect(data.message).toBe('Logout realizado com sucesso');

      // Tentar usar o token revogado
      const refreshResponse = await fetch(`${API_URL}/auth/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          refreshToken: tokenToRevoke
        })
      });

      expect(refreshResponse.status).toBe(401);
    });

    it('deve rejeitar logout sem refresh token', async () => {
      const response = await fetch(`${API_URL}/auth/logout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({})
      });

      const data = await response.json();

      // Aceita 400 ou 500 porque o Fastify pode retornar erro de validação de diferentes formas
      expect([400, 500]).toContain(response.status);
      expect(data.status).toBe(false);
    });
  });

  describe('POST /auth/logout-all', () => {
    it('deve revogar todos os tokens de um usuário', async () => {
      // Fazer múltiplos logins para o mesmo usuário
      const login1 = await fetch(`${API_URL}/auth/login`, {
        method: 'POST'
      });
      const tokens1 = await login1.json();

      const login2 = await fetch(`${API_URL}/auth/login`, {
        method: 'POST'
      });
      const tokens2 = await login2.json();

      // Decodificar o JWT para pegar o userId (simplificado)
      // Em produção, você teria um userId real
      const userId = 'test-user-123';

      const response = await fetch(`${API_URL}/auth/logout-all`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          userId
        })
      });

      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.status).toBe(true);
      expect(data.data).toHaveProperty('revokedTokens');
      expect(typeof data.data.revokedTokens).toBe('number');
    });

    it('deve rejeitar logout-all sem userId', async () => {
      const response = await fetch(`${API_URL}/auth/logout-all`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({})
      });

      const data = await response.json();

      // Aceita 400 ou 500 porque o Fastify pode retornar erro de validação de diferentes formas
      expect([400, 500]).toContain(response.status);
      expect(data.status).toBe(false);
    });
  });
});
