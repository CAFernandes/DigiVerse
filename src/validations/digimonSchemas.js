"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.nameParamSchema = exports.idParamSchema = exports.deleteDigimonSchema = exports.updateDigimonSchema = exports.createDigimonSchema = void 0;
const zod_1 = require("zod");
// Schema para criação de Digimon
exports.createDigimonSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string()
            .min(1, 'Nome é obrigatório')
            .max(100, 'Nome deve ter no máximo 100 caracteres')
            .regex(/^[a-zA-Z\s\-']+$/, 'Nome deve conter apenas letras, espaços, hífens e apóstrofos'),
        levelId: zod_1.z.number()
            .int('ID do nível deve ser um número inteiro')
            .positive('ID do nível deve ser positivo'),
        typeId: zod_1.z.number()
            .int('ID do tipo deve ser um número inteiro')
            .positive('ID do tipo deve ser positivo')
            .optional(),
        attributeId: zod_1.z.number()
            .int('ID do atributo deve ser um número inteiro')
            .positive('ID do atributo deve ser positivo')
            .optional(),
        image: zod_1.z.string()
            .url('Imagem deve ser uma URL válida')
            .optional(),
    })
});
// Schema para atualização de Digimon
exports.updateDigimonSchema = zod_1.z.object({
    body: zod_1.z.object({
        id: zod_1.z.number()
            .int('ID deve ser um número inteiro')
            .positive('ID deve ser positivo'),
        digimon: zod_1.z.object({
            name: zod_1.z.string()
                .min(1, 'Nome é obrigatório')
                .max(100, 'Nome deve ter no máximo 100 caracteres')
                .regex(/^[a-zA-Z\s\-']+$/, 'Nome deve conter apenas letras, espaços, hífens e apóstrofos')
                .optional(),
            levelId: zod_1.z.number()
                .int('ID do nível deve ser um número inteiro')
                .positive('ID do nível deve ser positivo')
                .optional(),
            typeId: zod_1.z.number()
                .int('ID do tipo deve ser um número inteiro')
                .positive('ID do tipo deve ser positivo')
                .optional(),
            attributeId: zod_1.z.number()
                .int('ID do atributo deve ser um número inteiro')
                .positive('ID do atributo deve ser positivo')
                .optional(),
            image: zod_1.z.string()
                .url('Imagem deve ser uma URL válida')
                .optional(),
        })
            .refine((data) => Object.keys(data).length > 0, 'Pelo menos um campo deve ser fornecido para atualização')
    })
});
// Schema para deleção de Digimon
exports.deleteDigimonSchema = zod_1.z.object({
    body: zod_1.z.object({
        id: zod_1.z.number()
            .int('ID deve ser um número inteiro')
            .positive('ID deve ser positivo'),
    })
});
// Schema para parâmetros de rota (ID)
exports.idParamSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string()
            .regex(/^\d+$/, 'ID deve ser um número')
            .transform((val) => parseInt(val, 10)),
    })
});
// Schema para busca por nome
exports.nameParamSchema = zod_1.z.object({
    params: zod_1.z.object({
        name: zod_1.z.string()
            .min(1, 'Nome para busca é obrigatório')
            .max(100, 'Nome para busca deve ter no máximo 100 caracteres')
            .regex(/^[a-zA-Z\s\-']+$/, 'Nome deve conter apenas letras, espaços, hífens e apóstrofos'),
    })
});
