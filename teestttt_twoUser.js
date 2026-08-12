let gameNumber1 = null;
let gameNumber2 = null;
let guessedByPlayer1 = false;
let guessedByPlayer2 = false;
let currentPlayer = 1;

function setupPlayer1() {
    const input = document.getElementById("player1Number");
    if (input.value === "") {
        alert("Please enter a number!");
        return;
    }
    gameNumber1 = parseInt(input.value);
    if (gameNumber1 < 1 || gameNumber1 > 100) {
        alert("Please enter a number between 1 and 100!");
        return;
    }
    document.getElementById("setupPhase").classList.add("hidden");
    document.getElementById("setupMessage").classList.remove("hidden");
    
    setTimeout(() => {
        document.getElementById("setupMessage").classList.add("hidden");
        document.getElementById("player2SetupPhase").classList.remove("hidden");
    }, 2000);
}

function setupPlayer2() {
    const input = document.getElementById("player2Number");
    if (input.value === "") {
        alert("Please enter a number!");
        return;
    }
    gameNumber2 = parseInt(input.value);
    if (gameNumber2 < 1 || gameNumber2 > 100) {
        alert("Please enter a number between 1 and 100!");
        return;
    }
    document.getElementById("player2SetupPhase").classList.add("hidden");
    document.getElementById("gamePhase").classList.remove("hidden");
    document.getElementById("gameStatus").textContent = "Game Starts! Players will guess turn by turn. Player 1, it's your turn!";
    document.getElementById("player1GuessingDiv").classList.remove("hidden");
}

function guessPlayer1() {
    const input = document.getElementById("player1Guess");
    if (input.value === "") {
        alert("Please enter a number!");
        return;
    }
    const guess1 = parseInt(input.value);
    const messageDiv = document.getElementById("player1GuessingMessage");

    if (guess1 < gameNumber2) {
        messageDiv.textContent = "Player 1: Too low! Try again.";
        messageDiv.className = "message warning";
    } else if (guess1 > gameNumber2) {
        messageDiv.textContent = "Player 1: Too high! Try again.";
        messageDiv.className = "message warning";
    } else {
        messageDiv.textContent = "🎉 Congratulations! Player 1 Wins! Correct guess!";
        messageDiv.className = "message success";
        guessedByPlayer1 = true;
        endGame();
        return;
    }

    messageDiv.classList.remove("hidden");
    input.value = "";

    // Switch to Player 2
    setTimeout(() => {
        document.getElementById("player1GuessingDiv").classList.add("hidden");
        document.getElementById("player1GuessingMessage").classList.add("hidden");
        document.getElementById("player2GuessingDiv").classList.remove("hidden");
        document.getElementById("gameStatus").textContent = "Player 2, it's your turn!";
    }, 1500);
}

function guessPlayer2() {
    const input = document.getElementById("player2Guess");
    if (input.value === "") {
        alert("Please enter a number!");
        return;
    }
    const guess2 = parseInt(input.value);
    const messageDiv = document.getElementById("player2GuessingMessage");

    if (guess2 < gameNumber1) {
        messageDiv.textContent = "Player 2: Too low! Try again.";
        messageDiv.className = "message warning";
    } else if (guess2 > gameNumber1) {
        messageDiv.textContent = "Player 2: Too high! Try again.";
        messageDiv.className = "message warning";
    } else {
        messageDiv.textContent = "🎉 Congratulations! Player 2 Wins! Correct guess!";
        messageDiv.className = "message success";
        guessedByPlayer2 = true;
        endGame();
        return;
    }

    messageDiv.classList.remove("hidden");
    input.value = "";

    // Switch to Player 1
    setTimeout(() => {
        document.getElementById("player2GuessingDiv").classList.add("hidden");
        document.getElementById("player2GuessingMessage").classList.add("hidden");
        document.getElementById("player1GuessingDiv").classList.remove("hidden");
        document.getElementById("gameStatus").textContent = "Player 1, it's your turn!";
    }, 1500);
}

function endGame() {
    setTimeout(() => {
        document.getElementById("gamePhase").classList.add("hidden");
        document.getElementById("gameOverPhase").classList.remove("hidden");

        let winnerText = "";
        if (guessedByPlayer1) {
            winnerText = "🏆 Player 1 Wins!";
        } else {
            winnerText = "🏆 Player 2 Wins!";
        }

        document.getElementById("winner").textContent = winnerText;
        document.getElementById("resultPlayer1Number").textContent = gameNumber1;
        document.getElementById("resultPlayer2Number").textContent = gameNumber2;
    }, 1500);
}

function playAgain() {
    // Reset all variables
    gameNumber1 = null;
    gameNumber2 = null;
    guessedByPlayer1 = false;
    guessedByPlayer2 = false;

    // Clear inputs
    document.getElementById("player1Number").value = "";
    document.getElementById("player2Number").value = "";
    document.getElementById("player1Guess").value = "";
    document.getElementById("player2Guess").value = "";

    // Reset UI
    document.getElementById("setupPhase").classList.remove("hidden");
    document.getElementById("player2SetupPhase").classList.add("hidden");
    document.getElementById("gamePhase").classList.add("hidden");
    document.getElementById("gameOverPhase").classList.add("hidden");
    document.getElementById("player1GuessingMessage").classList.add("hidden");
    document.getElementById("player2GuessingMessage").classList.add("hidden");
}