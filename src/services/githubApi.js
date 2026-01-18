import axios from 'axios';

const GITHUB_API_BASE = 'https://api.github.com';

// Create axios instance with default config
const githubApi = axios.create({
  baseURL: GITHUB_API_BASE,
  headers: {
    'Accept': 'application/vnd.github.v3+json',
  },
});

// Get user profile
export const getUserProfile = async (username) => {
  const response = await githubApi.get(`/users/${username}`);
  return response.data;
};

// Get user repositories with pagination
export const getUserRepos = async (username, page = 1, perPage = 10) => {
  const response = await githubApi.get(`/users/${username}/repos`, {
    params: {
      page,
      per_page: perPage,
      sort: 'updated',
      direction: 'desc',
    },
  });
  return {
    repos: response.data,
    totalCount: parseInt(response.headers['link']?.match(/page=(\d+)>; rel="last"/)?.[1] || page),
  };
};

// Get language statistics from repositories
export const getLanguageStats = async (username) => {
  const { repos } = await getUserRepos(username, 1, 100);
  const languageCount = {};
  
  repos.forEach(repo => {
    if (repo.language) {
      languageCount[repo.language] = (languageCount[repo.language] || 0) + 1;
    }
  });
  
  return Object.entries(languageCount)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 8);
};

// Check rate limit
export const getRateLimit = async () => {
  const response = await githubApi.get('/rate_limit');
  return response.data;
};
