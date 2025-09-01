import { useState } from 'react';
import axios from 'axios';

export default function TechnicianUpload({ token }) {
  const [form, setForm] = useState({ patientName: '', patientId: '', scanType: 'RGB', region: 'Frontal', scanImage: null });
  const [message, setMessage] = useState('');

  const handleChange = e => {
    const { name, value, files } = e.target;
    setForm(f => ({ ...f, [name]: files ? files[0] : value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setMessage('');
    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => data.append(k, v));
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/scans/upload`, data, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage('Scan uploaded!');
    } catch {
      setMessage('Upload failed');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Upload Patient Scan</h2>
      <input name="patientName" placeholder="Patient Name" value={form.patientName} onChange={handleChange} required />
      <input name="patientId" placeholder="Patient ID" value={form.patientId} onChange={handleChange} required />
      <select name="scanType" value={form.scanType} onChange={handleChange}>
        <option value="RGB">RGB</option>
      </select>
      <select name="region" value={form.region} onChange={handleChange}>
        <option>Frontal</option>
        <option>Upper Arch</option>
        <option>Lower Arch</option>
      </select>
      <input name="scanImage" type="file" accept="image/*" onChange={handleChange} required />
      <button type="submit">Upload</button>
      {message && <div>{message}</div>}
    </form>
  );
}
