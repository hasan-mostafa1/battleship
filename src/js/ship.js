class Ship {
  #length;
  #numOfHits = 0;

  constructor(length) {
    this.#length = length;
  }

  get numOfHits() {
    return this.#numOfHits;
  }

  hit() {
    this.#numOfHits++;
  }

  isSunk() {
    return this.#numOfHits === this.#length ? true : false;
  }
}

export { Ship };
