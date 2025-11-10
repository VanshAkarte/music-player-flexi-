import Song from "../models/Song.js";

export const getSongs = async (req, res) => {
  const songs = await Song.find();
  res.json(songs);
};
