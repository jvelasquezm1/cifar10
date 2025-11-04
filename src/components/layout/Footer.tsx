export const Footer = () => {
  return (
    <div className="text-center mt-12 text-sm text-gray-500 dark:text-gray-400">
      <p className="flex items-center justify-center gap-2">
        Powered by
        <span className="font-semibold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          FastAPI
        </span>
        +
        <span className="font-semibold bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
          TensorFlow
        </span>
      </p>
    </div>
  );
};
