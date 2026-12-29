import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Statut - OPS Udruženje",
  description:
    "Statut Udruženja Od prvog pokreta do prvog skoka - pravni akt udruženja.",
};

const articles = [
  {
    number: "Član 1.",
    title: "Oblast ostvarivanja ciljeva",
    content: `Udruženje „Od prvog pokreta do prvog skoka" (u daljem tekstu: Udruženje) je nevladino i neprofitno udruženje, osnovano na neodređeno vreme radi ostvarivanja ciljeva u oblasti kontinuirane edukacije strukovnih fizioterapeuta, strukovnih radnih terapeuta, defektologa, strukovnih medicinskih sestara i tehničara, strukovnih babica radi podizanja kvaliteta znanja i struke i radi podrške roditeljima, ustanovama i pojedincima koji rade sa decom kao i sa odraslima u području ranog razvoja i na polju fizikalne medicine i rehabilitacije. Udruženje svoje ciljeve ostvaruje kroz predavanja i edukacije, kao i proizvode koji za cilj imaju promociju i razvoj zdravlja.`,
  },
  {
    number: "Član 2.",
    title: "Ciljevi udruženja",
    content: `Ciljevi Udruženja su: Promovisanje značaja ranog razvoja, naročito psihomotornog razvoja u prvih 12m života kroz kontinuiranu edukaciju i razmenu iskustava. Unapređenje znanja i praktičnog usavršavanja svojih članova iz oblasti ranog razvoja, psihomotornog razvoja, senzornog razvoja, mobilizacije, kineziterapije, fizikalne terapije, masaže i drugih oblika integrativne medicine. Ciljevi udruženja će se otvarivati i kroz podršku roditeljima ili starateljima u smislu razvijanja inteligencije kroz edukacije o psihomotornom razvoju u ranom razvoju. Ciljevi udruženja će se ostvarivati i kroz radionice i vežbaonice sa roditeljima i decom koje će voditi kvalifikovani članovi udruženja koji imaju više od 5 godina radnog iskustva i prakse u ranom i psihomotornom razvoju.`,
  },
  {
    number: "Član 3.",
    title: "Delatnosti udruženja",
    content: null,
    items: [
      "prikuplja i obrađuje naučnu i stručnu literaturu u oblasti psihomotornog razvoja deteta, razvoja senzomotorike, ranog razvoja, fizikalne medicine i rehabilitacije;",
      "organizuje, samo ili u zajednici sa drugim organizacijama, stručne skupove, savetovanja, seminare i druge oblike edukacije iz ovih oblasti;",
      "organizuje zajedno sa svojim članovima edukativne radionice za terapeute, roditelje, staratelje, zdravstvene radnike iz oblasti motornog razvoja, senzomotorike, fizikalne medicine i rehabilitacije i integrativne medicine;",
      "organizuje i sponzoriše posebne događaje kao što su konferencije, radionice, vežbaonice, učestvovanje na sajmovima, festivalima, kongresima, simpozijumima, organizuje promotivna predavanja i gostovanja kako bi promovisala, poboljšala i podržala edukaciju i praksu u radu sa bebama i decom;",
      'promoviše rad sa bebama kroz empatiju i visok stepen etike kako bi se prevazišao stav da je \u201Enormalno da bebe plaču\u201C kada se sa njima vežba kako bi se poboljšao način rada i rezultati koji se dobijaju vežbama;',
      "članovi društva dužni su da rad sa bebama ako plaču u kontinuitetu tretiraju kao neetičko i isto prijave zastupniku udruženja;",
      "udruženje će promovisati rad sa bebama i roditeljima ili starateljima kroz empatiju dok će rad terapeuta koji rade uz kontinuirani plač beba smatrati neetičkim i isto prijavljivati komori medicinskih sestara i zdravstvenih tehničara Srbije u skladu sa zakonom;",
      "na radionicama se terapeuti, roditelji, staratelji, defektolozi, vaspitači, medicinski radnici upoznaju i obučavaju filozofiji, veštini i tehnikama rada gde se plač beba ne smatra kao normalna pojava, već se takav rad smatra neetičkim;",
      "prikuplja i svojim članovima obezbeđuje i čini dostupnim stručna istraživanja, tekstove, literaturu iz oblasti psihomotornog razvoja, senzornog razvoja, ranog razvoja, fizikalne medicine i rehabilitacije i ostalih oblasti iz integrativne medicine;",
      "objavljuje informacije, knjige, tekstove, članke, brošure i druge publikacije o pitanjima koja se odnose na psihomotorni razvoj, fizikalnu terapiju i kineziterapiju u skladu sa zakonom;",
      "organizuje stručnjake za rad na edukaciji iz oblasti psihomotornog razvoja, ranog razvoja, senzomotornog razvoja, fizikalne medicine i kineziterapije;",
      "promoviše, širi i unapređuje značaj psihomotornog razvoja i podrške ranom razvoju a sve u cilju i interesu poboljšanja zdravlja;",
      "sarađuje sa univerzitetima, školama, vrtićima, stručnim udruženjima i drugim organizacijama u zemlji i inostranstvu koje se bave psihomotornim razvojem i ranim razvojem i obrazovanjem dece. U saradnji sa njima promoviše značaj pravilnog razvoja kroz seminare, vežbaonice i radionice radi obezbeđenja i poboljšanja kvaliteta života i zdravlja.",
      "radi na unapređenju informisanja šire javnosti o ciljevima Udruženja;",
      "vrši marketinške i promotivne aktivnosti u skladu sa ciljevima Udruženja;",
      "kreira i sprovodi akcije, projekte i programe u skladu sa ciljevima Udruženja;",
      "organizuje prosvetne i zdravstvene radnike i druge stručnjake za rad na edukaciji dece i omladine u oblastima svog delovanja i za sprovođenje aktivnosti na realizaciji programa iz oblasti svog delovanja;",
      "sarađuje sa univerzitetima, školama, stručnim udruženjima i drugim organizacijama u zemlji i inostranstvu koje se bave aktivnostima iz oblasti delovanja Udruženja.",
    ],
    intro: "Radi ostvarivanja svojih ciljeva Udruženje naročito:",
  },
  {
    number: "Član 4.",
    title: "Naziv i sedište",
    content: null,
    details: [
      { label: "Naziv Udruženja:", value: '\u201EOd prvog pokreta do prvog skoka\u201C' },
      {
        label: "Naziv na stranom jeziku:",
        value: "from the first movement to the first jump",
      },
      { label: "Skraćeni naziv:", value: "OPS" },
      {
        label: "Sedište:",
        value: "Beograd, Rade Končara 49/3, Zemun",
      },
      {
        label: "Teritorija delovanja:",
        value: "Republika Srbija",
      },
    ],
  },
  {
    number: "Član 5.",
    title: "Uslovi i način učlanjivanja",
    content: `Član Udruženja može biti svako lice koje ima završenu strukovnu školu za fizioterapeuta, radnog terapeuta, vaspitača, babice, defektološki fakultet, medicinski fakultet, učiteljski fakultet, ili dugogodišnje iskustvo (više od 5 god.) u radu iz oblasti koje su navedene u statutu udruženja.

Članstvo se stiče prihvatanjem ciljeva Udruženja i Statuta i potpisivanjem pristupnice za učlanjenje.`,
  },
  {
    number: "Član 6.",
    title: "Prestanak članstva",
    content: `Odluku o prijemu u članstvo donosi Upravni odbor i o tome bez odlaganja obaveštava podnosioca prijave.

Član može istupiti iz članstva davanjem pisane izjave o istupanju.

Članstvo u Udruženju može prestati zbog duže neaktivnosti člana, nepoštovanja odredaba ovog statuta ili narušavanja ugleda Udruženja.

Članstvo u Udruženju može prestati ako je član zbog neetičkog ponašanja kažnjen pravosudnom presudom u oblasti zdravstvene delatnosti i ostalih delatnosti opisanih u statutu udruženja.

Odluku o prestanku članstva donosi Skupština, na obrazloženi predlog Upravnog odbora. Članu se mora omogućiti da se izjasni o razlozima zbog kojih je podnet predlog za donošenje odluke o prestanku njegovog članstva u Udruženju.

Pridruženi član udruženja može biti svako lice starije od 18 godina koje prihvata ciljeve Udruženja i statut Udruženja i podnese prijavu za učlanjenje Upravnom odboru Udruženja. Pridruženi članovi mogu da prisustvuju sednicama ali nemaju pravo da glasaju.`,
  },
  {
    number: "Član 7.",
    title: "Prava, obaveze i odgovornost članstva",
    content: null,
    subsections: [
      {
        title: "Član Udruženja ima pravo da:",
        items: [
          "ravnopravno sa drugim članovima učestvuje u ostvarivanju ciljeva Udruženja;",
          "neposredno učestvuje u odlučivanju na Skupštini, kao i preko organa Udruženja;",
          "bira i bude biran u organe Udruženja;",
          "bude blagovremeno i potpuno informisan o radu i aktivnostima Udruženja.",
        ],
      },
      {
        title: "Član je dužan da:",
        items: [
          "aktivno doprinosi ostvarivanju ciljeva Udruženja;",
          "učestvuje, u skladu sa interesovanjem, u aktivnostima Udruženja;",
          "plaća članarinu;",
          "obavlja druge poslove koje mu poveri Upravni odbor;",
          "poštuje etički kodeks komore medicinskih sestara i zdravstvenih tehničara Srbije.",
        ],
      },
    ],
  },
  {
    number: "Član 8.",
    title: "Unutrašnja organizacija",
    content: `Organi Udruženja su Skupština, Upravni odbor i Nadzorni odbor.

Funkciju zastupnika vrši Predsednik Upravnog odbora.`,
  },
  {
    number: "Član 9.",
    title: "Skupština",
    content: `Skupštinu Udruženja čine svi njegovi članovi.

Skupština se redovno sastaje jednom godišnje. Vanredna sednica Skupštine može se zakazati na obrazloženi predlog Upravnog odbora, kao i na inicijativu najmanje jedne trećine članova skupštine. Inicijativa se podnosi Upravnom odboru u pisanom obliku i u njoj se moraju navesti pitanja čije se razmatranje predlaže.

Sednicu skupštine saziva predsednik Upravnog odbora, pisanim obaveštenjem o mestu i vremenu održavanja skupštine i predlogu dnevnog reda. Sednicom predsedava lice koje bude, javnim glasanjem, izabrano na početku sednice.`,
    items: [
      "donosi plan i program rada;",
      "usvaja Statut, kao i izmene i dopune Statuta;",
      "usvaja druge opšte akte Udruženja;",
      "bira i razrešava članove Upravnog odbora;",
      "razmatra i usvaja, najmanje jednom godišnje, izveštaj Upravnog odbora;",
      "razmatra i usvaja finansijski plan i izveštaj;",
      "odlučuje o statusnim promenama i prestanku rada udruženja;",
      "usvaja etički kodeks Udruženja, njegove izmene i dopune;",
      "odlučuje o udruživanju u saveze i druge asocijacije u zemlji i inostranstvu.",
    ],
    intro: "Skupština:",
    closing:
      "Skupština punopravno odlučuje ako je prisutna najmanje jedna polovina članova. Skupština odlučuje većinom glasova prisutnih članova. Za odluku o izmenama i dopunama Statuta, statusnim promenama i prestanku rada Udruženja neophodna je dvotrećinska većina glasova prisutnih članova.",
  },
  {
    number: "Član 10.",
    title: "Upravni odbor – sastav",
    content: `Upravni odbor je izvršni organ Udruženja, koji se stara o sprovođenju ciljeva Udruženja koji su utvrđeni ovim Statutom.

Upravni odbor ima 3 člana, koje bira i opoziva Skupština po predlogu Zastupnika. Mandat članova Upravnog odbora traje 4 godine i mogu se ponovo birati na istu funkciju.

Upravni odbor iz reda svojih članova bira Predsednika.`,
  },
  {
    number: "Član 11.",
    title: "Zastupnik udruženja",
    content: `Predsednik Upravnog odbora je ujedno i Zastupnik Udruženja u pravnom prometu i ima prava i dužnosti finansijskog nalogodavca. Mandat Zastupnika traje četiri godine sa mogućnošću ponovnog izbora.`,
    items: [
      "predstavlja i zastupa Udruženje Od prvog pokreta do prvog skoka,",
      "saziva i vodi sednice Upravnog odbora Udruženja Od prvog pokreta do prvog skoka,",
      "podnosi izveštaje o radu Udruženja Od prvog pokreta do prvog skoka,",
      "saziva i vodi sednice Skupštine Udruženja Od prvog pokreta do prvog skoka,",
      "predstavlja članove Upravnog odbora i predstavlja ih na izbornoj sednici Skupštine Udruženja Od prvog pokreta do prvog skoka,",
      "održava i podstiče odnose sa javnošću kroz javna glasila, elektronske medije, informacione sisteme, ažuriranje sajta, društvene mreže,",
      "stara se o realizaciji ciljeva Udruženja, kao i odluka donetih na Skupštini i sednicama Upravnog odbora i drugo.",
    ],
    intro: "Zastupnik udruženja:",
  },
  {
    number: "Član 12.",
    title: "Nadležnosti Upravnog odbora",
    content: null,
    items: [
      "rukovodi radom Udruženja između dve sednice Skupštine i donosi odluke radi ostvarivanja ciljeva Udruženja;",
      "organizuje redovno obavljanje delatnosti Udruženja;",
      "poverava posebne poslove pojedinim članovima;",
      "donosi finansijske odluke;",
      "odlučuje o pokretanju postupka za izmene i dopune Statuta, sopstvenom inicijativom ili na predlog najmanje pet članova Udruženja i priprema predlog izmena i dopuna, koji podnosi Skupštini na usvojanje;",
      "odlučuje o pokretanju postupka za naknadu štete u slučajevima iz člana 25. stav 2. Zakona o udruženjima i, po potrebi, određuje posebnog zastupnika udruženja za taj postupak;",
      "odlučuje o drugim pitanjima za koja nisu, zakonom ili ovim statutom, ovlašćeni drugi organi Udruženja.",
    ],
    closing:
      "Upravni odbor punovažno odlučuje ako je prisutno najmanje jedna polovina članova, a odluke donosi većinom glasova svih članova.",
  },
  {
    number: "Član 13.",
    title: "Nadzorni odbor",
    content: `Nadzorni odbor kontroliše finansijsko poslovanje Udruženja i o uočenim nepravilnostima obaveštava Upravni odbor.

Nadzorni odbor ima 3 člana koje bira Skupština i čiji mandat traje 4 godine i mogu biti ponovo birani.

Nadzorni odbor podnosi izveštaje na svakoj sednici Skupštine.`,
  },
  {
    number: "Član 14.",
    title: "Stručna lica",
    content: `Udruženje može angažovati stručna lica za obavljanje poslova radi ostvarivanja ciljeva Udruženja, u skladu sa zakonom. Odluku o angažovanju donosi Upravni odbor.`,
  },
  {
    number: "Član 15.",
    title: "Ostvarivanje javnosti rada",
    content: `Rad Udruženja je javan.

Upravni odbor se stara o redovnom obaveštavanju članstva i javnosti o radu i aktivnostima Udruženja, neposredno ili putem internih publikacija, odnosno putem saopštenja za javnost, ili na drugi primereni način.

Godišnji obračuni i izveštaji o aktivnostima udruženja podnose se članovima na sednici skupštine udruženja.`,
  },
  {
    number: "Član 16.",
    title: "Saradnja",
    content: `Radi ostvarenja svojih ciljeva Udruženje uspostavlja kontakte i sarađuje sa drugim udruženjima i organizacijama u zemlji i inostranstvu.

Udruženje može pristupiti međunarodnim udruženjima koji imaju iste ili slične ciljeve, o čemu odluku donosi Skupština.`,
  },
  {
    number: "Član 17.",
    title: "Način sticanja sredstava",
    content: `Udruženje pribavlja sredstva od članarine, dobrovoljnih priloga, donacija i poklona, finansijskih subvencija i na drugi zakonom dozvoljen način.

Udruženje može pribavljati sredstva i od kotizacije za seminare i druge oblike obrazovanja iz oblasti psychomotornog razvoja, podrške roditeljima, fizikalne i kinezitera pije, kao i prodajom sekundarnih sirovina prikupljenih tokom realizacije seminara ili proizvoda nastalih u okviru edukativnih radionica.

Dobit ostvarena na način iz stava 1. ovog člana može se koristiti isključivo za ostvarivanje ciljeva Udruženja, uključujući i troškove redovnog rada Udruženja i sopstveno učešće u finansiranju određenih projekata.`,
  },
  {
    number: "Član 18.",
    title: "Prestanak rada udruženja",
    content: `Udruženje prestaje sa radom odlukom Skupštine, kada prestanu uslovi za ostvarivanje ciljeva Udruženja, kao i u drugim slučajevima predviđenim zakonom.`,
  },
  {
    number: "Član 19.",
    title: "Postupanje sa imovinom u slučaju prestanka",
    content: `U slučaju prestanka rada, imovina Udruženja preneće se na domaće nedobitno pravno lice koje je osnovano radi ostvarivanja istih ili sličnih ciljeva, odnosno Skupština će odlukom o prestanku odrediti kome se imovina prenosi u skladu sa Zakonom.`,
  },
  {
    number: "Član 20.",
    title: "Izgled i sadržina pečata",
    content: `Udruženje ima pečat okruglog oblika na kojem je u gornjoj polovini ispisano: Udruženje od prvog pokreta do prvog skoka, Beograd i u sredini skraćenica Udruženja „OPS".`,
  },
  {
    number: "Član 21.",
    title: "Primena zakona",
    content: `Na sva pitanja koja nisu regulisana ovim statutom neposredno će se primenjivati odredbe Zakona o udruženjima.`,
  },
  {
    number: "Član 23.",
    title: "Stupanje na snagu",
    content: `Ovaj statut stupa na snagu od dana njegovog usvajanja na osnivačkoj skupštini Udruženja.`,
  },
];

export default function StatutPage() {
  return (
    <main className="pt-24 pb-16">
      <div className="container-custom px-4 max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-sm text-gray-500 uppercase tracking-widest mb-2">
            U skladu sa čl. 11. i 12. Zakona o udruženjima („Sl. glasnik RS",
            br. 51/09, 99/2011, 44/2018- dr. zakon)
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            STATUT
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold text-primary-700">
            UDRUŽENJA „Od prvog pokreta do prvog skoka"
          </h2>
        </div>

        {/* Articles */}
        <div className="space-y-10">
          {articles.map((article) => (
            <section
              key={article.number}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8"
            >
              <div className="flex items-start gap-4 mb-4">
                <span className="inline-block bg-primary-100 text-primary-700 text-sm font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                  {article.number}
                </span>
                <h3 className="text-lg font-bold text-gray-900">
                  {article.title}
                </h3>
              </div>

              {/* Plain text content */}
              {article.content && (
                <div className="text-gray-700 leading-relaxed space-y-3">
                  {article.content.split("\n\n").map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              )}

              {/* Intro text before list */}
              {"intro" in article && article.intro && (
                <p className="text-gray-700 leading-relaxed mb-3">
                  {article.intro}
                </p>
              )}

              {/* Numbered list */}
              {"items" in article && article.items && (
                <ol className="list-decimal list-outside ml-5 space-y-2 text-gray-700 leading-relaxed">
                  {article.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ol>
              )}

              {/* Closing text after list */}
              {"closing" in article && article.closing && (
                <p className="text-gray-700 leading-relaxed mt-4">
                  {article.closing}
                </p>
              )}

              {/* Details list (key-value) */}
              {"details" in article && article.details && (
                <dl className="space-y-2">
                  {article.details.map((d, i) => (
                    <div key={i} className="flex flex-wrap gap-2">
                      <dt className="font-semibold text-gray-800">{d.label}</dt>
                      <dd className="text-gray-700">{d.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {/* Subsections (rights/duties) */}
              {"subsections" in article && article.subsections && (
                <div className="space-y-6">
                  {article.subsections.map((sub, i) => (
                    <div key={i}>
                      <p className="font-semibold text-gray-800 mb-2">
                        {sub.title}
                      </p>
                      <ol className="list-decimal list-outside ml-5 space-y-2 text-gray-700 leading-relaxed">
                        {sub.items.map((item, j) => (
                          <li key={j}>{item}</li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Signature block */}
        <div className="mt-12 border-t border-gray-200 pt-8 text-center text-gray-700">
          <p className="font-semibold mb-6">
            Predsedavajući osnivačke skupštine Udruženja
            <br />
            Od prvog pokreta do prvog skoka, Beograd, „OPS"
          </p>
          <div className="inline-block border-t-2 border-gray-400 pt-2 px-8">
            <p className="font-medium">Jelena Despotović</p>
          </div>
        </div>
      </div>
    </main>
  );
}
