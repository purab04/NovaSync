import React, { useEffect, useRef } from "react";

export default function GridBackground({ color }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const gridSize = 40;
    const pulses = [];

    const createPulse = () => {
      const isHorizontal = Math.random() > 0.5;
      const line = isHorizontal
        ? Math.floor(Math.random() * (canvas.height / gridSize)) * gridSize
        : Math.floor(Math.random() * (canvas.width / gridSize)) * gridSize;
      
      pulses.push({
        x: isHorizontal ? 0 : line,
        y: isHorizontal ? line : 0,
        isHorizontal,
        progress: 0,
        life: 1
      });
    };

    const drawGrid = () => {
      ctx.strokeStyle = color;
      ctx.globalAlpha = 0.1;
      ctx.lineWidth = 1;

      for (let x = 0; x <= canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y <= canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }
    };
    
    const drawPulses = () => {
      pulses.forEach((pulse, index) => {
        pulse.progress += 0.01;
        pulse.life -= 0.005;

        if (pulse.life <= 0) {
          pulses.splice(index, 1);
          return;
        }

        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.globalAlpha = Math.sin(pulse.progress * Math.PI) * pulse.life;
        
        ctx.beginPath();
        if (pulse.isHorizontal) {
          ctx.moveTo(0, pulse.y);
          ctx.lineTo(canvas.width, pulse.y);
        } else {
          ctx.moveTo(pulse.x, 0);
          ctx.lineTo(pulse.x, canvas.height);
        }
        ctx.stroke();
      });
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      drawGrid();
      drawPulses();

      if (Math.random() > 0.95 && pulses.length < 5) {
        createPulse();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [color]);

  return <canvas ref={canvasRef} className="w-full h-full" />;
}