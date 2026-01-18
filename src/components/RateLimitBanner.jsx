import { AlertCircle } from 'lucide-react';

const RateLimitBanner = ({ limit, remaining, reset }) => {
  const percentage = (remaining / limit) * 100;
  const resetDate = new Date(reset * 1000);
  
  if (percentage > 20) return null;

  return (
    <div className={`rounded-2xl p-6 mb-8 shadow-lg ${
      percentage < 10 ? 'bg-red-50 border-2 border-red-300' : 'bg-yellow-50 border-2 border-yellow-300'
    }`}>
      <div className="flex items-center gap-4">
        <div className={`p-3 rounded-full ${percentage < 10 ? 'bg-red-100' : 'bg-yellow-100'}`}>
          <AlertCircle className={percentage < 10 ? 'text-red-600' : 'text-yellow-600'} size={24} />
        </div>
        <div className="flex-1">
          <p className={`font-bold text-lg ${percentage < 10 ? 'text-red-900' : 'text-yellow-900'}`}>
            API Rate Limit Warning
          </p>
          <p className={`text-sm font-medium ${percentage < 10 ? 'text-red-700' : 'text-yellow-700'}`}>
            {remaining} of {limit} requests remaining. Resets at {resetDate.toLocaleTimeString()}.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RateLimitBanner;
