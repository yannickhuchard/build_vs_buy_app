import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code, ShieldAlert, TrendingUp, Cpu, Activity, 
  ShoppingCart, Cloud, Handshake, Briefcase, Layers, DollarSign, 
  Lock, AlertTriangle, RefreshCw, Lightbulb, Sliders, X, Info
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface DimensionInfo {
  title: string;
  definition: string;
  whyItMatters: string;
  example: string;
}

export const DIMENSION_DETAILS: Record<string, DimensionInfo> = {
  SVS: {
    title: "Strategic Value Score (SVS)",
    definition: "Measures to what extent the capability is core to the business model, differentiation, and innovation.",
    whyItMatters: "The more strategic the capability, the more Build or Partner is favored to maintain competitive advantage.",
    example: "Custom algorithms for a core business function like dynamic pricing."
  },
  ICS: {
    title: "Internal Capability Score (ICS)",
    definition: "Actual level of technical building expertise, domain mastery, and delivery maturity within the organization.",
    whyItMatters: "Higher internal capability makes Build more feasible and credible, reducing execution risk.",
    example: "Having an experienced internal engineering team with a track record of successful deliveries."
  },
  PECS: {
    title: "Procurement & Externalization Capability Score (PECS)",
    definition: "Ability to specify requirements, contract, govern vendors, and seamlessly integrate external solutions.",
    whyItMatters: "Higher purchasing and governance capability favors Buy, Rent, or Partner models.",
    example: "A strong Vendor Management Office (VMO) capable of managing strict SLAs."
  },
  TMAS: {
    title: "Technology Maturity & Accessibility Score (TMAS)",
    definition: "Existence of stable standards, mature tooling, ecosystem stability, and available skills in the market.",
    whyItMatters: "Higher maturity makes Buy and Rent more viable, as custom solutions become harder to justify against proven COTS.",
    example: "Established CRM solutions like Salesforce, where building from scratch is highly inefficient."
  },
  CX: {
    title: "Context Rules (CX)",
    definition: "Absolute constraints (Mandatory Sovereignty, Time Criticality, Reuse Availability) acting as guardrails for the model.",
    whyItMatters: "Context rules filter out unrealistic options before the scoring engine calculates utility.",
    example: "If 'Disposable' lifecycle is selected, a heavy 'Build' option is heavily discouraged."
  },
  EAS: {
    title: "Economic Attractiveness Score (EAS)",
    definition: "Attractiveness of the upfront cost, TCO over 3 years, cost of evolution, and Time-to-Value.",
    whyItMatters: "Favors the most accessible and cost-effective option over the defined business timeframe.",
    example: "Using an existing SaaS to avoid massive upfront CapEx for a non-core function."
  },
  CCSS: {
    title: "Control, Compliance & Sovereignty Score (CCSS)",
    definition: "Need for data control, regulatory constraints, roadmap control, and legal sovereignty.",
    whyItMatters: "Higher need for control favors Build and restricts public Rent or multi-tenant SaaS options.",
    example: "Managing highly sensitive healthcare (HIPAA) or military-grade data."
  },
  RES: {
    title: "Risk Exposure Score (RES)",
    definition: "Vendor fragility, geopolitical risk, security risk, legal risk, dependency risk, and tech immaturity.",
    whyItMatters: "Higher risk penalizes externalization (Buy/Rent) or relying on immature technology options.",
    example: "Relying on a small, unproven startup for critical banking operations."
  },
  FRS: {
    title: "Flexibility & Reversibility Score (FRS)",
    definition: "Ease of exit, portability, modularity, and switching cost attractiveness.",
    whyItMatters: "Higher flexibility requirement favors Rent, Partner, or highly modular Build architectures to avoid lock-in.",
    example: "Needing the ability to switch cloud infrastructure providers rapidly without major rewrites."
  },
  OVS: {
    title: "Option Value Score (OVS)",
    definition: "Uncertainty regarding tech evolution, demand, innovation velocity, and exit value.",
    whyItMatters: "Higher option value favors Rent to avoid locking into a heavy investment when the market is shifting.",
    example: "Exploring a new generative AI technology where the market and models are rapidly evolving."
  },
  Build: {
    title: "Build (Custom Development)",
    definition: "Constructing a unique solution entirely in-house using custom engineering and architecture.",
    whyItMatters: "Best suited for high strategic value and differentiation where IP ownership is critical.",
    example: "Developing a proprietary trading engine for a hedge fund."
  },
  Buy: {
    title: "Buy (SaaS / COTS)",
    definition: "Procuring a commercially available off-the-shelf software product or SaaS solution.",
    whyItMatters: "Best suited for mature technology spaces and standard business processes where differentiation is low.",
    example: "Purchasing a standard HR or Payroll system."
  },
  Rent: {
    title: "Rent (Managed Services)",
    definition: "Engaging a third party to host or run infrastructure/services (e.g., PaaS/IaaS or specialized managed services).",
    whyItMatters: "Best suited for high flexibility and scalability needs with low upfront investment.",
    example: "Using AWS or Azure for scalable cloud hosting rather than building a data center."
  },
  Partner: {
    title: "Partner (Joint Venture)",
    definition: "Co-developing a solution with a strategic vendor or partner, sharing Intellectual Property and risk.",
    whyItMatters: "Best suited for high strategic value combined with low internal capacity or missing niche expertise.",
    example: "An automaker partnering with a tech firm to build an autonomous driving OS."
  },
  UtilityFunction: {
    title: "Scoring Engine (Utility Function)",
    definition: "The mathematical core evaluating scores against constraints to output relative utility values.",
    whyItMatters: "Translates subjective strategic inputs into an objective, data-driven recommendation.",
    example: "U_Build = 0.24*SVS + 0.22*ICS + ..."
  },
  Guardrails: {
    title: "Guardrails",
    definition: "Hard elimination rules that override standard scoring.",
    whyItMatters: "Prevents the model from recommending mathematically sound but practically impossible scenarios.",
    example: "If Sovereignty Constraint = TRUE, disqualify public cloud Rent."
  }
};

const Node = ({ icon: Icon, title, subtitle, delay, x, y, width = 160, glowColor = "indigo", onClick, isClickable = false }: { icon: LucideIcon, title: string, subtitle: string, delay: number, x: number, y: number, width?: number, glowColor?: string, onClick?: () => void, isClickable?: boolean }) => {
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
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      whileHover={isClickable ? { scale: 1.05, zIndex: 20 } : {}}
      whileTap={isClickable ? { scale: 0.95 } : {}}
      onClick={onClick}
      className={`absolute flex flex-col items-center justify-center bg-gray-900/80 border border-gray-700/50 rounded-xl p-4 shadow-xl backdrop-blur-md z-10 ${isClickable ? 'cursor-pointer hover:border-gray-500/80 hover:shadow-2xl' : 'cursor-default'}`}
      style={{ left: x, top: y, width, height: 100 }}
    >
      <div className={`bg-gradient-to-br ${gradientClass} p-2 rounded-full mb-2 shadow-lg`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <h3 className="text-white font-semibold text-xs text-center uppercase tracking-wider">{title}</h3>
      <p className="text-gray-400 text-[10px] text-center mt-1 uppercase">{subtitle}</p>
      
      {isClickable && (
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
           <Info className="w-3 h-3 text-gray-500" />
        </div>
      )}
    </motion.button>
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
    style={{ filter: `drop-shadow(0 0 6px ${color})`, offsetPath: `path('${pathD}')` } as React.CSSProperties & { offsetPath: string }}
    initial={{ offsetDistance: "0%", opacity: 0 }}
    animate={{ offsetDistance: "100%", opacity: [0, 1, 1, 0] }}
    transition={{ 
      duration: 3, 
      delay, 
      ease: "linear", 
      repeat: Infinity,
      times: [0, 0.1, 0.9, 1]
    }}
  />
);

export const DecisionDiagram: React.FC = () => {
  const [selectedDimension, setSelectedDimension] = useState<string | null>(null);
  const { t } = useTranslation();

  const handleNodeClick = (id: string) => {
    setSelectedDimension(id);
  };

  const closeModal = () => {
    setSelectedDimension(null);
  };

  const activeInfo = selectedDimension ? DIMENSION_DETAILS[selectedDimension] : null;

  const getDimensionInfo = (id: string): DimensionInfo => {
    return {
      title: t(`diagram.${id}.title`, { defaultValue: DIMENSION_DETAILS[id]?.title || id }),
      definition: t(`diagram.${id}.definition`, { defaultValue: DIMENSION_DETAILS[id]?.definition || '' }),
      whyItMatters: t(`diagram.${id}.whyItMatters`, { defaultValue: DIMENSION_DETAILS[id]?.whyItMatters || '' }),
      example: t(`diagram.${id}.example`, { defaultValue: DIMENSION_DETAILS[id]?.example || '' })
    };
  };

  return (
    <div className="relative w-full mx-auto h-[850px] bg-gray-950/50 rounded-3xl border border-gray-800/80 overflow-hidden shadow-2xl backdrop-blur-sm custom-scrollbar group/diagram">
      <div className="relative min-w-[1200px] h-full mx-auto overflow-x-auto overflow-y-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-40 pointer-events-none" />
        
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
        <Node icon={TrendingUp} title={t('diagram.nodes.SVS.title', 'Strategic Value')} subtitle={t('diagram.nodes.SVS.subtitle', 'SVS')} x={30} y={40} delay={0.1} glowColor="rose" width={140} isClickable onClick={() => handleNodeClick('SVS')} />
        <Node icon={Activity} title={t('diagram.nodes.ICS.title', 'Internal Cap.')} subtitle={t('diagram.nodes.ICS.subtitle', 'ICS')} x={30} y={190} delay={0.2} glowColor="indigo" width={140} isClickable onClick={() => handleNodeClick('ICS')} />
        <Node icon={Briefcase} title={t('diagram.nodes.PECS.title', 'Procurement')} subtitle={t('diagram.nodes.PECS.subtitle', 'PECS')} x={30} y={340} delay={0.3} glowColor="blue" width={140} isClickable onClick={() => handleNodeClick('PECS')} />
        <Node icon={Layers} title={t('diagram.nodes.TMAS.title', 'Tech Maturity')} subtitle={t('diagram.nodes.TMAS.subtitle', 'TMAS')} x={30} y={490} delay={0.4} glowColor="teal" width={140} isClickable onClick={() => handleNodeClick('TMAS')} />
        <Node icon={Sliders} title={t('diagram.nodes.CX.title', 'Context Rules')} subtitle={t('diagram.nodes.CX.subtitle', 'CX')} x={30} y={640} delay={0.5} glowColor="slate" width={140} isClickable onClick={() => handleNodeClick('CX')} />

        {/* Layer 2 Inputs */}
        <Node icon={DollarSign} title={t('diagram.nodes.EAS.title', 'Economic Appeal')} subtitle={t('diagram.nodes.EAS.subtitle', 'EAS')} x={230} y={115} delay={0.2} glowColor="emerald" width={140} isClickable onClick={() => handleNodeClick('EAS')} />
        <Node icon={Lock} title={t('diagram.nodes.CCSS.title', 'Control & Sov.')} subtitle={t('diagram.nodes.CCSS.subtitle', 'CCSS')} x={230} y={265} delay={0.3} glowColor="amber" width={140} isClickable onClick={() => handleNodeClick('CCSS')} />
        <Node icon={AlertTriangle} title={t('diagram.nodes.RES.title', 'Risk Exposure')} subtitle={t('diagram.nodes.RES.subtitle', 'RES')} x={230} y={415} delay={0.4} glowColor="orange" width={140} isClickable onClick={() => handleNodeClick('RES')} />
        <Node icon={RefreshCw} title={t('diagram.nodes.FRS.title', 'Flexibility')} subtitle={t('diagram.nodes.FRS.subtitle', 'FRS')} x={230} y={565} delay={0.5} glowColor="cyan" width={140} isClickable onClick={() => handleNodeClick('FRS')} />
        <Node icon={Lightbulb} title={t('diagram.nodes.OVS.title', 'Option Value')} subtitle={t('diagram.nodes.OVS.subtitle', 'OVS')} x={230} y={715} delay={0.6} glowColor="purple" width={140} isClickable onClick={() => handleNodeClick('OVS')} />

        {/* Engine Layer */}
        <Node icon={Cpu} title={t('diagram.nodes.UtilityFunction.title', 'Scoring Engine')} subtitle={t('diagram.nodes.UtilityFunction.subtitle', 'Utility Function')} x={500} y={340} delay={1.0} glowColor="indigo" width={160} isClickable onClick={() => handleNodeClick('UtilityFunction')} />

        {/* Guardrails Layer */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 2.0 }}
          whileHover={{ scale: 1.05, zIndex: 20 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleNodeClick('Guardrails')}
          className="absolute flex flex-col items-center justify-center bg-gray-900/80 border border-amber-500/30 rounded-xl p-4 shadow-[0_0_20px_rgba(245,158,11,0.15)] backdrop-blur-md z-10 cursor-pointer hover:border-amber-500/60"
          style={{ left: 750, top: 340, width: 120, height: 100 }}
        >
          <ShieldAlert className="w-6 h-6 text-amber-500 mb-2" />
          <h3 className="text-white font-bold text-xs text-center leading-tight uppercase tracking-wider">{t('diagram.nodes.Guardrails.title', 'Guardrails')}</h3>
        </motion.button>

        {/* Outcomes Layer */}
        <Node icon={Code} title={t('diagram.nodes.Build.title', 'Build')} subtitle={t('diagram.nodes.Build.subtitle', 'Custom Dev')} x={980} y={165} delay={3.0} glowColor="rose" width={140} isClickable onClick={() => handleNodeClick('Build')} />
        <Node icon={ShoppingCart} title={t('diagram.nodes.Buy.title', 'Buy')} subtitle={t('diagram.nodes.Buy.subtitle', 'SaaS / COTS')} x={980} y={315} delay={3.2} glowColor="blue" width={140} isClickable onClick={() => handleNodeClick('Buy')} />
        <Node icon={Cloud} title={t('diagram.nodes.Rent.title', 'Rent')} subtitle={t('diagram.nodes.Rent.subtitle', 'Managed Svcs')} x={980} y={465} delay={3.4} glowColor="emerald" width={140} isClickable onClick={() => handleNodeClick('Rent')} />
        <Node icon={Handshake} title={t('diagram.nodes.Partner.title', 'Partner')} subtitle={t('diagram.nodes.Partner.subtitle', 'Joint Venture')} x={980} y={615} delay={3.6} glowColor="amber" width={140} isClickable onClick={() => handleNodeClick('Partner')} />
      </div>

      {/* Modal Overlay */}
      <AnimatePresence>
        {selectedDimension && activeInfo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-6"
            onClick={closeModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg bg-gray-900 border border-gray-700/60 rounded-2xl p-8 shadow-2xl overflow-hidden"
            >
              {/* Decorative top gradient */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-rose-500" />
              
              <button 
                onClick={closeModal}
                className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors p-1 bg-gray-800/50 hover:bg-gray-700/50 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>

              <h2 className="text-2xl font-bold text-white mb-6 pr-8">{getDimensionInfo(selectedDimension).title}</h2>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-2">{t('diagram.modal.definition', 'Definition')}</h4>
                  <p className="text-gray-300 leading-relaxed text-sm">{getDimensionInfo(selectedDimension).definition}</p>
                </div>
                
                <div className="p-4 bg-gray-800/50 rounded-xl border border-gray-700/50">
                  <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4" /> {t('diagram.modal.whyItMatters', 'Why It Matters')}
                  </h4>
                  <p className="text-gray-300 leading-relaxed text-sm italic">"{getDimensionInfo(selectedDimension).whyItMatters}"</p>
                </div>
                
                <div>
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">{t('diagram.modal.exampleScenario', 'Example Scenario')}</h4>
                  <p className="text-gray-400 leading-relaxed text-sm">{getDimensionInfo(selectedDimension).example}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};


