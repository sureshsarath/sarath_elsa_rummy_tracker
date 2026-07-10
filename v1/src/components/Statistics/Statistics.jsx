export default function Statistics({ stats, players }) {
  return (
    <div className="stack">
      <section className="card">
        <p className="eyebrow">Overview</p>
        <h2>Statistics</h2>
        <div className="summary-grid">
          <Metric label="Total Games" value={stats.totalGames} />
          <Metric label="Average Rounds" value={stats.averageRounds} />
          <Metric label="Longest Game" value={stats.longestGame} />
          <Metric label="Shortest Game" value={stats.shortestGame} />
          <Metric label="Largest Margin" value={stats.largestWinningMargin} />
          <Metric label="Longest Win Streak" value={stats.totalLongestWinningStreak} />
        </div>
      </section>

      <section className="player-stat-grid">
        {stats.playerStats.map((playerStats) => (
          <article className="card" key={playerStats.player}>
            <p className="eyebrow">{playerStats.player}</p>
            <h2>{playerStats.wins} wins</h2>
            <div className="summary-grid two-col">
              <Metric label="Win Percentage" value={`${playerStats.winPercentage}%`} />
              <Metric label="Average Final Score" value={playerStats.averageFinalScore} />
              <Metric label="Avg Losing Round Score" value={playerStats.averageLosingScore} />
              <Metric label="Total Points" value={playerStats.totalPoints} />
              <Metric label="Avg Points/Round" value={playerStats.averagePointsPerRound} />
              <Metric label="Current Streak" value={stats.currentWinningStreak[playerStats.player] || 0} />
              <Metric label="Longest Streak" value={stats.longestWinningStreak[playerStats.player] || 0} />
            </div>
          </article>
        ))}
      </section>
      {!players.length && <section className="card empty-chart">Add players in settings.</section>}
    </div>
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
