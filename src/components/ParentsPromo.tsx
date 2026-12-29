import Link from "next/link";
import { usluge } from "@/constants/usluge";

const ParentsPromo = () => {
  return (
    <section id="roditelji" className="section-padding">
      <div className="container-custom max-w-6xl px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-primary-700 stil-title stil-title-gold mb-10">
          Za roditelje
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {usluge.map((u) => (
            <div
              key={u.naziv}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {u.naziv}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6 flex-1">
                {u.kratko}
              </p>
              <a
                href={u.href}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start bg-primary-500 hover:bg-primary-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                {u.dugme}
              </a>
            </div>
          ))}
        </div>

        <Link
          href="/za-roditelje"
          className="inline-block text-primary-700 font-semibold hover:underline"
        >
          Saznaj više o uslugama →
        </Link>
      </div>
    </section>
  );
};

export default ParentsPromo;
