const repository = require("../repositories/votes.repository");
const clock = require("../utils/clock");
const isValidDni = require("../utils/dni.validator");
const { allocateSeats } = require("../utils/dhondt");
const CANDIDATES = require("../data/candidates");

const INICIO = new Date("2026-12-06T09:00:00+01:00");
const FIN = new Date("2026-12-06T20:00:00+01:00");
const ESCANOS = 7;
const UMBRAL = 3;

// Error con el código HTTP que le corresponde.
function error(status, message) {
  const e = new Error(message);
  e.status = status;
  return e;
}

function votacionAbierta(ahora) {
  return ahora >= INICIO && ahora < FIN;
}

function esCandidatoConocido(candidateId) {
  return candidateId === "" || CANDIDATES.some((c) => c.id === candidateId);
}

function getCandidates() {
  return CANDIDATES;
}

// Registra un voto.
function vote({ dni, candidateId }) {
  if (!isValidDni(dni)) {
    throw error(400, "Invalid DNI");
  }

  if (!votacionAbierta(clock.now())) {
    throw error(403, "Voting is closed");
  }

  if (!esCandidatoConocido(candidateId)) {
    throw error(400, "Unknown candidate");
  }

  const censado = dni.trim().toUpperCase();
  if (repository.hasVoted(censado)) {
    throw error(409, "Already voted");
  }

  repository.save(censado, candidateId);
  return { message: "Vote registered", candidateId };
}

// Resultados: solo a partir de las 20:00.
function getResults() {
  if (clock.now() < FIN) {
    throw error(403, "Results not available yet");
  }

  const { votesByCandidate, blankVotes } = repository.tally();
  const deCandidatos = Object.values(votesByCandidate).reduce((a, b) => a + b, 0);
  const validVotes = deCandidatos + blankVotes;
  const escanos = allocateSeats(votesByCandidate, blankVotes, ESCANOS, UMBRAL);

  const candidates = CANDIDATES.map((c) => {
    const votes = votesByCandidate[c.id] || 0;
    return {
      id: c.id,
      name: c.name,
      votes,
      percentage: validVotes === 0 ? 0 : Number(((votes * 100) / validVotes).toFixed(2)),
      seats: escanos[c.id] || 0,
    };
  }).sort((a, b) => b.votes - a.votes);

  return { validVotes, blankVotes, seats: ESCANOS, candidates };
}

// Vacía el censo y la urna (entorno de pruebas).
function clear() {
  repository.reset();
}

module.exports = { getCandidates, vote, getResults, clear };
