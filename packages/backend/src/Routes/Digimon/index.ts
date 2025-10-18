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
  fastify.get(
    '/digimon',
    {
      // preHandler: verifyToken, // Temporariamente desabilitado para testes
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
                  additionalProperties: true,
                  properties: {
                    id: { type: 'number', example: 1 },
                    name: { type: 'string', example: 'Agumon' },
                    title: { type: 'string', example: 'Rookie' },
                    levelId: { type: 'number', example: 3 },
                    type: { type: 'string', nullable: true, example: 'Vaccine' },
                    typeId: { type: 'number', nullable: true, example: 2 },
                    attribute: { type: 'string', nullable: true, example: 'Fire' },
                    attributeId: { type: 'number', nullable: true, example: 2 },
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
    },
    digimon.index.bind(digimon)
  );

  // POST /digimon - Criar novo Digimon
  fastify.post(
    '/digimon',
    {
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
    },
    digimon.insert.bind(digimon)
  );

  // PUT /digimon - Atualizar Digimon
  fastify.put(
    '/digimon/',
    {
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
    },
    digimon.update.bind(digimon)
  );

  // DELETE /digimon - Deletar Digimon
  fastify.delete(
    '/digimon',
    {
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
    },
    digimon.delete.bind(digimon)
  );

  // GET /digimon/:id - Buscar Digimon por ID
  fastify.get(
    '/digimon/:id',
    {
      preHandler: [validateIdParam], // verifyToken temporariamente removido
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
                additionalProperties: true,
                properties: {
                  id: { type: 'number', example: 1 },
                  name: { type: 'string', example: 'Agumon' },
                  title: { type: 'string', example: 'Rookie' },
                  level: { type: 'string', example: 'Rookie' },
                  levelId: { type: 'number', example: 3 },
                  type: { type: 'string', nullable: true, example: 'Vaccine' },
                  typeId: { type: 'number', nullable: true, example: 2 },
                  attribute: { type: 'string', nullable: true, example: 'Fire' },
                  attributeId: { type: 'number', nullable: true, example: 2 },
                  image: { type: 'string', example: 'http://localhost:3000/images/Agumon.jpg' },
                  digievolutions: {
                    type: 'array',
                    items: {
                      type: 'object',
                      additionalProperties: true,
                      properties: {
                        id: { type: 'number', example: 2 },
                        name: { type: 'string', example: 'Greymon' },
                        level: { type: 'string', example: 'Champion' },
                        image: { type: 'string', example: 'http://localhost:3000/images/Greymon.jpg' }
                      }
                    }
                  },
                  degeevolutions: {
                    type: 'array',
                    items: {
                      type: 'object',
                      additionalProperties: true,
                      properties: {
                        id: { type: 'number', example: 1 },
                        name: { type: 'string', example: 'Koromon' },
                        level: { type: 'string', example: 'In-Training' },
                        image: { type: 'string', example: 'http://localhost:3000/images/Koromon.jpg' }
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
    },
    digimon.show.bind(digimon)
  );

  // GET /digimon/search/:name - Buscar Digimon por nome
  fastify.get(
    '/digimon/search/:name',
    {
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
                  additionalProperties: true,
                  properties: {
                    id: { type: 'number', example: 1 },
                    name: { type: 'string', example: 'Agumon' },
                    title: { type: 'string', example: 'Rookie' },
                    level: { type: 'string', example: 'Rookie' },
                    image: { type: 'string', example: 'http://localhost:3000/images/Agumon.jpg' },
                    digievolutions: {
                      type: 'array',
                      items: {
                        type: 'object',
                        additionalProperties: true,
                        properties: {
                          id: { type: 'number', example: 2 },
                          name: { type: 'string', example: 'Greymon' },
                          level: { type: 'string', example: 'Champion' },
                          image: { type: 'string', example: 'http://localhost:3000/images/Greymon.jpg' }
                        }
                      }
                    },
                    degeevolutions: {
                      type: 'array',
                      items: {
                        type: 'object',
                        additionalProperties: true,
                        properties: {
                          id: { type: 'number', example: 1 },
                          name: { type: 'string', example: 'Koromon' },
                          level: { type: 'string', example: 'In-Training' },
                          image: { type: 'string', example: 'http://localhost:3000/images/Koromon.jpg' }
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
              message: {
                type: 'string',
                example: 'Nenhum Digimon encontrado com o nome especificado'
              },
              code: { type: 'string', example: 'NOT_FOUND' }
            }
          }
        }
      }
    },
    digimon.find.bind(digimon)
  );

  // GET /digimon/filter - Advanced filter with pagination
  fastify.get(
    '/digimon/filter',
    {
      preHandler: verifyToken,
      schema: {
        description: 'Busca avançada de Digimons com filtros múltiplos e paginação',
        tags: ['Digimons'],
        summary: 'Filtro avançado de Digimons',
        querystring: {
          type: 'object',
          properties: {
            name: { type: 'string', description: 'Nome do Digimon (busca parcial)' },
            levelId: { type: 'number', description: 'ID do nível' },
            typeId: { type: 'number', description: 'ID do tipo' },
            attributeId: { type: 'number', description: 'ID do atributo' },
            page: { type: 'number', description: 'Número da página', default: 1 },
            limit: { type: 'number', description: 'Itens por página', default: 50 }
          }
        },
        response: {
          200: {
            type: 'object',
            properties: {
              status: { type: 'boolean', example: true },
              message: { type: 'string', example: '45 Digimon(s) encontrado(s)' },
              digimons: {
                type: 'array',
                items: {
                  type: 'object',
                  additionalProperties: true,
                  properties: {
                    id: { type: 'number', example: 1 },
                    name: { type: 'string', example: 'Agumon' },
                    level: { type: 'string', example: 'Rookie' },
                    levelId: { type: 'number', example: 3 },
                    type: { type: 'string', example: 'Vaccine' },
                    typeId: { type: 'number', example: 1 },
                    attribute: { type: 'string', example: 'Fire' },
                    attributeId: { type: 'number', example: 2 },
                    image: { type: 'string', example: 'http://localhost:3000/images/Agumon.jpg' }
                  }
                }
              },
              pagination: {
                type: 'object',
                properties: {
                  total: { type: 'number', example: 45 },
                  page: { type: 'number', example: 1 },
                  limit: { type: 'number', example: 50 },
                  totalPages: { type: 'number', example: 1 }
                }
              }
            }
          }
        }
      }
    },
    digimon.filter.bind(digimon)
  );

  // GET /digimon/:id/evolution-tree - Get full evolution tree
  fastify.get(
    '/digimon/:id/evolution-tree',
    {
      preHandler: [verifyToken, validateIdParam],
      schema: {
        description:
          'Obter árvore evolutiva completa de um Digimon (todas as evoluções e pré-evoluções recursivamente)',
        tags: ['Digimons'],
        summary: 'Árvore evolutiva completa',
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
              message: { type: 'string', example: 'Árvore evolutiva encontrada' },
              tree: {
                type: 'object',
                additionalProperties: true,
                description: 'Estrutura recursiva da árvore evolutiva',
                properties: {
                  id: { type: 'number', example: 2 },
                  name: { type: 'string', example: 'Agumon' },
                  level: { type: 'string', example: 'Rookie' },
                  levelId: { type: 'number', example: 3 },
                  type: { type: 'string', example: 'Vaccine' },
                  attribute: { type: 'string', example: 'Fire' },
                  image: { type: 'string', example: 'http://localhost:3000/images/Agumon.jpg' },
                  evolvesTo: {
                    type: 'array',
                    description: 'Evoluções possíveis',
                    items: {
                      type: 'object',
                      additionalProperties: true,
                      properties: {
                        evolutionType: { type: 'string', example: 'Normal' },
                        id: { type: 'number', example: 3 },
                        name: { type: 'string', example: 'Greymon' }
                      }
                    }
                  },
                  evolvesFrom: {
                    type: 'array',
                    description: 'Pré-evoluções',
                    items: {
                      type: 'object',
                      additionalProperties: true,
                      properties: {
                        evolutionType: { type: 'string', example: 'Normal' },
                        id: { type: 'number', example: 1 },
                        name: { type: 'string', example: 'Koromon' }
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
    },
    digimon.evolutionTree.bind(digimon)
  );
};

export default digimonRoutes;
