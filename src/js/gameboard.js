import { Ship } from "./ship";

class Gameboard {
  #grid = Array.from({ length: 10 }, () => Array(10).fill(null));
  #ships = [];

  get grid() {
    return this.#grid;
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
          this.#grid[coordinates[0]][coordinates[1]] = newShip;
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
      !this.#grid[xCoordinate][yCoordinate]
    );
  }

  receiveAttack(xCoordinate, yCoordinate) {
    const target = this.#grid[xCoordinate][yCoordinate];
    if (!target) {
      this.#grid[xCoordinate][yCoordinate] = "miss";
    } else if (!target.isSunk()) {
      target.hit();
      this.#grid[xCoordinate][yCoordinate] = "hit";
    }
  }

  allShipsSunk() {
    let flag = true;
    this.#ships.forEach((ship) => {
      if (!ship.isSunk()) {
        flag = false;
      }
    });
    return flag;
  }
}

export { Gameboard };
