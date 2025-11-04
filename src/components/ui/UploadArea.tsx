import type { RefObject, DragEvent } from "react";

interface UploadAreaProps {
  isDragging: boolean;
  fileInputRef: RefObject<HTMLInputElement | null>;
  onDragOver: (e: DragEvent<HTMLDivElement>) => void;
  onDragLeave: () => void;
  onDrop: (e: DragEvent<HTMLDivElement>) => void;
  onFileInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const UploadArea = ({
  isDragging,
  fileInputRef,
  onDragOver,
  onDragLeave,
  onDrop,
  onFileInputChange,
}: UploadAreaProps) => {
  return (
    <div
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      onClick={() => fileInputRef.current?.click()}
      className={`relative group border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 ${
        isDragging
          ? "border-purple-500 bg-purple-50/50 scale-[1.02] shadow-lg shadow-purple-500/20"
          : "border-gray-300 dark:border-gray-600 hover:border-purple-400 hover:bg-purple-50/30 hover:scale-[1.01]"
      }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={onFileInputChange}
        className="hidden"
      />

      <div className="relative z-10">
        <div
          className={`text-7xl mb-6 transition-transform duration-300 ${
            isDragging ? "scale-110" : "group-hover:scale-110"
          }`}
        >
          📸
        </div>
        <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">
          {isDragging ? "¡Suelta tu imagen aquí!" : "Sube una imagen"}
        </h3>
        <p className="text-gray-500 dark:text-gray-400 mb-4">
          Haz clic o arrastra tu imagen
        </p>
        <div className="inline-flex items-center gap-2 text-sm text-gray-400">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 10V3L4 14h7v7l9-11h-7z"
            />
          </svg>
          JPG, PNG, GIF - Máx. 10MB
        </div>
      </div>
    </div>
  );
};
