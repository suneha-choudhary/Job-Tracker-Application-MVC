const express = require("express");
const router = express.Router();
const controller = require("../controllers/companyController");

router.post("/", controller.addCompany);
router.get("/", controller.getAllCompanies);
router.delete("/:id", controller.removeCompany);

module.exports = router;