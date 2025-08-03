import React, { useEffect, useRef } from "react";

export default function NeuralNetwork() {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    let animationId;
    
    // Set canvas size
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Neural network nodes
    const nodes = [];
    const maxNodes = Math.min(50, Math.floor((canvas.width * canvas.height) / 10000));
    
    // Create nodes
    for (let i = 0; i < maxNodes; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 4 + 2,
        energy: Math.random(),
        pulse: 0
      });
    }
    
    // Animation loop
    const animate = () => {
      try {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Update nodes
        nodes.forEach(node => {
          node.x += node.vx;
          node.y += node.vy;
          
          // Bounce off edges
          if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
          if (node.y < 0 || node.y > canvas.height) node.vy *= -1;
          
          // Update energy pulse
          node.pulse += 0.05;
          node.energy = 0.5 + 0.5 * Math.sin(node.pulse);
        });
        
        // Draw connections
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const dx = nodes[i].x - nodes[j].x;
            const dy = nodes[i].y - nodes[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 150) {
              const opacity = (150 - distance) / 150;
              ctx.strokeStyle = `rgba(0, 255, 65, ${opacity * 0.3})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(nodes[i].x, nodes[i].y);
              ctx.lineTo(nodes[j].x, nodes[j].y);
              ctx.stroke();
              
              // Energy flow animation
              const progress = (Date.now() * 0.001) % 1;
              const flowX = nodes[i].x + (nodes[j].x - nodes[i].x) * progress;
              const flowY = nodes[i].y + (nodes[j].y - nodes[i].y) * progress;
              
              ctx.fillStyle = `rgba(0, 255, 65, ${opacity * 0.8})`;
              ctx.beginPath();
              ctx.arc(flowX, flowY, 2, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
        
        // Draw nodes
        nodes.forEach(node => {
          const glow = node.energy * 20;
          
          // Glow effect
          ctx.shadowColor = '#00FF41';
          ctx.shadowBlur = glow;
          
          ctx.fillStyle = `rgba(0, 255, 65, ${node.energy})`;
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2);
          ctx.fill();
          
          // Reset shadow
          ctx.shadowBlur = 0;
          ctx.shadowColor = 'transparent';
        });
        
        animationId = requestAnimationFrame(animate);
      } catch (error) {
        console.warn('Animation error:', error);
        // Continue animation even on minor errors
        animationId = requestAnimationFrame(animate);
      }
    };
    
    animate();
    
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, []);
  
  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ background: 'transparent' }}
    />
  );
}