const express = require("express");
const router = express.Router();
const { getUsers,addUsers,deleteUsers, updateTRANGTHAI} = require("../controllers/taikhoanController");

router.get("/", getUsers); // Lấy danh sách tài khoản
router.post("/", addUsers);
router.delete("/:username", deleteUsers);
router.put("/updateTRANGTHAI/:username", updateTRANGTHAI);
module.exports = router;
