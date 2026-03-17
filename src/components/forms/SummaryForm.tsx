import React from 'react';
import { useResume } from '../../context/ResumeContext';

export const SummaryForm: React.FC = () => {
  const { resumeData, setResumeData } = useResume();

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setResumeData(prev => ({ ...prev, summary: e.target.value }));
  };

  return (
    <div>
      <div className="form-group">
        <label className="form-label">Professional Summary</label>
        <textarea 
          className="form-textarea" 
          value={resumeData.summary} 
          onChange={handleChange} 
          placeholder="A brief summary of your professional background and goals." 
        />
      </div>
    </div>
  );
};
