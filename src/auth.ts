import * as vscode from 'vscode';
import * as crypto from 'crypto';

export class AuthManager {
  private static readonly TOKEN_KEY = 'ltp.deviceToken';

  constructor(private globalState: vscode.Memento) {}

  async getDeviceToken(): Promise<string> {
    let token = this.globalState.get<string>(AuthManager.TOKEN_KEY);
    
    if (!token) {
      token = await this.registerNewDevice();
      await this.globalState.update(AuthManager.TOKEN_KEY, token);
    }

    return token;
  }

  private async registerNewDevice(): Promise<string> {
    // Generate unique device ID
    const deviceId = crypto.randomBytes(16).toString('hex');
    
    // In production, this would call relay server API to get JWT
    // For now, return deviceId (relay will handle registration via WebSocket)
    return deviceId;
  }

  async clearToken() {
    await this.globalState.update(AuthManager.TOKEN_KEY, undefined);
  }
}