// Memory Match Game
const MemoryMatch = {
    cards: [],
    flippedCards: [],
    matchedPairs: 0,
    moves: 0,
    gameActive: false,
    symbols: ['🍎', '🍊', '🍋', '🍇', '🍓', '🍒', '🥝', '🍍'],

    init(container) {
        this.matchedPairs = 0;
        this.moves = 0;
        this.flippedCards = [];
        this.gameActive = true;
        this.setupCards();
        this.render(container);
    },

    setupCards() {
        const pairs = [...this.symbols, ...this.symbols];
        this.cards = this.shuffleArray(pairs).map((symbol, index) => ({
            id: index,
            symbol: symbol,
            flipped: false,
            matched: false
        }));
    },

    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    },

    render(container) {
        container.innerHTML = `
            <h2 class="game-title">Memory Match</h2>
            <p>Moves: <span id="mm-moves">0</span> | Pairs: <span id="mm-pairs">0</span>/8</p>
            <div class="memory-grid" id="mm-board"></div>
            <button class="game-btn" onclick="MemoryMatch.reset()">Restart Game</button>
        `;
        this.renderBoard();
    },

    renderBoard() {
        const boardEl = document.getElementById('mm-board');
        boardEl.innerHTML = '';
        
        this.cards.forEach((card, index) => {
            const cardEl = document.createElement('div');
            cardEl.className = `memory-card ${card.flipped ? 'flipped' : ''} ${card.matched ? 'matched' : ''}`;
            cardEl.textContent = card.flipped || card.matched ? card.symbol : '?';
            cardEl.addEventListener('click', () => this.handleCardClick(index));
            boardEl.appendChild(cardEl);
        });
    },

    handleCardClick(index) {
        if (!this.gameActive) return;
        
        const card = this.cards[index];
        if (card.flipped || card.matched || this.flippedCards.length >= 2) return;

        card.flipped = true;
        this.flippedCards.push(index);
        this.renderBoard();

        if (this.flippedCards.length === 2) {
            this.moves++;
            document.getElementById('mm-moves').textContent = this.moves;
            this.checkMatch();
        }
    },

    checkMatch() {
        const [idx1, idx2] = this.flippedCards;
        const card1 = this.cards[idx1];
        const card2 = this.cards[idx2];

        if (card1.symbol === card2.symbol) {
            card1.matched = true;
            card2.matched = true;
            this.matchedPairs++;
            document.getElementById('mm-pairs').textContent = this.matchedPairs;
            this.flippedCards = [];

            if (this.matchedPairs === 8) {
                this.gameActive = false;
                setTimeout(() => {
                    alert(`Congratulations! You won in ${this.moves} moves!`);
                }, 300);
            }
        } else {
            setTimeout(() => {
                card1.flipped = false;
                card2.flipped = false;
                this.flippedCards = [];
                this.renderBoard();
            }, 1000);
        }
    },

    reset() {
        this.init(document.getElementById('game-area'));
    },

    stop() {
        this.gameActive = false;
    }
};
