const express = require("express");
const { getSV, addSV, updateSV, deleteSV ,getSVById} = require("../controllers/sinhvienController");

const router = express.Router();

router.get("/", getSV);
router.post("/", addSV);
router.put("/:id", updateSV);
router.delete("/:id", deleteSV);
router.get("/:id", getSVById);

module.exports = router;
