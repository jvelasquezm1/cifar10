import type { ImageInfo as ImageInfoType } from "../../types";

interface ImageInfoProps {
  imageInfo: ImageInfoType;
}

export const ImageInfo = ({ imageInfo }: ImageInfoProps) => {
  return (
    <div className="backdrop-blur-sm bg-gray-50/50 dark:bg-gray-800/50 rounded-2xl p-6 border border-white/20">
      <h4 className="font-bold text-gray-800 dark:text-gray-100 mb-4 flex items-center">
        <svg
          className="w-5 h-5 mr-2 text-indigo-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        Información de la Imagen
      </h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
          <span>📄</span>
          <span className="truncate">{imageInfo.nombre}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
          <span>📐</span>
          <span>
            {imageInfo.dimensiones_originales[0]} ×{" "}
            {imageInfo.dimensiones_originales[1]}px
          </span>
        </div>
      </div>
    </div>
  );
};
