export const DEFAULT_PLAYERS = ['Elsa', 'Sarath'];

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
  players: [...settings.players],
});

export const createInitialState = () => ({
  settings: { ...defaultSettings },
  currentGame: createNewGame(defaultSettings, 1),
  history: [],
});
