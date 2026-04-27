import React from 'react';

interface MetricSliderProps {
  label: string;
  description: string;
  value: number;
  minLabel?: string;
  maxLabel?: string;
  onChange: (value: number) => void;
}

export const MetricSlider: React.FC<MetricSliderProps> = ({
  label,
  description,
  value,
  minLabel = "Low",
  maxLabel = "High",
  onChange
}) => {
  return (
    <div className="metric-group glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
      <div className="metric-header">
        <div className="metric-label">{label}</div>
        <div className="metric-value">{value}</div>
      </div>
      <div className="metric-description">{description}</div>
      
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
