"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const LevelPrisma_1 = __importDefault(require("../models/LevelPrisma"));
const level = new LevelPrisma_1.default();
class Levels {
    async index(req, res) {
        const levels = await level.index();
        return res.status(200).send(levels);
    }
    async show(req, res) {
        const { leveling } = req.params;
        const id = Number(leveling);
        if (isNaN(id)) {
            return res.status(406).send({ status: false, message: 'Not a number level' });
        }
        const digimons = await level.show(id);
        if (digimons.status) {
            return res.status(200).send(digimons);
        }
        else {
            return res.status(404).send(digimons);
        }
    }
    async insert(req, res) {
        const { title } = req.body;
        const inserted = await level.insert(title);
        if (inserted.status) {
            res.status(201).send(inserted);
        }
        else {
            res.status(400).send(inserted);
        }
    }
    async upadte(req, res) {
        const { title, id } = req.body;
        const updated = await level.update(title, id);
        if (updated.status) {
            res.status(201).send(updated);
        }
        else {
            res.status(400).send(updated);
        }
    }
    async delete(req, res) {
        const { id } = req.body;
        const deleted = await level.delete(id);
        if (deleted.status) {
            res.status(200).send(deleted);
        }
        else {
            res.status(500).send(deleted);
        }
    }
}
exports.default = Levels;
