const express = require("express");
const router = express.Router();
const { createComment} = require('../controllers/commentControllers');

router.post("/", createComment);

module.exports = router;
