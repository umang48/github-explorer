const LoadingSpinner = () => {
  return (
    <div className="flex flex-col justify-center items-center py-16">
      <div className="relative">
        <div className="animate-spin rounded-full h-20 w-20 border-4 border-white/30"></div>
        <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-white absolute top-0 left-0"></div>
      </div>
      <p className="text-white font-semibold text-lg mt-6">Loading...</p>
    </div>
  );
};

export default LoadingSpinner;
