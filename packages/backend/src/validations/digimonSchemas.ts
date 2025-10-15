import { z } from 'zod';

// Schema para criação de Digimon
export const createDigimonSchema = z.object({
  body: z.object({
    name: z
      .string()
      .min(1, 'Nome é obrigatório')
      .max(100, 'Nome deve ter no máximo 100 caracteres')
      .regex(/^[a-zA-Z\s\-']+$/, 'Nome deve conter apenas letras, espaços, hífens e apóstrofos'),

    levelId: z
      .number()
      .int('ID do nível deve ser um número inteiro')
      .positive('ID do nível deve ser positivo'),

    typeId: z
      .number()
      .int('ID do tipo deve ser um número inteiro')
      .positive('ID do tipo deve ser positivo')
      .optional(),

    attributeId: z
      .number()
      .int('ID do atributo deve ser um número inteiro')
      .positive('ID do atributo deve ser positivo')
      .optional(),

    image: z.string().url('Imagem deve ser uma URL válida').optional()
  })
});

// Schema para atualização de Digimon
export const updateDigimonSchema = z.object({
  body: z.object({
    id: z.number().int('ID deve ser um número inteiro').positive('ID deve ser positivo'),

    digimon: z
      .object({
        name: z
          .string()
          .min(1, 'Nome é obrigatório')
          .max(100, 'Nome deve ter no máximo 100 caracteres')
          .regex(/^[a-zA-Z\s\-']+$/, 'Nome deve conter apenas letras, espaços, hífens e apóstrofos')
          .optional(),

        levelId: z
          .number()
          .int('ID do nível deve ser um número inteiro')
          .positive('ID do nível deve ser positivo')
          .optional(),

        typeId: z
          .number()
          .int('ID do tipo deve ser um número inteiro')
          .positive('ID do tipo deve ser positivo')
          .optional(),

        attributeId: z
          .number()
          .int('ID do atributo deve ser um número inteiro')
          .positive('ID do atributo deve ser positivo')
          .optional(),

        image: z.string().url('Imagem deve ser uma URL válida').optional()
      })
      .refine(
        (data) => Object.keys(data).length > 0,
        'Pelo menos um campo deve ser fornecido para atualização'
      )
  })
});

// Schema para deleção de Digimon
export const deleteDigimonSchema = z.object({
  body: z.object({
    id: z.number().int('ID deve ser um número inteiro').positive('ID deve ser positivo')
  })
});

// Schema para parâmetros de rota (ID)
export const idParamSchema = z.object({
  params: z.object({
    id: z
      .string()
      .regex(/^\d+$/, 'ID deve ser um número')
      .transform((val) => parseInt(val, 10))
  })
});

// Schema para busca por nome
export const nameParamSchema = z.object({
  params: z.object({
    name: z
      .string()
      .min(1, 'Nome para busca é obrigatório')
      .max(100, 'Nome para busca deve ter no máximo 100 caracteres')
      .regex(/^[a-zA-Z\s\-']+$/, 'Nome deve conter apenas letras, espaços, hífens e apóstrofos')
  })
});

// Tipos TypeScript inferidos dos schemas
export type CreateDigimonInput = z.infer<typeof createDigimonSchema>;
export type UpdateDigimonInput = z.infer<typeof updateDigimonSchema>;
export type DeleteDigimonInput = z.infer<typeof deleteDigimonSchema>;
export type IdParamInput = z.infer<typeof idParamSchema>;
export type NameParamInput = z.infer<typeof nameParamSchema>;
