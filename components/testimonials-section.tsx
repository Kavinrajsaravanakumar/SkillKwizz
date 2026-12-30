"use client";

import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface Testimonial {
  id: number;
  name: string;
  title: string;
  quote: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Jennifer Cooper",
    title: "Startup Founder, TechFlow",
    quote:
      "SkillKwiz has transformed our hiring process. We've reduced our time-to-hire by 40% and improved candidate quality significantly. The detailed skill reports give us confidence in every hiring decision.",
    image: "/images/homepage/5.png",
  },
  {
    id: 2,
    name: "Michael Donovan",
    title: "HR Director, Global Systems",
    quote:
      "As an enterprise with hundreds of technical hires annually, SkillKwiz has been invaluable. Their comprehensive skill assessments and secure testing environment ensure we get accurate insights into candidate capabilities.",
    image: "/images/homepage/6.png",
  },
  {
    id: 3,
    name: "Sarah Johnson",
    title: "Talent Acquisition, InnovateTech",
    quote:
      "The flexibility of SkillKwiz's platform is what sets it apart. We can customize assessments to our specific needs, and the detailed reports help us make data-driven hiring decisions every time.",
    image: "/images/homepage/6.png",
  },
  {
    id: 4,
    name: "David Chen",
    title: "CTO, FutureTech Solutions",
    quote:
      "The technical assessments from SkillKwiz have been spot-on. We're able to quickly identify candidates with the right skills, saving our engineering team countless hours of interview time.",
    image: "/images/homepage/5.png",
  },
  {
    id: 5,
    name: "Emily Rodriguez",
    title: "Recruiting Manager, Innovate Inc",
    quote:
      "SkillKwiz has become an essential part of our hiring toolkit. The platform is intuitive, the assessments are comprehensive, and the customer support is exceptional.",
    image: "/images/homepage/7.png",
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const moveBy = (step: number) => {
    setActiveIndex((index) => (index + step + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;

    function schedule() {
      window.clearTimeout(timer);
      if (!motion.matches && !document.hidden) {
        timer = window.setTimeout(() => moveBy(1), 5000);
      }
    }

    schedule();
    motion.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      window.clearTimeout(timer);
      motion.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [activeIndex]);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">
          What Our Clients Say
        </h2>

        <div className="relative">
          {/* Navigation buttons */}
          <button
            onClick={() => moveBy(-1)}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-30 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 focus-visible:outline-[#00418d] hidden md:block"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 text-[#00418d]" />
          </button>

          <button
            onClick={() => moveBy(1)}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-30 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 focus-visible:outline-[#00418d] hidden md:block"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 text-[#00418d]" />
          </button>

          {/* Each column stacks all quotes in one cell, so its tallest quote
              sets the height even while other quotes are visible. */}
          <div className="mb-8 grid items-center gap-4 md:grid-cols-[1fr_2fr_1fr] md:px-8">
            {[-1, 0, 1].map((offset) => {
              const preview = offset !== 0;
              const selected = (activeIndex + offset + testimonials.length) % testimonials.length;

              return (
                <div
                  key={offset}
                  aria-hidden={preview}
                  className={preview ? "hidden md:grid" : "grid"}
                >
                  {testimonials.map((testimonial, index) => {
                    const distance = (index - selected + testimonials.length) % testimonials.length;
                    const position = distance === 0
                      ? "translate-x-0 opacity-100"
                      : distance <= testimonials.length / 2
                        ? "translate-x-3 opacity-0"
                        : "-translate-x-3 opacity-0";

                    return (
                      <div
                        key={testimonial.id}
                        aria-hidden={index !== selected}
                        className={`pointer-events-none col-start-1 row-start-1 motion-safe:transition-[transform,opacity] motion-safe:duration-500 motion-safe:ease-in-out ${position}`}
                      >
                        <TestimonialCard testimonial={testimonial} preview={preview} />
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>

          {/* Pagination dots */}
          <div className="flex justify-center space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                aria-current={index === activeIndex ? "true" : undefined}
                className={`w-3 h-3 rounded-full motion-safe:transition-colors ${
                  index === activeIndex ? "bg-[#00418d]" : "bg-gray-300"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial, preview }: { testimonial: Testimonial; preview: boolean }) {
  const size = preview ? 48 : 80;

  return (
    <div
      className={`flex h-full flex-col items-center rounded-lg bg-[#00418d] text-center text-white ${
        preview ? "min-h-[250px] p-3 opacity-70 shadow-md" : "min-h-[350px] p-6 shadow-lg"
      }`}
    >
      <Image
        src={testimonial.image}
        alt={testimonial.name}
        width={size}
        height={size}
        className={`mb-3 rounded-full border-2 border-white object-cover ${preview ? "h-12 w-12" : "h-20 w-20"}`}
      />
      <h3 className={`font-bold ${preview ? "text-sm" : "text-lg"}`}>{testimonial.name}</h3>
      <p className={`text-gray-200 ${preview ? "text-xs" : "text-sm"}`}>{testimonial.title}</p>
      <div className="mb-4 mt-2 flex">
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            className={`fill-[#f6c648] text-[#f6c648] ${preview ? "h-3 w-3" : "h-4 w-4"}`}
          />
        ))}
      </div>
      <p className={preview ? "text-xs" : "text-sm"}>"{testimonial.quote}"</p>
    </div>
  );
}
