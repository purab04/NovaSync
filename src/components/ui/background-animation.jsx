import React, { useEffect, useRef } from "react";

export default function BackgroundAnimation({ 
  mode = "neural", // "neural", "grid", or "combined"
  color = "#00FF41",
  opacity = 0.2,
  nodeCount = 50,
  density = 150,
  gridSize = 40
}) {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    let animationId;
    let pulses = [];
    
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
    const maxNodes = mode !== "grid" ? 
      Math.min(nodeCount, Math.floor((canvas.width * canvas.height) / 10000)) : 
      0;
    
    // Create nodes for neural network
    if (mode !== "grid") {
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
    }

    // Create pulse for grid
    const createGridPulse = () => {
      if (mode === "neural") return;
      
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

    // Draw grid
    const drawGrid = () => {
      if (mode === "neural") return;
      
      ctx.strokeStyle = color;
      ctx.globalAlpha = opacity * 0.5;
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
    
    // Draw grid pulses
    const drawGridPulses = () => {
      if (mode === "neural") return;
      
      pulses.forEach((pulse, index) => {
        pulse.progress += 0.01;
        pulse.life -= 0.005;

        if (pulse.life <= 0) {
          pulses.splice(index, 1);
          return;
        }

        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.globalAlpha = Math.sin(pulse.progress * Math.PI) * pulse.life * opacity;
        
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

    // Animation loop
    const animate = () => {
      try {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw grid and pulses (if not neural-only mode)
        drawGrid();
        drawGridPulses();
        
        // Only process neural network if not in grid-only mode
        if (mode !== "grid") {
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
              
              if (distance < density) {
                const opacityFactor = (density - distance) / density;
                ctx.strokeStyle = `rgba(${hexToRgb(color)}, ${opacityFactor * 0.3 * opacity})`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(nodes[i].x, nodes[i].y);
                ctx.lineTo(nodes[j].x, nodes[j].y);
                ctx.stroke();
                
                // Energy flow animation
                const progress = (Date.now() * 0.001) % 1;
                const flowX = nodes[i].x + (nodes[j].x - nodes[i].x) * progress;
                const flowY = nodes[i].y + (nodes[j].y - nodes[i].y) * progress;
                
                ctx.fillStyle = `rgba(${hexToRgb(color)}, ${opacityFactor * 0.8 * opacity})`;
                ctx.beginPath();
                ctx.arc(flowX, flowY, 2, 0, Math.PI * 2);
                ctx.fill();
              }
            }
          }
          
          // Draw nodes
          nodes.forEach(node => {
            const glow = node.energy * 20 * opacity;
            
            // Glow effect
            ctx.shadowColor = color;
            ctx.shadowBlur = glow;
            
            ctx.fillStyle = `rgba(${hexToRgb(color)}, ${node.energy * opacity})`;
            ctx.beginPath();
            ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2);
            ctx.fill();
            
            // Reset shadow
            ctx.shadowBlur = 0;
            ctx.shadowColor = 'transparent';
          });
        }

        // Add random pulses
        if ((mode === "grid" || mode === "combined") && Math.random() > 0.95 && pulses.length < 5) {
          createGridPulse();
        }
        
        animationId = requestAnimationFrame(animate);
      } catch (error) {
        console.warn('Animation error:', error);
        // Continue animation even on minor errors
        animationId = requestAnimationFrame(animate);
      }
    };
    
    // Helper function to convert hex color to RGB
    const hexToRgb = (hex) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result ? 
        `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : 
        '0, 255, 65';
    };
    
    animate();
    
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [mode, color, opacity, nodeCount, density, gridSize]);
  
  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ background: 'transparent' }}
    />
  );
}
