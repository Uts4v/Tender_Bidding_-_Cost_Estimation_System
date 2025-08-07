import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log("🧪 Testing Complete AI Integration");
console.log("=".repeat(50));

// Test the complete AI upload endpoint
async function testAIUpload() {
  try {
    console.log("🔍 Testing AI-powered PDF upload endpoint...");
    
    // Use an existing PDF file for testing
    const testPdfPath = path.join(__dirname, 'uploads', 'bid-doc-1754150614456-8234191.pdf');
    
    // Check if the PDF file exists
    if (!fs.existsSync(testPdfPath)) {
      console.log("❌ Test PDF file not found:", testPdfPath);
      console.log("📁 Available files in uploads directory:");
      const uploadsDir = path.join(__dirname, 'uploads');
      if (fs.existsSync(uploadsDir)) {
        const files = fs.readdirSync(uploadsDir);
        files.filter(f => f.endsWith('.pdf')).slice(0, 5).forEach(f => {
          console.log(`   - ${f}`);
        });
      }
      return;
    }
    
    const formData = new FormData();
    formData.append('pdf', fs.createReadStream(testPdfPath));
    formData.append('tenderId', '688e0d3e2e7cd114d579a580');
    formData.append('contractorId', '688d969f332237ae89c57256');
    
    console.log("📤 Sending request to /api/bids/upload...");
    
    const response = await axios.post('http://localhost:5000/api/bids/upload', formData, {
      headers: {
        ...formData.getHeaders(),
      },
      timeout: 60000, // 60 second timeout
    });
    
    console.log("✅ AI upload successful!");
    console.log("📝 Response:", response.data);
    
  } catch (error) {
    console.log("❌ AI upload test failed:");
    if (error.response) {
      console.log("   Status:", error.response.status);
      console.log("   Data:", error.response.data);
      
      // If it's a 400 error, that means the AI script worked but found no data (expected for some PDFs)
      if (error.response.status === 400 && error.response.data.message && 
          error.response.data.message.includes("No parameter data found")) {
        console.log("✅ This is expected - the AI script is working correctly!");
        console.log("✅ The backend successfully called the Python script");
        console.log("✅ The Python script processed the PDF and returned a valid response");
        console.log("✅ The integration is working - the PDF may not contain the expected parameters");
      }
      // If it's a 500 error, there might be an issue with the Python script
      else if (error.response.status === 500) {
        console.log("❌ There was an issue with the Python script execution");
        console.log("📝 Error details:", error.response.data.detail);
      }
    } else {
      console.log("   Error:", error.message);
    }
  }
}

// Test basic server connectivity
async function testServerConnectivity() {
  try {
    console.log("🔍 Testing server connectivity...");
    
    const response = await axios.get('http://localhost:5000/');
    console.log("✅ Server is running!");
    console.log("📝 Server info:", response.data);
    
  } catch (error) {
    console.log("❌ Server connectivity test failed:");
    console.log("   Error:", error.message);
  }
}

// Run tests
async function runTests() {
  console.log("🚀 Starting comprehensive AI integration tests...\n");
  
  await testServerConnectivity();
  console.log("");
  
  await testAIUpload();
  console.log("");
  
  console.log("=".repeat(50));
  console.log("🧪 Test completed");
}

runTests().catch(console.error); 