import React from 'react';
import type { ResumeData } from '../../types';
import { ExternalLink, Mail, Phone, Linkedin, Github } from 'lucide-react';

interface TemplateProps {
  data: ResumeData;
}

export const PortfolioTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div style={{ 
      fontFamily: "'Inter', sans-serif", 
      color: '#0f172a', 
      backgroundColor: '#fff',
      boxSizing: 'border-box',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
      `}</style>

      {/* Hero Section */}
      <header style={{ padding: '0.8in 0.5in', backgroundColor: '#f8fafc', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '25px' }}>
        {data.personalDetails.profilePhoto && (
          <img 
            src={data.personalDetails.profilePhoto} 
            alt="Profile" 
            crossOrigin="anonymous"
            style={{ width: '140px', height: '140px', borderRadius: '50%', objectFit: 'cover', border: '6px solid white', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} 
          />
        )}
        <div style={{ maxWidth: '800px' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '800', margin: '0 0 15px 0', letterSpacing: '-0.025em', color: '#0f172a', lineHeight: '1.1' }}>{data.personalDetails.name || 'Your Name'}</h1>
          <p style={{ fontSize: '1.15rem', color: '#475569', fontWeight: '500', margin: '0 auto', lineHeight: '1.6', textAlign: 'center' }}>{data.summary}</p>
        </div>
        
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center', fontSize: '0.95rem', color: '#64748b', marginTop: '5px' }}>
          {data.personalDetails.email && <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Mail size={16} /> {data.personalDetails.email}</div>}
          {data.personalDetails.phone && <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Phone size={16} /> {data.personalDetails.phone}</div>}
          {data.personalDetails.linkedin && <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Linkedin size={16} /> LinkedIn</div>}
          {data.personalDetails.github && <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Github size={16} /> GitHub</div>}
        </div>
      </header>

      {/* Featured Projects Grid */}
      <section style={{ padding: '0.5in 0.6in' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '35px', textAlign: 'center', textTransform: 'uppercase', letterSpacing: '2px', color: '#0f172a' }}>Selected Works</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '30px' }}>
          {data.projects.map((proj: any) => (
            <div key={proj.id} style={{ backgroundColor: '#fff', borderRadius: '16px', border: '1px solid #e2e8f0', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', breakInside: 'avoid' }}>
              <div style={{ height: '180px', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {proj.link ? (
                     <img 
                       src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(proj.link.startsWith('http') ? proj.link : 'https://' + proj.link)}`} 
                       alt="Project Link" 
                       crossOrigin="anonymous"
                       style={{ width: '90px', height: '90px', opacity: 0.85, padding: '10px', backgroundColor: 'white', borderRadius: '8px' }}
                     />
                ) : (
                    <ExternalLink size={40} color="#94a3b8" />
                )}
              </div>
              <div style={{ padding: '24px', flex: 1 }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '12px', color: '#0f172a' }}>{proj.title}</h3>
                <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '20px', textAlign: 'justify' }}>{proj.description}</p>
                {proj.link && (
                  <a href={proj.link} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#0f172a', fontWeight: '700', textDecoration: 'none', fontSize: '0.9rem', borderBottom: '2px solid #0f172a', paddingBottom: '2px' }}>
                    View Case Study <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience & Skills */}
      <div style={{ padding: '0 40px 60px 40px', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 350px', gap: '60px' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '30px', borderBottom: '4px solid #f1f5f9', paddingBottom: '10px' }}>Experience</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            {data.experience.map((exp: any) => (
              <div key={exp.id} style={{ breakInside: 'avoid' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: '700' }}>{exp.title}</h3>
                  <span style={{ color: '#64748b', fontWeight: '600', fontSize: '0.9rem' }}>{exp.startDate} – {exp.endDate}</span>
                </div>
                <div style={{ fontWeight: '600', color: '#0f172a', marginBottom: '12px' }}>{exp.company}</div>
                <p style={{ margin: 0, color: '#445566', lineHeight: '1.6', textAlign: 'justify' }}>{exp.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <section style={{ marginBottom: '40px' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '30px', borderBottom: '4px solid #f1f5f9', paddingBottom: '10px' }}>Expertise</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {data.skills.map((skill: any) => (
                <span key={skill.id} style={{ padding: '8px 20px', backgroundColor: '#0f172a', color: 'white', borderRadius: '30px', fontSize: '0.9rem', fontWeight: '600' }}>
                  {skill.name}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '30px', borderBottom: '4px solid #f1f5f9', paddingBottom: '10px' }}>Background</h2>
            {data.education.map((edu: any) => (
              <div key={edu.id} style={{ marginBottom: '20px' }}>
                <div style={{ fontWeight: '700', fontSize: '1.1rem' }}>{edu.degree}</div>
                <div style={{ color: '#64748b', fontSize: '0.95rem' }}>{edu.institution}</div>
                <div style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '4px' }}>{edu.startDate} – {edu.endDate}</div>
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
};
