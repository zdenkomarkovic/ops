"use client";

import Image from "next/image";
import Link from "next/link";
import { content } from "@/constants/content";
import {
  FaInstagram,
  FaYoutube,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

const linkovi = [
  { name: "Početna", href: "/" },
  { name: "O udruženju", href: "/o-nama" },
  { name: "Za roditelje", href: "/za-roditelje" },
  { name: "Kursevi", href: "/kursevi" },
  { name: "Kongres Genesis 2027", href: "/kongres-genesis-2027" },
  { name: "Blog", href: "/blog" },
  { name: "Statut", href: "/statut" },
  { name: "Kontakt", href: "/kontakt" },
];

const Naslov = ({ children }: { children: React.ReactNode }) => (
  <div className="mb-5">
    <h4 className="text-lg font-bold">{children}</h4>
    <div className="w-10 h-1 bg-primary-500 mt-2" />
  </div>
);

const Footer = () => {
  const { emails, phone, address, social } = content.contact;

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom max-w-6xl px-4 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-[3fr_4fr_3fr] gap-10 mb-10">
          {/* Logo, opis i mreze */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <Image
                src="/images/logo.webp"
                alt="OPS Logo"
                width={80}
                height={80}
                className="h-20 w-auto"
              />
            </Link>
            <p className="text-gray-300 leading-relaxed text-sm mb-5 max-w-xs">
              Od prvog pokreta do prvog skoka - Udruženje za podršku ranom
              razvoju deteta
            </p>
            <div className="flex gap-3">
              <a
                href={social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-br from-purple-600 to-pink-500 p-3 rounded-xl hover:brightness-110"
                aria-label="Instagram"
              >
                <FaInstagram size={20} />
              </a>
              <a
                href={social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-red-600 p-3 rounded-xl hover:brightness-110"
                aria-label="YouTube"
              >
                <FaYoutube size={20} />
              </a>
            </div>
          </div>

          {/* Brzi linkovi */}
          <div>
            <Naslov>Brzi linkovi</Naslov>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              {linkovi.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-gray-300 hover:text-primary-400 transition-colors"
                  >
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <Naslov>Kontakt</Naslov>
            <ul className="space-y-3 text-sm text-gray-300">
              {emails.map((email) => (
                <li key={email} className="flex items-center gap-3">
                  <FaEnvelope className="shrink-0 text-primary-400" />
                  <a
                    href={`mailto:${email}`}
                    className="hover:text-primary-400 transition-colors break-all"
                  >
                    {email}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-3">
                <FaPhone className="shrink-0 text-primary-400" />
                <a
                  href={`tel:${phone}`}
                  className="hover:text-primary-400 transition-colors"
                >
                  {phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaMapMarkerAlt className="shrink-0 text-primary-400" />
                <span>{address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 pt-6 text-sm text-gray-400 flex flex-col md:flex-row justify-between items-center gap-3 text-center">
          <p>
            © {new Date().getFullYear()} OPS - Od prvog pokreta do prvog skoka.
            Sva prava zadržana.
          </p>
          <p>
            Izrada sajta:{" "}
            <Link
              href="https://manikamwebsolutions.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary-500 transition-colors underline"
            >
              Manikam Web Solutions
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
