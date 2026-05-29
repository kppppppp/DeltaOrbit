import React, { useEffect, useState, useRef } from 'react';
import { Volume2, VolumeX, Orbit } from 'lucide-react';

const AudioAmbience = ({ volume = 0.3, transitionTrigger = 0 }) => {
  const [isMuted, setIsMuted] = useState(true);
  const audioCtxRef = useRef(null);
  const humOscRef = useRef(null);
  const humGainRef = useRef(null);
  const isFirstMount = useRef(true);

  // Sync mute state globally for hover sound integration
  useEffect(() => {
    window.delta_audio_enabled = !isMuted;
  }, [isMuted]);

  // 1. Initialize HTML5 Audio Context
  const initAudio = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
  };

  // 2. Synthesize Cinematic Section Transition Whoosh Sweep
  const playTransitionSweep = () => {
    if (isMuted || !audioCtxRef.current) return;

    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    // Node chain: Oscillator -> Bandpass Filter -> Lowpass Filter -> Gain -> Destination
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const bandpass = ctx.createBiquadFilter();
    const lowpass = ctx.createBiquadFilter();

    osc.connect(bandpass);
    bandpass.connect(lowpass);
    lowpass.connect(gainNode);
    gainNode.connect(ctx.destination);

    // Deep triangular synth shape
    osc.type = 'triangle';
    
    // Frequency starts deep, sweeps up, and decays down
    osc.frequency.setValueAtTime(65, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(320, ctx.currentTime + 0.35);
    osc.frequency.exponentialRampToValueAtTime(45, ctx.currentTime + 0.9);

    // Bandpass sweep to filter frequencies in the center
    bandpass.type = 'bandpass';
    bandpass.Q.setValueAtTime(3.0, ctx.currentTime);
    bandpass.frequency.setValueAtTime(100, ctx.currentTime);
    bandpass.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.35);
    bandpass.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.95);

    // Lowpass filter to keep the sweep heavy and dark
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(400, ctx.currentTime);

    // Gain automation (fade-in, peek, slow ease decay)
    gainNode.gain.setValueAtTime(0.001, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(volume * 0.9, ctx.currentTime + 0.25);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.95);

    osc.start();
    osc.stop(ctx.currentTime + 1.0);
  };

  // 3. Play Cyber Hover & Click Blips
  const playClickSound = (type = 'click') => {
    if (isMuted || !audioCtxRef.current) return;
    
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'hover') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(900, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1400, ctx.currentTime + 0.05);
      
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1800, ctx.currentTime);

      gain.gain.setValueAtTime(volume * 0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.06);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(140, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(35, ctx.currentTime + 0.12);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(500, ctx.currentTime);

      gain.gain.setValueAtTime(volume * 0.7, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);

      const snapOsc = ctx.createOscillator();
      const snapGain = ctx.createGain();
      snapOsc.connect(snapGain);
      snapGain.connect(ctx.destination);
      snapOsc.type = 'triangle';
      snapOsc.frequency.setValueAtTime(2000, ctx.currentTime);
      snapOsc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.015);
      snapGain.gain.setValueAtTime(volume * 0.2, ctx.currentTime);
      snapGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.015);
      
      snapOsc.start();
      snapOsc.stop(ctx.currentTime + 0.02);

      osc.start();
      osc.stop(ctx.currentTime + 0.16);
    }
  };

  // 4. Reactive Transition Listener
  // Whenever App passes a new index, trigger the sweeps (skip first initial load)
  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    playTransitionSweep();
  }, [transitionTrigger]);

  // 5. Sound controls & ambient drones
  const handleToggleMute = () => {
    initAudio();
    const nextMute = !isMuted;
    setIsMuted(nextMute);

    const ctx = audioCtxRef.current;
    
    if (!nextMute) {
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        // Pulsating drone hum
        osc.type = 'sine';
        osc.frequency.setValueAtTime(55, ctx.currentTime);
        
        const modulator = ctx.createOscillator();
        const modulatorGain = ctx.createGain();
        modulator.connect(modulatorGain);
        modulatorGain.connect(osc.frequency);
        modulator.frequency.setValueAtTime(0.2, ctx.currentTime); 
        modulatorGain.gain.setValueAtTime(2.5, ctx.currentTime); 
        modulator.start();

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(100, ctx.currentTime);
        gain.gain.setValueAtTime(volume * 0.08, ctx.currentTime);

        osc.start();
        
        humOscRef.current = osc;
        humGainRef.current = gain;
      } catch (e) {
        console.warn("AudioContextdrone issue: ", e);
      }
    } else {
      if (humOscRef.current) {
        try { humOscRef.current.stop(); } catch(e){}
        humOscRef.current = null;
      }
      if (humGainRef.current) {
        humGainRef.current.disconnect();
        humGainRef.current = null;
      }
    }
  };

  useEffect(() => {
    const handleGlobalClick = (e) => {
      if (e.target.closest('a, button, .cyber-btn, .bento-card, .faq-header, select')) {
        playClickSound('click');
      }
    };

    const handleGlobalMouseOver = (e) => {
      if (e.target.closest('a, button, .cyber-btn')) {
        playClickSound('hover');
      }
    };

    window.addEventListener('click', handleGlobalClick);
    window.addEventListener('mouseover', handleGlobalMouseOver);

    return () => {
      window.removeEventListener('click', handleGlobalClick);
      window.removeEventListener('mouseover', handleGlobalMouseOver);
      if (humOscRef.current) {
        try { humOscRef.current.stop(); } catch(e){}
      }
    };
  }, [isMuted, volume]);

  return (
    <div
      className="audio-widget-container"
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 9999,
        pointerEvents: 'auto'
      }}
    >
      <button
        onClick={handleToggleMute}
        className="glass-panel"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '10px 18px',
          border: '1px solid var(--glass-border)',
          borderRadius: '100px',
          color: isMuted ? 'var(--text-secondary)' : 'var(--accent-cyan)',
          background: 'var(--glass-bg)',
          fontSize: '0.85rem',
          fontWeight: '600',
          fontFamily: 'var(--font-display)',
          boxShadow: isMuted ? 'none' : '0 0 20px rgba(0, 242, 254, 0.35)',
          borderColor: isMuted ? 'var(--glass-border)' : 'rgba(0, 242, 254, 0.5)',
          transition: 'var(--transition-smooth)',
          outline: 'none',
        }}
      >
        {isMuted ? (
          <>
            <VolumeX size={16} />
            <span style={{ fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Sound Off
            </span>
          </>
        ) : (
          <>
            <Volume2 size={16} className="pulse-icon" />
            <div 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '2.5px', 
                height: '11px', 
                padding: '0 2px' 
              }}
            >
              {[1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  style={{
                    width: '2px',
                    height: '100%',
                    background: 'var(--accent-cyan)',
                    borderRadius: '1px',
                    display: 'inline-block',
                    animation: `equalizer-anim 0.8s ease infinite alternate`,
                    animationDelay: `${i * 0.15}s`
                  }}
                />
              ))}
            </div>
            <span style={{ fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Sound On
            </span>
            <Orbit 
              size={12} 
              className="pulse-icon" 
              style={{ 
                marginLeft: '4px', 
                color: 'var(--accent-magenta)',
                animation: 'spin 4s linear infinite'
              }} 
            />
          </>
        )}
      </button>

      <style>{`
        @keyframes equalizer-anim {
          0% { transform: scaleY(0.2); }
          100% { transform: scaleY(1.15); }
        }
        .pulse-icon {
          animation: pulse-glow 1.5s infinite;
        }
        @keyframes spin {
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default AudioAmbience;
