// Whack-a-Mole Game
const WhackAMole = {
    score: 0,
    timeLeft: 30,
    gameLoop: null,
    moleTimer: null,
    gameActive: false,
    currentMole: null,

    init(container) {
        this.score = 0;
        this.timeLeft = 30;
        this.gameActive = true;
        
        container.innerHTML = `
            <h2 class="game-title">Whack-a-Mole</h2>
            <p>Score: <span id="wam-score">0</span> | Time: <span id="wam-time">30</span>s</p>
            <div class="whack-grid" id="wam-board"></div>
            <button class="game-btn" onclick="WhackAMole.start()">Start Game</button>
        `;
        
        this.renderBoard();
        this.gameLoop = setInterval(() => this.update(), 1000);
    },

    renderBoard() {
        const boardEl = document.getElementById('wam-board');
        boardEl.innerHTML = '';
        
        for (let i = 0; i < 9; i++) {
            const hole = document.createElement('div');
            hole.className = 'whack-hole';
            hole.innerHTML = '<div class="whack-mole" id="mole-' + i + '">🐹</div>';
            hole.addEventListener('click', () => this.whackMole(i));
            boardEl.appendChild(hole);
        }
    },

    start() {
        this.score = 0;
        this.timeLeft = 30;
        this.gameActive = true;
        document.getElementById('wam-score').textContent = '0';
        document.getElementById('wam-time').textContent = '30';
        
        if (this.moleTimer) clearInterval(this.moleTimer);
        this.moleTimer = setInterval(() => this.showMole(), 800);
    },

    showMole() {
        if (!this.gameActive) return;
        
        // Hide previous mole
        if (this.currentMole !== null) {
            const prevMole = document.getElementById('mole-' + this.currentMole);
            if (prevMole) prevMole.classList.remove('up');
        }
        
        // Show new mole
        this.currentMole = Math.floor(Math.random() * 9);
        const mole = document.getElementById('mole-' + this.currentMole);
        if (mole) mole.classList.add('up');
    },

    whackMole(index) {
        if (!this.gameActive) return;
        
        const mole = document.getElementById('mole-' + index);
        if (mole && mole.classList.contains('up')) {
            this.score++;
            document.getElementById('wam-score').textContent = this.score;
            mole.classList.remove('up');
            mole.classList.add('whacked');
            setTimeout(() => mole.classList.remove('whacked'), 200);
        }
    },

    update() {
        if (!this.gameActive) return;
        
        this.timeLeft--;
        document.getElementById('wam-time').textContent = this.timeLeft;
        
        if (this.timeLeft <= 0) {
            this.gameOver();
        }
    },

    gameOver() {
        this.gameActive = false;
        if (this.moleTimer) clearInterval(this.moleTimer);
        if (this.currentMole !== null) {
            const mole = document.getElementById('mole-' + this.currentMole);
            if (mole) mole.classList.remove('up');
        }
        setTimeout(() => {
            alert('Game Over! Your score: ' + this.score);
        }, 100);
    },

    stop() {
        this.gameActive = false;
        if (this.moleTimer) clearInterval(this.moleTimer);
    }
};
