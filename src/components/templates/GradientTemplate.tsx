import React from 'react';
import type { ResumeData } from '../../types';
import { Mail, Phone, Linkedin } from 'lucide-react';

interface TemplateProps {
  data: ResumeData;
}

export const GradientTemplate: React.FC<TemplateProps> = ({ data }) => {
  const gradient = 'linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%)';

  return (
    <div style={{ 
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      color: '#1e293b', 
      backgroundColor: '#f8fafc',
      boxSizing: 'border-box',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
      `}</style>
      
      {/* Header with Gradient */}
      <header style={{ 
        background: gradient, 
        padding: '0.6in 0.5in', 
        color: 'white',
        borderRadius: '0 0 30px 30px',
        boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)',
        display: 'flex',
        gap: '30px',
        alignItems: 'center'
      }}>
        {data.personalDetails.profilePhoto && (
          <img 
            src={data.personalDetails.profilePhoto} 
            alt="User" 
            crossOrigin="anonymous"
            style={{ width: '120px', height: '120px', borderRadius: '30px', objectFit: 'cover', border: '4px solid rgba(255,255,255,0.3)' }} 
          />
        )}
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: '3rem', fontWeight: '800', margin: '0 0 10px 0', letterSpacing: '-0.02em' }}>
            {data.personalDetails.name || 'Your Name'}
          </h1>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', fontSize: '0.9rem', color: 'rgba(255,255,255,0.9)' }}>
            {data.personalDetails.email && <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Mail size={16} /> {data.personalDetails.email}</div>}
            {data.personalDetails.phone && <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Phone size={16} /> {data.personalDetails.phone}</div>}
            {data.personalDetails.linkedin && <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Linkedin size={16} /> {data.personalDetails.linkedin}</div>}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '15px' }}>
           {data.personalDetails.github && (
               <img src={`https://api.qrserver.com/v1/create-qr-code/?size=60x60&data=${encodeURIComponent(data.personalDetails.github)}&color=ffffff&bgcolor=6366f1`} alt="GH" crossOrigin="anonymous" style={{ width: '60px', height: '60px', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '12px', padding: '4px' }} />
           )}
        </div>
      </header>

      {/* Content */}
      <div style={{ padding: '0.4in 0.5in', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 300px', gap: '40px' }}>
        {/* Main Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          {/* Summary */}
          {data.summary && (
            <section>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '15px' }}>About Me</h2>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#475569', textAlign: 'justify', margin: 0 }}>{data.summary}</p>
            </section>
          )}

          {/* Experience */}
          {data.experience.length > 0 && (
            <section>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '20px' }}>Career Journey</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                {data.experience.map((exp: any) => (
                  <div key={exp.id} style={{ position: 'relative', paddingLeft: '30px', borderLeft: '2px solid #e2e8f0', breakInside: 'avoid' }}>
                    <div style={{ position: 'absolute', left: '-6px', top: '0', width: '10px', height: '10px', borderRadius: '50%', background: gradient }}></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: '701', margin: 0 }}>{exp.title}</h3>
                      <span style={{ fontSize: '0.85rem', fontWeight: '600', color: '#6366f1' }}>{exp.startDate} – {exp.endDate}</span>
                    </div>
                    <div style={{ color: '#64748b', fontWeight: '500', marginBottom: '10px' }}>{exp.company}</div>
                    <p style={{ margin: 0, color: '#475569', lineHeight: '1.6', textAlign: 'justify' }}>{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {data.projects.length > 0 && (
            <section>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '20px' }}>Portfolio</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {data.projects.map((proj: any) => (
                  <div key={proj.id} style={{ padding: '25px', borderRadius: '20px', backgroundColor: '#fff', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', border: '1px solid #f1f5f9', breakInside: 'avoid' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '10px' }}>{proj.title}</h3>
                    <p style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '20px', lineHeight: '1.6', textAlign: 'justify' }}>{proj.description}</p>
                    {proj.link && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <a href={proj.link} style={{ color: '#6366f1', fontSize: '0.85rem', fontWeight: '700', textDecoration: 'none', borderBottom: '2px solid #6366f1' }}>View Project</a>
                        <img 
                          src={`https://api.qrserver.com/v1/create-qr-code/?size=45x45&data=${encodeURIComponent(proj.link.startsWith('http') ? proj.link : 'https://' + proj.link)}`} 
                          alt="QR" 
                          crossOrigin="anonymous" 
                          style={{ width: '45px', height: '45px', borderRadius: '8px', border: '1px solid #f1f5f9', padding: '2px' }} 
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          {/* Skills */}
          {data.skills.length > 0 && (
            <section style={{ backgroundColor: '#fff', padding: '25px', borderRadius: '20px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', border: '1px solid #f1f5f9' }}>
               <h2 style={{ fontSize: '1.1rem', fontWeight: '800', marginBottom: '20px' }}>Skills</h2>
               <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                 {data.skills.map((skill: any) => (
                   <span key={skill.id} style={{ padding: '6px 14px', background: '#f1f5f9', borderRadius: '10px', fontSize: '0.85rem', fontWeight: '600', color: '#475569' }}>
                     {skill.name}
                   </span>
                 ))}
               </div>
            </section>
          )}

          {/* Education */}
          {data.education.length > 0 && (
            <section style={{ backgroundColor: '#fff', padding: '25px', borderRadius: '20px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', border: '1px solid #f1f5f9' }}>
               <h2 style={{ fontSize: '1.1rem', fontWeight: '800', marginBottom: '20px' }}>Education</h2>
               {data.education.map((edu: any) => (
                 <div key={edu.id} style={{ marginBottom: '15px' }}>
                   <div style={{ fontWeight: '701', fontSize: '0.95rem' }}>{edu.degree}</div>
                   <div style={{ fontSize: '0.9rem', color: '#64748b' }}>{edu.institution}</div>
                   <div style={{ fontSize: '0.8rem', color: '#6366f1', fontWeight: '600' }}>{edu.startDate} – {edu.endDate}</div>
                 </div>
               ))}
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
