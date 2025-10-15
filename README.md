# 2048 Game

A modern React implementation of the classic 2048 puzzle game featuring a beautiful warm color palette, smooth animations, and intuitive controls. Built with functional components and hooks for optimal performance and maintainability.

## ✨ Features

- **🎮 Classic Gameplay**: Faithful recreation of the original 2048 game mechanics
- **📱 Responsive Design**: Optimized for both desktop and mobile devices
- **👆 Touch Controls**: Intuitive swipe gestures for mobile gameplay
- **⌨️ Keyboard Support**: Arrow keys and WASD controls for desktop
- **💾 Local Storage**: High score persistence across sessions
- **🎨 Modern UI**: Beautiful warm color palette with smooth animations
- **⚡ Performance**: Optimized with React hooks and functional components
- **🎯 Game States**: Smart button text and visual feedback for different game states
- **🏆 Score Tracking**: Real-time score updates and high score management

## 🎮 How to Play

1. **Move Tiles**: Use arrow keys (↑↓←→) or WASD keys to move tiles
2. **Mobile Controls**: Swipe in the direction you want to move on touch devices
3. **Merge Tiles**: Tiles with the same number merge when they collide
4. **Goal**: Try to reach the 2048 tile to win the game!
5. **Game Over**: The game ends when no more moves are possible

### 🎯 Game States
- **Playing**: Normal gameplay with "Restart" button
- **Won**: Game won with "New Game" button
- **Game Over**: Game lost with pulsing red "Try Again" button

## 🚀 Quick Start

1. **Clone the repository**:
   ```bash
   git clone https://github.com/VijaiMegala/2048-board-game.git
   cd 2048-board-game
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Open your browser** and navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 📋 Game Rules

- **Starting State**: The game begins with two tiles (2 or 4) on a 4x4 board
- **Movement**: Use arrow keys to move all tiles in one direction
- **Merging**: When two tiles with the same number touch, they merge into one
- **New Tiles**: After each move, a new tile (2 or 4) appears in a random empty spot
- **Winning**: The game is won when you create a 2048 tile
- **Losing**: The game is lost when the board is full and no moves are possible

## 🛠️ Technical Details

### **Frontend Stack**
- **React 18** with functional components and hooks
- **CSS3** with custom properties and animations
- **Local Storage API** for data persistence
- **Touch Events API** for mobile support

### **Architecture**
- **Modular Design**: Clean separation of concerns
- **Game Logic**: Pure functions in `utils/gameLogic.js`
- **State Management**: React hooks for optimal performance
- **Component Structure**: Reusable and maintainable components

### **Performance Features**
- **Optimized Rendering**: `useCallback` and `useMemo` for performance
- **Efficient Updates**: Minimal re-renders with proper dependency arrays
- **Smooth Animations**: CSS transitions and keyframe animations
- **Responsive Design**: Mobile-first approach with breakpoints

## 📁 Project Structure

```
src/
├── components/           # React Components
│   ├── Board.js         # Game board grid component
│   ├── Game.js          # Main game logic and state
│   ├── GameControls.js  # Score display and restart button
│   ├── GameOverModal.js # Win/lose modal dialog
│   └── Tile.js          # Individual tile component
├── styles/              # CSS Stylesheets
│   ├── Board.css        # Board grid styling
│   ├── Game.css         # Main game layout
│   ├── GameControls.css # Controls and score styling
│   ├── GameOverModal.css# Modal dialog styling
│   └── Tile.css         # Tile animations and colors
├── utils/               # Utility Functions
│   ├── gameLogic.js     # Core game mechanics & algorithms
│   └── storage.js       # Local storage management
├── App.js              # Root component
├── App.css             # Global styles
├── index.js            # Application entry point
└── index.css           # Base styles and resets
```

## 🎨 Design Features

### **Color Palette**
- **Warm Earth Tones**: Brown and beige color scheme
- **Tile Progression**: Color-coded tiles from light to dark
- **Visual Hierarchy**: Clear contrast and readability
- **Game States**: Red accent for game over, green for success

### **Animations**
- **Tile Appear**: Scale animation for new tiles
- **Tile Merge**: Pulse effect when tiles combine
- **Button States**: Hover and active state transitions
- **Modal Transitions**: Smooth fade and slide animations

## 📱 Browser Support

- **Chrome** 80+ (recommended)
- **Firefox** 75+
- **Safari** 13+
- **Edge** 80+

## 🚀 Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Runs the app in development mode |
| `npm run build` | Builds the app for production |
| `npm test` | Launches the test runner |
| `npm run eject` | Ejects from Create React App |

## 📄 License

This project is open source and available under the **MIT License**.

---

**Enjoy playing 2048! 🎮**
