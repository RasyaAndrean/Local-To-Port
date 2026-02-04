# Troubleshooting Guide

Comprehensive guide to diagnosing and resolving common issues with LTP Bridge.

## Quick Fixes

### Tunnel Won't Start
**Symptoms**: Command executes but status remains unchanged or shows error

**Quick Solutions**:
1. Verify your local server is running: `curl http://localhost:[port]`
2. Check the port configuration matches your server
3. Restart VSCode to refresh extension state
4. Verify internet connectivity

### Connection Timeouts
**Symptoms**: Status shows connecting for extended periods

**Quick Solutions**:
1. Check firewall settings for WebSocket connections (port 443)
2. Verify relay server accessibility: `ping relay.ltp.dev`
3. Try different network connection
4. Disable VPN temporarily if applicable

### URL Not Accessible
**Symptoms**: Public URL returns error when accessed externally

**Quick Solutions**:
1. Confirm local server responds: `curl http://localhost:[port]`
2. Check server is bound to `127.0.0.1` or `0.0.0.0`
3. Verify no other applications are using the same port
4. Restart the tunnel connection

## Diagnostic Procedures

### 1. Connection Diagnosis

#### Check Local Server
```bash
# Verify server is responding locally
curl -v http://127.0.0.1:3000

# Check if port is in use
netstat -an | grep :3000
# or on macOS/Linux
lsof -i :3000
```

#### Check Network Connectivity
```bash
# Test WebSocket connectivity
wscat -c wss://relay.ltp.dev/tunnel

# Check DNS resolution
nslookup relay.ltp.dev

# Test general connectivity
ping relay.ltp.dev
```

#### Check Extension Logs
1. Open VSCode Output panel (`Ctrl+Shift+U`)
2. Select "LTP Bridge" from the dropdown
3. Review any error messages
4. Look for authentication or connection errors

### 2. Configuration Verification

#### Verify Settings
```json
// Check workspace settings (.vscode/settings.json)
{
  "ltp.localPort": 3000,
  "ltp.autoStart": false,
  "ltp.relayServer": "wss://relay.ltp.dev/tunnel",
  "ltp.requestedSubdomain": ""
}
```

#### Check Global Settings
1. Open VSCode Settings (`Ctrl+,`)
2. Search for "LTP Bridge"
3. Verify all settings are correct
4. Check for conflicting configurations

### 3. Authentication Issues

#### Device Token Problems
1. Clear device token if corrupted:
   - In VSCode, run a command that accesses the token
   - Or clear extension state if needed

2. Check authentication logs:
   - Look for "Unauthorized" or "Invalid token" messages
   - Verify token format is valid

#### Token Refresh Issues
- Tokens should refresh automatically
- If experiencing persistent auth issues, restart VSCode
- Check system clock synchronization (required for JWT validation)

## Common Issues and Solutions

### Issue: EADDRINUSE (Port Already in Use)
**Error Message**: "Address already in use" or similar

**Root Causes**:
- Another application is using the configured port
- Previous instance didn't shut down cleanly
- Port reservation by system services

**Solutions**:
1. Find processes using the port:
   ```bash
   # Linux/macOS
   lsof -i :3000
   
   # Windows
   netstat -ano | findstr :3000
   ```
2. Kill the conflicting process or choose a different port
3. Change LTP configuration to unused port
4. Restart your local server on the new port

### Issue: ECONNREFUSED (Connection Refused)
**Error Message**: "Connection refused" when starting tunnel

**Root Causes**:
- Local server is not running
- Server is running on different port than configured
- Server is bound to wrong interface

**Solutions**:
1. Verify server process is running:
   ```bash
   ps aux | grep [your-server-command]
   ```
2. Check server binding:
   - Ensure server binds to `127.0.0.1` or `0.0.0.0` (not just `localhost`)
   - Example for Express: `app.listen(port, '127.0.0.1')`
3. Confirm port matches configuration

### Issue: WebSocket Connection Fails
**Error Message**: "WebSocket connection failed" or timeout

**Root Causes**:
- Firewall blocking WebSocket connections
- Corporate proxy interfering
- Relay server unreachable
- SSL/TLS certificate issues

**Solutions**:
1. Check firewall settings:
   - Allow outbound connections on port 443
   - Allow WebSocket protocols
2. Configure proxy if behind corporate firewall:
   ```json
   // VSCode settings
   {
     "http.proxy": "http://proxy.company.com:8080",
     "http.proxyStrictSSL": false
   }
   ```
3. Try disabling proxy temporarily
4. Check antivirus software that may block connections

### Issue: Slow Response Times
**Symptoms**: High latency when accessing tunnel URL

**Root Causes**:
- Network congestion
- Relay server location far from client
- High server load
- Large response payloads

**Solutions**:
1. Test local server response time:
   ```bash
   time curl http://127.0.0.1:3000
   ```
2. Compare with tunnel response time
3. Optimize server response if local is fast but tunnel is slow
4. Consider server location relative to relay server
5. Minimize response payload sizes

### Issue: Intermittent Disconnections
**Symptoms**: Tunnel works for a while then stops working

**Root Causes**:
- Network instability
- Relay server connection limits
- Local server instability
- System sleep/hibernation

**Solutions**:
1. Enable auto-reconnection in extension settings
2. Check network stability
3. Verify local server stays running
4. Prevent system sleep during development
5. Monitor system resources

## Advanced Diagnostics

### Network Packet Analysis
```bash
# Capture network traffic (requires admin privileges)
sudo tcpdump -i any port 443 and host relay.ltp.dev

# Analyze WebSocket frames
wireshark -i any -f "tcp port 443 and host relay.ltp.dev"
```

### Extension Debugging
1. Launch VSCode with extension debugging:
   ```bash
   code --extensionDevelopmentPath=/path/to/ltp-bridge
   ```
2. Use F12 Developer Tools in VSCode
3. Check Console for JavaScript errors
4. Monitor extension host logs

### Server-Specific Diagnostics

#### Node.js/Express
```javascript
// Add detailed logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  const start = Date.now();
  
  res.on('finish', () => {
    console.log(`${req.path} - ${res.statusCode} - ${Date.now() - start}ms`);
  });
  
  next();
});
```

#### Python/Flask
```python
from datetime import datetime

@app.before_request
def log_request_info():
    print(f"{datetime.now()} - {request.method} {request.path}")

@app.after_request
def log_response_info(response):
    print(f"{request.path} - {response.status_code}")
    return response
```

## Recovery Procedures

### Complete Reset Process
1. Stop all tunnels: `LTP: Stop Tunnel`
2. Close VSCode completely
3. Clear extension cache if needed:
   - Windows: `%APPDATA%\Code\User\globalStorage`
   - macOS: `~/Library/Application Support/Code/User/globalStorage`
   - Linux: `~/.config/Code/User/globalStorage`
4. Delete problematic extension data
5. Reinstall extension if necessary
6. Restart VSCode
7. Reconfigure settings

### Configuration Reset
1. Backup current settings
2. Remove LTP-specific settings from:
   - Global VSCode settings
   - Workspace settings
   - Remote settings (if applicable)
3. Restart VSCode
4. Reapply configuration gradually

## Prevention Strategies

### Proactive Monitoring
- Monitor local server uptime
- Check tunnel status regularly
- Set up alerts for disconnections
- Log tunnel events for analysis

### Configuration Best Practices
- Use dedicated ports for development
- Document port assignments
- Use consistent naming for subdomains
- Regular backup of working configurations

### Network Preparation
- Verify firewall rules before development
- Test connectivity to relay server
- Configure proxy settings if needed
- Plan for network changes (VPN, location)

## Support Information

### When to Seek Help
Contact support when:
- Following troubleshooting steps doesn't resolve issue
- Issue occurs consistently across different networks
- Suspected server-side problem
- Need clarification on extension behavior

### Information to Provide
When reporting issues, include:
- VSCode version
- Extension version
- Operating system
- Network environment (corporate, home, VPN)
- Error messages (screenshots helpful)
- Steps to reproduce
- Any relevant logs