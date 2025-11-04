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
    <div>
      <BackgroundBlobs />

      {/* Main container */}
      <div className="relative backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 rounded-3xl shadow-2xl border border-white/20 p-8 sm:p-12 max-w-4xl w-full transition-all duration-500 hover:shadow-purple-500/20">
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
