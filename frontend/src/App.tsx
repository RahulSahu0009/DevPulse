import { useEffect, useState } from 'react';
import client from './api/client';

function App() {
  const [status, setStatus] = useState<string>('Loading...');

  useEffect(() => {
    let isMounted = true;

    console.log('🚀 INIT-09: Starting health check...');

    const fetchHealth = async () => {
      try {
        // Axios puts the server response in res.data
        // Your backend wraps its payload in { data: {...} }
        // So the actual health info is at res.data.data
        const res = await client.get('/health');
        
        if (isMounted) {
          console.log('✅ Full Axios Response:', res);
          console.log('✅ Server Payload (res.data):', res.data);
          
          // Access the nested 'data' field from your backend's response shape
          const healthData = res.data.data; 
          
          console.log('Setting status to:', healthData?.status);
          setStatus(healthData?.status || 'Unknown');
        }
      } catch (err) {
        if (isMounted) {
          console.error('❌ Health check failed:', err);
          setStatus('Error connecting to backend');
        }
      }
    };

    fetchHealth();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <h1 className="text-3xl font-bold text-blue-600">OSS Contribution Tracker</h1>
      <p className="mt-4 text-gray-600">Backend Status: {status}</p>
    </div>
  );
}

export default App;