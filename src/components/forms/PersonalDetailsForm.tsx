import React from 'react';
import { useResume } from '../../context/ResumeContext';

export const PersonalDetailsForm: React.FC = () => {
  const { resumeData, updateField } = useResume();
  const { personalDetails } = resumeData;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateField('personalDetails', e.target.name, e.target.value);
  };

  return (
    <div>
      <div className="form-group">
        <label className="form-label">Full Name</label>
        <input className="form-input" name="name" value={personalDetails.name} onChange={handleChange} placeholder="John Doe" />
      </div>
      <div className="form-group">
        <label className="form-label">Email</label>
        <input className="form-input" name="email" value={personalDetails.email} onChange={handleChange} placeholder="john@example.com" />
      </div>
      <div className="form-group">
        <label className="form-label">Phone</label>
        <input className="form-input" name="phone" value={personalDetails.phone} onChange={handleChange} placeholder="+1 234 567 890" />
      </div>
      <div className="form-group">
        <label className="form-label">Address</label>
        <input className="form-input" name="address" value={personalDetails.address} onChange={handleChange} placeholder="City, Country" />
      </div>
      <div className="form-group">
        <label className="form-label">LinkedIn</label>
        <input className="form-input" name="linkedin" value={personalDetails.linkedin} onChange={handleChange} placeholder="linkedin.com/in/johndoe" />
      </div>
      <div className="form-group">
        <label className="form-label">GitHub</label>
        <input className="form-input" name="github" value={personalDetails.github} onChange={handleChange} placeholder="github.com/johndoe" />
      </div>
      <div className="form-group">
        <label className="form-label">Profile Photo URL</label>
        <input className="form-input" name="profilePhoto" value={personalDetails.profilePhoto} onChange={handleChange} placeholder="https://example.com/photo.jpg" />
      </div>
    </div>
  );
};
