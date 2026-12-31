import { skolaProgram, usluge } from "@/constants/usluge";

const button =
  "inline-block bg-primary-500 hover:bg-primary-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors";
const card = "bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8";

const ParentServices = () => {
  const [skola, ...ostale] = usluge;

  return (
    <div>
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 stil-title mb-10">
        Za roditelje
      </h1>

      {/* Škola motornog razvoja */}
      <article className={`${card} mb-6`}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
            {skola.naziv}
          </h3>
          <span className="rounded-full bg-primary-50 text-primary-700 font-bold px-4 py-2">
            6000 din
          </span>
        </div>
        <p className="text-gray-700 leading-relaxed mb-3">
          Podrška prirodnom razvoju bebe kroz igru, pokret i pravilan handling,
          kao i razumevanje šta se i kad tačno dešava u skladu sa senzornim i
          mentalnim sazrevanjem CNS.
        </p>
        <p className="text-gray-700 leading-relaxed mb-6">
          Kroz individualni i pažljiv pristup pratimo bebine potrebe, poštujući
          njen tempo bez ikakvog forsiranja. Samo sigurna i srećna beba može da
          se razvija na pravilan način.
        </p>

        <ol className="grid md:grid-cols-2 gap-4 mb-6">
          {skolaProgram.map((p, i) => (
            <li
              key={p.naslov}
              className="flex gap-4 border border-gray-100 rounded-2xl p-4 md:last:col-span-2"
            >
              <span className="shrink-0 w-10 h-10 rounded-full bg-secondary-500 text-white font-bold flex items-center justify-center">
                {i + 1}
              </span>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">{p.naslov}</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {p.tekst}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="bg-beige-100 rounded-2xl p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <ul className="text-gray-700 space-y-2">
            <li>
              <strong>Termini:</strong> za tačno vreme kliknite na
              dugme „Prijavi se“.
            </li>
            <li>
              4 susreta mesečno, trajanje 1–1,5h u zavisnosti od potrebe grupe.
              Dodajemo i 5. čas poslednje nedelje.
            </li>
            <li>
              <strong>Popust 20% (4800 din):</strong> za mame koje vežbaju sa
              drugim detetom, za blizance i preko preporuke partnera.
            </li>
          </ul>
          <a
            href={skola.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${button} shrink-0 text-center`}
          >
            {skola.dugme}
          </a>
        </div>
      </article>

      {/* Ambulanta i kućne posete */}
      <div className="grid md:grid-cols-2 gap-6">
        {ostale.map((u) => (
          <article key={u.naziv} className={`${card} flex flex-col`}>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">{u.naziv}</h3>
            <p className="text-gray-700 leading-relaxed mb-4">{u.kratko}</p>
            <ul className="text-gray-600 space-y-1 mb-6 flex-1">
              {u.info.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <a
              href={u.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${button} self-start`}
            >
              {u.dugme}
            </a>
          </article>
        ))}
      </div>
    </div>
  );
};

export default ParentServices;
