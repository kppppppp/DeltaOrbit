import React, { useEffect, useRef } from 'react';

const CyberCanvas = ({ 
  particleCount = 80, 
  particleSpeed = 1.0, 
  glowOpacity = 0.15, 
  gridSize = 60,
  showGrid = true,
  warpActive = false // Global hyperspace warp controller triggered on section transitions
}) => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const warpStateRef = useRef(0); // 0 = normal, 1 = accelerating, 2 = decelerating

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Perspective focal scale (camera distance projection)
    const perspective = 300; 

    // Handle viewport resize
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Track mouse coordinates for organic field rotation
    const handleMouseMove = (e) => {
      // Calculate normalized mouse positions (-0.5 to 0.5) relative to screen center
      mouseRef.current.targetX = (e.clientX / width) - 0.5;
      mouseRef.current.targetY = (e.clientY / height) - 0.5;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // 3D Particle Class
    class Particle3D {
      constructor() {
        this.reset();
        // Distribute Z randomly from 1 to 1000 initially
        this.z = Math.random() * 1000 + 1;
      }

      reset() {
        // Distribute coordinates in a 3D box surrounding the screen center
        this.x = (Math.random() - 0.5) * width * 2;
        this.y = (Math.random() - 0.5) * height * 2;
        this.z = 1000; // Far background anchor
        this.px = this.x; // Previous coordinates for trailing streaks
        this.py = this.y;
        this.pz = this.z;

        // Base drift speed
        this.baseSpeedZ = Math.random() * 1.5 + 0.5;
        this.radius = Math.random() * 2.2 + 1.2; // Enlarged particle radius
        
        // Glow color families
        const colors = [
          'rgba(0, 242, 254, ',  // Cyan
          'rgba(79, 172, 254, ', // Blue
          'rgba(127, 0, 255, ',  // Purple
          'rgba(225, 0, 255, '   // Magenta
        ];
        this.colorFamily = colors[Math.floor(Math.random() * colors.length)];
        this.alpha = Math.random() * 0.35 + 0.65; // Highly visible glowing base alpha
      }

      update(speedMultiplier, currentWarpFactor) {
        // Save previous coordinates for warp streaks
        this.px = this.x;
        this.py = this.y;
        this.pz = this.z;

        // Dynamic speed based on warp factor
        // When warping, particles fly forward at high speed
        const speedZ = (this.baseSpeedZ * speedMultiplier) + (currentWarpFactor * 12);
        this.z -= speedZ;

        // Recycle particle to background if it flies past the camera (Z <= 0)
        if (this.z <= 0) {
          this.reset();
        }

        // Drifting movement in 3D space
        if (currentWarpFactor < 0.1) {
          this.x += Math.sin(this.z * 0.005) * 0.2;
          this.y += Math.cos(this.z * 0.005) * 0.2;
        }
      }

      draw(rotX, rotY, currentWarpFactor) {
        // 1. Apply 3D coordinate rotation based on mouse parallax rotation variables
        let x = this.x;
        let y = this.y;
        let z = this.z;

        // Rotate Y axis (horizontal)
        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const tempX = x * cosY - z * sinY;
        const tempZ = x * sinY + z * cosY;
        x = tempX;
        z = tempZ;

        // Rotate X axis (vertical)
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);
        const tempY = y * cosX - z * sinX;
        y = tempY;

        // Ensure Z doesn't cause divide-by-zero errors
        if (z <= 0) return;

        // 2. Perform standard 3D perspective projection mapping
        const scale = perspective / z;
        const projectedX = x * scale + width / 2;
        const projectedY = y * scale + height / 2;

        // Projected size (gets larger as it approaches the camera, min size 1.2px)
        const size = Math.max(1.2, this.radius * (scale * 0.6 + 0.4));
        if (projectedX < -100 || projectedX > width + 100 || projectedY < -100 || projectedY > height + 100) {
          return;
        }

        ctx.beginPath();

        // 3. Render Trailing Starburst Streaks when warp is active
        if (currentWarpFactor > 0.05) {
          // Calculate previous projected coordinates for vector trailing
          const prevScale = perspective / this.pz;
          let px = this.px;
          let py = this.py;
          let pz = this.pz;

          // Apply rotation to previous points
          const tempPX = px * cosY - pz * sinY;
          const tempPZ = px * sinY + pz * cosY;
          px = tempPX;
          pz = tempPZ;

          const tempPY = py * cosX - pz * sinX;
          py = tempPY;

          const projectedPX = px * prevScale + width / 2;
          const projectedPY = py * prevScale + height / 2;

          ctx.moveTo(projectedX, projectedY);
          ctx.lineTo(projectedPX, projectedPY);
          // Streaks have beautiful dynamic glow
          ctx.strokeStyle = `${this.colorFamily}${Math.min(1.0, this.alpha * (scale * 0.3 + 0.2)) * (glowOpacity / 0.15)})`;
          ctx.lineWidth = Math.min(4, size * 0.7);
          ctx.stroke();
        } else {
          // Normal state: render glowing orbital circles with beautiful minimum 15% opacity
          ctx.arc(projectedX, projectedY, size, 0, Math.PI * 2);
          const alpha = Math.min(1.0, this.alpha * (scale * 0.4 + 0.2));
          ctx.fillStyle = `${this.colorFamily}${alpha * (glowOpacity / 0.15)})`;
          ctx.fill();
        }
      }
    }

    // Initialize 3D particles array
    const particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle3D());
    }

    // Dynamic warp acceleration parameters
    let currentWarpFactor = 0;
    
    // Draw Apple-style technical background coordinates grid
    const drawGrid = (rotX, rotY) => {
      // Scale coordinates down based on atmosphere glow
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.012 * (glowOpacity / 0.15) * (1 - currentWarpFactor)})`;
      ctx.lineWidth = 0.5;

      // Parallax shifting grid based on mouse rotation
      const shiftX = rotY * 120;
      const shiftY = rotX * 120;

      // Vertical lines
      for (let x = shiftX % gridSize; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Horizontal lines
      for (let y = shiftY % gridSize; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
    };

    // Interpolation rotation values for smooth mouse inertia (lag)
    let rotX = 0;
    let rotY = 0;

    // Core 60fps Animation Loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse rotation tracking (ease: 0.08)
      rotX += (mouseRef.current.targetY * 0.08 - rotX) * 0.08;
      rotY += (mouseRef.current.targetX * 0.08 - rotY) * 0.08;

      // Manage hyperspace warp acceleration levels
      if (warpActive) {
        // Accelerate warp factor rapidly to 1.0 (ease: 0.1)
        currentWarpFactor += (1.0 - currentWarpFactor) * 0.1;
      } else {
        // Decelerate warp factor back to 0.0 (ease: 0.08)
        currentWarpFactor += (0.0 - currentWarpFactor) * 0.08;
      }

      // 1. Draw Grid Lines (disable if warp is heavy)
      if (showGrid && currentWarpFactor < 0.95) {
        drawGrid(rotX, rotY);
      }

      // 2. Draw 3D coordinate orbits around center (aesthetic cinematic circles)
      if (currentWarpFactor < 0.8) {
        ctx.strokeStyle = `rgba(0, 242, 254, ${0.02 * (glowOpacity / 0.15) * (1 - currentWarpFactor)})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.arc(width / 2 + rotY * 180, height / 2 + rotX * 180, 220, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(225, 0, 255, ${0.015 * (glowOpacity / 0.15) * (1 - currentWarpFactor)})`;
        ctx.beginPath();
        ctx.arc(width / 2 + rotY * 180, height / 2 + rotX * 180, 420, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 3. Update and render all particles
      particles.forEach((particle) => {
        particle.update(particleSpeed, currentWarpFactor);
        particle.draw(rotX, rotY, currentWarpFactor);
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [particleCount, particleSpeed, glowOpacity, gridSize, showGrid, warpActive]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        backgroundColor: '#030306' // Absolute deep space background color
      }}
    />
  );
};

export default CyberCanvas;
