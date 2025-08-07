import path from 'path';
import fs from 'fs';
import { execFile } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function debugAI() {
  try {
    console.log('🔍 Debugging AI Integration...');
    
    // Test script path
    const scriptPath = path.join(process.cwd(), "..", "..", "ghar_nirman_1-master", "ghar_nirman_1-master", "HamroAi", "run_tender_predictor.py");
    console.log('📁 Script path:', scriptPath);
    console.log('📁 Script exists:', fs.existsSync(scriptPath));
    
    // Test PDF path
    const pdfPath = path.join(process.cwd(), 'uploads', 'tender-1752636856223-948942894.pdf');
    console.log('📄 PDF path:', pdfPath);
    console.log('📄 PDF exists:', fs.existsSync(pdfPath));
    
    if (!fs.existsSync(scriptPath)) {
      console.error('❌ Script not found!');
      return;
    }
    
    if (!fs.existsSync(pdfPath)) {
      console.error('❌ PDF not found!');
      return;
    }
    
    console.log('🚀 Running AI analysis...');
    
    const result = await new Promise((resolve, reject) => {
      const child = execFile("python", [scriptPath, "analyze", pdfPath], (error, stdout, stderr) => {
        if (error) {
          console.error("❌ Error running AI analysis:", error);
          reject(error);
        } else {
          console.log("✅ AI analysis completed");
          console.log("📤 stdout length:", stdout.length);
          console.log("📤 stdout preview:", stdout.substring(0, 200));
          if (stderr) {
            console.log("⚠️ stderr:", stderr);
          }
          resolve(stdout);
        }
      });
      
      setTimeout(() => {
        child.kill();
        reject(new Error("Timeout"));
      }, 30000);
    });
    
    console.log('🎯 Final result:', result);
    
  } catch (error) {
    console.error('❌ Debug failed:', error);
  }
}

debugAI(); 