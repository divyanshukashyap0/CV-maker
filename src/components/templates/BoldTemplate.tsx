import React from 'react';
import type { ResumeData } from '../../types';
import { Mail, Phone, MapPin, User } from 'lucide-react';

interface TemplateProps {
  data: ResumeData;
}

export const BoldTemplate: React.FC<TemplateProps> = ({ data }) => {
  const primaryColor = '#e11d48'; // Rose 600
  const sidebarBg = '#0f172a'; // Slate 900

  return (
    <div style={{ 
      fontFamily: "'Outfit', sans-serif",
      color: '#1e293b', 
      display: 'flex',
      background: `linear-gradient(to right, ${sidebarBg} 300px, #fff 300px)`,
      boxSizing: 'border-box',
      padding: 0 // Edge-to-edge for PDF consistency
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&display=swap');
      `}</style>

      {/* Sidebar */}
      <aside style={{ 
        width: '300px', 
        flexShrink: 0,
        color: '#f8fafc',
        padding: '30px 25px',
        display: 'flex',
        flexDirection: 'column',
        gap: '25px'
      }}>
        {/* Profile Circle */}
        <div style={{ textAlign: 'center' }}>
          {data.personalDetails.profilePhoto ? (
            <img 
              src={data.personalDetails.profilePhoto} 
              alt="Profile" 
              crossOrigin="anonymous"
              style={{ width: '150px', height: '150px', borderRadius: '50%', objectFit: 'cover', border: `5px solid ${primaryColor}` }} 
            />
          ) : (
            <div style={{ width: '150px', height: '150px', borderRadius: '50%', backgroundColor: '#1e293b', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', border: `5px solid ${primaryColor}` }}>
              <User size={80} color="#64748b" />
            </div>
          )}
        </div>

        {/* Contact Info */}
        <section>
          <h2 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '2px', color: primaryColor, marginBottom: '12px', fontWeight: '800' }}>Contact</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', fontSize: '0.9rem' }}>
            {data.personalDetails.email && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ backgroundColor: primaryColor, padding: '6px', borderRadius: '4px' }}><Mail size={14} /></div>
                <span style={{ wordBreak: 'break-all' }}>{data.personalDetails.email}</span>
              </div>
            )}
            {data.personalDetails.phone && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ backgroundColor: primaryColor, padding: '6px', borderRadius: '4px' }}><Phone size={14} /></div>
                <span>{data.personalDetails.phone}</span>
              </div>
            )}
            {data.personalDetails.address && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ backgroundColor: primaryColor, padding: '6px', borderRadius: '4px' }}><MapPin size={14} /></div>
                <span>{data.personalDetails.address}</span>
              </div>
            )}
          </div>
        </section>

        {/* Education */}
        {data.education.length > 0 && (
          <section>
            <h2 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '2px', color: primaryColor, marginBottom: '12px', fontWeight: '800' }}>Education</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {data.education.map((edu: any) => (
                <div key={edu.id}>
                  <div style={{ fontWeight: '600', color: '#fff' }}>{edu.degree}</div>
                  <div style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '4px' }}>{edu.institution}</div>
                  <div style={{ fontSize: '0.8rem', color: primaryColor, marginTop: '2px' }}>{edu.startDate} – {edu.endDate}</div>
                </div>
              ))}
            </div>
          </section>
        )}


        {/* Skills */}
        {data.skills.length > 0 && (
          <section>
            <h2 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '2px', color: primaryColor, marginBottom: '12px', fontWeight: '800' }}>Skills</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {data.skills.map((skill: any) => (
                <span key={skill.id} style={{ padding: '4px 10px', backgroundColor: primaryColor, color: '#fff', fontSize: '0.8rem', borderRadius: '4px', fontWeight: '600' }}>
                  {skill.name}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Dynamic QR Codes for Side - Positioned below Skills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'center', paddingTop: '20px' }}>
           {data.personalDetails.linkedin && (
              <div style={{ textAlign: 'center' }}>
                <img src={`https://api.qrserver.com/v1/create-qr-code/?size=60x60&data=${encodeURIComponent(data.personalDetails.linkedin)}&color=f8fafc&bgcolor=0f172a`} alt="LI" crossOrigin="anonymous" style={{ width: '60px', height: '60px', border: '1px solid #334155' }} />
                <div style={{ fontSize: '0.6rem', marginTop: '4px' }}>LINKEDIN</div>
              </div>
           )}
           {data.personalDetails.github && (
              <div style={{ textAlign: 'center' }}>
                <img src={`https://api.qrserver.com/v1/create-qr-code/?size=60x60&data=${encodeURIComponent(data.personalDetails.github)}&color=f8fafc&bgcolor=0f172a`} alt="GH" crossOrigin="anonymous" style={{ width: '60px', height: '60px', border: '1px solid #334155' }} />
                <div style={{ fontSize: '0.6rem', marginTop: '4px' }}>GITHUB</div>
              </div>
           )}
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: '0.4in 0.4in' }}>
        <header style={{ marginBottom: '30px' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '800', margin: 0, color: sidebarBg, lineHeight: '1.2' }}>
            {data.personalDetails.name?.split(' ')[0]}<br/>
            <span style={{ color: primaryColor }}>{data.personalDetails.name?.split(' ').slice(1).join(' ')}</span>
          </h1>
        </header>

        {/* Summary */}
        {data.summary && (
          <section style={{ marginBottom: '25px' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '800', textTransform: 'uppercase', color: sidebarBg, marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '15px' }}>
              Professional Summary <div style={{ height: '2px', flex: 1, backgroundColor: '#e2e8f0' }}></div>
            </h2>
            <p style={{ fontSize: '1rem', lineHeight: '1.6', borderLeft: `5px solid ${primaryColor}`, paddingLeft: '20px', color: '#475569' }}>
              {data.summary}
            </p>
          </section>
        )}
        {/* Projects */}
        {data.projects.length > 0 && (
          <section style={{ marginBottom: '25px' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '800', textTransform: 'uppercase', color: sidebarBg, marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '15px' }}>
              Featured Projects <div style={{ height: '2px', flex: 1, backgroundColor: '#e2e8f0' }}></div>
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              {data.projects.map((proj: any) => (
                <div key={proj.id} style={{ border: '2px solid #f1f5f9', padding: '15px', borderRadius: '8px', backgroundColor: '#f8fafc', breakInside: 'avoid' }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '6px', color: sidebarBg }}>{proj.title}</h3>
                  <p style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '12px', lineHeight: '1.5', textAlign: 'justify' }}>{proj.description}</p>
                  {proj.link && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                      <a href={proj.link} style={{ color: primaryColor, fontSize: '0.85rem', fontWeight: '800', textDecoration: 'none', borderBottom: `2px solid ${primaryColor}` }}>View Project →</a>
                      <img src={`https://api.qrserver.com/v1/create-qr-code/?size=45x45&data=${encodeURIComponent(proj.link)}`} alt="QR" crossOrigin="anonymous" style={{ width: '40px', height: '40px', border: '1px solid #e2e8f0', padding: '2px', backgroundColor: 'white' }} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {data.experience.length > 0 && (
          <section style={{ marginBottom: '25px' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '800', textTransform: 'uppercase', color: sidebarBg, marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '15px' }}>
              Experience <div style={{ height: '2px', flex: 1, backgroundColor: '#e2e8f0' }}></div>
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {data.experience.map((exp: any) => (
                <div key={exp.id} style={{ breakInside: 'avoid' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '6px' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '600', margin: 0 }}>{exp.title}</h3>
                    <span style={{ fontWeight: '800', color: primaryColor }}>{exp.startDate} – {exp.endDate}</span>
                  </div>
                  <div style={{ fontWeight: '700', color: '#64748b', marginBottom: '6px' }}>{exp.company}</div>
                  <p style={{ margin: 0, color: '#1e293b', lineHeight: '1.5', fontSize: '0.9rem', textAlign: 'justify' }}>{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

      </main>
    </div>
  );
};
