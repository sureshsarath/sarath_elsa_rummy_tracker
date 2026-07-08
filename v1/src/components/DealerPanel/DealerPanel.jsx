import { Repeat2 } from 'lucide-react';
import { getNextDealer } from '../../utils/gameLogic';

export default function DealerPanel({ game, onDealerChange }) {
  return (
    <section className="card compact-card">
      <div className="section-title">
        <div>
          <p className="eyebrow">Dealer</p>
          <h2>Rotation</h2>
        </div>
        <Repeat2 className="muted-icon" size={24} aria-hidden="true" />
      </div>
      <div className="dealer-row">
        <Metric label="Current Dealer" value={getNextDealer(game)} />
        <Metric label="Next Dealer" value={game.players[(game.dealerIndex + game.rounds.length + 1) % game.players.length]} />
        <label className="field">
          Manual dealer
          <select value={game.dealerIndex} onChange={(event) => onDealerChange(event.target.value)}>
            {game.players.map((player, index) => (
              <option value={index} key={player}>
                {player}
              </option>
            ))}
          </select>
        </label>
      </div>
    </section>
  );
}

function Metric({ label, value }) {
  return (
    <div className="metric">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
