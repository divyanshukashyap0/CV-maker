import React from 'react';
import type { ResumeData } from '../../types';

interface TemplateProps {
  data: ResumeData;
}

export const CorporateTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div style={{ fontFamily: "Georgia, serif", color: '#2c3e50', maxWidth: '8.5in', margin: '0 auto', backgroundColor: '#fff', boxSizing: 'border-box' }}>
      <div style={{ padding: '0.6in 0.75in' }}>
      {/* Header */}
      <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2.5rem' }}>
        {data.personalDetails.profilePhoto && (
          <img 
            src={data.personalDetails.profilePhoto} 
            alt="Profile" 
            crossOrigin="anonymous"
            style={{ width: '100px', height: '100px', borderRadius: '4px', objectFit: 'cover', border: '2px solid #2c3e50', marginBottom: '1rem' }} 
          />
        )}
        <h1 style={{ fontSize: '2.5rem', margin: '0 0 1rem 0', fontWeight: 'bold', color: '#1a252f', textTransform: 'uppercase', letterSpacing: '2px' }}>
          {data.personalDetails.name || 'Your Name'}
        </h1>
        <div style={{ borderTop: '2px solid #2c3e50', borderBottom: '2px solid #2c3e50', width: '100%', padding: '0.75rem 0', display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1.5rem', fontSize: '0.9rem' }}>
          {data.personalDetails.email && <span>{data.personalDetails.email}</span>}
          {data.personalDetails.phone && <span>| {data.personalDetails.phone}</span>}
          {data.personalDetails.address && <span>| {data.personalDetails.address}</span>}
          {data.personalDetails.linkedin && <span>| {data.personalDetails.linkedin}</span>}
        </div>
        <div style={{ display: 'flex', gap: '2rem', marginTop: '1rem' }}>
          {data.personalDetails.linkedin && (
            <div style={{ textAlign: 'center' }}>
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=60x60&data=${encodeURIComponent(data.personalDetails.linkedin.startsWith('http') ? data.personalDetails.linkedin : 'https://' + data.personalDetails.linkedin)}`} 
                alt="LinkedIn QR"
                crossOrigin="anonymous"
                style={{ width: '60px', height: '60px', border: '1px solid #2c3e50', padding: '2px' }}
              />
              <div style={{ fontSize: '9px', marginTop: '2px', fontWeight: 'bold' }}>LINKEDIN</div>
            </div>
          )}
          {data.personalDetails.github && (
            <div style={{ textAlign: 'center' }}>
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=60x60&data=${encodeURIComponent(data.personalDetails.github.startsWith('http') ? data.personalDetails.github : 'https://' + data.personalDetails.github)}`} 
                alt="GitHub QR"
                crossOrigin="anonymous"
                style={{ width: '60px', height: '60px', border: '1px solid #2c3e50', padding: '2px' }}
              />
              <div style={{ fontSize: '9px', marginTop: '2px', fontWeight: 'bold' }}>GITHUB</div>
            </div>
          )}
        </div>
      </header>

      {/* Summary */}
      {data.summary && (
        <section style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '1.2rem', textTransform: 'uppercase', color: '#1a252f', borderBottom: '1.5px solid #2c3e50', paddingBottom: '0.25rem', marginBottom: '1rem', letterSpacing: '1px', fontWeight: 'bold' }}>Professional Summary</h2>
          <p style={{ fontSize: '1rem', lineHeight: '1.6', textAlign: 'justify', color: '#34495e', margin: 0 }}>{data.summary}</p>
        </section>
      )}


      {/* Projects Component - Positioned below Summary */}
      {data.projects.length > 0 && (
        <section style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '1.2rem', textTransform: 'uppercase', color: '#1a252f', borderBottom: '1.5px solid #2c3e50', paddingBottom: '0.25rem', marginBottom: '1rem', letterSpacing: '1px', fontWeight: 'bold' }}>Notable Projects</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {data.projects.map((proj: any) => (
              <div key={proj.id} style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', breakInside: 'avoid' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', margin: '0 0 0.25rem 0', color: '#1a252f' }}>{proj.title}</h3>
                  <p style={{ lineHeight: '1.6', fontSize: '0.95rem', margin: 0, textAlign: 'justify', color: '#34495e' }}>
                    {proj.description} {proj.link && <a href={proj.link} style={{ color: '#2980b9', textDecoration: 'none', borderBottom: '1px solid #2980b9' }}>View Project</a>}
                  </p>
                </div>
                {proj.link && (
                  <div style={{ textAlign: 'center', flexShrink: 0 }}>
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=45x45&data=${encodeURIComponent(proj.link.startsWith('http') ? proj.link : 'https://' + proj.link)}`} 
                      alt="Project QR"
                      crossOrigin="anonymous"
                      style={{ width: '45px', height: '45px', border: '1px solid #2c3e50', padding: '1px' }}
                    />
                    <div style={{ fontSize: '8px', marginTop: '2px', fontWeight: 'bold' }}>PROJECT</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <section style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '1.2rem', textTransform: 'uppercase', color: '#1a252f', borderBottom: '1.5px solid #2c3e50', paddingBottom: '0.25rem', marginBottom: '1rem', letterSpacing: '1px', fontWeight: 'bold' }}>Professional Experience</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {data.experience.map((exp: any) => (
              <div key={exp.id} style={{ breakInside: 'avoid' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.25rem' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', margin: 0, color: '#1a252f' }}>{exp.title}</h3>
                  <span style={{ fontSize: '0.95rem', fontWeight: 'bold', color: '#7f8c8d' }}>{exp.startDate} - {exp.endDate}</span>
                </div>
                <div style={{ fontStyle: 'italic', marginBottom: '0.5rem', fontSize: '1rem', color: '#2c3e50' }}>{exp.company}</div>
                <p style={{ lineHeight: '1.6', fontSize: '0.95rem', margin: 0, textAlign: 'justify', color: '#34495e' }}>{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education & Skills */}
      <div style={{ display: 'flex', gap: '2rem' }}>
        <div style={{ flex: 1 }}>
          {data.education.length > 0 && (
            <section style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.2rem', textTransform: 'uppercase', color: '#1a252f', borderBottom: '1px solid #bdc3c7', paddingBottom: '0.25rem', marginBottom: '1rem', letterSpacing: '1px' }}>Education</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {data.education.map((edu: any) => (
                  <div key={edu.id}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 'bold', margin: '0 0 0.25rem 0' }}>{edu.degree}</h3>
                    <div style={{ marginBottom: '0.25rem', fontSize: '0.95rem' }}>{edu.institution}</div>
                    <span style={{ fontSize: '0.85rem', color: '#7f8c8d' }}>{edu.startDate} - {edu.endDate}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.certifications.length > 0 && (
            <section>
              <h2 style={{ fontSize: '1.2rem', textTransform: 'uppercase', color: '#1a252f', borderBottom: '1px solid #bdc3c7', paddingBottom: '0.25rem', marginBottom: '1rem', letterSpacing: '1px' }}>Certifications</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {data.certifications.map((cert: any) => (
                  <div key={cert.id} style={{ fontSize: '0.95rem' }}>
                    <strong>{cert.name}</strong>, {cert.issuer} ({cert.date})
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div style={{ flex: 1 }}>
          {data.skills.length > 0 && (
            <section>
              <h2 style={{ fontSize: '1.2rem', textTransform: 'uppercase', color: '#1a252f', borderBottom: '1px solid #bdc3c7', paddingBottom: '0.25rem', marginBottom: '1rem', letterSpacing: '1px' }}>Core Competencies</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.95rem' }}>
                {data.skills.map((skill: any, idx: number) => (
                  <span key={skill.id}>
                    {skill.name}{idx < data.skills.length - 1 ? ' • ' : ''}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
      </div>
    </div>
  );
};
