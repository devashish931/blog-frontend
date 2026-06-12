"use client";

import NextImage, { ImageProps } from "next/image";
import { useState, useEffect } from "react";

interface ImageWithFallbackProps extends Omit<ImageProps, "src"> {
  src?: string | null;
  fallback: string;
  placeholderSrc?: string;
}

export const ImageWithFallback = ({
  src,
  fallback,
  alt,
  className = "",
  placeholderSrc,
  ...restProps
}: ImageWithFallbackProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);
  const [imageSrc, setImageSrc] = useState<string>(src || fallback);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setImageSrc(src || fallback);
    setIsLoaded(false);
    setHasFailed(false);
  }, [src, fallback]);

  return (
    <div
      className={`relative overflow-hidden bg-[#f7f7f9] bg-cover bg-center ${className}`}
      style={
        placeholderSrc && !isLoaded
          ? { backgroundImage: `url(${placeholderSrc})` }
          : undefined
      }
    >
      <NextImage
        className={`w-full h-full object-cover transition-opacity duration-300 ease-in-out ${
          isLoaded && !hasFailed ? "opacity-100" : "opacity-0"
        }`}
        src={imageSrc}
        alt={alt}
        onLoad={() => {
          setIsLoaded(true);
        }}
        onError={() => {
          if (imageSrc !== fallback) {
            setImageSrc(fallback);
          } else {
            setHasFailed(true);
          }
        }}
        {...restProps}
      />
    </div>
  );
};
