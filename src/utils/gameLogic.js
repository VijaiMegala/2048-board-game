export const createEmptyBoard = (size = 4) => {
  return Array(size).fill().map(() => Array(size).fill(0));
};


export const getEmptyPositions = (board) => {
  const emptyPositions = [];
  for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < board[row].length; col++) {
      if (board[row][col] === 0) {
        emptyPositions.push({ row, col });
      }
    }
  }
  return emptyPositions;
};

export const addRandomTile = (board) => {
  const emptyPositions = getEmptyPositions(board);
  if (emptyPositions.length === 0) return board;

  const randomPosition = emptyPositions[Math.floor(Math.random() * emptyPositions.length)];
  const newBoard = board.map(row => [...row]);
  
  newBoard[randomPosition.row][randomPosition.col] = Math.random() < 0.9 ? 2 : 4;
  
  return newBoard;
};

export const initializeBoard = (size = 4) => {
  let board = createEmptyBoard(size);
  board = addRandomTile(board);
  board = addRandomTile(board);
  return board;
};


export const rotateBoard = (board) => {
  const size = board.length;
  const rotated = Array(size).fill().map(() => Array(size).fill(0));
  
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      rotated[col][size - 1 - row] = board[row][col];
    }
  }
  
  return rotated;
};


export const moveRowLeft = (row) => {
  const filtered = row.filter(cell => cell !== 0);
  
  const merged = [];
  let score = 0;
  
  for (let i = 0; i < filtered.length; i++) {
    if (i < filtered.length - 1 && filtered[i] === filtered[i + 1]) {
      const mergedValue = filtered[i] * 2;
      merged.push(mergedValue);
      score += mergedValue;
      i++; 
    } else {
      merged.push(filtered[i]);
    }
  }
  
  while (merged.length < row.length) {
    merged.push(0);
  }
  
  return { row: merged, score };
};


export const moveBoard = (board, direction) => {
  const size = board.length;
  let newBoard = board.map(row => [...row]);
  let totalScore = 0;
  let moved = false;

  let rotations = 0;
  switch (direction) {
    case 'up':
      rotations = 3;
      break;
    case 'right':
      rotations = 2;
      break;
    case 'down':
      rotations = 1;
      break;
    case 'left':
    default:
      rotations = 0;
      break;
  }

  for (let i = 0; i < rotations; i++) {
    newBoard = rotateBoard(newBoard);
  }

  let processedBoard = [];
  for (let row = 0; row < size; row++) {
    const result = moveRowLeft(newBoard[row]);
    processedBoard.push(result.row);
    totalScore += result.score;
    
    if (JSON.stringify(processedBoard[row]) !== JSON.stringify(newBoard[row])) {
      moved = true;
    }
  }

  for (let i = 0; i < (4 - rotations) % 4; i++) {
    processedBoard = rotateBoard(processedBoard);
  }

  return {
    board: processedBoard,
    score: totalScore,
    moved
  };
};


export const isGameOver = (board) => {
  if (getEmptyPositions(board).length > 0) {
    return false;
  }

  const size = board.length;
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      const current = board[row][col];
      
      if (col < size - 1 && board[row][col + 1] === current) {
        return false;
      }
      
      if (row < size - 1 && board[row + 1][col] === current) {
        return false;
      }
    }
  }

  return true;
};

export const hasWon = (board) => {
  return board.some(row => row.some(cell => cell === 2048));
};


export const calculateScore = (board) => {
  return board.reduce((total, row) => {
    return total + row.reduce((rowTotal, cell) => rowTotal + cell, 0);
  }, 0);
};
