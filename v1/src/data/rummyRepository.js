import { createInitialState } from './defaultState';

const STORAGE_KEY = 'personal-rummy-tracker:v1';

const safeParse = (value) => {
  try {
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
};

export const rummyRepository = {
  load() {
    const stored = safeParse(localStorage.getItem(STORAGE_KEY));
    return stored || createInitialState();
  },

  save(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  },

  clear() {
    localStorage.removeItem(STORAGE_KEY);
  },
};
