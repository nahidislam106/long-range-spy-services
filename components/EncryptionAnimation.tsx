'use client';

import { useEffect, useState } from 'react';

interface EncryptionAnimationProps {
  status: 'encrypting' | 'sending';
}

export default function EncryptionAnimation({ status }: EncryptionAnimationProps) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  const encryptionSteps = [
    'Initializing encryption protocol...',
    'Generating RSA key pair...',
    'Applying AES-256 encryption...',
    'Creating secure hash...',
    'Encoding to Base64...',
    'Preparing transmission...',
  ];

  const sendingSteps = [
    'Establishing secure connection...',
    'Authenticating with server...',
    'Transmitting encrypted data...',
    'Verifying delivery...',
  ];

  const steps = status === 'encrypting' ? encryptionSteps : sendingSteps;

  useEffect(() => {
    setProgress(0);
    setCurrentStep(0);

    const duration = status === 'encrypting' ? 2000 : 1500;
    const stepDuration = duration / steps.length;
    
    // Progress bar animation
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + (100 / (duration / 50));
      });
    }, 50);

    // Step animation
    const stepInterval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev >= steps.length - 1) {
          clearInterval(stepInterval);
          return steps.length - 1;
        }
        return prev + 1;
      });
    }, stepDuration);

    return () => {
      clearInterval(progressInterval);
      clearInterval(stepInterval);
    };
  }, [status, steps.length]);

  return (
    <div className="terminal-panel space-y-4 border-neon-blue/30">
      {/* Animation header */}
      <div className="flex items-center gap-3">
        <div className="w-3 h-3 bg-neon-blue rounded-full animate-pulse"></div>
        <span className="text-neon-blue font-bold tracking-wide">
          {status === 'encrypting' ? '🔐 ENCRYPTION IN PROGRESS' : '📡 TRANSMISSION IN PROGRESS'}
        </span>
      </div>

      {/* Progress bar */}
      <div className="encryption-bar">
        <div 
          className="encryption-bar-fill transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Progress percentage */}
      <div className="text-right text-neon-blue font-mono text-sm">
        {Math.round(progress)}%
      </div>

      {/* Steps display */}
      <div className="space-y-2 max-h-40 overflow-y-auto">
        {steps.map((step, index) => (
          <div
            key={index}
            className={`flex items-start gap-2 text-sm font-mono transition-all duration-300 ${
              index <= currentStep 
                ? 'text-neon-green opacity-100' 
                : 'text-neon-green/30 opacity-50'
            }`}
          >
            <span className="mt-1">
              {index < currentStep ? '✓' : index === currentStep ? '⚡' : '○'}
            </span>
            <span className={index === currentStep ? 'animate-pulse' : ''}>
              {step}
            </span>
          </div>
        ))}
      </div>

      {/* Random data stream effect */}
      <div className="bg-black/70 p-3 rounded border border-neon-blue/20 font-mono text-xs overflow-hidden">
        <div className="text-neon-blue/60 whitespace-nowrap overflow-hidden animate-pulse">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="glitch">
              {Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
