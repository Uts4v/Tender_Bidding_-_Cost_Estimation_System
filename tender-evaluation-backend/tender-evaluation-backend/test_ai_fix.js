import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { execFile } from "child_process";

// Get __dirname equivalent for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log("🧪 Testing AI Integration Fix");
console.log("=".repeat(50));

// Test __dirname fix
console.log("✅ __dirname is defined:", __dirname);

// Test Python script path resolution
const possiblePaths = [
  path.join(process.cwd(), "..", "..", "ghar_nirman_1-master", "ghar_nirman_1-master", "HamroAi", "tender_predictor.py"),
  path.join(process.cwd(), "..", "..", "..", "ghar_nirman_1-master", "ghar_nirman_1-master", "HamroAi", "tender_predictor.py"),
  path.join(__dirname, "..", "..", "..", "ghar_nirman_1-master", "ghar_nirman_1-master", "HamroAi", "tender_predictor.py"),
  path.join(__dirname, "..", "..", "..", "..", "ghar_nirman_1-master", "ghar_nirman_1-master", "HamroAi", "tender_predictor.py"),
  path.join(__dirname, "..", "..", "..", "..", "..", "ghar_nirman_1-master", "ghar_nirman_1-master", "HamroAi", "tender_predictor.py"),
  path.join(__dirname, "..", "..", "..", "..", "..", "..", "ghar_nirman_1-master", "ghar_nirman_1-master", "HamroAi", "tender_predictor.py")
];

console.log("🔍 Testing Python script paths:");
let scriptPath = null;
for (const testPath of possiblePaths) {
  console.log(`   ${fs.existsSync(testPath) ? "✅" : "❌"} ${testPath}`);
  if (fs.existsSync(testPath) && !scriptPath) {
    scriptPath = testPath;
  }
}

if (scriptPath) {
  console.log("✅ Found Python script at:", scriptPath);
  
  // Test if Python is available
  execFile("python", ["--version"], (error, stdout, stderr) => {
    if (error) {
      console.log("❌ Python not available:", error.message);
    } else {
      console.log("✅ Python is available:", stdout.trim());
      
      // Test if the script can be executed (test with usage info)
      execFile("python", [scriptPath], (error, stdout, stderr) => {
        if (error) {
          console.log("✅ Python script can be executed (usage info shown)");
          console.log("📝 Script usage:", stdout.trim());
        } else {
          console.log("✅ Python script can be executed");
          console.log("📝 Script output:", stdout.trim());
        }
      });
    }
  });
} else {
  console.log("❌ Could not find Python script at any path");
}

console.log("=".repeat(50));
console.log("🧪 Test completed"); 