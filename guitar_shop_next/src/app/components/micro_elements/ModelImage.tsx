"use client";

import { useEffect, useRef, useState } from "react";
import { Guitar } from "lucide-react";

interface ModelImageProps {
  src: string | null;
  alt: string;
  customClass?: string;
}

// Shows the guitar photo, or a neutral placeholder when the photo is missing
export default function ModelImage({ src, alt, customClass }: ModelImageProps) {
  const [failed, setFailed] = useState(!src);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setFailed(!src);
  }, [src]);

  // The image can fail before React attaches onError (server-rendered markup)
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="mb-2 w-full h-[150px] flex items-center justify-center rounded-md bg-[#F4F4F4]"
      >
        <Guitar size={56} strokeWidth={1.25} color="#BDBDBD" aria-hidden="true" />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={imgRef}
      src={src ?? ""}
      alt={alt}
      className={`mb-2 object-contain w-full max-w-[100%] h-[150px] ${customClass ?? ""}`}
      onError={() => setFailed(true)}
    />
  );
}
