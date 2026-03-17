import React from 'react';
import type { ResumeData } from '../../types';
// No icons used directly as components here, removing unused import

interface TemplateProps {
  data: ResumeData;
}

export const ElegantTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div style={{ 
      fontFamily: "'Cormorant Garamond', serif",
      color: '#2c3e50', 
      backgroundColor: '#fffcf9',
      padding: 0,
      boxSizing: 'border-box',
      lineHeight: '1.7'
    }}>
      <div style={{ padding: '0.6in 0.7in' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=Montserrat:wght@300;400&display=swap');
      `}</style>

      {/* Header */}
      <header style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h1 style={{ 
          fontSize: '3rem', 
          margin: '0 0 15px 0', 
          fontWeight: '300', 
          fontFamily: "'Cormorant Garamond', serif",
          letterSpacing: '4px',
          textTransform: 'uppercase'
        }}>
          {data.personalDetails.name || 'Your Name'}
        </h1>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          flexWrap: 'wrap', 
          gap: '30px', 
          fontSize: '0.8rem', 
          fontFamily: "'Montserrat', sans-serif",
          textTransform: 'uppercase',
          letterSpacing: '2px',
          color: '#7f8c8d'
        }}>
          {data.personalDetails.email && <span>{data.personalDetails.email}</span>}
          {data.personalDetails.phone && <span>{data.personalDetails.phone}</span>}
          {data.personalDetails.address && <span>{data.personalDetails.address}</span>}
        </div>
      </header>

      {/* Main Layout */}
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {/* Profile Photo */}
        {data.personalDetails.profilePhoto && (
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <img 
              src={data.personalDetails.profilePhoto} 
              alt="User" 
              crossOrigin="anonymous"
              style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', border: '1px solid #dcdde1', padding: '5px' }} 
            />
          </div>
        )}

        {/* Summary */}
        {data.summary && (
          <section style={{ marginBottom: '40px', textAlign: 'center' }}>
            <p style={{ fontSize: '1.2rem', fontStyle: 'italic', color: '#34495e', margin: '0 auto', maxWidth: '600px', lineHeight: '1.8' }}>
              "{data.summary}"
            </p>
          </section>
        )}

        {/* Sections */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '40px' }}>
          {/* Experience */}
          {data.experience.length > 0 && (
            <section>
              <h2 style={{ fontSize: '1.4rem', fontWeight: '400', borderBottom: '1px solid #dcdde1', paddingBottom: '8px', marginBottom: '25px', textTransform: 'uppercase', letterSpacing: '2px', textAlign: 'center' }}>Professional Experience</h2>
              {data.experience.map((exp: any) => (
                <div key={exp.id} style={{ marginBottom: '30px', textAlign: 'center', breakInside: 'avoid' }}>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: '600', margin: '0 0 6px 0' }}>{exp.title}</h3>
                  <div style={{ color: '#7f8c8d', fontSize: '0.9rem', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '500' }}>{exp.company} | {exp.startDate} – {exp.endDate}</div>
                  <p style={{ fontSize: '1rem', color: '#2c3e50', maxWidth: '700px', margin: '0 auto', textAlign: 'justify' }}>{exp.description}</p>
                </div>
              ))}
            </section>
          )}

          {/* Education */}
          {data.education.length > 0 && (
            <section>
              <h2 style={{ fontSize: '1.4rem', fontWeight: '400', borderBottom: '1px solid #dcdde1', paddingBottom: '8px', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '2px', textAlign: 'center' }}>Education</h2>
              {data.education.map((edu: any) => (
                <div key={edu.id} style={{ marginBottom: '15px', textAlign: 'center' }}>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: '600', margin: '0 0 2px 0' }}>{edu.institution}</h3>
                  <div style={{ color: '#34495e' }}>{edu.degree}</div>
                  <div style={{ fontSize: '0.9rem', color: '#7f8c8d' }}>{edu.startDate} – {edu.endDate}</div>
                </div>
              ))}
            </section>
          )}

          {/* Projects */}
          {data.projects.length > 0 && (
            <section>
              <h2 style={{ fontSize: '1.4rem', fontWeight: '400', borderBottom: '1px solid #dcdde1', paddingBottom: '8px', marginBottom: '25px', textTransform: 'uppercase', letterSpacing: '2px', textAlign: 'center' }}>Selected Work</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
                {data.projects.map((proj: any) => (
                  <div key={proj.id} style={{ textAlign: 'center', padding: '20px', border: '1px solid #f1f2f6', backgroundColor: '#fff', breakInside: 'avoid' }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: '600', margin: '0 0 10px 0' }}>{proj.title}</h3>
                    <p style={{ fontSize: '0.9rem', color: '#2c3e50', marginBottom: '15px', textAlign: 'justify' }}>{proj.description}</p>
                    {proj.link && (
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                        <a href={proj.link} style={{ color: '#2c3e50', fontSize: '0.8rem', textDecoration: 'none', borderBottom: '1px solid #2c3e50', paddingBottom: '2px' }}>Explore Work</a>
                        <img 
                          src={`https://api.qrserver.com/v1/create-qr-code/?size=45x45&data=${encodeURIComponent(proj.link.startsWith('http') ? proj.link : 'https://' + proj.link)}`} 
                          alt="Project QR"
                          crossOrigin="anonymous"
                          style={{ width: '45px', height: '45px', opacity: 0.7 }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Skills */}
          {data.skills.length > 0 && (
            <section style={{ textAlign: 'center' }}>
              <h2 style={{ fontSize: '1.4rem', fontWeight: '400', borderBottom: '1px solid #dcdde1', paddingBottom: '8px', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '2px' }}>Expertise</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '15px', fontSize: '1rem', letterSpacing: '1px' }}>
                {data.skills.map(skill => (
                  <span key={skill.id}>{skill.name}</span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Footer Socials */}
      <footer style={{ marginTop: '60px', borderTop: '1px solid #dcdde1', paddingTop: '30px', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
          {data.personalDetails.linkedin && (
             <div style={{ textAlign: 'center' }}>
               <img src={`https://api.qrserver.com/v1/create-qr-code/?size=50x50&data=${encodeURIComponent(data.personalDetails.linkedin)}`} alt="LI" crossOrigin="anonymous" style={{ width: '50px', height: '50px', opacity: 0.5 }} />
               <div style={{ fontSize: '0.6rem', marginTop: '4px', textTransform: 'uppercase' }}>LinkedIn</div>
             </div>
          )}
          {data.personalDetails.github && (
             <div style={{ textAlign: 'center' }}>
               <img src={`https://api.qrserver.com/v1/create-qr-code/?size=50x50&data=${encodeURIComponent(data.personalDetails.github)}`} alt="GH" crossOrigin="anonymous" style={{ width: '50px', height: '50px', opacity: 0.5 }} />
               <div style={{ fontSize: '0.6rem', marginTop: '4px', textTransform: 'uppercase' }}>GitHub</div>
             </div>
          )}
        </div>
      </footer>
      </div>
    </div>
  );
};
