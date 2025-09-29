const express = require("express");
const { getHTDD,getHTDTByID, addHTDT,updateHTDT,deleteHTDT } = require("../controllers/hinhthucdaotaoController");

const router = express.Router();

// Dùng router, không phải app
router.get("/", getHTDD);
router.get("/:id", getHTDTByID);
router.post("/", addHTDT);
router.put("/:id", updateHTDT);
router.delete("/:id", deleteHTDT);

module.exports = router;
