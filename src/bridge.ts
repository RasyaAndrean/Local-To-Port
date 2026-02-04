import WebSocket from 'ws';
import * as http from 'http';
import * as vscode from 'vscode';
import { AuthManager } from './auth';
import { StatusBarManager } from './ui/statusBar';
import { LTPMessage, HTTPRequestMessage, HTTPResponseMessage, RegisterMessage, RegisteredMessage, PingMessage, ErrorMessage } from './types/protocol';

export class LTPBridge {
  private ws?: WebSocket;
  private publicUrl?: string;
  private localPort: number = 3000;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private heartbeatInterval?: NodeJS.Timeout;
  private pendingRequests = new Map<string, (response: any) => void>();

  constructor(
    private auth: AuthManager,
    private statusBar: StatusBarManager,
    private context: vscode.ExtensionContext
  ) {}

  async start(port: number) {
    this.localPort = port;
    this.statusBar.setState('connecting');
    
    try {
      await this.connect();
    } catch (error) {
      vscode.window.showErrorMessage(`Failed to start tunnel: ${error}`);
      this.statusBar.setState('error');
    }
  }

  private async connect() {
    const relayUrl = vscode.workspace.getConfiguration('ltp').get<string>('relayServer', 'wss://relay.ltp.dev/tunnel');
    const token = await this.auth.getDeviceToken();

    const ws = new WebSocket(relayUrl, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    this.ws = ws;

    ws.on('open', () => this.onConnected());
    ws.on('message', (data: WebSocket.Data) => this.onMessage(data.toString()));
    ws.on('close', () => this.onDisconnected());
    ws.on('error', (error: Error) => this.onError(error));
  }

  private async onConnected() {
    console.log('WebSocket connected to relay');
    this.reconnectAttempts = 0;
    
    // Register tunnel
    const requestedSubdomain = vscode.workspace.getConfiguration('ltp').get<string>('requestedSubdomain', '');
    this.send({
      type: 'register',
      version: '1.0',
      deviceToken: await this.auth.getDeviceToken(),
      localPort: this.localPort,
      requestedSubdomain
    } as RegisterMessage);

    // Start heartbeat
    this.heartbeatInterval = setInterval(() => {
      this.send({ type: 'ping', timestamp: Date.now() } as PingMessage);
    }, 30000);
  }

  private async onMessage(data: string) {
    const message: LTPMessage = JSON.parse(data);

    switch (message.type) {
      case 'registered':
        const registeredMsg = message as RegisteredMessage;
        this.publicUrl = registeredMsg.publicUrl;
        this.statusBar.setState('active', this.publicUrl);
        vscode.window.showInformationMessage(`Tunnel active: ${this.publicUrl}`);
        break;

      case 'http_request':
        await this.handleHttpRequest(message as HTTPRequestMessage);
        break;

      case 'pong':
        // Heartbeat acknowledged
        break;

      case 'error':
        const errorMsg = message as ErrorMessage;
        vscode.window.showErrorMessage(`LTP Error: ${errorMsg.message}`);
        this.statusBar.setState('error');
        break;
    }
  }

  private async handleHttpRequest(request: HTTPRequestMessage) {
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
      } as HTTPResponseMessage);
    } catch (error) {
      // Send error response
      this.send({
        type: 'http_response',
        id: request.id,
        status: 502,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'Local server not responding' })
      } as HTTPResponseMessage);
    }
  }

  private proxyToLocalhost(request: HTTPRequestMessage): Promise<any> {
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

  private onDisconnected() {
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
    } else {
      vscode.window.showErrorMessage('LTP: Max reconnection attempts reached');
      this.statusBar.setState('error');
    }
  }

  private onError(error: Error) {
    console.error('WebSocket error:', error);
    vscode.window.showErrorMessage(`LTP WebSocket error: ${error.message}`);
  }

  private send(message: LTPMessage) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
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

  getPublicUrl(): string | undefined {
    return this.publicUrl;
  }
}