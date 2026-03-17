import React from 'react';
import type { ResumeData } from '../../types';
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';

interface TemplateProps {
  data: ResumeData;
}

export const CreativeTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div style={{ 
      fontFamily: "'Poppins', 'Inter', sans-serif", 
      color: '#fff', 
      background: 'linear-gradient(to right, #1e293b 35%, #0f172a 35%)', 
      display: 'flex', 
      boxSizing: 'border-box', 
      width: '100%' 
    }}>
      {/* Root layout wrapper - No padding for edge-to-edge sidebar color */}
      <div style={{ display: 'flex', width: '100%' }}>
        <div style={{ display: 'flex', width: '100%' }}>
          {/* Left Sidebar */}
          <div style={{ width: '35%', padding: '0.6in 0.4in', borderRight: '1px solid #334155' }}>
            {/* Profile */}
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              {data.personalDetails.profilePhoto ? (
                <img 
                  src={data.personalDetails.profilePhoto} 
                  alt="Profile" 
                  crossOrigin="anonymous"
                  style={{ width: '150px', height: '150px', borderRadius: '50%', objectFit: 'cover', border: '4px solid #38bdf8', marginBottom: '1rem' }} 
                />
              ) : (
                <div style={{ width: '150px', height: '150px', borderRadius: '50%', backgroundColor: '#38bdf8', display: 'inline-block', marginBottom: '1rem', border: '4px solid #0f172a' }}></div>
              )}
              <h1 style={{ fontSize: '2rem', margin: '0 0 0.5rem 0', fontWeight: 'bold', color: '#f8fafc', lineHeight: '1.2' }}>
                {data.personalDetails.name || 'Your Name'}
              </h1>
            </div>

            {/* Contact Info */}
            <div style={{ marginBottom: '3rem' }}>
              <h2 style={{ fontSize: '1.1rem', color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1.5rem', borderBottom: '2px solid #334155', paddingBottom: '0.5rem' }}>Contact</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.9rem', color: '#cbd5e1' }}>
                {data.personalDetails.email && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Mail size={16} color="#38bdf8" /> <span style={{ wordBreak: 'break-all' }}>{data.personalDetails.email}</span>
                  </div>
                )}
                {data.personalDetails.phone && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Phone size={16} color="#38bdf8" /> <span>{data.personalDetails.phone}</span>
                  </div>
                )}
                {data.personalDetails.address && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <MapPin size={16} color="#38bdf8" /> <span>{data.personalDetails.address}</span>
                  </div>
                )}
                {data.personalDetails.linkedin && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Linkedin size={16} color="#38bdf8" /> <span style={{ wordBreak: 'break-all' }}>{data.personalDetails.linkedin}</span>
                  </div>
                )}
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', justifyContent: 'center' }}>
                {data.personalDetails.linkedin && (
                  <div style={{ textAlign: 'center' }}>
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=70x70&data=${encodeURIComponent(data.personalDetails.linkedin.startsWith('http') ? data.personalDetails.linkedin : 'https://' + data.personalDetails.linkedin)}`} 
                      alt="LinkedIn QR"
                      crossOrigin="anonymous"
                      style={{ width: '70px', height: '70px', border: '2px solid #38bdf8', borderRadius: '4px', backgroundColor: 'white' }}
                    />
                    <div style={{ fontSize: '9px', marginTop: '4px', color: '#38bdf8', fontWeight: 'bold' }}>LINKEDIN</div>
                  </div>
                )}
                {data.personalDetails.github && (
                  <div style={{ textAlign: 'center' }}>
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=70x70&data=${encodeURIComponent(data.personalDetails.github.startsWith('http') ? data.personalDetails.github : 'https://' + data.personalDetails.github)}`} 
                      alt="GitHub QR"
                      crossOrigin="anonymous"
                      style={{ width: '70px', height: '70px', border: '2px solid #38bdf8', borderRadius: '4px', backgroundColor: 'white' }}
                    />
                    <div style={{ fontSize: '9px', marginTop: '4px', color: '#38bdf8', fontWeight: 'bold' }}>GITHUB</div>
                  </div>
                )}
              </div>
            </div>

            {/* Skills */}
            {data.skills.length > 0 && (
              <div style={{ marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '1.1rem', color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1.5rem', borderBottom: '2px solid #334155', paddingBottom: '0.5rem' }}>Skills</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {data.skills.map((skill: any) => (
                    <div key={skill.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#38bdf8' }}></div>
                      <span style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Education */}
            {data.education.length > 0 && (
              <div>
                <h2 style={{ fontSize: '1.1rem', color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1.5rem', borderBottom: '2px solid #334155', paddingBottom: '0.5rem' }}>Education</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {data.education.map((edu: any) => (
                    <div key={edu.id}>
                      <h3 style={{ fontSize: '0.95rem', fontWeight: 'bold', margin: '0 0 0.25rem 0', color: '#f8fafc' }}>{edu.degree}</h3>
                      <div style={{ color: '#94a3b8', fontSize: '0.85rem', marginBottom: '0.25rem' }}>{edu.institution}</div>
                      <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{edu.startDate} - {edu.endDate}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Main Content */}
          <div style={{ width: '65%', padding: '0.6in 0.5in', backgroundColor: '#0f172a' }}>
            {/* Summary */}
            {data.summary && (
              <section style={{ marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '1.5rem', color: '#f8fafc', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ display: 'block', width: '30px', height: '4px', backgroundColor: '#38bdf8' }}></span>
                  Profile
                </h2>
                <p style={{ fontSize: '1rem', lineHeight: '1.7', color: '#cbd5e1', margin: 0, textAlign: 'justify' }}>{data.summary}</p>
              </section>
            )}

            {/* Projects */}
            {data.projects.length > 0 && (
              <section style={{ marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '1.5rem', color: '#f8fafc', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ display: 'block', width: '30px', height: '4px', backgroundColor: '#38bdf8' }}></span>
                  Projects
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  {data.projects.map((proj: any) => (
                    <div key={proj.id} style={{ backgroundColor: '#1e293b', padding: '1.5rem', borderRadius: '8px', border: '1px solid #334155', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', breakInside: 'avoid' }}>
                      <div>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', margin: '0 0 0.5rem 0', color: '#f8fafc' }}>{proj.title}</h3>
                        {proj.link && <a href={proj.link} style={{ color: '#38bdf8', fontSize: '0.85rem', display: 'block', marginBottom: '0.75rem', textDecoration: 'none', borderBottom: '1px solid #38bdf8', width: 'fit-content' }}>View Site →</a>}
                        <p style={{ color: '#cbd5e1', lineHeight: '1.5', fontSize: '0.9rem', margin: '0 0 1rem 0' }}>{proj.description}</p>
                      </div>
                      {proj.link && (
                        <div style={{ alignSelf: 'flex-end', marginTop: 'auto' }}>
                          <img 
                            src={`https://api.qrserver.com/v1/create-qr-code/?size=40x40&data=${encodeURIComponent(proj.link.startsWith('http') ? proj.link : 'https://' + proj.link)}`} 
                            alt="Project QR"
                            crossOrigin="anonymous"
                            style={{ width: '40px', height: '40px', border: '1px solid #38bdf8', borderRadius: '4px', backgroundColor: 'white', padding: '2px' }}
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Experience */}
            {data.experience.length > 0 && (
              <section style={{ marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '1.5rem', color: '#f8fafc', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ display: 'block', width: '30px', height: '4px', backgroundColor: '#38bdf8' }}></span>
                  Experience
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                  {data.experience.map((exp: any) => (
                    <div key={exp.id} style={{ position: 'relative', paddingLeft: '1.5rem', borderLeft: '2px solid #334155', breakInside: 'avoid' }}>
                      <div style={{ position: 'absolute', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#38bdf8', left: '-7px', top: '5px' }}></div>
                      <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: '0 0 0.25rem 0', color: '#f8fafc' }}>{exp.title}</h3>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                        <span style={{ color: '#38bdf8', fontWeight: '500', fontSize: '0.95rem' }}>{exp.company}</span>
                        <span style={{ fontSize: '0.85rem', color: '#cbd5e1', fontStyle: 'italic' }}>{exp.startDate} - {exp.endDate}</span>
                      </div>
                      <p style={{ color: '#cbd5e1', lineHeight: '1.6', fontSize: '0.95rem', margin: 0, textAlign: 'justify' }}>{exp.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
            {/* Certifications */}
            {data.certifications.length > 0 && (
              <section>
                <h2 style={{ fontSize: '1.5rem', color: '#f8fafc', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ display: 'block', width: '30px', height: '4px', backgroundColor: '#38bdf8' }}></span>
                  Certifications
                </h2>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  {data.certifications.map((cert: any) => (
                    <div key={cert.id} style={{ backgroundColor: '#1e293b', padding: '0.75rem 1.25rem', borderRadius: '4px', border: '1px solid #334155' }}>
                      <h3 style={{ fontSize: '0.95rem', fontWeight: 'bold', margin: '0 0 0.25rem 0', color: '#f8fafc' }}>{cert.name}</h3>
                      <div style={{ color: '#94a3b8', fontSize: '0.85rem' }}>{cert.issuer} <span style={{ color: '#64748b' }}>({cert.date})</span></div>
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
