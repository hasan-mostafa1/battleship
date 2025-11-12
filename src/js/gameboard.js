import { Ship } from "./ship";

class Gameboard {
  #gameboard = Array.from({ length: 10 }, () => Array(10).fill(null));
  #missedShots = [];
  #ships = [];

  get gameboard() {
    return this.#gameboard;
  }

  get missedShots() {
    return this.#missedShots;
  }

  placeShip(xCoordinate, yCoordinate, shipLength) {
    if (this.#checkAvailability(xCoordinate, yCoordinate)) {
      let shipCoordinates = [[xCoordinate, yCoordinate]];
      const possibleDirections = [
        [0, 1],
        [1, 0],
        [0, -1],
        [-1, 0],
      ];
      const attemptedDirections = [];

      while (shipCoordinates.length !== shipLength) {
        if (attemptedDirections.length === possibleDirections.length) {
          break;
        }

        let selectedDirection;
        do {
          selectedDirection = Math.floor(Math.random() * 4);
        } while (attemptedDirections.includes(selectedDirection));
        let x = xCoordinate;
        let y = yCoordinate;
        for (let i = 2; i <= shipLength; i++) {
          if (
            this.#checkAvailability(
              x + possibleDirections[selectedDirection][0],
              y + possibleDirections[selectedDirection][1],
            )
          ) {
            x += possibleDirections[selectedDirection][0];
            y += possibleDirections[selectedDirection][1];
            shipCoordinates.push([x, y]);
          } else {
            shipCoordinates = [[xCoordinate, yCoordinate]];
            break;
          }
        }
        attemptedDirections.push(selectedDirection);
      }

      if (shipCoordinates.length === shipLength) {
        const newShip = new Ship(shipLength);
        this.#ships.push(newShip);
        shipCoordinates.forEach((coordinates) => {
          this.#gameboard[coordinates[0]][coordinates[1]] = newShip;
        });
      } else {
        throw new Error("Wrong coordinates!");
      }
    } else {
      throw new Error("Wrong coordinates!");
    }
  }

  #checkAvailability(xCoordinate, yCoordinate) {
    return (
      xCoordinate < 10 &&
      xCoordinate >= 0 &&
      yCoordinate < 10 &&
      yCoordinate >= 0 &&
      !this.#gameboard[xCoordinate][yCoordinate]
    );
  }

  receiveAttack(xCoordinate, yCoordinate) {
    const target = this.#gameboard[xCoordinate][yCoordinate];
    if (!target || target.isSunk()) {
      this.#missedShots.push([xCoordinate, yCoordinate]);
    } else {
      target.hit();
    }
  }

  allShipsSunk() {
    this.#ships.forEach((ship) => {
      if (!ship.isSunk()) {
        return false;
      }
    });
    return true;
  }
}

export { Gameboard };
