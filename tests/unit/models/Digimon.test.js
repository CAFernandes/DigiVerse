"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// Mock the knex function
const mockQueryBuilder = {
    select: jest.fn().mockReturnThis(),
    join: jest.fn().mockReturnThis(),
    orderBy: jest.fn().mockResolvedValue([]), // This is the last method in the chain
    where: jest.fn().mockReturnThis(),
    transaction: jest.fn(),
};
jest.mock('../../../src/database/Connection', () => jest.fn(() => mockQueryBuilder));
const Digimon_1 = __importDefault(require("../../../src/models/Digimon"));
describe('Digimon Model', () => {
    let digimonModel;
    beforeEach(() => {
        digimonModel = new Digimon_1.default();
        jest.clearAllMocks();
    });
    describe('getAllDigimon', () => {
        it('should return all digimons with images', async () => {
            const mockDigimons = [
                { id: 1, name: 'Agumon', title: 'Rookie' },
                { id: 2, name: 'Gabumon', title: 'Rookie' }
            ];
            // Mock the final result of the chain
            mockQueryBuilder.orderBy.mockResolvedValue(mockDigimons);
            process.env.URL_APP = 'http://localhost';
            process.env.PORT = '3000';
            const result = await digimonModel.getAllDigimon();
            expect(mockQueryBuilder.select).toHaveBeenCalledWith('digimon.id', 'digimon.name', 'level.title');
            expect(mockQueryBuilder.join).toHaveBeenCalledWith('level', 'digimon.level', '=', 'level.id');
            expect(mockQueryBuilder.orderBy).toHaveBeenCalledWith('digimon.id');
            expect(result).toEqual([
                { id: 1, name: 'Agumon', title: 'Rookie', image: 'http://localhost:3000/images/Agumon.jpg' },
                { id: 2, name: 'Gabumon', title: 'Rookie', image: 'http://localhost:3000/images/Gabumon.jpg' }
            ]);
        });
    });
});
