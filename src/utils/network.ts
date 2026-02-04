import * as http from 'http';
import * as https from 'https';
import * as vscode from 'vscode';

export class NetworkUtils {
  /**
   * Check if a local port is available
   */
  static async isPortAvailable(port: number): Promise<boolean> {
    return new Promise((resolve) => {
      const server = http.createServer();
      
      server.listen(port, '127.0.0.1', () => {
        server.close();
        resolve(false); // Port is in use
      });
      
      server.on('error', (err: NodeJS.ErrnoException) => {
        server.close();
        if (err.code === 'EADDRINUSE') {
          resolve(false); // Port is in use
        } else {
          resolve(true); // Port might be available
        }
      });
    });
  }

  /**
   * Test connection to a local server
   */
  static async testLocalConnection(port: number, path: string = '/'): Promise<boolean> {
    return new Promise((resolve) => {
      const options = {
        hostname: '127.0.0.1',
        port: port,
        path: path,
        method: 'GET',
        timeout: 5000
      };

      const req = http.request(options, (res) => {
        resolve(true);
      });

      req.on('error', (err) => {
        resolve(false);
      });

      req.setTimeout(options.timeout, () => {
        req.destroy();
        resolve(false);
      });

      req.end();
    });
  }

  /**
   * Make HTTP request helper
   */
  static async httpRequest(options: http.RequestOptions): Promise<{statusCode: number | undefined, headers: http.IncomingHttpHeaders, body: string}> {
    return new Promise((resolve, reject) => {
      const req = http.request(options, (res) => {
        let body = '';
        res.on('data', chunk => body += chunk);
        res.on('end', () => {
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body: body
          });
        });
      });

      req.on('error', reject);
      req.end();
    });
  }

  /**
   * Make HTTPS request helper
   */
  static async httpsRequest(options: https.RequestOptions): Promise<{statusCode: number | undefined, headers: http.IncomingHttpHeaders, body: string}> {
    return new Promise((resolve, reject) => {
      const req = https.request(options, (res) => {
        let body = '';
        res.on('data', chunk => body += chunk);
        res.on('end', () => {
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body: body
          });
        });
      });

      req.on('error', reject);
      req.end();
    });
  }
}