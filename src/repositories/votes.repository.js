// Censo y urna, en memoria.
let censo = [];   // DNI de quienes ya han votado
let urna = [];    // candidateId de cada voto ("" es voto en blanco)

// ¿Ha votado ya este DNI?
function hasVoted(dni) {
  return censo.includes(dni);
}

// Anota el voto: el DNI en el censo y la papeleta en la urna.
function save(dni, candidateId) {
  censo.push(dni);
  urna.push(candidateId);
  return { dni, candidateId };
}

// Recuento: votos por partido y votos en blanco.
function tally() {
  const votesByCandidate = {};
  let blankVotes = 0;

  for (const candidateId of urna) {
    if (candidateId === "") {
      blankVotes++;
    } else {
      votesByCandidate[candidateId] = (votesByCandidate[candidateId] || 0) + 1;
    }
  }

  return { votesByCandidate, blankVotes };
}

// Vacía el censo y la urna.
function reset() {
  censo = [];
  urna = [];
}

module.exports = { hasVoted, save, tally, reset };
