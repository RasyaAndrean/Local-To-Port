# Extension Commands API

Complete reference for all VSCode commands provided by the LTP Bridge extension.

## Command Overview

The LTP Bridge extension registers several commands in the VSCode command registry that can be used programmatically or via the Command Palette.

## Available Commands

### `ltp.startTunnel`

Initiates a new tunnel connection to the relay server.

**Signature**: `void`

**Description**: 
- Connects to the configured relay server
- Registers the local port with the relay
- Updates the status bar with the public URL
- Begins forwarding HTTP requests

**Usage**:
```javascript
// Via Command Palette
await vscode.commands.executeCommand('ltp.startTunnel');

// Programmatic usage
const port = 3000;
// Note: Port is determined by configuration, not parameter
await vscode.commands.executeCommand('ltp.startTunnel');
```

**Configuration Dependency**:
- Uses `ltp.localPort` configuration setting
- Respects `ltp.requestedSubdomain` if specified
- Connects to `ltp.relayServer` endpoint

### `ltp.stopTunnel`

Gracefully terminates the current tunnel connection.

**Signature**: `void`

**Description**:
- Disconnects from the relay server
- Cleans up WebSocket connection
- Updates status bar to stopped state
- Cancels any ongoing reconnection attempts

**Usage**:
```javascript
// Via Command Palette
await vscode.commands.executeCommand('ltp.stopTunnel');

// Programmatic usage
await vscode.commands.executeCommand('ltp.stopTunnel');
```

**Behavior**:
- Stops heartbeat pings
- Closes WebSocket connection
- Resets internal state
- Preserves configuration for next start

### `ltp.copyUrl`

Copies the current public tunnel URL to the clipboard.

**Signature**: `Promise<void>`

**Description**:
- Retrieves the active public URL
- Copies to system clipboard
- Shows confirmation notification
- Does nothing if tunnel is not active

**Usage**:
```javascript
// Via Command Palette
await vscode.commands.executeCommand('ltp.copyUrl');

// Programmatic usage
await vscode.commands.executeCommand('ltp.copyUrl');
```

**Return Value**:
- Resolves when URL is copied
- Shows error notification if tunnel is not active

### `ltp.changePort`

Opens UI to change the local port configuration.

**Signature**: `Promise<void>`

**Description**:
- Shows input box with current port value
- Validates input for valid port range (1-65535)
- Updates global configuration
- Shows notification of change

**Usage**:
```javascript
// Via Command Palette
await vscode.commands.executeCommand('ltp.changePort');

// Programmatic usage
await vscode.commands.executeCommand('ltp.changePort');
```

**Validation**:
- Ensures port is numeric
- Checks range (1-65535)
- Provides validation feedback

### `ltp.openDashboard`

Opens the LTP Bridge dashboard webview.

**Signature**: `void`

**Description**:
- Creates or reveals dashboard webview panel
- Displays tunnel status and statistics
- Allows interactive tunnel control
- Provides recent request history

**Usage**:
```javascript
// Via Command Palette
await vscode.commands.executeCommand('ltp.openDashboard');

// Programmatic usage
await vscode.commands.executeCommand('ltp.openDashboard');
```

**Behavior**:
- Reuses existing panel if open
- Creates new panel if not present
- Initializes with current tunnel state

## Internal Commands

### `ltp.authenticate`

Handles device authentication (internal use).

**Signature**: `Promise<string>`

**Description**:
- Generates or retrieves device token
- Communicates with authentication service
- Returns token for relay server connection

**Note**: This command is used internally and should not be called directly.

### `ltp.updateStatus`

Updates the status bar item programmatically (internal use).

**Signature**: `(status: TunnelState, detail?: string) => void`

**Parameters**:
- `status`: The tunnel state to display
- `detail`: Additional information to show

**Note**: This command is used internally and should not be called directly.

## Command Context

### Context Keys

The extension contributes several context keys that can be used in keybindings and menu contributions:

#### `ltp.tunnelActive`
- **Type**: Boolean
- **Value**: `true` when tunnel is active, `false` otherwise
- **Usage**: Enable/disable UI elements based on tunnel state

```json
{
  "key": "ctrl+shift+c",
  "command": "ltp.copyUrl",
  "when": "ltp.tunnelActive"
}
```

#### `ltp.tunnelConnecting`
- **Type**: Boolean
- **Value**: `true` when tunnel is connecting, `false` otherwise

#### `ltp.tunnelError`
- **Type**: Boolean
- **Value**: `true` when tunnel has encountered an error, `false` otherwise

## Command Contributions

### Command Palette Registration

All public commands are registered in the Command Palette:

```json
"contributes": {
  "commands": [
    {
      "command": "ltp.startTunnel",
      "title": "LTP: Start Tunnel",
      "icon": "$(globe)"
    },
    {
      "command": "ltp.stopTunnel", 
      "title": "LTP: Stop Tunnel",
      "icon": "$(debug-stop)"
    },
    {
      "command": "ltp.copyUrl",
      "title": "LTP: Copy Public URL"
    },
    {
      "command": "ltp.openDashboard",
      "title": "LTP: Open Dashboard"
    },
    {
      "command": "ltp.changePort",
      "title": "LTP: Change Local Port"
    }
  ]
}
```

### Menu Contributions

Commands are also available in context menus:

```json
"menus": {
  "commandPalette": [
    {
      "command": "ltp.startTunnel",
      "when": "workspaceFolder"
    }
  ],
  "statusBar/remoteIndicator": [
    {
      "command": "ltp.openDashboard",
      "group": "navigation"
    }
  ]
}
```

## Error Handling

### Common Error Scenarios

#### Tunnel Already Active
- **Command**: `ltp.startTunnel`
- **Behavior**: Shows warning notification
- **Resolution**: Stop current tunnel first

#### Local Server Unreachable
- **Command**: `ltp.startTunnel`
- **Behavior**: Shows error notification
- **Resolution**: Verify local server is running on configured port

#### Network Connectivity Issues
- **Command**: All commands
- **Behavior**: Shows connection error
- **Resolution**: Check internet connection and firewall settings

#### Invalid Configuration
- **Command**: `ltp.startTunnel`
- **Behavior**: Shows configuration error
- **Resolution**: Verify settings in VSCode configuration

## Programmatic Usage Patterns

### Checking Tunnel Status Before Action

```javascript
// Check if tunnel is active before copying URL
const checkAndCopyUrl = async () => {
  // This would typically be checked via extension API
  // Since direct status checking isn't exposed, we rely on error handling
  try {
    await vscode.commands.executeCommand('ltp.copyUrl');
  } catch (error) {
    vscode.window.showWarningMessage('Tunnel is not active');
  }
};
```

### Sequencing Commands

```javascript
// Stop tunnel, change port, restart
const restartWithNewPort = async (newPort) => {
  await vscode.commands.executeCommand('ltp.stopTunnel');
  
  // Update configuration
  await vscode.workspace.getConfiguration('ltp')
    .update('localPort', newPort, vscode.ConfigurationTarget.Global);
  
  // Wait briefly for configuration to settle
  await new Promise(resolve => setTimeout(resolve, 500));
  
  await vscode.commands.executeCommand('ltp.startTunnel');
};
```

### Event-Based Command Execution

```javascript
// Execute command when workspace is ready
vscode.workspace.onDidChangeConfiguration(event => {
  if (event.affectsConfiguration('ltp')) {
    // Configuration changed, might want to restart tunnel
  }
});
```

## Best Practices

### Command Usage
- Always handle promise rejections when calling commands programmatically
- Check tunnel status before attempting operations that require an active tunnel
- Provide user feedback when commands are executed programmatically
- Respect user configuration preferences

### Error Handling
- Implement graceful fallbacks for command failures
- Provide clear error messages to users
- Log errors for debugging purposes
- Consider automatic retry mechanisms for transient failures