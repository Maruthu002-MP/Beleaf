const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const path = require('path');
const __dirname__ = path.resolve()
console.log(__dirname__)

const contactRoutes = require("./routes/contactRoutes");

const app = express();


app.use(cors());
app.use(express.json());


app.use("/api/contact", contactRoutes);

// ! Frontend React Application
if (process.env.NODE_ENV === "production") {
  const buildPath = path.join(__dirname__, "../frontend/build");

  app.use(express.static(buildPath));

  app.get(/.*/, (req, res) => {
    res.sendFile(path.join(buildPath, "index.html"));
  });
}



mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
