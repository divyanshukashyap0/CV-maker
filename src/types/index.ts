export interface Education {
  id: string;
  degree: string;
  institution: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  link?: string;
}

export interface Skill {
  id: string;
  name: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
}

export interface ResumeData {
  personalDetails: {
    name: string;
    email: string;
    phone: string;
    address: string;
    linkedin: string;
    github: string;
    profilePhoto: string;
  };
  summary: string;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: Skill[];
  certifications: Certification[];
}

// Built-in owner profile for auto-fill
// Built-in owner profile for auto-fill
export const ownerProfile: ResumeData = {
  personalDetails: {
    name: "Divyanshu Kashyap",
    email: "divyanshu00884466@gmail.com",
    phone: "8005343226",
    address: "Kanpur Nagar, Uttar Pradesh, India",
    linkedin: "www.linkedin.com/in/divyanshu-kashyap-a5ab99311",
    github: "github.com/divyanshukashyap0",
    profilePhoto: "",
  },
  summary: "Highly motivated and results-driven Bachelor of Computer Applications (BCA) student with a strong foundation in Front-End Development. Proficient in C++, JavaScript, TypeScript, and CSS, with practical experience demonstrated through diverse open-source contributions on GitHub, including e-commerce platforms and real estate applications.",
  education: [
    {
      id: "e1",
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "PSIT College of Higher Education",
      startDate: "2024",
      endDate: "2027",
      description: "Focusing on Computer Programming and Specific Applications.",
    }
  ],
  experience: [],
  projects: [
    {
      id: "p1",
      title: "MyDonkey.in Streaming Website",
      description: "A comprehensive streaming platform built with modern web technologies.",
    },
    {
      id: "p2",
      title: "AI Sci-Fi Movie – World 2150",
      description: "A creative project exploring futuristic storytelling using AI tools.",
    },
    {
      id: "p3",
      title: "Personal AI Assistant",
      description: "Concept and design for an advanced personal assistant powered by LLMs.",
    }
  ],
  skills: [
    { id: "s1", name: "C++" },
    { id: "s2", name: "Python" },
    { id: "s3", name: "HTML" },
    { id: "s4", name: "CSS" },
    { id: "s5", name: "JavaScript" },
    { id: "s6", name: "Front-End Development" }
  ],
  certifications: [
    {
      id: "c1",
      name: "Gemini Certified University Student",
      issuer: "Google",
      date: "2024"
    }
  ]
};
