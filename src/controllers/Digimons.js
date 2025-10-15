"use strict";
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const DigimonPrisma_1 = __importDefault(require("../models/DigimonPrisma"));
const AppError_1 = require("../errors/AppError");
const digi = new DigimonPrisma_1.default();
class Digimons {
    async index(req, res) {
        const digimons = await digi.getAllDigimon();
        if (digimons.length === 0) {
            throw new AppError_1.NotFoundError('Digimons');
        }
        return res.status(200).send({
            status: true,
            message: 'Digimon(s) encontrado(s)',
            founds: digimons.length,
            digimons
        });
    }
    async show(req, res) {
        const { id } = req.params;
        if (isNaN(Number(id))) {
            throw new AppError_1.InvalidInputError('ID deve ser um número válido');
        }
        const selected = await digi.getDigimonByID(Number(id));
        const digievoltuions = await digi.getDigievolutions(Number(id));
        const degeevolutions = await digi.getDegeevolutions(Number(id));
        return res.status(200).send({
            status: true,
            message: 'Digimon encontrado',
            digimon: Object.assign(Object.assign({}, selected.digimon), { digievoltuions, degeevolutions })
        });
    }
    async find(req, res) {
        var _a, e_1, _b, _c;
        const { name } = req.params;
        const banco = await digi.getDigimonsByName(String(name));
        let digimons = Array();
        try {
            for (var _d = true, banco_1 = __asyncValues(banco), banco_1_1; banco_1_1 = await banco_1.next(), _a = banco_1_1.done, !_a; _d = true) {
                _c = banco_1_1.value;
                _d = false;
                const digimon = _c;
                const digievoltuions = await digi.getDigievolutions(digimon.id);
                const degeevolutions = await digi.getDegeevolutions(digimon.id);
                digimons.push(Object.assign(Object.assign({}, digimon), { digievoltuions, degeevolutions }));
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (!_d && !_a && (_b = banco_1.return)) await _b.call(banco_1);
            }
            finally { if (e_1) throw e_1.error; }
        }
        if (digimons.length > 0) {
            return res.status(200).send({
                status: true, message: 'Digimon(s) find(s)',
                founds: digimons.length,
                digimons
            });
        }
        else {
            return res.status(202).send({
                status: false, message: 'No results',
                founds: digimons.length,
                digimons
            });
        }
    }
    async insert(req, res) {
        const result = await digi.insert(req.body);
        return res.status(201).send({
            status: true,
            message: 'Digimon inserido com sucesso',
            id: result.digimon
        });
    }
    async update(req, res) {
        const { digimon, id } = req.body;
        const result = await digi.update(digimon, id);
        return res.status(200).send({
            status: true,
            message: 'Digimon atualizado com sucesso',
            id: result.digimon
        });
    }
    async delete(req, res) {
        const { id } = req.body;
        const result = await digi.delete(id);
        return res.status(200).send(result);
    }
}
exports.default = Digimons;
