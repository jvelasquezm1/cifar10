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
    <div className="mt-8 space-y-6 animate-fadeIn">
      {preview && (
        <div className="mb-6">
          <ImagePreview preview={preview} alt="Classified" maxHeight="max-h-72" />
        </div>
      )}

      <PredictionResult prediction={result.prediccion} />

      <ProbabilityChart probabilities={result.todas_las_probabilidades} />

      <ImageInfo imageInfo={result.imagen_info} />

      <ResetButton onClick={onReset} />
    </div>
  );
};
