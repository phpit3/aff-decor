'use client';

import { useCallback, useState, type DragEvent, type ChangeEvent } from "react";

interface ImageUploaderProps {
  onImageSelect: (src: string) => void;
}

/**
 * Vibrant image uploader with gradient border and loading states
 */
export function ImageUploader({ onImageSelect }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) {
        alert("Please select an image file");
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        alert("Image must be under 10MB");
        return;
      }

      setIsLoading(true);
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result;
        if (typeof result === "string") {
          onImageSelect(result);
        }
        setIsLoading(false);
      };
      reader.onerror = () => setIsLoading(false);
      reader.readAsDataURL(file);
    },
    [onImageSelect]
  );

  const handleDrop = useCallback(
    (e: DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleDragOver = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => setIsDragging(false), []);

  const handleFileInput = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={() => document.getElementById("image-file-input")?.click()}
      className={`
        group relative overflow-hidden rounded-2xl cursor-pointer
        transition-all duration-300
        ${
          isDragging
            ? "scale-[1.02] glow-teal-intense"
            : "hover:glow-teal"
        }
      `}
      style={{
        background: isDragging
          ? 'linear-gradient(135deg, #4AC5E0 0%, #177F9A 50%, #19697D 100%)'
          : undefined,
        padding: isDragging ? undefined : '2px',
      }}
    >
      {/* Animated gradient border */}
      {!isDragging && (
        <div
          className="absolute inset-0 rounded-2xl motion-safe:animate-border-flow"
          style={{
            background: 'linear-gradient(90deg, #4AC5E0, #177F9A, #19697D, #0F5B6E, #19697D, #177F9A, #4AC5E0)',
            backgroundSize: '200% 100%',
            animation: 'borderFlow 3s linear infinite',
          }}
        />
      )}
      <div
        className={`
          relative rounded-[14px] p-8 md:p-12 text-center
          transition-all duration-300
          ${
            isDragging
              ? "bg-white/20 backdrop-blur-sm"
              : "bg-white hover:bg-teal-50 hover:shadow-inner"
          }
        `}
      >
        <input
          id="image-file-input"
          type="file"
          accept="image/*"
          hidden
          onChange={handleFileInput}
        />

        {isLoading ? (
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-slate-600">Processing image...</p>
          </div>
        ) : (
          <>
            {/* Beautiful image upload icon */}
            <div
              className={`mx-auto w-20 h-20 mb-4 transition-all duration-300 ${
                isDragging ? "scale-110" : "group-hover:scale-105"
              }`}
            >
              <div className={`relative w-full h-full ${isDragging ? "text-white" : "text-teal-500 group-hover:text-teal-400"}`}>
                {/* Image frame */}
                <svg className="w-full h-full" fill="none" viewBox="0 0 80 80" stroke="currentColor" strokeWidth={2}>
                  {/* Outer frame with rounded corners */}
                  <rect x="8" y="12" width="64" height="52" rx="8" className="fill-current opacity-10" />
                  <rect x="8" y="12" width="64" height="52" rx="8" />
                  {/* Mountain landscape */}
                  <path d="M8 52 L28 32 L44 48 L56 36 L72 52 L72 56 C72 60.4183 68.4183 64 64 64 L16 64 C11.5817 64 8 60.4183 8 56 Z" className="fill-current opacity-20" />
                  {/* Sun */}
                  <circle cx="58" cy="28" r="6" className="fill-current opacity-30" />
                  {/* Upload arrow */}
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M40 44 L40 24 M32 32 L40 24 L48 32" className={isDragging ? "motion-safe:animate-bounce" : "group-hover:motion-safe:animate-bounce"} />
                </svg>
              </div>
            </div>

            <p
              className={`text-lg font-medium ${
                isDragging ? "text-white" : "text-slate-700"
              }`}
            >
              {isDragging ? "Drop to upload!" : "Drop image here or tap to upload"}
            </p>
            <p
              className={`mt-2 text-sm ${
                isDragging ? "text-white/80" : "text-slate-400"
              }`}
            >
              PNG, JPG, GIF up to 10MB
            </p>
          </>
        )}
      </div>
    </div>
  );
}
