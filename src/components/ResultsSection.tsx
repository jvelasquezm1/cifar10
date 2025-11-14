import type { ApiResponse } from "../types";
import { ImagePreview } from "./ui/ImagePreview";
import { PredictionResult } from "./ui/PredictionResult";
import { ProbabilityChart } from "./ui/ProbabilityChart";
import { ImageInfo } from "./ui/ImageInfo";
import { ResetButton } from "./ui/ResetButton";

interface ResultsSectionProps {
  result: ApiResponse;
  preview: string | null;
  onReset: () => void;
}

export const ResultsSection = ({
  result,
  preview,
  onReset,
}: ResultsSectionProps) => {
  return (
    <div className="mt-6 sm:mt-8 space-y-5">
      {preview && (
        <div className="mb-5">
          <ImagePreview preview={preview} alt="Classified" maxHeight="max-h-64" />
        </div>
      )}

      <PredictionResult prediction={result.prediccion} />

      <ProbabilityChart probabilities={result.todas_las_probabilidades} />

      <ImageInfo imageInfo={result.imagen_info} />

      <ResetButton onClick={onReset} />
    </div>
  );
};
