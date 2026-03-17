import React from 'react';
import { useResume } from '../context/ResumeContext';
import { ModernTemplate } from './templates/ModernTemplate';
import { MinimalTemplate } from './templates/MinimalTemplate';
import { CorporateTemplate } from './templates/CorporateTemplate';
import { CreativeTemplate } from './templates/CreativeTemplate';
import { ClassicTemplate } from './templates/ClassicTemplate';
import { TechTemplate } from './templates/TechTemplate';
import { ExecutiveTemplate } from './templates/ExecutiveTemplate';
import { ElegantTemplate } from './templates/ElegantTemplate';
import { BoldTemplate } from './templates/BoldTemplate';
import { CompactTemplate } from './templates/CompactTemplate';
import { GradientTemplate } from './templates/GradientTemplate';
import { PortfolioTemplate } from './templates/PortfolioTemplate';
import { StandardTemplate } from './templates/StandardTemplate';
import { AcademicTemplate } from './templates/AcademicTemplate';

interface PreviewProps {
  template: string;
}

export const Preview: React.FC<PreviewProps> = ({ template }) => {
  const { resumeData } = useResume();

  const renderTemplate = () => {
    switch (template) {
      case 'modern':
        return <ModernTemplate data={resumeData} />;
      case 'minimal':
        return <MinimalTemplate data={resumeData} />;
      case 'corporate':
        return <CorporateTemplate data={resumeData} />;
      case 'creative':
        return <CreativeTemplate data={resumeData} />;
      case 'classic':
        return <ClassicTemplate data={resumeData} />;
      case 'tech':
        return <TechTemplate data={resumeData} />;
      case 'executive':
        return <ExecutiveTemplate data={resumeData} />;
      case 'elegant':
        return <ElegantTemplate data={resumeData} />;
      case 'bold':
        return <BoldTemplate data={resumeData} />;
      case 'compact':
        return <CompactTemplate data={resumeData} />;
      case 'gradient':
        return <GradientTemplate data={resumeData} />;
      case 'portfolio':
        return <PortfolioTemplate data={resumeData} />;
      case 'standard':
        return <StandardTemplate data={resumeData} />;
      case 'academic':
        return <AcademicTemplate data={resumeData} />;
      default:
        return <ModernTemplate data={resumeData} />;
    }
  };

  return (
    <div id="resume-pdf" className="resume-document">
      {renderTemplate()}
    </div>
  );
};
