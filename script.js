class Gobang {
    constructor() {
        this.board = Array(15).fill().map(() => Array(15).fill(0));
        this.currentPlayer = 1; // 1: 黑棋, 2: 白棋
        this.gameOver = false;
        this.initBoard();
        this.bindEvents();
    }

    initBoard() {
        const boardElement = document.getElementById('board');
        boardElement.innerHTML = '';
        
        for (let i = 0; i < 15; i++) {
            for (let j = 0; j < 15; j++) {
                const cell = document.createElement('div');
                cell.classList.add('cell');
                cell.dataset.row = i;
                cell.dataset.col = j;
                boardElement.appendChild(cell);
            }
        }
    }

    bindEvents() {
        const board = document.getElementById('board');
        board.addEventListener('click', (e) => {
            if (this.gameOver) return;
            
            const cell = e.target;
            if (!cell.classList.contains('cell')) return;
            
            const row = parseInt(cell.dataset.row);
            const col = parseInt(cell.dataset.col);
            
            if (this.board[row][col] === 0) {
                this.makeMove(row, col);
            }
        });

        document.getElementById('restart').addEventListener('click', () => {
            this.restartGame();
        });
    }

    makeMove(row, col) {
        this.board[row][col] = this.currentPlayer;
        this.renderMove(row, col);
        
        if (this.checkWin(row, col)) {
            this.gameOver = true;
            const winner = this.currentPlayer === 1 ? '黑棋' : '白棋';
            document.getElementById('status').textContent = `${winner}获胜！`;
            this.highlightWinner();
            return;
        }

        if (this.checkDraw()) {
            this.gameOver = true;
            document.getElementById('status').textContent = '平局！';
            return;
        }

        this.currentPlayer = this.currentPlayer === 1 ? 2 : 1;
        const nextPlayer = this.currentPlayer === 1 ? '黑棋' : '白棋';
        document.getElementById('status').textContent = `${nextPlayer}回合`;
    }

    renderMove(row, col) {
        const cells = document.querySelectorAll('.cell');
        const index = row * 15 + col;
        const cell = cells[index];
        
        const stone = document.createElement('div');
        stone.classList.add('stone');
        stone.classList.add(this.currentPlayer === 1 ? 'black' : 'white');
        cell.appendChild(stone);
    }

    checkWin(row, col) {
        const directions = [
            [0, 1],   // 水平
            [1, 0],   // 垂直
            [1, 1],   // 对角线
            [1, -1]   // 反对角线
        ];

        for (const [dx, dy] of directions) {
            let count = 1;
            
            // 向正方向检查
            for (let i = 1; i < 5; i++) {
                const newRow = row + dx * i;
                const newCol = col + dy * i;
                if (newRow >= 0 && newRow < 15 && newCol >= 0 && newCol < 15 && this.board[newRow][newCol] === this.currentPlayer) {
                    count++;
                } else {
                    break;
                }
            }
            
            // 向反方向检查
            for (let i = 1; i < 5; i++) {
                const newRow = row - dx * i;
                const newCol = col - dy * i;
                if (newRow >= 0 && newRow < 15 && newCol >= 0 && newCol < 15 && this.board[newRow][newCol] === this.currentPlayer) {
                    count++;
                } else {
                    break;
                }
            }
            
            if (count >= 5) {
                return true;
            }
        }
        
        return false;
    }

    checkDraw() {
        for (let i = 0; i < 15; i++) {
            for (let j = 0; j < 15; j++) {
                if (this.board[i][j] === 0) {
                    return false;
                }
            }
        }
        return true;
    }

    highlightWinner() {
        // 简单实现，为获胜方的最后一颗棋子添加动画效果
        const stones = document.querySelectorAll('.stone');
        const lastStone = stones[stones.length - 1];
        lastStone.classList.add('winner');
    }

    restartGame() {
        this.board = Array(15).fill().map(() => Array(15).fill(0));
        this.currentPlayer = 1;
        this.gameOver = false;
        this.initBoard();
        document.getElementById('status').textContent = '黑棋先行';
    }
}

// 初始化游戏
window.addEventListener('DOMContentLoaded', () => {
    new Gobang();
});