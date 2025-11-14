import { useFileUpload, useImageClassification } from "./hooks";
import { BackgroundBlobs, Header, Footer } from "./components/layout";
import {
  UploadArea,
  ImagePreview,
  ClassifyButton,
  ErrorDisplay,
} from "./components/ui";
import { ResultsSection } from "./components/ResultsSection";

function App() {
  const {
    selectedFile,
    preview,
    isDragging,
    error: fileError,
    fileInputRef,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleFileInputChange,
    reset: resetFile,
  } = useFileUpload();

  const {
    loading,
    result,
    error: apiError,
    classifyImage,
    reset: resetClassification,
  } = useImageClassification();

  const handleClassify = () => {
    if (selectedFile) {
      classifyImage(selectedFile);
    }
  };

  const handleReset = () => {
    resetFile();
    resetClassification();
  };

  const error = fileError || apiError;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <BackgroundBlobs />

      {/* Main container */}
      <div className="relative backdrop-blur-xl bg-white/90 dark:bg-gray-950/90 rounded-2xl shadow-xl border border-gray-200/50 dark:border-gray-800/50 p-6 sm:p-8 lg:p-10 max-w-4xl w-full transition-all duration-300">
        <Header />

        {/* Upload Area */}
        {!result && (
          <UploadArea
            isDragging={isDragging}
            fileInputRef={fileInputRef}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onFileInputChange={handleFileInputChange}
          />
        )}

        {/* Preview */}
        {preview && !result && <ImagePreview preview={preview} />}

        {/* Classify Button */}
        {selectedFile && !result && (
          <ClassifyButton onClick={handleClassify} loading={loading} />
        )}

        {/* Error Message */}
        {error && <ErrorDisplay error={error} />}

        {/* Results */}
        {result && (
          <ResultsSection
            result={result}
            preview={preview}
            onReset={handleReset}
          />
        )}

        <Footer />
      </div>
    </div>
  );
}

export default App;
