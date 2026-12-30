"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const slides = [
  {
    title: "Skill Assessment",
    image: "Drivers License.jpg",
    alt: "A driving licence",
  },
  {
    title: "Quiz Excellence",
    image: "Pick - Laptop.jpg",
    alt: "A candidate standing out in a line of applicants",
  },
  {
    title: "Learning Journey",
    image: "Secure Center.jpg",
    alt: "People wearing headsets at laptop workstations",
  },
  {
    title: "Hiring Simplified",
    image: "Skill Library.jpg",
    alt: "A tested seal beside a stack of books and a graduation cap",
    centered: true,
  },
];

const arrowClass =
  "grid h-11 w-11 place-items-center rounded-full bg-white text-[#00418d] shadow-md ring-1 ring-blue-100 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00418d] md:absolute md:top-1/2 md:-translate-y-1/2";

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  function moveBy(step: number) {
    setCurrentSlide((index) => (index + step + slides.length) % slides.length);
  }

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;

    function schedule() {
      window.clearTimeout(timer);
      if (!reducedMotion.matches && !document.hidden) {
        timer = window.setTimeout(() => moveBy(1), 5000);
      }
    }

    schedule();
    reducedMotion.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      window.clearTimeout(timer);
      reducedMotion.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [currentSlide]);

  return (
    <section
      aria-label="SkillKwiz banners"
      aria-roledescription="carousel"
      className="relative mx-auto max-w-[100rem] bg-white pt-4"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          moveBy(event.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div className="relative mx-4 h-[clamp(17rem,80vw,32rem)] md:mx-20 md:h-[clamp(21rem,min(64vw,100svh-10.5rem),54rem)]">
        {slides.map((slide, index) => (
          <div
            key={slide.image}
            aria-hidden={index !== currentSlide}
            className={`absolute inset-0 flex flex-col motion-safe:transition-opacity motion-safe:duration-500 motion-safe:ease-in-out ${
              index === currentSlide ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <h2
              className={`z-10 w-fit max-w-full bg-gradient-to-r from-[#00418d] via-[#335f92] to-[#946400] bg-clip-text text-[clamp(1.625rem,3vw,2.75rem)] font-extrabold leading-tight text-transparent md:absolute md:top-[6%] ${
                slide.centered ? "self-center text-center" : "text-left"
              }`}
            >
              {slide.title}
            </h2>
            <div className="relative mt-3 flex-1 md:mt-0">
              <Image
                src={`/images/homepage/Carousel/${slide.image}`}
                alt={slide.alt}
                fill
                sizes="(min-width: 1600px) 1440px, (min-width: 768px) calc(100vw - 10rem), calc(100vw - 2rem)"
                className="object-contain"
                priority={index === 0}
                loading={index === 0 ? undefined : "eager"}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-4 py-2">
        <button
          type="button"
          onClick={() => moveBy(-1)}
          className={`${arrowClass} md:left-5`}
          aria-label="Previous slide"
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        <div className="flex">
          {slides.map((slide, index) => (
            <button
              key={slide.image}
              type="button"
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === currentSlide ? "true" : undefined}
              className="grid h-11 w-10 place-items-center rounded-full focus-visible:outline-[#00418d]"
            >
              <span
                className={`h-2.5 rounded-full motion-safe:transition-[width,background-color] ${
                  index === currentSlide ? "w-8 bg-[#f73e5d]" : "w-2.5 bg-[#335f92]"
                }`}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => moveBy(1)}
          className={`${arrowClass} md:right-5`}
          aria-label="Next slide"
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
