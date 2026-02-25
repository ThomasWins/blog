import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import Photo from "./models/Photo.js";
import { syncPhotosFromDrive, syncPhotosScheduled, getDrive } from "./driveSync.js";

const app = express();
app.use(cors());
app.use(express.json());

// Replace with your Google Drive folder ID
const GOOGLE_DRIVE_FOLDER_ID = process.env.GOOGLE_DRIVE_FOLDER_ID || "";

mongoose.connect("mongodb://mongo:27017/blogdb")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

// Start scheduled syncing if folder ID is set
if (GOOGLE_DRIVE_FOLDER_ID) {
  syncPhotosScheduled(GOOGLE_DRIVE_FOLDER_ID, 30); // Sync every 30 minutes
} else {
  console.warn("⚠ GOOGLE_DRIVE_FOLDER_ID not set - Google Drive sync disabled");
}

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Get all photos
app.get("/api/photos", async (req, res) => {
  try {
    const photos = await Photo.find().sort({ date: -1 });
    
    // Transform imageUrl for Drive photos
    const transformedPhotos = photos.map(photo => {
      const photoObj = photo.toObject();
      if (photo.driveFileId) {
        photoObj.imageUrl = `/api/photos/${photo._id}/image`;
      }
      return photoObj;
    });
    
    res.json(transformedPhotos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Proxy image from Google Drive
app.get("/api/photos/:id/image", async (req, res) => {
  try {
    const photo = await Photo.findById(req.params.id);
    if (!photo || !photo.driveFileId) {
      return res.status(404).json({ error: "Photo not found" });
    }

    const drive = await getDrive();
    if (!drive) {
      return res.status(500).json({ error: "Drive not authenticated" });
    }

    // Get the file from Google Drive
    const file = await drive.files.get({
      fileId: photo.driveFileId,
      alt: "media",
    }, { responseType: "stream" });

    // Set proper headers for image
    res.setHeader("Content-Type", "image/jpeg");
    res.setHeader("Cache-Control", "public, max-age=3600");
    
    // Stream the image to the client
    file.data.pipe(res);
  } catch (error) {
    console.error("Error fetching image:", error.message);
    res.status(500).json({ error: "Failed to fetch image" });
  }
});

// Create a new photo (manual upload)
app.post("/api/photos", async (req, res) => {
  try {
    const { title, description, imageUrl, date } = req.body;
    const photo = new Photo({ title, description, imageUrl, date });
    await photo.save();
    res.status(201).json(photo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Manual trigger for Drive sync
app.post("/api/sync-drive", async (req, res) => {
  if (!GOOGLE_DRIVE_FOLDER_ID) {
    return res.status(400).json({ error: "GOOGLE_DRIVE_FOLDER_ID not configured" });
  }
  
  try {
    const added = await syncPhotosFromDrive(GOOGLE_DRIVE_FOLDER_ID);
    res.json({ message: "Sync complete", added });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(5000, () => console.log("Backend running on port 5000"));
