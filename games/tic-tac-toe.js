// Tic Tac Toe Game
const TicTacToe = {
    board: ['', '', '', '', '', '', '', '', ''],
    currentPlayer: 'X',
    gameActive: true,

    init(container) {
        this.board = ['', '', '', '', '', '', '', '', ''];
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.render(container);
    },

    render(container) {
        container.innerHTML = `
            <h2 class="game-title">Tic Tac Toe</h2>
            <p id="ttt-status">Player X's turn</p>
            <div class="tic-tac-toe-board" id="ttt-board"></div>
            <button class="game-btn" onclick="TicTacToe.reset()">Restart Game</button>
        `;
        this.renderBoard();
    },

    renderBoard() {
        const boardEl = document.getElementById('ttt-board');
        boardEl.innerHTML = '';
        
        this.board.forEach((cell, index) => {
            const cellEl = document.createElement('div');
            cellEl.className = `tic-cell ${cell.toLowerCase()}`;
            cellEl.textContent = cell;
            cellEl.addEventListener('click', () => this.handleCellClick(index));
            boardEl.appendChild(cellEl);
        });
    },

    handleCellClick(index) {
        if (!this.gameActive || this.board[index] !== '') return;

        this.board[index] = this.currentPlayer;
        this.renderBoard();
        
        if (this.checkWin()) {
            this.gameActive = false;
            document.getElementById('ttt-status').textContent = `Player ${this.currentPlayer} wins!`;
            return;
        }

        if (this.checkDraw()) {
            this.gameActive = false;
            document.getElementById('ttt-status').textContent = "It's a draw!";
            return;
        }

        this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
        document.getElementById('ttt-status').textContent = `Player ${this.currentPlayer}'s turn`;
    },

    checkWin() {
        const winPatterns = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6] // Diagonals
        ];

        return winPatterns.some(pattern => {
            const [a, b, c] = pattern;
            return this.board[a] && 
                   this.board[a] === this.board[b] && 
                   this.board[a] === this.board[c];
        });
    },

    checkDraw() {
        return this.board.every(cell => cell !== '');
    },

    reset() {
        this.board = ['', '', '', '', '', '', '', '', ''];
        this.currentPlayer = 'X';
        this.gameActive = true;
        document.getElementById('ttt-status').textContent = "Player X's turn";
        this.renderBoard();
    },

    stop() {
        this.gameActive = false;
    }
};
