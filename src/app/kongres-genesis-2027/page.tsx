import type { Metadata } from "next";
import Image from "next/image";
import { DM_Sans, Playfair_Display } from "next/font/google";
import {
  FaAward,
  FaBullhorn,
  FaCamera,
  FaCheck,
  FaGlobe,
  FaHeartbeat,
  FaUsers,
} from "react-icons/fa";

const dmSans = DM_Sans({ subsets: ["latin", "latin-ext"] });
const playfair = Playfair_Display({ subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  title: "Kongres GENESIS 2027",
  description:
    "GENESIS 2027: Sinergija ženskog zdravlja i ranog razvoja. I Kongres sa međunarodnim učešćem, 18–19. jun 2027, Sava Centar, Beograd.",
};

const PRIJAVA_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSc26bCKROyD5noI9cp6wGsKYgxNwgGQHnM7D7bbMLgjyfv7Fg/viewform";

const razlozi = [
  {
    title: "Jedinstven spoj oblasti",
    Icon: FaHeartbeat,
    text: "Perinatalno zdravlje majke i rani razvoj deteta.",
  },
  {
    title: "Međunarodni program",
    Icon: FaGlobe,
    text: "Vodeći domaći i evropski stručnjaci iz ovih oblasti.",
  },
  {
    title: "KME akreditacija",
    Icon: FaAward,
    text: "Kontinuirana medicinska edukacija za zdravstvene radnike.",
  },
];

const publika = [
  {
    broj: "500",
    title: "Stručnjaka u glavnoj sali",
    text: "Pedijatri, ginekolozi, fizioterapeuti, patronažne sestre, logopedi i psiholozi",
  },
  {
    broj: "240",
    title: "Roditelja na 8 radionica",
    text: "Praktične grupe do 30 roditelja uz direktnu podelu uzoraka",
  },
  {
    broj: "2",
    title: "Kongresna dana",
    text: "Renovirani kongresni prostor i izložbena zona Sava Centra",
  },
];

const celine = [
  {
    title: "Perinatalno zdravlje žene",
    text: "Trudnoća, mentalno zdravlje i oporavak posle porođaja.",
  },
  {
    title: "Neurobiologija ranog razvoja",
    text: "Rana regulacija, privrženost i senzorne integracije.",
  },
  {
    title: "Rani motorni razvoj",
    text: "Prevencija odstupanja i savremeni terapijski pristupi.",
  },
  {
    title: "Interdisciplinarna podrška",
    text: "Timska saradnja stručnjaka i edukacija porodice.",
  },
];

const sponzori = [
  { naziv: "Generalni pokrovitelj", cena: "7.000 €" },
  { naziv: "Zlatni sponzor", cena: "4.000 €" },
  { naziv: "Srebrni sponzor", cena: "2.500 €" },
];

const redovi = [
  {
    naziv: "Broj dostupnih mesta",
    vrednosti: ["1 (ekskluzivno)", "2 mesta", "3 mesta"],
  },
  {
    naziv: "Izlaganje u programu",
    vrednosti: ["20 min predavanje", "10 min prezentacija", "—"],
  },
  {
    naziv: "Izložbeni prostor u foajeu",
    vrednosti: [
      "Premijum štand (do 6 m²)",
      "Standardni štand (3–4 m²)",
      "Izlagački pult (2 m²)",
    ],
  },
  {
    naziv: "Brending i kongresne torbe",
    vrednosti: [
      "Glavna bina + torbe + promo mejl",
      "Bina + program + insert u torbe",
      "Sponzorski zid + insert u torbe",
    ],
  },
  {
    naziv: "Gratis kotizacije",
    vrednosti: [
      "4 pune kotizacije",
      "3 pune kotizacije",
      "2 pune kotizacije",
    ],
  },
];

const radionice = [
  {
    naziv: "Sponzor roditeljske radionice",
    cena: "1.500 €",
    dostupno: "Dostupno: 8 paketa (po 1 radionici za 30 roditelja)",
    boja: "text-[#c08420]",
    bojaDostupno: "text-[#1b4d49]",
    kvacica: "text-[#1b4d49]",
    stavke: [
      ["Ekskluzivnost", "Naziv brenda u naslovu radionice"],
      ["Direktan kontakt", "3 min obraćanja roditeljima u sali"],
      ["Uzorkovanje", "Podela poklon-paketa svim učesnicima"],
      ["Vidljivost", "Roll-up baner u sali + 1 kotizacija"],
    ],
  },
  {
    naziv: "Izlagački štand / pult",
    cena: "1.000 €",
    dostupno: "Dostupno: 5 pozicija u izložbenoj zoni",
    boja: "text-[#1b4d49]",
    bojaDostupno: "text-[#c08420]",
    kvacica: "text-[#c08420]",
    stavke: [
      ["Opremljen pult", "Sto, 2 stolice i priključak za struju"],
      ["Frekventna zona", "Foaje za kafe-pauze oba dana"],
      ["Promocija", "Navođenje na sajtu i u programu kongresa"],
      ["Akreditacija", "1 izlagačka propusnica za oba dana"],
    ],
  },
];

const vidljivost = [
  {
    title: "Pre događaja",
    Icon: FaBullhorn,
    text: "Kampanja na društvenim mrežama, mejling liste i najave na sajtu.",
  },
  {
    title: "Tokom događaja",
    Icon: FaUsers,
    text: "LED ekrani, sponzorski zid, kongresne torbe i štandovi u foajeu.",
  },
  {
    title: "Posle događaja",
    Icon: FaCamera,
    text: "Zvanične zahvalnice, foto-video izveštaj i objava partnera.",
  },
];

function Section({
  kicker,
  title,
  cream,
  gold,
  children,
}: {
  kicker: string;
  title: string;
  cream?: boolean;
  gold?: boolean;
  children: React.ReactNode;
}) {
  // gold: zlatan nadnaslov i zelena linija, inače obrnuto (kao na slajdovima)
  return (
    <section className={`py-16 md:py-20 ${cream ? "bg-[#f9f8f3]" : "bg-white"}`}>
      <div className="container-custom px-4 max-w-6xl mx-auto">
        <p
          className={`text-sm font-bold uppercase tracking-wider mb-2 ${gold ? "text-[#c08420]" : "text-[#1b4d49]"}`}
        >
          {kicker}
        </p>
        <h2
          className={`${playfair.className} text-3xl md:text-5xl font-bold text-[#143736]`}
        >
          {title}
        </h2>
        <div
          className={`w-16 h-1 mt-4 mb-10 ${gold ? "bg-[#1b4d49]" : "bg-[#d99a26]"}`}
        />
        {children}
      </div>
    </section>
  );
}

export default function KongresPage() {
  return (
    <main className={`${dmSans.className} pt-16 md:pt-20`}>
      {/* Naslovna */}
      <header className="bg-[#143736] text-[#f9f8f3] py-16 md:py-24">
        <div className="container-custom px-4 max-w-6xl mx-auto flex flex-col-reverse md:flex-row md:items-center justify-between gap-10">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-[#e0a83c] mb-4">
              Poziv za partnerstvo i sponzorstvo
            </p>
            <h1
              className={`${playfair.className} text-5xl lg:text-7xl font-bold mb-4`}
            >
              GENESIS 2027
            </h1>
            <p
              className={`${playfair.className} italic font-bold text-2xl lg:text-3xl text-[#e0a83c]`}
            >
              Sinergija ženskog zdravlja i ranog razvoja
            </p>
            <div className="w-20 h-1 bg-[#e0a83c] my-8" />
            <p className="text-lg md:text-xl">
              I Kongres sa međunarodnim učešćem • 18–19. jun 2027. • Sava
              Centar, Beograd
            </p>
            <p className="text-[#a9c0bb] mt-3 mb-8">
              Organizator: Udruženje „Od prvog pokreta do prvog skoka“
            </p>
            <a
              href={PRIJAVA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#e0a83c] hover:brightness-95 text-[#143736] font-bold px-7 py-3 rounded-xl"
            >
              Prijavi se za kongres
            </a>
          </div>
          <div className="bg-white rounded-2xl p-3 self-center shrink-0">
            <Image
              src="/genesis-logo.jpg"
              alt="Logo kongresa GENESIS"
              width={768}
              height={1024}
              priority
              className="w-48 lg:w-72 h-auto"
            />
          </div>
        </div>
      </header>

      <Section
        kicker="Koncept i naučni kredibilitet"
        title="Zašto GENESIS 2027?"
        cream
      >
        <div className="grid md:grid-cols-3 gap-8">
          {razlozi.map(({ title, text, Icon }, i) => (
            <div
              key={title}
              className="bg-white border border-[#e3e1d8] rounded-2xl p-8"
            >
              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${i === 1 ? "bg-[#fdf3df] text-[#c08420]" : "bg-[#e6f1f0] text-[#1b4d49]"}`}
              >
                <Icon size={26} />
              </div>
              <h3 className="text-xl font-bold text-[#143736] mb-3">{title}</h3>
              <p className="text-[#4a5f5d]">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        kicker="Doseg i struktura učesnika"
        title="Publika u brojkama"
        gold
      >
        <div className="grid md:grid-cols-3 gap-10 md:gap-0 md:divide-x divide-[#e6e8ee] text-center">
          {publika.map((p, i) => (
            <div key={p.title} className="px-6">
              <p
                className={`${playfair.className} text-7xl md:text-8xl font-bold ${i === 1 ? "text-[#d99a26]" : "text-[#1b4d49]"}`}
              >
                {p.broj}
              </p>
              <div
                className={`w-12 h-1 mx-auto my-4 ${i === 1 ? "bg-[#1b4d49]" : "bg-[#d99a26]"}`}
              />
              <h3 className="text-lg font-bold text-[#143736] mb-2">
                {p.title}
              </h3>
              <p className="text-[#4a5f5d]">{p.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        kicker="Naučni i praktični program"
        title="Glavne tematske celine"
        cream
      >
        <div className="grid md:grid-cols-2 gap-8">
          {celine.map((c, i) => (
            <div key={c.title} className="bg-white rounded-2xl p-8 flex gap-5">
              <span
                className={`shrink-0 w-12 h-12 rounded-full text-white font-bold flex items-center justify-center ${i === 1 || i === 2 ? "bg-[#d99a26]" : "bg-[#1b4d49]"}`}
              >
                0{i + 1}
              </span>
              <div>
                <h3 className="text-xl font-bold text-[#143736] mb-1">
                  {c.title}
                </h3>
                <p className="text-[#4a5f5d]">{c.text}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        kicker="B2B partnerstva u glavnom programu"
        title="Glavni sponzorski paketi"
        gold
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-center text-[#143736]">
            <thead className="bg-[#143736] text-white">
              <tr>
                <th className="text-left p-5">Sadržaj paketa</th>
                {sponzori.map((s, i) => (
                  <th
                    key={s.naziv}
                    className={`p-5 ${i === 0 ? "bg-[#1b4d49]" : ""}`}
                  >
                    <span className="block">{s.naziv}</span>
                    <span className="block text-2xl text-[#f0c14b]">
                      {s.cena}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {redovi.map((r) => (
                <tr
                  key={r.naziv}
                  className="border-b border-[#e3e1d8] odd:bg-[#f9f8f3]"
                >
                  <th className="text-left p-5">{r.naziv}</th>
                  {r.vrednosti.map((v, i) => (
                    <td key={i} className="p-5">
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        kicker="B2C pristup roditeljima i izlagačka zona"
        title="Paketi za radionice i izlagače"
        cream
      >
        <div className="grid md:grid-cols-2 gap-8">
          {radionice.map((p) => (
            <div
              key={p.naziv}
              className="bg-white border border-[#e3e1d8] rounded-2xl p-8"
            >
              <div className="flex flex-wrap justify-between items-baseline gap-2 mb-4">
                <h3 className="text-xl font-bold text-[#143736]">{p.naziv}</h3>
                <span
                  className={`${playfair.className} text-3xl font-bold ${p.boja}`}
                >
                  {p.cena}
                </span>
              </div>
              <p className={`font-bold mb-5 ${p.bojaDostupno}`}>{p.dostupno}</p>
              <ul className="space-y-3 text-[#2f4644]">
                {p.stavke.map(([naslov, opis]) => (
                  <li key={naslov} className="flex gap-3">
                    <FaCheck className={`shrink-0 mt-1 ${p.kvacica}`} />
                    <span>
                      <strong>{naslov}:</strong> {opis}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section
        kicker="Komunikaciona podrška partnerima"
        title="Vidljivost pre, tokom i posle kongresa"
        gold
      >
        <div className="grid md:grid-cols-3 gap-8 text-center">
          {vidljivost.map(({ title, text, Icon }, i) => (
            <div key={title}>
              <div
                className={`w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center text-white ${i === 1 ? "bg-[#d99a26]" : "bg-[#1b4d49]"}`}
              >
                <Icon size={24} />
              </div>
              <div className="bg-[#f9f8f3] rounded-2xl p-6">
                <h3 className="text-xl font-bold text-[#143736] mb-2">
                  {i + 1}. {title}
                </h3>
                <p className="text-[#4a5f5d]">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Rezervacija */}
      <section className="bg-[#143736] text-[#f9f8f3] text-center py-16 md:py-24 px-4">
        <p className="text-sm font-bold uppercase tracking-wider text-[#e0a83c] mb-4">
          Rezervacija partnerskih pozicija
        </p>
        <h2
          className={`${playfair.className} text-3xl md:text-5xl font-bold max-w-4xl mx-auto`}
        >
          Postanite partner kongresa GENESIS 2027
        </h2>
        <div className="w-20 h-1 bg-[#e0a83c] mx-auto my-8" />
        <p className="text-lg max-w-3xl mx-auto mb-3">
          Broj pozicija je strogo ograničen (1 Generalni, 2 Zlatna, 3 Srebrna,
          8 radionica, 5 pultova).
        </p>
        <p className="text-lg font-bold text-[#e0a83c] mb-10">
          Uslovi uplate: 50% po potpisivanju ugovora • 50% do 15. maja 2027.
        </p>
        <p className="text-xl font-bold mb-2">Jelena Despotović</p>
        <p className="text-[#a9c0bb] mb-3">
          Osnivač udruženja „Od prvog pokreta do prvog skoka“ • Predsednik
          Organizacionog odbora
        </p>
        <p className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[#e0a83c]">
          <a href="https://www.udruzenjeops.rs" className="hover:underline">
            www.udruzenjeops.rs
          </a>
          <a href="mailto:vezbezabebe@gmail.com" className="hover:underline">
            vezbezabebe@gmail.com
          </a>
          <a href="tel:+381603011147" className="hover:underline">
            +381603011147
          </a>
        </p>
      </section>
    </main>
  );
}
