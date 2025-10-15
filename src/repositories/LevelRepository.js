"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = __importDefault(require("../database/prisma"));
class LevelRepository {
    async findAll() {
        return await prisma_1.default.level.findMany({
            orderBy: {
                id: 'asc',
            },
        });
    }
    async findById(id) {
        return await prisma_1.default.level.findUnique({
            where: { id },
            include: {
                digimons: {
                    include: {
                        type: true,
                        attribute: true,
                    },
                },
            },
        });
    }
    async create(data) {
        return await prisma_1.default.level.create({
            data,
        });
    }
    async update(id, data) {
        return await prisma_1.default.level.update({
            where: { id },
            data,
        });
    }
    async delete(id) {
        return await prisma_1.default.level.delete({
            where: { id },
        });
    }
    async count() {
        return await prisma_1.default.level.count();
    }
}
exports.default = LevelRepository;
