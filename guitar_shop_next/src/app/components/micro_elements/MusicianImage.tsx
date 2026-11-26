"use client";

import { useState, useEffect, useRef } from "react";

interface MusicianImageProps {
  src: string | null;
  alt: string;
  customClass?: string;
}

const FALLBACK_IMAGE = "/defaultImg.png";

export default function MusicianImage({
  src,
  alt,
  customClass,
}: MusicianImageProps) {
  const [imgSrc, setImgSrc] = useState(src || FALLBACK_IMAGE);

  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setImgSrc(src || FALLBACK_IMAGE);
  }, [src]);

  // The image can fail before React attaches onError (server-rendered markup)
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0 && imgSrc !== FALLBACK_IMAGE)
      setImgSrc(FALLBACK_IMAGE);
  }, [imgSrc]);

  return (
    <img
      ref={imgRef}
      src={imgSrc}
      alt={alt}
      className={`w-[90%] h-[85%] object-cover ${customClass}`}
      onError={() => {
        if (imgSrc !== FALLBACK_IMAGE) setImgSrc(FALLBACK_IMAGE);
      }}
    />
  );
}
