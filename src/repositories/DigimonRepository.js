"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = __importDefault(require("../database/prisma"));
class DigimonRepository {
    async findAll() {
        return await prisma_1.default.digimon.findMany({
            include: {
                level: true,
                type: true,
                attribute: true,
            },
            orderBy: {
                id: 'asc',
            },
        });
    }
    async findById(id) {
        return await prisma_1.default.digimon.findUnique({
            where: { id },
            include: {
                level: true,
                type: true,
                attribute: true,
                evolvesTo: {
                    include: {
                        after: {
                            include: {
                                level: true,
                            },
                        },
                        evolutionType: true,
                    },
                },
                evolvesFrom: {
                    include: {
                        digimon: {
                            include: {
                                level: true,
                            },
                        },
                        evolutionType: true,
                    },
                },
            },
        });
    }
    async findByName(name) {
        return await prisma_1.default.digimon.findMany({
            where: {
                name: {
                    contains: name,
                    mode: 'insensitive',
                },
            },
            include: {
                level: true,
                type: true,
                attribute: true,
            },
            orderBy: {
                id: 'asc',
            },
        });
    }
    async findByLevel(levelId) {
        return await prisma_1.default.digimon.findMany({
            where: {
                levelId: levelId,
            },
            include: {
                level: true,
                type: true,
                attribute: true,
            },
            orderBy: {
                id: 'asc',
            },
        });
    }
    async create(data) {
        return await prisma_1.default.digimon.create({
            data,
            include: {
                level: true,
                type: true,
                attribute: true,
            },
        });
    }
    async update(id, data) {
        return await prisma_1.default.digimon.update({
            where: { id },
            data,
            include: {
                level: true,
                type: true,
                attribute: true,
            },
        });
    }
    async delete(id) {
        return await prisma_1.default.digimon.delete({
            where: { id },
        });
    }
    async getEvolutions(id) {
        return await prisma_1.default.digievolution.findMany({
            where: {
                digimonId: id,
            },
            include: {
                after: {
                    include: {
                        level: true,
                    },
                },
                evolutionType: true,
            },
        });
    }
    async getPreEvolutions(id) {
        return await prisma_1.default.digievolution.findMany({
            where: {
                afterId: id,
            },
            include: {
                digimon: {
                    include: {
                        level: true,
                    },
                },
                evolutionType: true,
            },
        });
    }
}
exports.default = DigimonRepository;
