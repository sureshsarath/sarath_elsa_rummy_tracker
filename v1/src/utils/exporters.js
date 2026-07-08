export const downloadFile = (filename, content, type) => {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
};

export const exportJson = (state) => {
  downloadFile(
    `personal-rummy-backup-${new Date().toISOString().slice(0, 10)}.json`,
    JSON.stringify(state, null, 2),
    'application/json',
  );
};

export const exportCsv = (history) => {
  const rows = [
    ['Game Number', 'Winner', 'Date', 'Final Score', 'Rounds', 'Duration Minutes'],
    ...history.map((game) => [
      game.gameNumber,
      game.winner,
      new Date(game.completedAt).toLocaleDateString(),
      game.finalScores.join(' - '),
      game.roundsPlayed,
      Math.max(1, Math.round(game.durationMs / 60000)),
    ]),
  ];
  downloadFile('personal-rummy-history.csv', rows.map((row) => row.join(',')).join('\n'), 'text/csv');
};
