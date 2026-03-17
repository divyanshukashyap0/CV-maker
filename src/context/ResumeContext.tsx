import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { ownerProfile } from '../types';
import type { ResumeData } from '../types';

interface ResumeContextType {
  resumeData: ResumeData;
  setResumeData: React.Dispatch<React.SetStateAction<ResumeData>>;
  fillOwnerProfile: () => void;
  updateField: (section: keyof ResumeData, field: string, value: any) => void;
  apiKey: string;
  setApiKey: React.Dispatch<React.SetStateAction<string>>;
  githubToken: string;
  setGithubToken: React.Dispatch<React.SetStateAction<string>>;
}

const defaultResumeData: ResumeData = {
  personalDetails: {
    name: '',
    email: '',
    phone: '',
    address: '',
    linkedin: '',
    github: '',
    profilePhoto: ''
  },
  summary: '',
  education: [],
  experience: [],
  projects: [],
  skills: [],
  certifications: []
};

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export const ResumeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [apiKey, setApiKey] = useState<string>(() => {
    return localStorage.getItem('geminiApiKey') || '';
  });

  const [githubToken, setGithubToken] = useState<string>(() => {
    return localStorage.getItem('githubToken') || '';
  });

  const [resumeData, setResumeData] = useState<ResumeData>(() => {
    const saved = localStorage.getItem('resumeData');
    return saved ? JSON.parse(saved) : defaultResumeData;
  });

  useEffect(() => {
    localStorage.setItem('geminiApiKey', apiKey);
  }, [apiKey]);

  useEffect(() => {
    localStorage.setItem('githubToken', githubToken);
  }, [githubToken]);

  useEffect(() => {
    localStorage.setItem('resumeData', JSON.stringify(resumeData));
  }, [resumeData]);

  const fillOwnerProfile = () => {
    setResumeData(ownerProfile);
  };

  const updateField = (section: keyof ResumeData, field: string, value: any) => {
    setResumeData(prev => ({
      ...prev,
      [section]: {
        ...(prev[section] as any),
        [field]: value
      }
    }));
  };

  return (
    <ResumeContext.Provider value={{ 
      resumeData, 
      setResumeData, 
      fillOwnerProfile, 
      updateField, 
      apiKey, 
      setApiKey,
      githubToken,
      setGithubToken
    }}>
      {children}
    </ResumeContext.Provider>
  );
};

export const useResume = () => {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
};
