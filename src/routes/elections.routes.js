const express = require("express");
const router = express.Router();
const controller = require("../controllers/elections.controller");
const authMiddleware = require("../middleware/auth.middleware");

router.get("/candidates", controller.getCandidates);
router.post("/votes", authMiddleware, controller.postVote);
router.get("/results", controller.getResults);
router.delete("/votes", authMiddleware, controller.deleteVotes);

module.exports = router;
