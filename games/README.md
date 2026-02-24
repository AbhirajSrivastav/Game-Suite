# Browser Games Collection 🎮

A collection of classic browser-based games built with JavaScript, HTML, and CSS.

## Games Included

| # | Game | Description |
|---|------|-------------|
| 1 | **Tic Tac Toe** | Classic 2-player strategy game |
| 2 | **Rock Paper Scissors** | Player vs Computer hand game |
| 3 | **Snake** | Classic snake eating game |
| 4 | **Pong** | Classic table tennis game |
| 5 | **Memory Match** | Card matching memory game |
| 6 | **Sudoku** | Number puzzle game |
| 7 | **Whack A Mole** | Hit the moles game |
| 8 | **Color Guess** | Color guessing challenge |

## How to Play

1. Open any of the game HTML files in a web browser
2. Each game is self-contained and ready to play
3. Follow the on-screen instructions for each game

## Project Structure

```
games/
├── color-guess.js       # Color guessing game
├── memory-match.js      # Memory card game
├── pong.js              # Pong arcade game
├── rock-paper-scissors.js  # RPS game
├── snake.js             # Snake game
├── sudoku.js            # Sudoku puzzle
├── tic-tac-toe.js       # Tic Tac Toe game
└── whack-a-mole.js      # Whack A Mole game
```

## Technologies Used

- **HTML5** - Game structure
- **CSS3** - Styling and animations
- **JavaScript (ES6+)** - Game logic

## Game Object Structure

Each game follows a consistent module pattern:

```
javascript
const GameName = {
    // Initialize game state
    init(container) { ... },
    
    // Render game UI
    render(container) { ... },
    
    // Handle game logic
    handleInput() { ... },
    
    // Stop/pause game
    stop() { ... }
};
```

## Requirements

- Modern web browser (Chrome, Firefox, Safari, Edge)
- No external dependencies required

---

Enjoy playing! 🎉
