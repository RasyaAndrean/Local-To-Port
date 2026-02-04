# Extension Architecture

Deep dive into the LTP Bridge extension architecture, components, and internal workings.

## Architecture Overview

The LTP Bridge extension follows a modular architecture with clear separation of concerns:

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   VSCode UI   │◄──►│ Extension Host  │◄──►│  Relay Server   │
│               │    │                 │    │                 │
│ - Status Bar  │    │ - Extension.ts  │    │ - WebSocket     │
│ - Commands    │    │ - WebViews      │    │ - Session Mgmt  │
│ - Notifications│    │ - Event Loop    │    │ - Request Queue │
└─────────────────┘    └──────────────────┘    └─────────────────┘
                              │
                    ┌──────────────────┐
                    │  Core Modules    │
                    │                  │
                    │ - Bridge.ts      │
                    │ - Auth.ts        │
                    │ - Utils/         │
                    │ - UI/            │
                    │ - Types/         │
                    └──────────────────┘
```

## Core Components

### 1. Extension Entry Point (`extension.ts`)

**Role**: Initializes and manages the extension lifecycle

**Responsibilities**:
- Initialize all core modules
- Register VSCode commands
- Set up event subscriptions
- Handle extension activation/deactivation
- Manage extension context

**Key Functions**:
- `activate(context)`: Called when extension activates
- `deactivate()`: Called when extension deactivates
- Command registration and disposal management

**Initialization Flow**:
1. Create AuthManager instance
2. Create StatusBarManager instance  
3. Create LTPBridge instance
4. Register all commands
5. Handle auto-start configuration
6. Show status bar

### 2. Tunnel Management (`bridge.ts`)

**Role**: Core tunneling functionality and WebSocket communication

**Responsibilities**:
- Establish WebSocket connection to relay server
- Handle LTP protocol message exchange
- Forward HTTP requests to local server
- Manage connection lifecycle
- Handle reconnection logic

**Key Classes**:
- `LTPBridge`: Main tunnel management class

**Core Methods**:
- `start(port)`: Initiate tunnel connection
- `connect()`: Establish WebSocket connection
- `onConnected()`: Handle connection establishment
- `onMessage(data)`: Process incoming messages
- `handleHttpRequest(request)`: Forward requests to local server
- `proxyToLocalhost(request)`: Make HTTP request to local server
- `onDisconnected()`: Handle disconnection
- `stop()`: Terminate tunnel connection

### 3. Authentication (`auth.ts`)

**Role**: Device token management and authentication

**Responsibilities**:
- Generate and store device tokens
- Handle token persistence
- Provide authentication tokens for relay connection
- Token refresh management

**Key Classes**:
- `AuthManager`: Device token management

**Core Methods**:
- `getDeviceToken()`: Retrieve or generate device token
- `registerNewDevice()`: Create new device token
- `clearToken()`: Remove stored token

### 4. UI Components (`ui/` directory)

#### Status Bar (`ui/statusBar.ts`)
**Role**: Status indicator in VSCode status bar

**Responsibilities**:
- Display tunnel status
- Provide visual feedback
- Handle user interactions
- Update status based on tunnel state

**Key Classes**:
- `StatusBarManager`: Status bar management

**States**:
- `stopped`: Tunnel is not active
- `connecting`: Establishing connection
- `active`: Tunnel is operational
- `reconnecting`: Attempting reconnection
- `disconnected`: Connection lost
- `error`: Error condition

#### Commands (`ui/commands.ts`)
**Role**: Command registration and execution

**Responsibilities**:
- Register VSCode commands
- Handle command execution
- Coordinate with other modules
- Provide command feedback

#### WebViews (`ui/webview.ts`)
**Role**: Dashboard and configuration UI

**Responsibilities**:
- Create webview panels
- Manage webview lifecycle
- Handle webview messaging
- Provide rich UI experience

### 5. Utilities (`utils/` directory)

#### Configuration (`utils/config.ts`)
**Role**: Configuration management

**Responsibilities**:
- Access VSCode configuration
- Provide configuration values
- Handle configuration updates

#### Logging (`utils/logger.ts`)
**Role**: Extension logging and diagnostics

**Responsibilities**:
- Create output channels
- Log information, warnings, errors
- Provide debug information
- Support diagnostic workflows

#### Network (`utils/network.ts`)
**Role**: Network-related utilities

**Responsibilities**:
- Port availability checking
- Local server connectivity testing
- HTTP/HTTPS request utilities
- Network diagnostics

## Data Flow

### Tunnel Creation Flow
```
1. User executes "LTP: Start Tunnel"
2. Extension.ts receives command
3. Bridge.start(port) is called
4. Bridge.connect() establishes WebSocket
5. Register message is sent to relay
6. Relay responds with registered message
7. Bridge updates public URL
8. Status bar reflects active status
```

### Request Forwarding Flow
```
1. External client makes request to public URL
2. Relay server receives request
3. Relay sends HTTPRequestMessage via WebSocket
4. Bridge receives message in onMessage()
5. handleHttpRequest() is called
6. proxyToLocalhost() forwards to local server
7. Local server responds
8. Bridge sends HTTPResponseMessage to relay
9. Relay forwards response to external client
```

### Heartbeat Flow
```
1. Bridge starts heartbeatInterval
2. Every 30 seconds, ping message is sent
3. Relay responds with pong message
4. Connection remains alive
5. If ping fails, disconnection is detected
6. Reconnection logic is triggered
```

## Protocol Implementation

### Message Types
The extension implements the LTP Protocol with these message types:

#### Registration Messages
- `RegisterMessage`: Sent by client to register tunnel
- `RegisteredMessage`: Sent by relay to confirm registration

#### HTTP Messages  
- `HTTPRequestMessage`: Forwarded HTTP requests from relay
- `HTTPResponseMessage`: Responses from local server to relay

#### Heartbeat Messages
- `PingMessage`: Client heartbeat to relay
- `PongMessage`: Relay acknowledgment

#### Error Messages
- `ErrorMessage`: Error notifications

### Protocol Flow
```
Client → Relay: RegisterMessage (with device token, port, subdomain)
Relay → Client: RegisteredMessage (with public URL)
Client ↔ Relay: Ping/Pong heartbeat messages
Relay → Client: HTTPRequestMessage (external requests)
Client → Relay: HTTPResponseMessage (responses from local server)
```

## Error Handling Strategy

### Connection Errors
- Network connectivity issues
- Relay server unavailability
- Authentication failures
- Handled with reconnection logic

### Local Server Errors
- Server not running
- Port unavailable
- Connection refused
- Reported to user with guidance

### Protocol Errors
- Invalid message formats
- Unexpected message types
- Protocol version mismatches
- Logged and reported appropriately

## State Management

### Tunnel States
- **Stopped**: No active tunnel
- **Connecting**: Establishing connection
- **Active**: Operational tunnel
- **Reconnecting**: Attempting to reconnect
- **Disconnected**: Connection lost
- **Error**: Error condition

### State Transitions
```
Stopped → Connecting → Active ↔ Reconnecting
     ↕         ↕         ↕         ↕
  Error ← Disconnected ←→ Error ←→ Error
```

## Security Considerations

### Data Encryption
- WebSocket connections use WSS (TLS)
- Device tokens stored securely
- No sensitive data logged

### Authentication
- Per-device token system
- Secure token storage
- Token refresh mechanisms

### Data Privacy
- Request/response bodies not stored
- Minimal logging of sensitive data
- Secure connection handling

## Performance Characteristics

### Resource Usage
- Low memory footprint during idle
- Minimal CPU usage during normal operation
- Efficient WebSocket connection management

### Scalability
- Single tunnel per extension instance
- Efficient connection pooling
- Optimized message handling

### Network Efficiency
- Minimal protocol overhead
- Efficient request forwarding
- Optimized heartbeat intervals

## Extension Lifecycle

### Activation
- Triggered by `onStartupFinished` event
- All modules initialized
- Commands registered
- Auto-start handled if configured

### Deactivation
- Tunnel stopped if active
- All connections closed
- Resources cleaned up
- Status bar disposed

## Testing Architecture

### Unit Testing
- Isolated module testing
- Mock implementations
- Protocol message validation
- Configuration handling tests

### Integration Testing
- End-to-end tunnel flow
- WebSocket communication
- HTTP request forwarding
- Error scenario testing

## Extensibility Points

### Adding New Commands
1. Define command in package.json
2. Register in extension.ts
3. Implement in appropriate module
4. Add UI if needed

### Extending Protocol
1. Define new message type
2. Update protocol.ts
3. Handle in bridge.ts
4. Implement relay server support

### Adding UI Elements
1. Create new UI component
2. Register in extension.ts
3. Add command to access it
4. Implement messaging if needed

## Development Patterns

### Module Design
- Single responsibility principle
- Clear interfaces
- Minimal dependencies
- Consistent error handling

### Asynchronous Operations
- Proper promise handling
- Error propagation
- User feedback
- Cancellation support

### VSCode API Usage
- Proper resource disposal
- Context management
- Event subscription handling
- State preservation