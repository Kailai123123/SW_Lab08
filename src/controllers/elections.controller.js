const service = require("../services/election.service");

// Responde con el código y el mensaje que trae el error del servicio.
function fallo(res, err) {
  res.status(err.status || 500).json({ error: err.message });
}

function getCandidates(req, res) {
  res.status(200).json(service.getCandidates());
}

function postVote(req, res) {
  try {
    const resultado = service.vote({
      dni: req.body.dni,
      candidateId: req.body.candidateId,
    });
    res.status(200).json(resultado);
  } catch (err) {
    fallo(res, err);
  }
}

function getResults(req, res) {
  try {
    res.status(200).json(service.getResults());
  } catch (err) {
    fallo(res, err);
  }
}

function deleteVotes(req, res) {
  service.clear();
  res.status(204).send();
}

module.exports = { getCandidates, postVote, getResults, deleteVotes };
