import React from 'react';
import type { ResumeData } from '../../types';
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';

interface TemplateProps {
  data: ResumeData;
}

export const ModernTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif", color: '#333', display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      {/* Header */}
      <header style={{ backgroundColor: '#4F46E5', color: 'white', padding: '0.6in 0.5in', display: 'flex', gap: '2rem', alignItems: 'center' }}>
        {data.personalDetails.profilePhoto && (
          <img 
            src={data.personalDetails.profilePhoto} 
            alt="Profile" 
            crossOrigin="anonymous"
            style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', border: '4px solid white' }} 
          />
        )}
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: '2.5rem', margin: '0 0 0.5rem 0', fontWeight: 'bold' }}>{data.personalDetails.name || 'Your Name'}</h1>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.9rem', marginTop: '1rem' }}>
            {data.personalDetails.email && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Mail size={16} /> {data.personalDetails.email}
              </div>
            )}
            {data.personalDetails.phone && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Phone size={16} /> {data.personalDetails.phone}
              </div>
            )}
            {data.personalDetails.address && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <MapPin size={16} /> {data.personalDetails.address}
              </div>
            )}
            {data.personalDetails.linkedin && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Linkedin size={16} /> {data.personalDetails.linkedin}
              </div>
            )}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          {data.personalDetails.linkedin && (
            <div style={{ textAlign: 'center' }}>
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=60x60&data=${encodeURIComponent(data.personalDetails.linkedin.startsWith('http') ? data.personalDetails.linkedin : 'https://' + data.personalDetails.linkedin)}`} 
                alt="LinkedIn QR"
                crossOrigin="anonymous"
                style={{ width: '60px', height: '60px', border: '2px solid white', borderRadius: '4px', backgroundColor: 'white' }}
              />
              <div style={{ fontSize: '10px', marginTop: '2px', fontWeight: 'bold' }}>LinkedIn</div>
            </div>
          )}
          {data.personalDetails.github && (
            <div style={{ textAlign: 'center' }}>
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=60x60&data=${encodeURIComponent(data.personalDetails.github.startsWith('http') ? data.personalDetails.github : 'https://' + data.personalDetails.github)}`} 
                alt="GitHub QR"
                crossOrigin="anonymous"
                style={{ width: '60px', height: '60px', border: '2px solid white', borderRadius: '4px', backgroundColor: 'white' }}
              />
              <div style={{ fontSize: '10px', marginTop: '2px', fontWeight: 'bold' }}>GitHub</div>
            </div>
          )}
        </div>
      </header>

      {/* Content */}
      <div style={{ display: 'flex', flex: 1, padding: '0.4in 0.5in', gap: '2rem' }}>
        {/* Main Column */}
        <div style={{ flex: '2' }}>
          {data.summary && (
            <section style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.25rem', color: '#4F46E5', borderBottom: '2px solid #E5E7EB', paddingBottom: '0.5rem', marginBottom: '1rem', fontWeight: 'bold' }}>PROFILE</h2>
              <p style={{ lineHeight: '1.6', color: '#4B5563', margin: 0 }}>{data.summary}</p>
            </section>
          )}


          {data.projects.length > 0 && (
            <section style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.25rem', color: '#4F46E5', borderBottom: '2px solid #E5E7EB', paddingBottom: '0.5rem', marginBottom: '1rem', fontWeight: 'bold' }}>PROJECTS</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {data.projects.map((proj: any) => (
                  <div key={proj.id} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', breakInside: 'avoid' }}>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: '600', margin: '0 0 0.25rem 0' }}>{proj.title}</h3>
                      {proj.link && <a href={proj.link} style={{ color: '#4F46E5', fontSize: '0.875rem', display: 'block', marginBottom: '0.5rem', textDecoration: 'none', borderBottom: '1px solid #4F46E5', width: 'fit-content' }}>View Project →</a>}
                      <p style={{ color: '#4B5563', lineHeight: '1.5', fontSize: '0.9rem', margin: 0 }}>{proj.description}</p>
                    </div>
                    {proj.link && (
                      <div style={{ textAlign: 'center', flexShrink: 0 }}>
                        <img 
                          src={`https://api.qrserver.com/v1/create-qr-code/?size=45x45&data=${encodeURIComponent(proj.link.startsWith('http') ? proj.link : 'https://' + proj.link)}`} 
                          alt="Project QR"
                          crossOrigin="anonymous"
                          style={{ width: '45px', height: '45px', border: '1px solid #E5E7EB', borderRadius: '4px', backgroundColor: 'white' }}
                        />
                        <div style={{ fontSize: '8px', color: '#6B7280', marginTop: '2px' }}>Project Link</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.experience.length > 0 && (
            <section style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.25rem', color: '#4F46E5', borderBottom: '2px solid #E5E7EB', paddingBottom: '0.5rem', marginBottom: '1rem', fontWeight: 'bold' }}>EXPERIENCE</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {data.experience.map((exp: any) => (
                  <div key={exp.id} style={{ breakInside: 'avoid' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.25rem' }}>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: '600', margin: 0 }}>{exp.title}</h3>
                      <span style={{ fontSize: '0.875rem', color: '#6B7280' }}>{exp.startDate} - {exp.endDate}</span>
                    </div>
                    <div style={{ color: '#4F46E5', fontWeight: '500', marginBottom: '0.5rem' }}>{exp.company}</div>
                    <p style={{ color: '#4B5563', lineHeight: '1.5', fontSize: '0.9rem', margin: 0 }}>{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar Column */}
        <div style={{ flex: '1' }}>
          {data.education.length > 0 && (
            <section style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.25rem', color: '#4F46E5', borderBottom: '2px solid #E5E7EB', paddingBottom: '0.5rem', marginBottom: '1rem', fontWeight: 'bold' }}>EDUCATION</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {data.education.map((edu: any) => (
                  <div key={edu.id}>
                    <h3 style={{ fontSize: '1rem', fontWeight: '600', margin: '0 0 0.25rem 0' }}>{edu.degree}</h3>
                    <div style={{ color: '#4F46E5', fontSize: '0.9rem', marginBottom: '0.25rem' }}>{edu.institution}</div>
                    <span style={{ fontSize: '0.8rem', color: '#6B7280', display: 'block' }}>{edu.startDate} - {edu.endDate}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.skills.length > 0 && (
            <section style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.25rem', color: '#4F46E5', borderBottom: '2px solid #E5E7EB', paddingBottom: '0.5rem', marginBottom: '1rem', fontWeight: 'bold' }}>SKILLS</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {data.skills.map((skill: any) => (
                  <span key={skill.id} style={{ backgroundColor: '#EEF2FF', color: '#4F46E5', padding: '0.25rem 0.75rem', borderRadius: '16px', fontSize: '0.875rem' }}>
                    {skill.name}
                  </span>
                ))}
              </div>
            </section>
          )}

          {data.certifications.length > 0 && (
            <section style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.25rem', color: '#4F46E5', borderBottom: '2px solid #E5E7EB', paddingBottom: '0.5rem', marginBottom: '1rem', fontWeight: 'bold' }}>CERTIFICATIONS</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {data.certifications.map((cert: any) => (
                  <div key={cert.id}>
                    <h3 style={{ fontSize: '1rem', fontWeight: '600', margin: '0 0 0.25rem 0' }}>{cert.name}</h3>
                    <div style={{ color: '#6B7280', fontSize: '0.9rem' }}>{cert.issuer}</div>
                    <span style={{ fontSize: '0.8rem', color: '#9CA3AF' }}>{cert.date}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
