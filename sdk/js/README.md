# InsightBoard JavaScript SDK

A lightweight JavaScript SDK for tracking user events and analytics with InsightBoard.

## Installation

### NPM

```bash
npm install insightboard-sdk
```

### CDN

```html
<script src="https://cdn.jsdelivr.net/npm/insightboard-sdk/dist/insightboard.min.js"></script>
```

## Usage

### Basic Usage

```javascript
// Import the SDK (if using npm)
import InsightBoard from 'insightboard-sdk';

// Initialize with your API key
InsightBoard.init('user-123', {
  apiKey: 'your-api-key',
  debug: true // Enable debug logging
});

// Track an event
InsightBoard.track('button_click', {
  button_id: 'signup',
  plan: 'premium'
});
```

### Advanced Usage

```javascript
// Configure the SDK
InsightBoard.init('user-123', {
  apiKey: 'your-api-key',
  apiUrl: 'https://your-custom-endpoint.com/track',
  flushInterval: 10000, // 10 seconds
  maxQueueSize: 50,
  debug: true
});

// Track events with custom timestamp
InsightBoard.track('page_view', {
  page: '/home',
  referrer: document.referrer
}, {
  timestamp: new Date().toISOString()
});

// Manually flush events
InsightBoard.flush();

// Change user ID
InsightBoard.setUserId('new-user-456');

// Reset the SDK state
InsightBoard.reset();
```

## API Reference

### `init(userId, config)`

Initializes the SDK with a user ID and configuration options.

- `userId` (string): The ID of the current user
- `config` (object): Configuration options
  - `apiKey` (string): Your InsightBoard API key
  - `apiUrl` (string): The endpoint URL for sending events
  - `flushInterval` (number): Milliseconds between automatic flushes
  - `maxQueueSize` (number): Maximum events to queue before forcing a flush
  - `debug` (boolean): Enable debug logging

### `track(eventName, properties, options)`

Tracks an event with the specified name and properties.

- `eventName` (string): The name of the event
- `properties` (object): Properties associated with the event
- `options` (object): Optional settings
  - `userId` (string): Override the user ID for this event
  - `timestamp` (string): ISO timestamp for the event

### `flush()`

Manually sends all queued events to the server.

### `setUserId(userId)`

Updates the user ID for subsequent events.

### `reset()`

Resets the SDK state, clearing the user ID and event queue.

## License

MIT