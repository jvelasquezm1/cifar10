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
      className={`relative group border border-dashed rounded-xl p-8 sm:p-12 text-center cursor-pointer transition-all duration-200 ${
        isDragging
          ? "border-gray-400 dark:border-gray-500 bg-gray-50 dark:bg-gray-900/50"
          : "border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600 hover:bg-gray-50/50 dark:hover:bg-gray-900/30"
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
        <div className="mb-4">
          <svg
            className="w-12 h-12 mx-auto text-gray-400 dark:text-gray-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            />
          </svg>
        </div>
        <h3 className="text-lg sm:text-xl font-medium text-gray-900 dark:text-gray-100 mb-2">
          {isDragging ? "Suelta tu imagen aquí" : "Sube una imagen"}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Haz clic o arrastra tu imagen
        </p>
        <div className="inline-flex items-center gap-1.5 text-xs text-gray-400 dark:text-gray-500">
          <span>JPG, PNG, GIF</span>
          <span>•</span>
          <span>Máx. 10MB</span>
        </div>
      </div>
    </div>
  );
};
