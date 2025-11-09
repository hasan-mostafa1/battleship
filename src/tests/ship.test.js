import { Ship } from "../js/ship";

test("Creating new ship", () => {
  const newShip = new Ship(5);
  expect(newShip).toBeDefined();
});

test("Getting number of hits", () => {
  const newShip = new Ship(5);
  expect(newShip.numOfHits).toBe(0);
});

test("Hitting the ship", () => {
  const newShip = new Ship(5);
  newShip.hit();
  expect(newShip.numOfHits).toBe(1);
});

test("Checking if the ship is sunk", () => {
  const newShip = new Ship(3);
  newShip.hit();
  newShip.hit();
  newShip.hit();
  expect(newShip.isSunk()).toBeTruthy();
});
