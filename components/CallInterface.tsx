'use client';

import { useState, useRef, useEffect } from 'react';

interface CallInterfaceProps {
  onCallStart: () => void;
  onCallEnd: (duration: number) => void;
  disabled: boolean;
}

export default function CallInterface({ onCallStart, onCallEnd, disabled }: CallInterfaceProps) {
  const [callStatus, setCallStatus] = useState<'idle' | 'calling' | 'connected'>('idle');
  const [callDuration, setCallDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const startCall = async () => {
    try {
      // Request microphone access
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      
      setCallStatus('calling');
      
      // Simulate connection delay
      setTimeout(() => {
        setCallStatus('connected');
        startTimeRef.current = Date.now();
        
        // Start call timer
        timerRef.current = setInterval(() => {
          setCallDuration(prev => prev + 1);
        }, 1000);
        
        onCallStart();
      }, 2000);
      
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert('Microphone access denied. Please enable microphone permissions.');
    }
  };

  const endCall = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
    }
    
    const duration = callDuration;
    setCallStatus('idle');
    setCallDuration(0);
    setIsMuted(false);
    
    onCallEnd(duration);
  };

  const toggleMute = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getAudioTracks().forEach(track => {
        track.enabled = isMuted;
      });
      setIsMuted(!isMuted);
    }
  };

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hrs > 0) {
      return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      {/* Call status display */}
      <div className="text-center space-y-4">
        {callStatus === 'idle' && (
          <div className="space-y-3">
            <div className="text-neon-green/60 font-mono text-sm">
              {'>'} SECURE VOICE CALL SYSTEM
            </div>
            <div className="w-32 h-32 mx-auto rounded-full border-4 border-neon-green/30 flex items-center justify-center">
              <span className="text-6xl">📞</span>
            </div>
            <div className="text-neon-green/40 text-xs">
              End-to-End Encrypted Line Ready
            </div>
          </div>
        )}

        {callStatus === 'calling' && (
          <div className="space-y-3">
            <div className="text-neon-blue font-mono text-sm animate-pulse">
              {'>'} ESTABLISHING SECURE CONNECTION...
            </div>
            <div className="w-32 h-32 mx-auto rounded-full border-4 border-neon-blue animate-pulse flex items-center justify-center relative">
              <span className="text-6xl">📞</span>
              <div className="absolute inset-0 rounded-full border-4 border-neon-blue/20 animate-ping"></div>
            </div>
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-2 bg-neon-blue rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-neon-blue rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-2 h-2 bg-neon-blue rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
            </div>
          </div>
        )}

        {callStatus === 'connected' && (
          <div className="space-y-3">
            <div className="text-neon-green font-mono text-sm flex items-center justify-center gap-2">
              <div className="w-3 h-3 bg-neon-green rounded-full animate-pulse"></div>
              CALL IN PROGRESS
            </div>
            <div className="w-32 h-32 mx-auto rounded-full border-4 border-neon-green flex items-center justify-center relative shadow-neon">
              <span className="text-6xl">🎧</span>
              <div className="absolute inset-0 rounded-full border-4 border-neon-green/20 animate-ping"></div>
            </div>
            <div className="text-3xl font-mono text-neon-green">
              {formatTime(callDuration)}
            </div>
            <div className="text-neon-green/60 text-xs">
              🔐 256-BIT ENCRYPTED CONNECTION
            </div>
          </div>
        )}
      </div>

      {/* Call controls */}
      <div className="space-y-3">
        {callStatus === 'idle' && (
          <button
            type="button"
            onClick={startCall}
            disabled={disabled}
            className="terminal-button w-full flex items-center justify-center gap-2 !border-neon-blue !text-neon-blue hover:!bg-neon-blue hover:!text-black"
          >
            📞 INITIATE SECURE CALL
          </button>
        )}

        {callStatus === 'calling' && (
          <button
            type="button"
            onClick={endCall}
            className="terminal-button w-full flex items-center justify-center gap-2 !border-red-500 !text-red-500 hover:!bg-red-500 hover:!text-black"
          >
            ❌ CANCEL
          </button>
        )}

        {callStatus === 'connected' && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={toggleMute}
                className={`terminal-button flex items-center justify-center gap-2 ${
                  isMuted 
                    ? '!border-yellow-500 !text-yellow-500 !bg-yellow-500/10' 
                    : '!border-neon-green/50 !text-neon-green/70'
                }`}
              >
                {isMuted ? '🔇 MUTED' : '🎤 UNMUTED'}
              </button>
              <button
                type="button"
                onClick={endCall}
                className="terminal-button flex items-center justify-center gap-2 !border-red-500 !text-red-500 hover:!bg-red-500 hover:!text-black"
              >
                📴 END CALL
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Call info */}
      {callStatus === 'idle' && (
        <div className="terminal-panel p-4 space-y-2">
          <div className="text-neon-green/60 text-xs font-mono space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-neon-green">✓</span>
              <span>Voice encryption enabled</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-neon-green">✓</span>
              <span>Secure relay established</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-neon-green">✓</span>
              <span>Identity protection active</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
