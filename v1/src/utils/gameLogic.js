import { createNewGame } from '../data/defaultState';

export const sumScores = (rounds, playerIndex) =>
  rounds.reduce((total, round) => total + Number(round.scores[playerIndex] || 0), 0);

export const getTotals = (game) => game.players.map((_, index) => sumScores(game.rounds, index));

export const getDealerForRound = (game, roundIndex) =>
  game.players[(game.dealerIndex + roundIndex) % game.players.length];

export const getNextDealer = (game) => getDealerForRound(game, game.rounds.length);

export const getLeader = (game) => {
  const totals = getTotals(game);
  if (totals[0] === totals[1]) return 'Tied';
  return totals[0] < totals[1] ? game.players[0] : game.players[1];
};

export const getLoserIndex = (game) => {
  const totals = getTotals(game);
  if (totals[0] >= game.maxScore || totals[1] >= game.maxScore) {
    return totals[0] > totals[1] ? 0 : 1;
  }
  return -1;
};

export const isGameComplete = (game) => getLoserIndex(game) !== -1;

export const getWinnerIndex = (game) => {
  const loserIndex = getLoserIndex(game);
  return loserIndex === -1 ? -1 : loserIndex === 0 ? 1 : 0;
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
  const scores = rawScores.map((score) => Math.max(0, Number(score) || 0));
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

export const applySettingsToState = (state, settings) => ({
  ...state,
  settings,
  currentGame: {
    ...state.currentGame,
    players: [...settings.players],
    maxScore: Number(settings.maxScore) || 300,
    scootValue: Number(settings.scootValue) || 25,
  },
});
