import Image from "next/image";

const images = [
  { src: "/images/pocetna/galerija-1.webp", alt: "Beba puzi ka igračkama" },
  { src: "/images/pocetna/galerija-2.webp", alt: "Sedenje uz podršku terapeuta" },
  { src: "/images/pocetna/galerija-3.webp", alt: "Igra za stolom" },
  { src: "/images/pocetna/galerija-4.webp", alt: "Terapeut i beba" },
];

const Gallery = () => {
  return (
    <section id="gallery" className="section-padding ">
      <div className="container-custom max-w-6xl px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="rounded-2xl overflow-hidden shadow-sm"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={720}
                height={960}
                sizes="(max-width: 1024px) 50vw, 270px"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
