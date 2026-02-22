'use client';

import { useState, useRef } from 'react';

interface AudioRecorderProps {
  onAudioRecorded: (audioBlob: Blob, duration: number) => void;
  disabled: boolean;
}

export default function AudioRecorder({ onAudioRecorded, disabled }: AudioRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [hasPermission, setHasPermission] = useState(true);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const duration = Math.floor((Date.now() - startTimeRef.current) / 1000);
        onAudioRecorded(audioBlob, duration);
        
        // Stop all tracks
        stream.getTracks().forEach(track => track.stop());
        setRecordingTime(0);
      };

      mediaRecorder.start();
      setIsRecording(true);
      startTimeRef.current = Date.now();
      
      // Update timer every second
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);

      setHasPermission(true);
    } catch (error) {
      console.error('Error accessing microphone:', error);
      setHasPermission(false);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!hasPermission) {
    return (
      <div className="terminal-panel p-4 text-center">
        <p className="text-red-500 text-sm mb-2">🎤 Microphone access denied</p>
        <p className="text-neon-green/60 text-xs">Please enable microphone permissions to record audio</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Recording indicator */}
      {isRecording && (
        <div className="flex items-center justify-center gap-3 text-red-500 animate-pulse">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
          <span className="font-mono">RECORDING: {formatTime(recordingTime)}</span>
          <div className="w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
        </div>
      )}

      {/* Recording controls */}
      <div className="flex gap-4">
        {!isRecording ? (
          <button
            type="button"
            onClick={startRecording}
            disabled={disabled}
            className="terminal-button flex-1 flex items-center justify-center gap-2"
          >
            🎤 START RECORDING
          </button>
        ) : (
          <button
            type="button"
            onClick={stopRecording}
            className="terminal-button flex-1 flex items-center justify-center gap-2 !border-red-500 !text-red-500 hover:!bg-red-500 hover:!text-black"
          >
            ⏹️ STOP & SEND
          </button>
        )}
      </div>

      {/* Info */}
      {!isRecording && (
        <div className="text-center text-xs text-neon-green/40 font-mono">
          Record voice message and send securely
        </div>
      )}
    </div>
  );
}
