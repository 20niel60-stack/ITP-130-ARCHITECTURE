"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerProxyRoutes = registerProxyRoutes;
const http_proxy_1 = __importDefault(require("@fastify/http-proxy"));
const config_1 = require("../config");
async function registerProxyRoutes(app) {
    await app.register(http_proxy_1.default, {
        upstream: config_1.config.services.auth,
        prefix: "/auth",
        rewritePrefix: "/auth",
        http2: false,
    });
    await app.register(http_proxy_1.default, {
        upstream: config_1.config.services.user,
        prefix: "/users",
        rewritePrefix: "/users",
        http2: false,
    });
    await app.register(http_proxy_1.default, {
        upstream: config_1.config.services.event,
        prefix: "/events",
        rewritePrefix: "/events",
        http2: false,
    });
}
