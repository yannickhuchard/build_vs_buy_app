import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { steps } from '../data/wizardSteps';
import { useDecisionStore } from '../store/useDecisionStore';
import { MetricSlider } from './MetricSlider';
import { ChevronRight, ChevronLeft, CheckCircle, Home as HomeIcon } from 'lucide-react';

export const Wizard: React.FC<{ onComplete: () => void, onGoHome?: () => void }> = ({ onComplete, onGoHome }) => {
  const { t } = useTranslation();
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

  const getQuestionNumber = (stepIdx: number, metricIdx: number) => {
    let num = 0;
    for (let i = 0; i < stepIdx; i++) {
      num += steps[i].metrics.length;
    }
    return num + metricIdx + 1;
  };

  return (
    <div className="wizard-container relative">
      {onGoHome && (
        <button 
          onClick={onGoHome}
          className="absolute top-4 left-4 p-2 text-gray-400 hover:text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2 text-sm font-medium border border-gray-800"
        >
          <HomeIcon size={16} /> {t('wizard.context.cancel', { defaultValue: 'Cancel' })}
        </button>
      )}

      <div className="wizard-header pt-8">
        <h1 className="wizard-title">{t(`steps.${step.id}.title`, { defaultValue: step.title })}</h1>
        <p className="wizard-subtitle">{t(`steps.${step.id}.subtitle`, { defaultValue: step.subtitle })}</p>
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
            {step.metrics.map((metric, idx) => (
              <MetricSlider
                key={metric.key}
                label={`${getQuestionNumber(currentStepIndex, idx)}. ${t(`steps.${step.id}.metrics.${metric.key}.label`, { defaultValue: metric.label })}`}
                description={t(`steps.${step.id}.metrics.${metric.key}.description`, { defaultValue: metric.description })}
                value={inputs[metric.key as keyof typeof inputs] as number}
                minLabel={metric.minLabel ? t(`steps.${step.id}.metrics.${metric.key}.minLabel`, { defaultValue: metric.minLabel }) : undefined}
                maxLabel={metric.maxLabel ? t(`steps.${step.id}.metrics.${metric.key}.maxLabel`, { defaultValue: metric.maxLabel }) : undefined}
                details={{
                  explanation: t(`steps.${step.id}.metrics.${metric.key}.explanation`, { defaultValue: metric.details.explanation }),
                  dimension: t(`steps.${step.id}.metrics.${metric.key}.dimension`, { defaultValue: metric.details.dimension }),
                  whyItMatters: t(`steps.${step.id}.metrics.${metric.key}.whyItMatters`, { defaultValue: metric.details.whyItMatters }),
                  example: t(`steps.${step.id}.metrics.${metric.key}.example`, { defaultValue: metric.details.example }),
                  minExplanation: t(`steps.${step.id}.metrics.${metric.key}.minExplanation`, { defaultValue: metric.details.minExplanation }),
                  maxExplanation: t(`steps.${step.id}.metrics.${metric.key}.maxExplanation`, { defaultValue: metric.details.maxExplanation })
                }}
                onChange={(val) => updateInput(metric.key as keyof typeof inputs, val as never)}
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
          <ChevronLeft size={18} /> {t('wizard.back', { defaultValue: 'Back' })}
        </button>
        <button
          className="btn-primary"
          onClick={handleNext}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          {isLastStep ? t('wizard.complete', { defaultValue: 'View Results' }) : t('wizard.next', { defaultValue: 'Next Step' })} 
          {isLastStep ? <CheckCircle size={18} /> : <ChevronRight size={18} />}
        </button>
      </div>
    </div>
  );
};
