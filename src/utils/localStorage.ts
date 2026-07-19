export interface DailyRecord {
  date: string;
  sessions: number;
}

export const getHistory = (): Record<string, DailyRecord> => {
  try {
    const data = localStorage.getItem('pomotree_history');
    return data ? JSON.parse(data) : {};
  } catch (e) {
    return {};
  }
};

export const saveSession = () => {
  const history = getHistory();
  const today = new Date().toISOString().split('T')[0];
  if (!history[today]) {
    history[today] = { date: today, sessions: 0 };
  }
  history[today].sessions += 1;
  localStorage.setItem('pomotree_history', JSON.stringify(history));
  return history; // return updated history
};
