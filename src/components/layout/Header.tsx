export const Header = () => {
  return (
    <div className="text-center mb-8 sm:mb-10">
      <h1 className="text-3xl sm:text-4xl font-semibold text-gray-900 dark:text-white mb-2 tracking-tight">
        CIFAR-10 Classifier
      </h1>
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Clasificación de imágenes con{" "}
        <span className="font-medium text-gray-700 dark:text-gray-300">
          Deep Learning
        </span>
      </p>
    </div>
  );
};
