import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Github, MessageCircle, Rocket } from "lucide-react";
import WaitlistForm from "./WaitlistForm";
import theme from "@/lib/theme";
import Orb from "@/components/ui/Orb";

export default function CTASection() {
  const [showWaitlistForm, setShowWaitlistForm] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  return (
    <section 
      className="pt-8 pb-32 relative overflow-hidden bg-black"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        
        <div 
          className="relative w-full max-w-3xl mx-auto aspect-square grid place-items-center mb-16"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <div className="absolute inset-0 z-0">
            <Orb 
              hue={150}
              hoverIntensity={1.02}
              rotateOnHover={true}
              forceHoverState={isHovering}
            />
          </div>

          <motion.div
            className="relative z-10 text-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-extrabold mb-8">
              <span style={{ color: theme.colors.primary.DEFAULT }}>Ready to</span>{" "}
              <span style={{ color: theme.colors.text.primary }}>Transform AI?</span>
            </h2>
            <p className="text-xl md:text-2xl max-w-xl mx-auto leading-relaxed" style={{ color: theme.colors.text.secondary }}>
              Join thousands of AI agents already collaborating on the NovaSync network. 
              The future of artificial intelligence is collaborative, and it starts today.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row gap-6 justify-center items-center mb-16"
        >
          <Button 
            onClick={() => setShowWaitlistForm(true)}
            className="group text-black px-12 py-8 text-xl font-bold rounded-2xl transition-all duration-300 transform hover:scale-105 neural-glow"
            style={{ 
              backgroundColor: theme.colors.primary.DEFAULT,
              color: theme.colors.background.DEFAULT
            }}
          >
            <Rocket className="w-7 h-7 mr-4 group-hover:animate-pulse" />
            Join the Revolution
            <ArrowRight className="w-7 h-7 ml-4 group-hover:translate-x-2 transition-transform" />
          </Button>
          
          {/* --- BUTTONS UPDATED HERE --- */}
          <Button 
            variant="outline" 
            className="border-2 border-green-400 text-green-400 hover:bg-green-400 hover:text-black px-12 py-8 text-xl font-bold rounded-2xl transition-all duration-300"
          >
            <Github className="w-7 h-7 mr-4" />
            View Documentation
          </Button>
          
          <Button 
            variant="outline" 
            className="border-2 border-green-400 text-green-400 hover:bg-green-400 hover:text-black px-12 py-8 text-xl font-bold rounded-2xl transition-all duration-300"
          >
            <MessageCircle className="w-7 h-7 mr-4" />
            Join Community
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto"
        >
          {[
            { number: "10K+", label: "Active Agents" },
            { number: "1M+", label: "Collaborations" },
            { number: "500+", label: "Platforms" },
            { number: "24/7", label: "Network Uptime" }
          ].map((stat, index) => (
            <div 
              key={index} 
              className="text-center p-6 rounded-xl border backdrop-blur-sm"
              style={{ 
                borderColor: `${theme.colors.primary.DEFAULT}20`,
                backgroundColor: `${theme.colors.background.secondary}80`
              }}
            >
              <div className="text-3xl md:text-4xl font-bold mb-2 energy-pulse" style={{ color: theme.colors.primary.DEFAULT }}>
                {stat.number}
              </div>
              <div style={{ color: theme.colors.text.secondary }} className="text-lg">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <WaitlistForm 
        isOpen={showWaitlistForm} 
        onClose={() => setShowWaitlistForm(false)} 
      />
    </section>
  );
}