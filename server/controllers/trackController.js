import { TrainingTrack } from '../models/TrainingTrack.js';

// GET /api/tracks  (public — powers the Training & Placement section)
export async function listTracks(req, res, next) {
  try {
    const tracks = await TrainingTrack.find({ active: true }).sort({ order: 1 });
    res.json(tracks);
  } catch (err) {
    next(err);
  }
}
