import { useState } from "react";
import "./index.css";
let random;
let choice = ["rock", "paper", "scissors"];

function App() {
  const [message, setMessage] = useState({ message: "" });
  const [score, setScore] = useState({ computer: 0, you: 0 });

  /* User Choice */

  function handleChoice(choice) {
    judgement(choice, randomChoice());
    return choice;
  }

  /* Computer Choice */

  function randomChoice() {
    random = Math.random() * 3;
    return choice[Math.floor(random)];
  }

  /* Judgement Result*/

  function judgement(choice, computerChoice) {
    switch (true) {
      case `${choice}` === `${computerChoice}`:
        setMessage({ message: "Tie tie" });
        setScore({ you: score.you + 0, computer: score.computer + 0 });
        break;
      case `${choice}` === "paper" && `${computerChoice}` === "rock":
        setMessage({ message: `You win! ${choice} beats ${computerChoice}` });
        setScore({ you: score.you + 1, computer: score.computer + 0 });
        break;
      case `${choice}` === "scissors" && `${computerChoice}` === "paper":
        setMessage({ message: `You win! ${choice} beats ${computerChoice}` });
        setScore({ you: score.you + 1, computer: score.computer + 0 });
        break;
      case `${choice}` === "rock" && `${computerChoice}` === "scissors":
        setMessage({ message: `You win! ${choice} beats ${computerChoice}` });
        setScore({ you: score.you + 1, computer: score.computer + 0 });
        break;
      default:
        setMessage({ message: `You lose! ${computerChoice} beats ${choice}` });
        setScore({ you: score.you + 0, computer: score.computer + 1 });
        break;
    }
    return message;
  }

  /* Displaying Results And UI*/
  return (
    <div className="container">
      <h1>Rock Paper Scissors Game</h1>
      <p>Choose your move:</p>
      <div className="buttons">
        <button id="rock" onClick={() => handleChoice("rock")}>
          &#x1F44A;
        </button>
        <button id="paper" onClick={() => handleChoice("paper")}>
          &#x1f590;
        </button>
        <button id="scissors" onClick={() => handleChoice("scissors")}>
          &#x270c;
        </button>
        <div>
          <p></p>
        </div>
      </div>
      <p id="result">{message.message}</p>
      <p id="scores">
        Your score: <span id="user-score">{score.you}</span> Computer score:{" "}
        <span id="computer-score">{score.computer}</span>
      </p>
    </div>
  );
}

export default App;
