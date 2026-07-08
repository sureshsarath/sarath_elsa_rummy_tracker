import { useEffect, useMemo, useState } from 'react';
import { createInitialState, createNewGame } from '../data/defaultState';
import { rummyRepository } from '../data/rummyRepository';
import { addRoundToState, applySettingsToState, undoRoundFromState } from '../utils/gameLogic';

export const useRummyState = () => {
  const [state, setState] = useState(() => rummyRepository.load());

  useEffect(() => {
    rummyRepository.save(state);
    document.documentElement.dataset.theme = state.settings.theme;
  }, [state]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') {
        event.preventDefault();
        setState((current) => undoRoundFromState(current));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const actions = useMemo(
    () => ({
      addRound(scores) {
        setState((current) => addRoundToState(current, scores));
      },
      undoRound() {
        setState((current) => undoRoundFromState(current));
      },
      changeDealer(dealerIndex) {
        setState((current) => ({
          ...current,
          currentGame: { ...current.currentGame, dealerIndex: Number(dealerIndex) },
        }));
      },
      updateNotes(notes) {
        setState((current) => ({
          ...current,
          currentGame: { ...current.currentGame, notes },
        }));
      },
      updateSettings(settings) {
        setState((current) => applySettingsToState(current, settings));
      },
      resetAll() {
        rummyRepository.clear();
        setState(createInitialState());
      },
      importState(nextState) {
        setState(nextState);
      },
      startFreshGame() {
        setState((current) => ({
          ...current,
          currentGame: createNewGame(current.settings, current.currentGame.gameNumber),
        }));
      },
    }),
    [],
  );

  return { state, actions };
};
