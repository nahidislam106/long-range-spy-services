/**
 * Utility functions for LONG RANGE SPY SERVICES
 */

/**
 * Encode a message to Base64
 */
export function encodeMessage(message: string): string {
  if (typeof window !== 'undefined') {
    return btoa(message);
  }
  return Buffer.from(message).toString('base64');
}

/**
 * Decode a Base64 message
 */
export function decodeMessage(encodedMessage: string): string {
  if (typeof window !== 'undefined') {
    return atob(encodedMessage);
  }
  return Buffer.from(encodedMessage, 'base64').toString('utf-8');
}

/**
 * Format timestamp in spy-themed format
 */
export function formatTimestamp(date: Date = new Date()): string {
  return `[${date.toISOString()}]`;
}

/**
 * Generate random hex string (for effects)
 */
export function generateRandomHex(length: number = 32): string {
  return Array.from({ length }, () => 
    Math.floor(Math.random() * 16).toString(16)
  ).join('');
}

/**
 * Sanitize message input
 */
export function sanitizeMessage(message: string): string {
  return message.trim().replace(/[\r\n]+/g, ' ');
}

/**
 * Calculate Base64 size
 */
export function calculateBase64Size(text: string): number {
  return Math.ceil(text.length * 4 / 3);
}

/**
 * Delay helper for animations
 */
export function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
