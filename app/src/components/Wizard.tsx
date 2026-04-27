import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { steps } from '../data/wizardSteps';
import { useDecisionStore } from '../store/useDecisionStore';
import { MetricSlider } from './MetricSlider';
import { ChevronRight, ChevronLeft, CheckCircle, Home as HomeIcon } from 'lucide-react';

export const Wizard: React.FC<{ onComplete: () => void, onGoHome?: () => void }> = ({ onComplete, onGoHome }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const { inputs, updateInput } = useDecisionStore();

  const step = steps[currentStepIndex];
  const isLastStep = currentStepIndex === steps.length - 1;

  const handleNext = () => {
    if (isLastStep) {
      onComplete();
    } else {
      setCurrentStepIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  return (
    <div className="wizard-container relative">
      {onGoHome && (
        <button 
          onClick={onGoHome}
          className="absolute top-4 left-4 p-2 text-gray-400 hover:text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2 text-sm font-medium border border-gray-800"
        >
          <HomeIcon size={16} /> Cancel
        </button>
      )}

      <div className="wizard-header pt-8">
        <h1 className="wizard-title">{step.title}</h1>
        <p className="wizard-subtitle">{step.subtitle}</p>
      </div>

      <div className="step-indicator">
        {steps.map((s, idx) => (
          <div
            key={s.id}
            className={`step-dot ${idx === currentStepIndex ? 'active' : ''} ${idx < currentStepIndex ? 'completed' : ''}`}
            title={s.title}
          />
        ))}
      </div>

      <div style={{ position: 'relative', minHeight: '400px' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStepIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {step.metrics.map((metric) => (
              <MetricSlider
                key={metric.key}
                label={metric.label}
                description={metric.description}
                value={inputs[metric.key as keyof typeof inputs] as number}
                minLabel={metric.minLabel}
                maxLabel={metric.maxLabel}
                onChange={(val) => updateInput(metric.key as any, val as never)}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="step-footer">
        <button
          className={`btn-secondary ${currentStepIndex === 0 ? 'btn-disabled' : ''}`}
          onClick={handlePrev}
          disabled={currentStepIndex === 0}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <ChevronLeft size={18} /> Back
        </button>
        <button
          className="btn-primary"
          onClick={handleNext}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          {isLastStep ? 'View Results' : 'Next Step'} 
          {isLastStep ? <CheckCircle size={18} /> : <ChevronRight size={18} />}
        </button>
      </div>
    </div>
  );
};
