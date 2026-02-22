'use client';

import { useState } from 'react';
import MessageInput from '@/components/MessageInput';
import StatusDisplay from '@/components/StatusDisplay';
import EncryptionAnimation from '@/components/EncryptionAnimation';
import BinaryBackground from '@/components/BinaryBackground';

type Status = 'idle' | 'encrypting' | 'sending' | 'delivered' | 'error';

export default function Home() {
  const [status, setStatus] = useState<Status>('idle');
  const [encodedMessage, setEncodedMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleSendMessage = async (message: string) => {
    setErrorMessage('');
    setEncodedMessage('');
    setStatus('encrypting');

    // Simulate encryption delay for cinematic effect
    await new Promise(resolve => setTimeout(resolve, 2000));

    setStatus('sending');

    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message');
      }

      setEncodedMessage(data.encoded);
      setStatus('delivered');

      // Reset after 5 seconds
      setTimeout(() => {
        setStatus('idle');
        setEncodedMessage('');
      }, 5000);
    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Unknown error occurred');
      
      // Reset after 5 seconds
      setTimeout(() => {
        setStatus('idle');
        setErrorMessage('');
      }, 5000);
    }
  };

  const handleAudioSend = async (audioBlob: Blob, duration: number) => {
    setErrorMessage('');
    setEncodedMessage('');
    setStatus('encrypting');

    // Simulate encryption delay for cinematic effect
    await new Promise(resolve => setTimeout(resolve, 2000));

    setStatus('sending');

    try {
      const formData = new FormData();
      formData.append('audio', audioBlob, 'voice.webm');
      formData.append('duration', duration.toString());

      const response = await fetch('/api/send-audio', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send voice message');
      }

      setEncodedMessage(`Voice message (${duration}s)`);
      setStatus('delivered');

      // Reset after 5 seconds
      setTimeout(() => {
        setStatus('idle');
        setEncodedMessage('');
      }, 5000);
    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Unknown error occurred');
      
      // Reset after 5 seconds
      setTimeout(() => {
        setStatus('idle');
        setErrorMessage('');
      }, 5000);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 scanline">
      {/* Binary code background */}
      <BinaryBackground />
      
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-green/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-blue/5 rounded-full blur-3xl"></div>
      </div>

      {/* Main container */}
      <div className="relative z-10 w-full max-w-4xl space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-3 h-3 bg-neon-green rounded-full animate-pulse"></div>
            <h1 className="text-5xl md:text-7xl font-bold neon-text tracking-wider">
              LONG RANGE SPY SERVICES
            </h1>
            <div className="w-3 h-3 bg-neon-green rounded-full animate-pulse"></div>
          </div>
          
          <p className="text-neon-green/70 text-sm md:text-base font-mono tracking-wide">
            {'>'} SECURE ENCRYPTED COMMUNICATION SYSTEM v2.0
          </p>
          
          <div className="flex items-center justify-center gap-4 text-xs md:text-sm text-neon-green/50">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-neon-green rounded-full animate-pulse"></span>
              ENCRYPTED
            </span>
            <span>|</span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-neon-green rounded-full animate-pulse"></span>
              SECURE
            </span>
            <span>|</span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-neon-green rounded-full animate-pulse"></span>
              ANONYMOUS
            </span>
          </div>
        </div>

        {/* Main terminal panel */}
        <div className="glass-panel p-8 space-y-6">
          {/* Status display */}
          <StatusDisplay 
            status={status} 
            encodedMessage={encodedMessage}
            errorMessage={errorMessage}
          />

          {/* Encryption animation */}
          {(status === 'encrypting' || status === 'sending') && (
            <EncryptionAnimation status={status} />
          )}

          {/* Message input */}
          <MessageInput 
            onSend={handleSendMessage}
            onAudioSend={handleAudioSend}
            disabled={status !== 'idle'}
          />

          {/* Footer info */}
          <div className="pt-4 border-t border-neon-green/20">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neon-green/40">
              <span>🔐 256-BIT ENCRYPTION ENABLED</span>
              <span>📡 SECURE CHANNEL ACTIVE</span>
              <span>🛡️ IDENTITY PROTECTED</span>
            </div>
          </div>
        </div>

        {/* Bottom decorative elements */}
        <div className="flex justify-center gap-2 text-neon-green/30 text-xs font-mono">
          <span>[</span>
          <span className="animate-pulse">SYSTEM ONLINE</span>
          <span>]</span>
          <span className="mx-2">•</span>
          <span>[</span>
          <span className="animate-pulse">CONNECTION SECURE</span>
          <span>]</span>
        </div>
      </div>

      {/* Corner decorations */}
      <div className="fixed top-4 left-4 text-neon-green/20 text-xs font-mono">
        <div>[CLASSIFIED]</div>
        <div>ACCESS: GRANTED</div>
      </div>
      
      <div className="fixed bottom-4 right-4 text-neon-green/20 text-xs font-mono text-right">
        <div>[TOP SECRET]</div>
        <div>LEVEL: ALPHA-9</div>
      </div>
    </main>
  );
}
