"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const path_1 = __importDefault(require("path"));
const fastify_1 = __importDefault(require("fastify"));
const cors_1 = __importDefault(require("@fastify/cors"));
const helmet_1 = __importDefault(require("@fastify/helmet"));
const jwt_1 = __importDefault(require("@fastify/jwt"));
const dotenv = __importStar(require("dotenv"));
const Digimon_1 = __importDefault(require("./Routes/Digimon"));
const Level_1 = __importDefault(require("./Routes/Level"));
const Index_1 = __importDefault(require("./Routes/Index"));
const validation_1 = __importDefault(require("./plugins/validation"));
dotenv.config();
const app = (0, fastify_1.default)({
    logger: true
});
// Register plugins
app.register(helmet_1.default);
app.register(cors_1.default);
app.register(jwt_1.default, {
    secret: process.env.JWT_SECRET || 'your-secret-key'
});
app.register(validation_1.default);
// Static files
app.register(Promise.resolve().then(() => __importStar(require('@fastify/static'))), {
    root: path_1.default.resolve(__dirname, '..', 'images'),
    prefix: '/images/',
});
// Register routes
app.register(Digimon_1.default);
app.register(Level_1.default);
app.register(Index_1.default);
// Start server
const start = async () => {
    try {
        const port = process.env.PORT ? parseInt(process.env.PORT) : 3333;
        await app.listen({ port, host: '0.0.0.0' });
        console.log(`${process.env.URL_APP}${process.env.PORT}`);
    }
    catch (err) {
        app.log.error(err);
        process.exit(1);
    }
};
start();
