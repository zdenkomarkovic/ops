import Image from "next/image";
import { content } from "@/constants/content";

type Clan = {
  id?: string;
  ime: string;
  funkcija?: string; // funkcija u udruženju
  zvanje: string;
  slika: string;
  uvod: string[];
  biografija: { naslov?: string; stavke: string[] }[];
};

const { president, biography } = content;

const tim: Clan[] = [
  {
    id: "biography", // link sa pocetne: /o-nama#biography
    ime: president.name,
    zvanje: president.title,
    slika: "/images/president.webp",
    uvod: [president.intro, biography.birthInfo],
    biografija: [
      {
        naslov: "Formalno obrazovanje",
        stavke: biography.formalEducation.items.map((s) =>
          [
            `${s.period} ${s.institution}`,
            `Stečeno zvanje: ${s.degree}`,
            "thesis" in s ? `Diplomski rad: ${s.thesis}` : "",
            "grade" in s ? s.grade : "",
            "note" in s ? s.note : "",
          ]
            .filter(Boolean)
            .join(" · ")
        ),
      },
      {
        naslov: "Neformalno obrazovanje",
        stavke: biography.informalEducation.items,
      },
      { naslov: "Stručni radovi", stavke: biography.publications },
    ],
  },
  {
    ime: "Dr Marija Bogićević",
    funkcija: "Predsednica naučnog odbora",
    zvanje: "Specijalista fizikalne medicine i rehabilitacije",
    slika: "/images/tim/marija-bogicevic.jpg",
    uvod: [
      "Specijalista fizikalne medicine i rehabilitacije sa profesionalnim iskustvom od 2016. godine. Poseban fokus u radu predstavljaju posturalna odstupanja, deformiteti i druga stanja kičmenog stuba kod dece školskog uzrasta, kao i oboljenja i bolna stanja kičmenog stuba kod odraslih.",
      "Individualni pristup pacijentu, uz primenu akupunkture i manuelnih tehnika kao dela sveobuhvatnog programa lečenja i rehabilitacije.",
    ],
    biografija: [
      {
        naslov: "Radno iskustvo",
        stavke: [
          "Dom zdravlja MediGroup Požeška, septembar 2025 – danas: lekar specijalista fizikalne medicine i rehabilitacije",
          "Dom zdravlja MediGroup Dorćol, decembar 2024 – avgust 2025: lekar specijalista fizikalne medicine i rehabilitacije",
          "Specijalistička ordinacija Valmedic, 2016 – 2024: doktor medicine, a nakon završetka specijalizacije lekar specijalista fizikalne medicine i rehabilitacije",
        ],
      },
      {
        naslov: "Obrazovanje i klinički staž",
        stavke: [
          "Specijalizacija iz fizikalne medicine i rehabilitacije, završena 2024. godine",
          "Medicinski fakultet Univerziteta u Beogradu, diplomirala 2015. godine",
          "Klinički staž nakon završetka fakulteta: Dom zdravlja „Dr Simo Milošević“, Beograd",
        ],
      },
      {
        naslov: "Dodatne edukacije",
        stavke: [
          "Schroth metoda za lekare (mart 2026): procena i lečenje skolioza",
          "Klinička primena akupunkture, jednogodišnja edukacija: Srpsko udruženje za integrativnu medicinu (SUIM) i Klinika za rehabilitaciju „Dr Miroslav Zotović“",
          "Osteopatija: seminari, Osteostill Academy",
          "Ergon IASTM tehnika, međunarodni kurs: instrumentalno potpomognute tehnike mobilizacije mekih tkiva",
          "Intraartikularna primena hijaluronske kiseline u zglob kolena",
        ],
      },
      {
        naslov: "Kliničke veštine",
        stavke: [
          "Primena akupunkture u lečenju i rehabilitaciji",
          "Primena manuelnih tehnika i Ergon IASTM tehnike",
          "Trigger point infiltracije i periartikularne injekcije",
        ],
      },
    ],
  },
  {
    ime: "Hranislava Jovanović",
    funkcija: "Potpredsednica udruženja",
    zvanje: "Master strukovni fizioterapeut, manuelni terapeut i kineziterapeut",
    slika: "/images/tim/hranislava-jovanovic.jpg",
    uvod: [
      "Hranislava Jovanović je master strukovni fizioterapeut, manuelni terapeut i kineziterapeut, suosnivač, suvlasnik i glavni terapeut Ambulante Sinergija u Beogradu, osnovane 2014. godine.",
    ],
    biografija: [
      {
        stavke: [
          "Diplomirala je 2008. godine na Visokoj zdravstvenoj školi strukovnih studija u Zemunu, na smeru Strukovni fizioterapeut. Profesionalnu karijeru započela je u oblasti rehabilitacije neuroloških pacijenata i osoba sa mišićno-skeletnim disfunkcijama, radeći kao kineziterapeut.",
          "Od 2014. godine intenzivno se usavršava u oblasti manuelne terapije i kineziterapije, kroz brojne međunarodne edukacije i specijalizovane stručne programe. Iste godine stekla je sertifikat za primenu manuelne tehnike Mulligan Concept, pod mentorstvom Sakisa Adamidisa.",
          "Godine 2016. završila je edukaciju iz oblasti spinalnih manipulativnih tehnika pri institutu Instema u Španiji, pod vođstvom Ricarda San Miguela Brava, tokom koje je dodatno usavršila tehnike kinetic flossinga i duboke abdominalne relaksacije.",
          "Od 2018. godine posebno se posvećuje oblasti ženskog zdravlja, rehabilitacije karličnog dna i tretmana disfunkcija karlice. U Dubaiju je završila međunarodnu edukaciju Pelvic Floor and Incontinence Assessment and Management, usmerenu na procenu, dijagnostiku i terapiju disfunkcija karličnog dna i urinarne inkontinencije.",
          "Svoje znanje u ovoj oblasti kontinuirano proširuje kroz stručne seminare i edukacije, uključujući i rehabilitaciju muškaraca sa disfunkcijama karličnog dna. Godine 2021. stekla je sertifikat za procenu i tretman pacijenata sa vrtoglavicama pri institutu Instema u Španiji.",
          "Godine 2023. dodatno se usavršavala u oblasti manuelne terapije karličnog dna, završivši napredni program Advanced Course in Manual Therapy for Pelvic Floor u Frauenfeldu, u Švajcarskoj, pod mentorstvom Maeve Whelan, MSc, MISCP, Dip. Obs. & Gyn. (Physio).",
          "Master studije na Univerzitetu u Beogradu upisala je 2024. godine, a završila 2026. godine odbranom master rada na temu „Uticaj tretmana konstipacije i smanjenja spazma mišića karličnog dna na simptome vaginizma“, pod mentorstvom dr sci. Marije Trajkov.",
          "Autor je i koautor dva naučna rada iz oblasti zdravlja i rehabilitacije karličnog dna.",
          "U okviru kontinuiranog profesionalnog razvoja dodatno se edukovala i u oblasti osteopatije. Posebno se izdvaja njena stručna saradnja sa osteopatama iz italijanskog centra C.S.O.T. – Centro Studi di Osteopatia Tradizionale iz Rima, koji su ujedno i stručni saradnici Ambulante Sinergija.",
        ],
      },
    ],
  },
];

const Team = () => {
  return (
    <section id="tim" className="section-padding">
      <div className="container-custom max-w-6xl px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-primary-700 stil-title stil-title-gold mb-10">
          Stručni tim
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {tim.map((clan) => (
            <article
              key={clan.ime}
              id={clan.id}
              className="scroll-mt-28 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8"
            >
              <Image
                src={clan.slika}
                alt={clan.ime}
                width={224}
                height={224}
                className="w-56 h-56 rounded-full object-cover mx-auto mb-6"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-1">
                {clan.ime}
              </h3>
              {clan.funkcija && (
                <p className="inline-block rounded-full bg-primary-50 text-primary-700 text-sm font-bold px-3 py-1 mb-2">
                  {clan.funkcija}
                </p>
              )}
              <p className="text-primary-700 font-semibold mb-4">
                {clan.zvanje}
              </p>
              {clan.uvod.map((p) => (
                <p key={p} className="text-gray-700 leading-relaxed mb-3">
                  {p}
                </p>
              ))}

              <details className="mt-4 border-t border-gray-100 pt-4">
                <summary className="cursor-pointer font-semibold text-primary-700">
                  Detaljna biografija
                </summary>
                <div className="mt-4 space-y-4">
                  {clan.biografija.map((deo, i) => (
                    <div key={i}>
                      {deo.naslov ? (
                        <>
                          <h4 className="font-bold text-gray-900 mb-2">
                            {deo.naslov}
                          </h4>
                          <ul className="list-disc ml-5 space-y-1 text-gray-700">
                            {deo.stavke.map((s) => (
                              <li key={s}>{s}</li>
                            ))}
                          </ul>
                        </>
                      ) : (
                        <div className="space-y-3 text-gray-700 leading-relaxed">
                          {deo.stavke.map((s) => (
                            <p key={s}>{s}</p>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </details>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
