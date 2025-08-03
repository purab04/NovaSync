import React, { useRef, useEffect } from 'react';

const OrbitalParticles = ({ 
  className, 
  count = 50, 
  color = '#79c986', 
  speed = 0.001 
}) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationFrameId;

    const resizeCanvas = () => {
      const { width, height } = canvas.parentElement.getBoundingClientRect();
      canvas.width = width;
      canvas.height = height;
    };

    const createParticles = () => {
      particles = [];
      for (let i = 0; i < count; i++) {
        const radius = (Math.random() * 0.4 + 0.1) * Math.min(canvas.width, canvas.height);
        const angle = Math.random() * Math.PI * 2;
        const particleSpeed = (Math.random() - 0.5) * speed * 2;
        
        // --- SIZE INCREASED HERE ---
        const size = Math.random() * 3 + 2; // Was: Math.random() * 2 + 1
        
        particles.push({ radius, angle, speed: particleSpeed, size });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      particles.forEach(p => {
        p.angle += p.speed;

        const x = centerX + p.radius * Math.cos(p.angle);
        const y = centerY + p.radius * Math.sin(p.angle);

        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        
        ctx.shadowColor = color;
        ctx.shadowBlur = 10;
        ctx.fillStyle = color;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    resizeCanvas();
    createParticles();
    animate();

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('resize', createParticles);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('resize', createParticles);
    };
  }, [count, color, speed]);

  return <canvas ref={canvasRef} className={className} />;
};

export default OrbitalParticles;