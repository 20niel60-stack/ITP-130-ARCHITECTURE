"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.config = {
    port: Number(process.env.PORT ?? 4000),
    jwtSecret: process.env.JWT_SECRET ?? "dev-secret",
    services: {
        auth: process.env.AUTH_SERVICE_URL ?? "http://localhost:4001",
        user: process.env.USER_SERVICE_URL ?? "http://localhost:4002",
        event: process.env.EVENT_SERVICE_URL ?? "http://localhost:4003",
    },
};
