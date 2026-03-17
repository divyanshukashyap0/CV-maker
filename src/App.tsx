import { useState } from 'react';
import { ResumeProvider } from './context/ResumeContext';
import { Sidebar } from './components/Sidebar';
import { Preview } from './components/Preview';
import { AIIntegrationForm } from './components/forms/AIIntegrationForm';
import html2pdf from 'html2pdf.js';

function App() {
  const [template, setTemplate] = useState<string>('modern');
  const [showGithubModal, setShowGithubModal] = useState(false);

  return (
    <ResumeProvider>
      <div className="app-container">
        <div className="sidebar">
          <Sidebar />
        </div>
        <div className="preview-container">
          <div className="preview-toolbar">
            <select 
              className="template-selector" 
              value={template} 
              onChange={(e) => setTemplate(e.target.value)}
            >
              <option value="modern">Modern Professional</option>
              <option value="minimal">Minimal</option>
              <option value="corporate">Corporate</option>
              <option value="creative">Creative</option>
              <option value="classic">Classic</option>
              <option value="tech">Tech</option>
              <option value="executive">Executive</option>
              <option value="elegant">Elegant</option>
              <option value="bold">Bold</option>
              <option value="compact">Compact</option>
              <option value="gradient">Gradient</option>
              <option value="portfolio">Portfolio</option>
              <option value="standard">Standard</option>
              <option value="academic">Academic</option>
            </select>
            <button 
              className="btn btn-secondary" 
              onClick={() => setShowGithubModal(true)}
              style={{ backgroundColor: '#10b981', color: 'white', border: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              🚀 1-Click GitHub Gen
            </button>
            <button 
              className="btn btn-primary"
              onClick={() => {
                const element = document.getElementById('resume-pdf');
                if (element) {
                  const opt = {
                    margin: 0,
                    filename: 'resume.pdf',
                    image: { type: 'jpeg', quality: 0.98 },
                    html2canvas: { 
                      scale: 2,
                      useCORS: true,
                      letterRendering: true
                    },
                    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
                    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
                  };
                  // @ts-ignore - html2pdf has no official types but it is a function
                  html2pdf().set(opt).from(element).save();
                }
              }}
            >
              Download PDF
            </button>
          </div>
          <div className="resume-preview-wrapper">
            <Preview template={template} />
          </div>
        </div>
      </div>
      
      {showGithubModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
          backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'var(--card-bg)', padding: '2rem', borderRadius: '8px', 
            width: '90%', maxWidth: '500px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h2 style={{ margin: 0 }}>Rapid GitHub Import</h2>
              <button 
                onClick={() => setShowGithubModal(false)}
                style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                &times;
              </button>
            </div>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              Instantly generate a complete, ATS-friendly resume directly from your GitHub profile.
            </p>
            {/* Re-use the existing AI form inside the modal for convenience without duplicating logic */}
            <div className="sidebar-content" style={{ padding: 0 }}>
               <AIIntegrationForm />
            </div>
            <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
              <button className="btn btn-outline" onClick={() => setShowGithubModal(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </ResumeProvider>
  );
}

export default App;
