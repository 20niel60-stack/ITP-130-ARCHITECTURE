"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fastify_1 = __importDefault(require("fastify"));
const cors_1 = __importDefault(require("@fastify/cors"));
const config_1 = require("./config");
const swagger_1 = __importDefault(require("./plugins/swagger"));
const authGuard_1 = __importDefault(require("./middleware/authGuard"));
const proxy_1 = require("./routes/proxy");
async function start() {
    const app = (0, fastify_1.default)({ logger: true });
    await app.register(cors_1.default, { origin: true });
    await app.register(swagger_1.default);
    await app.register(authGuard_1.default);
    app.get("/health", async () => ({ status: "ok", service: "gateway" }));
    await app.register(proxy_1.registerProxyRoutes);
    await app.listen({ port: config_1.config.port, host: "0.0.0.0" });
    app.log.info(`Gateway listening on ${config_1.config.port}`);
}
start().catch((err) => {
    console.error("Gateway failed to start", err);
    process.exit(1);
});
