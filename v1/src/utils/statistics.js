const percent = (wins, total) => (total ? Math.round((wins / total) * 100) : 0);

export const calculateStats = (history, players) => {
  const statsByPlayer = players.map((player) => {
    const games = history.filter((game) => game.players.includes(player));
    const wins = games.filter((game) => game.winner === player).length;
    const finalScores = games.map((game) => game.finalScores[game.players.indexOf(player)] || 0);
    const losingRoundScores = games.flatMap((game) => {
      const playerIndex = game.players.indexOf(player);
      return game.rounds
        .filter((round) => Number(round.scores[playerIndex] || 0) > Math.min(...round.scores.map((score) => Number(score) || 0)))
        .map((round) => Number(round.scores[playerIndex]) || 0);
    });
    const totalPoints = finalScores.reduce((sum, value) => sum + value, 0);
    const totalLosingRoundPoints = losingRoundScores.reduce((sum, value) => sum + value, 0);
    const rounds = games.reduce((sum, game) => sum + game.roundsPlayed, 0);

    return {
      player,
      games: games.length,
      wins,
      winPercentage: percent(wins, games.length),
      averageFinalScore: games.length ? Math.round(totalPoints / games.length) : 0,
      averageLosingScore: losingRoundScores.length ? Math.round(totalLosingRoundPoints / losingRoundScores.length) : 0,
      totalPoints,
      averagePointsPerRound: rounds ? Math.round(totalPoints / rounds) : 0,
    };
  });

  const sortedByRounds = [...history].sort((a, b) => b.roundsPlayed - a.roundsPlayed);
  const margins = history.map((game) => Math.max(...game.finalScores) - Math.min(...game.finalScores));
  const streaks = getStreaks(history, players);

  return {
    totalGames: history.length,
    playerStats: statsByPlayer,
    longestGame: sortedByRounds[0]?.roundsPlayed || 0,
    shortestGame: sortedByRounds.at(-1)?.roundsPlayed || 0,
    averageRounds: history.length
      ? Math.round(history.reduce((sum, game) => sum + game.roundsPlayed, 0) / history.length)
      : 0,
    largestWinningMargin: margins.length ? Math.max(...margins) : 0,
    currentWinningStreak: streaks.current,
    longestWinningStreak: streaks.longest,
    totalLongestWinningStreak: Math.max(0, ...Object.values(streaks.longest)),
  };
};

const getStreaks = (history, players) => {
  const chronological = [...history].reverse();
  const longest = Object.fromEntries(players.map((player) => [player, 0]));
  const current = Object.fromEntries(players.map((player) => [player, 0]));
  let activeWinner = null;
  let activeCount = 0;

  chronological.forEach((game) => {
    if (game.winner === activeWinner) {
      activeCount += 1;
    } else {
      activeWinner = game.winner;
      activeCount = 1;
    }
    longest[game.winner] = Math.max(longest[game.winner] || 0, activeCount);
  });

  for (let index = 0; index < history.length; index += 1) {
    const winner = history[index]?.winner;
    if (!winner || winner !== history[0]?.winner) break;
    current[winner] = (current[winner] || 0) + 1;
  }

  return { longest, current };
};
