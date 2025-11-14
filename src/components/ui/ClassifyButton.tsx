interface ClassifyButtonProps {
  onClick: () => void;
  loading: boolean;
}

export const ClassifyButton = ({ onClick, loading }: ClassifyButtonProps) => {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="w-full mt-6 sm:mt-8 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 font-medium py-3.5 px-6 rounded-lg hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-gray-900 dark:disabled:hover:bg-gray-100"
    >
      <span className="flex items-center justify-center text-base text-white">
        {loading ? (
          <>
            <svg
              className="animate-spin h-5 w-5 mr-2.5"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="3"
                fill="none"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Analizando...
          </>
        ) : (
          <>
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            </svg>
            Clasificar Imagen
          </>
        )}
      </span>
    </button>
  );
};
