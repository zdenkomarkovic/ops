import Image from "next/image";
import { content } from "@/constants/content";
import { FaCheckCircle } from "react-icons/fa";

const Education = () => {
  return (
    <section
      id="education"
      className="section-padding bg-gradient-to-b from-secondary-50 to-white"
    >
      <div className="container-custom max-w-6xl px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-primary-500 home-title home-title-gold mb-6 md:mb-12">
          {content.education.title}
        </h2>

        {/* Intro Paragraphs */}
        <div className="mb-6 md:mb-12 space-y-3 md:space-y-6">
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            {content.education.intro1}
          </p>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            {content.education.intro2}
          </p>
        </div>

        {/* Practice Items */}
        <div className="bg-white p-4 md:p-10 rounded-2xl border border-gray-100 shadow-sm mb-6 md:mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-primary-500 mb-4 md:mb-8">
            {content.education.practiceTitle}
          </h3>
          <ul className="space-y-2 md:space-y-6">
            {content.education.practiceItems.map((item, index) => (
              <li key={index} className="flex items-start">
                <FaCheckCircle
                  className="text-primary-500 mt-1 mr-4 flex-shrink-0"
                  size={24}
                />
                <span className="text-lg md:text-xl text-gray-700 leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Image */}
        <div className="max-w-2xl mx-auto rounded-2xl overflow-hidden shadow-sm">
          <Image
            src="/images/pocetna/edukacija.webp"
            alt="Edukacija i razvoj"
            width={1200}
            height={1200}
            sizes="(max-width: 704px) 100vw, 672px"
            className="w-full h-auto object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Education;
