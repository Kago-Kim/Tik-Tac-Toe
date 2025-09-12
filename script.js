 let display=document.getElementById(`display`)
 const Gameboard = (() => {
  let board = ["", "", "", "", "", "", "", "", ""];

  const getBoard = () => board.slice();

  const setCell = (index, marker) => {
    if (board[index] === "") {
      board[index] = marker;
      return true;
    }
    return false; 
  };

  const reset = () => {
    board = ["", "", "", "", "", "", "", "", ""];
  };

  return { getBoard, setCell, reset };
})();


const Player = (name, marker) => {
  return { name, marker };
};
const GameController = (() => {
  const player1 = Player("Player 1", "X");
  const player2 = Player("Player 2", "O");
  let currentPlayer = player1;

  const switchTurn = () => {
    currentPlayer = currentPlayer === player1 ? player2 : player1;
  };

  const getCurrentPlayer = () => currentPlayer;

  const playRound = (index) => {
    if (Gameboard.setCell(index, currentPlayer.marker)) {
      if (checkWinner(Gameboard.getBoard(), currentPlayer.marker)) {
        display.textContent=`${currentPlayer.name} wins!`;
      } else if (Gameboard.getBoard().every(cell => cell !== "")) {
        display.textContent="It's a tie!";
      } else {
        switchTurn();
      }
    } else {
      display.textContent="Cell already taken!";
    }
  };

  const checkWinner = (board, marker) => {
    const winningCombos = [
      [0,1,2], [3,4,5], [6,7,8], 
      [0,3,6], [1,4,7], [2,5,8], 
      [0,4,8], [2,4,6]           
    ];
    return winningCombos.some(combo => 
      combo.every(i => board[i] === marker)
    );
  };

  return { playRound, getCurrentPlayer };
})();
const DisplayController = (() => {
  const cells = document.querySelectorAll(".cell");

  const render = () => {
    const board = Gameboard.getBoard();
    cells.forEach((cell, index) => {
      cell.textContent = board[index];
    });
  };

  cells.forEach((cell, index) => {
    cell.addEventListener("click", () => {
      GameController.playRound(index);
      render();
    });
  });

  return { render };
})();
let resetButton = document.getElementById("reset");
resetButton.addEventListener("click", () => {
  Gameboard.reset();
    display.textContent="";
  DisplayController.render();
});
