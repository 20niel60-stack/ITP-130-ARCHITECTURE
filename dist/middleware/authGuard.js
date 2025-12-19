"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fastify_plugin_1 = __importDefault(require("fastify-plugin"));
const jose_1 = require("jose");
const config_1 = require("../config");
const publicRoutes = [/^\/auth\//, /^\/docs/, /^\/health$/];
exports.default = (0, fastify_plugin_1.default)(async (app) => {
    app.addHook("onRequest", async (request, reply) => {
        if (publicRoutes.some((pattern) => pattern.test(request.url))) {
            return;
        }
        const authHeader = request.headers.authorization;
        if (!authHeader?.startsWith("Bearer ")) {
            return reply.status(401).send({ error: "MissingToken" });
        }
        const token = authHeader.slice("Bearer ".length);
        try {
            const { payload } = await (0, jose_1.jwtVerify)(token, new TextEncoder().encode(config_1.config.jwtSecret));
            request.user = payload;
        }
        catch (err) {
            request.log.warn({ err }, "Invalid token");
            return reply.status(401).send({ error: "InvalidToken" });
        }
    });
});
