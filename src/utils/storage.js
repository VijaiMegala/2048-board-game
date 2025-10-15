
const HIGH_SCORE_KEY = '2048-high-score';


export const getHighScore = () => {
  try {
    const stored = localStorage.getItem(HIGH_SCORE_KEY);
    return stored ? parseInt(stored, 10) : 0;
  } catch (error) {
    console.warn('Failed to get high score from localStorage:', error);
    return 0;
  }
};


export const saveHighScore = (score) => {
  try {
    localStorage.setItem(HIGH_SCORE_KEY, score.toString());
  } catch (error) {
    console.warn('Failed to save high score to localStorage:', error);
  }
};


export const updateHighScore = (currentScore) => {
  const currentHighScore = getHighScore();
  if (currentScore > currentHighScore) {
    saveHighScore(currentScore);
    return currentScore;
  }
  return currentHighScore;
};
