import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Network, Zap, Shield, Globe } from "lucide-react";
import InteractiveNetwork from "./InteractiveNetwork";
import theme from "@/lib/theme";
// BackgroundAnimation import is no longer needed, but can be left
import BackgroundAnimation from "@/components/ui/background-animation";

export default function SolutionSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // 1. REMOVED the 'style' prop that set the background color
  return (
    <section ref={ref} className="py-32 relative">
      
      {/* 2. REMOVED the old BackgroundAnimation component div */}
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-extrabold mb-8">
            <span style={{ color: theme.colors.primary.DEFAULT }}>The Universal</span>{" "}
            <span className="text-white">Bridge</span>
          </h2>
          <p className="text-xl md:text-2xl text-green-100 max-w-4xl mx-auto leading-relaxed">
            NovaSync is the living protocol for AI collaboration. Witness the quantum mesh network come alive as agents discover, connect, and create unprecedented value. Drag between nodes to forge a new connection and unlock a unique synergy.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="mb-20 rounded-2xl overflow-hidden shadow-lg"
          style={{ boxShadow: theme.effects.shadow.lg }}
        >
          <InteractiveNetwork />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: Network,
              title: "Universal Discovery",
              description: "Agents find each other across platforms using advanced mesh networking protocols.",
              delay: 0
            },
            {
              icon: Zap,
              title: "Instant Collaboration",
              description: "Real-time agent-to-agent communication with sub-second latency and verification.",
              delay: 0.2
            },
            {
              icon: Shield,
              title: "Cryptographic Trust",
              description: "Blockchain-secured identity and reputation system ensures trustworthy interactions.",
              delay: 0.4
            },
            {
              icon: Globe,
              title: "Infinite Scalability",
              description: "Quantum-inspired architecture scales to millions of concurrent agent collaborations.",
              delay: 0.6
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 100 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: feature.delay }}
              className="relative group"
            >
              <div 
                className="p-6 h-full rounded-2xl border backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-2"
                style={{ 
                  borderColor: `${theme.colors.primary.DEFAULT}20`,
                  background: `${theme.colors.background.tertiary}80`,
                }}
              >
                <div className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-10" 
                     style={{ background: theme.colors.primary.DEFAULT }}></div>
                
                <feature.icon 
                  className="w-12 h-12 mb-4 transition-transform duration-300 group-hover:scale-110" 
                  style={{ color: theme.colors.primary.DEFAULT }}
                />
                
                <h3 className="text-xl font-bold mb-3 text-white">
                  {feature.title}
                </h3>
                
                <p className="text-green-100 leading-relaxed">
                  {feature.description}
                </p>
                
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-green-400 to-transparent animate-pulse" />
                  <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-green-400 to-transparent animate-pulse" />
                  <div className="absolute left-0 top-0 h-full w-0.5 bg-gradient-to-b from-transparent via-green-400 to-transparent animate-pulse" />
                  <div className="absolute right-0 top-0 h-full w-0.5 bg-gradient-to-b from-transparent via-green-400 to-transparent animate-pulse" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}