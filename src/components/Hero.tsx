"use client";

import Image from "next/image";
import { content } from "@/constants/content";
import Link from "../../node_modules/next/link";

const Hero = () => {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="h-screen flex items-center bg-gradient-to-b from-secondary-500 via-secondary-500/30 to-transparent pt-20"
    >
      <div className="container-custom w-full px-4">
        <div className=" mx-auto">
          {/* Hero Grid - Image and Content */}
          <div className="grid md:grid-cols-[42fr_58fr] items-center mb-4 md:mb-8 gap-6 md:gap-8">
            {/* Left - Content */}
            <div className="text-center md:text-left">
              {/* Main Title */}
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-3 md:mb-6 leading-tight">
                {content.hero.title}
              </h1>

              {/* Subtitle */}
              <p className="text-lg md:text-2xl text-gray-700 mb-3 md:mb-6 leading-tight font-semibold">
                {content.hero.subtitle}
              </p>

              <div className="w-20 h-1 bg-primary-500 mx-auto md:mx-0 mb-4 md:mb-8" />

              {/* Description */}
              <p className="text-base md:text-lg text-gray-600 mb-4 md:mb-8">
                {content.hero.description}
              </p>

              {/* CTA Button */}
              <Link
                href={"/kontakt"}
                className="inline-block bg-primary-500 hover:bg-primary-600 text-white font-semibold px-6 md:px-8 py-3 md:py-4 rounded-xl transition-colors"
              >
                Kontaktirajte nas
              </Link>
            </div>

            {/* Right - Image */}
            <div className="rounded-2xl overflow-hidden shadow-sm max-h-64 md:max-h-none">
              <Image
                src="/images/7.webp"
                alt="Rani razvoj deteta"
                width={800}
                height={600}
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
