import { BarChart3 } from 'lucide-react';

export default function Header({ tabs, activeTab, onTabChange }) {
  return (
    <header className="site-header">
      <div className="brand">
        <BarChart3 size={28} aria-hidden="true" />
        <div>
          <h1>Sarath Elsa Personal Rummy Tracker</h1>
          {/* <p>Two-player Indian Rummy scorekeeping</p> */}
        </div>
      </div>
      <nav className="tabs" aria-label="Primary navigation">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            className={tab === activeTab ? 'tab active' : 'tab'}
            onClick={() => onTabChange(tab)}
          >
            {tab}
          </button>
        ))}
      </nav>
    </header>
  );
}
