// Debug script to check Appwrite authentication and database setup
// Run this in the browser console to debug authorization issues

(async function debugAuth() {
  console.log('🔍 Starting Appwrite Authentication Debug...');
  
  try {
    // Check if Appwrite is available
    if (typeof window === 'undefined') {
      console.log('❌ This script must be run in a browser environment');
      return;
    }
    
    // Import Appwrite (adjust path based on your setup)
    const { Client, Account, Databases } = await import('https://cdn.jsdelivr.net/npm/appwrite@13.0.0/dist/esm/sdk.js');
    
    // Initialize Appwrite client
    const client = new Client()
      .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT || 'https://cloud.appwrite.io/v1')
      .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID || '69f7627a0008ee7f5cf2');
    
    const account = new Account(client);
    const databases = new Databases(client);
    
    console.log('✅ Appwrite client initialized');
    console.log('📍 Endpoint:', client.config.endpoint);
    console.log('🆔 Project ID:', client.config.project);
    
    // Check current user session
    try {
      const user = await account.get();
      console.log('✅ User authenticated:', {
        id: user.$id,
        email: user.email,
        name: user.name,
        emailVerified: user.emailVerification
      });
      
      // Test database access
      const DATABASE_ID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID || 'smart-design-vault';
      const SERVICES_COLLECTION_ID = process.env.NEXT_PUBLIC_APPWRITE_SERVICES_COLLECTION_ID || 'services';
      
      console.log('🔍 Testing database access...');
      console.log('📁 Database:', DATABASE_ID);
      console.log('📄 Collection:', SERVICES_COLLECTION_ID);
      
      // Test 1: List services (should work for any authenticated user)
      try {
        const services = await databases.listDocuments(
          DATABASE_ID,
          SERVICES_COLLECTION_ID
        );
        console.log('✅ Successfully listed services:', services.documents.length, 'items');
      } catch (error) {
        console.error('❌ Failed to list services:', error);
        console.error('Error details:', {
          type: error.type,
          code: error.code,
          message: error.message
        });
      }
      
      // Test 2: Test with query
      try {
        const activeServices = await databases.listDocuments(
          DATABASE_ID,
          SERVICES_COLLECTION_ID,
          [{ method: 'equal', attribute: 'status', values: ['active'] }]
        );
        console.log('✅ Successfully listed active services:', activeServices.documents.length, 'items');
      } catch (error) {
        console.error('❌ Failed to list active services:', error);
        console.error('Error details:', {
          type: error.type,
          code: error.code,
          message: error.message
        });
      }
      
    } catch (authError) {
      console.error('❌ User not authenticated:', authError);
      console.log('💡 Please log in first and then run this script again');
    }
    
  } catch (error) {
    console.error('❌ Debug script failed:', error);
  }
  
  console.log('🏁 Debug script completed');
})();
