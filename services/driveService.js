const { google } = require("googleapis");
const fs = require("fs");
const path = require("path");

// Google Drive Auth setup
const auth = new google.auth.GoogleAuth({
  keyFile: "../chibi-coin-credentals.json",
  scopes: ["https://www.googleapis.com/auth/drive"],
});

const driveService = google.drive({ version: "v3", auth });

// Function to ensure folders exist in the hierarchy
const ensureFolderExists = async (parentFolderId, folderName) => {
  const res = await driveService.files.list({
    q: `'${parentFolderId}' in parents and name='${folderName}' and mimeType='application/vnd.google-apps.folder' and trashed=false`,
    fields: "files(id, name)",
  });

  if (res.data.files.length > 0) {
    return res.data.files[0].id; // Return existing folder ID
  }

  // If it doesn't exist, create the folder
  const createRes = await driveService.files.create({
    resource: {
      name: folderName,
      mimeType: "application/vnd.google-apps.folder",
      parents: [parentFolderId],
    },
    fields: "id",
  });

  return createRes.data.id;
};

// Function to upload the image
const uploadImageToDrive = async (filePath, userID) => {
  try {
    // Ensure the base folder "chibi-coin" exists
    const rootFolderId = await ensureFolderExists("root", "chibi-coin");

    // Ensure the userID folder exists under "chibi-coin"
    const userFolderId = await ensureFolderExists(rootFolderId, userID);

    // Ensure the "profile pic" folder exists under userID
    const profilePicFolderId = await ensureFolderExists(
      userFolderId,
      "profile pic"
    );

    // Upload the image to the "profile pic" folder
    const fileMetadata = {
      name: path.basename(filePath),
      parents: [profilePicFolderId],
    };

    const media = {
      mimeType: "image/jpeg",
      body: fs.createReadStream(filePath),
    };

    const response = await driveService.files.create({
      resource: fileMetadata,
      media,
      fields: "id, webViewLink",
    });

    // Return the response from Google Drive
    return {
      driveFileId: response.data.id,
      link: response.data.webViewLink,
    };
  } catch (error) {
    console.error("Error uploading to Google Drive:", error);
    throw error;
  }
};

module.exports = { uploadImageToDrive };
