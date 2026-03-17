import React from 'react';
import type { ResumeData } from '../../types';
import { Terminal, Cpu, Code, Github, Linkedin, Mail, Phone } from 'lucide-react';

interface TemplateProps {
  data: ResumeData;
}

export const TechTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div style={{ 
      fontFamily: "'Courier New', Courier, monospace", 
      color: '#00ff41', 
      backgroundColor: '#0a0a0a',
      boxSizing: 'border-box',
      lineHeight: '1.6'
    }}>
      <div style={{ padding: '0.6in 0.7in' }}>
      {/* Header / Terminal Prompt */}
      <header style={{ borderBottom: '1px solid #00ff41', paddingBottom: '20px', marginBottom: '30px' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '10px' }}>
          $ whois {data.personalDetails.name?.replace(/\s+/g, '_').toLowerCase() || 'candidate'}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px', fontSize: '0.9rem', color: '#00cc33' }}>
          {data.personalDetails.email && <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Mail size={14} /> {data.personalDetails.email}</div>}
          {data.personalDetails.phone && <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Phone size={14} /> {data.personalDetails.phone}</div>}
          {data.personalDetails.linkedin && <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Linkedin size={14} /> {data.personalDetails.linkedin}</div>}
          {data.personalDetails.github && <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Github size={14} /> {data.personalDetails.github}</div>}
        </div>
      </header>

      {/* Profile Photo (Retro style) */}
      {data.personalDetails.profilePhoto && (
        <div style={{ float: 'right', marginLeft: '20px', marginBottom: '20px', border: '1px solid #00ff41', padding: '4px' }}>
          <img 
            src={data.personalDetails.profilePhoto} 
            alt="User" 
            crossOrigin="anonymous"
            style={{ width: '80px', height: '80px', filter: 'grayscale(100%) contrast(150%) brightness(80%)', objectFit: 'cover' }} 
          />
        </div>
      )}

      {/* Main Content */}
      <div style={{ clear: 'both' }}>
        {/* Summary */}
        {data.summary && (
          <section style={{ marginBottom: '30px' }}>
            <div style={{ color: '#fff', fontWeight: 'bold', marginBottom: '12px' }}><Terminal size={16} /> ./summary.sh</div>
            <p style={{ margin: 0, textAlign: 'justify' }}>{data.summary}</p>
          </section>
        )}

        {/* Skills - Prioritized for Tech */}
        {data.skills.length > 0 && (
          <section style={{ marginBottom: '30px' }}>
            <div style={{ color: '#fff', fontWeight: 'bold', marginBottom: '12px' }}><Cpu size={16} /> cat tech_stack.json</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              {data.skills.map((skill: any) => (
                <span key={skill.id} style={{ border: '1px solid #00ff41', padding: '4px 10px', fontSize: '0.85rem' }}>
                  {skill.name}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Projects - Prioritized for Tech */}
        {data.projects.length > 0 && (
          <section style={{ marginBottom: '30px' }}>
            <div style={{ color: '#fff', fontWeight: 'bold', marginBottom: '12px' }}><Code size={16} /> ls repos/</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {data.projects.map((proj: any) => (
                <div key={proj.id} style={{ borderLeft: '2px solid #00ff41', paddingLeft: '20px', breakInside: 'avoid' }}>
                  <div style={{ fontWeight: 'bold', color: '#00cc33', marginBottom: '8px' }}>
                    {proj.title} {proj.link && <span style={{ fontWeight: 'normal' }}>-- <a href={proj.link} style={{ color: '#00ff41', textDecoration: 'none', borderBottom: '1px solid #00ff41' }}>REPO_LINK</a></span>}
                  </div>
                  <p style={{ margin: '0 0 12px 0', fontSize: '0.95rem', textAlign: 'justify' }}>{proj.description}</p>
                  {proj.link && (
                    <div style={{ marginTop: '10px' }}>
                      <img 
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=45x45&data=${encodeURIComponent(proj.link.startsWith('http') ? proj.link : 'https://' + proj.link)}&color=00ff41&bgcolor=0a0a0a`} 
                        alt="Repo" 
                        crossOrigin="anonymous"
                        style={{ border: '1px solid #00ff41', padding: '2px' }}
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
          <section style={{ marginBottom: '30px' }}>
            <div style={{ color: '#fff', fontWeight: 'bold', marginBottom: '12px' }}><Code size={16} /> history | grep experience</div>
            {data.experience.map((exp: any) => (
              <div key={exp.id} style={{ marginBottom: '20px', breakInside: 'avoid' }}>
                <div style={{ color: '#00cc33', fontWeight: 'bold', fontSize: '1.1rem' }}>{exp.title} @ {exp.company}</div>
                <div style={{ fontSize: '0.85rem', opacity: 0.8, marginBottom: '8px' }}>[{exp.startDate} - {exp.endDate}]</div>
                <p style={{ margin: '0', textAlign: 'justify', lineHeight: '1.5' }}>{exp.description}</p>
              </div>
            ))}
          </section>
        )}

        {/* Education */}
        {data.education.length > 0 && (
          <section style={{ marginBottom: '25px' }}>
            <div style={{ color: '#fff', fontWeight: 'bold', marginBottom: '10px' }}><Code size={16} /> cat education_log.txt</div>
            {data.education.map((edu: any) => (
              <div key={edu.id} style={{ marginBottom: '10px' }}>
                <div style={{ color: '#00cc33' }}>{edu.degree} - {edu.institution}</div>
                <div style={{ fontSize: '0.8rem' }}>Period: {edu.startDate} to {edu.endDate}</div>
              </div>
            ))}
          </section>
        )}
      </div>

      {/* Footer */}
      <footer style={{ marginTop: '50px', borderTop: '1px solid #333', paddingTop: '10px', fontSize: '0.7rem', textAlign: 'center', opacity: 0.6 }}>
        [SYSTEM: RESUME_GENERATED_SUCCESSFULLY]
      </footer>
      </div>
    </div>
  );
};
