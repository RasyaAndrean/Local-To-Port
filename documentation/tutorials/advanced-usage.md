# Advanced Usage Tutorial

Learn advanced techniques and configurations for the LTP Bridge extension.

## Overview

This tutorial covers:
1. Custom relay server setup
2. Advanced configuration options
3. Working with multiple tunnels
4. Performance optimization
5. Security best practices

## Prerequisites

- Basic knowledge of LTP Bridge fundamentals
- Understanding of WebSocket protocols
- Familiarity with VSCode settings
- Network configuration knowledge

## Setting Up a Custom Relay Server

For enhanced privacy or corporate use, you can host your own relay server.

### Option 1: Self-Hosted Server

1. Clone the relay server repository:
```bash
git clone https://github.com/your-organization/ltp-relay-server.git
cd ltp-relay-server
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
# .env file
PORT=8080
REDIS_URL=redis://localhost:6379
MAX_CONNECTIONS=100
```

4. Start the relay server:
```bash
npm start
```

5. Configure LTP Bridge to use your custom server:
```json
{
  "ltp.relayServer": "wss://your-domain.com/tunnel"
}
```

### Option 2: Docker Deployment

1. Create a `docker-compose.yml`:
```yaml
version: '3.8'
services:
  relay:
    build: .
    ports:
      - "8080:8080"
    environment:
      - REDIS_URL=redis://redis:6379
      - MAX_CONNECTIONS=100
    depends_on:
      - redis
  
  redis:
    image: redis:alpine
    volumes:
      - redis_data:/data

volumes:
  redis_data:
```

2. Build and run:
```bash
docker-compose up -d
```

## Advanced Configuration Techniques

### Workspace-Specific Configuration

Create project-specific configurations in `.vscode/settings.json`:

```json
{
  "ltp.localPort": 8080,
  "ltp.autoStart": true,
  "ltp.requestedSubdomain": "my-awesome-project"
}
```

### Multi-Environment Setup

For different environments, create separate configuration files:

**Development** (`.vscode/dev.settings.json`):
```json
{
  "ltp.localPort": 3000,
  "ltp.requestedSubdomain": "dev-myproject"
}
```

**Staging** (`.vscode/staging.settings.json`):
```json
{
  "ltp.localPort": 4000,
  "ltp.requestedSubdomain": "staging-myproject"
}
```

### Conditional Configuration

Use VSCode's `resource` and `machine` scoped settings:

```json
{
  "[javascript]": {
    "ltp.localPort": 3000
  },
  "[python]": {
    "ltp.localPort": 5000
  }
}
```

## Working with Multiple Tunnels

### Managing Multiple Projects

1. Use different ports for different services:
   - Frontend: `http://frontend.your-url.ltp.dev` (port 3000)
   - Backend API: `http://backend.your-url.ltp.dev` (port 8000)
   - Database Admin: `http://admin.your-url.ltp.dev` (port 8080)

2. Configure different workspace settings for each service

### Tunnel Scripts

Create automation scripts to manage multiple tunnels:

**start-tunnels.sh**:
```bash
#!/bin/bash
echo "Starting multiple tunnels..."

# Start frontend tunnel in background
code --command ltp.startTunnel &
sleep 2

# Start backend tunnel in background  
FRONTEND_PORT=3000 BACKEND_PORT=8000 code --command ltp.startTunnel &

echo "Tunnels started successfully!"
```

## Performance Optimization

### Optimizing for Speed

1. **Reduce payload sizes**:
   - Compress responses before sending
   - Minimize unnecessary data in responses
   - Use efficient serialization formats

2. **Connection pooling**:
   - Maintain persistent connections where possible
   - Implement proper connection cleanup
   - Monitor connection counts

3. **Caching strategies**:
   - Implement response caching for static content
   - Use CDN for static assets
   - Cache frequently accessed data

### Monitoring Performance

Track tunnel performance with custom metrics:

```javascript
// Performance monitoring example
class TunnelMetrics {
  constructor() {
    this.connectionCount = 0;
    this.totalRequests = 0;
    this.avgResponseTime = 0;
  }

  recordResponseTime(timeMs) {
    this.totalRequests++;
    this.avgResponseTime = ((this.avgResponseTime * (this.totalRequests - 1)) + timeMs) / this.totalRequests;
  }

  getStats() {
    return {
      connections: this.connectionCount,
      requests: this.totalRequests,
      avgResponseTime: this.avgResponseTime
    };
  }
}
```

## Security Best Practices

### Securing Your Tunnels

1. **Use strong authentication**:
   - Implement additional authentication layers if needed
   - Use API keys for sensitive endpoints
   - Implement IP whitelisting where appropriate

2. **Data protection**:
   - Never expose sensitive environment variables
   - Use HTTPS for all connections
   - Sanitize data before logging

3. **Access control**:
   - Implement rate limiting
   - Use tokens for sensitive operations
   - Regularly rotate credentials

### Firewall Configuration

Configure your firewall to allow LTP Bridge connections:

```bash
# Allow WebSocket connections (Linux with UFW)
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw allow out 443/tcp
```

## Troubleshooting Advanced Issues

### Debugging Connection Problems

1. **Enable verbose logging**:
   - Open the Output panel in VSCode
   - Select "LTP Bridge" from the dropdown
   - Monitor connection events

2. **Network diagnostics**:
```bash
# Test WebSocket connectivity
wscat -c wss://relay.ltp.dev/tunnel

# Check DNS resolution
nslookup relay.ltp.dev

# Trace route to relay server
traceroute relay.ltp.dev
```

### Performance Issues

1. **High latency troubleshooting**:
   - Check your internet connection speed
   - Verify relay server location
   - Monitor network congestion

2. **Connection drops**:
   - Check firewall settings
   - Verify relay server stability
   - Monitor system resources

## Integration with CI/CD

### Automated Testing

Integrate tunnel creation in your testing pipeline:

```yaml
# .github/workflows/integration-test.yml
name: Integration Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '16'
      - name: Install dependencies
        run: npm install
      - name: Start local server
        run: npm start &
      - name: Create tunnel and run tests
        run: |
          # Create tunnel script
          sleep 5  # Wait for server to start
          npm test
```

## Advanced Commands and Shortcuts

### Custom Key Bindings

Add custom key bindings for LTP commands in `keybindings.json`:

```json
[
  {
    "key": "ctrl+shift+t",
    "command": "ltp.startTunnel",
    "when": "editorTextFocus"
  },
  {
    "key": "ctrl+shift+y",
    "command": "ltp.stopTunnel",
    "when": "editorTextFocus"
  },
  {
    "key": "ctrl+shift+u",
    "command": "ltp.copyUrl",
    "when": "editorTextFocus"
  }
]
```

## Summary

In this advanced tutorial, you learned:
- How to set up custom relay servers
- Advanced configuration techniques
- Multi-tunnel management strategies
- Performance optimization methods
- Security best practices
- Troubleshooting advanced issues
- CI/CD integration possibilities
- Custom key binding configurations

These advanced techniques will help you make the most of LTP Bridge for complex development workflows and enterprise scenarios.