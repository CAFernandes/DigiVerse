"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = __importDefault(require("../database/prisma"));
const DigimonPrisma_1 = __importDefault(require("./DigimonPrisma"));
const digi = new DigimonPrisma_1.default();
class LevelPrisma {
    async index() {
        const levels = await prisma_1.default.level.findMany({
            orderBy: {
                id: 'asc'
            }
        });
        return levels;
    }
    async show(id) {
        // Get max level id
        const maxLevel = await prisma_1.default.level.findFirst({
            select: { id: true },
            orderBy: { id: 'desc' }
        });
        if (!maxLevel || id > maxLevel.id || id < 1) {
            return { status: false, message: `Not found this level: ${id}` };
        }
        const levels = await digi.getDigimonsByLevel(id);
        const digimons = [];
        for (const digimon of levels) {
            const digievoltuions = await digi.getDigievolutions(digimon.id);
            const degeevolutions = await digi.getDegeevolutions(digimon.id);
            digimons.push(Object.assign(Object.assign({}, digimon), { digievoltuions, degeevolutions }));
        }
        return {
            status: true,
            message: `Find a total of ${digimons.length} digimons`,
            digimons
        };
    }
    async insert(title) {
        try {
            const level = await prisma_1.default.level.create({
                data: { title }
            });
            return {
                status: true,
                message: `Level inserted in ID: ${level.id}, of success`
            };
        }
        catch (e) {
            console.log(e);
            return {
                status: false,
                message: (e === null || e === void 0 ? void 0 : e.message) || 'Database error'
            };
        }
    }
    async update(title, id) {
        try {
            await prisma_1.default.level.update({
                where: { id },
                data: { title }
            });
            return { status: true, message: 'Level updated' };
        }
        catch (e) {
            console.log(e);
            return {
                status: false,
                message: (e === null || e === void 0 ? void 0 : e.message) || 'Database error'
            };
        }
    }
    async delete(id) {
        try {
            await prisma_1.default.level.delete({
                where: { id }
            });
            return {
                status: true,
                message: `Level at id: ${id}, success deleted`,
                deleted: 1
            };
        }
        catch (error) {
            console.log(error);
            return {
                status: false,
                message: (error === null || error === void 0 ? void 0 : error.message) || 'Database error',
                error
            };
        }
    }
}
exports.default = LevelPrisma;
