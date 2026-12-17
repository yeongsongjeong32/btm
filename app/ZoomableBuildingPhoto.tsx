"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";

const photos = [
  { src: "/images/slide-02.jpg", alt: "BTM 빌딩 전면과 주변 거리" },
  { src: "/images/slide-03.jpg", alt: "BTM 빌딩 전체 전경" },
  { src: "/images/slide-04.jpg", alt: "BTM 빌딩 측면 외관" },
  { src: "/images/slide-05.jpg", alt: "BTM 빌딩 후면 외관" },
  { src: "/images/slide-06.jpg", alt: "BTM 빌딩과 주변 도로" },
  { src: "/images/slide-01.jpg", alt: "BTM 빌딩 입점 안내판과 외관" },
];

export default function ZoomableBuildingPhoto() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const activePhoto = photos[activeIndex];
  const move = (direction: number) => {
    setActiveIndex((index) => (index + direction + photos.length) % photos.length);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % photos.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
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
      <div className="hero-photo-backdrop" style={{ backgroundImage: `url("${activePhoto.src}")` }} aria-hidden="true" />
      <button
        type="button"
        className="hero-image hero-photo-trigger"
        style={{ "--slide-image": `url("${activePhoto.src}")` } as CSSProperties}
        aria-label={`${activePhoto.alt} 크게 보기`}
        onClick={() => setIsOpen(true)}
      />
      <div className="hero-slider-controls" aria-label="건물 사진 슬라이더">
        <button type="button" className="hero-slider-arrow" aria-label="이전 사진" onClick={() => move(-1)}>‹</button>
        <button type="button" className="hero-slider-arrow" aria-label="다음 사진" onClick={() => move(1)}>›</button>
      </div>
      <div className="hero-slider-dots" aria-label="사진 선택">
        {photos.map((photo, index) => (
          <button
            type="button"
            key={photo.src}
            className={`hero-slider-dot${index === activeIndex ? " is-active" : ""}`}
            aria-label={`${index + 1}번 사진 보기`}
            aria-current={index === activeIndex ? "true" : undefined}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>
      {isOpen && (
        <div className="image-lightbox" role="dialog" aria-modal="true" aria-label="BTM 빌딩 사진 확대 보기" onClick={() => setIsOpen(false)}>
          <button type="button" className="lightbox-close" aria-label="사진 확대 보기 닫기" onClick={() => setIsOpen(false)}>×</button>
          <button type="button" className="lightbox-arrow lightbox-prev" aria-label="이전 사진" onClick={(event) => { event.stopPropagation(); move(-1); }}>‹</button>
          <Image className="lightbox-image" src={activePhoto.src} alt={activePhoto.alt} width={3000} height={4000} priority onClick={(event) => event.stopPropagation()} />
          <button type="button" className="lightbox-arrow lightbox-next" aria-label="다음 사진" onClick={(event) => { event.stopPropagation(); move(1); }}>›</button>
          <p className="lightbox-caption">BTM BUILDING · {activeIndex + 1} / {photos.length} · 클릭하거나 Esc 키를 눌러 닫기</p>
        </div>
      )}
    </>
  );
}
