import React from 'react';
import type { ResumeData } from '../../types';

interface TemplateProps {
  data: ResumeData;
}

export const StandardTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div style={{ 
      fontFamily: "'Inter', Arial, sans-serif", 
      color: '#1a1a1a', 
      backgroundColor: '#fff',
      boxSizing: 'border-box'
    }}>
      <div style={{ padding: '0.6in 0.75in' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
      `}</style>

      {/* Header */}
      <header style={{ textAlign: 'center', marginBottom: '25px' }}>
        <h1 style={{ fontSize: '24pt', fontWeight: '700', margin: '0 0 5px 0' }}>{data.personalDetails.name || 'Your Name'}</h1>
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '10px' }}>
          {data.personalDetails.email && <span>{data.personalDetails.email}</span>}
          {data.personalDetails.phone && <span> | {data.personalDetails.phone}</span>}
          {data.personalDetails.address && <span> | {data.personalDetails.address}</span>}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '5px' }}>
          {data.personalDetails.linkedin && <span>LinkedIn: {data.personalDetails.linkedin}</span>}
          {data.personalDetails.github && <span> | GitHub: {data.personalDetails.github}</span>}
        </div>
      </header>

      {/* Profile Photo (Subtle if present) */}
      {data.personalDetails.profilePhoto && (
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <img src={data.personalDetails.profilePhoto} alt="Profile" crossOrigin="anonymous" style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '1px solid #ccc' }} />
        </div>
      )}

      {/* Sections */}
      <div style={{ borderTop: '1px solid #000', paddingTop: '15px' }}>
        {data.summary && (
          <section style={{ marginBottom: '25px' }}>
            <h2 style={{ fontSize: '12pt', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '10px', color: '#1a1a1a', borderBottom: '1px solid #1a1a1a', paddingBottom: '4px' }}>Professional Summary</h2>
            <p style={{ margin: 0, textAlign: 'justify' }}>{data.summary}</p>
          </section>
        )}

        {data.projects.length > 0 && (
          <section style={{ marginBottom: '25px' }}>
            <h2 style={{ fontSize: '12pt', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '10px', color: '#1a1a1a', borderBottom: '1px solid #1a1a1a', paddingBottom: '4px' }}>Projects</h2>
            {data.projects.map((proj: any) => (
              <div key={proj.id} style={{ marginBottom: '20px', breakInside: 'avoid' }}>
                <div style={{ fontWeight: 'bold', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span>{proj.title}</span>
                  {proj.link && <a href={proj.link} style={{ fontWeight: 'normal', fontSize: '10pt', color: '#1a1a1a', textDecoration: 'none', borderBottom: '1px solid #1a1a1a' }}>View Project →</a>}
                </div>
                <p style={{ margin: '6px 0', textAlign: 'justify' }}>{proj.description}</p>
                {proj.link && (
                  <div style={{ marginTop: '8px' }}>
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=40x40&data=${encodeURIComponent(proj.link.startsWith('http') ? proj.link : 'https://' + proj.link)}`} 
                      alt="QR" 
                      crossOrigin="anonymous" 
                      style={{ width: '40px', height: '40px', border: '1px solid #1a1a1a' }} 
                    />
                  </div>
                )}
              </div>
            ))}
          </section>
        )}

        {data.education.length > 0 && (
          <section style={{ marginBottom: '25px' }}>
            <h2 style={{ fontSize: '12pt', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '10px', color: '#1a1a1a', borderBottom: '1px solid #1a1a1a', paddingBottom: '4px' }}>Education</h2>
            {data.education.map((edu: any) => (
              <div key={edu.id} style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                  <span>{edu.institution}</span>
                  <span>{edu.startDate} – {edu.endDate}</span>
                </div>
                <div style={{ color: '#444' }}>{edu.degree}</div>
              </div>
            ))}
          </section>
        )}

        {data.experience.length > 0 && (
          <section style={{ marginBottom: '25px' }}>
            <h2 style={{ fontSize: '12pt', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '10px', color: '#1a1a1a', borderBottom: '1px solid #1a1a1a', paddingBottom: '4px' }}>Experience</h2>
            {data.experience.map((exp: any) => (
              <div key={exp.id} style={{ marginBottom: '20px', breakInside: 'avoid' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                  <span>{exp.company}</span>
                  <span>{exp.startDate} – {exp.endDate}</span>
                </div>
                <div style={{ fontStyle: 'italic', marginBottom: '5px', color: '#444', fontWeight: '500' }}>{exp.title}</div>
                <p style={{ margin: 0, textAlign: 'justify' }}>{exp.description}</p>
              </div>
            ))}
          </section>
        )}

        {data.skills.length > 0 && (
          <section>
            <h2 style={{ fontSize: '12pt', fontWeight: '700', textTransform: 'uppercase', marginBottom: '8px', borderTop: '0.5px solid #eee', paddingTop: '10px' }}>Skills</h2>
            <p style={{ margin: 0 }}>
              {data.skills.map(skill => skill.name).join(', ')}
            </p>
          </section>
        )}
      </div>
      </div>
    </div>
  );
};
