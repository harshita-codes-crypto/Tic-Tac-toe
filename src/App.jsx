import { useState } from "react";
import "./index.css";

function App() {
  const [board, setBoard] = useState(Array(9).fill(""));
  const [isX, setIsX] = useState(true);
  const [winner, setWinner] = useState("");

  function handleClick(index) {
    if (board[index] !== "" || winner) return;

    const newBoard = [...board];
    newBoard[index] = isX ? "X" : "O";

    setBoard(newBoard);
    setIsX(!isX);

    checkWinner(newBoard);
  }

  function checkWinner(b) {
    const winPatterns = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];

    for (let pattern of winPatterns) {
      const [a, b1, c] = pattern;
      if (b[a] && b[a] === b[b1] && b[a] === b[c]) {
        setWinner(b[a]);
        return;
      }
    }

    if (!b.includes("")) {
      setWinner("Draw");
    }
  }

  function resetGame() {
    setBoard(Array(9).fill(""));
    setIsX(true);
    setWinner("");
  }

  return (
    <div className="container">
      <div className="game-card">
        <h1 className="title">Tic Tac Toe</h1>
        
        <div className={`status ${winner ? "game-over" : ""}`}>
          {winner ? (
            winner === "Draw" ? (
              <span className="draw-text">It's a Draw 🤝</span>
            ) : (
              <span className={`winner-text winner-${winner.toLowerCase()}`}>
                Winner: {winner} 🎉
              </span>
            )
          ) : (
            <span className="turn-text">
              Turn: <span className={`turn-indicator turn-${isX ? "x" : "o"}`}>{isX ? "X" : "O"}</span>
            </span>
          )}
        </div>

        <div className="board">
          {board.map((value, index) => (
            <button 
              key={index} 
              className={`cell ${value ? `filled-${value.toLowerCase()}` : ""}`}
              onClick={() => handleClick(index)}
              disabled={winner !== ""}
            >
              {value}
            </button>
          ))}
        </div>

        <button className="reset-btn" onClick={resetGame}>
          Restart Game
        </button>
      </div>
    </div>
  );
}

export default App;
