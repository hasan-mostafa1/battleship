import { Gameboard } from "./gameboard";

class Player {
  #gameboard;

  constructor() {
    this.#gameboard = new Gameboard();
  }

  get gameboard() {
    return this.#gameboard;
  }
}

export { Player };
