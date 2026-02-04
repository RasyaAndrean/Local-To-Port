# 🌐 LTP BRIDGE - Localhost Tunneling Extension

Expose your localhost to the internet with zero configuration. Perfect for testing webhooks, sharing demos, and collaborative development.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![VSCode](https://img.shields.io/badge/VSCode-%5E1.80.0-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-%5E5.0-orange.svg)
![Node](https://img.shields.io/badge/Node.js-%5E18.x-green.svg)

---

## ✨ Key Features

### 🚀 **Instant Tunneling**
- ✅ Create public HTTPS URLs for localhost in seconds
- ✅ Zero configuration required
- ✅ Automatic subdomain assignment
- ✅ Supports custom subdomain requests
- ✅ Instant activation with status indicators

### 🔗 **HTTP Proxy Engine**
- ✅ Full HTTP/HTTPS request forwarding
- ✅ WebSocket upgrade handling
- ✅ Header preservation and forwarding
- ✅ Request/response payload handling
- ✅ SSL termination with Let's Encrypt certificates

### 📊 **Status Management**
- ✅ Real-time status bar indicators:
  - 🟢 **Active** - Tunnel operational
  - 🟡 **Connecting** - Establishing connection
  - 🔴 **Error** - Connection issues
  - ⚪ **Stopped** - Tunnel inactive
- ✅ Visual status notifications
- ✅ Copy URL to clipboard functionality
- ✅ Auto-reconnection with exponential backoff

### ⚙️ **Command Palette Integration**
- ✅ **5 Built-in Commands:**
  - 🌐 `LTP: Start Tunnel` - Initiate tunnel connection
  - 🔴 `LTP: Stop Tunnel` - Gracefully disconnect
  - 📋 `LTP: Copy Public URL` - Copy to clipboard
  - 🖥️ `LTP: Change Local Port` - Modify tunnel port
  - 📈 `LTP: Open Dashboard` - View tunnel statistics
- ✅ Quick port configuration
- ✅ One-click tunnel controls

### 🛡️ **Security & Authentication**
- ✅ Device token management
- ✅ Secure WebSocket connections (WSS)
- ✅ Encrypted data transmission
- ✅ Automatic token refresh
- ✅ Global state encrypted storage

### 🎯 **Configuration Options**
- ✅ **Local Port Setting** - Specify tunnel endpoint
- ✅ **Auto-Start Toggle** - Enable on workspace open
- ✅ **Custom Relay Server** - Self-hosted relay support
- ✅ **Preferred Subdomain** - Request custom domains
- ✅ **Connection Timeout** - Configurable limits

---

## 🚀 Installation

### Prerequisites
Make sure you have installed:
- **Visual Studio Code** (v1.80.0 or newer)

### Installation Steps

1. **Open VSCode Extensions Marketplace**
```
Press Ctrl+Shift+X (Windows/Linux) or Cmd+Shift+X (macOS)
Search for "LTP Bridge"
Click Install
```

2. **Or Install via Command Line**
```bash
# Navigate to VSCode extensions directory
code --install-extension your-publisher.ltp-bridge
```

3. **Reload VSCode**
- Press `Ctrl+Shift+P` or `Cmd+Shift+P`
- Type `Developer: Reload Window`
- Press Enter

The extension will be ready to use immediately.

---

## 📁 Project Structure

```
ltp-bridge/
├── src/
│   ├── types/
│   │   └── protocol.ts
│   ├── ui/
│   │   ├── commands.ts
│   │   ├── statusBar.ts
│   │   └── webview.ts
│   ├── utils/
│   │   ├── config.ts
│   │   ├── logger.ts
│   │   └── network.ts
│   ├── auth.ts
│   ├── bridge.ts
│   └── extension.ts
├── media/
│   ├── dashboard.html
│   └── icon.png
├── out/
│   ├── extension.js
│   ├── bridge.js
│   ├── auth.js
│   ├── types/
│   ├── ui/
│   └── utils/
├── package.json
├── tsconfig.json
├── .vscodeignore
├── README.md
├── LICENSE
└── CHANGELOG.md
```

---

## 🎨 Technologies Used

| Technology | Version | Description |
|------------|---------|-------------|
| **VSCode API** | 1.80.0+ | Extension framework |
| **TypeScript** | 5.0+ | Type-safe development |
| **Node.js** | 18.x+ | Runtime environment |
| **WebSocket** | ws 8.13.0+ | Real-time communication |
| **Protocol** | LTP v1.0 | Custom tunneling protocol |

---

## 💡 Usage

### 1. **Start Tunnel**
- Press `Ctrl+Shift+P` or `Cmd+Shift+P`
- Type **"LTP: Start Tunnel"**
- Press Enter
- Wait for status bar to turn green

### 2. **View Public URL**
- Look at the status bar (bottom-right corner)
- Click on **"🌐 LTP: [subdomain].ltp.dev"** to copy
- Or use **"LTP: Copy Public URL"** command

### 3. **Change Local Port**
- Press `Ctrl+Shift+P` or `Cmd+Shift+P`
- Type **"LTP: Change Local Port"**
- Enter desired port number (1-65535)
- Restart tunnel to apply changes

### 4. **Open Dashboard**
- Press `Ctrl+Shift+P` or `Cmd+Shift+P`
- Type **"LTP: Open Dashboard"**
- View tunnel statistics and recent requests

### 5. **Stop Tunnel**
- Press `Ctrl+Shift+P` or `Cmd+Shift+P`
- Type **"LTP: Stop Tunnel"**
- Press Enter
- Status bar will show stopped state

### 6. **Configure Settings**
- Open VSCode Settings (`Ctrl+,` or `Cmd+,`)
- Search for "LTP Bridge"
- Modify:
  - Local port (default: 3000)
  - Auto-start (default: false)
  - Relay server (default: wss://relay.ltp.dev/tunnel)
  - Requested subdomain (default: random)

### 7. **Auto-Start Configuration**
- Add to your workspace settings (`.vscode/settings.json`):
```json
{
  "ltp.autoStart": true,
  "ltp.localPort": 8080
}
```

---

## 🔧 Customization

### Changing Relay Server
Edit in VSCode Settings:
```json
{
  "ltp.relayServer": "wss://your-custom-relay.com/tunnel"
}
```

### Custom Subdomain Request
In settings:
```json
{
  "ltp.requestedSubdomain": "myproject"
}
```

### Auto-Start in Workspace
Create `.vscode/settings.json`:
```json
{
  "ltp.autoStart": true,
  "ltp.localPort": 3000
}
```

### Modifying Protocol Messages
Edit in `src/types/protocol.ts`:
```typescript
export interface CustomMessage extends LTPMessage {
  type: 'custom_message';
  customField: string;
}
```

### Extending UI Components
Modify in `src/ui/statusBar.ts`:
```typescript
setState(state: TunnelState, detail?: string) {
  switch (state) {
    case 'active':
      // Customize active state appearance
      this.statusBarItem.text = `$(globe) LTP: ${detail}`;
      break;
  }
}
```

---

## 🎯 Upcoming Features

- [ ] Custom domain support
- [ ] WebSocket upgrade handling
- [ ] Request/response logging in webview
- [ ] Bandwidth usage charts
- [ ] Team collaboration (shared tunnels)
- [ ] Password-protected tunnels
- [ ] Webhook replay functionality
- [ ] Browser preview integration
- [ ] Request filtering options
- [ ] Advanced analytics dashboard

---

## 🐛 Known Issues

1. **Firewall Restrictions** - Some corporate firewalls may block WebSocket connections
2. **Rate Limiting** - Relay server may impose request rate limits
3. **Port Conflicts** - Ensure local port is available before starting tunnel
4. **Network Disconnections** - May require manual restart after network changes

---

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork this repository
2. Create a new branch (`git checkout -b feature/TunnelFeature`)
3. Make changes to source files in `src/` directory
4. Compile with `npm run compile`
5. Test functionality in VSCode
6. Commit changes (`git commit -m 'Add TunnelFeature'`)
7. Push to branch (`git push origin feature/TunnelFeature`)
8. Create a Pull Request

---

## 📝 License

Distributed under the MIT License with additional usage restrictions. See `LICENSE` for more information.

```
DILARANG MENGAMBIL MENGUBAH DAN MEMPERJUALBELIKAN DARIPA SEPENGATHUAN PEMILIKI
```

---

## 👨‍💻 Author

**Rasya Andrean**
- GitHub: [@rasyaandrean](https://github.com/rasyaandrean)
- Email: rasyaandrean@outlook.co.id

---

## 🙏 Acknowledgments

- [VSCode API](https://code.visualstudio.com/api) - Extension framework
- [WebSocket Protocol](https://datatracker.ietf.org/doc/html/rfc6455) - Real-time communication
- [Let's Encrypt](https://letsencrypt.org/) - SSL certificate authority
- [TypeScript](https://www.typescriptlang.org/) - Type-safe development
- [Node.js](https://nodejs.org/) - Runtime environment

---

## 📞 Support

If you have questions or issues:
- 🐛 [Report Bug](https://github.com/your-publisher/ltp-bridge/issues)
- 💡 [Request Feature](https://github.com/your-publisher/ltp-bridge/issues)
- 📧 VSCode Extension Marketplace

---

## 📊 Stats

![VSCode Installs](https://img.shields.io/visual-studio-marketplace/i/your-publisher.ltp-bridge)
![VSCode Rating](https://img.shields.io/visual-studio-marketplace/r/your-publisher.ltp-bridge)
![VSCode Downloads](https://img.shields.io/visual-studio-marketplace/d/your-publisher.ltp-bridge)

---

**⭐ Don't forget to rate the extension if it helps your development workflow!**

Made with ❤️ for developers worldwide