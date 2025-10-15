"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = __importDefault(require("../database/prisma"));
const AppError_1 = require("../errors/AppError");
class DigimonPrisma {
    async getAllDigimon() {
        const digimons = await prisma_1.default.digimon.findMany({
            select: {
                id: true,
                name: true,
                level: {
                    select: {
                        title: true
                    }
                }
            },
            orderBy: {
                id: 'asc'
            }
        });
        return digimons.map(digimon => ({
            id: digimon.id,
            name: digimon.name,
            title: digimon.level.title,
            image: `${process.env.URL_APP}:${process.env.PORT}/images/${digimon.name}.jpg`
        }));
    }
    async getDigimonByID(id) {
        try {
            const digimon = await prisma_1.default.digimon.findUnique({
                where: { id },
                select: {
                    id: true,
                    name: true,
                    level: {
                        select: {
                            title: true
                        }
                    }
                }
            });
            if (!digimon) {
                throw new AppError_1.NotFoundError('Digimon');
            }
            return {
                status: true,
                digimon: {
                    id: digimon.id,
                    name: digimon.name,
                    title: digimon.level.title,
                    image: `${process.env.URL_APP}/images/${digimon.name}.jpg`
                }
            };
        }
        catch (error) {
            if (error instanceof AppError_1.AppError) {
                throw error;
            }
            throw new AppError_1.DatabaseError('Erro ao buscar Digimon por ID', error);
        }
    }
    async getDigimonsByName(name) {
        const digimons = await prisma_1.default.digimon.findMany({
            where: {
                name: {
                    contains: name,
                    mode: 'insensitive'
                }
            },
            select: {
                id: true,
                name: true,
                level: {
                    select: {
                        title: true
                    }
                }
            },
            orderBy: {
                id: 'asc'
            }
        });
        return digimons.map(digimon => ({
            id: digimon.id,
            name: digimon.name,
            title: digimon.level.title,
            image: `${process.env.URL_APP}/images/${digimon.name}.jpg`
        }));
    }
    async getDigimonsByLevel(levelId) {
        const digimons = await prisma_1.default.digimon.findMany({
            where: {
                levelId: levelId
            },
            select: {
                id: true,
                name: true,
                level: {
                    select: {
                        title: true
                    }
                }
            },
            orderBy: {
                id: 'asc'
            }
        });
        return digimons.map(digimon => ({
            id: digimon.id,
            name: digimon.name,
            title: digimon.level.title,
            image: `${process.env.URL_APP}/images/${digimon.name}.jpg`
        }));
    }
    async getDigievolutions(id) {
        const evolutions = await prisma_1.default.digievolution.findMany({
            where: {
                digimonId: id
            },
            select: {
                after: {
                    select: {
                        id: true,
                        name: true,
                        level: {
                            select: {
                                title: true
                            }
                        }
                    }
                }
            }
        });
        return evolutions
            .filter(evo => evo.after !== null)
            .map(evo => ({
            id: evo.after.id,
            name: evo.after.name,
            level: evo.after.level.title
        }));
    }
    async getDegeevolutions(id) {
        const devolutions = await prisma_1.default.digievolution.findMany({
            where: {
                afterId: id
            },
            select: {
                digimon: {
                    select: {
                        id: true,
                        name: true,
                        level: {
                            select: {
                                title: true
                            }
                        }
                    }
                }
            }
        });
        return devolutions.map(devo => ({
            id: devo.digimon.id,
            name: devo.digimon.name,
            level: devo.digimon.level.title
        }));
    }
    async insert(digimon) {
        const { name, level, digievolutions, degievolutions } = digimon;
        try {
            const result = await prisma_1.default.$transaction(async (tx) => {
                // Get default evolution type (Normal)
                const normalEvolutionType = await tx.evolutionType.findFirst({
                    where: { name: 'Normal' }
                });
                if (!normalEvolutionType) {
                    throw new Error('Normal evolution type not found');
                }
                // Create digimon
                const newDigimon = await tx.digimon.create({
                    data: {
                        name,
                        levelId: level
                    }
                });
                // Create digievolutions
                if (digievolutions && digievolutions.length > 0) {
                    await tx.digievolution.createMany({
                        data: digievolutions.map(evo => ({
                            digimonId: newDigimon.id,
                            afterId: evo.after,
                            evolutionTypeId: normalEvolutionType.id
                        }))
                    });
                }
                // Create degievolutions (reverse relationships)
                if (degievolutions && degievolutions.length > 0) {
                    await tx.digievolution.createMany({
                        data: degievolutions.map(devo => ({
                            digimonId: devo.before,
                            afterId: newDigimon.id,
                            evolutionTypeId: normalEvolutionType.id
                        }))
                    });
                }
                return newDigimon;
            });
            return { status: true, digimon: result.id };
        }
        catch (error) {
            if (error instanceof AppError_1.AppError) {
                throw error;
            }
            // Verifica se é erro de unicidade (nome duplicado)
            if ((error === null || error === void 0 ? void 0 : error.code) === 'P2002') {
                throw new AppError_1.AlreadyExistsError('Digimon com este nome');
            }
            throw new AppError_1.DatabaseError('Erro ao inserir Digimon', error);
        }
    }
    async update(digimon, id) {
        const { name, level, digievolutions, degievolutions } = digimon;
        try {
            await prisma_1.default.$transaction(async (tx) => {
                // Get default evolution type (Normal)
                const normalEvolutionType = await tx.evolutionType.findFirst({
                    where: { name: 'Normal' }
                });
                if (!normalEvolutionType) {
                    throw new Error('Normal evolution type not found');
                }
                // Update digimon
                await tx.digimon.update({
                    where: { id },
                    data: {
                        name,
                        levelId: level
                    }
                });
                // Note: This simple implementation adds new evolutions without removing old ones
                // For a complete update, you might want to delete existing evolutions first
                // Add new digievolutions
                if (digievolutions && digievolutions.length > 0) {
                    await tx.digievolution.createMany({
                        data: digievolutions.map(evo => ({
                            digimonId: id,
                            afterId: evo.after,
                            evolutionTypeId: normalEvolutionType.id
                        })),
                        skipDuplicates: true
                    });
                }
                // Add new degievolutions
                if (degievolutions && degievolutions.length > 0) {
                    await tx.digievolution.createMany({
                        data: degievolutions.map(devo => ({
                            digimonId: devo.before,
                            afterId: id,
                            evolutionTypeId: normalEvolutionType.id
                        })),
                        skipDuplicates: true
                    });
                }
            });
            return { status: true, digimon: id };
        }
        catch (error) {
            if (error instanceof AppError_1.AppError) {
                throw error;
            }
            // Verifica se o Digimon existe
            if ((error === null || error === void 0 ? void 0 : error.code) === 'P2025') {
                throw new AppError_1.NotFoundError('Digimon');
            }
            // Verifica se é erro de unicidade (nome duplicado)
            if ((error === null || error === void 0 ? void 0 : error.code) === 'P2002') {
                throw new AppError_1.AlreadyExistsError('Digimon com este nome');
            }
            throw new AppError_1.DatabaseError('Erro ao atualizar Digimon', error);
        }
    }
    async delete(id) {
        try {
            await prisma_1.default.digimon.delete({
                where: { id }
            });
            return {
                status: true,
                message: `Digimon at id: ${id}, success deleted`,
                deleted: 1
            };
        }
        catch (error) {
            if (error instanceof AppError_1.AppError) {
                throw error;
            }
            // Verifica se o Digimon existe
            if ((error === null || error === void 0 ? void 0 : error.code) === 'P2025') {
                throw new AppError_1.NotFoundError('Digimon');
            }
            throw new AppError_1.DatabaseError('Erro ao deletar Digimon', error);
        }
    }
}
exports.default = DigimonPrisma;
