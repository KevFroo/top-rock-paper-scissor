// Get reference to result element
const result = document.querySelector(".result");

// Get computer choice from RNG
function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3);
    return choice;
}

// Turns words into corresponding choice
function translateNumToWord(choice) {
    if (choice === 0) {
        return "Rock";
    } else if (choice === 1) {
        return "Paper";
    } else {
        return "Scissor";
    }
}

// Check for winner by calculating the modulo of the choices (0 = tie, 1 = You win, 2 = Computer win)
function checkWinner(humanChoice, computerChoice) {
    winner = (((humanChoice - computerChoice) + 3) % 3);
    if (winner === 2) {
        computerScore++;
        return `You lose! ${translateNumToWord(computerChoice)} beats ${translateNumToWord(humanChoice)}`;
    } else if(winner === 1) {
        humanScore++;
        return `You win! ${translateNumToWord(humanChoice)} beats ${translateNumToWord(computerChoice)}`;
    } else {
        return "You Tied!";
    }
}

// Display the result in the result element
function displayStats(roundResult, humanScore, computerScore) {
    result.innerHTML = 
    `<span>${roundResult}</span> 
    <br> 
    <span>Win(s): ${humanScore} Loss(es): ${computerScore}</span>`;
}

// Declare scores
let humanScore = 0;
let computerScore = 0;

// Main play round function
function playRound(humanChoice) {
    // Calculate Winner
    let roundResult = checkWinner(humanChoice, getComputerChoice());
    displayStats(roundResult, humanScore, computerScore);

    // Check if one of the scores is 5 and show the winner
    if(humanScore > 4) {
        result.innerHTML = `${result.innerHTML} <br> <span>Winner: You!</span>`;
        humanScore = 0, computerScore = 0;
    } else if (computerScore > 4) {
        result.innerHTML = `${result.innerHTML} <br> <span>Winner: Computer!</span>`;
        humanScore = 0, computerScore = 0;
    }
}

const buttons = document.querySelectorAll("button");

buttons.forEach((button) => {
    button.addEventListener("click", () => playRound(parseInt(button.className)));
});