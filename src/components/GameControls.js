import React from 'react';
import '../styles/GameControls.css';

const GameControls = ({ 
  onRestart, 
  score, 
  highScore, 
  gameOver, 
  gameWon 
}) => {
  return (
    <div className="game-controls">
      <div className="score-section">
        <div className="score-container">
          <div className="score-label">SCORE</div>
          <div className="score-value">{score}</div>
        </div>
        <div className="score-container">
          <div className="score-label">BEST</div>
          <div className="score-value">{highScore}</div>
        </div>
      </div>

      <div className="controls-section">
        <button 
          className={`restart-button ${gameOver ? 'game-over' : ''}`}
          onClick={onRestart}
        >
          {gameWon ? 'New Game' : gameOver ? 'Try Again' : 'Restart'}
        </button>
      </div>

      <div className="instructions">
        <p>Use arrow keys or swipe to move tiles</p>
        <p>Join tiles with the same number to merge them!</p>
      </div>
    </div>
  );
};

export default GameControls;
