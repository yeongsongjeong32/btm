"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function ZoomableBuildingPhoto() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        className="hero-image hero-photo-trigger"
        aria-label="BTM 빌딩 사진 크게 보기"
        onClick={() => setIsOpen(true)}
      />
      {isOpen && (
        <div
          className="image-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="BTM 빌딩 사진 확대 보기"
          onClick={() => setIsOpen(false)}
        >
          <button
            type="button"
            className="lightbox-close"
            aria-label="사진 확대 보기 닫기"
            onClick={() => setIsOpen(false)}
          >
            ×
          </button>
          <Image
            className="lightbox-image"
            src="/images/btm-main.jpg"
            alt="부산 동래구 BTM 빌딩 외관"
            width={4000}
            height={3000}
            priority
            onClick={(event) => event.stopPropagation()}
          />
          <p className="lightbox-caption">BTM BUILDING · 클릭하거나 Esc 키를 눌러 닫기</p>
        </div>
      )}
    </>
  );
}
