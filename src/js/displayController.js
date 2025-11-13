import { GameDriver } from "./gameDriver";
import { Ship } from "./ship";

class DisplayController {
  static renderGrids() {
    //player1
    const normalPlayer = GameDriver.normalPlayer;
    const normalPlayerGrid = document.querySelector(".gameboard.player1 .grid");
    normalPlayerGrid.textContent = "";
    for (let i = 0; i < 10; i++) {
      for (let j = 0; j < 10; j++) {
        let cell = document.createElement("div");
        cell.classList.add("cell");
        if (normalPlayer.gameboard.grid[i][j] === "miss") {
          cell.classList.add("miss-shot");
        } else if (normalPlayer.gameboard.grid[i][j] instanceof Ship) {
          cell.classList.add("ship");
        } else if (normalPlayer.gameboard.grid[i][j] === "hit") {
          cell.classList.add("hit");
        }

        normalPlayerGrid.appendChild(cell);
      }
    }

    //computer
    const computer = GameDriver.computer;
    const computerGrid = document.querySelector(".gameboard.player2 .grid");
    computerGrid.textContent = "";
    for (let i = 0; i < 10; i++) {
      for (let j = 0; j < 10; j++) {
        let cell = document.createElement("div");
        cell.classList.add("cell");
        if (computer.gameboard.grid[i][j] === "miss") {
          cell.classList.add("miss-shot");
        } else if (computer.gameboard.grid[i][j] === "hit") {
          cell.classList.add("hit");
        }

        cell.dataset.xCoordinate = i;
        cell.dataset.YCoordinate = j;
        cell.addEventListener("click", (e) => {
          if (GameDriver.playingTurn === "normalPlayer") {
            GameDriver.userAttack(
              e.target.dataset.xCoordinate,
              e.target.dataset.YCoordinate,
            );
          }
        });
        computerGrid.appendChild(cell);
      }
    }
  }

  static showResult(result) {
    const dialog = document.querySelector(".result");
    const p = document.createElement("p");
    p.textContent = result;
    dialog.appendChild(p);
    dialog.showModal();
  }

  static changeWaitingStatus() {
    const normalPlayerGameboard = document.querySelector(".gameboard.player1");
    const computerGameboard = document.querySelector(".gameboard.player2");
    if (GameDriver.playingTurn === "normalPlayer") {
      normalPlayerGameboard.classList.add("waiting");
      computerGameboard.classList.remove("waiting");
    } else {
      computerGameboard.classList.add("waiting");
      normalPlayerGameboard.classList.remove("waiting");
    }
  }
}

export { DisplayController };
