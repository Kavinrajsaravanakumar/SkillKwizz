"use client";
import Image from "next/image";
import Link from "next/link";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <LetterCarousel />

      {/* Main container with relative positioning */}
      <div className="relative">
        {/* Video Section */}
        <section
          className="relative flex min-h-[68svh] items-center overflow-hidden pb-[10vw] text-white"
        >
          {/* Background Video */}
          <video
            className="absolute top-0 left-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          <div className="w-full max-w-7xl mx-auto px-6 py-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center h-full">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                  Assessments in Secure Centers
                </h1>
                {/* <p className="text-lg mb-8">
                  Interactive, fun, and personalized learning designed to boost
                  your knowledge effortlessly.
                </p> */}
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center bg-[#f73e5d] text-white px-8 py-3 rounded-full font-medium hover:bg-opacity-90 transition-all"
                >
                  Get Started
                </Link>
              </div>

              {/* Globe Image positioned to the right of the text */}
              <div className="flex justify-center items-center">
                <Image
                  src="/images/homepage/home_globe.gif"
                  alt="SkillKwiz assessment platform"
                  width={600}
                  height={400}
                  className="w-full max-w-md h-auto"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Keep the overlap proportional to the image, independent of viewport height. */}
        <div className="relative z-10 -mt-[8vw]">
          <Image
            src="/images/homepage/call-center.png"
            alt="Call center agents with headsets"
            width={1280}
            height={636}
            className="ml-auto h-auto w-[88%] md:w-[76%]"
          />
          <h2 className="absolute left-0 top-[55%] w-fit max-w-[52%] -translate-y-1/2 bg-[#f6c648] py-2 pl-4 pr-6 text-sm font-bold text-[#00418d] [clip-path:polygon(0_0,calc(100%_-_1rem)_0,100%_100%,0_100%)] sm:py-4 sm:pl-8 sm:pr-10 sm:text-xl md:top-1/2 md:min-w-[40%] md:text-center">
            SkillKwiz – Verified Skills, Simplified Hiring
          </h2>
        </div>
      </div>

      {/* Rest of the content */}
      <div className="bg-white relative" style={{ zIndex: 3 }}>
        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>
    </div>
  );
}
