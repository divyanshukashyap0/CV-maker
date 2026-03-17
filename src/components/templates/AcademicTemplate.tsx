import React from 'react';
import type { ResumeData } from '../../types';

interface TemplateProps {
  data: ResumeData;
}

export const AcademicTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div style={{ 
      fontFamily: "'EB Garamond', serif",
      color: '#1a1a1a', 
      backgroundColor: '#fff',
      boxSizing: 'border-box'
    }}>
      <div style={{ padding: '0.6in 0.75in' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,600;1,400&display=swap');
      `}</style>

      {/* Academic Header */}
      <header style={{ borderBottom: '1px solid #444', paddingBottom: '20px', marginBottom: '30px' }}>
        <h1 style={{ fontSize: '28pt', fontWeight: '400', margin: '0 0 10px 0', textTransform: 'uppercase' }}>{data.personalDetails.name || 'Full Name'}</h1>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', fontSize: '11pt' }}>
          <div>
            {data.personalDetails.address && <div>{data.personalDetails.address}</div>}
            {data.personalDetails.phone && <div>{data.personalDetails.phone}</div>}
            {data.personalDetails.email && <div>{data.personalDetails.email}</div>}
          </div>
          <div style={{ textAlign: 'right' }}>
            {data.personalDetails.linkedin && <div>LinkedIn: {data.personalDetails.linkedin}</div>}
            {data.personalDetails.github && <div>GitHub: {data.personalDetails.github}</div>}
            {data.personalDetails.profilePhoto && (
               <img src={data.personalDetails.profilePhoto} alt="User" crossOrigin="anonymous" style={{ width: '60px', height: '60px', marginTop: '10px', float: 'right' }} />
            )}
          </div>
        </div>
      </header>

      {/* Curriculum Vitae Sections */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
        {/* Education (Primary in Academic) */}
        {data.education.length > 0 && (
          <section>
            <h2 style={{ fontSize: '16pt', fontWeight: 'bold', fontStyle: 'italic', borderBottom: '1.5px solid #1a1a1a', marginBottom: '15px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Education</h2>
            {data.education.map((edu: any) => (
              <div key={edu.id} style={{ marginBottom: '15px', breakInside: 'avoid' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '12pt' }}>
                  <span>{edu.institution}</span>
                  <span>{edu.startDate} – {edu.endDate}</span>
                </div>
                <div style={{ fontStyle: 'italic', color: '#444' }}>{edu.degree}</div>
              </div>
            ))}
          </section>
        )}

        {/* Experience / Research / Teaching */}
        {data.experience.length > 0 && (
          <section>
            <h2 style={{ fontSize: '16pt', fontWeight: 'bold', fontStyle: 'italic', borderBottom: '1.5px solid #1a1a1a', marginBottom: '15px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Professional & Research Experience</h2>
            {data.experience.map((exp: any) => (
              <div key={exp.id} style={{ marginBottom: '20px', breakInside: 'avoid' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '12pt' }}>
                  <span>{exp.company}</span>
                  <span>{exp.startDate} – {exp.endDate}</span>
                </div>
                <div style={{ fontStyle: 'italic', marginBottom: '8px', color: '#444' }}>{exp.title}</div>
                <p style={{ margin: 0, textAlign: 'justify', lineHeight: '1.6' }}>{exp.description}</p>
              </div>
            ))}
          </section>
        )}

        {/* Projects / Publications */}
        {data.projects.length > 0 && (
          <section>
            <h2 style={{ fontSize: '16pt', fontWeight: 'bold', fontStyle: 'italic', borderBottom: '1.5px solid #1a1a1a', marginBottom: '15px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Publications & Projects</h2>
            {data.projects.map((proj: any) => (
              <div key={proj.id} style={{ marginBottom: '15px', breakInside: 'avoid' }}>
                <div style={{ fontWeight: 'bold' }}>{proj.title}</div>
                <p style={{ margin: '6px 0', textAlign: 'justify', lineHeight: '1.6' }}>{proj.description}</p>
                {proj.link && (
                  <div style={{ fontSize: '10pt', color: '#444', display: 'flex', alignItems: 'center', gap: '15px', border: '1px solid #eee', padding: '10px', borderRadius: '4px' }}>
                    <div style={{ flex: 1 }}>Available at: <a href={proj.link} style={{ color: '#1a1a1a', textDecoration: 'none', borderBottom: '1px solid #1a1a1a' }}>View Publication →</a></div>
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=45x45&data=${encodeURIComponent(proj.link.startsWith('http') ? proj.link : 'https://' + proj.link)}`} 
                      alt="QR" 
                      crossOrigin="anonymous" 
                      style={{ width: '45px', height: '45px', border: '1px solid #1a1a1a' }} 
                    />
                  </div>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Skills / Technical Proficiencies */}
        {data.skills.length > 0 && (
          <section>
            <h2 style={{ fontSize: '16pt', fontWeight: '600', fontStyle: 'italic', borderBottom: '0.5px solid #ccc', marginBottom: '15px' }}>Technical Proficiencies</h2>
            <p style={{ margin: 0 }}>
              {data.skills.map(skill => skill.name).join('; ')}
            </p>
          </section>
        )}

        {/* Certifications */}
        {data.certifications && data.certifications.length > 0 && (
          <section>
            <h2 style={{ fontSize: '16pt', fontWeight: '600', fontStyle: 'italic', borderBottom: '0.5px solid #ccc', marginBottom: '15px' }}>Certifications & Honors</h2>
            {data.certifications.map((cert: any) => (
              <div key={cert.id} style={{ marginBottom: '8px' }}>
                <span style={{ fontWeight: '600' }}>{cert.name}</span>, {cert.issuer} ({cert.date})
              </div>
            ))}
          </section>
        )}
      </div>
      </div>
    </div>
  );
};
