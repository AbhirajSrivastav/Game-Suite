// Rock Paper Scissors Game
const RockPaperScissors = {
    choices: ['✊', '✋', '✌️'],
    choiceNames: ['Rock', 'Paper', 'Scissors'],
    playerScore: 0,
    computerScore: 0,
    gameActive: false,

    init(container) {
        this.playerScore = 0;
        this.computerScore = 0;
        this.gameActive = true;
        
        container.innerHTML = `
            <h2 class="game-title">Rock Paper Scissors</h2>
            <p>You vs Computer</p>
            <div style="margin: 15px 0;">
                <span>You: <span id="rps-player">0</span></span> | 
                <span>Computer: <span id="rps-computer">0</span></span>
            </div>
            <div id="rps-result" style="font-size: 1.5rem; margin: 15px 0; min-height: 40px;"></div>
            <div class="rps-options">
                <button class="rps-btn" onclick="RockPaperScissors.play(0)">✊</button>
                <button class="rps-btn" onclick="RockPaperScissors.play(1)">✋</button>
                <button class="rps-btn" onclick="RockPaperScissors.play(2)">✌️</button>
            </div>
            <button class="game-btn secondary" onclick="RockPaperScissors.reset()">Reset Score</button>
        `;
    },

    play(playerChoice) {
        if (!this.gameActive) return;
        
        const computerChoice = Math.floor(Math.random() * 3);
        
        const result = this.determineWinner(playerChoice, computerChoice);
        
        const resultEl = document.getElementById('rps-result');
        
        if (result === 'win') {
            this.playerScore++;
            resultEl.textContent = 'You ' + this.choiceNames[playerChoice] + ' beats ' + this.choiceNames[computerChoice] + '! You win!';
            resultEl.style.color = '#00ff88';
        } else if (result === 'lose') {
            this.computerScore++;
            resultEl.textContent = 'Computer ' + this.choiceNames[computerChoice] + ' beats ' + this.choiceNames[playerChoice] + '! You lose!';
            resultEl.style.color = '#ff6b6b';
        } else {
            resultEl.textContent = 'Both chose ' + this.choiceNames[playerChoice] + '! It\'s a tie!';
            resultEl.style.color = '#ffd700';
        }
        
        document.getElementById('rps-player').textContent = this.playerScore;
        document.getElementById('rps-computer').textContent = this.computerScore;
    },

    determineWinner(player, computer) {
        if (player === computer) return 'tie';
        
        if ((player === 0 && computer === 2) ||
            (player === 1 && computer === 0) ||
            (player === 2 && computer === 1)) {
            return 'win';
        }
        
        return 'lose';
    },

    reset() {
        this.playerScore = 0;
        this.computerScore = 0;
        document.getElementById('rps-player').textContent = '0';
        document.getElementById('rps-computer').textContent = '0';
        document.getElementById('rps-result').textContent = '';
    },

    stop() {
        this.gameActive = false;
    }
};
