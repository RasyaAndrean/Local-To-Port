import * as vscode from 'vscode';

export class ConfigManager {
  static getLocalPort(): number {
    return vscode.workspace.getConfiguration('ltp').get<number>('localPort', 3000);
  }

  static setLocalPort(port: number): Thenable<void> {
    return vscode.workspace.getConfiguration('ltp').update('localPort', port, vscode.ConfigurationTarget.Global);
  }

  static getAutoStart(): boolean {
    return vscode.workspace.getConfiguration('ltp').get<boolean>('autoStart', false);
  }

  static getRelayServer(): string {
    return vscode.workspace.getConfiguration('ltp').get<string>('relayServer', 'wss://relay.ltp.dev/tunnel');
  }

  static getRequestedSubdomain(): string {
    return vscode.workspace.getConfiguration('ltp').get<string>('requestedSubdomain', '');
  }
}