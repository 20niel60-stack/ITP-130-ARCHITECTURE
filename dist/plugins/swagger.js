"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fastify_plugin_1 = __importDefault(require("fastify-plugin"));
const swagger_1 = __importDefault(require("@fastify/swagger"));
const swagger_ui_1 = __importDefault(require("@fastify/swagger-ui"));
exports.default = (0, fastify_plugin_1.default)(async (app) => {
    await app.register(swagger_1.default, {
        openapi: {
            info: {
                title: "API Gateway",
                version: "1.0.0",
                description: "Routing, authentication, rate limiting (placeholder)",
            },
            tags: [
                { name: "gateway", description: "Edge endpoints" },
                { name: "proxy", description: "Service proxy routes" },
            ],
        },
    });
    await app.register(swagger_ui_1.default, {
        routePrefix: "/docs",
    });
});
