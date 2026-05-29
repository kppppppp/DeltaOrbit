import React, { useEffect, useState } from 'react';
import { Settings, X, Cpu, Activity, Info } from 'lucide-react';

const DevControlPanel = ({
  particleCount,
  setParticleCount,
  particleSpeed,
  setParticleSpeed,
  glowOpacity,
  setGlowOpacity,
  gridSize,
  setGridSize,
  showGrid,
  setShowGrid,
  audioVolume,
  setAudioVolume
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [simulatedFps, setSimulatedFps] = useState(60);

  // 1. Keyboard Shortcut Toggle (Ctrl + Shift + D)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    // Dynamic FPS simulation for tech dashboard aesthetic
    const interval = setInterval(() => {
      setSimulatedFps((prev) => {
        const variance = Math.random() * 2.2 - 1.1;
        const target = 60 + variance;
        return parseFloat(Math.min(60.0, Math.max(56.8, target)).toFixed(1));
      });
    }, 1200);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearInterval(interval);
    };
  }, []);

  if (!isOpen) {
    // Return a very small, transparent hidden sensor in the bottom corner of the viewport
    return (
      <div 
        onClick={() => setIsOpen(true)}
        className="interactive-hover"
        style={{
          position: 'fixed',
          bottom: '24px',
          left: '24px',
          width: '16px',
          height: '16px',
          opacity: 0.15,
          cursor: 'pointer',
          zIndex: 9998,
          borderRadius: '50%',
          border: '1px dashed var(--accent-cyan)',
          transition: 'var(--transition-smooth)'
        }}
        title="Open Dev Dashboard (Ctrl+Shift+D)"
      />
    );
  }

  return (
    <div
      className="glass-panel dev-panel"
      style={{
        position: 'fixed',
        top: '80px',
        right: '24px',
        width: '340px',
        zIndex: 99999,
        padding: '1.5rem',
        border: '1px solid rgba(0, 242, 254, 0.25)',
        boxShadow: '0 0 35px rgba(0, 242, 254, 0.15)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
        background: 'rgba(5, 5, 10, 0.92)'
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-cyan)' }}>
          <Settings size={18} className="spin-icon" />
          <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            ORBIT DEV ENGINE
          </h3>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            padding: '2px'
          }}
        >
          <X size={18} />
        </button>
      </div>

      <div style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '0.5rem' }}>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          System Telemetry & Controls. Changes affect background canvas layers and synthesized audio.
        </p>
      </div>

      {/* Telemetry Metrics */}
      <div 
        style={{ 
          background: 'rgba(255, 255, 255, 0.02)', 
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: '8px',
          padding: '10px',
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '8px',
          fontSize: '0.75rem',
          fontFamily: 'monospace'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--accent-cyan)' }}>
          <Cpu size={12} />
          <span>FPS: {simulatedFps}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--accent-magenta)' }}>
          <Activity size={12} />
          <span>NODES: {particleCount}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)', gridColumn: 'span 2' }}>
          <Info size={12} />
          <span>AUDIO ENGINE: unmuted (stereo)</span>
        </div>
      </div>

      {/* Control sliders */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.85rem' }}>
        
        {/* Particle Count */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
            <span>Constellation Nodes</span>
            <span style={{ color: 'var(--accent-cyan)', fontFamily: 'monospace' }}>{particleCount}</span>
          </div>
          <input
            type="range"
            min="10"
            max="400"
            step="5"
            value={particleCount}
            onChange={(e) => setParticleCount(parseInt(e.target.value))}
            style={{ accentColor: 'var(--accent-cyan)', cursor: 'ew-resize' }}
          />
        </div>

        {/* Particle Speed */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
            <span>Vector Speed</span>
            <span style={{ color: 'var(--accent-cyan)', fontFamily: 'monospace' }}>{particleSpeed.toFixed(1)}x</span>
          </div>
          <input
            type="range"
            min="0.2"
            max="4.0"
            step="0.1"
            value={particleSpeed}
            onChange={(e) => setParticleSpeed(parseFloat(e.target.value))}
            style={{ accentColor: 'var(--accent-cyan)', cursor: 'ew-resize' }}
          />
        </div>

        {/* Grid Size */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
            <span>Coordinate Space</span>
            <span style={{ color: 'var(--accent-cyan)', fontFamily: 'monospace' }}>{gridSize}px</span>
          </div>
          <input
            type="range"
            min="30"
            max="120"
            step="5"
            value={gridSize}
            onChange={(e) => setGridSize(parseInt(e.target.value))}
            style={{ accentColor: 'var(--accent-cyan)', cursor: 'ew-resize' }}
          />
        </div>

        {/* Glow Opacity */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
            <span>Atmosphere Intensity</span>
            <span style={{ color: 'var(--accent-cyan)', fontFamily: 'monospace' }}>{(glowOpacity * 100).toFixed(0)}%</span>
          </div>
          <input
            type="range"
            min="0.0"
            max="0.8"
            step="0.05"
            value={glowOpacity}
            onChange={(e) => setGlowOpacity(parseFloat(e.target.value))}
            style={{ accentColor: 'var(--accent-cyan)', cursor: 'ew-resize' }}
          />
        </div>

        {/* Audio Volume */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
            <span>Synth Feedback Gain</span>
            <span style={{ color: 'var(--accent-cyan)', fontFamily: 'monospace' }}>{(audioVolume * 100).toFixed(0)}%</span>
          </div>
          <input
            type="range"
            min="0.0"
            max="1.0"
            step="0.05"
            value={audioVolume}
            onChange={(e) => setAudioVolume(parseFloat(e.target.value))}
            style={{ accentColor: 'var(--accent-cyan)', cursor: 'ew-resize' }}
          />
        </div>

        {/* Checkbox Grid Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '4px' }}>
          <input
            type="checkbox"
            id="showGridCheckbox"
            checked={showGrid}
            onChange={(e) => setShowGrid(e.target.checked)}
            style={{
              accentColor: 'var(--accent-cyan)',
              width: '16px',
              height: '16px',
              cursor: 'pointer'
            }}
          />
          <label htmlFor="showGridCheckbox" style={{ color: 'var(--text-secondary)', cursor: 'pointer' }}>
            Render Grid Coordinates
          </label>
        </div>

      </div>

      <style>{`
        .spin-icon {
          animation: spin 8s linear infinite;
        }
        @keyframes spin {
          100% { transform: rotate(360deg); }
        }
        .dev-panel input[type="range"] {
          width: 100%;
          height: 4px;
          border-radius: 2px;
          background: rgba(255,255,255,0.1);
          outline: none;
          -webkit-appearance: none;
        }
        .dev-panel input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: var(--accent-cyan);
          box-shadow: 0 0 8px var(--accent-cyan);
          cursor: pointer;
        }
      `}</style>
    </div>
  );
};

export default DevControlPanel;
