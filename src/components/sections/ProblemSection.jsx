import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
// Import icons relevant to problems, e.g., XCircle, Lightbulb, TrendingUp
import { XCircle, Lightbulb, TrendingUp } from "lucide-react";
// If you have a theme file, import it:
// import theme from "@/lib/theme";

export default function ProblemSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-32 relative bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-8 text-red-500">
            The Problem
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            The current landscape of AI agent development and collaboration faces significant hurdles.
            Isolated systems, lack of trust, and scalability issues hinder the true potential of decentralized AI.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="p-6 rounded-xl border border-gray-700 bg-gray-900/50 flex flex-col items-center text-center"
          >
            <XCircle className="w-12 h-12 text-red-400 mb-4" />
            <h3 className="text-2xl font-semibold mb-3">Siloed AI Systems</h3>
            <p className="text-gray-400">
              AI agents often operate in isolated environments, making it difficult for them to discover, communicate, and collaborate with other agents across different platforms and frameworks.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.4 }}
            className="p-6 rounded-xl border border-gray-700 bg-gray-900/50 flex flex-col items-center text-center"
          >
            <Lightbulb className="w-12 h-12 text-yellow-400 mb-4" />
            <h3 className="text-2xl font-semibold mb-3">Lack of Trust & Verification</h3>
            <p className="text-gray-400">
              Without a standardized mechanism for identity, reputation, and secure interaction, establishing trust between autonomous AI agents is a major barrier to widespread adoption.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.6 }}
            className="p-6 rounded-xl border border-gray-700 bg-gray-900/50 flex flex-col items-center text-center"
          >
            <TrendingUp className="w-12 h-12 text-blue-400 mb-4" />
            <h3 className="text-2xl font-semibold mb-3">Scalability & Efficiency</h3>
            <p className="text-gray-400">
              Current methods for AI agent coordination are not designed for the massive scale and real-time demands of a truly interconnected AI ecosystem.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}