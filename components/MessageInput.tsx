'use client';

import { useState, FormEvent } from 'react';
import AudioRecorder from './AudioRecorder';

interface MessageInputProps {
  onSend: (message: string) => void;
  onAudioSend: (audioBlob: Blob, duration: number) => void;
  disabled: boolean;
}

export default function MessageInput({ onSend, onAudioSend, disabled }: MessageInputProps) {
  const [message, setMessage] = useState('');
  const [mode, setMode] = useState<'text' | 'audio'>('text');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    if (message.trim() && !disabled) {
      onSend(message);
      setMessage('');
    }
  };

  const handleAudioRecorded = (audioBlob: Blob, duration: number) => {
    onAudioSend(audioBlob, duration);
  };

  return (
    <div className="space-y-4">
      {/* Mode selector */}
      <div className="flex gap-2 border-b border-neon-green/20 pb-2">
        <button
          type="button"
          onClick={() => setMode('text')}
          disabled={disabled}
          className={`px-4 py-2 font-mono text-sm transition-all ${
            mode === 'text'
              ? 'text-neon-green border-b-2 border-neon-green'
              : 'text-neon-green/40 hover:text-neon-green/70'
          }`}
        >
          📝 TEXT MESSAGE
        </button>
        <button
          type="button"
          onClick={() => setMode('audio')}
          disabled={disabled}
          className={`px-4 py-2 font-mono text-sm transition-all ${
            mode === 'audio'
              ? 'text-neon-green border-b-2 border-neon-green'
              : 'text-neon-green/40 hover:text-neon-green/70'
          }`}
        >
          🎤 VOICE MESSAGE
        </button>
      </div>

      {mode === 'text' ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Terminal header */}
          <div className="flex items-center gap-2 text-neon-green/60 text-sm mb-2">
            <span>{'>'}</span>
            <span className="font-mono">ENTER SECRET MESSAGE:</span>
            <span className="animate-pulse">_</span>
          </div>

      {/* Message input */}
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-neon-green/60 font-mono">
          $
        </div>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          disabled={disabled}
          placeholder="Type your classified message here..."
          className="terminal-input pl-10"
          maxLength={500}
        />
      </div>

      {/* Character counter */}
      <div className="flex items-center justify-between text-xs text-neon-green/40">
        <span>
          {message.length}/500 characters
        </span>
        {message.length > 0 && (
          <span className="text-neon-blue">
            Base64 size: ~{Math.ceil(message.length * 1.37)} bytes
          </span>
        )}
      </div>

      {/* Submit button */}
      <button
        type="submit"
        disabled={disabled || !message.trim()}
        className="terminal-button w-full"
      >
        {disabled ? (
          <>
            <span className="inline-block animate-pulse">⚡</span>
            PROCESSING...
          </>
        ) : (
          <>
            🚀 ENCRYPT & SEND MESSAGE
          </>
        )}
      </button>

      {/* Keyboard shortcut hint */}
      <div className="text-center text-xs text-neon-green/30 font-mono">
        Press <kbd className="px-2 py-1 bg-neon-green/10 rounded border border-neon-green/30">Enter</kbd> to send
      </div>
    </form>
      ) : (
        <AudioRecorder 
          onAudioRecorded={handleAudioRecorded}
          disabled={disabled}
        />
      )}
    </div>
  );
}
