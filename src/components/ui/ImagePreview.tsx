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
    <div className="mt-8 animate-fadeIn">
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
        <img
          src={preview}
          alt={alt}
          className={`relative ${maxHeight} mx-auto rounded-2xl shadow-2xl`}
        />
      </div>
    </div>
  );
};
