import { Trophy } from 'lucide-react';
import { getLeader, getNextDealer, getTotals } from '../../utils/gameLogic';

const formatScore = (value) => Number(value).toLocaleString();

export default function CurrentGame({ game }) {
  const totals = getTotals(game);
  const leader = getLeader(game);

  return (
    <section className="card">
      <div className="section-title">
        <div>
          <p className="eyebrow">Current Game</p>
          <h2>Game {game.gameNumber}</h2>
        </div>
        <Trophy className="muted-icon" size={28} aria-hidden="true" />
      </div>

      <div className="summary-grid">
        <Metric label="Round" value={game.rounds.length + 1} />
        <Metric label="Max Score" value={formatScore(game.maxScore)} />
        <Metric label="Dealer" value={getNextDealer(game)} />
        <Metric label="Lowest Score" value={leader} />
      </div>

      <div className="player-score-grid">
        {game.players.map((player, index) => {
          const pointsLeft = Math.max(0, game.maxScore - totals[index]);
          const scootsLeft = Math.floor(pointsLeft / game.scootValue);
          return (
            <article className="player-score" key={player}>
              <div>
                <p>{player}</p>
                <strong>{formatScore(totals[index])}</strong>
              </div>
              <span>{formatScore(pointsLeft)} points left</span>
              <span>{scootsLeft} scoots left</span>
            </article>
          );
        })}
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
