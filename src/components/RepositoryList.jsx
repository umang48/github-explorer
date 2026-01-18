import { Star, GitFork, Eye, ExternalLink } from 'lucide-react';

const RepositoryList = ({ repos }) => {
  if (!repos || repos.length === 0) {
    return (
      <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
        <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
          <div className="w-2 h-8 bg-gradient-to-b from-indigo-600 to-purple-600 rounded-full"></div>
          Top Repositories
        </h2>
        <p className="text-gray-500 text-center py-8 text-lg">No repositories found</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
      <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
        <div className="w-2 h-8 bg-gradient-to-b from-indigo-600 to-purple-600 rounded-full"></div>
        Top Repositories
      </h2>
      <div className="space-y-4">
        {repos.map((repo) => (
          <div
            key={repo.id}
            className="group border-2 border-gray-100 rounded-2xl p-6 hover:border-indigo-300 hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white to-gray-50"
          >
            <div className="flex justify-between items-start mb-3">
              <div className="flex-1">
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl font-bold text-indigo-600 hover:text-purple-600 flex items-center gap-2 group-hover:gap-3 transition-all"
                >
                  {repo.name}
                  <ExternalLink size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
                {repo.description && (
                  <p className="text-gray-600 mt-2 leading-relaxed">{repo.description}</p>
                )}
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4 text-sm text-gray-700 font-medium">
              {repo.language && (
                <span className="flex items-center gap-2 bg-indigo-50 px-3 py-1 rounded-full">
                  <span className="w-3 h-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"></span>
                  {repo.language}
                </span>
              )}
              <span className="flex items-center gap-2 bg-yellow-50 px-3 py-1 rounded-full">
                <Star size={16} className="text-yellow-600" />
                {repo.stargazers_count.toLocaleString()}
              </span>
              <span className="flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-full">
                <GitFork size={16} className="text-blue-600" />
                {repo.forks_count.toLocaleString()}
              </span>
              {repo.watchers_count > 0 && (
                <span className="flex items-center gap-2 bg-green-50 px-3 py-1 rounded-full">
                  <Eye size={16} className="text-green-600" />
                  {repo.watchers_count.toLocaleString()}
                </span>
              )}
            </div>
            
            {repo.topics && repo.topics.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {repo.topics.slice(0, 5).map((topic) => (
                  <span
                    key={topic}
                    className="px-3 py-1 bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 rounded-full text-xs font-semibold"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default RepositoryList;
