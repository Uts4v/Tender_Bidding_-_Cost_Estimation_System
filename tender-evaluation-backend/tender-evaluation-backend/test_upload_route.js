import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';
import path from 'path';

async function testUploadRoute() {
  try {
    console.log('🧪 Testing AI upload route...');
    
    // Use an existing PDF file from uploads directory
    const pdfPath = path.join('uploads', 'bid-doc-1754150614456-8234191.pdf');
    
    if (!fs.existsSync(pdfPath)) {
      console.error('❌ PDF file not found:', pdfPath);
      return;
    }
    
    console.log('📄 Using PDF file:', pdfPath);
    
    // Create form data
    const formData = new FormData();
    formData.append('pdf', fs.createReadStream(pdfPath));
    formData.append('tenderId', 'test-tender-id');
    formData.append('contractorId', 'test-contractor-id');
    
    // Make the request
    const response = await axios.post('http://localhost:5000/api/bids/upload', formData, {
      headers: {
        ...formData.getHeaders(),
      },
      timeout: 30000, // 30 second timeout
    });
    
    console.log('✅ Upload successful!');
    console.log('📊 Response:', JSON.stringify(response.data, null, 2));
    
  } catch (error) {
    console.error('❌ Upload failed:');
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
    } else {
      console.error('Error:', error.message);
    }
  }
}

testUploadRoute(); 