// Pong Game
const Pong = {
    canvas: null,
    ctx: null,
    gameLoop: null,
    ball: { x: 0, y: 0, dx: 4, dy: 4 },
    paddle1Y: 150,
    paddle2Y: 150,
    player1Score: 0,
    player2Score: 0,
    gameActive: false,

    init(container) {
        this.player1Score = 0;
        this.player2Score = 0;
        this.paddle1Y = 150;
        this.paddle2Y = 150;
        this.ball = { x: 250, y: 200, dx: 4, dy: 4 };
        
        container.innerHTML = `
            <h2 class="game-title">Pong</h2>
            <p>Player vs Computer | Use W/S or Arrow Keys</p>
            <canvas id="pong-canvas" class="pong-canvas" width="500" height="400"></canvas>
            <div style="margin-top: 15px;">
                <span>Player: <span id="pong-p1">0</span></span> | 
                <span>Computer: <span id="pong-p2">0</span></span>
            </div>
            <button class="game-btn" onclick="Pong.reset()">Restart Game</button>
        `;
        
        this.canvas = document.getElementById('pong-canvas');
        this.ctx = this.canvas.getContext('2d');
        
        document.addEventListener('keydown', this.handleKeyPress.bind(this));
        this.gameActive = true;
        this.startGame();
    },

    startGame() {
        if (this.gameLoop) clearInterval(this.gameLoop);
        this.gameLoop = setInterval(() => this.update(), 16);
    },

    update() {
        if (!this.gameActive) return;

        // Move ball
        this.ball.x += this.ball.dx;
        this.ball.y += this.ball.dy;

        // Ball collision with top/bottom walls
        if (this.ball.y <= 0 || this.ball.y >= 380) {
            this.ball.dy *= -1;
        }

        // Ball collision with paddles
        if (this.ball.x <= 30 && this.ball.y >= this.paddle1Y && this.ball.y <= this.paddle1Y + 100) {
            this.ball.dx *= -1;
            this.ball.dx *= 1.1;
        }
        
        if (this.ball.x >= 450 && this.ball.y >= this.paddle2Y && this.ball.y <= this.paddle2Y + 100) {
            this.ball.dx *= -1;
            this.ball.dx *= 1.1;
        }

        // Score points
        if (this.ball.x < 0) {
            this.player2Score++;
            document.getElementById('pong-p2').textContent = this.player2Score;
            this.resetBall();
        } else if (this.ball.x > 500) {
            this.player1Score++;
            document.getElementById('pong-p1').textContent = this.player1Score;
            this.resetBall();
        }

        // Computer AI
        const targetY = this.ball.y - 50;
        if (this.paddle2Y < targetY) {
            this.paddle2Y += 4;
        } else if (this.paddle2Y > targetY) {
            this.paddle2Y -= 4;
        }

        this.draw();
    },

    draw() {
        // Clear canvas
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, 500, 400);

        // Draw paddles
        this.ctx.fillStyle = '#00d9ff';
        this.ctx.fillRect(10, this.paddle1Y, 15, 100);
        this.ctx.fillRect(475, this.paddle2Y, 15, 100);

        // Draw ball
        this.ctx.fillStyle = '#ff6b6b';
        this.ctx.beginPath();
        this.ctx.arc(this.ball.x, this.ball.y, 10, 0, Math.PI * 2);
        this.ctx.fill();

        // Draw center line
        this.ctx.strokeStyle = '#00d9ff';
        this.ctx.setLineDash([10, 10]);
        this.ctx.beginPath();
        this.ctx.moveTo(250, 0);
        this.ctx.lineTo(250, 400);
        this.ctx.stroke();
        this.ctx.setLineDash([]);
    },

    handleKeyPress(e) {
        if (e.key === 'ArrowUp' || e.key === 'w') {
            this.paddle1Y = Math.max(0, this.paddle1Y - 20);
        } else if (e.key === 'ArrowDown' || e.key === 's') {
            this.paddle1Y = Math.min(300, this.paddle1Y + 20);
        }
    },

    resetBall() {
        this.ball = { x: 250, y: 200, dx: 4 * (Math.random() > 0.5 ? 1 : -1), dy: 4 };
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
