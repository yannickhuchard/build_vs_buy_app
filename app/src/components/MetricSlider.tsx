import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Info } from 'lucide-react';
import type { MetricDetails } from '../data/wizardSteps';

interface MetricSliderProps {
  label: string;
  description: string;
  value: number;
  minLabel?: string;
  maxLabel?: string;
  details?: MetricDetails;
  onChange: (value: number) => void;
}

export const MetricSlider: React.FC<MetricSliderProps> = ({
  label,
  description,
  value,
  minLabel = "Low",
  maxLabel = "High",
  details,
  onChange
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="metric-group glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
      <div className="metric-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <div className="metric-label">{label}</div>
          <div className="metric-description" style={{ marginBottom: details ? '0.5rem' : '1rem' }}>{description}</div>
        </div>
        <div className="metric-value" style={{ marginLeft: '1rem' }}>{value}</div>
      </div>
      
      {details && (
        <div style={{ marginBottom: '1.5rem' }}>
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              background: 'transparent',
              border: 'none',
              color: '#8b5cf6', // using primary color
              cursor: 'pointer',
              fontSize: '0.875rem',
              fontWeight: 500,
              padding: 0
            }}
          >
            <Info size={16} />
            {isExpanded ? 'Hide Details' : 'Show Details'}
            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                style={{ overflow: 'hidden' }}
              >
                <div style={{ 
                  marginTop: '1rem', 
                  padding: '1rem', 
                  backgroundColor: 'rgba(0,0,0,0.2)', 
                  borderRadius: '0.5rem',
                  border: '1px solid rgba(255,255,255,0.05)',
                  fontSize: '0.875rem',
                  color: '#a1a1aa'
                }}>
                  <div style={{ marginBottom: '0.75rem' }}>
                    <strong style={{ color: '#e4e4e7' }}>Dimension:</strong> {details.dimension}
                  </div>
                  <div style={{ marginBottom: '0.75rem' }}>
                    <strong style={{ color: '#e4e4e7' }}>Explanation:</strong> {details.explanation}
                  </div>
                  <div style={{ marginBottom: '0.75rem' }}>
                    <strong style={{ color: '#e4e4e7' }}>Why it matters:</strong> {details.whyItMatters}
                  </div>
                  <div style={{ marginBottom: '0.75rem' }}>
                    <strong style={{ color: '#e4e4e7' }}>Example:</strong> {details.example}
                  </div>
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: '1fr 1fr', 
                    gap: '1rem', 
                    marginTop: '1rem',
                    paddingTop: '1rem',
                    borderTop: '1px solid rgba(255,255,255,0.1)'
                  }}>
                    <div>
                      <strong style={{ color: '#ef4444', display: 'block', marginBottom: '0.25rem' }}>1 - Min:</strong>
                      {details.minExplanation}
                    </div>
                    <div>
                      <strong style={{ color: '#10b981', display: 'block', marginBottom: '0.25rem' }}>7 - Max:</strong>
                      {details.maxExplanation}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
      
      <input
        type="range"
        min="1"
        max="7"
        step="1"
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value, 10))}
        className="input-slider"
      />
      
      <div className="scale-labels">
        <span>1 - {minLabel}</span>
        <span>4 - Neutral</span>
        <span>7 - {maxLabel}</span>
      </div>
    </div>
  );
};
