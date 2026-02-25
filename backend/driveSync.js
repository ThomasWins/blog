import { google } from "googleapis";
import fs from "fs";
import Photo from "./models/Photo.js";

const SCOPES = ["https://www.googleapis.com/auth/drive"];
const CREDENTIALS_PATH = "./google-drive-credentials.json";

let drive;

async function authenticate() {
  try {
    const credentials = JSON.parse(
      fs.readFileSync(CREDENTIALS_PATH, "utf-8")
    );

    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: SCOPES,
    });

    drive = google.drive({ version: "v3", auth });
    console.log("Google Drive authenticated");
    return drive;
  } catch (error) {
    console.error("Failed to authenticate Google Drive:", error.message);
    return null;
  }
}

function getImageUrl(fileId) {
  return `https://drive.google.com/uc?export=view&id=${fileId}&confirm=t`;
}

async function makeFilePublic(fileId) {
  try {
    await drive.permissions.create({
      fileId: fileId,
      requestBody: {
        role: "reader",
        type: "anyone",
      },
    });
    console.log(`✓ File ${fileId} made public`);
  } catch (error) {
    if (error.message.includes("already exists")) {
      // Permission already exists, that's fine
      return;
    }
    console.error(`⚠ Could not make file public: ${error.message}`);
  }
}

export async function syncPhotosFromDrive(folderId) {
  if (!drive) {
    await authenticate();
  }

  if (!drive) {
    console.error("Google Drive not authenticated");
    return;
  }

  try {
    console.log("Starting sync from Google Drive folder...");

    const response = await drive.files.list({
      q: `'${folderId}' in parents and mimeType contains 'image/' and trashed = false`,
      fields: "files(id, name, mimeType, createdTime, webViewLink)",
      pageSize: 100,
    });

    const files = response.data.files || [];
    console.log(`Found ${files.length} images in Drive folder`);

    let added = 0;
    for (const file of files) {
      const existingPhoto = await Photo.findOne({ driveFileId: file.id });

      if (!existingPhoto) {
        // Make the file public so it can be viewed
        await makeFilePublic(file.id);

        const photo = new Photo({
          title: file.name.replace(/\.[^/.]+$/, ""), // Remove file extension
          description: `Synced from Google Drive`,
          imageUrl: getImageUrl(file.id),
          driveFileId: file.id,
          date: new Date(file.createdTime),
        });

        try {
          await photo.save();
          added++;
          console.log(`Added: ${file.name}`);
        } catch (error) {
          console.error(`Failed to save ${file.name}:`, error.message);
        }
      }
    }

    console.log(`Sync complete: ${added} new photos added`);
    return added;
  } catch (error) {
    console.error("Error syncing from Drive:", error.message);
  }
}

export async function syncPhotosScheduled(folderId, intervalMinutes = 30) {
  // Initial sync
  await syncPhotosFromDrive(folderId);

  // Schedule recurring syncs
  setInterval(() => {
    syncPhotosFromDrive(folderId);
  }, intervalMinutes * 60 * 1000);

  console.log(`Scheduled Drive sync every ${intervalMinutes} minutes`);
}

export async function getDrive() {
  if (!drive) {
    await authenticate();
  }
  return drive;
}

export { authenticate };
