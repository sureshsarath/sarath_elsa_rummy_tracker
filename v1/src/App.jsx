import { useMemo, useState } from 'react';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import CurrentGame from './components/CurrentGame/CurrentGame';
import ScoreTable from './components/ScoreTable/ScoreTable';
import DealerPanel from './components/DealerPanel/DealerPanel';
import LiveChart from './components/LiveChart/LiveChart';
import Statistics from './components/Statistics/Statistics';
import History from './components/History/History';
import Settings from './components/Settings/Settings';
import { useRummyState } from './hooks/useRummyState';
import { calculateStats } from './utils/statistics';

const tabs = ['Game', 'History', 'Statistics', 'Settings'];

export default function App() {
  const [activeTab, setActiveTab] = useState('Game');
  const { state, actions } = useRummyState();
  const statsPlayers = useMemo(
    () => [...new Set([...state.settings.players, ...state.history.flatMap((game) => game.players || [])])],
    [state.history, state.settings.players],
  );
  const stats = useMemo(
    () => calculateStats(state.history, statsPlayers),
    [state.history, statsPlayers],
  );

  return (
    <div className="app-shell">
      <Header tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="main-content">
        {activeTab === 'Game' && (
          <div className="dashboard-grid">
            <section className="stack dashboard-summary">
              <CurrentGame game={state.currentGame} />
              <DealerPanel game={state.currentGame} onDealerChange={actions.changeDealer} />
            </section>
            <section className="dashboard-rounds">
              <ScoreTable
                game={state.currentGame}
                onAddRound={actions.addRound}
                onUndo={actions.undoRound}
                onNotesChange={actions.updateNotes}
              />
            </section>
            <section className="dashboard-progress">
              <LiveChart game={state.currentGame} title="Live Score" />
            </section>
          </div>
        )}
        {activeTab === 'History' && <History history={state.history} />}
        {activeTab === 'Statistics' && <Statistics stats={stats} players={statsPlayers} />}
        {activeTab === 'Settings' && (
          <Settings
            state={state}
            settings={state.settings}
            onSave={actions.updateSettings}
            onReset={actions.resetAll}
            onImport={actions.importState}
          />
        )}
      </main>
      <Footer />
    </div>
  );
}
