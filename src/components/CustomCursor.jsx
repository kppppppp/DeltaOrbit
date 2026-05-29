import React, { useEffect, useState, useRef } from 'react';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trailPosition, setTrailPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [hoverType, setHoverType] = useState('default'); // 'default', 'btn', 'card', 'click'
  const [isVisible, setIsVisible] = useState(false);

  const requestRef = useRef();
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Physics trail animation loop
    const updateTrail = () => {
      setTrailPosition((prev) => {
        // Linear interpolation for smooth trailing lag (ease: 0.15)
        const dx = mouseRef.current.x - prev.x;
        const dy = mouseRef.current.y - prev.y;
        return {
          x: prev.x + dx * 0.15,
          y: prev.y + dy * 0.15
        };
      });
      requestRef.current = requestAnimationFrame(updateTrail);
    };

    requestRef.current = requestAnimationFrame(updateTrail);

    // Listeners for Hover Micro-Interactions on Interactive Elements
    const handleMouseOver = (e) => {
      const target = e.target.closest('a, button, .cyber-btn, .bento-card, .interactive-hover, select, input, textarea, .faq-header');
      if (target) {
        setIsHovered(true);
        if (target.classList.contains('cyber-btn') || target.tagName === 'BUTTON' || target.tagName === 'A') {
          setHoverType('btn');
        } else if (target.classList.contains('bento-card')) {
          setHoverType('card');
        } else {
          setHoverType('default');
        }
      } else {
        setIsHovered(false);
        setHoverType('default');
      }
    };

    const handleMouseDown = () => {
      setHoverType('click');
    };

    const handleMouseUp = () => {
      setHoverType('default');
    };

    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      cancelAnimationFrame(requestRef.current);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  // Custom Cursor Style Constants based on hoverType
  let outerSize = 36;
  let outerBorderColor = 'rgba(0, 242, 254, 0.4)';
  let outerBg = 'transparent';
  let innerSize = 6;
  let innerBg = 'var(--accent-cyan)';

  if (isHovered) {
    if (hoverType === 'btn') {
      outerSize = 54;
      outerBorderColor = 'rgba(225, 0, 255, 0.6)';
      outerBg = 'rgba(225, 0, 255, 0.05)';
      innerSize = 4;
      innerBg = 'var(--accent-magenta)';
    } else if (hoverType === 'card') {
      outerSize = 48;
      outerBorderColor = 'rgba(0, 242, 254, 0.8)';
      outerBg = 'transparent';
      innerSize = 8;
      innerBg = 'var(--accent-cyan)';
    }
  } else if (hoverType === 'click') {
    outerSize = 24;
    outerBorderColor = 'var(--accent-cyan)';
    outerBg = 'rgba(0, 242, 254, 0.2)';
    innerSize = 2;
  }

  return (
    <div
      className="custom-cursor"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 99999,
      }}
    >
      {/* 1. Trailing Outer Ring */}
      <div
        style={{
          position: 'absolute',
          top: trailPosition.y,
          left: trailPosition.x,
          width: `${outerSize}px`,
          height: `${outerSize}px`,
          border: `1.5px solid ${outerBorderColor}`,
          backgroundColor: outerBg,
          borderRadius: '50%',
          transform: 'translate(-50%, -50%)',
          transition: 'width 0.25s ease, height 0.25s ease, border-color 0.25s ease, background-color 0.25s ease',
          boxShadow: isHovered 
            ? `0 0 15px ${outerBorderColor}` 
            : 'none',
          pointerEvents: 'none',
        }}
      />

      {/* 2. Inner Tracker Dot */}
      <div
        style={{
          position: 'absolute',
          top: position.y,
          left: position.x,
          width: `${innerSize}px`,
          height: `${innerSize}px`,
          backgroundColor: innerBg,
          borderRadius: '50%',
          transform: 'translate(-50%, -50%)',
          transition: 'width 0.2s ease, height 0.2s ease, background-color 0.2s ease',
          boxShadow: `0 0 8px ${innerBg}`,
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};

export default CustomCursor;
