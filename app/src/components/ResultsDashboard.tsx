import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDecisionStore } from '../store/useDecisionStore';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale
} from 'chart.js';
import { Radar, Bar } from 'react-chartjs-2';
import { RefreshCcw, AlertTriangle, Save, Home as HomeIcon, Check } from 'lucide-react';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale
);

export const ResultsDashboard: React.FC<{ onReset: () => void, onGoHome: () => void }> = ({ onReset, onGoHome }) => {
  const { result, saveDecision } = useDecisionStore();
  const [projectName, setProjectName] = useState('');
  const [saved, setSaved] = useState(false);
  const { t } = useTranslation();

  const handleSave = () => {
    if (projectName.trim()) {
      saveDecision(projectName.trim());
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
  };

  const radarData = {
    labels: [
      t('diagram.SVS.title', 'Strategic Value Score'), 
      t('diagram.ICS.title', 'Internal Capability Score'), 
      t('diagram.PECS.title', 'Procurement & Externalization Capability Score'), 
      t('diagram.TMAS.title', 'Technology Maturity & Accessibility Score'), 
      t('diagram.EAS.title', 'Economic Attractiveness Score'), 
      t('diagram.CCSS.title', 'Control, Compliance & Sovereignty Score'), 
      t('diagram.RES.title', 'Risk Exposure Score'), 
      t('diagram.FRS.title', 'Flexibility & Reversibility Score'), 
      t('diagram.OVS.title', 'Option Value Score')
    ],
    datasets: [
      {
        label: 'Dimension Scores',
        data: [
          result.scores.svs,
          result.scores.ics,
          result.scores.pecs,
          result.scores.tmas,
          result.scores.eas,
          result.scores.ccss,
          result.scores.res,
          result.scores.frs,
          result.scores.ovs
        ],
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderColor: 'rgba(255, 255, 255, 1)',
        borderWidth: 2,
        pointBackgroundColor: '#fff',
      },
    ],
  };

  const barData = {
    labels: ['Build', 'Buy', 'Rent', 'Partner'],
    datasets: [
      {
        label: 'Utility Score',
        data: [
          result.utilities.build,
          result.utilities.buy,
          result.utilities.rent,
          result.utilities.partner
        ],
        backgroundColor: [
          result.primaryRecommendation === 'Build' ? '#ffffff' : '#525252',
          result.primaryRecommendation === 'Buy' ? '#ffffff' : '#525252',
          result.primaryRecommendation === 'Rent' ? '#ffffff' : '#525252',
          result.primaryRecommendation === 'Partner' ? '#ffffff' : '#525252',
        ],
        borderRadius: 4,
      },
    ],
  };

  const barOptions = {
    indexAxis: 'y' as const,
    responsive: true,
    scales: {
      x: {
        beginAtZero: true,
        max: 100,
        grid: { color: '#262626' },
        ticks: { color: '#a3a3a3' }
      },
      y: {
        grid: { display: false },
        ticks: { color: '#f5f5f5', font: { size: 14, weight: 'bold' as const } }
      }
    },
    plugins: {
      legend: { display: false }
    }
  };

  const radarOptions = {
    scales: {
      r: {
        angleLines: { color: '#262626' },
        grid: { color: '#262626' },
        pointLabels: { color: '#a3a3a3', font: { size: 12 } },
        ticks: { display: false, min: 0, max: 100 }
      }
    },
    plugins: {
      legend: { display: false }
    }
  };

  return (
    <div className="results-container">
      <div className="wizard-header flex justify-between items-center mb-8">
        <div>
          <h1 className="wizard-title">Decision Results</h1>
          <p className="wizard-subtitle">Based on your multi-criteria evaluation.</p>
        </div>
        <button onClick={onGoHome} className="btn-secondary flex items-center gap-2">
          <HomeIcon size={18} /> Home
        </button>
      </div>

      <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.5rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Primary Recommendation</h2>
        <div style={{ fontSize: '4rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--accent-primary)', textShadow: 'var(--shadow-glow)' }}>
          {result.primaryRecommendation}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '1rem', color: 'var(--text-muted)' }}>
          <div>Secondary: <strong style={{color: 'white'}}>{result.secondaryRecommendation}</strong></div>
          <div className="group relative cursor-help">
            Confidence: <strong style={{color: 'white'}}>{result.confidence.toFixed(1)} / 100</strong>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 p-3 bg-gray-800 text-xs text-gray-300 rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none border border-gray-700">
              Confidence score (0-100) indicates the relative margin between the primary and secondary recommendations. A higher score means a more definitive decision.
            </div>
          </div>
        </div>
      </div>

      {result.primaryDrivers && result.primaryDrivers.length > 0 && (
        <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem', borderLeft: '4px solid #6366f1' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#818cf8', fontWeight: 'bold' }}>
            Key Decision Drivers for {result.primaryRecommendation}
          </h3>
          <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-muted)', listStyleType: 'disc' }}>
            {result.primaryDrivers.map((driver, idx) => (
              <li key={idx} style={{ marginBottom: '0.5rem' }}>
                <strong className="text-gray-200">{driver.name}</strong> 
                <span className="text-gray-500 ml-2">(Contribution: {driver.contribution.toFixed(1)} pts)</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {result.eliminations.reasons.length > 0 && (
        <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem', borderLeft: '4px solid #ff4444' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#ffaaaa' }}>
            <AlertTriangle size={20} /> Elimination Rules Applied
          </h3>
          <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-muted)' }}>
            {result.eliminations.reasons.map((reason, idx) => (
              <li key={idx} style={{ marginBottom: '0.5rem' }}>{reason}</li>
            ))}
          </ul>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '3rem' }}>
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Utility Scores</h3>
          <Bar data={barData} options={barOptions} />
        </div>
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Dimension Breakdown</h3>
          <div style={{ height: '300px', display: 'flex', justifyContent: 'center' }}>
            <Radar data={radarData} options={radarOptions} />
          </div>
        </div>
      </div>

      {/* Save Decision Section */}
      <div className="glass-panel mb-8" style={{ padding: '2rem' }}>
        <h3 className="text-xl font-semibold mb-4 text-white">Save Decision</h3>
        <div className="flex gap-4 items-center">
          <input 
            type="text" 
            placeholder="Enter Project Name..." 
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
          />
          <button 
            onClick={handleSave} 
            disabled={!projectName.trim() || saved}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              saved ? 'bg-green-600 text-white' : 'bg-indigo-600 hover:bg-indigo-500 text-white'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {saved ? <><Check size={18} /> Saved!</> : <><Save size={18} /> Save</>}
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <button className="btn-secondary" onClick={onReset} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <RefreshCcw size={18} /> Start New Evaluation
        </button>
      </div>
    </div>
  );
};
