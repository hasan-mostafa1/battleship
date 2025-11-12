import { Gameboard } from "../js/gameboard";
import { Ship } from "../js/ship";

test("Create new gameboard", () => {
  const newGameboard = new Gameboard();
  expect(newGameboard).toBeDefined();
});

test("Get the gameboard", () => {
  const newGameboard = new Gameboard();
  expect(newGameboard.gameboard).toEqual(
    Array.from({ length: 10 }, () => Array(10).fill(null)),
  );
});

test("Place a ship on the gameboard (happy path 1)", () => {
  const newGameboard = new Gameboard();
  const shipLength = 1;
  const xCoordinate = 0;
  const yCoordinate = 0;
  newGameboard.placeShip(xCoordinate, yCoordinate, shipLength);
  expect(typeof newGameboard.gameboard[xCoordinate][yCoordinate]).toEqual(
    "object",
  );
});

test("Place a ship on the gameboard (happy path 2)", () => {
  jest.spyOn(Math, "random").mockReturnValue(0.3);
  const newGameboard = new Gameboard();
  const shipLength = 2;
  const xCoordinate = 0;
  const yCoordinate = 9;
  newGameboard.placeShip(xCoordinate, yCoordinate, shipLength);
  expect(
    newGameboard.gameboard[xCoordinate][yCoordinate] instanceof Ship,
  ).toBeTruthy();
  expect(
    newGameboard.gameboard[xCoordinate + 1][yCoordinate] instanceof Ship,
  ).toBeTruthy();
});

test("Wrong coordinates", () => {
  const newGameboard = new Gameboard();
  const shipLength = 2;
  const xCoordinate = 0;
  const yCoordinate = 10;

  expect(() =>
    newGameboard.placeShip(xCoordinate, yCoordinate, shipLength),
  ).toThrow("Wrong coordinates!");
});

test("receive an attack", () => {
  const newGameboard = new Gameboard();
  const shipLength = 1;
  const xCoordinate = 0;
  const yCoordinate = 0;
  newGameboard.placeShip(xCoordinate, yCoordinate, shipLength);
  newGameboard.receiveAttack(0, 0);
  expect(newGameboard.gameboard[xCoordinate][yCoordinate].numOfHits).toBe(1);
  expect(newGameboard.gameboard[xCoordinate][yCoordinate].isSunk).toBeTruthy();
});

test("receive a missed attack", () => {
  const newGameboard = new Gameboard();
  const shipLength = 1;
  const xCoordinate = 0;
  const yCoordinate = 0;
  newGameboard.placeShip(xCoordinate, yCoordinate, shipLength);
  newGameboard.receiveAttack(0, 1);
  expect(newGameboard.missedShots.length).toBe(1);
});

test("check if all ships has sunk", () => {
  const newGameboard = new Gameboard();
  newGameboard.placeShip(0, 0, 1);
  newGameboard.placeShip(2, 9, 1);
  newGameboard.receiveAttack(0, 0);
  newGameboard.receiveAttack(2, 9);
  expect(newGameboard.allShipsSunk()).toBeTruthy();
});
