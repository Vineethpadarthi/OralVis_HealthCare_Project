import { useState } from 'react';
import Login from './Login';
import TechnicianUpload from './TechnicianUpload';
import DentistScans from './DentistScans';

export default function App() {
  const [auth, setAuth] = useState(() => {
    const token = localStorage.getItem('token');
    return token ? { token } : null;
  });

  if (!auth) return <Login setAuth={setAuth} />;
  if (auth.role === 'technician') return <TechnicianUpload token={auth.token} />;
  if (auth.role === 'dentist') return <DentistScans token={auth.token} />;
  return <div>Unknown role</div>;
}
