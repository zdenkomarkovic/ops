import Image from "next/image";
import Link from "next/link";

const GenesisPromo = () => {
  return (
    <section id="genesis" className="section-padding">
      <div className="container-custom max-w-6xl px-4">
        <div className="bg-[#143736] text-[#f9f8f3] rounded-2xl p-6 md:p-12 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
          <div className="bg-white rounded-2xl p-2 shrink-0">
            <Image
              src="/genesis-logo.jpg"
              alt="Logo kongresa GENESIS"
              width={768}
              height={1024}
              className="w-40 md:w-52 h-auto"
            />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-[#e0a83c] mb-3">
              I Kongres sa međunarodnim učešćem
            </p>
            <h2 className="text-4xl md:text-5xl font-bold mb-3">GENESIS 2027</h2>
            <p className="text-xl md:text-2xl font-semibold text-[#e0a83c] mb-4">
              Sinergija ženskog zdravlja i ranog razvoja
            </p>
            <p className="mb-8">18–19. jun 2027. • Sava Centar, Beograd</p>
            <Link
              href="/kongres-genesis-2027"
              className="inline-block bg-[#e0a83c] hover:brightness-95 text-[#143736] font-bold px-7 py-3 rounded-xl"
            >
              Saznaj više o kongresu
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GenesisPromo;
