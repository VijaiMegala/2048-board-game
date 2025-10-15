import React from 'react';
import Tile from './Tile';
import '../styles/Board.css';

const Board = ({ board, size }) => {
  return (
    <div className="board" style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>
      {board.map((row, rowIndex) =>
        row.map((cell, colIndex) => (
          <div key={`${rowIndex}-${colIndex}`} className="board-cell">
            <Tile value={cell} />
          </div>
        ))
      )}
    </div>
  );
};

export default Board;
