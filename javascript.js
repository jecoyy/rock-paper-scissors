// Get the computer choice
// Get the human choice
// Compare the two choices and decide on a winner
// Keep track of the score
// Write the logic to play a single round
// Write the logic to play the entire game

function getComputerChoice() {
   const random = Math.floor(Math.random() * 10)
   console.log(random)
   if (random <= 3) {
    let computerSelect = "Rock"
    console.log(computerSelect)
    return computerSelect
   } else if (random >= 4 && random <= 6) {
    let computerSelect = "Paper"
    console.log(computerSelect)
    return computerSelect
   } else if (random >= 7) {
    let computerSelect = "Scissors"
    console.log(computerSelect)
    return computerSelect
   }
}

function getHumanChoice() {
   let lowerCase = prompt("Rock, Paper or Scissors?");
   humanSelect = lowerCase.toLowerCase()
   console.log(humanSelect);
   return humanSelect
}

humanScore = 0
computerScore = 0

console.log(humanScore, computerScore)

function playRound(humanChoice, computerChoice) {
  if (humanChoice === "paper" && computerChoice === "Rock") {
   console.log("You win! Paper beats Rock!");
  } else if (humanChoice === "rock" && computerChoice === "Paper") {
   console.log("You lose! Paper beats Rock!");
  } else if (humanChoice === "scissors" && computerChoice === "Paper") {
   console.log("You win! Scissors beats Paper!");
  } else if (humanChoice === "paper" && computerChoice === "Scissors") {
   console.log("You lose! Scissors beats Paper!");
  } else if (humanChoice === "rock" && computerChoice === "Scissors") {
   console.log("You win! Rock beats Scissors!");
  } else if (humanChoice === "scissors" && computerChoice === "Rock") {
   console.log("You lose! Rock beats Scissors!")
  } else {
   console.log("It's a Tie!");
  }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);