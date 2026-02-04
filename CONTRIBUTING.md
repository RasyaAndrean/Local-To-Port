# Contributing to LTP Bridge

Thank you for your interest in contributing to the LTP Bridge extension! We welcome contributions from the community and appreciate your efforts to improve the project.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Project Structure](#project-structure)
- [Making Changes](#making-changes)
- [Submitting Changes](#submitting-changes)
- [Style Guides](#style-guides)
- [Community](#community)

## Code of Conduct

By participating in this project, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md). Please read it before contributing.

## Getting Started

### Prerequisites

- **Node.js**: v16 or higher
- **npm**: v8 or higher
- **VSCode**: v1.80 or higher
- **Git**: For version control
- **TypeScript**: v5.0 or higher

### First Time Setup

1. **Fork the Repository**
   - Visit the [LTP Bridge repository](https://github.com/your-organization/ltp-bridge)
   - Click "Fork" in the top right corner

2. **Clone Your Fork**
```bash
git clone https://github.com/YOUR_USERNAME/ltp-bridge.git
cd ltp-bridge
```

3. **Install Dependencies**
```bash
npm install
```

4. **Build the Extension**
```bash
npm run compile
```

## Development Setup

### Running in Development Mode

```bash
# Compile the extension
npm run compile

# Launch VSCode with the extension loaded
code --extensionDevelopmentPath=$(pwd)
```

### Watching for Changes

```bash
# Watch for TypeScript changes and recompile automatically
npm run watch
```

### Testing

```bash
# Run unit tests
npm test

# Run integration tests
npm run integration-test
```

## Project Structure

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
├── documentation/         # Documentation
├── out/                   # Compiled JavaScript
├── package.json           # Extension manifest
├── tsconfig.json          # TypeScript configuration
└── README.md              # Project documentation
```

## Making Changes

### Creating a Branch

```bash
# Create a new branch for your feature
git checkout -b feature/your-feature-name

# Or for a bug fix
git checkout -b fix/issue-description
```

### Code Style Guidelines

- Follow TypeScript best practices
- Use meaningful variable and function names
- Write clear, concise comments
- Add JSDoc comments to public methods
- Keep functions small and focused
- Use consistent formatting (ESLint will help)

### Testing Your Changes

1. **Unit Tests**: Write unit tests for new functionality
2. **Integration Tests**: Test the complete flow
3. **Manual Testing**: Verify functionality in VSCode
4. **Edge Cases**: Test error conditions and edge cases

### Commit Messages

Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>(<scope>): <short summary>
```

Examples:
- `feat(ui): add dashboard statistics panel`
- `fix(bridge): resolve connection timeout issue`
- `docs(readme): update installation instructions`
- `refactor(auth): improve token management`

## Submitting Changes

### Before Submitting

1. **Run Tests**: Ensure all tests pass
```bash
npm test
```

2. **Lint Code**: Ensure code follows style guidelines
```bash
npm run lint
```

3. **Update Documentation**: Add/update documentation as needed
4. **Clean Up**: Remove any debugging code or temporary files

### Creating a Pull Request

1. **Push Your Changes**
```bash
git push origin feature/your-feature-name
```

2. **Create Pull Request**
   - Go to the original repository
   - Click "Pull Requests"
   - Click "New Pull Request"
   - Select your branch
   - Fill out the template

3. **PR Description Template**
   - Describe the changes made
   - Explain the problem being solved
   - Include any relevant context
   - Link to related issues if applicable

### Review Process

1. **Initial Review**: Maintainers will review the PR
2. **Feedback**: Address any requested changes
3. **Testing**: Automated tests will run
4. **Approval**: PR approved by maintainers
5. **Merge**: Changes merged to main branch

## Style Guides

### TypeScript Style Guide

- Use strict mode: `"strict": true` in tsconfig.json
- Prefer const over let when possible
- Use arrow functions for callbacks
- Implement proper error handling
- Add JSDoc comments for public methods

### Naming Conventions

- **Classes**: PascalCase (e.g., `StatusBarManager`)
- **Variables/Functions**: camelCase (e.g., `getPublicUrl`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `MAX_RETRIES`)
- **Private Members**: Leading underscore (e.g., `_statusBarItem`)

### File Organization

- One class per file (when reasonable)
- Group related functionality in directories
- Use barrel exports (index.ts) for directories
- Keep imports organized and grouped

## Areas That Need Help

### Beginner-Friendly Issues

Look for issues labeled `good first issue` or `beginner-friendly`:

- Documentation improvements
- Small bug fixes
- UI enhancements
- Testing improvements

### Current Priority Areas

- Performance optimizations
- New protocol features
- Dashboard enhancements
- Security improvements

## Community

### Questions?

- Check the [documentation](./documentation/)
- Open an [issue](https://github.com/your-organization/ltp-bridge/issues) for bugs or feature requests
- Join our community discussions

### Ways to Contribute

- **Bug Reports**: Submit detailed bug reports
- **Feature Requests**: Propose new features with use cases
- **Code Contributions**: Implement features or fix bugs
- **Documentation**: Improve README, docs, or examples
- **Testing**: Write tests or test releases
- **Translations**: Help translate the extension
- **Community Support**: Answer questions from other users

## Recognition

All contributors are recognized in our [README.md](README.md) and release notes. We appreciate your time and effort in making LTP Bridge better for everyone.

## Author

**Rasya Andrean**
- GitHub: [@rasyaandrean](https://github.com/rasyaandrean)
- Email: rasyaandrean@outlook.co.id

Thank you for contributing to LTP Bridge!