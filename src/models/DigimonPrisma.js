"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = __importDefault(require("../database/prisma"));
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
                return { status: false, message: 'Digimon not found in database' };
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
            return { status: false, message: 'Digimon not found in database' };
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
            return { status: false, error };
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
            return { status: false, error };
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
            console.log(error);
            return {
                status: false,
                message: (error === null || error === void 0 ? void 0 : error.message) || 'Database error'
            };
        }
    }
}
exports.default = DigimonPrisma;
