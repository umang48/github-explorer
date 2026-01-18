import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import ProfileCard from './components/ProfileCard';
import RepositoryList from './components/RepositoryList';
import LanguageChart from './components/LanguageChart';
import Pagination from './components/Pagination';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import RateLimitBanner from './components/RateLimitBanner';
import { getUserProfile, getUserRepos, getLanguageStats, getRateLimit } from './services/githubApi';
import { Github } from 'lucide-react';

function App() {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [languages, setLanguages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [rateLimit, setRateLimit] = useState(null);
  const reposPerPage = 10;

  useEffect(() => {
    checkRateLimit();
  }, []);

  const checkRateLimit = async () => {
    try {
      const data = await getRateLimit();
      setRateLimit(data.rate);
    } catch (err) {
      console.error('Failed to check rate limit:', err);
    }
  };

  const handleSearch = async (username) => {
    setLoading(true);
    setError(null);
    setCurrentPage(1);

    try {
      const [profileData, { repos: reposData, totalCount }, languageData] = await Promise.all([
        getUserProfile(username),
        getUserRepos(username, 1, reposPerPage),
        getLanguageStats(username),
      ]);

      setProfile(profileData);
      setRepos(reposData);
      setLanguages(languageData);
      setTotalPages(totalCount);
      await checkRateLimit();
    } catch (err) {
      if (err.response?.status === 404) {
        setError('User not found. Please check the username and try again.');
      } else if (err.response?.status === 403) {
        setError('API rate limit exceeded. Please try again later.');
      } else {
        setError('An error occurred while fetching data. Please try again.');
      }
      setProfile(null);
      setRepos([]);
      setLanguages([]);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = async (page) => {
    if (!profile) return;
    
    setLoading(true);
    try {
      const { repos: reposData } = await getUserRepos(profile.login, page, reposPerPage);
      setRepos(reposData);
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError('Failed to load repositories. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <header className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="bg-white p-3 rounded-2xl shadow-lg">
              <Github size={48} className="text-indigo-600" />
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg">
              GitHub Explorer
            </h1>
          </div>
          <p className="text-white/90 text-xl font-medium max-w-2xl mx-auto">
            Discover and visualize GitHub profiles, repositories, and statistics
          </p>
        </header>

        <div className="mb-8">
          <SearchBar onSearch={handleSearch} loading={loading} />
        </div>

        {rateLimit && (
          <RateLimitBanner
            limit={rateLimit.limit}
            remaining={rateLimit.remaining}
            reset={rateLimit.reset}
          />
        )}

        {loading && !profile && <LoadingSpinner />}

        {error && <ErrorMessage message={error} />}

        {profile && (
          <div className="space-y-8">
            <ProfileCard profile={profile} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <RepositoryList repos={repos} />
              <LanguageChart data={languages} />
            </div>

            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )}
          </div>
        )}

        {!profile && !loading && !error && (
          <div className="text-center py-20 bg-white/10 backdrop-blur-sm rounded-3xl border border-white/20">
            <div className="bg-white/20 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <Github size={60} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-3">
              Start Exploring
            </h2>
            <p className="text-white/80 text-lg">
              Enter a GitHub username above to view their profile and statistics
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
