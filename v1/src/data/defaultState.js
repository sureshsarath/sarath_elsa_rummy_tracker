export const DEFAULT_PLAYERS = ['Elsa', 'Sarath'];
export const MIN_PLAYERS = 2;
export const MAX_PLAYERS = 6;

export const normalizePlayers = (players = DEFAULT_PLAYERS) => {
  const cleaned = players
    .slice(0, MAX_PLAYERS)
    .map((player, index) => String(player || `Player ${index + 1}`).trim() || `Player ${index + 1}`);

  while (cleaned.length < MIN_PLAYERS) {
    cleaned.push(`Player ${cleaned.length + 1}`);
  }

  return cleaned.map((player, index, allPlayers) => {
    const previousMatches = allPlayers.slice(0, index).filter((name) => name === player).length;
    return previousMatches ? `${player} ${previousMatches + 1}` : player;
  });
};

export const defaultSettings = {
  players: DEFAULT_PLAYERS,
  maxScore: 300,
  scootValue: 25,
  theme: 'light',
};

export const createNewGame = (settings, gameNumber = 1) => ({
  id: crypto.randomUUID(),
  gameNumber,
  startedAt: new Date().toISOString(),
  notes: '',
  rounds: [],
  dealerIndex: 0,
  maxScore: Number(settings.maxScore) || 300,
  scootValue: Number(settings.scootValue) || 25,
  players: normalizePlayers(settings.players),
});

export const createInitialState = () => ({
  settings: { ...defaultSettings },
  currentGame: createNewGame(defaultSettings, 1),
  history: [],
});
