// Reparto de escaños por la ley D'Hondt.

// Votos válidos = votos a partidos + votos en blanco.
function countValidVotes(votesByCandidate, blankVotes) {
  const deCandidatos = Object.values(votesByCandidate).reduce((a, b) => a + b, 0);
  return deCandidatos + blankVotes;
}

// Ids de los partidos que llegan al umbral (porcentaje sobre los votos válidos).
function filterByThreshold(votesByCandidate, blankVotes, threshold) {
  const validos = countValidVotes(votesByCandidate, blankVotes);
  if (validos === 0) return [];

  return Object.keys(votesByCandidate).filter((id) => {
    const porcentaje = (votesByCandidate[id] * 100) / validos;
    return porcentaje > threshold;
  });
}

// Desempate: más votos; si empatan, el id primero por orden alfabético.
function mejorQue(id, rival, votesByCandidate) {
  if (rival === null) return true;
  if (votesByCandidate[id] !== votesByCandidate[rival]) {
    return votesByCandidate[id] > votesByCandidate[rival];
  }
  return id < rival;
}

// Reparte los escaños entre los partidos que superan el umbral.
function allocateSeats(votesByCandidate, blankVotes, seats, threshold) {
  const admitidos = filterByThreshold(votesByCandidate, blankVotes, threshold);

  const reparto = {};
  admitidos.forEach((id) => {
    reparto[id] = 0;
  });

  for (let i = 0; i < seats; i++) {
    let elegido = null;
    let mejorCociente = -1;

    for (const id of admitidos) {
      const cociente = votesByCandidate[id] / (reparto[id] + 1);
      if (cociente > mejorCociente) {
        elegido = id;
        mejorCociente = cociente;
      } else if (cociente === mejorCociente && mejorQue(id, elegido, votesByCandidate)) {
        elegido = id;
      }
    }

    if (elegido === null) break;
    reparto[elegido]++;
  }

  return reparto;
}

module.exports = { filterByThreshold, allocateSeats };
