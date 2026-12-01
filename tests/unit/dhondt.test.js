// Tests unitarios de filterByThreshold y allocateSeats (reglas 6 y 7).
// Los casos están en la Tabla 5 del enunciado. Son funciones puras: no necesitan mocks.
const { filterByThreshold, allocateSeats } = require("../../src/utils/dhondt");

describe("D'Hondt", () => {

  test("Partido bajo el umbral", () => {
    expect(filterByThreshold({ chatgpt: 98, latxa: 2 }, 0, 3)).toEqual(["chatgpt"]);
  });

  test("Exactamente el 3 %", () => {
    expect(filterByThreshold({ chatgpt: 97, latxa: 3 }, 0, 3)).toEqual(["chatgpt", "latxa"]);
  });

  test("Los votos en blanco cuentan como válidos", () => {
    expect(filterByThreshold({ chatgpt: 60, latxa: 3 }, 38, 3)).toEqual(["chatgpt"]);
  });

  test("Elección sin ningún voto", () => {
    expect(filterByThreshold({}, 0, 3)).toEqual([]);
    expect(allocateSeats({}, 0, 7, 3)).toEqual({});
  });

  test("Empate de cociente", () => {
    expect(allocateSeats({chatgpt: 100, latxa: 50}, 0, 3, 3)).toEqual({chatgpt: 2, latxa: 1});
  });

  test("Empate de votos", () => {
    expect(allocateSeats({ gemini: 10, claude: 10 }, 0, 1, 3)).toEqual({gemini: 0, claude: 1});
  });

  test("Reparto de los 7 escaños", () => {
    expect(allocateSeats({ chatgpt: 40, claude: 25, deepseek: 20, gemini: 10, latxa: 5 }, 0, 7, 3)).toEqual({chatgpt: 4, claude: 2, deepseek: 1, gemini: 0, latxa: 0});
  });

});
