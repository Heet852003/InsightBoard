import { Event } from './types';

/**
 * Storage Manager for handling offline event storage
 */
export class StorageManager {
  private readonly STORAGE_KEY = 'insightboard_events';
  private debug: boolean;

  constructor(debug: boolean = false) {
    this.debug = debug;
  }

  /**
   * Store events in localStorage
   */
  public storeEvents(events: Event[]): void {
    if (!this.isStorageAvailable()) {
      this.log('localStorage is not available', 'error');
      return;
    }

    try {
      // Get existing events
      const existingEvents = this.getEvents();
      
      // Combine with new events
      const allEvents = [...existingEvents, ...events];
      
      // Limit to 1000 events to prevent localStorage overflow
      const limitedEvents = allEvents.slice(-1000);
      
      // Store in localStorage
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(limitedEvents));
      
      this.log(`Stored ${events.length} events (total: ${limitedEvents.length})`);
    } catch (error) {
      this.log(`Failed to store events: ${error instanceof Error ? error.message : String(error)}`, 'error');
    }
  }

  /**
   * Get stored events from localStorage
   */
  public getEvents(): Event[] {
    if (!this.isStorageAvailable()) {
      return [];
    }

    try {
      const storedData = localStorage.getItem(this.STORAGE_KEY);
      if (!storedData) {
        return [];
      }

      return JSON.parse(storedData) as Event[];
    } catch (error) {
      this.log(`Failed to retrieve stored events: ${error instanceof Error ? error.message : String(error)}`, 'error');
      return [];
    }
  }

  /**
   * Clear stored events
   */
  public clear(): void {
    if (!this.isStorageAvailable()) {
      return;
    }

    try {
      localStorage.removeItem(this.STORAGE_KEY);
      this.log('Cleared stored events');
    } catch (error) {
      this.log(`Failed to clear stored events: ${error instanceof Error ? error.message : String(error)}`, 'error');
    }
  }

  /**
   * Check if localStorage is available
   */
  private isStorageAvailable(): boolean {
    try {
      const testKey = '__insightboard_storage_test__';
      localStorage.setItem(testKey, 'test');
      localStorage.removeItem(testKey);
      return true;
    } catch (e) {
      return false;
    }
  }

  /**
   * Log messages if debug mode is enabled
   */
  private log(message: string, level: 'log' | 'error' = 'log'): void {
    if (this.debug) {
      if (level === 'error') {
        console.error(`[InsightBoard:Storage] ${message}`);
      } else {
        console.log(`[InsightBoard:Storage] ${message}`);
      }
    }
  }
}