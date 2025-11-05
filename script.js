function getComputerChoice(){
  const randomNumber = Math.random();
  if(randomNumber < 0.33){
    return "rock";
  }
  else if(randomNumber < 0.66){
    return "paper";
  }
  else{
    return "scissors";
  }
}

const resultDiv = document.getElementById("result");
const humanScoreSpan = document.getElementById("humanScore");
const computerScoreSpan = document.getElementById("computerScore");

document.querySelectorAll(".choice").forEach((button) =>{
  button.addEventListener("click", () => {
    const humanChoice = button.dataset.choice;
    const computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
  })
});

let humanScore = 0;
let computerScore = 0;
let roundsPlayed = 0;

function playRound(humanChoice, computerChoice){
  let result = "";

  if(humanChoice === computerChoice){
    result = `It's a tie game! You both chose ${humanChoice}`
  }
  else if(humanChoice === "rock" && computerChoice ==="scissors" ||
    humanChoice === "paper" && computerChoice ==="rock" ||
    humanChoice === "scissors" && computerChoice ==="paper" 
  ){
    result = `Human wins! ${humanChoice} beats ${computerChoice}`;
    humanScore++;
  }
  else{
    result = `Computer wins! ${computerChoice} beats ${humanChoice}`;
    computerScore++;
  }
  roundsPlayed++;

  resultDiv.innerHTML= `<p> ${result} </p>
  <p> Result: <strong> ${roundsPlayed}/5 </strong> </p>`;

  humanScoreSpan.textContent = humanScore;
  computerScoreSpan.textContent = computerScore;

  if(roundsPlayed === 5) declareWinner();
}

function declareWinner(){
  let finalMessage = "";

  if(humanScore > computerScore){
    finalMessage = `<p>Human wins a match!!</p>  
    <P>Final-score: <strong> ${humanScore}-${computerScore} </strong> </p>`;
  }
  else if(computerScore > humanScore){
    finalMessage = `<p>Computer wins a match!!</p> 
    <p> Final-score: <strong> ${computerScore}-${humanScore} </strong> </p>`;
  }
  else{
    finalMessage = `<p> Match is draw!!! <p>
    <p> Final-score: <strong> ${computerScore}=${humanScore} </strong> </p>`;
  }
  
resultDiv.innerHTML = `<p><strong> ${finalMessage} </strong> </p>`;
disableButtons();
}

function disableButtons(){
document.querySelectorAll(".choice").forEach((button) => {
  button.disabled = true
});
}
//restart
document.getElementById("restart").addEventListener("click", ()=>{
  humanScore = 0;
  computerScore = 0;
  roundsPlayed = 0;
  humanScoreSpan.textContent = 0;
  computerScoreSpan.textContent = 0;
  resultDiv.innerHTML = `<p> Make your move! </p>`
  document.querySelectorAll(".choice").forEach((button)=>{
    button.disabled = false;
  })
})