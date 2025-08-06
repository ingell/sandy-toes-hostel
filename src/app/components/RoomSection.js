"use client";

import { useEffect, useCallback, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";

const rooms = [
  { image: "/images/room4.jpg", title: "Mixed Dorm Room" },
  { image: "/images/room1.jpg", title: "Double Bed Dorm" },
  { image: "/images/room2.jpg", title: "Female Dorm Room" },
  { image: "/images/room3.jpg", title: "Private Room" },
];

export default function Rooms() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    skipSnaps: false,
    draggable: true,
    dragFree: true,
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="py-16 px-4 overflow-hidden" id="rooms">
      <h2 className="text-center text-3xl font-medium text-white mb-8">
        Stay with us
      </h2>

      <div className="relative w-full max-w-4xl mx-auto">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {rooms.map((room, i) => (
              <div
                key={i}
                className="flex-[0_0_188px] mr-6 flex flex-col items-center"
              >
                <div className="relative w-[188px] h-[287px] rounded-xl overflow-hidden shadow-lg">
                  <Image
                    src={room.image}
                    alt={room.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="text-white text-lg font-medium mt-3 text-center">
                  {room.title}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation buttons */}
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

      <div className="mt-10 text-center">
        <a
          href="#contact"
          className="bg-[#FFDBA9] px-6 py-3 rounded-full text-black hover:bg-[#fcd694] border-[#FFDBA9] border-1"
        >
          BOOK NOW
        </a>
      </div>
    </section>
  );
}
