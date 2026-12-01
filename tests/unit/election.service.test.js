// Tests del servicio (reglas 1-4 y 8), con el repositorio y el reloj simulados.
// Los casos están en la Tabla 6 del enunciado.
jest.mock("../../src/repositories/votes.repository");
jest.mock("../../src/utils/clock");

const repository = require("../../src/repositories/votes.repository");
const clock = require("../../src/utils/clock");
const service = require("../../src/services/election.service");

describe("Election service", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // clearAllMocks borra las llamadas, pero NO los mockReturnValue:
    // conviene dejar aquí el estado de partida de cada mock.
    repository.hasVoted.mockReturnValue(false);
    // Hora por defecto: colegios abiertos. Cambiadla en los tests que lo necesiten.
    clock.now.mockReturnValue(new Date("2026-12-06T12:00:00+01:00"));
  });

  test("DNI no válido", async () => {
    expect(() => service.vote({ dni: "00000000X", candidateId: "latxa" })).toThrow("Invalid DNI");
  });

  test("09:00 en punto", async () => {
    clock.now.mockReturnValue(new Date("2026-12-06T09:00:00+01:00"));
    expect(service.vote({ dni: "12345678Z", candidateId: "latxa" })).toEqual({ message: "Vote registered", candidateId: "latxa", });
    expect(repository.save).toHaveBeenCalledWith("12345678Z", "latxa");
  });

});
