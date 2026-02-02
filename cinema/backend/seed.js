const mongoose = require("mongoose");
const Movie = require("./models/movie");
const Show = require("./models/show");

const MONGO = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/movieDB";

async function seed() {
  await mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log("Connected to MongoDB for seeding");

  await Movie.deleteMany({});
  await Show.deleteMany({});

  const m1 = await Movie.create({ title: "The First Movie", description: "An epic tale", duration: 120, genre: "Drama", language: "English" });
  const m2 = await Movie.create({ title: "Comedy Night", description: "Laughs all around", duration: 90, genre: "Comedy", language: "English" });

  await Show.create({ movieId: m1._id, theatre: "Grand Cinema", time: "2026-01-25T18:00:00Z", price: 10, bookedSeats: [] });
  await Show.create({ movieId: m1._id, theatre: "Grand Cinema", time: "2026-01-25T21:00:00Z", price: 12, bookedSeats: [] });
  await Show.create({ movieId: m2._id, theatre: "Downtown Theatre", time: "2026-01-26T19:30:00Z", price: 8, bookedSeats: [] });

  console.log("Seed data created");
  mongoose.disconnect();
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
