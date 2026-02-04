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
Object.defineProperty(exports, "__esModule", { value: true });
exports.NetworkUtils = void 0;
const http = __importStar(require("http"));
const https = __importStar(require("https"));
class NetworkUtils {
    /**
     * Check if a local port is available
     */
    static async isPortAvailable(port) {
        return new Promise((resolve) => {
            const server = http.createServer();
            server.listen(port, '127.0.0.1', () => {
                server.close();
                resolve(false); // Port is in use
            });
            server.on('error', (err) => {
                server.close();
                if (err.code === 'EADDRINUSE') {
                    resolve(false); // Port is in use
                }
                else {
                    resolve(true); // Port might be available
                }
            });
        });
    }
    /**
     * Test connection to a local server
     */
    static async testLocalConnection(port, path = '/') {
        return new Promise((resolve) => {
            const options = {
                hostname: '127.0.0.1',
                port: port,
                path: path,
                method: 'GET',
                timeout: 5000
            };
            const req = http.request(options, (res) => {
                resolve(true);
            });
            req.on('error', (err) => {
                resolve(false);
            });
            req.setTimeout(options.timeout, () => {
                req.destroy();
                resolve(false);
            });
            req.end();
        });
    }
    /**
     * Make HTTP request helper
     */
    static async httpRequest(options) {
        return new Promise((resolve, reject) => {
            const req = http.request(options, (res) => {
                let body = '';
                res.on('data', chunk => body += chunk);
                res.on('end', () => {
                    resolve({
                        statusCode: res.statusCode,
                        headers: res.headers,
                        body: body
                    });
                });
            });
            req.on('error', reject);
            req.end();
        });
    }
    /**
     * Make HTTPS request helper
     */
    static async httpsRequest(options) {
        return new Promise((resolve, reject) => {
            const req = https.request(options, (res) => {
                let body = '';
                res.on('data', chunk => body += chunk);
                res.on('end', () => {
                    resolve({
                        statusCode: res.statusCode,
                        headers: res.headers,
                        body: body
                    });
                });
            });
            req.on('error', reject);
            req.end();
        });
    }
}
exports.NetworkUtils = NetworkUtils;
//# sourceMappingURL=network.js.map