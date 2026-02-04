# Getting Started with LTP Bridge

Learn how to install and start using the LTP Bridge extension for VSCode.

## Prerequisites

- Visual Studio Code (v1.80.0 or newer)
- An active internet connection
- A local server running on your machine

## Installation

1. Open VSCode Extensions Marketplace
2. Search for "LTP Bridge"
3. Click Install
4. Reload VSCode when prompted

Alternatively, you can install via command line:
```bash
code --install-extension your-publisher.ltp-bridge
```

## Quick Start

1. Start your local server (e.g., on port 3000)
2. Open Command Palette (`Ctrl+Shift+P` or `Cmd+Shift+P`)
3. Run `LTP: Start Tunnel`
4. Your server is now accessible via the public URL shown in the status bar
5. Click the status bar item to copy the URL to clipboard

## Understanding the Status Bar

The LTP Bridge extension displays its status in the VSCode status bar:

- `🌐 LTP: [subdomain].ltp.dev` - Active tunnel with public URL
- `🔄 LTP: Connecting...` - Establishing connection
- `🔴 LTP: Error` - Connection issues
- `⚪ LTP: Stopped` - Tunnel inactive

## First Tunnel

After installation, try creating your first tunnel:

1. Ensure your local server is running (e.g., `http://localhost:3000`)
2. Open Command Palette
3. Execute `LTP: Start Tunnel`
4. Watch the status bar change to show your public URL
5. Test the URL in a browser or webhook service

## Stopping the Tunnel

To stop the tunnel:
1. Open Command Palette
2. Execute `LTP: Stop Tunnel`
3. The status bar will update to show stopped state