import * as vscode from 'vscode';
import { LTPBridge } from '../bridge';

export class CommandManager {
  constructor(private bridge: LTPBridge) {}

  registerCommands(): vscode.Disposable[] {
    return [
      vscode.commands.registerCommand('ltp.startTunnel', async () => {
        const port = vscode.workspace.getConfiguration('ltp').get<number>('localPort', 3000);
        await this.bridge.start(port);
      }),

      vscode.commands.registerCommand('ltp.stopTunnel', async () => {
        await this.bridge.stop();
      }),

      vscode.commands.registerCommand('ltp.copyUrl', async () => {
        const url = this.bridge.getPublicUrl();
        if (url) {
          await vscode.env.clipboard.writeText(url);
          vscode.window.showInformationMessage(`Copied: ${url}`);
        }
      }),

      vscode.commands.registerCommand('ltp.changePort', async () => {
        const currentPort = vscode.workspace.getConfiguration('ltp').get<number>('localPort', 3000);
        const port = await vscode.window.showInputBox({
          prompt: 'Enter local port to tunnel',
          value: currentPort.toString(),
          validateInput: (value) => {
            const portNum = parseInt(value);
            if (isNaN(portNum) || portNum < 1 || portNum > 65535) {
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
    ];
  }
}