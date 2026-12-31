import { content } from "@/constants/content";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import ContactForm from "./ContactForm";

const Contact = () => {
  const { emails, phone, address, social } = content.contact;
  const podaci = [
    ...emails.map((email) => ({
      Icon: FaEnvelope,
      naziv: "Email",
      vrednost: email,
      href: `mailto:${email}`,
    })),
    { Icon: FaPhone, naziv: "Telefon", vrednost: phone, href: `tel:${phone}` },
    { Icon: FaMapMarkerAlt, naziv: "Lokacija", vrednost: address, href: undefined },
  ];

  return (
    <section
      id="contact"
      className="section-padding bg-gradient-to-b from-white to-secondary-50"
    >
      <div className="container-custom max-w-6xl px-4 pt-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 stil-title mb-6">
          {content.contact.title}
        </h1>

        <p className="text-lg md:text-xl text-gray-700 max-w-3xl mb-12">
          {content.contact.description}
        </p>

        <div className="grid lg:grid-cols-[2fr_3fr] gap-6 items-stretch">
          {/* Kontakt podaci */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 md:p-10 flex flex-col">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 stil-title mb-8">
              Kontakt podaci
            </h2>

            <ul className="space-y-6 flex-1">
              {podaci.map(({ Icon, naziv, vrednost, href }) => (
                <li key={vrednost} className="flex items-center gap-4">
                  <span className="shrink-0 w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center">
                    <Icon size={20} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm text-gray-500">{naziv}</p>
                    {href ? (
                      <a
                        href={href}
                        className="font-semibold text-gray-900 hover:text-primary-600 break-all"
                      >
                        {vrednost}
                      </a>
                    ) : (
                      <p className="font-semibold text-gray-900">{vrednost}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            {/* Drustvene mreze */}
            <div className="flex flex-wrap gap-3 mt-8 pt-8 border-t border-gray-100">
              <a
                href={social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-gradient-to-br from-purple-600 to-pink-500 text-white font-semibold px-5 py-3 rounded-xl hover:brightness-95"
              >
                <FaInstagram size={20} />
                Instagram
              </a>
              <a
                href={social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-red-600 text-white font-semibold px-5 py-3 rounded-xl hover:brightness-95"
              >
                <FaYoutube size={20} />
                YouTube
              </a>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default Contact;
