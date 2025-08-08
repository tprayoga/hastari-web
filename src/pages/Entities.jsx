import React, { useState, useMemo } from "react";
import HeroCarousel from "../components/Carousel/HeroCarousel";
import { Building, X, ExternalLink, MapPin, Phone, Globe2, Calendar } from "lucide-react";

// Gambar
import tk1 from "./tentang1.jpg";
import bpn from "./BPN.jpg";
import ham from "./HAM.jpg";
import hap from "./HAP.jpg";
import hjb from "./HJB.jpg";
import hjs from "./HJS.jpg";
import hne from "./HNE.jpg";
import hpa from "./HPA.jpg";

// ----------------------
// Komponen Modal Sederhana
// ----------------------
function Modal({ open, onClose, children, title }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} aria-hidden />
      <div className="relative w-full max-w-3xl rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <button onClick={onClose} className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-gray-100" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="max-h-[70vh] overflow-y-auto px-6 py-5">{children}</div>
      </div>
    </div>
  );
}

// ----------------------
// Kartu Perusahaan
// ----------------------
const CompanyCard = ({ name, image, link, tagline, sector, onOpen }) => (
  <div className="group overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-md">
    <div className="relative">
      <img src={image} alt={name} loading="lazy" className="h-48 w-full object-cover filter grayscale transition duration-500 ease-in-out group-hover:grayscale-0" />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-red-800/90 via-red-700/70 to-transparent px-4 py-3 text-white">
        <h3 className="text-base font-bold md:text-lg">{name}</h3>
        {/* <p className="mt-0.5 line-clamp-1 text-xs/5 opacity-90">{tagline}</p>
        <div className="mt-2 flex items-center gap-2">
          {sector?.slice(0, 2).map((tag) => (
            <span key={tag} className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] uppercase tracking-wide">
              {tag}
            </span>
          ))}
        </div> */}
      </div>
    </div>
    <div className="flex items-center justify-between px-4 py-3">
      <button onClick={onOpen} className="text-sm font-medium text-red-700 hover:underline">
        Lihat detail ⟶
      </button>
      {link && link !== "#" ? (
        <a href={link} className="inline-flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900" target="_blank" rel="noreferrer">
          Situs
          <ExternalLink className="h-4 w-4" />
        </a>
      ) : (
        <span className="text-xs text-gray-400">(Situs segera hadir)</span>
      )}
    </div>
  </div>
);

// ----------------------
// Data Perusahaan (isi contoh — silakan sesuaikan)
// ----------------------
const companiesData = [
  {
    key: "hjs",
    name: "PT. Hastari Jaya Sentosa",
    image: hjs,
    link: "#",
    tagline: "Kontraktor & solusi infrastruktur terpadu",
    sector: ["Konstruksi", "Infra"],
    established: 2012,
    legal: "PT (Perseroan Terbatas)",
    headquarters: "Jakarta, Indonesia",
    phone: "+62-21-0000-0000",
    website: "",
    summary:
      "PT Hastari Jaya Sentosa didirikan pada tahun 2019 sebagai perusahaan yang bergerak di bidang konstruksi bangunan dan infrastruktur, serta perdagangan minyak dan gas. Dikelola oleh tim profesional dengan pengalaman luas di industri, kami berkomitmen memberikan layanan yang berkualitas tinggi dan berstandar nasional. Proyek-proyek yang kami tangani diperoleh melalui proses tender terbuka maupun tertutup, menunjukkan kemampuan kami bersaing di tingkat nasional. Dalam perjalanannya, Hastari telah dipercaya mengerjakan proyek-proyek berskala besar, seperti Kereta Cepat Jakarta–Bandung (KCIC) dan Bandara Internasional Dhoho Kediri. Keberhasilan dalam pelaksanaan proyek-proyek tersebut menjadi pijakan penting dalam memperkuat posisi perusahaan, baik secara operasional maupun finansial. Kami percaya bahwa sumber daya manusia adalah aset terpenting dalam perusahaan. Oleh karena itu, Hastari secara konsisten melakukan regenerasi melalui rekrutmen talenta muda dan transfer pengetahuan lintas generasi, yang didukung oleh program pelatihan intensif dan manajemen pengetahuan yang terstruktur. Upaya ini dilakukan untuk memastikan keberlanjutan pertumbuhan dan kualitas layanan kami. Selain sektor konstruksi, Hastari juga mengembangkan lini bisnis di bidang energi, termasuk perdagangan dan penanganan BBM, manajemen armada, dan pengelolaan depo. Strategi bisnis yang adaptif, dukungan teknologi, serta manajemen yang profesional menjadikan Hastari terus tumbuh di tengah dinamika industri dan persaingan pasar yang semakin ketat. Dengan visi untuk menjadi perusahaan terdepan di industri, Hastari terus menghadirkan solusi bernilai tambah, menjaga kepercayaan mitra, dan berkomitmen untuk memberikan hasil kerja terbaik yang bermanfaat bagi semua pihak. Kami siap menjalin kerja sama dengan berbagai pihak—baik swasta maupun pemerintah—dengan penuh tanggung jawab dan integritas.",
    services: ["Konstruksi jalan & jembatan", "Manajemen proyek EPC", "Pemeliharaan fasilitas"],
  },
  {
    key: "hap",
    name: "PT. Hastari Abhipraya Prima",
    image: hap,
    link: "#",
    tagline: "Engineering, procurement, & project management",
    sector: ["EPC", "Konsultansi"],
    established: 2016,
    legal: "PT",
    headquarters: "Bekasi, Indonesia",
    phone: "+62-21-0000-0001",
    website: "",
    summary:
      "PT. Hastari Abhipraya Prima, yang dikenal dengan nama Hastari Property, merupakan unit usaha dari Hastari Corp yang bergerak di bidang konstruksi sipil dan pengembangan properti. Didirikan pada tahun 2020, Hastari Property hadir dengan komitmen untuk memberikan kontribusi nyata dalam pembangunan infrastruktur dan pengembangan kawasan hunian serta komersial yang berkelanjutan di Indonesia. Sejak awal berdiri, Hastari Property telah menangani berbagai proyek yang tersebar di wilayah strategis seperti Jakarta, Bekasi, Subang, dan Bali. Dengan mengedepankan kualitas, ketepatan waktu, dan efisiensi dalam pelaksanaan proyek, perusahaan terus memperkuat posisinya di industri properti nasional. Dalam jangka waktu 10 hingga 15 tahun ke depan, Hastari Property menargetkan untuk menjadi salah satu pengembang terdepan di pasar properti Indonesia. Fokus utama perusahaan adalah menghadirkan proyek-proyek berkualitas tinggi di lokasi-lokasi potensial, dengan mengintegrasikan inovasi, keberlanjutan, dan nilai fungsional bagi masyarakat. Didukung oleh sinergi antar unit usaha dalam Hastari Corp, serta sumber daya manusia yang profesional dan berpengalaman, Hastari Property optimis mampu menghadirkan solusi properti yang menjawab kebutuhan masa kini dan masa depan Indonesia.",
    services: ["Desain engineering", "Procurement", "Commissioning"],
  },
  {
    key: "hne",
    name: "Hastari Nawasena Energi",
    image: hne,
    link: "#",
    tagline: "Pengembangan energi terbarukan dan efisiensi energi",
    sector: ["Energi", "Terbarukan"],
    established: 2019,
    legal: "—",
    headquarters: "Surabaya, Indonesia",
    phone: "+62-31-0000-0002",
    website: "",
    summary:
      "PT Hastari Nawasena Energi adalah penyedia batu pecah di Indonesia yang berlokasi di Morowali Utara. Kami melayani kebutuhan industri dan bisnis dengan komitmen terhadap keunggulan. Layanan kami mencakup pengadaan, distribusi, dan suplai produk batu pecah yang dirancang untuk memenuhi berbagai kebutuhan klien di seluruh Indonesia. Kami berkomitmen untuk menyediakan material bangunan berbasis batu bagi keperluan residensial maupun komersial. Baik Anda seorang arsitek, kontraktor, maupun pemilik rumah, kami memiliki solusi batu yang tepat sesuai dengan kebutuhan dan preferensi Anda. Keahlian kami telah terasah dalam hal pencarian, pengolahan, dan penyediaan material batu berkualitas, menjadikan kami mitra andalan untuk setiap kebutuhan Anda. Melalui dedikasi yang konsisten terhadap integritas, inovasi, dan kepuasan pelanggan, PT Hastari Nawasena Energi terus menjadi mitra terpercaya bagi pelaku usaha yang mencari solusi handal di tengah dinamika pasar Indonesia.",
    services: ["PLTS atap", "Audit energi", "ESCO"],
  },
  {
    key: "hpa",
    name: "PT. Hastari Perkaya Anugerah",
    image: hpa,
    link: "#",
    tagline: "Distribusi material & logistik proyek",
    sector: ["Distribusi", "Logistik"],
    established: 2015,
    legal: "PT",
    headquarters: "Tangerang, Indonesia",
    phone: "+62-21-0000-0003",
    website: "",
    summary:
      "PT Hastari Perkasa Anugerah adalah unit usaha dari Hastari Corp yang bergerak di bidang peternakan. Didirikan pada tahun 2021 dengan visi menjadi perusahaan yang menyediakan ternak berkualitas tinggi dengan mengedepankan prinsip peternakan yang berkelanjutan. Kami telah mengembangkan peternakan domba dan kambing di daerah Cijeruk, Sukabumi. Dengan sistem pengelolaan dan manajemen terpadu, kami telah menjadi perusahaan peternakan yang siap menyuplai kebutuhan retail dan industri. Pada masa yang akan datang, kami memiliki target untuk melebarkan sektor bisnis kami menjadi perusahaan yang tidak hanya menyediakan ternak hidup tetapi juga produk turunannya seperti daging dan susu. Kami optimis menjadi perusahaan yang terkemuka dan berdaya saing tinggi di bidang peternakan serta dapat berkontribusi untuk masyarakat luas.",
    services: ["Pengadaan material", "Gudang", "Transportasi"],
  },
  {
    key: "bpn",
    name: "PT. Bodha Padma Nawadhya",
    image: bpn,
    link: "#",
    tagline: "Investasi & pengembangan usaha",
    sector: ["Investasi", "Korporasi"],
    established: 2018,
    legal: "PT",
    headquarters: "Jakarta, Indonesia",
    phone: "+62-21-0000-0004",
    website: "",
    summary:
      "PT. Bodha Padma Nawadhya merupakan perusahaan teknologi yang berfokus pada pemanfaatan potensi data secara strategis melalui implementasi solusi big data. Kami percaya bahwa data bukan sekadar kumpulan informasi, melainkan aset penting yang jika dikelola dengan tepat, dapat mendorong efisiensi operasional, meningkatkan kualitas pengambilan keputusan, dan membuka peluang bisnis baru. Didirikan dengan komitmen untuk membantu organisasi dalam menjawab tantangan transformasi digital, PT. Bodha Padma Nawadhya menyediakan berbagai layanan, mulai dari manajemen, penyimpanan, hingga analisis data dalam skala besar. Selain itu, kami juga menawarkan layanan pengembangan perangkat lunak yang disesuaikan dengan kebutuhan bisnis (custom development), implementasi infrastruktur teknologi informasi, serta solusi keamanan TI untuk memastikan kelangsungan dan perlindungan sistem digital klien secara menyeluruh. Dengan pendekatan kolaboratif dan pemahaman yang mendalam terhadap kebutuhan spesifik setiap klien, kami berupaya membangun hubungan jangka panjang yang dilandasi kepercayaan dan nilai tambah. Komitmen kami adalah menjadi mitra strategis yang andal dalam mendampingi perjalanan digitalisasi, sekaligus memberikan solusi yang adaptif, aman, dan berkelanjutan di tengah dinamika era digital yang terus berkembang.",
    services: ["Manajemen portofolio", "Corporate finance", "Kemitraan"],
  },
  {
    key: "ham",
    name: "PT. Hastari Alam Makmur",
    image: ham,
    link: "#",
    tagline: "Pengelolaan sumber daya dan lingkungan",
    sector: ["SDA", "Lingkungan"],
    established: 2017,
    legal: "PT",
    headquarters: "Kalimantan Timur, Indonesia",
    phone: "+62-54-0000-0005",
    website: "",
    summary:
      "PT Hastari Alam Makmur adalah anak usaha dari Hastari Corp yang memiliki kegiatan usaha di bidang trading komoditas tambang. Pada tahun 2021, perusahaan ini didirikan dengan memiliki visi menjadi perusahaan trading yang fokus untuk komoditas tambang. Dengan jaringan yang kami miliki, kami menjadi jembatan antara produsen dan pembeli akhir. Kami selalu mengedepankan efisiensi rantai pasok, transparansi, serta kepatuhan terhadap regulasi yang berlaku. Kami memiliki rencana strategis untuk ekspansi wilayah operasional, meningkatkan volume perdagangan, dan mengembangkan kemitraan di seluruh Indonesia.",
    services: ["Reklamasi lahan", "Pemantauan lingkungan", "Konsultan AMDAL"],
  },
  {
    key: "hjb",
    name: "PT. Hastari Jeriji Bersatu",
    image: hjb,
    link: "#",
    tagline: "Manufaktur komponen & fabrikasi",
    sector: ["Manufaktur", "Fabrikasi"],
    established: 2014,
    legal: "PT",
    headquarters: "Bandung, Indonesia",
    phone: "+62-22-0000-0006",
    website: "",
    summary:
      "PT Hastari Jeriji Bersatu merupakan anak usaha dari Hastari Corp yang memiliki kegiatan usaha di bidang perkebunan sawit dan durian. Pada tahun 2021, perusahaan ini didirikan dengan memiliki visi menjadi perusahaan agribisnis di komoditas buah sawit dan durian yang berkelanjutan serta berdaya saing di tingkat nasional. Kami telah mengembangkan perkebunan sawit dan durian di daerah Desa Jeriji, Kepulauan Bangka Belitung. Dalam kegiatan operasional, kami selalu mengedepankan efisiensi serta prinsip keberlanjutan dan konservasi lingkungan. Juga, kami mempekerjakan tenaga kerja dari daerah setempat dalam mendukung pemberdayaan masyarakat lokal. Kami memiliki target jangka panjang untuk terus memperluas pasar nasional dan merambah ke pasar ekspor. Kami memiliki keyakinan serta harapan yang tinggi untuk menjadi perusahaan yang terkemuka serta memiliki kontribusi besar dalam rantai pasok komoditas unggulan nasional.",
    services: ["Fabrikasi baja", "Machining", "Quality control"],
  },
];

function DetailRow({ icon: Icon, label, value }) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-3">
      <Icon className="mt-0.5 h-4 w-4 text-red-700" />
      <div>
        <p className="text-xs uppercase tracking-wide text-gray-500">{label}</p>
        <p className="text-sm text-gray-900">{value}</p>
      </div>
    </div>
  );
}

const Entities = () => {
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState("");
  const slides = useMemo(
    () => [
      {
        id: 1,
        image: tk1,
        title: "Entitas Hastari Corp",
        subtitle: "Jaringan perusahaan yang saling mendukung untuk mencapai visi bersama",
      },
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return companiesData;
    return companiesData.filter((c) => {
      const hay = [c.name, c.tagline, ...(c.sector || []), c.summary, c.headquarters].join(" ").toLowerCase();
      return hay.includes(q);
    });
  }, [query]);

  return (
    <div>
      {/* Hero */}
      <HeroCarousel slides={slides} height="h-96" />

      {/* Header */}
      <section className="bg-white px-4 pb-4 pt-10 md:px-16 lg:px-24">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-4 inline-flex items-center justify-center gap-3">
            <Building className="h-7 w-7 text-red-700" />
            <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">Entitas Perusahaan</h2>
          </div>
          <p className="mx-auto max-w-3xl text-gray-600">Grup perusahaan di bawah Hastari Corp yang saling melengkapi dalam layanan konstruksi, energi, distribusi, manufaktur, dan investasi.</p>

          {/* Search / Filter */}
          <div className="mt-6">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama, sektor, atau lokasi…"
              className="w-full rounded-xl border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-600 md:w-2/3 md:text-base"
            />
            <p className="mt-2 text-xs text-gray-500">{filtered.length} hasil</p>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="bg-white px-4 py-8 md:px-16 lg:px-24">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <CompanyCard key={c.key} name={c.name} image={c.image} link={c.link} tagline={c.tagline} sector={c.sector} onOpen={() => setSelected(c)} />
          ))}
        </div>
      </section>

      {/* Modal Detail */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.name}>
        {selected && (
          <div className="grid gap-6 md:grid-cols-5">
            <div className="md:col-span-2">
              <img src={selected.image} alt={selected.name} className="aspect-video w-full rounded-xl object-cover" />
              {/* <div className="mt-3 flex flex-wrap gap-2">
                {(selected.sector || []).map((tag) => (
                  <span key={tag} className="rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-red-700">
                    {tag}
                  </span>
                ))}
              </div> */}
            </div>

            <div className="md:col-span-3">
              <p className="text-sm text-gray-700 text-justify">{selected.summary}</p>

              {/* <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <DetailRow icon={Calendar} label="Tahun Berdiri" value={selected.established} />
                <DetailRow icon={Globe2} label="Badan Hukum" value={selected.legal} />
                <DetailRow icon={MapPin} label="Kantor Pusat" value={selected.headquarters} />
                <DetailRow icon={Phone} label="Telepon" value={selected.phone} />
                {selected.website ? (
                  <DetailRow
                    icon={Globe2}
                    label="Website"
                    value={
                      <a className="text-red-700 underline" href={selected.website} target="_blank" rel="noreferrer">
                        {selected.website}
                      </a>
                    }
                  />
                ) : null}
              </div> */}

              {/* <div className="mt-6">
                <h4 className="text-sm font-semibold text-gray-900">Layanan Utama</h4>
                <ul className="mt-2 list-disc pl-5 text-sm text-gray-700">
                  {(selected.services || []).map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div> */}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Entities;
