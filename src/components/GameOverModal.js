import React from 'react';
import '../styles/GameOverModal.css';

const GameOverModal = ({ isOpen, gameWon, score, highScore, onRestart, onClose }) => {
  if (!isOpen) return null;

  const isNewHighScore = score > highScore;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">
            {gameWon ? '🎉 You Won!' : '😢 Game Over'}
          </h2>
        </div>
        
        <div className="modal-body">
          <div className="final-score">
            <div className="score-item">
              <span className="score-label">Final Score:</span>
              <span className="score-value">{score}</span>
            </div>
            
            {isNewHighScore && (
              <div className="new-high-score">
                🏆 New High Score!
              </div>
            )}
            
            <div className="score-item">
              <span className="score-label">Best Score:</span>
              <span className="score-value">{Math.max(score, highScore)}</span>
            </div>
          </div>
        </div>
        
        <div className="modal-footer">
          <button className="modal-button secondary" onClick={onClose}>
            Close
          </button>
          <button className="modal-button primary" onClick={onRestart}>
            {gameWon ? 'New Game' : 'Try Again'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameOverModal;
