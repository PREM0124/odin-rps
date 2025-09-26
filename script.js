function getComputerChoice() {

    let computerChoice;
    let randomValue = Math.floor(Math.random() * 3);

    if (randomValue == 0) {
        computerChoice = "rock";
    } else if (randomValue == 1) {
        computerChoice = "paper";
    } else {
        computerChoice = "scissor";
    }

    return computerChoice;

}

function getHumanChoice() {
    
    let humanChoice = prompt("choose between rock , paper , scissor");
    humanChoice.toLowerCase().trim();
    return humanChoice;

}

let humanScore = 0;
let computerScore = 0;

 
function playground(humanChoice , computerChoice) {

    if (humanChoice == computerChoice) {

        console.log("It's a Draw");

    } else if (humanChoice == "rock"){

        if (computerChoice == "scissor") {
            console.log("You win, rock beats scissor");
            humanScore++;
        } else {
            console.log("You Lose, paper beats rock");
            computerScore++;
        }

    } else if (humanChoice == "paper") {
        
        if (computerChoice == "scissor") {
            console.log("You Lose, scissor beats paper");
            computerScore++;
        } else {
            console.log("You win, paper beats rock");
            humanScore++;
        }

    } else {

        if (computerChoice == "paper") {
            console.log("You win, scissor beats paper");
            humanScore++;
        } else {
            console.log("You Lose, rock beats paper");
            computerScore++;
        }

    }

}

function playGame() {

    for (let i=0; i<5; i++) {

        const getHumanValue = getHumanChoice();
        const getComputerValue = getComputerChoice();

        playground(getHumanValue,getComputerValue);

    }

    console.log(`final score -> human : ${humanScore} , computer : ${computerScore}`);

    if (humanScore == computerScore) {
        console.log("Game Finished -> It's a Tie");
    } else if (humanScore > computerScore) {
        console.log("Game Finished -> You Win");
    } else {
        console.log("Game Finished -> You Lose");
    }

}

playGame();