interface ResetButtonProps {
  onClick: () => void;
}

export const ResetButton = ({ onClick }: ResetButtonProps) => {
  return (
    <button
      onClick={onClick}
      className="w-full group relative overflow-hidden bg-white dark:bg-gray-800 border-2 border-purple-500 text-purple-600 dark:text-purple-400 font-bold py-4 px-8 rounded-2xl hover:text-white transition-all duration-300 shadow-lg hover:shadow-purple-500/50"
    >
      <span className="relative z-10 flex items-center justify-center text-lg">
        <svg
          className="w-6 h-6 mr-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
          />
        </svg>
        Clasificar otra imagen
      </span>
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
    </button>
  );
};
