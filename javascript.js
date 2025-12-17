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
    let computerChoice = "Rock"
    console.log(computerChoice)
   } else if (random >= 4 && random <= 6) {
    let computerChoice = "Paper"
    console.log(computerChoice)
   } else if (random >= 7) {
    let computerChoice = "Scissors"
    console.log(computerChoice)
   }
}

getComputerChoice()

function getHumanChoice() {
    let humanChoice = prompt("Rock, Paper or Scissors?")
    console.log(humanChoice)
}

getHumanChoice()

let humanScore = 0
let computerScore = 0