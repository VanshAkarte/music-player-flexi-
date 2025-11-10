import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import songRoutes from "./routes/songRoutes.js";
import Song from "./models/Song.js";

dotenv.config();
const app = express();

// connect database
await connectDB();

// middlewares
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// routes
app.use("/api/auth", authRoutes);
app.use("/api/songs", songRoutes);

// default route
app.get("/", (req, res) => {
  res.send("Music Player Backend Running ✅");
});

// seed songs ONCE
(async () => {
  const count = await Song.countDocuments();
  if (count == 0) {
    await Song.insertMany([
      {
        title: "Dreamscape",
        artist: "LoFi Lab",
        url: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav",
      },
      {
        title: "Night Drive",
        artist: "Synth City",
        url: "https://www2.cs.uic.edu/~i101/SoundFiles/ImperialMarch60.wav",
      }
    ]);

    console.log("✅ Sample songs added.");
  }
})();

app.listen(process.env.PORT, () =>
  console.log(`✅ Backend running at http://localhost:${process.env.PORT}`)
);
