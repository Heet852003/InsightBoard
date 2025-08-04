/**
 * SDK Configuration
 */
export interface Config {
  /** API Key for authentication */
  apiKey: string;
  /** API URL for sending events */
  apiUrl: string;
  /** Interval in milliseconds to automatically flush events */
  flushInterval: number;
  /** Maximum number of events to queue before forcing a flush */
  maxQueueSize: number;
  /** Enable debug logging */
  debug: boolean;
}

/**
 * Options for tracking an event
 */
export interface EventOptions {
  /** Override the user ID for this specific event */
  userId?: string;
  /** Override the timestamp for this event */
  timestamp?: string;
}

/**
 * Single analytics event
 */
export interface Event {
  /** User identifier */
  user_id: string;
  /** Event name */
  event: string;
  /** Event timestamp in ISO format */
  timestamp: string;
  /** Event properties */
  props: Record<string, any>;
}

/**
 * Batch of events to send to the server
 */
export interface EventBatch {
  /** List of events */
  events: Event[];
}