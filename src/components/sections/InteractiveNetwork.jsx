import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap } from "lucide-react";
import DotGrid from "@/components/ui/DotGrid";

// Constants (SYNERGIES, MOCK_AGENTS) remain the same
const SYNERGIES = { 'data_analysis': { 'image_processing': 'Create data-driven visualizations and infographics.', 'predictive_modeling': 'Enhance forecasts with deep data analysis.', 'content_generation': 'Generate automated reports and insights from raw data.' }, 'image_processing': { 'content_generation': 'Produce visually rich articles and marketing materials.', 'data_analysis': 'Create data-driven visualizations and infographics.' }, 'code_execution': { 'predictive_modeling': 'Deploy and monitor predictive models in real-time.', 'data_analysis': 'Build automated data processing pipelines.' }, 'language_translation': { 'content_generation': 'Translate and localize content for global audiences instantly.' } };
const MOCK_AGENTS = [ { id: '1', name: 'DataCruncher', capability: 'data_analysis', status: 'online', energy_level: 85, connections: ['2'] }, { id: '2', name: 'ArtisanAI', capability: 'image_processing', status: 'online', energy_level: 92, connections: ['1', '3'] }, { id: '3', name: 'MarketPredict', capability: 'predictive_modeling', status: 'busy', energy_level: 78, connections: ['2', '4'] }, { id: '4', name: 'CodeGuardian', capability: 'code_execution', status: 'online', energy_level: 96, connections: ['3', '5'] }, { id: '5', name: 'LingoTranslate', capability: 'language_translation', status: 'online', energy_level: 88, connections: ['4', '6'] }, { id: '6', name: 'StoryWeaver', capability: 'content_generation', status: 'online', energy_level: 91, connections: ['5'] } ];

export default function InteractiveNetwork() {
  const canvasRef = useRef(null);
  const [agents, setAgents] = useState([]);
  const [nodes, setNodes] = useState([]);
  const [connections, setConnections] = useState([]);
  const [draggingState, setDraggingState] = useState(null);
  const [synergyNotification, setSynergyNotification] = useState(null);
  const [dataFlows, setDataFlows] = useState([]);
  const notificationTimer = useRef(null);

  useEffect(() => { const initializeAgents = () => { try { setAgents(MOCK_AGENTS); } catch (error) { console.warn('Failed to load agents, using fallback:', error); setAgents(MOCK_AGENTS); } }; initializeAgents(); }, []);

  useEffect(() => {
    if (agents.length === 0 || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animationFrameId;
    const resizeCanvas = () => { try { const dpr = window.devicePixelRatio || 1; const rect = canvas.getBoundingClientRect(); canvas.width = rect.width * dpr; canvas.height = rect.height * dpr; ctx.scale(dpr, dpr); initializeNodePositions(); } catch (error) { console.warn('Canvas resize error:', error); } };
    const initializeNodePositions = () => {
        const rect = canvas.getBoundingClientRect();
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const radius = Math.min(rect.width, rect.height) * 0.35;
        const initialNodes = agents.map((agent, index) => {
            const angle = (index / agents.length) * Math.PI * 2;
            return { ...agent, x: centerX + Math.cos(angle) * radius, y: centerY + Math.sin(angle) * radius, pulse: Math.random() * Math.PI * 2, };
        });
        setNodes(initialNodes);
        const initialConnections = agents.flatMap(agent => (agent.connections || []).map(connId => ({ from: agent.id, to: connId }))).filter((c, i, a) => a.findIndex(t => (t.from === c.from && t.to === c.to) || (t.from === c.to && t.to === c.from)) === i);
        setConnections(initialConnections);
    };
    const drawDataFlows = (ctx) => {
        const updatedFlows = [];
        dataFlows.forEach(flow => {
            if (flow.progress < 1) {
                flow.progress += flow.speed;
                const currentX = flow.from.x + (flow.to.x - flow.from.x) * flow.progress;
                const currentY = flow.from.y + (flow.to.y - flow.from.y) * flow.progress;
                ctx.fillStyle = `rgba(0, 255, 65, ${1 - flow.progress})`;
                ctx.beginPath();
                ctx.arc(currentX, currentY, 2, 0, Math.PI * 2);
                ctx.fill();
                updatedFlows.push(flow);
            }
        });
        setDataFlows(updatedFlows);
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    const animate = () => {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
      nodes.forEach(node => { if (node.pulse !== undefined) { node.pulse += 0.05; } });
      drawDataFlows(ctx);
      connections.forEach(({ from, to }) => {
        const fromNode = nodes.find(n => n.id === from);
        const toNode = nodes.find(n => n.id === to);
        if (fromNode && toNode) {
          const opacity = 0.3 + 0.3 * Math.sin(fromNode.pulse || 0);
          ctx.strokeStyle = `rgba(0, 255, 65, ${opacity})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(fromNode.x, fromNode.y);
          ctx.lineTo(toNode.x, toNode.y);
          ctx.stroke();
        }
      });
      if (draggingState) {
        ctx.strokeStyle = `rgba(0, 255, 65, 0.8)`;
        ctx.lineWidth = 3;
        ctx.setLineDash([10, 5]);
        ctx.beginPath();
        ctx.moveTo(draggingState.startX, draggingState.startY);
        ctx.lineTo(draggingState.currentX, draggingState.currentY);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      nodes.forEach(node => {
        const size = 18;
        const statusColor = node.status === 'online' ? '#00FF41' : node.status === 'busy' ? '#FFFF00' : '#FF0040';
        ctx.shadowColor = statusColor;
        ctx.shadowBlur = 10 + 10 * Math.sin(node.pulse || 0);
        ctx.fillStyle = statusColor;
        ctx.beginPath();
        ctx.arc(node.x, node.y, size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = statusColor;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(node.x, node.y, size + 8, 0, Math.PI * 2 * ((node.energy_level || 50) / 100));
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 13px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(node.name || 'Agent', node.x, node.y + size + 22);
        ctx.font = '11px Inter';
        ctx.fillStyle = '#CCFFCC';
        ctx.fillText((node.capability || 'unknown').replace('_', ' '), node.x, node.y + size + 36);
      });
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();
    const getMousePos = (e) => { const rect = canvas.getBoundingClientRect(); return { x: e.clientX - rect.left, y: e.clientY - rect.top }; };
    const handleMouseDown = (e) => {
        const pos = getMousePos(e);
        const clickedNode = nodes.find(node => Math.sqrt((pos.x - node.x)**2 + (pos.y - node.y)**2) < 30);
        if (clickedNode) {
          setDraggingState({ node: clickedNode, startX: clickedNode.x, startY: clickedNode.y, currentX: pos.x, currentY: pos.y, });
        }
    };
    const handleMouseMove = (e) => { if (draggingState) { const pos = getMousePos(e); setDraggingState(prev => ({ ...prev, currentX: pos.x, currentY: pos.y })); } };
    const handleMouseUp = (e) => {
        if (draggingState) {
          const pos = getMousePos(e);
          const targetNode = nodes.find(node => Math.sqrt((pos.x - node.x)**2 + (pos.y - node.y)**2) < 30);
          if (targetNode && targetNode.id !== draggingState.node.id) {
              const newConnection = { from: draggingState.node.id, to: targetNode.id };
              const connectionExists = connections.some(c => (c.from === newConnection.from && c.to === newConnection.to) || (c.from === newConnection.to && c.to === newConnection.from));
              if (!connectionExists) {
                  setConnections(prev => [...prev, newConnection]);
                  const fromNode = draggingState.node;
                  const toNode = targetNode;
                  const newFlows = [];
                  for (let i = 0; i < 20; i++) {
                      newFlows.push({ id: Math.random(), from: { x: fromNode.x, y: fromNode.y }, to: { x: toNode.x, y: toNode.y }, progress: i * -0.05, speed: 0.005 + Math.random() * 0.005 });
                  }
                  setDataFlows(prev => [...prev, ...newFlows]);
                  const cap1 = fromNode.capability;
                  const cap2 = toNode.capability;
                  let synergyMessage = (SYNERGIES[cap1] && SYNERGIES[cap1][cap2]) || (SYNERGIES[cap2] && SYNERGIES[cap2][cap1]);
                  if (!synergyMessage) {
                    synergyMessage = `A new collaboration pathway has been established, enabling novel operational capabilities.`;
                  }
                  if (notificationTimer.current) clearTimeout(notificationTimer.current);
                  setSynergyNotification({ id: Date.now(), message: synergyMessage, from: fromNode.name, to: toNode.name });
                  notificationTimer.current = setTimeout(() => setSynergyNotification(null), 5000);
              }
          }
          setDraggingState(null);
        }
    };
    canvas.addEventListener('mousedown', handleMouseDown);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      canvas.removeEventListener('mousedown', handleMouseDown);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseup', handleMouseUp);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (notificationTimer.current) clearTimeout(notificationTimer.current);
    };
  }, [agents, nodes, connections, draggingState, dataFlows]);
 
  return (
    <div className="relative w-full h-[600px] rounded-2xl border border-green-400/20 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-50">
        <DotGrid
            className="w-full h-full"
            dotSize={2}
            gap={10}
            baseColor="rgba(121, 201, 134, 0.15)"
            activeColor="#79c986"
            proximity={110}
            shockRadius={390}
            shockStrength={3}
            resistance={500}
            returnDuration={1.5}
        />
      </div>

      <canvas
        ref={canvasRef}
        className="relative z-10 w-full h-full cursor-pointer mix-blend-color-dodge"
        style={{ width: '100%', height: '100%' }}
      />
      <div className="absolute top-4 left-4 text-green-200 text-sm bg-black/50 backdrop-blur-sm p-3 rounded-lg border border-white/10 z-10">
        Drag from one agent to another to forge a new connection.
      </div>
      <div className="absolute top-4 right-4 text-xs bg-black/50 backdrop-blur-sm p-3 rounded-lg border border-white/10 z-10">
        <h4 className="font-bold text-white mb-2">Agent Status</h4>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-3 h-3 rounded-full bg-[#00FF41]"></div>
          <span className="text-gray-300">Online</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#FFFF00]"></div>
          <span className="text-gray-300">Busy</span>
        </div>
      </div>
      <AnimatePresence>
        {synergyNotification && (
            <motion.div
                key={synergyNotification.id}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                transition={{ ease: "easeInOut", duration: 0.5 }}
                // --- POSITIONING CLASSES UPDATED HERE ---
                className="absolute bottom-4 right-4 w-full max-w-sm p-5 rounded-xl bg-black/60 backdrop-blur-md border-2 border-green-400/50 shadow-2xl shadow-green-400/20 z-20"
            >
                <div className="flex items-start gap-4">
                    <div className="p-2 bg-green-400/20 rounded-full">
                        <Zap className="w-6 h-6 text-green-400" />
                    </div>
                    <div>
                        <p className="font-bold text-lg text-green-400">New Synergy Unlocked!</p>
                        <p className="text-white mb-2"><span className="font-semibold">{synergyNotification.from}</span> and <span className="font-semibold">{synergyNotification.to}</span> can now collaborate.</p>
                        <p className="text-green-200 text-sm">{synergyNotification.message}</p>
                    </div>
                    <button onClick={() => setSynergyNotification(null)} className="absolute top-2 right-2 text-gray-400 hover:text-white">&times;</button>
                </div>
            </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}