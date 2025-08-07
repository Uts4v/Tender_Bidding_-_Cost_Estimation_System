const fs = require('fs');
const path = require('path');
const FormData = require('form-data');
const axios = require('axios');

async function testAIIntegration() {
  try {
    console.log('🧪 Testing AI Integration...');
    
    // Create a simple test PDF (or use an existing one)
    const testPdfPath = path.join(__dirname, 'test_sample.pdf');
    
    // Check if test PDF exists, if not create a simple one
    if (!fs.existsSync(testPdfPath)) {
      console.log('📄 Creating test PDF...');
      // Create a simple text file that looks like a PDF for testing
      const testContent = `
        Contractor Name: Test Construction Co.
        License Category: A
        Project Duration: 18
        Warranty Period: 36
        Client Rating: 4
        Project Success Rate: 95.5
        Rejection History: 1
        Safety Certification: Yes
        Bid Amount: $250,000
      `;
      fs.writeFileSync(testPdfPath, testContent);
    }
    
    // Create form data
    const form = new FormData();
    form.append('pdf', fs.createReadStream(testPdfPath));
    
    console.log('📤 Uploading test PDF...');
    
    // Make the upload request
    const response = await axios.post('http://localhost:5000/api/tenders/upload', form, {
      headers: {
        ...form.getHeaders(),
      },
      timeout: 60000, // 60 second timeout
    });
    
    console.log('✅ Upload successful!');
    console.log('📊 Response:', JSON.stringify(response.data, null, 2));
    
    // Test the extracted data
    if (response.data.extractedData) {
      console.log('🎯 Extracted Data:');
      console.log('  - Contract Name:', response.data.extractedData.contract_name);
      console.log('  - License Category:', response.data.extractedData.license_category);
      console.log('  - Project Duration:', response.data.extractedData.project_duration);
      console.log('  - Warranty Period:', response.data.extractedData.warranty_period);
      console.log('  - Client Rating:', response.data.extractedData.client_rating);
      console.log('  - Project Success Rate:', response.data.extractedData.project_success_rate);
      console.log('  - Rejection History:', response.data.extractedData.rejection_history);
      console.log('  - Safety Certification:', response.data.extractedData.safety_certification);
      console.log('  - Bid Amount:', response.data.extractedData.bid_amount);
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

// Run the test
testAIIntegration(); 