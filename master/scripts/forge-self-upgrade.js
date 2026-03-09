import { execSync } from "child_process";
import fs from "fs";

function rebuildAPK() {
  try {
    console.log("⚒️ Starting ForgeOS self-upgrade...");
    execSync("npm install", {stdio:"inherit"});
    execSync("npm run build", {stdio:"inherit"});
    execSync("npx cap sync android", {stdio:"inherit"});
    execSync("cd forge-core/ui/android && ./gradlew assembleDebug", {stdio:"inherit"});
    console.log("✅ Rebuild complete.");
  } catch (err) {
    console.error("❌ ForgeOS self-upgrade failed:", err);
  }
}

function applyPatch() {
  const patchFile = "/sdcard/ForgePatches/update.json";
  if (fs.existsSync(patchFile)) {
    console.log("📦 Applying local patch...");
    const data = JSON.parse(fs.readFileSync(patchFile,"utf8"));
    for (const [file,content] of Object.entries(data.files)) {
      fs.writeFileSync(`./forge-core/ui/src/${file}`,content);
    }
    console.log("✅ Patch applied.");
    rebuildAPK();
  } else {
    console.log("ℹ️ No patch found.");
  }
}

applyPatch();
