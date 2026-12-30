"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const slides = [
  {
    title: "Skill Assessment",
    image: "Drivers License.jpg",
    alt: "A driving licence",
    fit: "object-cover object-[45%_50%]",
  },
  {
    title: "Quiz Excellence",
    image: "Pick - Laptop.jpg",
    alt: "A candidate standing out in a line of applicants",
    // Keep the pointing finger and the selected candidate together on phones.
    fit: "object-cover object-[40%_50%] landscape:object-center [@media(min-aspect-ratio:23/10)]:object-contain [@media(max-height:32rem)]:object-contain [@media(max-height:32rem)]:pt-24",
  },
  {
    title: "Learning Journey",
    image: "Secure Center.jpg",
    alt: "People wearing headsets at laptop workstations",
    // Anchor the crop in the white space above the headsets on wide screens.
    fit: "object-cover object-[50%_45%] portrait:object-[58%_50%] [@media(max-height:32rem)]:object-contain [@media(max-height:32rem)]:pt-12",
  },
  {
    title: "Hiring Simplified",
    image: "Skill Library.jpg",
    alt: "A tested seal beside a stack of books and a graduation cap",
    // The corner of the cap is about 3% of the image width below its top.
    fit: "object-contain object-[center_80%] [@media(min-aspect-ratio:17/10)]:object-bottom [@media(min-aspect-ratio:17/10)]:pt-[max(0px,5.75rem_-_3vw)] [@media(min-aspect-ratio:9/5)]:pt-24",
    centered: true,
  },
];

const arrowClass =
  "absolute top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#00418d] shadow-md ring-1 ring-blue-100 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00418d] portrait:top-auto portrait:bottom-2 portrait:translate-y-0";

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
      className="relative h-svh w-full overflow-hidden bg-white"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          moveBy(event.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={slide.image}
            aria-hidden={index !== currentSlide}
            className={`absolute inset-0 motion-safe:transition-opacity motion-safe:duration-500 motion-safe:ease-in-out ${
              index === currentSlide ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <Image
              src={`/images/homepage/Carousel/${slide.image}`}
              alt={slide.alt}
              fill
              sizes="100vw"
              className={slide.centered ? `${slide.fit} portrait:hidden` : slide.fit}
              priority={index === 0}
              loading={index === 0 ? undefined : "eager"}
            />
            {slide.centered && (
              // The artwork sits at opposite edges of one wide JPEG. Crop
              // only the white middle on narrow screens, retaining both ends.
              <div
                role="img"
                aria-label={slide.alt}
                className="absolute inset-0 hidden portrait:flex"
              >
                {["left", "right"].map((side) => (
                  <div
                    key={side}
                    className="w-1/2 bg-no-repeat"
                    style={{
                      backgroundImage: `url("/images/homepage/Carousel/${slide.image}")`,
                      backgroundPosition: `${side} 65%`,
                      backgroundSize: "auto min(80vw, 60svh)",
                    }}
                  />
                ))}
              </div>
            )}
            <h2
              className={`absolute top-[max(6.25rem,20%)] w-fit max-w-[calc(100%-2rem)] bg-gradient-to-r from-[#00418d] via-[#335f92] to-[#946400] bg-clip-text text-[clamp(1.625rem,2.75vw,3rem)] font-extrabold leading-tight text-transparent drop-shadow-[0_1px_2px_white] [@media(max-height:32rem)]:text-xl ${
                slide.centered ? "inset-x-0 mx-auto text-center" : "left-4"
              }`}
            >
              {slide.title}
            </h2>
          </div>
        ))}
      </div>

      <div className="absolute inset-0 flex items-end justify-center pb-2 pointer-events-none [&_button]:pointer-events-auto">
        <button
          type="button"
          onClick={() => moveBy(-1)}
          className={`${arrowClass} left-2 md:left-4`}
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
                className={`h-2.5 rounded-full ring-1 ring-white/80 motion-safe:transition-[width,background-color] ${
                  index === currentSlide ? "w-8 bg-[#f73e5d]" : "w-2.5 bg-[#335f92]"
                }`}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => moveBy(1)}
          className={`${arrowClass} right-2 md:right-4`}
          aria-label="Next slide"
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
