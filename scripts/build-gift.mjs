import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const giftId = process.argv[2] || "";
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function fail(message) {
  console.error(`Gift build failed: ${message}`);
  process.exit(1);
}

function safeFile(base, relativePath, label) {
  if (typeof relativePath !== "string" || !relativePath.trim()) {
    fail(`${label} must be a non-empty relative path.`);
  }
  if (path.isAbsolute(relativePath)) fail(`${label} must not be an absolute path.`);
  const basePath = path.resolve(base);
  const resolved = path.resolve(basePath, relativePath);
  if (!resolved.startsWith(basePath + path.sep)) fail(`${label} escapes its gift folder.`);
  return resolved;
}

async function requireFile(filePath, label) {
  try {
    const stat = await fs.stat(filePath);
    if (!stat.isFile()) fail(`${label} is not a file: ${filePath}`);
  } catch {
    fail(`Missing ${label}: ${filePath}`);
  }
}

if (!slugPattern.test(giftId)) {
  fail("Pass a valid gift ID (lowercase letters, numbers, and hyphens).");
}

const giftRoot = path.join(root, "gifts", giftId);
const configPath = path.join(giftRoot, "config.json");
let config;
try {
  const raw = (await fs.readFile(configPath, "utf8")).replace(/^\uFEFF/, "");
  config = JSON.parse(raw);
} catch (error) {
  fail(`Could not read gifts/${giftId}/config.json: ${error.message}`);
}

if (config.id !== giftId) fail("config.id must match the gift folder name.");
if (config.enabled !== true) fail("This gift is disabled; set enabled to true after adding its content.");
if (!config.deployment?.repository || !config.deployment?.repository.includes("/")) {
  fail("deployment.repository must be in owner/repository format.");
}
if (!config.recipient?.name || !config.recipient?.arabicName) {
  fail("recipient.name and recipient.arabicName are required.");
}
if (!["male", "female"].includes(config.recipient.gender)) {
  fail("recipient.gender must be male or female.");
}
if (!/^\d{4}-\d{2}-\d{2}$/.test(config.friendshipStartDate || "")) {
  fail("friendshipStartDate must use YYYY-MM-DD.");
}
if (!Array.isArray(config.media?.photos) || config.media.photos.length === 0) {
  fail("media.photos must contain at least one image.");
}
const photoRoot = path.join(giftRoot, "photos");
const videoRoot = path.join(giftRoot, "videos");
const musicRoot = path.join(giftRoot, "music");
const photos = config.media.photos;
const videos = config.media.videos || [];
const videoCallMemories = config.media.videoCallMemories || [];
const music = config.media.music || {};

for (const file of photos) {
  await requireFile(safeFile(photoRoot, file, "photo path"), "photo");
}
for (const file of videos) {
  await requireFile(safeFile(videoRoot, file, "video path"), "video");
}
for (const file of videoCallMemories) {
  await requireFile(safeFile(photoRoot, file, "video-call photo path"), "video-call photo");
}
if (config.media.heroPhoto && !photos.includes(config.media.heroPhoto)) {
  fail("media.heroPhoto must be empty or match an entry in media.photos.");
}
if (music.audioFile) {
  await requireFile(safeFile(musicRoot, music.audioFile, "music path"), "music file");
}

const dist = path.join(root, "dist");
await fs.rm(dist, { recursive: true, force: true });
await fs.mkdir(path.join(dist, "js"), { recursive: true });
await fs.mkdir(path.join(dist, "assets", "photos"), { recursive: true });
await fs.mkdir(path.join(dist, "assets", "videos"), { recursive: true });
await fs.mkdir(path.join(dist, "assets", "music"), { recursive: true });

const sharedFiles = [
  "index.html", "styles.css", "script.js", "localization.js",
  "js/music.js", "js/navigation.js", "js/personalization.js",
  "assets/favicon.svg",
];
for (const relative of sharedFiles) {
  const source = path.join(root, relative);
  await requireFile(source, "shared template file");
  const destination = path.join(dist, relative);
  await fs.mkdir(path.dirname(destination), { recursive: true });
  await fs.copyFile(source, destination);
}

for (const file of photos) {
  await fs.copyFile(safeFile(photoRoot, file, "photo path"), path.join(dist, "assets", "photos", path.basename(file)));
}
for (const file of videos) {
  await fs.copyFile(safeFile(videoRoot, file, "video path"), path.join(dist, "assets", "videos", path.basename(file)));
}
for (const file of videoCallMemories) {
  await fs.copyFile(safeFile(photoRoot, file, "video-call photo path"), path.join(dist, "assets", "photos", path.basename(file)));
}

let audioSrc = "";
if (music.audioFile) {
  const audioName = path.basename(music.audioFile);
  await fs.copyFile(safeFile(musicRoot, music.audioFile, "music path"), path.join(dist, "assets", "music", audioName));
  audioSrc = `assets/music/${audioName}`;
}
const runtimeConfig = {
  id: config.id,
  recipient: config.recipient,
  friendshipStartDate: config.friendshipStartDate,
  media: {
    photoDirectory: "assets/photos/",
    heroPhoto: config.media.heroPhoto || "",
    music: {
      audioSrc,
      youtubeVideoId: music.youtubeVideoId || "",
    },
    videos: videos.map(file => path.basename(file)),
    videoCallMemories: videoCallMemories.map(file => path.basename(file)),
  },
  messages: config.messages || {},
  content: config.content || {},
};

await fs.writeFile(
  path.join(dist, "js", "config.js"),
  `window.GIFT_CONFIG = ${JSON.stringify(runtimeConfig, null, 2)};\n`,
  "utf8",
);
await fs.writeFile(path.join(dist, "photos.json"), JSON.stringify(photos.map(file => path.basename(file)), null, 2) + "\n", "utf8");

console.log(`Built gift "${giftId}" successfully.`);
console.log(`Recipient: ${config.recipient.name} / ${config.recipient.arabicName}`);
console.log(`Photos: ${photos.length} | Videos: ${videos.length} | Local music: ${audioSrc ? "yes" : "no"}`);
console.log(`Output: ${dist}`);
