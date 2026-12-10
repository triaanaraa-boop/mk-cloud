const express = require("express");
const app = express();
app.get("/", (req, res) => res.send("tes hidup"));
app.listen(3001, () => console.log("tes jalan di 3001"));
