import Image from "next/image";

const images = [
  { src: "/images/6.webp", alt: "Rad sa bebama" },
  { src: "/images/8.webp", alt: "Podrška razvoju" },
];

const Gallery = () => {
  return (
    <section id="gallery" className="section-padding ">
      <div className="container-custom max-w-6xl px-4">
        <div className="grid md:grid-cols-2 gap-8  mx-auto">
          {images.map((image, index) => (
            <div
              key={index}
              className="rounded-2xl overflow-hidden shadow-sm"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={800}
                height={600}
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
