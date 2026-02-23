// Snake Game
const Snake = {
    canvas: null,
    ctx: null,
    gameLoop: null,
    snake: [],
    food: { x: 0, y: 0 },
    direction: 'right',
    nextDirection: 'right',
    score: 0,
    gameActive: false,
    gridSize: 20,
    tileCount: 20,

    init(container) {
        this.score = 0;
        this.direction = 'right';
        this.nextDirection = 'right';
        this.snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
        this.gameActive = true;
        this.spawnFood();
        
        container.innerHTML = `
            <h2 class="game-title">Snake</h2>
            <p>Score: <span id="snake-score">0</span></p>
            <canvas id="snake-canvas" class="snake-canvas" width="400" height="400"></canvas>
            <div>
                <button class="game-btn" onclick="Snake.reset()">Restart Game</button>
            </div>
        `;
        
        this.canvas = document.getElementById('snake-canvas');
        this.ctx = this.canvas.getContext('2d');
        
        document.addEventListener('keydown', this.handleKeyPress.bind(this));
        this.startGame();
    },

    startGame() {
        if (this.gameLoop) clearInterval(this.gameLoop);
        this.gameLoop = setInterval(() => this.update(), 100);
    },

    update() {
        if (!this.gameActive) return;

        this.direction = this.nextDirection;
        
        const head = { ...this.snake[0] };
        
        switch (this.direction) {
            case 'up': head.y--; break;
            case 'down': head.y++; break;
            case 'left': head.x--; break;
            case 'right': head.x++; break;
        }

        // Check wall collision
        if (head.x < 0 || head.x >= this.tileCount || head.y < 0 || head.y >= this.tileCount) {
            this.gameOver();
            return;
        }

        // Check self collision
        if (this.snake.some(segment => segment.x === head.x && segment.y === head.y)) {
            this.gameOver();
            return;
        }

        this.snake.unshift(head);

        // Check food collision
        if (head.x === this.food.x && head.y === this.food.y) {
            this.score += 10;
            document.getElementById('snake-score').textContent = this.score;
            this.spawnFood();
        } else {
            this.snake.pop();
        }

        this.draw();
    },

    draw() {
        // Clear canvas
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw food
        this.ctx.fillStyle = '#ff6b6b';
        this.ctx.fillRect(
            this.food.x * this.gridSize, 
            this.food.y * this.gridSize, 
            this.gridSize - 2, 
            this.gridSize - 2
        );

        // Draw snake
        this.snake.forEach((segment, index) => {
            this.ctx.fillStyle = index === 0 ? '#00ff88' : '#00cc6a';
            this.ctx.fillRect(
                segment.x * this.gridSize, 
                segment.y * this.gridSize, 
                this.gridSize - 2, 
                this.gridSize - 2
            );
        });
    },

    spawnFood() {
        do {
            this.food = {
                x: Math.floor(Math.random() * this.tileCount),
                y: Math.floor(Math.random() * this.tileCount)
            };
        } while (this.snake.some(segment => segment.x === this.food.x && segment.y === this.food.y));
    },

    handleKeyPress(e) {
        const keyMap = {
            'ArrowUp': 'up',
            'ArrowDown': 'down',
            'ArrowLeft': 'left',
            'ArrowRight': 'right',
            'w': 'up',
            's': 'down',
            'a': 'left',
            'd': 'right'
        };
        
        const newDirection = keyMap[e.key];
        if (!newDirection) return;

        const opposites = {
            'up': 'down',
            'down': 'up',
            'left': 'right',
            'right': 'left'
        };

        if (opposites[newDirection] !== this.direction) {
            this.nextDirection = newDirection;
        }
    },

    gameOver() {
        this.gameActive = false;
        if (this.gameLoop) clearInterval(this.gameLoop);
        setTimeout(() => {
            alert(`Game Over! Score: ${this.score}`);
        }, 100);
    },

    reset() {
        if (this.gameLoop) clearInterval(this.gameLoop);
        this.init(document.getElementById('game-area'));
    },

    stop() {
        this.gameActive = false;
        if (this.gameLoop) clearInterval(this.gameLoop);
    }
};
