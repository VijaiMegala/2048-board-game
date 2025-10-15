import React, { useState, useEffect, useCallback } from 'react';
import Board from './Board';
import GameControls from './GameControls';
import GameOverModal from './GameOverModal';
import { 
  initializeBoard, 
  moveBoard, 
  addRandomTile, 
  isGameOver, 
  hasWon 
} from '../utils/gameLogic';
import { 
  getHighScore, 
  updateHighScore
} from '../utils/storage';
import '../styles/Game.css';


const Game = () => {
  const [board, setBoard] = useState([]);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const savedHighScore = getHighScore();
    setHighScore(savedHighScore);
    initializeGame();
  }, []);

  const initializeGame = useCallback(() => {
    const newBoard = initializeBoard(4);
    setBoard(newBoard);
    setScore(0);
    setGameOver(false);
    setGameWon(false);
    setShowModal(false);
  }, []);

  const handleRestart = useCallback(() => {
    initializeGame();
  }, [initializeGame]);

  const handleMove = useCallback((direction) => {
    if (gameOver || gameWon) return;

    const result = moveBoard(board, direction);
    
    if (result.moved) {
      const newScore = score + result.score;
      setScore(newScore);
      
      const newHighScore = updateHighScore(newScore);
      setHighScore(newHighScore);
      
      const newBoard = addRandomTile(result.board);
      setBoard(newBoard);
      
      if (hasWon(newBoard) && !gameWon) {
        setGameWon(true);
        setShowModal(true);
      }
      else if (isGameOver(newBoard)) {
        setGameOver(true);
        setShowModal(true);
      }
    }
  }, [board, score, gameOver, gameWon]);

  const handleKeyPress = useCallback((event) => {
    event.preventDefault();
    
    const keyMap = {
      'ArrowUp': 'up',
      'ArrowDown': 'down',
      'ArrowLeft': 'left',
      'ArrowRight': 'right',
      'KeyW': 'up',
      'KeyS': 'down',
      'KeyA': 'left',
      'KeyD': 'right'
    };
    
    const direction = keyMap[event.code];
    if (direction) {
      handleMove(direction);
    }
  }, [handleMove]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  const handleTouchStart = useCallback((event) => {
    const touch = event.touches[0];
    const startX = touch.clientX;
    const startY = touch.clientY;
    
    const handleTouchEnd = (event) => {
      const touch = event.changedTouches[0];
      const endX = touch.clientX;
      const endY = touch.clientY;
      
      const deltaX = endX - startX;
      const deltaY = endY - startY;
      const minSwipeDistance = 50;
      
      if (Math.abs(deltaX) > Math.abs(deltaY)) {
        if (Math.abs(deltaX) > minSwipeDistance) {
          handleMove(deltaX > 0 ? 'right' : 'left');
        }
      } else {
        if (Math.abs(deltaY) > minSwipeDistance) {
          handleMove(deltaY > 0 ? 'down' : 'up');
        }
      }
      
      document.removeEventListener('touchend', handleTouchEnd);
    };
    
    document.addEventListener('touchend', handleTouchEnd);
  }, [handleMove]);

  const handleCloseModal = useCallback(() => {
    setShowModal(false);
  }, []);

  return (
    <div className="game-container">
      <div className="game-header">
        <h1 className="game-title">2048</h1>
        <p className="game-subtitle">Join the numbers and get to the 2048 tile!</p>
      </div>
      
      <GameControls
        onRestart={handleRestart}
        score={score}
        highScore={highScore}
        gameOver={gameOver}
        gameWon={gameWon}
      />
      
      <div 
        className="game-board-container"
        onTouchStart={handleTouchStart}
      >
        <Board board={board} size={4} />
      </div>
      
      <GameOverModal
        isOpen={showModal}
        gameWon={gameWon}
        score={score}
        highScore={highScore}
        onRestart={handleRestart}
        onClose={handleCloseModal}
      />
    </div>
  );
};

export default Game;
