// Sudoku Game
const Sudoku = {
    board: [],
    solution: [],
    selectedCell: null,
    gameActive: false,

    init(container) {
        this.gameActive = true;
        this.generatePuzzle();
        
        container.innerHTML = `
            <h2 class="game-title">Sudoku</h2>
            <p>Fill in the empty cells (1-9)</p>
            <div class="sudoku-grid" id="sudoku-board"></div>
            <div class="sudoku-numbers" id="sudoku-inputs">
                ${[1,2,3,4,5,6,7,8,9].map(n => `<button class="sudoku-num" onclick="Sudoku.inputNumber(${n})">${n}</button>`).join('')}
            </div>
            <div style="margin-top: 15px;">
                <button class="game-btn" onclick="Sudoku.checkSolution()">Check Solution</button>
                <button class="game-btn secondary" onclick="Sudoku.init(document.getElementById('game-area'))">New Game</button>
            </div>
        `;
        
        this.renderBoard();
    },

    generatePuzzle() {
        // Create solved board
        this.solution = this.generateSolvedBoard();
        
        // Create puzzle by removing numbers
        this.board = JSON.parse(JSON.stringify(this.solution));
        
        // Remove 40 numbers to create puzzle
        let attempts = 40;
        while (attempts > 0) {
            const row = Math.floor(Math.random() * 9);
            const col = Math.floor(Math.random() * 9);
            if (this.board[row][col] !== 0) {
                this.board[row][col] = 0;
                attempts--;
            }
        }
    },

    generateSolvedBoard() {
        const board = Array(9).fill(null).map(() => Array(9).fill(0));
        
        // Fill diagonal 3x3 boxes first (they're independent)
        for (let i = 0; i < 9; i += 3) {
            this.fillBox(board, i, i);
        }
        
        // Solve the rest
        this.solveSudoku(board);
        
        return board;
    },

    fillBox(board, row, col) {
        const nums = this.shuffleArray([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        let index = 0;
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                board[row + i][col + j] = nums[index];
                index++;
            }
        }
    },

    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    },

    solveSudoku(board) {
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                if (board[row][col] === 0) {
                    for (let num = 1; num <= 9; num++) {
                        if (this.isValid(board, row, col, num)) {
                            board[row][col] = num;
                            if (this.solveSudoku(board)) {
                                return true;
                            }
                            board[row][col] = 0;
                        }
                    }
                    return false;
                }
            }
        }
        return true;
    },

    isValid(board, row, col, num) {
        // Check row
        for (let x = 0; x < 9; x++) {
            if (board[row][x] === num) return false;
        }
        
        // Check column
        for (let x = 0; x < 9; x++) {
            if (board[x][col] === num) return false;
        }
        
        // Check 3x3 box
        const startRow = row - row % 3;
        const startCol = col - col % 3;
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                if (board[i + startRow][j + startCol] === num) return false;
            }
        }
        
        return true;
    },

    renderBoard() {
        const boardEl = document.getElementById('sudoku-board');
        boardEl.innerHTML = '';
        
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                const cell = document.createElement('div');
                cell.className = 'sudoku-cell';
                cell.textContent = this.board[row][col] === 0 ? '' : this.board[row][col];
                
                if (this.board[row][col] !== 0) {
                    cell.classList.add('fixed');
                }
                
                if (this.selectedCell && this.selectedCell.row === row && this.selectedCell.col === col) {
                    cell.classList.add('selected');
                }
                
                cell.addEventListener('click', () => this.selectCell(row, col));
                boardEl.appendChild(cell);
            }
        }
    },

    selectCell(row, col) {
        if (this.board[row][col] === 0) {
            this.selectedCell = { row, col };
            this.renderBoard();
        }
    },

    inputNumber(num) {
        if (!this.selectedCell) {
            alert('Please select an empty cell first!');
            return;
        }
        
        const { row, col } = this.selectedCell;
        this.board[row][col] = num;
        this.renderBoard();
    },

    checkSolution() {
        let correct = true;
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                if (this.board[row][col] !== this.solution[row][col]) {
                    correct = false;
                    const cell = document.querySelectorAll('.sudoku-cell')[row * 9 + col];
                    cell.classList.add('error');
                }
            }
        }
        
        setTimeout(() => {
            if (correct) {
                alert('Congratulations! You solved the Sudoku!');
            } else {
                alert('Some cells are incorrect. Keep trying!');
            }
        }, 100);
    },

    stop() {
        this.gameActive = false;
    }
};
