export const Footer = () => {
  return (
    <div className="text-center mt-8 sm:mt-12 pt-6 border-t border-gray-200 dark:border-gray-800">
      <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center justify-center gap-2">
        Powered by
        <span className="font-medium text-gray-700 dark:text-gray-300">
          FastAPI
        </span>
        <span className="text-gray-400">+</span>
        <span className="font-medium text-gray-700 dark:text-gray-300">
          TensorFlow
        </span>
      </p>
    </div>
  );
};
