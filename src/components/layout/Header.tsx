export const Header = () => {
  return (
    <div className="text-center mb-10">
      <div className="inline-block mb-4">
        <div className="text-6xl animate-float">🧠</div>
      </div>
      <h1 className="text-5xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent mb-3">
        CIFAR-10 Classifier
      </h1>
      <p className="text-gray-600 dark:text-gray-300 text-lg">
        Clasificación de imágenes con{" "}
        <span className="font-semibold text-purple-600">Deep Learning</span>
      </p>
    </div>
  );
};
