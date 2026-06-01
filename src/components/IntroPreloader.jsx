import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const IntroPreloader = ({ onComplete, volume = 0.3 }) => {
  const [progress, setProgress] = useState(0);
  const [telemetryText, setTelemetryText] = useState('ESTABLISHING SECURE CONNECTION...');
  const [showShockwave, setShowShockwave] = useState(false);

  // 1. Synthesize Futuristic Startup Portal Chime
  const playStartupChime = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();

      // Pentatonic cyber chime synthesizer (Major 7th chord: C4, E4, G4, B4)
      const notes = [261.63, 329.63, 392.00, 493.88]; 
      
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.12);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1500, ctx.currentTime);

        // Slow fade out
        gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.12);
        gain.gain.linearRampToValueAtTime(volume * 0.25, ctx.currentTime + idx * 0.12 + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.12 + 1.2);

        osc.start(ctx.currentTime + idx * 0.12);
        osc.stop(ctx.currentTime + idx * 0.12 + 1.3);
      });

      // Synthesize heavy deep space sweep layer
      const sweepOsc = ctx.createOscillator();
      const sweepGain = ctx.createGain();
      const sweepFilter = ctx.createBiquadFilter();

      sweepOsc.connect(sweepFilter);
      sweepFilter.connect(sweepGain);
      sweepGain.connect(ctx.destination);

      sweepOsc.type = 'sine';
      sweepOsc.frequency.setValueAtTime(45, ctx.currentTime);
      sweepOsc.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.6);

      sweepFilter.type = 'lowpass';
      sweepFilter.frequency.setValueAtTime(180, ctx.currentTime);

      sweepGain.gain.setValueAtTime(0.001, ctx.currentTime);
      sweepGain.gain.linearRampToValueAtTime(volume * 0.45, ctx.currentTime + 0.3);
      sweepGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.85);

      sweepOsc.start();
      sweepOsc.stop(ctx.currentTime + 0.9);
      
    } catch (e) {
      console.warn("Web Audio preloader issue: ", e);
    }
  };

  // 2. Manage Progress Telemetry & Status Codes
  useEffect(() => {
    // Incremental progress counter
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        const delta = Math.floor(Math.random() * 8) + 4;
        return Math.min(100, prev + delta);
      });
    }, 100);

    return () => clearInterval(progressInterval);
  }, []);

  // Telemetry text transitions
  useEffect(() => {
    if (progress >= 30 && progress < 60) {
      setTelemetryText('INITIALIZING ORBITAL SYSTEM CHANNELS...');
    } else if (progress >= 60 && progress < 85) {
      setTelemetryText('DECRYPTING BRAND ASSETS // CORE.BIN...');
    } else if (progress >= 85 && progress < 100) {
      setTelemetryText('SYNCING 3D PERSPECTIVE ENVIRONMENT...');
    } else if (progress === 100) {
      setTelemetryText('SYSTEM ON-LINE // CHANNELS STABLE');
      
      // Trigger cinematic shockwave flash
      setShowShockwave(true);
      
      // Play chime when system goes online
      playStartupChime();

      // Allow 600ms for user to admire "100%" and chime, then exit
      const exitTimeout = setTimeout(() => {
        onComplete();
      }, 700);
      return () => clearTimeout(exitTimeout);
    }
  }, [progress]);

  // Dynamic scaling and opacity coordinates based on loading telemetry progress
  const outerScale = Math.max(1, 3.2 - (progress / 100) * 2.2); // Scales down from 3.2 to 1.0
  const outerOpacity = Math.min(1, progress / 100);
  
  const innerScale = Math.min(1, 0.15 + (progress / 100) * 0.85); // Scales up from 0.15 to 1.0
  const innerOpacity = Math.min(1, progress / 100);

  const coreScale = progress < 30 ? 0 : (progress - 30) / 70; // Core gradually scales up
  const coreOpacity = progress < 30 ? 0 : (progress - 30) / 70;

  // Orbit radius spirals inward: starts at 160px and converges to 0px at 100%
  const orbitRadius = `${160 * (1 - progress / 100)}px`;
  const satellitesOpacity = progress === 100 ? 0 : 0.85;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0, 
        y: -100, 
        scale: 1.05,
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
      }}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: '#030306',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 99999,
        overflow: 'hidden'
      }}
    >
      {/* 3. Deep space coordinate overlay grid */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 
            'linear-gradient(rgba(255, 255, 255, 0.005) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.005) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          pointerEvents: 'none',
          zIndex: 1
        }}
      />

      {/* Cyber ambient glow orb */}
      <div 
        style={{
          position: 'absolute',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(0, 242, 254, 0.1) 0%, transparent 70%)',
          filter: 'blur(40px)',
          zIndex: 0
        }}
      />

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem', zIndex: 2 }}>
        
        {/* Glowing Self-Assembling Logo */}
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '120px', height: '120px' }}>
          
          {/* Shockwave Blast ring on merger */}
          {showShockwave && (
            <motion.div
              initial={{ scale: 0.2, opacity: 1, border: '3px solid var(--accent-cyan)' }}
              animate={{ scale: 3.5, opacity: 0, border: '0px solid var(--accent-cyan)' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                pointerEvents: 'none',
                boxShadow: '0 0 20px var(--accent-cyan), inset 0 0 20px var(--accent-cyan)'
              }}
            />
          )}

          {/* Central Flash Flare on merger */}
          {showShockwave && (
            <motion.div
              initial={{ scale: 0.1, opacity: 1 }}
              animate={{ scale: 2.2, opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              style={{
                position: 'absolute',
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                background: '#fff',
                filter: 'blur(10px)',
                pointerEvents: 'none'
              }}
            />
          )}

          {/* Spiraling Satellite 1 */}
          <div
            className="assembling-satellite sat-1"
            style={{
              '--orbit-radius': orbitRadius,
              opacity: satellitesOpacity,
              position: 'absolute',
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: 'var(--accent-cyan)',
              boxShadow: '0 0 10px var(--accent-cyan)'
            }}
          />

          {/* Spiraling Satellite 2 */}
          <div
            className="assembling-satellite sat-2"
            style={{
              '--orbit-radius': orbitRadius,
              opacity: satellitesOpacity,
              position: 'absolute',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: 'var(--accent-magenta)',
              boxShadow: '0 0 8px var(--accent-magenta)'
            }}
          />

          {/* Spiraling Satellite 3 */}
          <div
            className="assembling-satellite sat-3"
            style={{
              '--orbit-radius': orbitRadius,
              opacity: satellitesOpacity,
              position: 'absolute',
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: 'var(--accent-blue)',
              boxShadow: '0 0 8px var(--accent-blue)'
            }}
          />

          {/* Rotating outer dashes ring (converges from large scale) */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              border: '2px dashed rgba(0, 242, 254, 0.35)',
              borderRadius: '50%',
              boxShadow: '0 0 15px rgba(0, 242, 254, 0.05)',
              transform: `scale(${outerScale})`,
              opacity: outerOpacity,
              transition: 'transform 0.15s ease-out, opacity 0.15s ease-out'
            }}
          />

          {/* Reverse rotating inner magenta dashes ring (converges from small scale) */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute',
              width: '80%',
              height: '80%',
              border: '1.5px dashed rgba(225, 0, 255, 0.3)',
              borderRadius: '50%',
              transform: `scale(${innerScale})`,
              opacity: innerOpacity,
              transition: 'transform 0.15s ease-out, opacity 0.15s ease-out'
            }}
          />

          {/* Glowing central logo (grows between 30% and 100% progress) */}
          <img 
            src="/dol.png" 
            alt="DeltaOrbit Logo" 
            style={{ 
              height: '120px',
              filter: `drop-shadow(0 0 ${8 * coreOpacity}px var(--accent-cyan))`,
              transform: `scale(${coreScale})`,
              opacity: coreOpacity,
              transition: 'transform 0.2s ease-out, opacity 0.2s ease-out',
              animation: progress === 100 ? 'pulse-glow 1.5s infinite alternate' : 'spin 12s linear infinite'
            }} 
          />

        </div>

        {/* Brand Text */}
        <div style={{ textAlign: 'center' }}>
          <h1 
            style={{ 
              fontSize: '2.5rem', 
              fontFamily: 'var(--font-display)', 
              letterSpacing: '-0.02em', 
              color: '#fff',
              fontWeight: 900
            }}
          >
            Delta<span style={{ color: 'var(--accent-cyan)' }}>Orbit</span>
          </h1>
          <span 
            style={{ 
              fontSize: '0.75rem', 
              color: 'var(--text-secondary)', 
              fontFamily: 'monospace', 
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              display: 'block',
              marginTop: '4px',
              marginLeft: '0.3em'
            }}
          >
            Tech & Media
          </span>
        </div>

        {/* Progress Metrics & Status Logs */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', width: '320px', marginTop: '1.5rem' }}>
          
          {/* Progress Percent */}
          <span 
            style={{ 
              fontFamily: 'monospace', 
              fontSize: '1rem', 
              fontWeight: 'bold', 
              color: 'var(--accent-cyan)',
              textShadow: '0 0 8px rgba(0, 242, 254, 0.3)'
            }}
          >
            {progress}%
          </span>

          {/* Glass progress bar */}
          <div 
            style={{ 
              width: '100%', 
              height: '2px', 
              background: 'rgba(255, 255, 255, 0.05)', 
              borderRadius: '100px', 
              overflow: 'hidden',
              border: '1px solid rgba(255, 255, 255, 0.02)'
            }}
          >
            <div 
              style={{ 
                width: `${progress}%`, 
                height: '100%', 
                background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-blue))',
                boxShadow: '0 0 10px var(--accent-cyan)',
                transition: 'width 0.15s ease-out'
              }}
            />
          </div>

          {/* Live system logs */}
          <span 
            style={{ 
              fontFamily: 'monospace', 
              fontSize: '0.625rem', 
              color: 'var(--text-secondary)',
              letterSpacing: '0.05em',
              textAlign: 'center',
              display: 'block',
              marginTop: '4px',
              minHeight: '12px'
            }}
          >
            {telemetryText}
          </span>

        </div>

      </div>

      <style>{`
        @keyframes pulse-glow {
          0% { transform: scale(0.95); opacity: 0.8; }
          100% { transform: scale(1.08); opacity: 1; filter: drop-shadow(0 0 14px var(--accent-cyan)); }
        }
        .assembling-satellite {
          transform-origin: center;
          transition: opacity 0.3s ease;
        }
        .sat-1 {
          animation: orbit-cw 2s infinite linear;
        }
        .sat-2 {
          animation: orbit-ccw 2.4s infinite linear;
        }
        .sat-3 {
          animation: orbit-skew 1.8s infinite linear;
        }

        @keyframes orbit-cw {
          0% { transform: rotate(0deg) translateY(var(--orbit-radius)) rotate(0deg); }
          100% { transform: rotate(360deg) translateY(var(--orbit-radius)) rotate(-360deg); }
        }
        @keyframes orbit-ccw {
          0% { transform: rotate(360deg) translateY(var(--orbit-radius)) rotate(-360deg); }
          100% { transform: rotate(0deg) translateY(var(--orbit-radius)) rotate(0deg); }
        }
        @keyframes orbit-skew {
          0% { transform: rotate(120deg) translateX(var(--orbit-radius)) rotate(-120deg); }
          100% { transform: rotate(480deg) translateX(var(--orbit-radius)) rotate(-480deg); }
        }
      `}</style>
    </motion.div>
  );
};

export default IntroPreloader;
