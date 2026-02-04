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
exports.LTPBridge = void 0;
const ws_1 = __importDefault(require("ws"));
const http = __importStar(require("http"));
const vscode = __importStar(require("vscode"));
class LTPBridge {
    constructor(auth, statusBar, context) {
        this.auth = auth;
        this.statusBar = statusBar;
        this.context = context;
        this.localPort = 3000;
        this.reconnectAttempts = 0;
        this.maxReconnectAttempts = 5;
        this.pendingRequests = new Map();
    }
    async start(port) {
        this.localPort = port;
        this.statusBar.setState('connecting');
        try {
            await this.connect();
        }
        catch (error) {
            vscode.window.showErrorMessage(`Failed to start tunnel: ${error}`);
            this.statusBar.setState('error');
        }
    }
    async connect() {
        const relayUrl = vscode.workspace.getConfiguration('ltp').get('relayServer', 'wss://relay.ltp.dev/tunnel');
        const token = await this.auth.getDeviceToken();
        const ws = new ws_1.default(relayUrl, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        this.ws = ws;
        ws.on('open', () => this.onConnected());
        ws.on('message', (data) => this.onMessage(data.toString()));
        ws.on('close', () => this.onDisconnected());
        ws.on('error', (error) => this.onError(error));
    }
    async onConnected() {
        console.log('WebSocket connected to relay');
        this.reconnectAttempts = 0;
        // Register tunnel
        const requestedSubdomain = vscode.workspace.getConfiguration('ltp').get('requestedSubdomain', '');
        this.send({
            type: 'register',
            version: '1.0',
            deviceToken: await this.auth.getDeviceToken(),
            localPort: this.localPort,
            requestedSubdomain
        });
        // Start heartbeat
        this.heartbeatInterval = setInterval(() => {
            this.send({ type: 'ping', timestamp: Date.now() });
        }, 30000);
    }
    async onMessage(data) {
        const message = JSON.parse(data);
        switch (message.type) {
            case 'registered':
                const registeredMsg = message;
                this.publicUrl = registeredMsg.publicUrl;
                this.statusBar.setState('active', this.publicUrl);
                vscode.window.showInformationMessage(`Tunnel active: ${this.publicUrl}`);
                break;
            case 'http_request':
                await this.handleHttpRequest(message);
                break;
            case 'pong':
                // Heartbeat acknowledged
                break;
            case 'error':
                const errorMsg = message;
                vscode.window.showErrorMessage(`LTP Error: ${errorMsg.message}`);
                this.statusBar.setState('error');
                break;
        }
    }
    async handleHttpRequest(request) {
        try {
            // Forward request to localhost
            const response = await this.proxyToLocalhost(request);
            // Send response back via WebSocket
            this.send({
                type: 'http_response',
                id: request.id,
                status: response.statusCode,
                headers: response.headers,
                body: response.body
            });
        }
        catch (error) {
            // Send error response
            this.send({
                type: 'http_response',
                id: request.id,
                status: 502,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ error: 'Local server not responding' })
            });
        }
    }
    proxyToLocalhost(request) {
        return new Promise((resolve, reject) => {
            const options = {
                hostname: '127.0.0.1',
                port: this.localPort,
                path: request.path,
                method: request.method,
                headers: request.headers
            };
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
            if (request.body) {
                req.write(request.body);
            }
            req.end();
        });
    }
    onDisconnected() {
        console.log('WebSocket disconnected');
        this.statusBar.setState('disconnected');
        if (this.heartbeatInterval) {
            clearInterval(this.heartbeatInterval);
        }
        // Attempt reconnection with exponential backoff
        if (this.reconnectAttempts < this.maxReconnectAttempts) {
            const delay = Math.min(1000 * Math.pow(2, this.reconnectAttempts), 60000);
            this.reconnectAttempts++;
            setTimeout(() => this.connect(), delay);
            this.statusBar.setState('reconnecting', `Attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts}`);
        }
        else {
            vscode.window.showErrorMessage('LTP: Max reconnection attempts reached');
            this.statusBar.setState('error');
        }
    }
    onError(error) {
        console.error('WebSocket error:', error);
        vscode.window.showErrorMessage(`LTP WebSocket error: ${error.message}`);
    }
    send(message) {
        if (this.ws && this.ws.readyState === ws_1.default.OPEN) {
            this.ws.send(JSON.stringify(message));
        }
    }
    async stop() {
        if (this.heartbeatInterval) {
            clearInterval(this.heartbeatInterval);
        }
        if (this.ws) {
            this.ws.close();
        }
        this.statusBar.setState('stopped');
        vscode.window.showInformationMessage('LTP: Tunnel stopped');
    }
    getPublicUrl() {
        return this.publicUrl;
    }
}
exports.LTPBridge = LTPBridge;
//# sourceMappingURL=bridge.js.map