# Development Guide

Complete guide for extending and contributing to the LTP Bridge extension.

## Overview

This guide covers everything needed to develop, modify, and extend the LTP Bridge extension. It's intended for developers who want to contribute to the project or understand its internals.

## Prerequisites

### Development Environment
- **Node.js**: v16 or higher
- **npm**: v8 or higher  
- **VSCode**: v1.80 or higher
- **Git**: For version control
- **TypeScript**: v5.0 or higher (should be installed as dependency)

### Required Tools
```bash
# Verify installations
node --version
npm --version
code --version
git --version
```

## Project Setup

### Cloning the Repository
```bash
git clone https://github.com/your-organization/ltp-bridge.git
cd ltp-bridge
```

### Installing Dependencies
```bash
npm install
```

### Building the Extension
```bash
# Compile TypeScript to JavaScript
npm run compile

# Watch for changes during development
npm run watch
```

### Running in Development Mode
```bash
# Launch VSCode with extension loaded
npm run compile && code --extensionDevelopmentPath=$(pwd)
```

## Project Structure

### Directory Layout
```
ltp-bridge/
├── src/                    # Source code
│   ├── extension.ts       # Extension entry point
│   ├── bridge.ts          # Core tunneling logic
│   ├── auth.ts            # Authentication management
│   ├── types/             # Type definitions
│   │   └── protocol.ts    # Protocol message types
│   ├── ui/                # UI components
│   │   ├── statusBar.ts   # Status bar manager
│   │   ├── commands.ts    # Command implementations
│   │   └── webview.ts     # Dashboard webview
│   └── utils/             # Utility functions
│       ├── config.ts      # Configuration management
│       ├── logger.ts      # Logging utilities
│       └── network.ts     # Network utilities
├── media/                 # Extension media
│   ├── icon.png          # Extension icon
│   └── dashboard.html    # Dashboard UI
├── out/                   # Compiled JavaScript
├── documentation/         # Documentation
│   ├── guide/            # User guides
│   ├── api/              # API references
│   ├── tutorials/        # Tutorials
│   └── resources/        # Additional resources
├── package.json           # Extension manifest
├── tsconfig.json          # TypeScript configuration
├── .vscodeignore          # Files to exclude from package
└── README.md              # Project documentation
```

## Core Architecture

### Extension Entry Point (`extension.ts`)

This is the main entry point for the extension. It handles:

1. **Module Initialization**: Creates instances of all core modules
2. **Command Registration**: Registers all VSCode commands
3. **Event Handling**: Sets up event subscriptions
4. **Lifecycle Management**: Handles activation/deactivation

```typescript
// Simplified example
export async function activate(context: vscode.ExtensionContext) {
  // Initialize core modules
  const auth = new AuthManager(context.globalState);
  const statusBar = new StatusBarManager();
  const bridge = new LTPBridge(auth, statusBar, context);

  // Register commands
  context.subscriptions.push(
    vscode.commands.registerCommand('ltp.startTunnel', async () => {
      const port = getConfiguredPort();
      await bridge.start(port);
    })
  );

  // Handle auto-start
  if (shouldAutoStart()) {
    await bridge.start(getConfiguredPort());
  }
}
```

### Tunnel Engine (`bridge.ts`)

The core tunneling logic handles:

1. **WebSocket Communication**: Manages connection to relay server
2. **Protocol Implementation**: Handles LTP protocol messages
3. **Request Forwarding**: Forwards HTTP requests to local server
4. **Connection Management**: Handles reconnection logic

### Authentication System (`auth.ts`)

Manages device authentication:

1. **Token Generation**: Creates unique device tokens
2. **Token Persistence**: Stores tokens securely
3. **Token Validation**: Ensures token integrity

## Development Workflow

### 1. Setting Up Development Environment

```bash
# Clone repository
git clone https://github.com/your-organization/ltp-bridge.git
cd ltp-bridge

# Install dependencies
npm install

# Verify build works
npm run compile
```

### 2. Making Changes

1. **Identify the module** that needs modification
2. **Make changes** in the appropriate TypeScript file
3. **Compile** to check for errors: `npm run compile`
4. **Test** changes in development VSCode instance

### 3. Testing Changes

#### Local Testing
```bash
# Compile and launch development instance
npm run compile && code --extensionDevelopmentPath=$(pwd)

# Or use watch mode for continuous compilation
npm run watch
```

#### Debugging
1. Open the extension in VSCode
2. Press `F5` to start debugging
3. Set breakpoints in TypeScript files
4. Use VSCode debugger to inspect state

### 4. Code Style Guidelines

#### TypeScript Style
- Use strict mode: `"strict": true` in tsconfig.json
- Prefer const over let when possible
- Use arrow functions for callbacks
- Implement proper error handling
- Add JSDoc comments for public methods

#### Naming Conventions
- Use PascalCase for classes and interfaces
- Use camelCase for variables and functions
- Use UPPER_SNAKE_CASE for constants
- Prefix private members with underscore

#### File Organization
- One class per file (when reasonable)
- Group related functionality in directories
- Use barrel exports (index.ts) for directories
- Keep imports organized and grouped

## Adding New Features

### 1. Adding a New Command

#### Step 1: Define Command in package.json
```json
{
  "contributes": {
    "commands": [
      {
        "command": "ltp.newFeature",
        "title": "LTP: New Feature",
        "icon": "$(icon-name)"
      }
    ]
  }
}
```

#### Step 2: Implement Command Logic
```typescript
// In extension.ts or ui/commands.ts
vscode.commands.registerCommand('ltp.newFeature', async () => {
  // Implement command logic
  const result = await doSomething();
  
  // Provide user feedback
  if (result) {
    vscode.window.showInformationMessage('Feature completed successfully!');
  } else {
    vscode.window.showErrorMessage('Feature failed to complete');
  }
});
```

### 2. Adding New UI Element

#### Status Bar Enhancement
```typescript
// In ui/statusBar.ts
export class StatusBarManager {
  setState(state: TunnelState, detail?: string) {
    switch (state) {
      case 'active':
        // Add new visual indicator
        this.statusBarItem.text = `$(globe) LTP: ${detail || 'Active'} 🔐`;
        break;
      // ... other cases
    }
  }
}
```

#### Dashboard Enhancement
```html
<!-- In media/dashboard.html -->
<div class="new-feature-section">
  <h3>New Feature</h3>
  <p>Description of new feature</p>
</div>
```

### 3. Extending Protocol

#### Define New Message Type
```typescript
// In src/types/protocol.ts
export interface NewFeatureMessage extends LTPMessage {
  type: 'new_feature';
  data: any;
  timestamp: number;
}
```

#### Handle in Bridge
```typescript
// In src/bridge.ts
private async onMessage(data: string) {
  const message: LTPMessage = JSON.parse(data);

  switch (message.type) {
    case 'new_feature':
      await this.handleNewFeature(message as NewFeatureMessage);
      break;
    // ... other cases
  }
}

private async handleNewFeature(message: NewFeatureMessage) {
  // Implement new feature handling
}
```

## Testing Strategy

### Unit Testing

#### File Structure
```
src/
├── __tests__/
│   ├── bridge.test.ts
│   ├── auth.test.ts
│   └── utils/
│       ├── config.test.ts
│       └── network.test.ts
```

#### Example Test
```typescript
// src/__tests__/bridge.test.ts
import { LTPBridge } from '../bridge';
import { AuthManager } from '../auth';
import { StatusBarManager } from '../ui/statusBar';

describe('LTPBridge', () => {
  let bridge: LTPBridge;
  let auth: AuthManager;
  let statusBar: StatusBarManager;

  beforeEach(() => {
    // Setup test environment
    auth = new AuthManager(mockGlobalState);
    statusBar = new StatusBarManager();
    bridge = new LTPBridge(auth, statusBar, mockContext);
  });

  test('should start tunnel successfully', async () => {
    const result = await bridge.start(3000);
    expect(result).toBe(true);
  });

  test('should handle connection errors gracefully', async () => {
    // Test error handling
    const result = await bridge.start(9999); // Invalid port
    expect(result).toBe(false);
  });
});
```

### Integration Testing

Test the complete flow:
1. Start tunnel
2. Make request through tunnel
3. Verify response
4. Stop tunnel

### Manual Testing Checklist

Before submitting changes:

- [ ] Extension installs successfully
- [ ] Commands work as expected
- [ ] Status bar updates correctly
- [ ] Tunnel connects and forwards requests
- [ ] Error handling works
- [ ] Configuration options work
- [ ] Auto-start functionality
- [ ] Dashboard displays correctly
- [ ] Cleanup on deactivation

## Building and Packaging

### Compiling
```bash
# Compile TypeScript
npm run compile

# Watch for changes
npm run watch
```

### Packaging for Distribution
```bash
# Install vsce (VSCode Extension Manager)
npm install -g vsce

# Package extension
vsce package

# This creates a .vsix file for distribution
```

### Publishing to Marketplace
```bash
# Login to publisher account
vsce login your-publisher

# Publish extension
vsce publish
```

## Debugging Tips

### Common Issues

#### Compilation Errors
```bash
# Check TypeScript errors
npx tsc --noEmit

# Verify all dependencies
npm ls
```

#### Runtime Issues
1. Open VSCode Developer Tools: `Help → Toggle Developer Tools`
2. Check Console for JavaScript errors
3. Check Output panel for extension logs
4. Verify extension is properly loaded

#### Network Issues
1. Check WebSocket connection in Network tab
2. Verify relay server accessibility
3. Test local server connectivity
4. Check firewall/proxy settings

### Debugging Commands
```bash
# Launch with verbose logging
code --verbose --extensionDevelopmentPath=$(pwd)

# Launch with extension host debugging
code --extensionDevelopmentPath=$(pwd) --extensionTestsPath=$(pwd)/out/test
```

## Performance Considerations

### Memory Usage
- Dispose of resources properly
- Clear intervals/timeouts
- Unsubscribe from events
- Avoid memory leaks in event handlers

### Network Efficiency
- Minimize WebSocket traffic
- Optimize message sizes
- Efficient heartbeat intervals
- Connection pooling where possible

### UI Responsiveness
- Perform heavy operations asynchronously
- Use web workers for intensive tasks
- Debounce frequent updates
- Optimize rendering in webviews

## Security Best Practices

### Code Security
- Validate all inputs
- Sanitize user-provided data
- Prevent injection attacks
- Secure credential storage

### Network Security
- Use WSS for WebSocket connections
- Implement proper authentication
- Validate message formats
- Protect against DoS attacks

### Data Privacy
- Don't log sensitive data
- Respect user privacy
- Clear data appropriately
- Follow privacy regulations

## Documentation

### Code Documentation
- Add JSDoc comments to public methods
- Document complex algorithms
- Explain design decisions
- Update documentation with changes

### External Documentation
- Update README.md for breaking changes
- Add new feature documentation
- Update API references
- Create usage examples

## Contribution Process

### 1. Fork and Clone
```bash
# Fork repository on GitHub
# Clone your fork
git clone https://github.com/your-username/ltp-bridge.git
cd ltp-bridge
```

### 2. Create Feature Branch
```bash
git checkout -b feature/my-new-feature
```

### 3. Make Changes
- Follow coding standards
- Add tests for new functionality
- Update documentation
- Verify all tests pass

### 4. Submit Pull Request
```bash
# Push changes
git push origin feature/my-new-feature

# Create PR on GitHub
```

### 5. Code Review Process
- Address review comments
- Make requested changes
- Ensure CI passes
- Get approval from maintainers

## Release Process

### Versioning
Follow semantic versioning:
- **Major**: Breaking changes
- **Minor**: New features (backward compatible)
- **Patch**: Bug fixes (backward compatible)

### Pre-release Checklist
- [ ] All tests pass
- [ ] Documentation updated
- [ ] Changelog updated
- [ ] Compatibility verified
- [ ] Security audit completed

### Release Steps
```bash
# Update version in package.json
npm version major|minor|patch -m "Release %s"

# Build and package
npm run compile
vsce package

# Publish to marketplace
vsce publish
```

## Troubleshooting Development Issues

### Extension Not Loading
```bash
# Check extension host logs
# In VSCode: Output panel → Extension Host

# Verify manifest
npx vsce ls
```

### TypeScript Compilation Issues
```bash
# Check for specific errors
npx tsc --noEmit --diagnostics

# Clean and rebuild
rm -rf out/
npm run compile
```

### Dependency Problems
```bash
# Clean install
rm -rf node_modules/
rm package-lock.json
npm install
```

## Getting Help

### Community Resources
- Check existing issues
- Review documentation
- Ask questions in PRs
- Join development discussions

### Contact Maintainers
- Open an issue for bugs
- Submit feature requests
- Reach out via project channels

This development guide should provide everything needed to start contributing to the LTP Bridge extension. Happy coding!