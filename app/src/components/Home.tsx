import React from 'react';
import { useDecisionStore } from '../store/useDecisionStore';
import { DecisionDiagram } from './DecisionDiagram';
import { computeDecision } from '../model/DecisionEngine';
import { Play, Trash2, ArrowRight, LayoutDashboard, History } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation, Trans } from 'react-i18next';

interface HomeProps {
  onStartNew: () => void;
  onViewResult: (inputs: import('../model/DecisionEngine').InputVariables) => void;
}

export const Home: React.FC<HomeProps> = ({ onStartNew, onViewResult }) => {
  const { savedDecisions, deleteDecision, updateInput } = useDecisionStore();
  const { t } = useTranslation();

  const handleView = (decision: import('../store/useDecisionStore').SavedDecision) => {
    Object.entries(decision.inputs).forEach(([k, v]) => {
      updateInput(k as keyof import('../model/DecisionEngine').InputVariables, v as never);
    });
    onViewResult(decision.inputs);
  };

  const getRecommendationColor = (rec: string) => {
    switch(rec) {
      case 'Build': return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      case 'Buy': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'Rent': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Partner': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  return (
    <div className="relative min-h-screen bg-[#050505] overflow-hidden">
      {/* Premium Background Effects */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-900/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-900/20 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="relative w-full max-w-[1400px] mx-auto py-16 px-6 z-10">
        
        {/* Hero Section */}
        <div className="text-center mb-24 mt-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-indigo-300 text-sm font-medium mb-6 backdrop-blur-md"
          >
            <LayoutDashboard className="w-4 h-4" />
            {t('home.badge')}
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white via-indigo-200 to-purple-400 mb-6 tracking-tight leading-tight"
          >
            {t('home.title')}
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-gray-400 text-xl max-w-3xl mx-auto font-light leading-relaxed mb-10"
          >
            <Trans i18nKey="home.subtitle">
              Evaluate your technology capabilities across 40+ strategic metrics to arrive at a data-driven <strong className="text-gray-200 font-medium">Build vs Buy vs Rent vs Partner</strong> decision with institutional guardrails.
            </Trans>
          </motion.p>
          
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.4 }}
            onClick={onStartNew}
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-[0_0_40px_rgba(79,70,229,0.3)] hover:shadow-[0_0_60px_rgba(79,70,229,0.5)] transition-all overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <Play className="w-6 h-6 relative z-10 fill-current" />
            <span className="relative z-10">{t('home.startBtn')}</span>
          </motion.button>
        </div>

        {/* Diagram Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mb-32"
        >
          <div className="flex items-center justify-center gap-3 mb-10">
            <h2 className="text-3xl font-bold text-white tracking-tight">{t('home.architecture')}</h2>
          </div>
          <DecisionDiagram />
        </motion.div>

        {/* Data Table Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-indigo-500/20 rounded-lg border border-indigo-500/30">
              <History className="w-5 h-5 text-indigo-400" />
            </div>
            <h2 className="text-3xl font-bold text-white tracking-tight">{t('home.history')}</h2>
          </div>
          
          {savedDecisions.length === 0 ? (
            <div className="bg-white/5 border border-white/10 rounded-3xl p-16 text-center backdrop-blur-xl">
              <div className="w-16 h-16 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center mx-auto mb-4">
                <LayoutDashboard className="w-8 h-8 text-gray-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-300 mb-2">{t('home.noProjects')}</h3>
              <p className="text-gray-500 max-w-md mx-auto">
                {t('home.noProjectsDesc')}
              </p>
            </div>
          ) : (
            <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl shadow-2xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-white/5 border-b border-white/10 text-gray-400 text-xs uppercase tracking-wider font-semibold">
                      <th className="p-5">{t('home.table.projectName')}</th>
                      <th className="p-5">{t('home.table.date')}</th>
                      <th className="p-5">{t('home.table.recommendation')}</th>
                      <th className="p-5">{t('home.table.confidence')}</th>
                      <th className="p-5 text-right">{t('home.table.manage')}</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-300 divide-y divide-white/5">
                    {savedDecisions.map((d) => {
                      const currentResult = computeDecision(d.inputs);
                      return (
                        <tr key={d.id} className="group hover:bg-white/[0.03] transition-colors">
                          <td className="p-5 font-semibold text-white">{d.projectName}</td>
                          <td className="p-5 text-sm text-gray-400">{new Date(d.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</td>
                          <td className="p-5">
                            <span className={`px-3 py-1.5 border rounded-full text-xs font-bold tracking-wide ${getRecommendationColor(currentResult.primaryRecommendation)}`}>
                              {currentResult.primaryRecommendation}
                            </span>
                          </td>
                          <td className="p-5">
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full rounded-full ${currentResult.confidence > 15 ? 'bg-emerald-500' : currentResult.confidence > 5 ? 'bg-amber-500' : 'bg-gray-500'}`}
                                  style={{ width: `${Math.min(100, Math.max(0, currentResult.confidence))}%` }}
                                />
                              </div>
                              <span className="text-sm font-mono text-gray-400">
                                {currentResult.confidence.toFixed(1)}
                              </span>
                            </div>
                          </td>
                          <td className="p-5 text-right flex justify-end gap-2">
                            <motion.button 
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => handleView(d)}
                              className="p-2.5 text-indigo-400 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 hover:border-indigo-500/40 transition-colors rounded-xl"
                              title="View Detailed Results"
                            >
                              <ArrowRight className="w-4 h-4" />
                            </motion.button>
                            <motion.button 
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => deleteDecision(d.id)}
                              className="p-2.5 text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 hover:border-rose-500/40 transition-colors rounded-xl"
                              title="Delete Project"
                            >
                              <Trash2 className="w-4 h-4" />
                            </motion.button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};
