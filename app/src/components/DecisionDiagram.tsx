import { motion } from 'framer-motion';
import { 
  Database, Code, ShieldAlert, CheckCircle, TrendingUp, Cpu, Activity, 
  ShoppingCart, Cloud, Handshake, Briefcase, Layers, DollarSign, 
  Lock, AlertTriangle, RefreshCw, Lightbulb, Sliders 
} from 'lucide-react';
import React from 'react';

const Node = ({ icon: Icon, title, subtitle, delay, x, y, width = 160, glowColor = "indigo" }: { icon: any, title: string, subtitle: string, delay: number, x: number, y: number, width?: number, glowColor?: string }) => {
  const gradientClass = {
    indigo: "from-indigo-500 to-purple-600 shadow-indigo-500/30",
    emerald: "from-emerald-500 to-teal-600 shadow-emerald-500/30",
    blue: "from-blue-500 to-cyan-600 shadow-blue-500/30",
    orange: "from-orange-500 to-amber-600 shadow-orange-500/30",
    rose: "from-rose-500 to-pink-600 shadow-rose-500/30",
    amber: "from-amber-500 to-yellow-600 shadow-amber-500/30",
    teal: "from-teal-500 to-emerald-600 shadow-teal-500/30",
    cyan: "from-cyan-500 to-blue-600 shadow-cyan-500/30",
    purple: "from-purple-500 to-fuchsia-600 shadow-purple-500/30",
    slate: "from-slate-500 to-gray-600 shadow-slate-500/30",
  }[glowColor] || "from-indigo-500 to-purple-600 shadow-indigo-500/30";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className="absolute flex flex-col items-center justify-center bg-gray-900/80 border border-gray-700/50 rounded-xl p-4 shadow-xl backdrop-blur-md z-10"
      style={{ left: x, top: y, width, height: 100 }}
    >
      <div className={`bg-gradient-to-br ${gradientClass} p-2 rounded-full mb-2 shadow-lg`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <h3 className="text-white font-semibold text-xs text-center uppercase tracking-wider">{title}</h3>
      <p className="text-gray-400 text-[10px] text-center mt-1 uppercase">{subtitle}</p>
    </motion.div>
  );
};

const AnimatedPath = ({ d, delay }: { d: string, delay: number }) => (
  <motion.path
    d={d}
    fill="transparent"
    stroke="url(#gradient)"
    strokeWidth="2"
    strokeDasharray="4 8"
    strokeLinecap="round"
    initial={{ pathLength: 0, opacity: 0 }}
    animate={{ pathLength: 1, opacity: 0.4 }}
    transition={{ duration: 1.5, delay, ease: "easeInOut" }}
  />
);

const Particle = ({ pathD, delay, color = "#8b5cf6" }: { pathD: string, delay: number, color?: string }) => (
  <motion.circle
    r="2.5"
    fill={color}
    style={{ filter: `drop-shadow(0 0 6px ${color})` }}
    initial={{ offsetDistance: "0%", opacity: 0 }}
    animate={{ offsetDistance: "100%", opacity: [0, 1, 1, 0] }}
    transition={{ 
      duration: 3, 
      delay, 
      ease: "linear", 
      repeat: Infinity,
      times: [0, 0.1, 0.9, 1]
    }}
    style={{ offsetPath: `path('${pathD}')` }}
  />
);

export const DecisionDiagram: React.FC = () => {
  return (
    <div className="relative w-full mx-auto h-[850px] bg-gray-950/50 rounded-3xl border border-gray-800/80 overflow-x-auto overflow-y-hidden shadow-2xl backdrop-blur-sm custom-scrollbar">
      <div className="relative min-w-[1200px] h-full mx-auto">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-40" />
        
        {/* Gradient Def */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
          
          {/* Paths */}
          {/* Layer 1 to Engine */}
          <AnimatedPath d="M 170 90 C 350 90, 350 390, 500 390" delay={0.1} />
          <AnimatedPath d="M 170 240 C 350 240, 350 390, 500 390" delay={0.2} />
          <AnimatedPath d="M 170 390 C 350 390, 350 390, 500 390" delay={0.3} />
          <AnimatedPath d="M 170 540 C 350 540, 350 390, 500 390" delay={0.4} />
          <AnimatedPath d="M 170 690 C 350 690, 350 390, 500 390" delay={0.5} />

          {/* Layer 2 to Engine */}
          <AnimatedPath d="M 370 165 C 440 165, 440 390, 500 390" delay={0.2} />
          <AnimatedPath d="M 370 315 C 440 315, 440 390, 500 390" delay={0.3} />
          <AnimatedPath d="M 370 465 C 440 465, 440 390, 500 390" delay={0.4} />
          <AnimatedPath d="M 370 615 C 440 615, 440 390, 500 390" delay={0.5} />
          <AnimatedPath d="M 370 765 C 440 765, 440 390, 500 390" delay={0.6} />

          {/* Engine to Guardrails */}
          <AnimatedPath d="M 660 390 L 750 390" delay={1.5} />

          {/* Guardrails to Outcomes */}
          <AnimatedPath d="M 870 390 C 920 390, 920 215, 980 215" delay={2.5} />
          <AnimatedPath d="M 870 390 C 920 390, 920 365, 980 365" delay={2.6} />
          <AnimatedPath d="M 870 390 C 920 390, 920 515, 980 515" delay={2.7} />
          <AnimatedPath d="M 870 390 C 920 390, 920 665, 980 665" delay={2.8} />
          
          {/* Particles */}
          <Particle pathD="M 170 90 C 350 90, 350 390, 500 390" delay={0.4} color="#f43f5e" />
          <Particle pathD="M 170 240 C 350 240, 350 390, 500 390" delay={0.7} color="#6366f1" />
          <Particle pathD="M 170 390 C 350 390, 350 390, 500 390" delay={1.0} color="#3b82f6" />
          <Particle pathD="M 170 540 C 350 540, 350 390, 500 390" delay={1.3} color="#14b8a6" />
          <Particle pathD="M 170 690 C 350 690, 350 390, 500 390" delay={1.6} color="#64748b" />

          <Particle pathD="M 370 165 C 440 165, 440 390, 500 390" delay={0.8} color="#10b981" />
          <Particle pathD="M 370 315 C 440 315, 440 390, 500 390" delay={1.1} color="#f59e0b" />
          <Particle pathD="M 370 465 C 440 465, 440 390, 500 390" delay={1.4} color="#f97316" />
          <Particle pathD="M 370 615 C 440 615, 440 390, 500 390" delay={1.7} color="#06b6d4" />
          <Particle pathD="M 370 765 C 440 765, 440 390, 500 390" delay={2.0} color="#a855f7" />

          <Particle pathD="M 660 390 L 750 390" delay={2.5} color="#a855f7" />

          <Particle pathD="M 870 390 C 920 390, 920 215, 980 215" delay={3.5} color="#f43f5e" />
          <Particle pathD="M 870 390 C 920 390, 920 365, 980 365" delay={3.8} color="#3b82f6" />
          <Particle pathD="M 870 390 C 920 390, 920 515, 980 515" delay={4.1} color="#10b981" />
          <Particle pathD="M 870 390 C 920 390, 920 665, 980 665" delay={4.4} color="#f59e0b" />
        </svg>

        {/* Nodes */}
        {/* Layer 1 Inputs */}
        <Node icon={TrendingUp} title="Strategic Value" subtitle="SVS" x={30} y={40} delay={0.1} glowColor="rose" width={140} />
        <Node icon={Activity} title="Internal Cap." subtitle="ICS" x={30} y={190} delay={0.2} glowColor="indigo" width={140} />
        <Node icon={Briefcase} title="Procurement" subtitle="PECS" x={30} y={340} delay={0.3} glowColor="blue" width={140} />
        <Node icon={Layers} title="Tech Maturity" subtitle="TMAS" x={30} y={490} delay={0.4} glowColor="teal" width={140} />
        <Node icon={Sliders} title="Context Rules" subtitle="CX" x={30} y={640} delay={0.5} glowColor="slate" width={140} />

        {/* Layer 2 Inputs */}
        <Node icon={DollarSign} title="Economic Appeal" subtitle="EAS" x={230} y={115} delay={0.2} glowColor="emerald" width={140} />
        <Node icon={Lock} title="Control & Sov." subtitle="CCSS" x={230} y={265} delay={0.3} glowColor="amber" width={140} />
        <Node icon={AlertTriangle} title="Risk Exposure" subtitle="RES" x={230} y={415} delay={0.4} glowColor="orange" width={140} />
        <Node icon={RefreshCw} title="Flexibility" subtitle="FRS" x={230} y={565} delay={0.5} glowColor="cyan" width={140} />
        <Node icon={Lightbulb} title="Option Value" subtitle="OVS" x={230} y={715} delay={0.6} glowColor="purple" width={140} />

        {/* Engine Layer */}
        <Node icon={Cpu} title="Scoring Engine" subtitle="Utility Function" x={500} y={340} delay={1.0} glowColor="indigo" width={160} />

        {/* Guardrails Layer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 2.0 }}
          className="absolute flex flex-col items-center justify-center bg-gray-900/80 border border-amber-500/30 rounded-xl p-4 shadow-[0_0_20px_rgba(245,158,11,0.15)] backdrop-blur-md z-10"
          style={{ left: 750, top: 340, width: 120, height: 100 }}
        >
          <ShieldAlert className="w-6 h-6 text-amber-500 mb-2" />
          <h3 className="text-white font-bold text-xs text-center leading-tight uppercase tracking-wider">Guardrails</h3>
        </motion.div>

        {/* Outcomes Layer */}
        <Node icon={Code} title="Build" subtitle="Custom Dev" x={980} y={165} delay={3.0} glowColor="rose" width={140} />
        <Node icon={ShoppingCart} title="Buy" subtitle="SaaS / COTS" x={980} y={315} delay={3.2} glowColor="blue" width={140} />
        <Node icon={Cloud} title="Rent" subtitle="Managed Svcs" x={980} y={465} delay={3.4} glowColor="emerald" width={140} />
        <Node icon={Handshake} title="Partner" subtitle="Joint Venture" x={980} y={615} delay={3.6} glowColor="amber" width={140} />
      </div>
    </div>
  );
};


