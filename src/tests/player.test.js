import { Player } from "../js/player";

test("Create new player", () => {
  const newPlayer = new Player();
  expect(newPlayer).toBeDefined();
});
