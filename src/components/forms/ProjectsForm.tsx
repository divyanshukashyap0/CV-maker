import React from 'react';
import { useResume } from '../../context/ResumeContext';
import type { Project } from '../../types';

export const ProjectsForm: React.FC = () => {
  const { resumeData, setResumeData } = useResume();

  const handleAdd = () => {
    const newItem: Project = {
      id: Date.now().toString(),
      title: '',
      description: '',
      link: ''
    };
    setResumeData(prev => ({ ...prev, projects: [...prev.projects, newItem] }));
  };

  const handleChange = (id: string, field: keyof Project, value: string) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.map(item => item.id === id ? { ...item, [field]: value } : item)
    }));
  };

  const handleRemove = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.filter(item => item.id !== id)
    }));
  };

  return (
    <div>
      {resumeData.projects.map((item, index) => (
        <div key={item.id} style={{ marginBottom: '1rem', padding: '1rem', border: '1px solid #E5E7EB', borderRadius: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <h4 style={{ margin: 0 }}>Project {index + 1}</h4>
            <button onClick={() => handleRemove(item.id)} style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer' }}>Remove</button>
          </div>
          <div className="form-group">
            <input className="form-input" value={item.title} onChange={e => handleChange(item.id, 'title', e.target.value)} placeholder="Project Title" />
          </div>
          <div className="form-group">
            <input className="form-input" value={item.link} onChange={e => handleChange(item.id, 'link', e.target.value)} placeholder="Project Link (Optional)" />
          </div>
          <div className="form-group">
            <textarea className="form-textarea" style={{ minHeight: '60px' }} value={item.description} onChange={e => handleChange(item.id, 'description', e.target.value)} placeholder="Description" />
          </div>
        </div>
      ))}
      <button className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }} onClick={handleAdd}>
        + Add Project
      </button>
    </div>
  );
};
