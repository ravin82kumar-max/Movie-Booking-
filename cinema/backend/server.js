const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// API routes
app.use("/api/movies", require("./routes/movies"));
app.use("/api/shows", require("./routes/shows"));
app.use("/api/bookings", require("./routes/bookings"));

// Serve static frontend in production (optional)
if (process.env.NODE_ENV === "production") {
	app.use(express.static(path.join(__dirname, "..", "build")));
	app.get("/*", (req, res) => {
		res.sendFile(path.join(__dirname, "..", "build", "index.html"));
	});
}

const MONGO = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/movieDB";
mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true })
	.then(() => console.log("MongoDB connected"))
	.catch(err => console.error("MongoDB connection error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
