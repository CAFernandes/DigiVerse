import { FastifyPluginAsync } from 'fastify';
import Digimon from '../../controllers/Digimons';
import verifyToken from '../../services/validToken';
import {
  createDigimonSchema,
  updateDigimonSchema,
  deleteDigimonSchema,
  idParamSchema,
  nameParamSchema
} from '../../validations/digimonSchemas';

const digimon = new Digimon();

// Pre-handler para validação com Zod
const validateCreateDigimon = async (request: any, reply: any) => {
  try {
    const validated = createDigimonSchema.parse(request);
    Object.assign(request, validated);
  } catch (error) {
    throw error;
  }
};

const validateUpdateDigimon = async (request: any, reply: any) => {
  try {
    const validated = updateDigimonSchema.parse(request);
    Object.assign(request, validated);
  } catch (error) {
    throw error;
  }
};

const validateDeleteDigimon = async (request: any, reply: any) => {
  try {
    const validated = deleteDigimonSchema.parse(request);
    Object.assign(request, validated);
  } catch (error) {
    throw error;
  }
};

const validateIdParam = async (request: any, reply: any) => {
  try {
    const validated = idParamSchema.parse(request);
    Object.assign(request, validated);
  } catch (error) {
    throw error;
  }
};

const validateNameParam = async (request: any, reply: any) => {
  try {
    const validated = nameParamSchema.parse(request);
    Object.assign(request, validated);
  } catch (error) {
    throw error;
  }
};

const digimonRoutes: FastifyPluginAsync = async (fastify) => {
  // GET /digimon - Listar todos os Digimons
  fastify.get('/digimon', {
    preHandler: verifyToken,
    schema: {
      description: 'Listar todos os Digimons disponíveis',
      tags: ['Digimons'],
      summary: 'Listar Digimons',
      response: {
        200: {
          type: 'object',
          properties: {
            status: { type: 'boolean', example: true },
            message: { type: 'string', example: 'Digimon(s) encontrado(s)' },
            founds: { type: 'number', example: 325 },
            digimons: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  id: { type: 'number', example: 1 },
                  name: { type: 'string', example: 'Agumon' },
                  title: { type: 'string', example: 'Rookie' },
                  image: { type: 'string', example: 'http://localhost:3000/images/Agumon.jpg' }
                }
              }
            }
          }
        },
        401: {
          type: 'object',
          properties: {
            status: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Token não fornecido' },
            code: { type: 'string', example: 'UNAUTHORIZED' }
          }
        }
      }
    }
  }, digimon.index.bind(digimon));

  // POST /digimon - Criar novo Digimon
  fastify.post('/digimon', {
    preHandler: [verifyToken, validateCreateDigimon],
    schema: {
      description: 'Criar um novo Digimon',
      tags: ['Digimons'],
      summary: 'Criar Digimon',
      body: {
        type: 'object',
        properties: {
          name: { type: 'string', description: 'Nome do Digimon' },
          levelId: { type: 'number', description: 'ID do nível' },
          typeId: { type: 'number', description: 'ID do tipo' },
          attributeId: { type: 'number', description: 'ID do atributo' }
        },
        required: ['name', 'levelId', 'typeId', 'attributeId']
      },
      response: {
        201: {
          type: 'object',
          properties: {
            status: { type: 'boolean', example: true },
            message: { type: 'string', example: 'Digimon criado com sucesso' },
            digimon: {
              type: 'object',
              properties: {
                id: { type: 'number', example: 326 },
                name: { type: 'string', example: 'NovoDigimon' }
              }
            }
          }
        }
      }
    }
  }, digimon.insert.bind(digimon));

  // PUT /digimon - Atualizar Digimon
  fastify.put('/digimon/', {
    preHandler: [verifyToken, validateUpdateDigimon],
    schema: {
      description: 'Atualizar um Digimon existente',
      tags: ['Digimons'],
      summary: 'Atualizar Digimon',
      body: {
        type: 'object',
        properties: {
          id: { type: 'number', description: 'ID do Digimon' },
          name: { type: 'string', description: 'Novo nome do Digimon' },
          levelId: { type: 'number', description: 'ID do nível' },
          typeId: { type: 'number', description: 'ID do tipo' },
          attributeId: { type: 'number', description: 'ID do atributo' }
        },
        required: ['id']
      },
      response: {
        200: {
          type: 'object',
          properties: {
            status: { type: 'boolean', example: true },
            message: { type: 'string', example: 'Digimon atualizado com sucesso' }
          }
        }
      }
    }
  }, digimon.update.bind(digimon));

  // DELETE /digimon - Deletar Digimon
  fastify.delete('/digimon', {
    preHandler: [verifyToken, validateDeleteDigimon],
    schema: {
      description: 'Deletar um Digimon',
      tags: ['Digimons'],
      summary: 'Deletar Digimon',
      body: {
        type: 'object',
        properties: {
          id: { type: 'number', description: 'ID do Digimon a ser deletado' }
        },
        required: ['id']
      },
      response: {
        200: {
          type: 'object',
          properties: {
            status: { type: 'boolean', example: true },
            message: { type: 'string', example: 'Digimon deletado com sucesso' }
          }
        }
      }
    }
  }, digimon.delete.bind(digimon));

  // GET /digimon/:id - Buscar Digimon por ID
  fastify.get('/digimon/:id', {
    preHandler: [verifyToken, validateIdParam],
    schema: {
      description: 'Buscar um Digimon específico por ID com suas evoluções',
      tags: ['Digimons'],
      summary: 'Buscar Digimon por ID',
      params: {
        type: 'object',
        properties: {
          id: { type: 'string', description: 'ID do Digimon' }
        },
        required: ['id']
      },
      response: {
        200: {
          type: 'object',
          properties: {
            status: { type: 'boolean', example: true },
            message: { type: 'string', example: 'Digimon encontrado' },
            digimon: {
              type: 'object',
              properties: {
                id: { type: 'number', example: 1 },
                name: { type: 'string', example: 'Agumon' },
                title: { type: 'string', example: 'Rookie' },
                image: { type: 'string', example: 'http://localhost:3000/images/Agumon.jpg' },
                digievoltuions: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      id: { type: 'number', example: 2 },
                      name: { type: 'string', example: 'Greymon' },
                      evolutionType: { type: 'string', example: 'Evolução' }
                    }
                  }
                },
                degeevolutions: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      id: { type: 'number', example: 1 },
                      name: { type: 'string', example: 'Koromon' },
                      evolutionType: { type: 'string', example: 'Devolução' }
                    }
                  }
                }
              }
            }
          }
        },
        400: {
          type: 'object',
          properties: {
            status: { type: 'boolean', example: false },
            message: { type: 'string', example: 'ID deve ser um número válido' },
            code: { type: 'string', example: 'INVALID_INPUT' }
          }
        },
        404: {
          type: 'object',
          properties: {
            status: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Digimon não encontrado' },
            code: { type: 'string', example: 'NOT_FOUND' }
          }
        }
      }
    }
  }, digimon.show.bind(digimon));

  // GET /digimon/search/:name - Buscar Digimon por nome
  fastify.get('/digimon/search/:name', {
    preHandler: [verifyToken, validateNameParam],
    schema: {
      description: 'Buscar Digimons por nome (busca parcial)',
      tags: ['Digimons'],
      summary: 'Buscar Digimon por nome',
      params: {
        type: 'object',
        properties: {
          name: { type: 'string', description: 'Nome do Digimon para busca' }
        },
        required: ['name']
      },
      response: {
        200: {
          type: 'object',
          properties: {
            status: { type: 'boolean', example: true },
            message: { type: 'string', example: 'Digimon(s) encontrado(s)' },
            founds: { type: 'number', example: 1 },
            digimons: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  id: { type: 'number', example: 1 },
                  name: { type: 'string', example: 'Agumon' },
                  title: { type: 'string', example: 'Rookie' },
                  image: { type: 'string', example: 'http://localhost:3000/images/Agumon.jpg' },
                  digievoltuions: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        id: { type: 'number', example: 2 },
                        name: { type: 'string', example: 'Greymon' }
                      }
                    }
                  },
                  degeevolutions: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        id: { type: 'number', example: 1 },
                        name: { type: 'string', example: 'Koromon' }
                      }
                    }
                  }
                }
              }
            }
          }
        },
        404: {
          type: 'object',
          properties: {
            status: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Nenhum Digimon encontrado com o nome especificado' },
            code: { type: 'string', example: 'NOT_FOUND' }
          }
        }
      }
    }
  }, digimon.find.bind(digimon));
};

export default digimonRoutes;