import React from 'react';
import { useResume } from '../../context/ResumeContext';
import type { Education } from '../../types';

export const EducationForm: React.FC = () => {
  const { resumeData, setResumeData } = useResume();

  const handleAdd = () => {
    const newItem: Education = {
      id: Date.now().toString(),
      degree: '',
      institution: '',
      startDate: '',
      endDate: '',
      description: ''
    };
    setResumeData(prev => ({ ...prev, education: [...prev.education, newItem] }));
  };

  const handleChange = (id: string, field: keyof Education, value: string) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.map(item => item.id === id ? { ...item, [field]: value } : item)
    }));
  };

  const handleRemove = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter(item => item.id !== id)
    }));
  };

  return (
    <div>
      {resumeData.education.map((item, index) => (
        <div key={item.id} style={{ marginBottom: '1rem', padding: '1rem', border: '1px solid #E5E7EB', borderRadius: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <h4 style={{ margin: 0 }}>Education {index + 1}</h4>
            <button onClick={() => handleRemove(item.id)} style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer' }}>Remove</button>
          </div>
          <div className="form-group">
            <input className="form-input" value={item.degree} onChange={e => handleChange(item.id, 'degree', e.target.value)} placeholder="Degree" />
          </div>
          <div className="form-group">
            <input className="form-input" value={item.institution} onChange={e => handleChange(item.id, 'institution', e.target.value)} placeholder="Institution" />
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div className="form-group" style={{ flex: 1 }}>
              <input className="form-input" value={item.startDate} onChange={e => handleChange(item.id, 'startDate', e.target.value)} placeholder="Start Date" />
            </div>
            <div className="form-group" style={{ flex: 1 }}>
              <input className="form-input" value={item.endDate} onChange={e => handleChange(item.id, 'endDate', e.target.value)} placeholder="End Date" />
            </div>
          </div>
          <div className="form-group">
            <textarea className="form-textarea" style={{ minHeight: '60px' }} value={item.description} onChange={e => handleChange(item.id, 'description', e.target.value)} placeholder="Description" />
          </div>
        </div>
      ))}
      <button className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }} onClick={handleAdd}>
        + Add Education
      </button>
    </div>
  );
};
