import React from 'react';
import '../styles/Tile.css';

const Tile = ({ value, isNew = false, isMerged = false }) => {
  const isEmpty = value === 0;
  
  return (
    <div 
      className={`tile ${isEmpty ? 'tile-empty' : `tile-${value}`} ${isNew ? 'tile-new' : ''} ${isMerged ? 'tile-merged' : ''}`}
    >
      {!isEmpty && value}
    </div>
  );
};

export default Tile;
