import React from 'react';
import type { ResumeData } from '../../types';
import { Linkedin, Github } from 'lucide-react';

interface TemplateProps {
  data: ResumeData;
}

export const ClassicTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div style={{ 
      fontFamily: "'Times New Roman', Times, serif", 
      color: '#000', 
      backgroundColor: 'white',
      boxSizing: 'border-box'
    }}>
      <div style={{ padding: '0.6in 0.75in' }}>
      {/* Header */}
      <header style={{ textAlign: 'center', borderBottom: '2px solid #000', paddingBottom: '20px', marginBottom: '20px' }}>
        <h1 style={{ fontSize: '28pt', margin: '0 0 10px 0', textTransform: 'uppercase', letterSpacing: '2px' }}>
          {data.personalDetails.name || 'Your Name'}
        </h1>
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '15px', fontSize: '10pt' }}>
          {data.personalDetails.email && <span>{data.personalDetails.email}</span>}
          {data.personalDetails.phone && <span>{data.personalDetails.phone}</span>}
          {data.personalDetails.address && <span>{data.personalDetails.address}</span>}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginTop: '10px', fontSize: '9pt' }}>
          {data.personalDetails.linkedin && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Linkedin size={12} /> {data.personalDetails.linkedin}
            </div>
          )}
          {data.personalDetails.github && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Github size={12} /> {data.personalDetails.github}
            </div>
          )}
        </div>
      </header>

      {/* Profile Photo (Optional in Classic but supported) */}
      {data.personalDetails.profilePhoto && (
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <img 
            src={data.personalDetails.profilePhoto} 
            alt="Profile" 
            crossOrigin="anonymous"
            style={{ width: '100px', height: '100px', border: '1px solid #000', padding: '2px' }} 
          />
        </div>
      )}

      {/* Summary */}
      {data.summary && (
        <section style={{ marginBottom: '25px' }}>
          <h2 style={{ fontSize: '14pt', borderBottom: '1.5px solid #000', marginBottom: '10px', textTransform: 'uppercase', fontWeight: 'bold' }}>Professional Summary</h2>
          <p style={{ fontSize: '11pt', textAlign: 'justify', margin: 0 }}>{data.summary}</p>
        </section>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <section style={{ marginBottom: '25px' }}>
          <h2 style={{ fontSize: '14pt', borderBottom: '1.5px solid #000', marginBottom: '10px', textTransform: 'uppercase', fontWeight: 'bold' }}>Experience</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {data.experience.map((exp: any) => (
              <div key={exp.id} style={{ breakInside: 'avoid' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '12pt' }}>
                  <span>{exp.title}</span>
                  <span>{exp.startDate} – {exp.endDate}</span>
                </div>
                <div style={{ fontStyle: 'italic', marginBottom: '8px', fontSize: '11pt' }}>{exp.company}</div>
                <p style={{ fontSize: '11pt', margin: 0, textAlign: 'justify' }}>{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <section style={{ marginBottom: '25px' }}>
          <h2 style={{ fontSize: '14pt', borderBottom: '1.5px solid #000', marginBottom: '10px', textTransform: 'uppercase', fontWeight: 'bold' }}>Selected Projects</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {data.projects.map((proj: any) => (
              <div key={proj.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', breakInside: 'avoid' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 'bold', fontSize: '11pt' }}>
                    {proj.title} {proj.link && <span style={{ fontWeight: 'normal', fontSize: '10pt' }}>— <a href={proj.link} style={{ color: '#000', textDecoration: 'none', borderBottom: '1px solid #000' }}>View Work</a></span>}
                  </div>
                  <p style={{ fontSize: '11pt', margin: '4px 0 0 0', textAlign: 'justify' }}>{proj.description}</p>
                </div>
                {proj.link && (
                  <div style={{ marginLeft: '15px', textAlign: 'center' }}>
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=45x45&data=${encodeURIComponent(proj.link.startsWith('http') ? proj.link : 'https://' + proj.link)}`} 
                      alt="Project QR"
                      crossOrigin="anonymous"
                      style={{ width: '45px', height: '45px', border: '1px solid #000', padding: '1px' }}
                    />
                    <div style={{ fontSize: '7pt', fontWeight: 'bold', marginTop: '2px' }}>LINK</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
        {/* Education */}
        {data.education.length > 0 && (
          <section>
            <h2 style={{ fontSize: '14pt', borderBottom: '1px solid #000', marginBottom: '10px', textTransform: 'uppercase' }}>Education</h2>
            {data.education.map((edu: any) => (
              <div key={edu.id} style={{ marginBottom: '10px' }}>
                <div style={{ fontWeight: 'bold' }}>{edu.institution}</div>
                <div>{edu.degree}</div>
                <div style={{ fontSize: '10pt' }}>{edu.startDate} – {edu.endDate}</div>
              </div>
            ))}
          </section>
        )}

        {/* Skills */}
        {data.skills.length > 0 && (
          <section>
            <h2 style={{ fontSize: '14pt', borderBottom: '1px solid #000', marginBottom: '10px', textTransform: 'uppercase' }}>Skills</h2>
            <div style={{ fontSize: '11pt' }}>
              {data.skills.map(skill => skill.name).join(', ')}
            </div>
          </section>
        )}
      </div>
      </div>
    </div>
  );
};
