"use client";

import { useState } from "react";
import Image, { ImageProps } from "next/image";

export default function ImageWithFallback(props: ImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="absolute inset-0 bg-gradient-to-br from-[var(--border)] to-[var(--cream)]"
        aria-hidden
      />
    );
  }

  return (
    <Image
      {...props}
      onError={() => setFailed(true)}
    />
  );
}
