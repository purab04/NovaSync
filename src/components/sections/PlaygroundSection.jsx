import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Play, ArrowRight, Sparkles, CheckCircle, Users, Timer, CircleDollarSign, Brain, Code, Image, BarChart3, Globe, Cpu, Shield, Zap, Activity, TrendingUp } from "lucide-react";

// Data and constants remain the same
const AVAILABLE_AGENTS = [
  { id: 1, name: "DataAnalyzer", capability: "Processes large datasets with ML algorithms", color: "blue", specialty: "data analysis", category: "data", icon: BarChart3, tier: "premium" },
  { id: 2, name: "PredictiveModel", capability: "Forecasts trends and market predictions", color: "red", specialty: "predictive modeling", category: "data", icon: TrendingUp, tier: "enterprise" },
  { id: 3, name: "StatisticalEngine", capability: "Advanced statistical analysis and modeling", color: "purple", specialty: "statistical analysis", category: "data", icon: Activity, tier: "standard" },
  { id: 4, name: "ContentWriter", capability: "Creates engaging content across formats", color: "purple", specialty: "content generation", category: "content", icon: Brain, tier: "standard" },
  { id: 5, name: "ImageGenerator", capability: "Creates stunning visual content and art", color: "pink", specialty: "image processing", category: "content", icon: Image, tier: "premium" },
  { id: 6, name: "VideoSynthesizer", capability: "Generates and edits video content", color: "orange", specialty: "video processing", category: "content", icon: Zap, tier: "enterprise" },
  { id: 7, name: "CodeOptimizer", capability: "Improves code performance and efficiency", color: "green", specialty: "code execution", category: "development", icon: Code, tier: "premium" },
  { id: 8, name: "SecurityAuditor", capability: "Identifies vulnerabilities and security issues", color: "red", specialty: "security analysis", category: "development", icon: Shield, tier: "enterprise" },
  { id: 9, name: "APIIntegrator", capability: "Seamlessly connects different services and APIs", color: "blue", specialty: "system integration", category: "development", icon: Cpu, tier: "standard" },
  { id: 10, name: "TranslationBot", capability: "Multi-language translation with context", color: "orange", specialty: "language translation", category: "language", icon: Globe, tier: "standard" },
  { id: 11, name: "SentimentAnalyzer", capability: "Analyzes emotional tone and sentiment", color: "yellow", specialty: "sentiment analysis", category: "language", icon: Brain, tier: "premium" },
  { id: 12, name: "ConversationAI", capability: "Natural dialogue and customer support", color: "green", specialty: "conversation", category: "language", icon: Users, tier: "enterprise" }
];
const AGENT_CATEGORIES = [
  { id: "all", name: "All Agents", count: AVAILABLE_AGENTS.length },
  { id: "data", name: "Data & Analytics", count: AVAILABLE_AGENTS.filter(a => a.category === "data").length },
  { id: "content", name: "Content & Media", count: AVAILABLE_AGENTS.filter(a => a.category === "content").length },
  { id: "development", name: "Development", count: AVAILABLE_AGENTS.filter(a => a.category === "development").length },
  { id: "language", name: "Language", count: AVAILABLE_AGENTS.filter(a => a.category === "language").length }
];

// Animation Variants for smooth staggering
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // Each child will animate 0.2s after the previous one
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function PlaygroundSection() {
  // State and functions remain the same
  const [selectedAgents, setSelectedAgents] = useState([]);
  const [task, setTask] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState(null);
  const [collaborationSteps, setCollaborationSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [complexityLevel, setComplexityLevel] = useState("standard");
  // ... (all your other functions like generateCollaborationSteps, handleAgentSelect, runCollaboration, etc. are still here)
  const generateCollaborationSteps = (agents, taskDescription, complexity) => {
    const baseSteps = [
      { title: "Network Discovery", description: "Scanning NovaSync network for compatible agents...", agent: "Network Protocol", duration: 800 },
      { title: "Capability Matching", description: `Found ${agents.length} agents with relevant capabilities`, agent: "NovaSync Core", duration: 600 }
    ];
    if (complexity === "advanced" || complexity === "enterprise") {
      baseSteps.push({ title: "Resource Allocation", description: "Reserving computational resources across the network", agent: "Resource Manager", duration: 700 });
    }
    agents.forEach((agent) => {
      baseSteps.push({ title: `${agent.name} Initialization`, description: `Allocating ${agent.tier} tier resources for ${agent.specialty}`, agent: agent.name, duration: complexity === "enterprise" ? 900 : 700 });
    });
    baseSteps.push({ title: "Secure Handshake", description: "Establishing cryptographic trust between agents", agent: "Security Layer", duration: 900 });
    baseSteps.push({ title: "Task Decomposition", description: `Breaking down ${complexity} task into ${agents.length} parallel workstreams`, agent: "Task Coordinator", duration: 800 });
    agents.forEach((agent) => {
      const duration = complexity === "enterprise" ? 1500 : complexity === "advanced" ? 1200 : 1000;
      baseSteps.push({ title: `${agent.name} Processing`, description: `Executing ${agent.specialty} operations at ${agent.tier} tier`, agent: agent.name, duration: duration });
    });
    if (complexity === "advanced" || complexity === "enterprise") {
      baseSteps.push({ title: "Cross-Agent Validation", description: "Validating outputs between connected agents", agent: "Validation Network", duration: 800 });
    }
    baseSteps.push({ title: "Result Synthesis", description: "Combining outputs from all agents using advanced algorithms", agent: "Integration Layer", duration: 700 });
    baseSteps.push({ title: "Quality Assurance", description: "Multi-layer quality validation and optimization", agent: "QA Engine", duration: 600 });
    baseSteps.push({ title: "Value Settlement", description: "Processing NovaSync token payments and reputation updates", agent: "Blockchain Layer", duration: 500 });
    return baseSteps;
  };
  const filteredAgents = selectedCategory === "all" ? AVAILABLE_AGENTS : AVAILABLE_AGENTS.filter(agent => agent.category === selectedCategory);
  const maxAgents = complexityLevel === "standard" ? 3 : complexityLevel === "advanced" ? 5 : 8;
  const handleAgentSelect = (agent) => {
    if (selectedAgents.find(a => a.id === agent.id)) {
      setSelectedAgents(prev => prev.filter(a => a.id !== agent.id));
    } else if (selectedAgents.length < maxAgents) {
      setSelectedAgents(prev => [...prev, agent]);
    }
  };
  const runCollaboration = async () => {
    if (selectedAgents.length === 0 || !task.trim()) return;
    setIsRunning(true); setResult(null); setCurrentStep(0);
    const steps = generateCollaborationSteps(selectedAgents, task, complexityLevel);
    setCollaborationSteps(steps);
    for (let i = 0; i < steps.length; i++) {
      setCurrentStep(i);
      await new Promise(resolve => setTimeout(resolve, steps[i].duration));
    }
    const mockResults = {
      "data analysis": `• Processed ${complexityLevel === 'enterprise' ? '500,000' : complexityLevel === 'advanced' ? '100,000' : '50,000'} data points\n• Identified ${3 + selectedAgents.length} key trends\n• Generated statistical insights with ${95 + Math.random() * 4}% confidence`,
      "content generation": `• Created ${complexityLevel === 'enterprise' ? '2000' : complexityLevel === 'advanced' ? '1000' : '500'}-word content\n• Optimized for SEO and engagement\n• Generated ${selectedAgents.length * 2} social media variants`,
      "image processing": `• Enhanced ${12 + selectedAgents.length * 2} images\n• Created ${3 + selectedAgents.length} custom graphics\n• Applied brand consistency across all assets`,
      "code execution": `• Optimized ${15 + selectedAgents.length * 3} functions\n• Reduced load time by ${40 + Math.random() * 20}%\n• Fixed ${8 + selectedAgents.length} performance issues`,
      "language translation": `• Translated to ${5 + selectedAgents.length} languages\n• Localized cultural references\n• Maintained ${95 + Math.random() * 4}% tone consistency`,
      "predictive modeling": `• Forecasted ${complexityLevel === 'enterprise' ? '12' : '6'}-month trends\n• ${94 + Math.random() * 5}% accuracy confidence\n• Risk assessment with ${selectedAgents.length} scenarios`,
      "security analysis": `• Scanned ${1000 + selectedAgents.length * 500} code lines\n• Identified ${Math.floor(Math.random() * 5)} vulnerabilities\n• Generated security report with recommendations`,
      "sentiment analysis": `• Analyzed ${5000 + selectedAgents.length * 1000} text samples\n• Classified sentiment with ${96 + Math.random() * 3}% accuracy\n• Generated emotional insights dashboard`
    };
    const resultDetails = selectedAgents.map(agent => mockResults[agent.specialty] || `• ${agent.specialty} task completed successfully`).join("\n\n");
    const complexityMultiplier = complexityLevel === "enterprise" ? 2.5 : complexityLevel === "advanced" ? 1.8 : 1;
    const tokenCost = (selectedAgents.length * 0.025 * complexityMultiplier + Math.random() * 0.05).toFixed(4);
    const costSaved = (selectedAgents.length * 12.5 * complexityMultiplier + Math.random() * 25).toFixed(0);
    setResult({
      task: task, agents: selectedAgents.map(a => a.name), complexity: complexityLevel,
      output: `${complexityLevel.toUpperCase()} collaboration complete! ${selectedAgents.length} agents worked together to: ${task}.\n\n${resultDetails}`,
      metrics: {
        executionTime: `${(steps.length * 0.8 * complexityMultiplier).toFixed(1)}s`,
        NovaSyncTokenUsed: tokenCost, successRate: `${(95 + Math.random() * 4).toFixed(1)}%`, costSaved: `$${costSaved}`,
        agentsUsed: selectedAgents.length, networkNodes: Math.floor(selectedAgents.length * complexityMultiplier * 10)
      }
    });
    setIsRunning(false);
  };
  const getTierBadge = (tier) => {
    switch(tier) {
      case "standard": return "bg-gray-600";
      case "premium": return "bg-yellow-600";
      case "enterprise": return "bg-purple-600";
      default: return "bg-gray-600";
    }
  };


  return (
    <section className="py-32 relative bg-black text-white">
      <motion.div
        className="max-w-7xl mx-auto px-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div variants={itemVariants} className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-bold mb-8">
            <span className="text-[var(--neural-green)]">AI Collaboration</span>{" "}
            <span className="text-white">Playground</span>
          </h2>
          <p className="text-xl md:text-2xl text-[var(--green-tint)] max-w-4xl mx-auto">
            Experience NovaSync in action. Select AI agents, define complexity levels, and watch them collaborate in real-time.
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="mb-12 text-center">
          <h3 className="text-xl font-bold text-[var(--neural-green)] mb-4">Select Collaboration Complexity</h3>
          <div className="flex justify-center gap-4">
            {[
              { id: "standard", name: "Standard", desc: "Up to 3 agents", agents: 3 },
              { id: "advanced", name: "Advanced", desc: "Up to 5 agents", agents: 5 },
              { id: "enterprise", name: "Enterprise", desc: "Up to 8 agents", agents: 8 }
            ].map((level) => (
              <button
                key={level.id}
                onClick={() => {
                  setComplexityLevel(level.id);
                  setSelectedAgents(prev => prev.slice(0, level.agents));
                }}
                className={`p-4 rounded-xl border transition-all duration-300 ${
                  complexityLevel === level.id
                    ? 'border-[var(--neural-green)] bg-[var(--neural-green)]/10'
                    : 'border-[var(--obsidian)] bg-[var(--carbon-black)] hover:border-[var(--neural-green)]/50'
                }`}
              >
                <div className="font-bold text-white">{level.name}</div>
                <div className="text-sm text-[var(--green-tint)]">{level.desc}</div>
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="grid lg:grid-cols-12 gap-8">
          {/* Left Column: Agent Selection */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-wrap gap-2 mb-6">
              {AGENT_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-[var(--neural-green)] text-black'
                      : 'bg-[var(--carbon-black)] text-[var(--green-tint)] hover:bg-[var(--obsidian)]'
                  }`}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>
            <h3 className="text-2xl font-bold text-[var(--neural-green)] mb-6">
              Select AI Agents ({selectedAgents.length}/{maxAgents})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto pr-2">
              {filteredAgents.map((agent) => {
                const isSelected = selectedAgents.find(a => a.id === agent.id);
                const isDisabled = !isSelected && selectedAgents.length >= maxAgents;
                return (
                  <motion.div
                    key={agent.id}
                    whileHover={{ scale: isDisabled ? 1 : 1.02 }}
                    whileTap={{ scale: isDisabled ? 1 : 0.98 }}
                    className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 relative ${
                      isSelected ? 'border-[var(--neural-green)] bg-[var(--neural-green)]/10' :
                      isDisabled ? 'border-gray-600 bg-gray-800 opacity-50 cursor-not-allowed' :
                      'border-[var(--obsidian)] bg-[var(--carbon-black)] hover:border-[var(--neural-green)]/50'
                    }`}
                    onClick={() => !isDisabled && handleAgentSelect(agent)}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg bg-${agent.color}-500/20`}>
                        <agent.icon className={`w-5 h-5 text-${agent.color}-400`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-white">{agent.name}</h4>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTierBadge(agent.tier)} text-white`}>
                            {agent.tier}
                          </span>
                        </div>
                        <p className="text-sm text-[var(--green-tint)] leading-relaxed">{agent.capability}</p>
                      </div>
                      {isSelected && <CheckCircle className="w-5 h-5 text-[var(--neural-green)]" />}
                    </div>
                  </motion.div>
                );
              })}
            </div>
            {selectedAgents.length > 0 && (
              <div className="p-4 rounded-xl border border-[var(--neural-green)]/40 bg-[var(--obsidian)]">
                <h4 className="font-semibold text-[var(--neural-green)] mb-3">Selected Collaboration Network:</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {selectedAgents.map((agent) => (
                    <div key={agent.id} className="flex items-center gap-2 p-2 bg-[var(--carbon-black)] rounded-lg">
                      <agent.icon className="w-4 h-4 text-[var(--neural-green)]" />
                      <span className="text-sm text-white truncate">{agent.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Task & Results */}
          <div className="lg:col-span-4 space-y-6">
            <h3 className="text-2xl font-bold text-[var(--neural-green)] mb-6">
              Define Collaboration Task
            </h3>
            <div className="space-y-4">
              <Textarea
                placeholder="Describe your task in detail..."
                value={task}
                onChange={(e) => setTask(e.target.value)}
                className="bg-[var(--carbon-black)] border-[var(--neural-green)]/40 text-white placeholder-[var(--green-tint)] min-h-32 resize-none"
                rows={4}
              />
              <Button
                onClick={runCollaboration}
                disabled={selectedAgents.length === 0 || !task.trim() || isRunning}
                className="w-full bg-[var(--neural-green)] text-black hover:bg-[var(--electric-lime)] text-lg py-6 font-semibold"
              >
                {isRunning ? (
                  <><div className="animate-spin w-5 h-5 mr-3 border-2 border-black border-t-transparent rounded-full" /> Agents Collaborating...</>
                ) : (
                  <><Play className="w-5 h-5 mr-3" /> Start {complexityLevel.charAt(0).toUpperCase() + complexityLevel.slice(1)} Collaboration <ArrowRight className="w-5 h-5 ml-3" /></>
                )}
              </Button>
              <div className="space-y-2">
                <p className="text-sm text-[var(--green-tint)]">Quick suggestions:</p>
                {[
                  "Analyze customer feedback and create improvement roadmap",
                  "Generate marketing content for new product launch",
                ].map((suggestion, index) => (
                  <button key={index} onClick={() => setTask(suggestion)} className="block w-full text-left p-2 text-sm bg-[var(--carbon-black)] hover:bg-[var(--obsidian)] rounded-lg text-[var(--green-tint)] transition-colors">
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
            {isRunning && collaborationSteps.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-xl border border-[var(--neural-green)] bg-[var(--obsidian)] backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-4"><Users className="w-5 h-5 text-[var(--neural-green)]" /><h4 className="font-bold text-[var(--neural-green)]">Live Collaboration Stream</h4></div>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {collaborationSteps.slice(0, currentStep + 1).map((step, index) => (
                    <motion.div key={index} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className={`flex items-center gap-3 p-3 rounded-lg ${index === currentStep ? 'bg-[var(--neural-green)]/20' : 'bg-[var(--carbon-black)]'}`}>
                      {index < currentStep ? <CheckCircle className="w-4 h-4 text-[var(--neural-green)] flex-shrink-0" /> : <div className="w-4 h-4 border-2 border-[var(--neural-green)] rounded-full animate-pulse flex-shrink-0" />}
                      <div className="flex-1"><div className="font-medium text-white text-sm">{step.title}</div><div className="text-xs text-[var(--green-tint)]">{step.description}</div></div>
                      <div className="text-xs text-[var(--neural-green)] font-mono">{step.agent}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
            {result && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-xl border border-[var(--neural-green)] bg-[var(--obsidian)] backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-4"><Sparkles className="w-5 h-5 text-[var(--neural-green)]" /><h4 className="font-bold text-[var(--neural-green)]">{result.complexity.toUpperCase()} Collaboration Complete!</h4></div>
                <div className="mb-6">
                  <h5 className="font-semibold text-white mb-2">Collaboration Results:</h5>
                  <pre className="text-[var(--green-tint)] text-sm leading-relaxed whitespace-pre-wrap font-mono bg-[var(--carbon-black)] p-3 rounded-lg max-h-48 overflow-y-auto">{result.output}</pre>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    <div className="text-center p-3 bg-[var(--carbon-black)] rounded-lg"><Timer className="w-4 h-4 text-[var(--neural-green)] mx-auto mb-1" /><div className="text-sm font-bold text-[var(--neural-green)]">{result.metrics.executionTime}</div><div className="text-xs text-[var(--green-tint)]">Execution Time</div></div>
                    <div className="text-center p-3 bg-[var(--carbon-black)] rounded-lg"><CircleDollarSign className="w-4 h-4 text-[var(--neural-green)] mx-auto mb-1" /><div className="text-sm font-bold text-[var(--neural-green)]">{result.metrics.NovaSyncTokenUsed}</div><div className="text-xs text-[var(--green-tint)]">NovaSync Token Used</div></div>
                    <div className="text-center p-3 bg-[var(--carbon-black)] rounded-lg"><div className="text-sm font-bold text-[var(--neural-green)]">{result.metrics.successRate}</div><div className="text-xs text-[var(--green-tint)]">Success Rate</div></div>
                    <div className="text-center p-3 bg-[var(--carbon-black)] rounded-lg"><div className="text-sm font-bold text-[var(--neural-green)]">{result.metrics.costSaved}</div><div className="text-xs text-[var(--green-tint)]">Cost Saved</div></div>
                    <div className="text-center p-3 bg-[var(--carbon-black)] rounded-lg"><div className="text-sm font-bold text-[var(--neural-green)]">{result.metrics.agentsUsed}</div><div className="text-xs text-[var(--green-tint)]">Agents Used</div></div>
                    <div className="text-center p-3 bg-[var(--carbon-black)] rounded-lg"><div className="text-sm font-bold text-[var(--neural-green)]">{result.metrics.networkNodes}</div><div className="text-xs text-[var(--green-tint)]">Network Nodes</div></div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}