import Image from "next/image";

export default function AuthenticateSkillsSection() {
  const pairClass =
    "grid grid-cols-2 items-start gap-x-3 gap-y-6 w-full max-w-sm mx-auto md:grid-cols-1 md:max-w-40 lg:grid-cols-2 lg:max-w-none";
  const imageClass =
    "w-full h-auto motion-safe:transition-transform motion-safe:duration-500 ease-out motion-safe:group-hover:-translate-y-2";

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_1.25fr_1fr] lg:grid-cols-3">
          {/* The source images already include opposing tilts. */}
          <div className={pairClass}>
            <div className="group">
              <Image
                src="/images/homepage/skills_1.png"
                alt="Professional working at night"
                width={350}
                height={521}
                className={`${imageClass} motion-safe:group-hover:rotate-[5deg]`}
              />
            </div>
            <div className="group mt-8 md:mt-0 lg:mt-20">
              <Image
                src="/images/homepage/skills_2.png"
                alt="Professional in tech environment"
                width={350}
                height={521}
                className={`${imageClass} motion-safe:group-hover:-rotate-[5deg]`}
              />
            </div>
          </div>

          {/* Center content */}
          <div className="text-center">
            <h2 className="text-3xl font-bold text-[#00418d] mb-4">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </div>

          {/* Right side stacked images */}
          <div className={pairClass}>
            <div className="group mt-8 md:mt-0 lg:mt-20">
              <Image
                src="/images/homepage/skills_3.png"
                alt="Professional at workstation"
                width={350}
                height={520}
                className={`${imageClass} motion-safe:group-hover:rotate-[5deg]`}
              />
            </div>
            <div className="group">
              <Image
                src="/images/homepage/skills_4.png"
                alt="Business professional looking at digital interface"
                width={350}
                height={520}
                className={`${imageClass} motion-safe:group-hover:-rotate-[5deg]`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
