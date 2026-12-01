// Reloj de la aplicación.
//
// Todo el código pide la hora aquí, nunca con `new Date()` directamente.
// Así, en los tests se puede decidir qué hora es:
//   - tests unitarios y de servicio: jest.mock("../../src/utils/clock")
//   - tests de integración: clock.setFixedNow("2026-12-06T12:00:00+01:00")
let fixedNow = null;

// Devuelve la hora actual (o la fijada con setFixedNow).
function now() {
  return fixedNow ? new Date(fixedNow) : new Date();
}

// Fija la hora. Con null se vuelve a la hora real del sistema.
function setFixedNow(iso) {
  fixedNow = iso;
}

module.exports = { now, setFixedNow };
