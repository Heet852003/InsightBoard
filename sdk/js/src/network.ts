import { EventBatch } from './types';

/**
 * Network Manager for handling API communication
 */
export class NetworkManager {
  private apiUrl: string;
  private apiKey: string;
  private debug: boolean;

  constructor(apiUrl: string, apiKey: string, debug: boolean = false) {
    this.apiUrl = apiUrl;
    this.apiKey = apiKey;
    this.debug = debug;
  }

  /**
   * Send events to the server
   */
  public async sendEvents(batch: EventBatch): Promise<void> {
    if (!this.apiKey) {
      throw new Error('API key is required');
    }

    if (batch.events.length === 0) {
      return;
    }

    try {
      this.log(`Sending ${batch.events.length} events to ${this.apiUrl}`);

      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
          'X-InsightBoard-SDK-Version': '0.1.0',
        },
        body: JSON.stringify(batch),
        // Use keepalive to ensure the request completes even if the page is unloading
        keepalive: true,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Server responded with ${response.status}: ${errorText}`);
      }

      this.log('Events sent successfully');
    } catch (error) {
      this.log(`Failed to send events: ${error instanceof Error ? error.message : String(error)}`, 'error');
      throw error;
    }
  }

  /**
   * Set a new API URL
   */
  public setApiUrl(apiUrl: string): void {
    this.apiUrl = apiUrl;
  }

  /**
   * Set a new API key
   */
  public setApiKey(apiKey: string): void {
    this.apiKey = apiKey;
  }

  /**
   * Log messages if debug mode is enabled
   */
  private log(message: string, level: 'log' | 'error' = 'log'): void {
    if (this.debug) {
      if (level === 'error') {
        console.error(`[InsightBoard:Network] ${message}`);
      } else {
        console.log(`[InsightBoard:Network] ${message}`);
      }
    }
  }
}