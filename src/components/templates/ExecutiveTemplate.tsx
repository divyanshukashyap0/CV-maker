import React from 'react';
import type { ResumeData } from '../../types';
import { Github, ExternalLink, Linkedin } from 'lucide-react';

interface TemplateProps {
  data: ResumeData;
}

export const ExecutiveTemplate: React.FC<TemplateProps> = ({ data }) => {
  const accentColor = '#1e293b'; // Slate 800
  const secondaryColor = '#64748b'; // Slate 500

  return (
    <div style={{ 
      fontFamily: "'Playfair Display', serif",
      color: '#1a1a1a', 
      backgroundColor: '#f8fafc',
      padding: 0,
      boxSizing: 'border-box',
      border: `20px solid ${accentColor}`
    }}>
      <div style={{ padding: '0.6in 0.7in' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Inter:wght@300;400;600&display=swap');
      `}</style>
      
      {/* Header */}
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ 
          fontSize: '3rem', 
          margin: '0 0 10px 0', 
          fontWeight: '700', 
          letterSpacing: '-0.02em',
          fontFamily: "'Playfair Display', serif",
          color: accentColor
        }}>
          {data.personalDetails.name || 'Your Name'}
        </h1>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          flexWrap: 'wrap', 
          gap: '20px', 
          fontSize: '0.9rem', 
          color: secondaryColor,
          fontFamily: "'Inter', sans-serif",
          textTransform: 'uppercase',
          letterSpacing: '1px'
        }}>
          {data.personalDetails.email && <span>{data.personalDetails.email}</span>}
          {data.personalDetails.phone && <span>{data.personalDetails.phone}</span>}
          {data.personalDetails.address && <span>{data.personalDetails.address}</span>}
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px', fontFamily: "'Inter', sans-serif" }}>
        {/* Main Section */}
        <div>
          {/* Summary */}
          {data.summary && (
            <section style={{ marginBottom: '35px' }}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: accentColor, borderBottom: `2px solid ${accentColor}`, paddingBottom: '5px', marginBottom: '15px', textTransform: 'uppercase', letterSpacing: '1px' }}>Executive Summary</h2>
              <p style={{ color: '#1a1a1a', lineHeight: '1.7', fontSize: '1rem', textAlign: 'justify', margin: 0 }}>{data.summary}</p>
            </section>
          )}

          {/* Experience */}
          {data.experience.length > 0 && (
            <section style={{ marginBottom: '35px' }}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: accentColor, borderBottom: `2px solid ${accentColor}`, paddingBottom: '5px', marginBottom: '15px', textTransform: 'uppercase', letterSpacing: '1px' }}>Professional Experience</h2>
              {data.experience.map((exp: any) => (
                <div key={exp.id} style={{ marginBottom: '25px', breakInside: 'avoid' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '600', margin: 0 }}>{exp.title}</h3>
                    <span style={{ fontSize: '0.9rem', color: secondaryColor, fontWeight: 'bold' }}>{exp.startDate} – {exp.endDate}</span>
                  </div>
                  <div style={{ color: secondaryColor, marginBottom: '10px', fontSize: '1rem', fontWeight: '500' }}>{exp.company}</div>
                  <p style={{ margin: 0, fontSize: '0.95rem', color: '#1a1a1a', lineHeight: '1.6', textAlign: 'justify' }}>{exp.description}</p>
                </div>
              ))}
            </section>
          )}

          {/* Projects */}
          {data.projects.length > 0 && (
            <section>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: accentColor, borderBottom: `2px solid ${accentColor}`, paddingBottom: '5px', marginBottom: '15px', textTransform: 'uppercase', letterSpacing: '1px' }}>Strategic Initiatives</h2>
              {data.projects.map((proj: any) => (
                <div key={proj.id} style={{ marginBottom: '20px', display: 'flex', gap: '20px', breakInside: 'avoid' }}>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: '600', margin: '0 0 5px 0' }}>{proj.title}</h3>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: '#1a1a1a', lineHeight: '1.5', textAlign: 'justify' }}>{proj.description}</p>
                    {proj.link && <a href={proj.link} style={{ color: accentColor, fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '5px', textDecoration: 'none', borderBottom: `1px solid ${accentColor}`, width: 'fit-content' }}><ExternalLink size={12}/> View Case Study</a>}
                  </div>
                  {proj.link && (
                    <div style={{ textAlign: 'center', flexShrink: 0 }}>
                      <img 
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=50x50&data=${encodeURIComponent(proj.link.startsWith('http') ? proj.link : 'https://' + proj.link)}&color=1e293b`} 
                        alt="Project QR"
                        crossOrigin="anonymous"
                        style={{ width: '45px', height: '45px', border: `1px solid ${accentColor}` }}
                      />
                      <div style={{ fontSize: '8px', color: secondaryColor, marginTop: '2px', fontWeight: 'bold' }}>PROJECT</div>
                    </div>
                  )}
                </div>
              ))}
            </section>
          )}
        </div>

        {/* Sidebar */}
        <div>
          {/* Profile Photo */}
          {data.personalDetails.profilePhoto && (
            <div style={{ marginBottom: '30px', textAlign: 'center' }}>
              <img 
                src={data.personalDetails.profilePhoto} 
                alt="Profile" 
                crossOrigin="anonymous"
                style={{ width: '100%', borderRadius: '2px', filter: 'grayscale(50%)', objectFit: 'cover', border: `4px solid white`, boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} 
              />
            </div>
          )}

          {/* Contact Icons */}
          <div style={{ marginBottom: '30px', padding: '20px', backgroundColor: '#fff', border: '1px solid #e2e8f0' }}>
             <h4 style={{ margin: '0 0 15px 0', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', borderBottom: '1px solid #e2e8f0', paddingBottom: '5px' }}>Connectivity</h4>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.85rem' }}>
                {data.personalDetails.linkedin && <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Linkedin size={14} /> Profile</div>}
                {data.personalDetails.github && <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Github size={14} /> Repository</div>}
             </div>
             
             <div style={{ marginTop: '20px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
                {data.personalDetails.linkedin && (
                  <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=60x60&data=${encodeURIComponent(data.personalDetails.linkedin)}`} 
                    alt="LinkedIn" 
                    crossOrigin="anonymous"
                    style={{ width: '60px', height: '60px', opacity: 0.8 }}
                  />
                )}
                {data.personalDetails.github && (
                  <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=60x60&data=${encodeURIComponent(data.personalDetails.github)}`} 
                    alt="GitHub" 
                    crossOrigin="anonymous"
                    style={{ width: '60px', height: '60px', opacity: 0.8 }}
                  />
                )}
             </div>
          </div>

          {/* Education */}
          {data.education.length > 0 && (
            <section style={{ marginBottom: '30px' }}>
              <h2 style={{ fontSize: '1rem', fontWeight: '600', color: accentColor, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '15px' }}>Academic Background</h2>
              {data.education.map((edu: any) => (
                <div key={edu.id} style={{ marginBottom: '15px' }}>
                  <div style={{ fontWeight: '600', fontSize: '0.95rem' }}>{edu.institution}</div>
                  <div style={{ fontSize: '0.9rem', color: '#444' }}>{edu.degree}</div>
                  <div style={{ fontSize: '0.8rem', color: secondaryColor }}>{edu.startDate} – {edu.endDate}</div>
                </div>
              ))}
            </section>
          )}

          {/* Skills */}
          {data.skills.length > 0 && (
            <section>
              <h2 style={{ fontSize: '1rem', fontWeight: '600', color: accentColor, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '15px' }}>Core Competencies</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {data.skills.map((skill: any) => (
                  <div key={skill.id} style={{ fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '6px', height: '6px', backgroundColor: accentColor, borderRadius: '50%' }}></div>
                    {skill.name}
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
