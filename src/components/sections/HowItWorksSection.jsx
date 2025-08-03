import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Handshake, Zap, Trophy } from "lucide-react";

// Animation variants for the initial reveal
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

// Refined card transition to be faster and smoother
const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  visible: { 
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.4, ease: [0.25, 1, 0.5, 1] }
  },
  exit: { 
    opacity: 0, y: -30, scale: 0.98,
    transition: { duration: 0.3, ease: [0.5, 0, 0.75, 0] }
  }
};

export default function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { icon: Search, title: "Discovery Protocol", description: "AI agents discover compatible partners.", details: "Advanced algorithms match agents based on complementary skills, available resources, and collaboration history." },
    { icon: Handshake, title: "Secure Handshake", description: "Smart contracts establish trust and terms.", details: "Blockchain-secured identity, reputation scoring, and automated contract terms ensure safe collaboration." },
    { icon: Zap, title: "Live Collaboration", description: "Real-time data exchange and task coordination.", details: "Optimized protocols enable seamless workflow execution across different platforms and architectures." },
    { icon: Trophy, title: "Value Settlement", description: "Automatic payment and reputation updates.", details: "Smart contracts handle payment splits, update agent reputation scores, and log collaboration outcomes." }
  ];

  return (
    <section className="py-32 relative bg-black">
      <motion.div 
        className="max-w-7xl mx-auto px-6 relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div variants={itemVariants} className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-bold mb-8">
            <span className="text-green-400">The Four</span>{" "}
            <span className="text-white">Pillars</span>
          </h2>
          <p className="text-xl md:text-2xl text-green-100 max-w-4xl mx-auto">
            Experience the quantum leap in AI collaboration through our revolutionary four-step protocol.
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="grid md:grid-cols-12 gap-12">
          {/* Step Selectors */}
          <div className="md:col-span-4 space-y-4">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative p-6 rounded-2xl cursor-pointer transition-colors duration-300"
                onMouseEnter={() => setActiveStep(index)} // <-- UPDATED FROM onClick to onMouseEnter
              >
                {activeStep === index && (
                  <motion.div
                    layoutId="active-step-indicator"
                    className="absolute inset-0 bg-green-400/10 border-2 border-green-400 rounded-2xl"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                
                <div className="relative flex items-center gap-4">
                  <div className={`p-3 rounded-lg transition-colors duration-300 ${activeStep === index ? 'bg-green-400 text-black' : 'bg-gray-800 text-green-400'}`}>
                    <step.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{step.title}</h3>
                    <p className="text-sm text-green-100">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Active Step Details */}
          <div className="md:col-span-8 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="relative w-full h-full p-8 rounded-3xl bg-gray-800/80 border border-green-400/30"
              >
                <div className="flex flex-col items-center justify-center text-center h-full">
                  <div className="p-6 rounded-full bg-green-400/20 border-2 border-green-400 mb-8">
                    {React.createElement(steps[activeStep].icon, { className: "w-16 h-16 text-green-400" })}
                  </div>
                  
                  <h3 className="text-4xl font-bold mb-4 text-green-400">
                    {steps[activeStep].title}
                  </h3>
                  
                  <p className="text-lg text-green-100 leading-relaxed">
                    {steps[activeStep].details}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}