import { Download, Upload, Trash2, Save } from 'lucide-react';
import { useState } from 'react';
import { exportJson } from '../../utils/exporters';

export default function Settings({ state, settings, onSave, onReset, onImport }) {
  const [form, setForm] = useState(settings);

  const updatePlayer = (index, value) => {
    setForm((current) => ({
      ...current,
      players: current.players.map((player, playerIndex) => (playerIndex === index ? value : player)),
    }));
  };

  const importBackup = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        onImport(JSON.parse(reader.result));
      } catch {
        alert('That backup file could not be imported.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <section className="card settings-card">
      <p className="eyebrow">Preferences</p>
      <h2>Settings</h2>

      <div className="settings-grid">
        {form.players.map((player, index) => (
          <label className="field" key={index}>
            Player {index + 1}
            <input value={player} onChange={(event) => updatePlayer(index, event.target.value)} />
          </label>
        ))}
        <label className="field">
          Maximum score
          <input
            min="1"
            type="number"
            value={form.maxScore}
            onChange={(event) => setForm((current) => ({ ...current, maxScore: event.target.value }))}
          />
        </label>
        <label className="field">
          Scoot value
          <input
            min="1"
            type="number"
            value={form.scootValue}
            onChange={(event) => setForm((current) => ({ ...current, scootValue: event.target.value }))}
          />
        </label>
        <label className="field">
          Theme
          <select value={form.theme} onChange={(event) => setForm((current) => ({ ...current, theme: event.target.value }))}>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>
      </div>

      <div className="action-row">
        <button type="button" className="primary-button" onClick={() => onSave(form)}>
          <Save size={18} aria-hidden="true" />
          Save Settings
        </button>
        <button type="button" className="ghost-button" onClick={() => exportJson(state)}>
          <Download size={18} aria-hidden="true" />
          Export JSON
        </button>
        <label className="ghost-button file-button">
          <Upload size={18} aria-hidden="true" />
          Import JSON
          <input type="file" accept="application/json" onChange={importBackup} />
        </label>
        <button
          type="button"
          className="danger-button"
          onClick={() => {
            if (confirm('Reset all games, settings, and history?')) onReset();
          }}
        >
          <Trash2 size={18} aria-hidden="true" />
          Reset All Data
        </button>
      </div>
    </section>
  );
}
