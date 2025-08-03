import React from "react";
import theme from "@/lib/theme";

export default function Layout({ children, currentPageName }) {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <style>{`
        :root {
          --neural-green: ${theme.colors.primary.DEFAULT};
          --electric-lime: ${theme.colors.primary.light};
          --green-tint: ${theme.colors.primary.tint};
          --carbon-black: ${theme.colors.background.secondary};
          --obsidian: ${theme.colors.background.tertiary};
        }
        
        * {
          scroll-behavior: smooth;
        }
        
        body {
          font-family: ${theme.typography.fontFamily.base};
          background: ${theme.colors.background.DEFAULT};
          color: ${theme.colors.text.primary};
          margin: 0;
          padding: 0;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        @keyframes glitch {
          0% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
          100% { transform: translate(0); }
        }
        
        .glitch-text {
          position: relative;
          animation: glitch 2s infinite;
        }
        
        .glitch-text::before,
        .glitch-text::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          opacity: 0.8;
        }
        
        .glitch-text::before {
          color: ${theme.colors.accent.red};
          animation: glitch 0.3s infinite;
          clip-path: polygon(0 0, 100% 0, 100% 45%, 0 45%);
          transform: translate(-2px, -2px);
        }
        
        .glitch-text::after {
          color: ${theme.colors.accent.cyan};
          animation: glitch 0.3s infinite reverse;
          clip-path: polygon(0 55%, 100% 55%, 100% 100%, 0 100%);
          transform: translate(2px, 2px);
        }
        
        .neural-glow {
          box-shadow: ${theme.effects.shadow.glow};
          transition: box-shadow ${theme.animation.duration.normal} ${theme.animation.easing.default};
        }
        
        .neural-glow:hover {
          box-shadow: ${theme.effects.shadow["glow-strong"]};
        }
        
        .particle {
          position: absolute;
          background: var(--neural-green);
          border-radius: 50%;
          pointer-events: none;
          animation: float infinite ease-in-out;
        }
        
        .energy-pulse {
          animation: energyPulse 2s ease-in-out infinite;
        }
        
        @keyframes energyPulse {
          0%, 100% { 
            text-shadow: 0 0 5px var(--neural-green), 0 0 10px var(--neural-green);
          }
          50% { 
            text-shadow: 0 0 20px var(--neural-green), 0 0 30px var(--neural-green), 0 0 40px var(--neural-green);
          }
        }
      `}</style>
      
      <main>
        {children}
      </main>
    </div>
  );
}
