// Tests de integración: la petición atraviesa todas las capas. Aquí no hay mocks.
// Los casos están en la Tabla 7 del enunciado.
const request = require("supertest");
const app = require("../../src/app");
const repository = require("../../src/repositories/votes.repository");
const clock = require("../../src/utils/clock");

describe("Elections API", () => {
  beforeEach(() => {
    repository.reset();
    clock.setFixedNow("2026-12-06T12:00:00+01:00");
  });

  afterAll(() => clock.setFixedNow(null));

  test.todo("escribid aquí vuestros tests");
});
