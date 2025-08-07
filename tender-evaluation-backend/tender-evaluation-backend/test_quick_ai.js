import fs from 'fs';
import path from 'path';
import FormData from 'form-data';
import axios from 'axios';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function testQuickAI() {
  try {
    console.log('🧪 Quick AI Integration Test...');
    
    // Use an existing PDF file for testing
    const testFilePath = path.join(__dirname, 'uploads', 'tender-1752636856223-948942894.pdf');
    
    if (!fs.existsSync(testFilePath)) {
      console.error('❌ Test PDF file not found:', testFilePath);
      return;
    }
    
    console.log('📄 Using test PDF:', testFilePath);
    
    // Create form data
    const form = new FormData();
    form.append('pdf', fs.createReadStream(testFilePath));
    
    console.log('📤 Uploading test PDF...');
    
    const response = await axios.post('http://localhost:5000/api/tenders/upload', form, {
      headers: {
        ...form.getHeaders(),
      },
                   timeout: 150000, // 150 second timeout for full page processing
    });
    
    console.log('✅ Upload successful!');
    console.log('📊 Status:', response.status);
    
    if (response.data.extractedData) {
      console.log('🎯 Extracted Data:');
      Object.entries(response.data.extractedData).forEach(([key, value]) => {
        console.log(`  - ${key}: ${value}`);
      });
    }
    
    console.log('\n📊 Mapped Data (for database):');
    if (response.data.mappedData) {
      Object.entries(response.data.mappedData).forEach(([key, value]) => {
        if (key !== 'documentsPath' && key !== 'originalFilename' && key !== 'extractedText' && key !== 'status' && key !== 'bids' && key !== 'lastUpdated') {
          console.log(`  - ${key}: ${value}`);
        }
      });
    }
    

    
    console.log('\n💾 Database Save Status:');
    if (response.data.tender && response.data.tender._id) {
      console.log(`  ✅ Tender saved to database with ID: ${response.data.tender._id}`);
      console.log(`  📁 File path: ${response.data.tender.documentsPath}`);
      console.log(`  📄 Original filename: ${response.data.tender.originalFilename}`);
    } else {
      console.log('  ❌ Tender not saved to database');
    }
    
    if (response.data.aiAnalysis) {
      console.log('🤖 AI Analysis completed successfully!');
    }
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.response) {
      console.error('📋 Response data:', error.response.data);
      console.error('📊 Status:', error.response.status);
    }
  }
}

testQuickAI(); 