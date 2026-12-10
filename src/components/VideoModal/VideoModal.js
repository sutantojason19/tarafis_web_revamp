"use client";

import { useEffect } from "react";

function getEmbedUrl(videoUrl) {
  if (!videoUrl?.trim()) return null;

  try {
    const url = new URL(videoUrl.trim());

    // Only allow HTTP and HTTPS URLs
    if (!["http:", "https:"].includes(url.protocol)) {
      return null;
    }

    // Standard YouTube URL
    if (
      url.hostname === "www.youtube.com" ||
      url.hostname === "youtube.com"
    ) {
      const videoId = url.searchParams.get("v");

      if (videoId) {
        return `https://www.youtube.com/embed/${videoId}`;
      }

      // Already an embed URL
      if (url.pathname.startsWith("/embed/")) {
        return url.href;
      }
    }

    // Shortened YouTube URL
    if (url.hostname === "youtu.be") {
      const videoId = url.pathname.split("/")[1];

      return videoId
        ? `https://www.youtube.com/embed/${videoId}`
        : null;
    }

    // Google Drive URL
    if (url.hostname === "drive.google.com") {
      const match = url.pathname.match(/\/file\/d\/([^/]+)/);

      if (match) {
        return `https://drive.google.com/file/d/${match[1]}/preview`;
      }

      return null;
    }

    // Other video URLs
    return url.href;

  } catch {
    return null;
  }
}

export default function VideoModal({ isOpen, onClose, videoUrl }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center px-4"
      aria-modal="true"
      role="dialog"
    >
      {/* Backdrop */}
      <button
        type="button"
        className="absolute inset-0 bg-black/70"
        onClick={onClose}
        aria-label="Close video modal"
      />

      {/* Modal */}
      <div
        className="relative z-10 w-full max-w-4xl overflow-hidden rounded-2xl bg-black shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
          aria-label="Close"
        >
          ✕
        </button>

        {/* 16:9 video wrapper */}
        <div className="relative w-full pt-[56.25%]">
          <iframe
            className="absolute inset-0 h-full w-full"
            src={getEmbedUrl(videoUrl) || ""}
            title="Video"
            frameBorder="0"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
