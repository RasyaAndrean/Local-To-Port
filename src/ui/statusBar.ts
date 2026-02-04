import * as vscode from 'vscode';

type TunnelState = 'stopped' | 'connecting' | 'active' | 'reconnecting' | 'disconnected' | 'error';

export class StatusBarManager {
  private statusBarItem: vscode.StatusBarItem;

  constructor() {
    this.statusBarItem = vscode.window.createStatusBarItem(
      vscode.StatusBarAlignment.Right,
      100
    );
    this.statusBarItem.command = 'ltp.openDashboard';
  }

  setState(state: TunnelState, detail?: string) {
    switch (state) {
      case 'active':
        this.statusBarItem.text = `$(globe) LTP: ${detail || 'Active'}`;
        this.statusBarItem.backgroundColor = undefined;
        this.statusBarItem.tooltip = `Public URL: ${detail}\nClick to copy`;
        break;

      case 'connecting':
        this.statusBarItem.text = '$(sync~spin) LTP: Connecting...';
        this.statusBarItem.backgroundColor = new vscode.ThemeColor('statusBarItem.warningBackground');
        break;

      case 'reconnecting':
        this.statusBarItem.text = `$(sync~spin) LTP: Reconnecting ${detail || ''}`;
        this.statusBarItem.backgroundColor = new vscode.ThemeColor('statusBarItem.warningBackground');
        break;

      case 'disconnected':
        this.statusBarItem.text = '$(circle-slash) LTP: Offline';
        this.statusBarItem.backgroundColor = new vscode.ThemeColor('statusBarItem.errorBackground');
        break;

      case 'error':
        this.statusBarItem.text = '$(error) LTP: Error';
        this.statusBarItem.backgroundColor = new vscode.ThemeColor('statusBarItem.errorBackground');
        break;

      case 'stopped':
        this.statusBarItem.text = '$(circle-outline) LTP: Stopped';
        this.statusBarItem.backgroundColor = undefined;
        break;
    }
  }

  show() {
    this.statusBarItem.show();
  }

  dispose() {
    this.statusBarItem.dispose();
  }
}