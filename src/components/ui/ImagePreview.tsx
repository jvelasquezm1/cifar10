interface ImagePreviewProps {
  preview: string;
  alt?: string;
  maxHeight?: string;
}

export const ImagePreview = ({
  preview,
  alt = "Preview",
  maxHeight = "max-h-96",
}: ImagePreviewProps) => {
  return (
    <div className="mt-6 sm:mt-8">
      <div className="relative">
        <img
          src={preview}
          alt={alt}
          className={`relative ${maxHeight} mx-auto rounded-lg border border-gray-200 dark:border-gray-800 shadow-sm`}
        />
      </div>
    </div>
  );
};
