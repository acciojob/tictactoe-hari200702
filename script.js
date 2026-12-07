//your JS code here. If required.

const player1Input = document.getElementById("player-1");
const player2Input = document.getElementById("player-2");
const submit = document.getElementById("submit");

const setup = document.getElementById("game-setup");
const gameBoard = document.getElementById("game-board");
const message = document.querySelector(".message");

const cells = document.querySelectorAll(".cell");

let players = [];
let currentPlayer = 0;
let gameOver = false;

let board = ["", "", "", "", "", "", "", "", ""];

const winningCombinations = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],

    [1, 4, 7],
    [2, 5, 8],
    [3, 6, 9],

    [1, 5, 9],
    [3, 5, 7]
];

// Start game
submit.addEventListener("click", function() {

    const name1 = player1Input.value.trim();
    const name2 = player2Input.value.trim();

    if (name1 === "" || name2 === "") {
        alert("Please enter both player names");
        return;
    }

    players = [
        { name: name1, symbol: "X" },
        { name: name2, symbol: "O" }
    ];

    setup.style.display = "none";
    gameBoard.style.display = "block";

    updateMessage();
});

// Display whose turn it is
function updateMessage() {
    message.innerText = players[currentPlayer].name + ", you're up";
}

// Cell click
cells.forEach(function(cell) {

    cell.addEventListener("click", function() {

        if (gameOver) {
            return;
        }

        const id = Number(cell.id);
        const index = id - 1;

        // Check if cell is already filled
        if (board[index] !== "") {
            return;
        }

        const symbol = players[currentPlayer].symbol;

        cell.innerText = symbol;
        board[index] = symbol;

        // Check winner
        if (checkWinner(symbol)) {

            message.innerText =
                players[currentPlayer].name +
                ", congratulations you won!";

            gameOver = true;
            return;
        }

        // Check draw
        if (board.every(function(value) {
            return value !== "";
        })) {

            message.innerText = "It's a draw!";
            gameOver = true;
            return;
        }

        // Switch player
        currentPlayer = 1 - currentPlayer;

        updateMessage();
    });
});

// Check winning combinations
function checkWinner(symbol) {

    return winningCombinations.some(function(combination) {

        return combination.every(function(id) {

            return board[id - 1] === symbol;

        });

    });

}
