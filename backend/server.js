const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors({
 origin: ["http://localhost:5173", "https://blogspace-mauve.vercel.app"],
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

app.use("/api/auth", require("./routes/authroutes"));
app.use("/api/blogs", require("./routes/blogroutes"));
app.use("/api/categories", require("./routes/categoryroutes"));
app.use("/api/comments", require("./routes/commentroutes"));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const PORT = process.env.PORT || 3006;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
const errorHandler = require("./middleware/errormiddleware");
app.use(errorHandler);