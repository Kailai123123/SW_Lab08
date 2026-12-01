// Validación del DNI.
const LETRAS = "TRWAGMYFPDXBNJZSQVHLCKE";

// 8 cifras y la letra de control correcta. La letra puede ir en mayúscula o en minúscula.
function isValidDni(dni) {
  if (typeof dni !== "string") return false;

  const limpio = dni.trim().toUpperCase();
  if (!/^\d{8}[A-Z]$/.test(limpio)) return false;

  const numero = Number(limpio.slice(0, 8));
  const letra = limpio[8];

  return LETRAS[numero % 23] === letra;
}

module.exports = isValidDni;
