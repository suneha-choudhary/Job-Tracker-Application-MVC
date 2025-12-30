const express = require("express");
const router = express.Router();
const controller = require("../controllers/applicationController");

router.post("/", controller.addApplication);
router.get("/", controller.getAllApplications);
router.put("/:id", controller.updateStatus);
router.delete("/:id", controller.deleteApplication);

module.exports = router;