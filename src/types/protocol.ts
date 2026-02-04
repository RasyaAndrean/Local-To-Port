export interface LTPMessage {
  type: string;
  version?: string;
}

export interface RegisterMessage extends LTPMessage {
  type: 'register';
  version: '1.0';
  deviceToken: string;
  localPort: number;
  requestedSubdomain?: string;
}

export interface RegisteredMessage extends LTPMessage {
  type: 'registered';
  subdomain: string;
  publicUrl: string;
  expiresAt: number;
}

export interface HTTPRequestMessage extends LTPMessage {
  type: 'http_request';
  id: string;
  method: string;
  path: string;
  headers: Record<string, string>;
  body?: string;
}

export interface HTTPResponseMessage extends LTPMessage {
  type: 'http_response';
  id: string;
  status: number;
  headers: Record<string, string | string[]>;
  body: string;
}

export interface PingMessage extends LTPMessage {
  type: 'ping';
  timestamp: number;
}

export interface PongMessage extends LTPMessage {
  type: 'pong';
  timestamp: number;
}

export interface ErrorMessage extends LTPMessage {
  type: 'error';
  code: string;
  message: string;
  retryAfter?: number;
}