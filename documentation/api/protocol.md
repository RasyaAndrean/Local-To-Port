# LTP Protocol API Reference

Detailed specifications for the LTP (Local-to-Public) Bridge Protocol used by the extension.

## Protocol Overview

The LTP Protocol is a WebSocket-based communication protocol that enables secure tunneling between a local server and public internet endpoints.

### Base Connection

- **Transport**: WebSocket (WSS for encrypted connections)
- **Default Endpoint**: `wss://relay.ltp.dev/tunnel`
- **Protocol Version**: 1.0

### Authentication

Authentication is performed using device tokens that are securely stored and managed by the extension:

- **Header**: `Authorization: Bearer {device_token}`
- **Token Type**: JWT-based device identifier
- **Storage**: VSCode global state (encrypted)

## Message Types

All protocol messages follow a base structure:

```typescript
interface LTPMessage {
  type: string;
  version?: string;
}
```

### Registration Messages

#### Register Message (`register`)

Used by the client to register a new tunnel with the relay server.

```typescript
interface RegisterMessage extends LTPMessage {
  type: 'register';
  version: '1.0';
  deviceToken: string;
  localPort: number;
  requestedSubdomain?: string;
}
```

**Client → Server**

#### Registered Message (`registered`)

Response from the server confirming tunnel registration.

```typescript
interface RegisteredMessage extends LTPMessage {
  type: 'registered';
  subdomain: string;
  publicUrl: string;
  expiresAt: number;
}
```

**Server → Client**

### HTTP Messages

#### HTTP Request (`http_request`)

Forwarded HTTP request from the public endpoint to the local server.

```typescript
interface HTTPRequestMessage extends LTPMessage {
  type: 'http_request';
  id: string;
  method: string;
  path: string;
  headers: Record<string, string>;
  body?: string;
}
```

**Server → Client**

#### HTTP Response (`http_response`)

Response from the local server back to the public endpoint.

```typescript
interface HTTPResponseMessage extends LTPMessage {
  type: 'http_response';
  id: string;
  status: number;
  headers: Record<string, string | string[]>;
  body: string;
}
```

**Client → Server**

### Heartbeat Messages

#### Ping Message (`ping`)

Heartbeat message to maintain connection.

```typescript
interface PingMessage extends LTPMessage {
  type: 'ping';
  timestamp: number;
}
```

**Client → Server**

#### Pong Message (`pong`)

Acknowledgment of heartbeat.

```typescript
interface PongMessage extends LTPMessage {
  type: 'pong';
  timestamp: number;
}
```

**Server → Client**

### Error Messages

#### Error Message (`error`)

Error notification from either party.

```typescript
interface ErrorMessage extends LTPMessage {
  type: 'error';
  code: string;
  message: string;
  retryAfter?: number;
}
```

## Connection Lifecycle

### 1. Connection Establishment

1. Client connects to relay server via WebSocket
2. Client sends authentication header with device token
3. Server validates token and establishes connection

### 2. Tunnel Registration

1. Client sends `register` message with local port and requested subdomain
2. Server assigns public URL and responds with `registered` message
3. Client updates UI with public URL

### 3. Request Forwarding

1. External client makes request to public URL
2. Relay server wraps request in `http_request` message
3. Message sent to client via WebSocket
4. Client forwards request to local server
5. Client receives response from local server
6. Client sends `http_response` message to relay server
7. Relay server forwards response to external client

### 4. Heartbeat Maintenance

1. Client sends `ping` message every 30 seconds
2. Server responds with `pong` message
3. Connection maintained as long as heartbeats continue

### 5. Disconnection

1. Either party can close the WebSocket connection
2. Server cleans up tunnel resources
3. Client updates UI to disconnected state
4. Automatic reconnection attempts with exponential backoff

## Security Considerations

- All WebSocket connections must use WSS (encrypted)
- Device tokens must be securely stored and transmitted
- Request/response bodies are forwarded without inspection
- Client must validate local server connectivity before registering tunnel
- Rate limiting may be applied by relay server

## Error Handling

Common error codes:

- `CONNECTION_REFUSED` - Unable to connect to local server
- `INVALID_TOKEN` - Authentication token is invalid or expired
- `SUBDOMAIN_TAKEN` - Requested subdomain is already in use
- `RATE_LIMITED` - Too many requests from client
- `TUNNEL_LIMIT_EXCEEDED` - Maximum concurrent tunnels reached