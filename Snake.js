// Name: Inyoung Park
// Date: 06.16
// Version: 1.0
// Project: snake game

var gridSize = 20;
var snake = [{ x: 10, y: 10 }];
var direction = { x: 1, y: 0 };
var nextDirection = { x: 1, y: 0 };
var apple = { x: Math.floor(Math.random() * gridSize), y: Math.floor(Math.random() * gridSize) }; // Initial apple position
var gameOver = false;
var gameInterval;
var applesEaten = 0;
var score = 0;
var level = 1;
var isPaused = false;
var obstacles = [];
var board = [];

// Game levels with different speeds
var levels = [
    { gridSize: 20, speed: 200 },
    { gridSize: 20, speed: 180 },
    { gridSize: 20, speed: 160 },
    { gridSize: 20, speed: 140 },
    { gridSize: 20, speed: 120 }
];

// Function to generate a new apple at a valid position
function generateApple() {
    var newApple;
    var isValidPosition = false;

    while (!isValidPosition) {
        newApple = { x: Math.floor(Math.random() * gridSize), y: Math.floor(Math.random() * gridSize) };
        isValidPosition = true;

        // Check if the new apple position overlaps with the snake
        for (var i = 0; i < snake.length; i++) {
            if (snake[i].x === newApple.x && snake[i].y === newApple.y) {
                isValidPosition = false;
                break;
            }
        }

        // Check if the new apple position overlaps with any obstacles
        for (var i = 0; i < obstacles.length; i++) {
            if (obstacles[i].x === newApple.x && obstacles[i].y === newApple.y) {
                isValidPosition = false;
                break;
            }
        }
    }

    return newApple;
}

// Function to draw the game board
function DrawBoard() {
    board = [];
    for (var i = 0; i < gridSize; i++) {
        var row = [];
        for (var j = 0; j < gridSize; j++) {
            row.push('white');
        }
        board.push(row);
    }
    for (var i = 0; i < snake.length; i++) {
        board[snake[i].x][snake[i].y] = 'blue';
    }
    board[apple.x][apple.y] = 'red';
    for (var i = 0; i < obstacles.length; i++) {
        board[obstacles[i].x][obstacles[i].y] = 'green';
    }

    var DOMGrid = document.getElementById("grid_id");
    DOMGrid.innerHTML = "";
    for (var i = 0; i < gridSize; i++) {
        for (var j = 0; j < gridSize; j++) {
            var newDiv = document.createElement("div");
            newDiv.style.backgroundColor = board[i][j];
            newDiv.style.width = "38px";
            newDiv.style.height = "38px";
            newDiv.style.float = "left";
            newDiv.style.border = "1px dotted black";
            DOMGrid.appendChild(newDiv);
        }
    }
}

// Initialize obstacles for the current level
obstacles = [];
var numObstacles = level * 2;
var safeZone = { x: Math.floor(gridSize / 2), y: Math.floor(gridSize / 2) };

while (obstacles.length < numObstacles) {
    var obstacle = { x: Math.floor(Math.random() * gridSize), y: Math.floor(Math.random() * gridSize) };
    var isCollision = false;
    for (var i = 0; i < snake.length; i++) {
        if (snake[i].x === obstacle.x && snake[i].y === obstacle.y) {
            isCollision = true;
            break;
        }
    }
    for (var i = 0; i < obstacles.length; i++) {
        if (obstacles[i].x === obstacle.x && obstacles[i].y === obstacle.y) {
            isCollision = true;
            break;
        }
    }
    if ((Math.abs(obstacle.x - safeZone.x) <= 2 && Math.abs(obstacle.y - safeZone.y) <= 2) || (obstacle.x === apple.x && obstacle.y === apple.y) || isCollision) {
        continue;
    }
    obstacles.push(obstacle);
}

// Event listener for keyboard input to control the snake
document.addEventListener('keydown', function(event) {
    if (event.key === "ArrowUp" && direction.x === 0) {
        nextDirection = { x: -1, y: 0 };
    } else if (event.key === "ArrowDown" && direction.x === 0) {
        nextDirection = { x: 1, y: 0 };
    } else if (event.key === "ArrowLeft" && direction.y === 0) {
        nextDirection = { x: 0, y: -1 };
    } else if (event.key === "ArrowRight" && direction.y === 0) {
        nextDirection = { x: 0, y: 1 };
    } else if (event.key === " ") {
        TogglePause();
    }
});

// Function to toggle game pause state
function TogglePause() {
    isPaused = !isPaused;
    if (isPaused) {
        clearInterval(gameInterval);
    } else {
        gameInterval = setInterval(gameLoop, levels[level - 1].speed);
    }
}

// Main game loop function
function gameLoop() {
    if (gameOver) {
        clearInterval(gameInterval);
        alert('Game Over');
        return;
    }

    if (isPaused) return;

    direction = nextDirection;
    var head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };
    snake.unshift(head);

    if (head.x === apple.x && head.y === apple.y) {
        applesEaten++;
        score += 10;
        document.getElementById('score').innerText = score;
        apple = generateApple();  // Updated to use generateApple function
        if (applesEaten >= 10) {
            level++;
            document.getElementById('level').innerText = level;
            if (level > levels.length) {
                alert('You win! Game completed.');
                clearInterval(gameInterval);
                return;
            }

            alert('Level Up! Welcome to Level ' + level);
            gridSize = levels[level - 1].gridSize;
            applesEaten = 0;
            snake = [{ x: Math.floor(gridSize / 2), y: Math.floor(gridSize / 2) }];
            apple = generateApple();  // Updated to use generateApple function
            obstacles = [];
            var numObstacles = level * 2;
            var safeZone = { x: Math.floor(gridSize / 2), y: Math.floor(gridSize / 2) };

            while (obstacles.length < numObstacles) {
                var obstacle = { x: Math.floor(Math.random() * gridSize), y: Math.floor(Math.random() * gridSize) };
                var isCollision = false;
                for (var i = 0; i < snake.length; i++) {
                    if (snake[i].x === obstacle.x && snake[i].y === obstacle.y) {
                        isCollision = true;
                        break;
                    }
                }
                for (var i = 0; i < obstacles.length; i++) {
                    if (obstacles[i].x === obstacle.x && obstacles[i].y === obstacle.y) {
                        isCollision = true;
                        break;
                    }
                }
                if ((Math.abs(obstacle.x - safeZone.x) <= 2 && Math.abs(obstacle.y - safeZone.y) <= 2) || (obstacle.x === apple.x && obstacle.y === apple.y) || isCollision) {
                    continue;
                }
                obstacles.push(obstacle);
            }
            clearInterval(gameInterval);
            gameInterval = setInterval(gameLoop, levels[level - 1].speed);
        }
    } else {
        snake.pop();
    }

    if (head.x < 0 || head.x >= gridSize || head.y < 0 || head.y >= gridSize) {
        gameOver = true;
    }

    for (var i = 1; i < snake.length; i++) {
        if (snake[i].x === head.x && snake[i].y === head.y) {
            gameOver = true;
        }
    }

    for (var i = 0; i < obstacles.length; i++) {
        if (head.x === obstacles[i].x && head.y === obstacles[i].y) {
            gameOver = true;
        }
    }

    DrawBoard();
}

// Function to start the game
function StartGame() {
    level = 1;
    score = 0;
    document.getElementById('score').innerText = score;
    document.getElementById('level').innerText = level;
    gridSize = levels[level - 1].gridSize;
    direction = { x: 1, y: 0 };
    nextDirection = { x: 1, y: 0 };
    snake = [{ x: Math.floor(gridSize / 2), y: Math.floor(gridSize / 2) }];
    apple = generateApple();  // Updated to use generateApple function
    applesEaten = 0;
    gameOver = false;
    isPaused = false;
    obstacles = [];
    var numObstacles = level * 2;
    var safeZone = { x: Math.floor(gridSize / 2), y: Math.floor(gridSize / 2) };

    while (obstacles.length < numObstacles) {
        var obstacle = { x: Math.floor(Math.random() * gridSize), y: Math.floor(Math.random() * gridSize) };
        var isCollision = false;
        for (var i = 0; i < snake.length; i++) {
            if (snake[i].x === obstacle.x && snake[i].y === obstacle.y) {
                isCollision = true;
                break;
            }
        }
        for (var i = 0; i < obstacles.length; i++) {
            if (obstacles[i].x === obstacle.x && obstacles[i].y === obstacle.y) {
                isCollision = true;
                break;
            }
        }
        if ((Math.abs(obstacle.x - safeZone.x) <= 2 && Math.abs(obstacle.y - safeZone.y) <= 2) || (obstacle.x === apple.x && obstacle.y === apple.y) || isCollision) {
            continue;
        }
        obstacles.push(obstacle);
    }

    DrawBoard();
    clearInterval(gameInterval);
    gameInterval = setInterval(gameLoop, levels[level - 1].speed);
}

