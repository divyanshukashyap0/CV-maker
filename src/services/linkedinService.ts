import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';

// Legacy worker for better compatibility in some environments
const workerSrc = new URL(
  'pdfjs-dist/legacy/build/pdf.worker.mjs',
  import.meta.url
).toString();

pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;

import type { ResumeData } from '../types';

export const fetchLinkedInFromUrl = async (url: string): Promise<Partial<ResumeData>> => {
  try {
    // We use a CORS proxy to fetch the public profile HTML
    // allorigins.win is a reliable free CORS proxy
    const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`;
    const response = await fetch(proxyUrl);
    const data = await response.json();
    const html = data.contents;

    // Direct DOM parsing in the browser to extract basic OG tags and some text
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');

    // Extract basic info from OG tags (LinkedIn often populates these for public profiles)
    const name = doc.querySelector('meta[property="og:title"]')?.getAttribute('content')?.split(' - ')[0] || '';
    const summary = doc.querySelector('meta[property="og:description"]')?.getAttribute('content') || '';
    const photo = doc.querySelector('meta[property="og:image"]')?.getAttribute('content') || '';

    // We return the raw HTML and metadata for the AI to process further
    return {
      personalDetails: {
        name,
        email: '',
        phone: '',
        address: '',
        linkedin: url,
        github: '',
        profilePhoto: photo
      },
      summary: `LinkedIn Profile Scraped Content:\n${summary}\n\nRAW HTML SEARCHABLE TEXT:\n${doc.body.innerText.substring(0, 10000)}` 
    };
  } catch (error: any) {
    console.error("LinkedIn URL fetch error:", error);
    throw new Error("Failed to fetch LinkedIn profile from URL. Ensure the profile is public.");
  }
};

export const parseLinkedInPDF = async (file: File): Promise<Partial<ResumeData>> => {
  try {
    const arrayBuffer = await file.arrayBuffer();
    console.log("PDF: ArrayBuffer loaded", arrayBuffer.byteLength);

    const loadingTask = pdfjsLib.getDocument({ 
      data: arrayBuffer,
      useSystemFonts: true,
      isEvalSupported: false 
    });
    const pdf = await loadingTask.promise;
    console.log("PDF: Document loaded", pdf.numPages, "pages");
    
    let fullText = '';
    for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items.map((item: any) => item.str).join(' ');
        fullText += pageText + '\n';
    }

    // Basic heuristic parsing of LinkedIn PDF format
    // Real-world LinkedIn PDFs have specific structures but they can vary.
    // This provides a foundation that works for standard exports.
    
    const extractedData: Partial<ResumeData> = {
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
        experience: [],
        education: [],
        skills: []
    };

    // Very naive extraction for demonstration. 
    // In a production app, we would use regex blocks tailored perfectly to LinkedIn's exact output or send the raw text to an LLM.
    const lines = fullText.split('\n').map(line => line.trim()).filter(line => line !== '');
    const emailRegex = /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/;
    
    // HEURISTIC: LinkedIn PDF structure often starts with "Contact" followed by info,
    // then "Top Skills", then "Certifications", and THEN the name.
    let nameFound = false;
    for (let i = 0; i < lines.length; i++) {
        if (nameFound) break;
        const line = lines[i];
        
        // Skip common header/indicator lines
        const upper = line.toUpperCase();
        if (upper.startsWith('CONTACT') || upper.startsWith('TOP SKILLS') || upper.startsWith('CERTIFICATIONS') || 
            upper.includes('PAGE ') || upper.startsWith('WWW.LINKEDIN.COM') || emailRegex.test(line) || upper.startsWith('PROFILE')) {
            continue;
        }

        // HEURISTIC: The name is usually a large standalone line before titles or summaries
        const words = line.split(/\s+/).filter(w => w.length > 0);
        if (words.length >= 2 && words.length <= 5 && !extractedData.personalDetails!.name) {
            // Check current and next line for city pattern to avoid capturing it as name
            const nextLine = lines[i+1] || '';
            const isCity = /,/.test(line) || (nextLine && /,/.test(nextLine));
            
            if (!isCity) {
                extractedData.personalDetails!.name = line;
                nameFound = true;
            }
        }
    }

    // Extraction: Email, Phone, LinkedIn URL
    const emailMatch = fullText.match(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/);
    if (emailMatch) extractedData.personalDetails!.email = emailMatch[0];

    const phoneMatch = fullText.match(/(\+?\d[\d\s-]{8,})/);
    if (phoneMatch) extractedData.personalDetails!.phone = phoneMatch[0].trim();

    // Aggressively capture LinkedIn URL and clean up any internal spaces or line breaks
    // LinkedIn PDFs often have gaps like "name-  kashyap" due to layout.
    const aggressiveMatch = fullText.match(/www\.linkedin\.com\/in\/[\w\s\-\.\?\&\=\%\:\/]+/);
    if (aggressiveMatch) {
        let cleanUrl = aggressiveMatch[0]
            .split(/\s+\(/)[0] // Stop before "(LinkedIn)" or other parenthetical info
            .replace(/\s+/g, ''); // Remove all interior spaces/newlines
        
        // Ensure it starts with https if missing, but typically we store what's in the text
        extractedData.personalDetails!.linkedin = cleanUrl;
    }

    // HEURISTIC: Address is often located after the email or phone in the contact block, 
    // or follows a city-like pattern (City, State, Country)
    const addressMatch = fullText.match(/([A-Z][a-z]+(?:\s[A-Z][a-z]+)*,\s[A-Z][a-z]+(?:\s[A-Z][a-z]+)*(?:,\s[A-Z][a-z]+(?:\s[A-Z][a-z]+)*)?)/);
    if (addressMatch && !extractedData.personalDetails!.address) {
        extractedData.personalDetails!.address = addressMatch[0].trim();
    }

    // Extraction: Skills (look between "Top Skills" and "Certifications" or name)
    const skillsMatch = fullText.match(/Top Skills\s+(.*?)(?=\s+Certifications|\s+Education|\s+[A-Z][a-z]+ [A-Z][a-z]+|$)/s);
    if (skillsMatch) {
       const skillsList = skillsMatch[1].split(/\s{2,}/).map(s => s.trim()).filter(Boolean);
       extractedData.skills = skillsList.map((s, i) => ({ id: `li-skill-${Date.now()}-${i}`, name: s }));
    }

    // Extraction: Certifications (look between "Certifications" and "Experience" or "Education")
    const certsMatch = fullText.match(/Certifications\s+(.*?)(?=\s+Experience|\s+Education|\s+[A-Z][a-z]+ [A-Z][a-z]+|$)/s);
    if (certsMatch) {
        const certLines = certsMatch[1].split(/\s{2,}/).map(c => c.trim()).filter(Boolean);
        extractedData.certifications = certLines.map((c, i) => ({
            id: `li-cert-${Date.now()}-${i}`,
            name: c,
            issuer: 'LinkedIn', // Heuristic-based
            date: ''
        }));
    }
    
    // Return the full text for the AI to handle structuring, plus naive fallbacks
    return {
        ...extractedData,
        summary: fullText // Store full text temporarily in summary for the AI to grab
    };
    
  } catch (error: any) {
    console.error("Detailed LinkedIn PDF parsing error:", error);
    const workerInfo = ` (Worker: ${pdfjsLib.GlobalWorkerOptions.workerSrc})`;
    if (error.name === 'MissingPDFException') {
      throw new Error("The file is not a valid PDF or is empty.");
    } else if (error.name === 'PasswordException') {
      throw new Error("This PDF is password protected and cannot be parsed.");
    }
    throw new Error(`Failed to parse the PDF: ${error.message || 'Unknown error'}${workerInfo}`);
  }
};
