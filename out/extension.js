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
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const bridge_1 = require("./bridge");
const statusBar_1 = require("./ui/statusBar");
const auth_1 = require("./auth");
let bridge;
let statusBar;
async function activate(context) {
    console.log('LTP Bridge extension activated');
    // Initialize managers
    const auth = new auth_1.AuthManager(context.globalState);
    statusBar = new statusBar_1.StatusBarManager();
    bridge = new bridge_1.LTPBridge(auth, statusBar, context);
    // Register commands
    context.subscriptions.push(vscode.commands.registerCommand('ltp.startTunnel', async () => {
        const port = vscode.workspace.getConfiguration('ltp').get('localPort', 3000);
        await bridge?.start(port);
    }), vscode.commands.registerCommand('ltp.stopTunnel', async () => {
        await bridge?.stop();
    }), vscode.commands.registerCommand('ltp.copyUrl', async () => {
        const url = bridge?.getPublicUrl();
        if (url) {
            await vscode.env.clipboard.writeText(url);
            vscode.window.showInformationMessage(`Copied: ${url}`);
        }
    }), vscode.commands.registerCommand('ltp.openDashboard', () => {
        // Open webview dashboard
    }), vscode.commands.registerCommand('ltp.changePort', async () => {
        const currentPort = vscode.workspace.getConfiguration('ltp').get('localPort', 3000);
        const port = await vscode.window.showInputBox({
            prompt: 'Enter local port to tunnel',
            value: currentPort.toString(),
            validateInput: (value) => {
                const port = parseInt(value);
                if (isNaN(port) || port < 1 || port > 65535) {
                    return 'Please enter a valid port number (1-65535)';
                }
                return null;
            }
        });
        if (port) {
            const portNum = parseInt(port);
            await vscode.workspace.getConfiguration('ltp').update('localPort', portNum, vscode.ConfigurationTarget.Global);
            vscode.window.showInformationMessage(`Local port set to ${portNum}. Restart tunnel to apply.`);
        }
    }));
    // Auto-start if configured
    const autoStart = vscode.workspace.getConfiguration('ltp').get('autoStart', false);
    if (autoStart) {
        const port = vscode.workspace.getConfiguration('ltp').get('localPort', 3000);
        await bridge.start(port);
    }
    statusBar.show();
}
function deactivate() {
    bridge?.stop();
    statusBar.dispose();
}
//# sourceMappingURL=extension.js.map