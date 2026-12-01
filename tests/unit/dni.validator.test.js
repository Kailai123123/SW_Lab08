// Tests unitarios de isValidDni (regla 1).
// Los casos están en la Tabla 4 del enunciado. Es una función pura: misma entrada, mismo resultado. No necesita mocks.
const isValidDni = require("../../src/utils/dni.validator");

describe("isValidDni", () => {
  
  test("valid DNI returns true", () => {
    expect(isValidDni("12345678Z")).toBe(true);
    expect(isValidDni("87654321X")).toBe(true);
    expect(isValidDni("00000000T")).toBe(true);
  });

  test("valid DNI letra minuscula returns true", () => {
    expect(isValidDni("12345678z")).toBe(true);
  });

  test("Letra de control incorrecta", () => {
    expect(isValidDni("12345678A")).toBe(false);
  });

  test("Longitud incorrecta", () => {
    expect(isValidDni("1234567Z")).toBe(false);
    expect(isValidDni("123456789X")).toBe(false);
  });

  test("No es una cadena de caracteres", () => {
    expect(isValidDni("12345678")).toBe(false);
    expect(isValidDni(null)).toBe(false);
    expect(isValidDni(undefined)).toBe(false);
  });

});

