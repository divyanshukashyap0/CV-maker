import React from 'react';
import type { ResumeData } from '../../types';

interface TemplateProps {
  data: ResumeData;
}

export const CompactTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div style={{ 
      fontFamily: "'Inter', sans-serif", 
      color: '#1f2937', 
      backgroundColor: '#fff',
      boxSizing: 'border-box'
    }}>
      <div style={{ padding: '0.4in 0.5in' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap');
      `}</style>

      {/* Header */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1.5px solid #111827', paddingBottom: '10px', marginBottom: '15px' }}>
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: '18pt', fontWeight: '800', margin: '0 0 4px 0', textTransform: 'uppercase', color: '#111827' }}>
            {data.personalDetails.name || 'Your Name'}
          </h1>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', color: '#4b5563', fontWeight: '500' }}>
            {data.personalDetails.email && <span>{data.personalDetails.email}</span>}
            {data.personalDetails.phone && <span>{data.personalDetails.phone}</span>}
            {data.personalDetails.address && <span>{data.personalDetails.address}</span>}
            {data.personalDetails.linkedin && <span>{data.personalDetails.linkedin}</span>}
          </div>
        </div>
        {data.personalDetails.profilePhoto && (
          <img 
            src={data.personalDetails.profilePhoto} 
            alt="Profile" 
            crossOrigin="anonymous"
            style={{ width: '60px', height: '60px', borderRadius: '4px', objectFit: 'cover', marginLeft: '20px' }} 
          />
        )}
      </header>

      {/* Summary */}
      {data.summary && (
        <section style={{ marginBottom: '15px' }}>
          <p style={{ margin: 0, textAlign: 'justify' }}><strong>Profile:</strong> {data.summary}</p>
        </section>
      )}

      {/* Skills Row */}
      {data.skills.length > 0 && (
        <section style={{ marginBottom: '12px' }}>
          <div style={{ borderBottom: '1px solid #e5e7eb', marginBottom: '4px', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '8pt' }}>Core Competencies</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'x-small' }}>
            {data.skills.map((skill: any, i: number) => (
              <span key={skill.id}>{skill.name}{i < data.skills.length - 1 ? ' • ' : ''}</span>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <section style={{ marginBottom: '15px' }}>
          <div style={{ borderBottom: '1.5px solid #111827', marginBottom: '8px', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '8.5pt', letterSpacing: '0.5px' }}>Professional Experience</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {data.experience.map((exp: any) => (
              <div key={exp.id} style={{ breakInside: 'avoid' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700' }}>
                  <span>{exp.title} | {exp.company}</span>
                  <span>{exp.startDate} – {exp.endDate}</span>
                </div>
                <p style={{ margin: '2px 0 0 0', color: '#1f2937', textAlign: 'justify' }}>{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <section style={{ marginBottom: '15px' }}>
          <div style={{ borderBottom: '1.5px solid #111827', marginBottom: '8px', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '8.5pt', letterSpacing: '0.5px' }}>Technical Projects</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {data.projects.map((proj: any) => (
              <div key={proj.id} style={{ display: 'flex', gap: '10px', breakInside: 'avoid' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '700' }}>{proj.title} {proj.link && <a href={proj.link} style={{ fontWeight: 'normal', color: '#4b5563', fontSize: '8pt', marginLeft: '8px', textDecoration: 'none', borderBottom: '1px solid #4b5563' }}>View Project</a>}</div>
                  <p style={{ margin: '2px 0 0 0', fontSize: '8.5pt', color: '#1f2937', textAlign: 'justify' }}>{proj.description}</p>
                </div>
                {proj.link && (
                  <div style={{ textAlign: 'center', flexShrink: 0 }}>
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=35x35&data=${encodeURIComponent(proj.link)}`} 
                      alt="QR" 
                      crossOrigin="anonymous" 
                      style={{ width: '35px', height: '35px', border: '1px solid #e5e7eb' }} 
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education & Certs - Bottom Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {data.education.length > 0 && (
          <section>
            <div style={{ borderBottom: '1px solid #e5e7eb', marginBottom: '4px', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '8pt' }}>Education</div>
            {data.education.map((edu: any) => (
              <div key={edu.id} style={{ marginBottom: '4px' }}>
                <div style={{ fontWeight: '700' }}>{edu.degree}</div>
                <div>{edu.institution} | {edu.startDate} – {edu.endDate}</div>
              </div>
            ))}
          </section>
        )}
        {data.certifications && data.certifications.length > 0 && (
          <section>
            <div style={{ borderBottom: '1px solid #e5e7eb', marginBottom: '4px', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '8pt' }}>Certifications</div>
            {data.certifications.map((cert: any) => (
              <div key={cert.id} style={{ marginBottom: '2px' }}>
                <strong>{cert.name}</strong> – {cert.issuer} ({cert.date})
              </div>
            ))}
          </section>
        )}
      </div>
      </div>
    </div>
  );
};
