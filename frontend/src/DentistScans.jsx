import { useEffect, useState } from 'react';
import axios from 'axios';

export default function DentistScans({ token }) {
  const [scans, setScans] = useState([]);
  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/scans`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setScans(res.data));
  }, [token]);

  return (
    <div>
      <h2>All Patient Scans</h2>
      <table>
        <thead>
          <tr>
            <th>Patient Name</th>
            <th>Patient ID</th>
            <th>Scan Type</th>
            <th>Region</th>
            <th>Upload Date</th>
            <th>Image</th>
            <th>PDF</th>
          </tr>
        </thead>
        <tbody>
          {scans.map(scan => (
            <tr key={scan.id}>
              <td>{scan.patientName}</td>
              <td>{scan.patientId}</td>
              <td>{scan.scanType}</td>
              <td>{scan.region}</td>
              <td>{new Date(scan.uploadDate).toLocaleString()}</td>
              <td><img src={scan.imageUrl} alt="scan" width={60} /></td>
              <td><a href={`${import.meta.env.VITE_API_URL}/scans/${scan.id}/pdf`} target="_blank" rel="noopener noreferrer">Download PDF</a></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
