import React from 'react';
import { useResume } from '../context/ResumeContext';
import { User, Briefcase, GraduationCap, Code, FileText, Award, Cpu } from 'lucide-react';
import { AIIntegrationForm } from './forms/AIIntegrationForm';
import { PersonalDetailsForm } from './forms/PersonalDetailsForm';
import { SummaryForm } from './forms/SummaryForm';
import { EducationForm } from './forms/EducationForm';
import { ExperienceForm } from './forms/ExperienceForm';
import { ProjectsForm } from './forms/ProjectsForm';
import { SkillsForm } from './forms/SkillsForm';
import { CertificationsForm } from './forms/CertificationsForm';

export const Sidebar: React.FC = () => {
  const { setResumeData } = useResume();

  return (
    <div className="sidebar" style={{ width: '100%' }}>
      <div className="sidebar-header">
        <h1>CV Maker</h1>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            className="btn btn-outline" 
            onClick={() => {
              if (window.confirm('Clear all data?')) {
                setResumeData({
                  personalDetails: { name: '', email: '', phone: '', address: '', linkedin: '', github: '', profilePhoto: '' },
                  summary: '', education: [], experience: [], projects: [], skills: [], certifications: []
                });
              }
            }}
          >
            Clear
          </button>
        </div>
      </div>
      <div className="sidebar-content">
        <Accordion title="AI Import (GitHub/LinkedIn)" icon={<Cpu size={18} />}>
          <AIIntegrationForm />
        </Accordion>
        <Accordion title="Personal Details" icon={<User size={18} />}>
          <PersonalDetailsForm />
        </Accordion>
        <Accordion title="Professional Summary" icon={<FileText size={18} />}>
          <SummaryForm />
        </Accordion>
        <Accordion title="Experience" icon={<Briefcase size={18} />}>
          <ExperienceForm />
        </Accordion>
        <Accordion title="Education" icon={<GraduationCap size={18} />}>
          <EducationForm />
        </Accordion>
        <Accordion title="Projects" icon={<Code size={18} />}>
          <ProjectsForm />
        </Accordion>
        <Accordion title="Skills" icon={<Code size={18} />}>
          <SkillsForm />
        </Accordion>
        <Accordion title="Certifications" icon={<Award size={18} />}>
          <CertificationsForm />
        </Accordion>
      </div>
    </div>
  );
};

const Accordion: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="accordion-item">
      <div className="accordion-header" onClick={() => setIsOpen(!isOpen)}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {icon}
          <span>{title}</span>
        </div>
        <span>{isOpen ? '▲' : '▼'}</span>
      </div>
      {isOpen && (
        <div className="accordion-content">
          {children}
        </div>
      )}
    </div>
  );
};
