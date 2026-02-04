import * as vscode from 'vscode';

export class Logger {
  private static outputChannel: vscode.OutputChannel;

  static initialize(context: vscode.ExtensionContext) {
    this.outputChannel = vscode.window.createOutputChannel('LTP Bridge');
  }

  static info(message: string) {
    const timestamp = new Date().toISOString();
    this.outputChannel.appendLine(`[INFO ${timestamp}] ${message}`);
  }

  static error(message: string, error?: any) {
    const timestamp = new Date().toISOString();
    this.outputChannel.appendLine(`[ERROR ${timestamp}] ${message}`);
    
    if (error) {
      this.outputChannel.appendLine(`Error details: ${error instanceof Error ? error.message : JSON.stringify(error)}`);
    }
  }

  static debug(message: string) {
    const timestamp = new Date().toISOString();
    this.outputChannel.appendLine(`[DEBUG ${timestamp}] ${message}`);
  }

  static show() {
    this.outputChannel.show();
  }
}