// Color Guess Game
const ColorGuess = {
    targetColor: '',
    score: 0,
    rounds: 0,
    gameActive: false,
    colors: [],

    init(container) {
        this.score = 0;
        this.rounds = 0;
        this.gameActive = true;
        
        container.innerHTML = `
            <h2 class="game-title">Color Guess</h2>
            <p>Score: <span id="cg-score">0</span> | Round: <span id="cg-round">0</span>/10</p>
            <div class="color-display" id="cg-display"></div>
            <p id="cg-result" style="margin: 15px 0; font-size: 1.2rem;"></p>
            <div class="color-options" id="cg-options"></div>
            <button class="game-btn" onclick="ColorGuess.nextRound()">New Color</button>
        `;
        
        this.nextRound();
    },

    generateColors() {
        const hex = '0123456789ABCDEF';
        const generate = () => {
            let color = '#';
            for (let i = 0; i < 6; i++) {
                color += hex[Math.floor(Math.random() * 16)];
            }
            return color;
        };
        
        const colors = [];
        while (colors.length < 6) {
            const color = generate();
            if (!colors.includes(color)) colors.push(color);
        }
        return colors;
    },

    nextRound() {
        if (this.rounds >= 10) {
            this.gameActive = false;
            setTimeout(() => {
                alert('Game Over! Final Score: ' + this.score + '/10');
                this.score = 0;
                this.rounds = 0;
                document.getElementById('cg-score').textContent = '0';
                this.nextRound();
            }, 100);
            return;
        }
        
        this.rounds++;
        this.colors = this.generateColors();
        this.targetColor = this.colors[Math.floor(Math.random() * this.colors.length)];
        
        document.getElementById('cg-round').textContent = this.rounds;
        document.getElementById('cg-result').textContent = 'Pick the matching color!';
        document.getElementById('cg-result').style.color = '#fff';
        
        this.renderColors();
    },

    renderColors() {
        const displayEl = document.getElementById('cg-display');
        displayEl.style.backgroundColor = this.targetColor;
        
        const optionsEl = document.getElementById('cg-options');
        optionsEl.innerHTML = '';
        
        this.colors.forEach(color => {
            const btn = document.createElement('button');
            btn.className = 'color-btn';
            btn.style.backgroundColor = color;
            btn.addEventListener('click', () => this.checkGuess(color));
            optionsEl.appendChild(btn);
        });
    },

    checkGuess(color) {
        const resultEl = document.getElementById('cg-result');
        
        if (color === this.targetColor) {
            this.score++;
            resultEl.textContent = 'Correct! It was ' + this.targetColor;
            resultEl.style.color = '#00ff88';
            document.getElementById('cg-score').textContent = this.score;
            setTimeout(() => this.nextRound(), 1500);
        } else {
            resultEl.textContent = 'Wrong! Try again. It was ' + this.targetColor;
            resultEl.style.color = '#ff6b6b';
            setTimeout(() => this.nextRound(), 2000);
        }
    },

    stop() {
        this.gameActive = false;
    }
};
