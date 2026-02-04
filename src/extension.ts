import * as vscode from 'vscode';
import { LTPBridge } from './bridge';
import { StatusBarManager } from './ui/statusBar';
import { AuthManager } from './auth';

let bridge: LTPBridge | undefined;
let statusBar: StatusBarManager;

export async function activate(context: vscode.ExtensionContext) {
  console.log('LTP Bridge extension activated');

  // Initialize managers
  const auth = new AuthManager(context.globalState);
  statusBar = new StatusBarManager();
  bridge = new LTPBridge(auth, statusBar, context);

  // Register commands
  context.subscriptions.push(
    vscode.commands.registerCommand('ltp.startTunnel', async () => {
      const port = vscode.workspace.getConfiguration('ltp').get<number>('localPort', 3000);
      await bridge?.start(port);
    }),

    vscode.commands.registerCommand('ltp.stopTunnel', async () => {
      await bridge?.stop();
    }),

    vscode.commands.registerCommand('ltp.copyUrl', async () => {
      const url = bridge?.getPublicUrl();
      if (url) {
        await vscode.env.clipboard.writeText(url);
        vscode.window.showInformationMessage(`Copied: ${url}`);
      }
    }),

    vscode.commands.registerCommand('ltp.openDashboard', () => {
      // Open webview dashboard
    }),
	
	vscode.commands.registerCommand('ltp.changePort', async () => {
      const currentPort = vscode.workspace.getConfiguration('ltp').get<number>('localPort', 3000);
      const port = await vscode.window.showInputBox({
        prompt: 'Enter local port to tunnel',
        value: currentPort.toString(),
        validateInput: (value) => {
          const port = parseInt(value);
          if (isNaN(port) || port < 1 || port > 65535) {
            return 'Please enter a valid port number (1-65535)';
          }
          return null;
        }
      });
      
      if (port) {
        const portNum = parseInt(port);
        await vscode.workspace.getConfiguration('ltp').update('localPort', portNum, vscode.ConfigurationTarget.Global);
        vscode.window.showInformationMessage(`Local port set to ${portNum}. Restart tunnel to apply.`);
      }
    })
  );

  // Auto-start if configured
  const autoStart = vscode.workspace.getConfiguration('ltp').get<boolean>('autoStart', false);
  if (autoStart) {
    const port = vscode.workspace.getConfiguration('ltp').get<number>('localPort', 3000);
    await bridge.start(port);
  }

  statusBar.show();
}

export function deactivate() {
  bridge?.stop();
  statusBar.dispose();
}