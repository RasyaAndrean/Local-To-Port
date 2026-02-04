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
exports.WebViewManager = void 0;
const vscode = __importStar(require("vscode"));
class WebViewManager {
    constructor(context) {
        this.context = context;
    }
    showWebView() {
        if (this.panel) {
            this.panel.reveal();
            return;
        }
        this.panel = vscode.window.createWebviewPanel('ltpDashboard', 'LTP Bridge Dashboard', vscode.ViewColumn.One, {
            enableScripts: true,
            retainContextWhenHidden: true
        });
        this.panel.webview.html = this.getWebviewContent();
        this.panel.onDidDispose(() => {
            this.panel = undefined;
        });
    }
    getWebviewContent() {
        return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>LTP Bridge Dashboard</title>
        <style>
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
            padding: 20px;
            margin: 0;
          }
          
          .container {
            max-width: 800px;
            margin: 0 auto;
          }
          
          .status-card {
            border: 1px solid #ddd;
            border-radius: 8px;
            padding: 20px;
            margin-bottom: 20px;
            background-color: #f9f9f9;
          }
          
          .tunnel-url {
            font-family: monospace;
            background-color: #fff;
            padding: 10px;
            border-radius: 4px;
            border: 1px solid #eee;
            word-break: break-all;
          }
          
          button {
            background-color: #007acc;
            color: white;
            border: none;
            padding: 8px 16px;
            border-radius: 4px;
            cursor: pointer;
            margin-right: 10px;
            margin-bottom: 10px;
          }
          
          button:hover {
            background-color: #005a9e;
          }
          
          button:disabled {
            background-color: #cccccc;
            cursor: not-allowed;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>LTP Bridge Dashboard</h1>
          
          <div class="status-card">
            <h2>Tunnel Status</h2>
            <p>Status: <span id="status">Stopped</span></p>
            <p>Public URL: <span id="tunnel-url" class="tunnel-url">Not Active</span></p>
            <p>Local Port: <span id="local-port">3000</span></p>
            
            <button id="start-btn">Start Tunnel</button>
            <button id="stop-btn" disabled>Stop Tunnel</button>
            <button id="copy-btn" disabled>Copy URL</button>
          </div>
          
          <div class="status-card">
            <h2>Recent Requests</h2>
            <p>No requests received yet.</p>
          </div>
        </div>
        
        <script>
          const vscode = acquireVsCodeApi();
          
          document.getElementById('start-btn').addEventListener('click', () => {
            vscode.postMessage({ command: 'startTunnel' });
          });
          
          document.getElementById('stop-btn').addEventListener('click', () => {
            vscode.postMessage({ command: 'stopTunnel' });
          });
          
          document.getElementById('copy-btn').addEventListener('click', () => {
            vscode.postMessage({ command: 'copyUrl' });
          });
          
          window.addEventListener('message', event => {
            const message = event.data;
            
            switch(message.command) {
              case 'updateStatus':
                document.getElementById('status').textContent = message.status;
                
                const startBtn = document.getElementById('start-btn');
                const stopBtn = document.getElementById('stop-btn');
                const copyBtn = document.getElementById('copy-btn');
                
                if (message.status === 'active') {
                  startBtn.disabled = true;
                  stopBtn.disabled = false;
                  copyBtn.disabled = false;
                  
                  document.getElementById('tunnel-url').textContent = message.url || 'Not Available';
                } else {
                  startBtn.disabled = false;
                  stopBtn.disabled = true;
                  copyBtn.disabled = true;
                  
                  document.getElementById('tunnel-url').textContent = 'Not Active';
                }
                
                document.getElementById('local-port').textContent = message.port || '3000';
                break;
            }
          });
        </script>
      </body>
      </html>
    `;
    }
}
exports.WebViewManager = WebViewManager;
//# sourceMappingURL=webview.js.map