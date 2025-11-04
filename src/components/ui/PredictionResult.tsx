import type { Prediction } from "../../types";
import { getEmojiForClass } from "../../utils/helpers";

interface PredictionResultProps {
  prediction: Prediction;
}

export const PredictionResult = ({ prediction }: PredictionResultProps) => {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-500 via-pink-500 to-indigo-500 p-[2px]">
      <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 backdrop-blur-sm">
        <div className="text-center">
          <div className="text-7xl mb-4 animate-bounce-slow">
            {getEmojiForClass(prediction.clase)}
          </div>
          <h2 className="text-4xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
            {prediction.clase.toUpperCase()}
          </h2>
          <div className="inline-flex items-center gap-2 bg-green-100 dark:bg-green-900/30 px-6 py-3 rounded-full">
            <svg
              className="w-5 h-5 text-green-600"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-xl font-bold text-green-700 dark:text-green-400">
              {prediction.confianza}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
