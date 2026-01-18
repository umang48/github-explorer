import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const pages = [];
  const maxVisible = 5;
  
  let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
  let endPage = Math.min(totalPages, startPage + maxVisible - 1);
  
  if (endPage - startPage < maxVisible - 1) {
    startPage = Math.max(1, endPage - maxVisible + 1);
  }
  
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <div className="flex justify-center items-center gap-3 mt-8">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-3 rounded-xl bg-white border-2 border-gray-200 hover:border-indigo-400 hover:bg-indigo-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg"
      >
        <ChevronLeft size={20} className="text-gray-700" />
      </button>
      
      {startPage > 1 && (
        <>
          <button
            onClick={() => onPageChange(1)}
            className="px-5 py-3 rounded-xl bg-white border-2 border-gray-200 hover:border-indigo-400 hover:bg-indigo-50 font-semibold transition-all shadow-md hover:shadow-lg"
          >
            1
          </button>
          {startPage > 2 && <span className="px-2 text-white font-bold">...</span>}
        </>
      )}
      
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-5 py-3 rounded-xl border-2 font-semibold transition-all shadow-md hover:shadow-lg ${
            currentPage === page
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-transparent'
              : 'bg-white border-gray-200 hover:border-indigo-400 hover:bg-indigo-50'
          }`}
        >
          {page}
        </button>
      ))}
      
      {endPage < totalPages && (
        <>
          {endPage < totalPages - 1 && <span className="px-2 text-white font-bold">...</span>}
          <button
            onClick={() => onPageChange(totalPages)}
            className="px-5 py-3 rounded-xl bg-white border-2 border-gray-200 hover:border-indigo-400 hover:bg-indigo-50 font-semibold transition-all shadow-md hover:shadow-lg"
          >
            {totalPages}
          </button>
        </>
      )}
      
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-3 rounded-xl bg-white border-2 border-gray-200 hover:border-indigo-400 hover:bg-indigo-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg"
      >
        <ChevronRight size={20} className="text-gray-700" />
      </button>
    </div>
  );
};

export default Pagination;
