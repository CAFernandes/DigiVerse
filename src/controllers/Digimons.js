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
const digi = new DigimonPrisma_1.default();
class Digimons {
    async index(req, res) {
        const digimons = await digi.getAllDigimon();
        if (digimons.length === 0) {
            return res.status(404).send({ status: false, message: 'Not found digimons in database' });
        }
        else {
            return res.status(200).send({ status: true, message: 'Digimon(s) find(s)', founds: digimons.length, digimons });
        }
    }
    async show(req, res) {
        const { id } = req.params;
        if (isNaN(Number(id))) {
            return res.status(406).send({ status: false, message: 'Not a number id' });
        }
        const selected = await digi.getDigimonByID(Number(id));
        if (selected.status) {
            const digievoltuions = await digi.getDigievolutions(Number(id));
            const degeevolutions = await digi.getDegeevolutions(Number(id));
            return res.status(200).send({
                status: true, message: 'Digimon find',
                digimon: Object.assign(Object.assign({}, selected.digimon), { digievoltuions, degeevolutions })
            });
        }
        else {
            return res.status(404).send(selected);
        }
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
        const { status, digimon, error } = await digi.insert(req.body);
        if (status) {
            return res.status(201).send({
                status,
                message: 'Digimon inserido com sucess',
                id: digimon
            });
        }
        else {
            return res.status(500).send({
                status,
                message: 'Houve erro ao inserir o digimon',
                error
            });
        }
    }
    async update(req, res) {
        const { digimon, id } = req.body;
        const updated = await digi.update(digimon, id);
        if (updated.status) {
            res.status(201).send(updated);
        }
        else {
            res.status(400).send(updated);
        }
    }
    async delete(req, res) {
        const { id } = req.body;
        const deleted = await digi.delete(id);
        if (deleted.status) {
            res.status(200).send(deleted);
        }
        else {
            res.status(500).send(deleted);
        }
    }
}
exports.default = Digimons;
