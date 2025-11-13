import { DisplayController } from "./displayController.js";
import { Player } from "./player.js";

class GameDriver {
  static playingTurn;
  static normalPlayer;
  static computer;

  static startGame() {
    const normalPlayer = new Player();
    const computer = new Player();
    GameDriver.playingTurn = "normalPlayer";

    normalPlayer.gameboard.placeShip(0, 0, 2);
    normalPlayer.gameboard.placeShip(1, 6, 2);
    normalPlayer.gameboard.placeShip(6, 7, 1);
    normalPlayer.gameboard.placeShip(4, 4, 4);
    normalPlayer.gameboard.placeShip(3, 9, 3);

    computer.gameboard.placeShip(4, 2, 3);
    computer.gameboard.placeShip(0, 2, 2);
    computer.gameboard.placeShip(0, 4, 1);
    computer.gameboard.placeShip(6, 8, 4);
    computer.gameboard.placeShip(9, 0, 1);

    GameDriver.normalPlayer = normalPlayer;
    GameDriver.computer = computer;
    DisplayController.renderGrids();
    DisplayController.changeWaitingStatus();
  }

  static userAttack(xCoordinate, yCoordinate) {
    let cell = GameDriver.computer.gameboard.grid[xCoordinate][yCoordinate];
    if (cell !== "hit" && cell !== "miss") {
      GameDriver.computer.gameboard.receiveAttack(xCoordinate, yCoordinate);
      //check win
      if (GameDriver.computer.gameboard.allShipsSunk()) {
        DisplayController.showResult("You win");
      }

      GameDriver.playingTurn = "computer";
      DisplayController.renderGrids();
      DisplayController.changeWaitingStatus();
      setTimeout(GameDriver.computerAttack, 2000);
    }
  }

  static computerAttack() {
    let cell;
    do {
      let xCoordinate = Math.floor(Math.random() * 10);
      let yCoordinate = Math.floor(Math.random() * 10);
      cell = GameDriver.normalPlayer.gameboard.grid[xCoordinate][yCoordinate];
      if (cell !== "hit" && cell !== "miss") {
        GameDriver.normalPlayer.gameboard.receiveAttack(
          xCoordinate,
          yCoordinate,
        );
        //check win
        if (GameDriver.normalPlayer.gameboard.allShipsSunk()) {
          DisplayController.showResult("You lose");
        }
      }
    } while (cell === "hit" || cell === "miss");
    GameDriver.playingTurn = "normalPlayer";
    DisplayController.renderGrids();
    DisplayController.changeWaitingStatus();
  }
}

export { GameDriver };
