import { getEmojiForClass } from "../../utils/helpers";

interface ProbabilityChartProps {
  probabilities: Record<string, number>;
}

export const ProbabilityChart = ({ probabilities }: ProbabilityChartProps) => {
  const sortedProbabilities = Object.entries(probabilities).sort(
    ([, a], [, b]) => b - a
  );

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6">
      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-6 flex items-center">
        <svg
          className="w-5 h-5 mr-2 text-gray-600 dark:text-gray-400"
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
          <div key={clase}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5">
                <span className="text-xl">{getEmojiForClass(clase)}</span>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 capitalize">
                  {clase}
                </span>
              </div>
              <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                {(prob * 100).toFixed(1)}%
              </span>
            </div>
            <div className="relative h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
              <div
                className={`absolute top-0 left-0 h-full rounded-full transition-all duration-700 ease-out ${
                  index === 0
                    ? "bg-gray-900 dark:bg-gray-100"
                    : "bg-gray-400 dark:bg-gray-600"
                }`}
                style={{
                  width: `${prob * 100}%`,
                  transitionDelay: `${index * 50}ms`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
