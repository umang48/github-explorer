import { MapPin, Link as LinkIcon, Users, BookOpen, Star } from 'lucide-react';

const ProfileCard = ({ profile }) => {
  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8 border border-gray-100 hover:shadow-3xl transition-shadow duration-300">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-300"></div>
          <img
            src={profile.avatar_url}
            alt={profile.name}
            className="relative w-36 h-36 rounded-full border-4 border-white shadow-xl"
          />
        </div>
        <div className="flex-1">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            {profile.name || profile.login}
          </h1>
          <p className="text-gray-500 text-xl mb-4 font-medium">@{profile.login}</p>
          
          {profile.bio && (
            <p className="text-gray-700 mb-6 text-lg leading-relaxed">{profile.bio}</p>
          )}
          
          <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-6">
            {profile.location && (
              <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-full">
                <MapPin size={18} className="text-indigo-600" />
                <span className="font-medium">{profile.location}</span>
              </div>
            )}
            {profile.blog && (
              <a
                href={profile.blog.startsWith('http') ? profile.blog : `https://${profile.blog}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-indigo-50 px-4 py-2 rounded-full text-indigo-600 hover:bg-indigo-100 transition-colors"
              >
                <LinkIcon size={18} />
                <span className="font-medium">Website</span>
              </a>
            )}
          </div>
          
          <div className="flex gap-8">
            <div className="flex items-center gap-3 bg-gradient-to-br from-indigo-50 to-purple-50 px-6 py-3 rounded-xl">
              <Users size={24} className="text-indigo-600" />
              <div>
                <span className="font-bold text-2xl text-gray-900">{profile.followers.toLocaleString()}</span>
                <span className="text-gray-600 ml-2">followers</span>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-gradient-to-br from-purple-50 to-pink-50 px-6 py-3 rounded-xl">
              <BookOpen size={24} className="text-purple-600" />
              <div>
                <span className="font-bold text-2xl text-gray-900">{profile.public_repos.toLocaleString()}</span>
                <span className="text-gray-600 ml-2">repos</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
