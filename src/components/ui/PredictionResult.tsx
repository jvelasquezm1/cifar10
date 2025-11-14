import type { Prediction } from "../../types";
import { getEmojiForClass } from "../../utils/helpers";

interface PredictionResultProps {
  prediction: Prediction;
}

export const PredictionResult = ({ prediction }: PredictionResultProps) => {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 sm:p-8">
      <div className="text-center">
        <div className="text-5xl sm:text-6xl mb-4">
          {getEmojiForClass(prediction.clase)}
        </div>
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 dark:text-white mb-4 capitalize">
          {prediction.clase}
        </h2>
        <div className="inline-flex items-center gap-2 bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-lg">
          <svg
            className="w-4 h-4 text-gray-600 dark:text-gray-400"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
          <span className="text-base font-medium text-gray-900 dark:text-gray-100">
            {prediction.confianza}
          </span>
        </div>
      </div>
    </div>
  );
};
