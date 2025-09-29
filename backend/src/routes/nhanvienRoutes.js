 const express = require("express");
 const { getNV, getNVById, addNV, updateNV, deleteNV  } = require("../controllers/nhanvienController");

 const router = express.Router();

 // Dùng router, không phải app
 router.get("/", getNV);
 router.get("/:id", getNVById);
 router.post("/", addNV);
 router.put("/:id", updateNV);
 router.delete("/:id", deleteNV);

  module.exports = router;
