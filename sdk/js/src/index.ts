import { Config, EventOptions, Event, EventBatch } from './types';
import { StorageManager } from './storage';
import { NetworkManager } from './network';

class InsightBoard {
  private config: Config;
  private storage: StorageManager;
  private network: NetworkManager;
  private userId: string | null = null;
  private queue: Event[] = [];
  private flushInterval: number | null = null;
  private isInitialized = false;

  constructor(config: Partial<Config> = {}) {
    // Default configuration
    this.config = {
      apiKey: '',
      apiUrl: 'https://api.insightboard.io/track',
      flushInterval: 5000, // 5 seconds
      maxQueueSize: 100,
      debug: false,
      ...config
    };

    this.storage = new StorageManager(this.config.debug);
    this.network = new NetworkManager(this.config.apiUrl, this.config.apiKey, this.config.debug);
    
    // Load any stored events from previous sessions
    this.loadStoredEvents();
  }

  /**
   * Initialize the SDK with user ID and configuration
   */
  public init(userId: string, config: Partial<Config> = {}): void {
    this.userId = userId;
    this.config = { ...this.config, ...config };
    
    // Start the flush interval
    this.startFlushInterval();
    
    this.isInitialized = true;
    this.log('InsightBoard SDK initialized');
    
    // Flush any events that were tracked before initialization
    if (this.queue.length > 0) {
      this.flush();
    }
  }

  /**
   * Track an event
   */
  public track(eventName: string, properties: Record<string, any> = {}, options: EventOptions = {}): void {
    if (!eventName) {
      this.log('Event name is required', 'error');
      return;
    }

    const event: Event = {
      user_id: this.userId || options.userId || 'anonymous',
      event: eventName,
      timestamp: options.timestamp || new Date().toISOString(),
      props: properties
    };

    this.queue.push(event);
    this.log(`Event tracked: ${eventName}`);

    // Auto-flush if queue is full
    if (this.queue.length >= this.config.maxQueueSize) {
      this.flush();
    }
  }

  /**
   * Manually flush events to the server
   */
  public flush(): void {
    if (this.queue.length === 0) {
      return;
    }

    const events = [...this.queue];
    this.queue = [];

    // Store events in case sending fails
    this.storeEvents(events);

    // Send events to the server
    this.sendEvents(events);
  }

  /**
   * Set user ID
   */
  public setUserId(userId: string): void {
    this.userId = userId;
    this.log(`User ID set: ${userId}`);
  }

  /**
   * Reset the SDK state
   */
  public reset(): void {
    this.userId = null;
    this.queue = [];
    this.storage.clear();
    this.log('SDK reset');
  }

  /**
   * Start the flush interval
   */
  private startFlushInterval(): void {
    if (this.flushInterval !== null) {
      clearInterval(this.flushInterval);
    }

    this.flushInterval = window.setInterval(() => {
      this.flush();
    }, this.config.flushInterval);
  }

  /**
   * Load stored events from previous sessions
   */
  private loadStoredEvents(): void {
    const storedEvents = this.storage.getEvents();
    if (storedEvents.length > 0) {
      this.queue = [...storedEvents, ...this.queue];
      this.storage.clear();
      this.log(`Loaded ${storedEvents.length} stored events`);
    }
  }

  /**
   * Store events in case sending fails
   */
  private storeEvents(events: Event[]): void {
    this.storage.storeEvents(events);
  }

  /**
   * Send events to the server
   */
  private sendEvents(events: Event[]): void {
    const batch: EventBatch = {
      events
    };

    this.network.sendEvents(batch)
      .then(() => {
        // Clear stored events on success
        this.storage.clear();
        this.log(`Sent ${events.length} events to server`);
      })
      .catch((error) => {
        this.log(`Failed to send events: ${error.message}`, 'error');
        // Events are already stored, they will be retried next time
      });
  }

  /**
   * Log messages if debug mode is enabled
   */
  private log(message: string, level: 'log' | 'error' = 'log'): void {
    if (this.config.debug) {
      if (level === 'error') {
        console.error(`[InsightBoard] ${message}`);
      } else {
        console.log(`[InsightBoard] ${message}`);
      }
    }
  }
}

// Create a singleton instance
const instance = new InsightBoard();

// For CommonJS / UMD compatibility
export default instance;
export { InsightBoard };