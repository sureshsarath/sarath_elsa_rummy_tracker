import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import LiveChart from '../LiveChart/LiveChart';
import { exportCsv } from '../../utils/exporters';

export default function History({ history }) {
  const [selectedId, setSelectedId] = useState(history[0]?.id || '');
  const [query, setQuery] = useState('');
  const [winner, setWinner] = useState('All');
  const winners = [...new Set(history.map((game) => game.winner))];
  const selected = history.find((game) => game.id === selectedId) || history[0];

  const filtered = useMemo(
    () =>
      history.filter((game) => {
        const matchesQuery = `${game.gameNumber} ${game.winner} ${game.players.join(' ')} ${game.finalScores.join(' ')}`
          .toLowerCase()
          .includes(query.toLowerCase());
        const matchesWinner = winner === 'All' || game.winner === winner;
        return matchesQuery && matchesWinner;
      }),
    [history, query, winner],
  );

  return (
    <div className="history-layout">
      <section className="card">
        <div className="section-title">
          <div>
            <p className="eyebrow">Completed Games</p>
            <h2>History</h2>
          </div>
          <button type="button" className="ghost-button" onClick={() => exportCsv(history)} disabled={!history.length}>
            Export CSV
          </button>
        </div>
        <div className="history-tools">
          <label className="search-field">
            <Search size={18} aria-hidden="true" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search games" />
          </label>
          <select value={winner} onChange={(event) => setWinner(event.target.value)}>
            <option>All</option>
            {winners.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Game</th>
                <th>Winner</th>
                <th>Date</th>
                <th>Final</th>
                <th>Rounds</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length ? (
                filtered.map((game) => (
                  <tr
                    key={game.id}
                    className={selected?.id === game.id ? 'selected-row' : ''}
                    onClick={() => setSelectedId(game.id)}
                  >
                    <td>{game.gameNumber}</td>
                    <td>{game.winner}</td>
                    <td>{new Date(game.completedAt).toLocaleDateString()}</td>
                    <td>{formatFinalScores(game)}</td>
                    <td>{game.roundsPlayed}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="empty-cell">
                    No games match.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
      {selected ? <HistoryDetail game={selected} /> : <section className="card empty-chart">No completed games yet.</section>}
    </div>
  );
}

function HistoryDetail({ game }) {
  return (
    <section className="stack">
      <section className="card">
        <p className="eyebrow">Game {game.gameNumber}</p>
        <h2>{game.winner} won</h2>
        <div className="summary-grid">
          <Metric label="Final Score" value={formatFinalScores(game)} />
          <Metric label="Rounds" value={game.roundsPlayed} />
          <Metric label="Duration" value={`${Math.max(1, Math.round(game.durationMs / 60000))} min`} />
          <Metric label="Date" value={new Date(game.completedAt).toLocaleDateString()} />
        </div>
      </section>
      <LiveChart game={game} title="Completed Game Chart" />
      <section className="card">
        <h2>Round Detail</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Round</th>
                <th>Dealer</th>
                {game.players.map((player) => (
                  <th key={player}>{player}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {game.rounds.map((round) => (
                <tr key={round.id}>
                  <td>{round.roundNumber}</td>
                  <td>{round.dealer}</td>
                  {game.players.map((player, index) => (
                    <td key={`${round.id}-${player}`}>{round.scores[index] || 0}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  );
}

function formatFinalScores(game) {
  return game.players.map((player, index) => `${player}: ${game.finalScores[index] ?? 0}`).join(' | ');
}

function Metric({ label, value }) {
  return (
    <div className="metric">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
