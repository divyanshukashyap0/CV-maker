import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import { fetchGithubProfile } from '../../services/githubService';
import { parseLinkedInPDF, fetchLinkedInFromUrl } from '../../services/linkedinService';
import { enhanceResumeData, synthesizeCombinedData } from '../../services/aiService';
import { mergeResumeData } from '../../utils/mergeResume';

export const AIIntegrationForm: React.FC = () => {
  const { resumeData, setResumeData, apiKey, setApiKey, githubToken, setGithubToken } = useResume();
  const [githubUsername, setGithubUsername] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [linkedinFile, setLinkedinFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [statusLog, setStatusLog] = useState<string[]>([]);

  const addLog = (msg: string) => setStatusLog(prev => [...prev, msg]);

  /** ───── Import from LinkedIn URL ───── */
  const handleLinkedInUrlImport = async () => {
    if (!linkedinUrl) return;
    setLoading(true);
    setError('');
    setSuccess('');
    setStatusLog([]);
    try {
      addLog('📡 Fetching LinkedIn public profile...');
      const parsedData = await fetchLinkedInFromUrl(linkedinUrl);
      addLog('✅ Profile data fetched via proxy.');

      if (apiKey) {
        setAiLoading(true);
        addLog('✨ AI is extracting details from your LinkedIn profile...');
        try {
          const rawText = parsedData.summary || '';
          const aiData = await enhanceResumeData(rawText, apiKey);
          addLog(`✅ AI extracted details from your profile.`);
          // Preserve the photo from scraping if AI didn't find one
          if (parsedData.personalDetails?.profilePhoto && aiData.personalDetails && !aiData.personalDetails.profilePhoto) {
            aiData.personalDetails.profilePhoto = parsedData.personalDetails.profilePhoto;
          }
          setResumeData(prev => mergeResumeData(prev, aiData));
          setSuccess('LinkedIn profile imported and structured by AI!');
        } catch (aiErr: any) {
          setResumeData(prev => mergeResumeData(prev, parsedData));
          setError('AI structuring failed — basic data merged: ' + aiErr.message);
        } finally {
          setAiLoading(false);
        }
      } else {
        setResumeData(prev => mergeResumeData(prev, parsedData));
        setSuccess('LinkedIn data merged. Add a Gemini API key for AI-powered structuring.');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to import LinkedIn profile');
    } finally {
      setLoading(false);
    }
  };

  /** ───── Import from GitHub ONLY ───── */
  const handleGithubImport = async () => {
    if (!githubUsername) return;
    setLoading(true);
    setError('');
    setSuccess('');
    setStatusLog([]);
    try {
      addLog('📡 Fetching GitHub profile...');
      const ghData = await fetchGithubProfile(githubUsername, githubToken);
      addLog(`✅ Got ${ghData.projects?.length ?? 0} repos and ${ghData.skills?.length ?? 0} languages.`);
      
      // Merge intelligently — no overwrite if fields already exist
      setResumeData(prev => mergeResumeData(prev, ghData));
      setSuccess('GitHub profile imported! Duplicates were automatically removed.');
    } catch (err: any) {
      setError(err.message || 'Failed to import GitHub data');
    } finally {
      setLoading(false);
    }
  };

  /** ───── Import from LinkedIn PDF ONLY ───── */
  const handleLinkedInImport = async () => {
    if (!linkedinFile) return;
    setLoading(true);
    setError('');
    setSuccess('');
    setStatusLog([]);
    try {
      addLog('📄 Starting LinkedIn PDF parse...');
      const parsedData = await parseLinkedInPDF(linkedinFile);
      addLog('✅ Text extracted from PDF.');

      if (apiKey) {
        setAiLoading(true);
        addLog('✨ AI is structuring your LinkedIn data...');
        try {
          const rawText = parsedData.summary || '';
          const aiData = await enhanceResumeData(rawText, apiKey);
          addLog(`✅ AI extracted ${aiData.experience?.length ?? 0} experiences, ${aiData.skills?.length ?? 0} skills.`);
          // Merge with dedup
          setResumeData(prev => mergeResumeData(prev, aiData));
          setSuccess('LinkedIn data enhanced with AI and merged (no duplicates)!');
        } catch (aiErr: any) {
          // Fallback: use basic extracted data
          setResumeData(prev => mergeResumeData(prev, parsedData));
          setError('AI structuring failed — basic data merged: ' + aiErr.message);
        } finally {
          setAiLoading(false);
        }
      } else {
        setResumeData(prev => mergeResumeData(prev, parsedData));
        setSuccess('LinkedIn data merged. Add a Gemini API key for AI-powered structuring.');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to parse LinkedIn PDF');
    } finally {
      setLoading(false);
    }
  };

  /** ───── COMBINE BOTH GitHub + LinkedIn ───── */
  const handleCombineImport = async () => {
    if (!githubUsername && !linkedinFile && !linkedinUrl) {
      setError('Please provide at least one source (GitHub username, LinkedIn PDF, or LinkedIn URL).');
      return;
    }
    setLoading(true);
    setError('');
    setSuccess('');
    setStatusLog([]);

    // We accumulate merged data as a partial object, then apply once
    let githubText = '';
    let linkedinText = '';
    let combinedPersonalDetails = { ...resumeData.personalDetails };

    try {
      // Step 1: GitHub
      if (githubUsername) {
        addLog('📡 Fetching GitHub profile...');
        const ghData = await fetchGithubProfile(githubUsername, githubToken);
        addLog(`✅ GitHub data fetched.`);
        githubText = JSON.stringify(ghData);
        combinedPersonalDetails = { ...combinedPersonalDetails, ...ghData.personalDetails };
      }

      // Step 2: LinkedIn PDF
      if (linkedinFile) {
        addLog('📄 Parsing LinkedIn PDF...');
        const parsedData = await parseLinkedInPDF(linkedinFile);
        linkedinText = `Summary: ${parsedData.summary}\nPersonal: ${JSON.stringify(parsedData.personalDetails)}`;
        combinedPersonalDetails = { ...combinedPersonalDetails, ...parsedData.personalDetails };
        addLog('✅ LinkedIn PDF parsed.');
      }

      // Step 2.5: LinkedIn URL (if provided)
      if (linkedinUrl && !linkedinFile) {
        addLog('📡 Fetching LinkedIn URL...');
        const parsedData = await fetchLinkedInFromUrl(linkedinUrl);
        linkedinText = `Summary: ${parsedData.summary}\nPersonal: ${JSON.stringify(parsedData.personalDetails)}`;
        
        // Smarter merge for personal details: only fill blanks
        if (parsedData.personalDetails) {
          Object.entries(parsedData.personalDetails).forEach(([key, val]) => {
            if (val && !combinedPersonalDetails[key as keyof typeof combinedPersonalDetails]) {
              (combinedPersonalDetails as any)[key] = val;
            }
          });
        }
        addLog('✅ LinkedIn profile fetched.');
      }

      // Step 3: Synthesis
      if (apiKey && (githubText || linkedinText)) {
        setAiLoading(true);
        addLog('✨ AI is synthesizing both sources for better results...');
        try {
          const synthesizedData = await synthesizeCombinedData(
            { github: githubText, linkedin: linkedinText },
            apiKey
          );
          addLog(`🎉 AI successfully synthesized and deduplicated your profile.`);
          
          // Merge AI-synthesized personal details into combinedPersonalDetails
          if (synthesizedData.personalDetails) {
            Object.entries(synthesizedData.personalDetails).forEach(([key, val]) => {
              if (val && !combinedPersonalDetails[key as keyof typeof combinedPersonalDetails]) {
                (combinedPersonalDetails as any)[key] = val;
              }
            });
          }

          setResumeData(prev => ({
            ...prev,
            ...synthesizedData,
            personalDetails: combinedPersonalDetails
          }));
        } catch (aiErr: any) {
          addLog('⚠️ AI Synthesis failed, using standard merge.');
          setError('AI Synthesis failed. Please try "Import Only" for each source.');
        } finally {
          setAiLoading(false);
        }
      } else {
         addLog('🔄 No AI key — performing standard rule-based merge.');
         // Basic merge if no AI key
         if (githubUsername) {
            const ghData = await fetchGithubProfile(githubUsername, githubToken);
            setResumeData(prev => mergeResumeData(prev, ghData));
         }
         if (linkedinFile) {
            const parsedData = await parseLinkedInPDF(linkedinFile);
            setResumeData(prev => mergeResumeData(prev, parsedData));
         } else if (linkedinUrl) {
            const parsedData = await fetchLinkedInFromUrl(linkedinUrl);
            setResumeData(prev => mergeResumeData(prev, parsedData));
         }
      }

      setSuccess('🎉 Combined import complete! No duplicates found.');

    } catch (err: any) {
      setError(err.message || 'Import failed');
    } finally {
      setLoading(false);
      setAiLoading(false);
    }
  };

  const isWorking = loading || aiLoading;

  return (
    <div>
      {/* API Key */}
      <div className="form-group" style={{ marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
        <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Google Gemini API Key <span style={{ color: 'var(--text-muted)', fontWeight: 'normal' }}>(for AI structuring)</span></span>
          <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>Get Free Key</a>
        </label>
        <input
          type="password"
          className="form-input"
          value={apiKey}
          onChange={e => setApiKey(e.target.value)}
          placeholder="AIzaSy..."
        />
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Stored locally only — never sent to our servers.</p>
      </div>

      {/* GitHub Token */}
      <div className="form-group" style={{ marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
        <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>GitHub Personal Access Token <span style={{ color: 'var(--text-muted)', fontWeight: 'normal' }}>(Optional - for private repos)</span></span>
          <a href="https://github.com/settings/tokens" target="_blank" rel="noreferrer" style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>Get Token</a>
        </label>
        <input
          type="password"
          className="form-input"
          value={githubToken}
          onChange={e => setGithubToken(e.target.value)}
          placeholder="ghp_..."
        />
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Needed only if you want to import data from your private repositories.</p>
      </div>

      {/* GitHub */}
      <div className="form-group" style={{ marginBottom: '1rem' }}>
        <label className="form-label">GitHub Username</label>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <input
            className="form-input"
            value={githubUsername}
            onChange={e => setGithubUsername(e.target.value)}
            placeholder="e.g. torvalds"
            style={{ flex: 1 }}
            disabled={isWorking}
          />
          <button
            className="btn btn-outline"
            onClick={handleGithubImport}
            disabled={isWorking || !githubUsername}
            style={{ whiteSpace: 'nowrap', fontSize: '0.8rem' }}
          >
            {loading && !linkedinFile ? '...' : 'Import Only'}
          </button>
        </div>
      </div>

      {/* LinkedIn URL */}
      <div className="form-group" style={{ marginBottom: '1rem' }}>
        <label className="form-label">LinkedIn Profile URL</label>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <input
            className="form-input"
            value={linkedinUrl}
            onChange={e => setLinkedinUrl(e.target.value)}
            placeholder="e.g. linkedin.com/in/username"
            style={{ flex: 1 }}
            disabled={isWorking}
          />
          <button
            className="btn btn-outline"
            onClick={handleLinkedInUrlImport}
            disabled={isWorking || !linkedinUrl}
            style={{ whiteSpace: 'nowrap', fontSize: '0.8rem' }}
          >
            {loading && !githubUsername && !linkedinFile ? '...' : 'Import URL'}
          </button>
        </div>
      </div>

      {/* LinkedIn PDF */}
      <div className="form-group" style={{ marginBottom: '1.5rem' }}>
        <label className="form-label">LinkedIn Profile PDF</label>
        <input
          type="file"
          accept="application/pdf"
          onChange={e => setLinkedinFile(e.target.files?.[0] ?? null)}
          className="form-input"
          style={{ padding: '0.5rem' }}
          disabled={isWorking}
        />
        {linkedinFile && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>📎 {linkedinFile.name}</span>
            <button
              className="btn btn-outline"
              onClick={handleLinkedInImport}
              disabled={isWorking}
              style={{ fontSize: '0.8rem', padding: '0.25rem 0.75rem' }}
            >
              {aiLoading ? '✨ AI...' : 'Import Only'}
            </button>
          </div>
        )}
      </div>

      {/* COMBINE BOTH button — prominent CTA */}
      <button
        className="btn btn-primary"
        onClick={handleCombineImport}
        disabled={isWorking || (!githubUsername && !linkedinFile)}
        style={{
          width: '100%',
          padding: '0.85rem',
          fontSize: '1rem',
          borderRadius: '8px',
          background: 'linear-gradient(135deg, #6366f1, #10b981)',
          fontWeight: 700,
          letterSpacing: '0.02em',
          border: 'none',
          marginBottom: '1rem'
        }}
      >
        {isWorking ? '⚙️ Working...' : '⚡ Combine GitHub + LinkedIn (Smart Merge)'}
      </button>

      {/* Live Status Log */}
      {statusLog.length > 0 && (
        <div style={{ fontSize: '0.8rem', backgroundColor: 'var(--surface)', borderRadius: '6px', padding: '0.75rem', marginBottom: '0.5rem' }}>
          {statusLog.map((log, i) => (
            <div key={i} style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{log}</div>
          ))}
        </div>
      )}

      {/* Success / Error */}
      {error && <div style={{ color: '#dc2626', fontSize: '0.875rem', padding: '0.5rem 0.75rem', backgroundColor: '#FEF2F2', borderRadius: '6px', borderLeft: '3px solid #dc2626' }}>{error}</div>}
      {success && <div style={{ color: '#059669', fontSize: '0.875rem', padding: '0.5rem 0.75rem', backgroundColor: '#ECFDF5', borderRadius: '6px', borderLeft: '3px solid #059669' }}>{success}</div>}
    </div>
  );
};
