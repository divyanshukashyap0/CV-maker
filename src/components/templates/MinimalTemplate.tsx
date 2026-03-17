import React from 'react';
import type { ResumeData } from '../../types';

interface TemplateProps {
  data: ResumeData;
}

export const MinimalTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", color: '#111', maxWidth: '8.5in', margin: '0 auto', backgroundColor: '#fff', boxSizing: 'border-box' }}>
      {/* Header */}
      <header style={{ borderBottom: '1px solid #000', padding: '0.6in 0.75in 1.5rem 0.75in', marginBottom: '2rem', display: 'flex', gap: '2rem', alignItems: 'center' }}>
        {data.personalDetails.profilePhoto && (
          <img 
            src={data.personalDetails.profilePhoto} 
            alt="Profile" 
            crossOrigin="anonymous"
            style={{ width: '100px', height: '100px', objectFit: 'cover', border: '1px solid black' }} 
          />
        )}
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: '3rem', margin: '0 0 0.5rem 0', fontWeight: '300', letterSpacing: '-1px' }}>
            {data.personalDetails.name || 'Your Name'}
          </h1>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', fontSize: '0.85rem', color: '#555', textTransform: 'uppercase', letterSpacing: '1px' }}>
            {data.personalDetails.email && <span>{data.personalDetails.email}</span>}
            {data.personalDetails.phone && <span>{data.personalDetails.phone}</span>}
            {data.personalDetails.address && <span>{data.personalDetails.address}</span>}
            {data.personalDetails.linkedin && <span>{data.personalDetails.linkedin}</span>}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          {data.personalDetails.linkedin && (
            <div style={{ textAlign: 'center' }}>
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=50x50&data=${encodeURIComponent(data.personalDetails.linkedin.startsWith('http') ? data.personalDetails.linkedin : 'https://' + data.personalDetails.linkedin)}`} 
                alt="LinkedIn QR"
                crossOrigin="anonymous"
                style={{ width: '50px', height: '50px', border: '1px solid #000' }}
              />
              <div style={{ fontSize: '8px', marginTop: '2px', textTransform: 'uppercase' }}>LinkedIn</div>
            </div>
          )}
          {data.personalDetails.github && (
            <div style={{ textAlign: 'center' }}>
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=50x50&data=${encodeURIComponent(data.personalDetails.github.startsWith('http') ? data.personalDetails.github : 'https://' + data.personalDetails.github)}`} 
                alt="GitHub QR"
                crossOrigin="anonymous"
                style={{ width: '50px', height: '50px', border: '1px solid #000' }}
              />
              <div style={{ fontSize: '8px', marginTop: '2px', textTransform: 'uppercase' }}>GitHub</div>
            </div>
          )}
        </div>
      </header>

      {/* Content */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', padding: '0 0.75in 0.6in 0.75in' }}>
        {data.summary && (
          <section>
            <p style={{ fontSize: '1rem', lineHeight: '1.6', color: '#111', margin: 0 }}>{data.summary}</p>
          </section>
        )}

        {data.experience.length > 0 && (
          <section>
            <h2 style={{ fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: '1px solid #111', paddingBottom: '0.5rem', marginBottom: '1.5rem', fontWeight: 'normal' }}>Experience</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {data.experience.map((exp: any) => (
                <div key={exp.id} style={{ breakInside: 'avoid' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.25rem' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', margin: 0 }}>{exp.company}</h3>
                    <span style={{ fontSize: '0.9rem', color: '#666', fontWeight: 'bold' }}>{exp.startDate} - {exp.endDate}</span>
                  </div>
                  <div style={{ fontStyle: 'italic', marginBottom: '0.5rem', color: '#333' }}>{exp.title}</div>
                  <p style={{ color: '#111', lineHeight: '1.6', fontSize: '0.95rem', margin: 0 }}>{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div style={{ display: 'flex', gap: '3rem' }}>
          <div style={{ flex: 1 }}>
            {data.education.length > 0 && (
              <section style={{ marginBottom: '2.5rem' }}>
                <h2 style={{ fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: '1px solid #eee', paddingBottom: '0.5rem', marginBottom: '1.5rem' }}>Education</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {data.education.map((edu: any) => (
                    <div key={edu.id}>
                      <h3 style={{ fontSize: '1rem', fontWeight: 'bold', margin: '0 0 0.25rem 0' }}>{edu.degree}</h3>
                      <div style={{ color: '#444', marginBottom: '0.25rem' }}>{edu.institution}</div>
                      <span style={{ fontSize: '0.85rem', color: '#666' }}>{edu.startDate} - {edu.endDate}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}
            
            {data.certifications.length > 0 && (
              <section>
                <h2 style={{ fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: '1px solid #eee', paddingBottom: '0.5rem', marginBottom: '1.5rem' }}>Certifications</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {data.certifications.map((cert: any) => (
                    <div key={cert.id}>
                      <h3 style={{ fontSize: '1rem', fontWeight: 'bold', margin: '0 0 0.25rem 0' }}>{cert.name}</h3>
                      <div style={{ color: '#555', fontSize: '0.9rem' }}>{cert.issuer} • {cert.date}</div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <div style={{ flex: 1 }}>
            {data.skills.length > 0 && (
              <section style={{ marginBottom: '2.5rem' }}>
                <h2 style={{ fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: '1px solid #eee', paddingBottom: '0.5rem', marginBottom: '1.5rem' }}>Skills</h2>
                <ul style={{ paddingLeft: '1.2rem', margin: 0, color: '#444', lineHeight: '1.8' }}>
                  {data.skills.map(skill => (
                    <li key={skill.id}>{skill.name}</li>
                  ))}
                </ul>
              </section>
            )}

            {data.projects.length > 0 && (
              <section>
                <h2 style={{ fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: '1px solid #111', paddingBottom: '0.5rem', marginBottom: '1.5rem', fontWeight: 'normal' }}>Projects</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {data.projects.map((proj: any) => (
                    <div key={proj.id} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', breakInside: 'avoid' }}>
                      <div style={{ flex: 1 }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: 'bold', margin: '0 0 0.25rem 0' }}>{proj.title}</h3>
                        {proj.link && <a href={proj.link} style={{ color: '#111', fontSize: '0.85rem', display: 'block', marginBottom: '0.5rem', textDecoration: 'none', borderBottom: '1px solid #111', width: 'fit-content' }}>View Site →</a>}
                        <p style={{ color: '#111', lineHeight: '1.5', fontSize: '0.9rem', margin: 0 }}>{proj.description}</p>
                      </div>
                      {proj.link && (
                        <div style={{ textAlign: 'center', flexShrink: 0 }}>
                          <img 
                            src={`https://api.qrserver.com/v1/create-qr-code/?size=45x45&data=${encodeURIComponent(proj.link.startsWith('http') ? proj.link : 'https://' + proj.link)}`} 
                            alt="Project QR"
                            crossOrigin="anonymous"
                            style={{ width: '45px', height: '45px', border: '1px solid #000' }}
                          />
                          <div style={{ fontSize: '7px', marginTop: '2px', textTransform: 'uppercase', fontWeight: 'bold' }}>Link</div>
                        </div>
                      )}
                    </div>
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
