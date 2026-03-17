import axios from 'axios';
import type { ResumeData, Skill, Project } from '../types';

const GITHUB_API_BASE = 'https://api.github.com';

export const fetchGithubProfile = async (username: string, githubToken?: string): Promise<Partial<ResumeData>> => {
  try {
    const headers: Record<string, string> = {};
    if (githubToken) {
      headers['Authorization'] = `token ${githubToken}`;
    }

    // 1. Fetch user profile
    const userRes = await axios.get(`${GITHUB_API_BASE}/users/${username}`, { headers });
    const userData = userRes.data;

    // 2. Fetch user repositories
    // If we have a token and the username matches the authenticated user, 
    // we should use /user/repos to see private ones. 
    // For now, we'll try /user/repos if token is present, fallback to /users/{username}/repos
    let reposRes;
    if (githubToken) {
      try {
        // Try getting authenticated user's repos (includes private)
        reposRes = await axios.get(`${GITHUB_API_BASE}/user/repos?sort=updated&per_page=100`, { headers });
      } catch (e) {
        // Fallback to public repos if /user/repos fails (e.g. username mismatch)
        reposRes = await axios.get(`${GITHUB_API_BASE}/users/${username}/repos?sort=updated&per_page=100`, { headers });
      }
    } else {
      reposRes = await axios.get(`${GITHUB_API_BASE}/users/${username}/repos?sort=updated&per_page=100`);
    }
    const reposData = reposRes.data;

    // Process Skills (Languages from repos)
    const languageCounts: Record<string, number> = {};
    const projects: Project[] = [];

    // Filter out forks and process
    const originalRepos = reposData.filter((r: any) => !r.fork);

    // Sort by stars descending to pick top projects
    originalRepos.sort((a: any, b: any) => b.stargazers_count - a.stargazers_count);
    
    // Process all original repos as projects
    originalRepos.forEach((repo: any, index: number) => {
      projects.push({
        id: `gh-proj-${index}`,
        title: repo.name,
        description: repo.description || 'GitHub Repository',
        link: repo.homepage || repo.html_url
      });
    });

    // Count languages across all non-forked repos
    originalRepos.forEach((repo: any) => {
      if (repo.language) {
        languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1;
      }
    });

    // Sort languages by usage frequency
    const sortedLanguages = Object.entries(languageCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10); // Top 10 languages

    const skills: Skill[] = sortedLanguages.map((lang, index) => ({
      id: `gh-skill-${index}`,
      name: lang[0]
    }));

    return {
      personalDetails: {
        name: userData.name || username,
        email: userData.email || '',
        phone: '',
        address: userData.location || '',
        linkedin: '',
        github: userData.html_url || `https://github.com/${username}`,
        profilePhoto: userData.avatar_url || ''
      },
      summary: userData.bio || '',
      projects: projects,
      skills: skills
    };

  } catch (error) {
    console.error("Error fetching GitHub profile:", error);
    throw new Error("Failed to fetch GitHub profile. Please check the username.");
  }
};
