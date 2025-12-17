// Get the computer choice
// Get the human choice
// Compare the two choices and decide on a winner
// Keep track of the score
// Write the logic to play a single round
// Write the logic to play the entire game

function getComputerChoice() {
   const random = Math.floor(Math.random() * 10)
   if (random <= 3) {
    let computerSelect = "rock"
    console.log(computerSelect)
    return computerSelect
   } else if (random >= 4 && random <= 6) {
    let computerSelect = "paper"
    console.log(computerSelect)
    return computerSelect
   } else if (random >= 7) {
    let computerSelect = "scissors"
    console.log(computerSelect)
    return computerSelect
   }
}

function getHumanChoice() {
   let lowerCase = prompt("rock, paper or scissors?");
   humanSelect = lowerCase.toLowerCase()
   console.log(humanSelect);
   return humanSelect
}



function playRound(humanChoice, computerChoice) {
  if (humanChoice === "paper" && computerChoice === "rock") {
   console.log("You win! Paper beats Rock!");
   return  ++humanScore;
  } else if (humanChoice === "rock" && computerChoice === "paper") {
   console.log("You lose! Paper beats Rock!");
   return  ++computerScore;
  } else if (humanChoice === "scissors" && computerChoice === "paper") {
   console.log("You win! Scissors beats Paper!");
   return  ++humanScore;
  } else if (humanChoice === "paper" && computerChoice === "scissors") {
   console.log("You lose! Scissors beats Paper!");
   return  ++computerScore;
  } else if (humanChoice === "rock" && computerChoice === "scissors") {
   console.log("You win! Rock beats Scissors!");
   return  ++humanScore;
  } else if (humanChoice === "scissors" && computerChoice === "rock") {
   console.log("You lose! Rock beats Scissors!")
   return  ++computerScore;
  } else {
   console.log("It's a Tie!");
  }
}


function playGame(){

humanScore = 0;
computerScore = 0;

playRound(getHumanChoice(),getComputerChoice());
console.log(humanScore, computerScore)
playRound(getHumanChoice(), getComputerChoice())
console.log(humanScore, computerScore)
playRound(getHumanChoice(), getComputerChoice())
console.log(humanScore, computerScore)
playRound(getHumanChoice(), getComputerChoice())
console.log(humanScore, computerScore)
playRound(getHumanChoice(), getComputerChoice())
console.log(humanScore, computerScore)
if (humanScore > computerScore) {
   console.log("You win the game!");
} else if (humanScore < computerScore) {
   console.log("You lost the game!");
} else {
   console.log("The Game is a Tie!")
}
console.log("Thanks for playing!")
}

playGame()