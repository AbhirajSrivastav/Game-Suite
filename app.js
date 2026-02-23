// Main Application for Game Suite
const GameSuite = {
    currentGame: null,
    games: {},

    init() {
        this.bindEvents();
        this.loadGames();
    },

    bindEvents() {
        // Game card clicks
        document.querySelectorAll('.game-card').forEach(card => {
            card.addEventListener('click', () => {
                const gameName = card.dataset.game;
                this.launchGame(gameName);
            });
        });

        // Back button
        document.getElementById('back-btn').addEventListener('click', () => {
            this.showMenu();
        });
    },

    loadGames() {
        // Register all games
        this.games = {
            'tic-tac-toe': TicTacToe,
            'memory-match': MemoryMatch,
            'snake': Snake,
            'pong': Pong,
            'whack-a-mole': WhackAMole,
            'rock-paper-scissors': RockPaperScissors,
            'color-guess': ColorGuess,
            'sudoku': Sudoku
        };
    },

    launchGame(gameName) {
        const game = this.games[gameName];
        if (!game) {
            console.error('Game not found:', gameName);
            return;
        }

        this.currentGame = gameName;
        
        // Hide menu, show game container
        document.querySelector('.game-menu').style.display = 'none';
        document.getElementById('game-container').classList.remove('hidden');
        
        // Initialize and render the game
        const gameArea = document.getElementById('game-area');
        gameArea.innerHTML = '';
        
        if (game.init && typeof game.init === 'function') {
            game.init(gameArea);
        }
    },

    showMenu() {
        // Stop current game if exists
        if (this.currentGame && this.games[this.currentGame]) {
            const game = this.games[this.currentGame];
            if (game.stop && typeof game.stop === 'function') {
                game.stop();
            }
        }

        this.currentGame = null;
        
        // Show menu, hide game container
        document.querySelector('.game-menu').style.display = 'grid';
        document.getElementById('game-container').classList.add('hidden');
        
        // Clear game area
        document.getElementById('game-area').innerHTML = '';
        document.getElementById('game-score').innerHTML = '';
    },

    updateScore(scoreText) {
        document.getElementById('game-score').innerHTML = scoreText;
    }
};

// Initialize the app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    GameSuite.init();
});
