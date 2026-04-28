import { useState } from 'react';
import { Wizard } from './components/Wizard';
import { ResultsDashboard } from './components/ResultsDashboard';
import { Home } from './components/Home';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { useDecisionStore } from './store/useDecisionStore';
import './index.css';

type ViewState = 'home' | 'wizard' | 'results';

function App() {
  const [view, setView] = useState<ViewState>('home');
  const { reset } = useDecisionStore();

  const handleStartNew = () => {
    reset();
    setView('wizard');
  };

  const handleViewResult = () => {
    setView('results');
  };

  const handleCompleteWizard = () => {
    setView('results');
  };

  const handleGoHome = () => {
    setView('home');
  };

  return (
    <div className="layout-container relative">
      <div className="absolute top-6 right-6 z-50">
        <LanguageSwitcher />
      </div>
      {view === 'home' && (
        <Home onStartNew={handleStartNew} onViewResult={handleViewResult} />
      )}
      {view === 'wizard' && (
        <Wizard onComplete={handleCompleteWizard} onGoHome={handleGoHome} />
      )}
      {view === 'results' && (
        <ResultsDashboard onReset={handleStartNew} onGoHome={handleGoHome} />
      )}
    </div>
  );
}

export default App;
