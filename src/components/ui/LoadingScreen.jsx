import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const greetings = [
  "Hello",      // English
  "Namaste",    // Hindi
  "Bonjour",    // French
  "Hola",       // Spanish
  "Konnichiwa", // Japanese
  "Guten Tag",  // German
  "Olá",        // Portuguese
  "Ciao",       // Italian
  "你好",        // Mandarin
  "안녕하세요", // Korean
];

const LoadingScreen = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % greetings.length);
    }, 1500); // Change greeting every 1.5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-black z-[100] flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.h1
          key={greetings[index]}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ ease: "easeInOut", duration: 0.5 }}
          className="text-white text-4xl md:text-6xl font-bold"
        >
          {greetings[index]}
        </motion.h1>
      </AnimatePresence>
    </div>
  );
};

export default LoadingScreen;