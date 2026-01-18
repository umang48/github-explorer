import { AlertCircle } from 'lucide-react';

const ErrorMessage = ({ message }) => {
  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-2xl mx-auto border-2 border-red-200">
      <div className="flex items-center gap-4">
        <div className="bg-red-100 p-3 rounded-full">
          <AlertCircle className="text-red-600" size={28} />
        </div>
        <div>
          <h3 className="font-bold text-red-900 mb-1 text-xl">Error</h3>
          <p className="text-red-700 text-lg">{message}</p>
        </div>
      </div>
    </div>
  );
};

export default ErrorMessage;
