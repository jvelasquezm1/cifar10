import { getEmojiForClass } from "../../utils/helpers";

interface ProbabilityChartProps {
  probabilities: Record<string, number>;
}

export const ProbabilityChart = ({ probabilities }: ProbabilityChartProps) => {
  const sortedProbabilities = Object.entries(probabilities).sort(
    ([, a], [, b]) => b - a
  );

  return (
    <div className="backdrop-blur-sm bg-white/50 dark:bg-gray-900/50 rounded-2xl p-6 border border-white/20 shadow-xl">
      <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center">
        <svg
          className="w-6 h-6 mr-2 text-purple-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
        Análisis Detallado
      </h3>
      <div className="space-y-4">
        {sortedProbabilities.map(([clase, prob], index) => (
          <div key={clase} className="group">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{getEmojiForClass(clase)}</span>
                <span className="font-semibold text-gray-700 dark:text-gray-300 capitalize">
                  {clase}
                </span>
              </div>
              <span className="font-bold text-purple-600 dark:text-purple-400">
                {(prob * 100).toFixed(1)}%
              </span>
            </div>
            <div className="relative h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className={`absolute top-0 left-0 h-full rounded-full transition-all duration-1000 ease-out ${
                  index === 0
                    ? "bg-gradient-to-r from-purple-500 to-pink-500"
                    : "bg-gradient-to-r from-gray-400 to-gray-500"
                }`}
                style={{
                  width: `${prob * 100}%`,
                  transitionDelay: `${index * 100}ms`,
                }}
              >
                {prob > 0.1 && (
                  <div className="absolute inset-0 bg-white/30 animate-shimmer"></div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
