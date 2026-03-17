import React from 'react';
import { useResume } from '../../context/ResumeContext';
import type { Skill } from '../../types';

export const SkillsForm: React.FC = () => {
  const { resumeData, setResumeData } = useResume();

  const handleAdd = () => {
    const newItem: Skill = {
      id: Date.now().toString(),
      name: ''
    };
    setResumeData(prev => ({ ...prev, skills: [...prev.skills, newItem] }));
  };

  const handleChange = (id: string, value: string) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.map(item => item.id === id ? { ...item, name: value } : item)
    }));
  };

  const handleRemove = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.filter(item => item.id !== id)
    }));
  };

  return (
    <div>
      {resumeData.skills.map((item) => (
        <div key={item.id} style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
          <input 
            className="form-input" 
            value={item.name} 
            onChange={e => handleChange(item.id, e.target.value)} 
            placeholder="Skill (e.g., JavaScript)" 
            style={{ flex: 1 }}
          />
          <button onClick={() => handleRemove(item.id)} className="btn btn-outline" style={{ color: 'red', borderColor: 'transparent' }}>X</button>
        </div>
      ))}
      <button className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }} onClick={handleAdd}>
        + Add Skill
      </button>
    </div>
  );
};
