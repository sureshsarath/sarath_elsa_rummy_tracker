import { createNewGame, normalizePlayers } from '../data/defaultState';

export const sumScores = (rounds, playerIndex) =>
  rounds.reduce((total, round) => total + Number(round.scores[playerIndex] || 0), 0);

export const getTotals = (game) => game.players.map((_, index) => sumScores(game.rounds, index));

export const getDealerForRound = (game, roundIndex) =>
  game.players[(game.dealerIndex + roundIndex) % game.players.length];

export const getNextDealer = (game) => getDealerForRound(game, game.rounds.length);

export const getLeader = (game) => {
  const totals = getTotals(game);
  const bestScore = Math.min(...totals);
  const leaders = game.players.filter((_, index) => totals[index] === bestScore);
  return leaders.length === 1 ? leaders[0] : `Tied: ${leaders.join(', ')}`;
};

export const getLoserIndex = (game) => {
  const totals = getTotals(game);
  if (!totals.some((total) => total >= game.maxScore)) return -1;
  return totals.indexOf(Math.max(...totals));
};

export const isGameComplete = (game) => getLoserIndex(game) !== -1;

export const getWinnerIndex = (game) => {
  if (getLoserIndex(game) === -1) return -1;
  const totals = getTotals(game);
  return totals.indexOf(Math.min(...totals));
};

export const getGameSummary = (game) => {
  const totals = getTotals(game);
  const winnerIndex = getWinnerIndex(game);
  const loserIndex = getLoserIndex(game);
  return {
    ...game,
    completedAt: new Date().toISOString(),
    durationMs: Date.now() - new Date(game.startedAt).getTime(),
    finalScores: totals,
    winner: winnerIndex >= 0 ? game.players[winnerIndex] : null,
    loser: loserIndex >= 0 ? game.players[loserIndex] : null,
    winnerIndex,
    loserIndex,
    roundsPlayed: game.rounds.length,
  };
};

export const addRoundToState = (state, rawScores) => {
  const scores = state.currentGame.players.map((_, index) => Math.max(0, Number(rawScores[index]) || 0));
  const round = {
    id: crypto.randomUUID(),
    roundNumber: state.currentGame.rounds.length + 1,
    scores,
    dealer: getNextDealer(state.currentGame),
    createdAt: new Date().toISOString(),
  };

  const updatedGame = {
    ...state.currentGame,
    rounds: [...state.currentGame.rounds, round],
  };

  if (!isGameComplete(updatedGame)) {
    return { ...state, currentGame: updatedGame };
  }

  const completedGame = getGameSummary(updatedGame);
  return {
    ...state,
    history: [completedGame, ...state.history],
    currentGame: createNewGame(state.settings, completedGame.gameNumber + 1),
  };
};

export const undoRoundFromState = (state) => ({
  ...state,
  currentGame: {
    ...state.currentGame,
    rounds: state.currentGame.rounds.slice(0, -1),
  },
});

export const calculateCumulativeSeries = (game) => {
  const totals = game.players.map(() => 0);
  return game.rounds.map((round) => {
    round.scores.forEach((score, index) => {
      totals[index] += Number(score) || 0;
    });
    return {
      roundNumber: round.roundNumber,
      totals: [...totals],
    };
  });
};

export const applySettingsToState = (state, settings) => {
  const players = normalizePlayers(settings.players);
  const maxScore = Number(settings.maxScore) || 300;
  const scootValue = Number(settings.scootValue) || 25;

  return {
    ...state,
    settings: {
      ...settings,
      players,
      maxScore,
      scootValue,
    },
    currentGame: {
      ...state.currentGame,
      players,
      maxScore,
      scootValue,
      dealerIndex: Math.min(state.currentGame.dealerIndex, players.length - 1),
    },
  };
};
