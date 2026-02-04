# Configuration Guide

Learn how to configure the LTP Bridge extension for your specific needs.

## Settings Overview

The LTP Bridge extension offers several configuration options that can be set globally or per-workspace.

### Accessing Settings

You can configure the extension in multiple ways:

1. **Global Settings**:
   - Open VSCode Settings (`Ctrl+,` or `Cmd+,`)
   - Search for "LTP Bridge"
   - Modify settings globally

2. **Workspace Settings**:
   - Create `.vscode/settings.json` in your project root
   - Add LTP configuration options

3. **Command Palette**:
   - Use `LTP: Change Local Port` command

## Configuration Options

### Local Port (`ltp.localPort`)

- **Type**: Number
- **Default**: 3000
- **Description**: The local server port to tunnel

```json
{
  "ltp.localPort": 8080
}
```

### Auto-Start (`ltp.autoStart`)

- **Type**: Boolean
- **Default**: false
- **Description**: Automatically start tunnel when workspace opens

```json
{
  "ltp.autoStart": true
}
```

### Relay Server (`ltp.relayServer`)

- **Type**: String
- **Default**: "wss://relay.ltp.dev/tunnel"
- **Description**: WebSocket URL for the relay server (for self-hosting)

```json
{
  "ltp.relayServer": "wss://your-custom-relay.com/tunnel"
}
```

### Requested Subdomain (`ltp.requestedSubdomain`)

- **Type**: String
- **Default**: ""
- **Description**: Preferred subdomain (random if empty)

```json
{
  "ltp.requestedSubdomain": "myproject"
}
```

## Workspace Configuration

To configure settings for a specific project, create a `.vscode/settings.json` file in your project root:

```json
{
  "ltp.localPort": 8080,
  "ltp.autoStart": true,
  "ltp.requestedSubdomain": "my-awesome-project"
}
```

## Advanced Configuration

### Custom Relay Server

For enhanced privacy or corporate use, you can host your own relay server:

1. Deploy your own relay server
2. Update the relay server URL:
```json
{
  "ltp.relayServer": "wss://your-company.ltp.internal/tunnel"
}
```

### Port-Specific Configuration

Different projects may require different ports:

```json
// Frontend project
{
  "ltp.localPort": 3000
}

// Backend API project
{
  "ltp.localPort": 8000
}

// Mobile app backend
{
  "ltp.localPort": 5000
}
```

## Best Practices

1. **Use workspace settings** for project-specific configurations
2. **Test configurations** before deploying to production
3. **Document custom relay servers** in your team's documentation
4. **Use descriptive subdomain names** for easier identification
5. **Monitor port availability** to avoid conflicts