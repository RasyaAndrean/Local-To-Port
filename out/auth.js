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
exports.AuthManager = void 0;
const crypto = __importStar(require("crypto"));
class AuthManager {
    constructor(globalState) {
        this.globalState = globalState;
    }
    async getDeviceToken() {
        let token = this.globalState.get(AuthManager.TOKEN_KEY);
        if (!token) {
            token = await this.registerNewDevice();
            await this.globalState.update(AuthManager.TOKEN_KEY, token);
        }
        return token;
    }
    async registerNewDevice() {
        // Generate unique device ID
        const deviceId = crypto.randomBytes(16).toString('hex');
        // In production, this would call relay server API to get JWT
        // For now, return deviceId (relay will handle registration via WebSocket)
        return deviceId;
    }
    async clearToken() {
        await this.globalState.update(AuthManager.TOKEN_KEY, undefined);
    }
}
exports.AuthManager = AuthManager;
AuthManager.TOKEN_KEY = 'ltp.deviceToken';
//# sourceMappingURL=auth.js.map