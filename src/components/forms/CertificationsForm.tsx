import React from 'react';
import { useResume } from '../../context/ResumeContext';
import type { Certification } from '../../types';

export const CertificationsForm: React.FC = () => {
  const { resumeData, setResumeData } = useResume();

  const handleAdd = () => {
    const newItem: Certification = {
      id: Date.now().toString(),
      name: '',
      issuer: '',
      date: ''
    };
    setResumeData(prev => ({ ...prev, certifications: [...prev.certifications, newItem] }));
  };

  const handleChange = (id: string, field: keyof Certification, value: string) => {
    setResumeData(prev => ({
      ...prev,
      certifications: prev.certifications.map(item => item.id === id ? { ...item, [field]: value } : item)
    }));
  };

  const handleRemove = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      certifications: prev.certifications.filter(item => item.id !== id)
    }));
  };

  return (
    <div>
      {resumeData.certifications.map((item, index) => (
        <div key={item.id} style={{ marginBottom: '1rem', padding: '1rem', border: '1px solid #E5E7EB', borderRadius: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <h4 style={{ margin: 0 }}>Certification {index + 1}</h4>
            <button onClick={() => handleRemove(item.id)} style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer' }}>Remove</button>
          </div>
          <div className="form-group">
            <input className="form-input" value={item.name} onChange={e => handleChange(item.id, 'name', e.target.value)} placeholder="Certification Name" />
          </div>
          <div className="form-group">
            <input className="form-input" value={item.issuer} onChange={e => handleChange(item.id, 'issuer', e.target.value)} placeholder="Issuer (e.g., Coursera)" />
          </div>
          <div className="form-group">
            <input className="form-input" value={item.date} onChange={e => handleChange(item.id, 'date', e.target.value)} placeholder="Date (e.g., 2023)" />
          </div>
        </div>
      ))}
      <button className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }} onClick={handleAdd}>
        + Add Certification
      </button>
    </div>
  );
};
