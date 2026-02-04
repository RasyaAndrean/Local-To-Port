# Basic Setup Tutorial

A step-by-step guide to setting up and using LTP Bridge for the first time.

## Overview

This tutorial will walk you through:
1. Installing the LTP Bridge extension
2. Creating your first tunnel
3. Testing the tunnel with a local server
4. Understanding the interface

## Prerequisites

- Visual Studio Code installed
- A local web server running on your machine
- Internet connection

## Step 1: Install the Extension

1. Open Visual Studio Code
2. Click on the Extensions icon in the Activity Bar on the side of the window (`Ctrl+Shift+X`)
3. Search for "LTP Bridge" in the search bar
4. Click "Install" on the LTP Bridge extension
5. Once installed, reload VSCode when prompted

Alternative installation via command line:
```bash
code --install-extension your-publisher.ltp-bridge
```

## Step 2: Prepare Your Local Server

For this tutorial, let's use a simple Express.js server as an example:

1. Create a new directory for your project:
```bash
mkdir my-tunnel-demo
cd my-tunnel-demo
```

2. Initialize a new Node.js project:
```bash
npm init -y
npm install express
```

3. Create a simple server file `server.js`:
```javascript
const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.json({ message: 'Hello from LTP Bridge demo!' });
});

app.get('/test', (req, res) => {
  res.json({ 
    message: 'This is a test endpoint',
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, '127.0.0.1', () => {
  console.log(`Server running at http://127.0.0.1:${PORT}/`);
});
```

4. Start your server:
```bash
node server.js
```

Your server should now be running at `http://localhost:3000`.

## Step 3: Start Your First Tunnel

1. With your local server running, open VSCode Command Palette:
   - Windows/Linux: `Ctrl+Shift+P`
   - macOS: `Cmd+Shift+P`

2. Type "LTP: Start Tunnel" and press Enter

3. The extension will connect to the relay server and create a public URL for your local server

4. Watch the status bar at the bottom of VSCode - it should change to show your public URL in the format `🌐 LTP: [subdomain].ltp.dev`

## Step 4: Test Your Tunnel

1. Copy the public URL from the status bar by clicking on it
2. Open a new browser tab and paste the URL
3. You should see the same response as when accessing `http://localhost:3000`
4. Try accessing the `/test` endpoint: `[your-public-url]/test`

## Step 5: Explore Additional Features

### Changing the Local Port

If your server runs on a different port:

1. Open Command Palette (`Ctrl+Shift+P` or `Cmd+Shift+P`)
2. Execute "LTP: Change Local Port"
3. Enter the port number (e.g., "8080")
4. Restart the tunnel for changes to take effect

### Stopping the Tunnel

1. Open Command Palette
2. Execute "LTP: Stop Tunnel"
3. The status bar will update to show the tunnel is stopped

## Step 6: Configure Auto-Start (Optional)

To automatically start the tunnel when opening a workspace:

1. Open VSCode Settings (`Ctrl+,` or `Cmd+,`)
2. Search for "LTP Bridge"
3. Find the "LTP > Auto Start" setting
4. Check the box to enable auto-start
5. Or add to your `.vscode/settings.json`:
```json
{
  "ltp.autoStart": true,
  "ltp.localPort": 3000
}
```

## Troubleshooting Common Issues

### Issue: Tunnel won't start
**Solution**: Verify your local server is running on the configured port

### Issue: Connection timeout
**Solution**: Check firewall settings to ensure WebSocket connections are allowed

### Issue: Invalid port
**Solution**: Verify the configured port is available and not used by another application

### Issue: Status bar shows error
**Solution**: 
1. Stop the tunnel
2. Check that your local server is running
3. Start the tunnel again

## Next Steps

Now that you've created your first tunnel:

1. Try using it with different types of servers (Python Flask, Ruby on Rails, etc.)
2. Experiment with custom subdomain requests
3. Set up auto-start for your project
4. Explore the dashboard feature with "LTP: Open Dashboard"

## Summary

In this tutorial, you learned how to:
- Install the LTP Bridge extension
- Create a tunnel from your local server to a public URL
- Test the tunnel functionality
- Configure basic settings
- Troubleshoot common issues

The LTP Bridge extension provides a simple way to share your local development server with others or test webhooks without deploying your application.