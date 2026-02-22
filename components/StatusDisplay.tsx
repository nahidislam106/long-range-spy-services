'use client';

import { useState } from 'react';

interface StatusDisplayProps {
  status: 'idle' | 'encrypting' | 'sending' | 'delivered' | 'error';
  encodedMessage?: string;
  errorMessage?: string;
}

export default function StatusDisplay({ 
  status, 
  encodedMessage, 
  errorMessage 
}: StatusDisplayProps) {
  const [showDecoded, setShowDecoded] = useState(false);

  const getStatusConfig = () => {
    switch (status) {
      case 'encrypting':
        return {
          color: 'text-neon-blue border-neon-blue',
          icon: '🔐',
          text: 'ENCRYPTING MESSAGE...',
          description: 'Applying 256-bit encryption algorithm'
        };
      case 'sending':
        return {
          color: 'text-neon-blue border-neon-blue',
          icon: '📡',
          text: 'TRANSMITTING...',
          description: 'Sending via secure channel'
        };
      case 'delivered':
        return {
          color: 'text-neon-green border-neon-green',
          icon: '✓',
          text: 'MESSAGE DELIVERED',
          description: 'Transmission successful'
        };
      case 'error':
        return {
          color: 'text-neon-red border-neon-red',
          icon: '✗',
          text: 'TRANSMISSION FAILED',
          description: errorMessage || 'Unknown error occurred'
        };
      default:
        return {
          color: 'text-neon-green/50 border-neon-green/50',
          icon: '🛡️',
          text: 'SYSTEM READY',
          description: 'Awaiting message input'
        };
    }
  };

  const config = getStatusConfig();

  return (
    <div className="space-y-4">
      {/* Status badge */}
      <div className={`status-badge ${config.color}`}>
        <span className="text-lg">{config.icon}</span>
        <span className="font-bold tracking-wider">{config.text}</span>
      </div>

      {/* Status description */}
      <div className="text-sm text-neon-green/60 font-mono">
        {config.description}
      </div>

      {/* Encoded message display */}
      {status === 'delivered' && encodedMessage && (
        <div className="terminal-panel space-y-3 animate-pulse-slow">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-neon-green">
              🔐 ENCRYPTED PAYLOAD:
            </span>
            <button
              onClick={() => setShowDecoded(!showDecoded)}
              className="text-xs text-neon-blue hover:text-neon-green transition-colors px-3 py-1 border border-neon-blue/30 rounded"
            >
              {showDecoded ? '👁️ HIDE DECODED' : '👁️ SHOW DECODED'}
            </button>
          </div>
          
          <div className="bg-black/70 p-4 rounded border border-neon-green/30 font-mono text-xs break-all">
            <div className="text-neon-green/70 mb-2">Base64:</div>
            <div className="text-neon-green">{encodedMessage}</div>
          </div>

          {showDecoded && (
            <div className="bg-black/70 p-4 rounded border border-neon-blue/30 font-mono text-xs break-all animate-pulse">
              <div className="text-neon-blue/70 mb-2">Decoded:</div>
              <div className="text-neon-blue">
                {Buffer.from(encodedMessage, 'base64').toString('utf-8')}
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 text-xs text-neon-green/40">
            <span className="w-2 h-2 bg-neon-green rounded-full animate-pulse"></span>
            <span>Message successfully transmitted to Telegram</span>
          </div>
        </div>
      )}

      {/* Error display */}
      {status === 'error' && errorMessage && (
        <div className="terminal-panel bg-neon-red/5 border-neon-red/30">
          <div className="text-sm text-neon-red font-mono">
            ⚠️ ERROR: {errorMessage}
          </div>
          <div className="text-xs text-neon-red/60 mt-2">
            Please check your configuration and try again
          </div>
        </div>
      )}
    </div>
  );
}
