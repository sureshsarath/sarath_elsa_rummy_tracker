import { RotateCcw, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function ScoreTable({ game, onAddRound, onUndo, onNotesChange }) {
  const [scores, setScores] = useState(game.players.map(() => ''));

  useEffect(() => {
    setScores((current) => game.players.map((_, index) => current[index] || ''));
  }, [game.players]);

  const submitRound = (event) => {
    event.preventDefault();
    onAddRound(scores);
    setScores(game.players.map(() => ''));
  };

  return (
    <section className="card">
      <div className="section-title">
        <div>
          <p className="eyebrow">Rounds</p>
          <h2>Add Score</h2>
        </div>
        <button type="button" className="ghost-button" onClick={onUndo} disabled={!game.rounds.length}>
          <RotateCcw size={18} aria-hidden="true" />
          Undo
        </button>
      </div>

      <form className="round-form" onSubmit={submitRound}>
        {game.players.map((player, index) => (
          <label className="field" key={player}>
            {player} score
            <input
              min="0"
              type="number"
              inputMode="numeric"
              value={scores[index]}
              onChange={(event) =>
                setScores((current) => current.map((value, scoreIndex) => (scoreIndex === index ? event.target.value : value)))
              }
              placeholder="0"
            />
          </label>
        ))}
        <button type="submit" className="primary-button">
          <Plus size={18} aria-hidden="true" />
          Add Round
        </button>
      </form>

      <label className="field notes-field">
        Game notes
        <textarea value={game.notes} onChange={(event) => onNotesChange(event.target.value)} rows="3" />
      </label>

      <div className="table-wrap rounds-table-wrap">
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
            {game.rounds.length === 0 ? (
              <tr>
                <td colSpan={game.players.length + 2} className="empty-cell">
                  No rounds yet.
                </td>
              </tr>
            ) : (
              game.rounds.map((round) => (
                <tr key={round.id}>
                  <td>{round.roundNumber}</td>
                  <td>{round.dealer}</td>
                  {game.players.map((player, index) => (
                    <td key={`${round.id}-${player}`}>{round.scores[index] || 0}</td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
