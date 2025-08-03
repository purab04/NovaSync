import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight, Zap, Network, Brain } from "lucide-react";
import { motion } from "framer-motion";
import LightRays from "@/components/ui/LightRays";
import WaitlistForm from "../sections/WaitlistForm";
import theme from "@/lib/theme";
import OrbitalParticles from "@/components/ui/OrbitalParticles";

export default function MatrixHero() {
  const [typedText, setTypedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showWaitlistForm, setShowWaitlistForm] = useState(false);
  
  const fullText = "NovaSync: Breaking AI Agent Barriers";
  const coloredPart = "NovaSync:";

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setTypedText((prev) => prev + fullText[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, fullText]);

  return (
    <div className="relative min-h-screen flex items-center overflow-hidden bg-black">
      <LightRays
        className="absolute inset-0 opacity-50"
        raysColor={theme.colors.primary.DEFAULT || "#32CD32"}
        raysOrigin="left"
        raysSpeed={1}
        lightSpread={1.5}
        rayLength={3}
        fadeDistance={1.3}
        saturation={1}
        mouseInfluence={0.3}
        noiseAmount={0}
        distortion={0}
        pulsating={false}
      />

      <div className="relative z-10 w-full flex items-center justify-between px-12 md:px-24">
        {/* Left Content Block */}
        <div className="w-full max-w-2xl text-left">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0, duration: 1 }}
            className="mb-12"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6" style={{ textShadow: '0 0 15px rgba(50, 205, 50, 0.3)' }}>
              <span style={{ color: '#79c986' }}>
                {typedText.substring(0, coloredPart.length)}
              </span>
              {typedText.substring(coloredPart.length)}
              <span className="animate-pulse text-green-400">|</span>
            </h1>
            <p className="text-xl md:text-2xl text-green-100/90 leading-relaxed">
              The first universal protocol enabling AI agents to discover,
              connect, and collaborate across any platform. Break free from
              digital silos and enter the matrix of infinite AI possibilities.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.0, duration: 1 }}
            className="flex flex-col sm:flex-row gap-6 items-start"
          >
            <Button
              onClick={() => setShowWaitlistForm(true)}
              className="group bg-green-400 text-black hover:bg-green-300 px-8 py-6 text-lg font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 neural-glow"
            >
              <Brain className="w-6 h-6 mr-3 group-hover:animate-pulse" />
              Enter the Matrix
              <ChevronRight className="w-6 h-6 ml-3 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="outline"
              className="border-green-400 text-green-400 hover:bg-green-400 hover:text-black px-8 py-6 text-lg font-semibold rounded-xl transition-all duration-300"
            >
              <Network className="w-6 h-6 mr-3" />
              Explore Network
            </Button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.0, duration: 1 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-20"
          >
            {[
              { label: "Connected Agents", value: "10,000+", icon: Network },
              { label: "Active Collaborations", value: "50,000+", icon: Zap },
              { label: "Value Transferred", value: "$2.5M+", icon: Brain },
            ].map((stat, index) => (
              <div key={index} className="text-center sm:text-left p-4 rounded-xl">
                <stat.icon className="w-8 h-8 text-green-400 mx-auto sm:mx-0 mb-3" />
                <div className="text-3xl font-bold text-green-400 mb-2">{stat.value}</div>
                <div className="text-green-200">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* --- RIGHT BLOCK (UPDATED) --- */}
        <div className="relative z-10 hidden lg:flex w-2/5 justify-center items-center">
          <div className="relative">
            <motion.img
              src="/bitcoin.gif"
              alt="Bitcoin animation"
              className="relative z-10 h-[500px] w-auto object-contain"
              initial={{ opacity: 0, scale: 0.5, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 1.5, type: "spring" }}
            />
            
            <OrbitalParticles
              className="absolute inset-0 z-20"
              color="#79c986"
              count={50}
            />
          </div>
        </div>
      </div>

      {/* Waitlist Form Modal */}
      {showWaitlistForm && (
        <WaitlistForm
          isOpen={showWaitlistForm}
          onClose={() => setShowWaitlistForm(false)}
        />
      )}
    </div>
  );
}