"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";

function shuffleArray(array) {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
}

function checkImageExists(url) {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
}

export default function Gallery() {
  const [emblaRef, embla] = useEmblaCarousel({
    loop: true,
    align: "center",
    skipSnaps: false,
    draggable: true,
    dragFree: true,
  });
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  const scrollPrev = useCallback(() => embla?.scrollPrev(), [embla]);
  const scrollNext = useCallback(() => embla?.scrollNext(), [embla]);

  useEffect(() => {
    const count = 56;
    const imgList = Array.from({ length: count }, (_, i) => ({
      src: `/images/gallery/hostel${i + 1}.jpeg`,
      alt: `Hostel image ${i + 1}`,
    }));

    async function filterExistingImages() {
      const results = await Promise.all(
        imgList.map(async (img) => {
          const exists = await checkImageExists(img.src);
          return exists ? img : null;
        })
      );
      const filtered = results.filter(Boolean);
      setImages(shuffleArray(filtered));
      setLoading(false);
    }

    filterExistingImages();
  }, []);

  if (loading)
    return <p className="text-center text-white py-16">Loading gallery...</p>;

  return (
    <section className="py-16 px-6 text-white overflow-hidden" id="gallery">
      <h2 className="text-center text-3xl font-medium text-white mb-8">
        Our Guest Gallery
      </h2>

      <div className="relative w-full max-w-7xl mx-auto">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex touch-pan-y will-change-transform cursor-grab active:cursor-grabbing">
            {images.map(({ src, alt }, i) => (
              <div
                key={i}
                className="flex-[0_0_80%] sm:flex-[0_0_260px] px-2 shrink-0 flex flex-col items-center rounded-xl overflow-hidden shadow-xl"
              >
                <div className="relative w-full h-[380px]">
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    className="object-cover"
                    draggable={false}
                    priority={i < 3}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <button
          onClick={scrollPrev}
          className="text-4xl text-[#A9B2FF] absolute left-0 top-1/2 -translate-y-1/2 z-10"
        >
          <i className="uil uil-angle-left"></i>
        </button>
        <button
          onClick={scrollNext}
          className="text-4xl text-[#A9B2FF] absolute right-0 top-1/2 -translate-y-1/2 z-10"
        >
          <i className="uil uil-angle-right"></i>
        </button>
      </div>
    </section>
  );
}
