import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getPublicServices, getServiceBySlug } from "@mdt/lib";
import { Card, Shell } from "@mdt/ui";
import { CheckCircle2, Info, ArrowRight, Wrench, ShieldCheck, Cog, ClipboardCheck } from "lucide-react";
import { ServiceFaqAccordion } from "../../../../components/service-faq-accordion";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const services = await getPublicServices();
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) return {};

  return {
    description: service.excerpt,
    title: `${service.title} | PT Mandiri Delta Teknik`,
    openGraph: {
      title: `${service.title} | PT Mandiri Delta Teknik`,
      description: service.excerpt,
      type: "article"
    }
  };
}

// Hardcoded rich content mapped by slug
const richContentMap: Record<string, any> = {
  "supplier-pompa-industri": {
    chips: ["Multi-Brand", "Ready Stock", "Garansi Resmi"],
    whyCards: [
      { icon: Cog, title: "Kebutuhan Spesifik", desc: "Setiap aplikasi butuh tipe pompa (centrifugal, submersible, booster) dan material (cast iron, SS) yang berbeda agar efisien." },
      { icon: ShieldCheck, title: "Keaslian Unit", desc: "Menghindari risiko pompa palsu atau rekondisi dengan garansi resmi dan Certificate of Origin (COO)." },
      { icon: Wrench, title: "Dukungan Teknis", desc: "Bukan sekadar jual beli, kami bantu menghitung Head & Flow Rate untuk memastikan performa maksimal." }
    ],
    timeline: [
      "Konsultasi Kebutuhan & Kondisi Lapangan",
      "Perhitungan Kapasitas (Head & Flow Rate)",
      "Pemilihan Brand & Spesifikasi Pompa",
      "Penawaran Harga & Procurement",
      "Pengiriman & Opsi Dukungan Instalasi"
    ],
    faqs: [
      { question: "Brand pompa apa saja yang tersedia?", answer: "Kami menyediakan berbagai brand unggulan industri seperti Ebara, Grundfos, CNP, Torishima, KSB, Tsurumi, CRI, dan LEO." },
      { question: "Apakah produk memiliki garansi resmi?", answer: "Ya, semua unit pompa yang kami suplai adalah baru dan dilengkapi garansi resmi dari principal masing-masing brand." },
      { question: "Bisakah Mandiri Delta Teknik membantu pemasangan?", answer: "Tentu, kami juga menyediakan jasa instalasi, setting panel, dan pemipaan (plumbing) untuk memastikan pompa bekerja optimal." }
    ]
  },
  "servis-pompa-industri": {
    chips: ["Dukungan Cepat", "Teknisi Ahli", "Suku Cadang Asli"],
    whyCards: [
      { icon: Cog, title: "Mencegah Downtime", desc: "Kerusakan pompa tak terduga bisa menghentikan lini produksi atau pasokan air gedung. Servis preventif adalah kuncinya." },
      { icon: Wrench, title: "Perbaikan Presisi", desc: "Dari gulung dinamo (rewinding), penggantian bearing & mekanikal seal, hingga alignment shaft agar terhindar dari vibrasi." },
      { icon: ClipboardCheck, title: "Analisa Masalah", desc: "Tidak asal tebak. Teknisi kami menganalisa penyebab kerusakan agar masalah tidak berulang." }
    ],
    timeline: [
      "Inspeksi & Diagnosa Awal (On-site / Workshop)",
      "Laporan Kerusakan (Troubleshooting Report)",
      "Estimasi Biaya Servis & Penggantian Sparepart",
      "Proses Perbaikan & Penggantian (Overhaul/Rewinding)",
      "Testing (Running Test) & Handover"
    ],
    faqs: [
      { question: "Apakah teknisi bisa dipanggil ke pabrik/gedung?", answer: "Ya, kami menyediakan layanan pengecekan on-site ke lokasi Anda untuk menganalisa masalah sebelum tindakan perbaikan diambil." },
      { question: "Berapa lama estimasi waktu perbaikan (overhaul)?", answer: "Waktu perbaikan bergantung pada tingkat kerusakan dan ketersediaan sparepart, umumnya berkisar antara 3 hingga 14 hari kerja." },
      { question: "Apakah ada garansi untuk jasa servis?", answer: "Kami memberikan garansi servis untuk perbaikan mayor dan rewinding motor dalam jangka waktu tertentu sesuai kesepakatan awal." }
    ]
  },
  "electrical-panel-dan-dinamo": {
    chips: ["Custom Panel", "Komponen Standar", "Safety First"],
    whyCards: [
      { icon: Cog, title: "Kontrol Sistem Pompa", desc: "Pompa butuh panel (Star-Delta, Inverter/VSD) agar tarikan awal stabil dan aliran air dapat diatur secara otomatis." },
      { icon: ShieldCheck, title: "Keamanan Elektrikal", desc: "Desain panel kami mengutamakan proteksi dari overcurrent, phase failure, atau dry running yang bisa merusak motor pompa." },
      { icon: Wrench, title: "Efisiensi Energi", desc: "Pemilihan dan setting Variable Speed Drive (VSD) yang tepat dapat menghemat tagihan listrik operasional pabrik." }
    ],
    timeline: [
      "Peninjauan Kapasitas Motor & Kebutuhan Otomasi",
      "Perancangan Skema Wiring & Desain Panel",
      "Pemilihan Komponen (Breaker, Kontaktor, Relay, PLC)",
      "Proses Perakitan & Terminasi Kabel di Workshop",
      "Instalasi di Lapangan, Testing & Commissioning"
    ],
    faqs: [
      { question: "Komponen panel apa yang biasa digunakan?", answer: "Kami menggunakan komponen standar industri yang terjamin kualitasnya seperti Schneider, ABB, Chint, dan Omron, sesuai permintaan klien." },
      { question: "Apakah bisa membuat panel sinkron atau panel otomatis (ATS)?", answer: "Bisa, kami merakit berbagai jenis panel seperti Panel Distribusi (LVMDP), Panel Sinkron Genset, Panel Kapasitor Bank, dan Panel Kontrol Motor." },
      { question: "Bagaimana dengan suplai dinamo motor?", answer: "Kami menyuplai elektromotor (dinamo) dari brand ternama seperti TECO, Siemens, ABB, dan MEZ dengan berbagai RPM dan spesifikasi (Explosion Proof, dll)." }
    ]
  },
  "fire-hydrant-system": {
    chips: ["Sesuai NFPA", "Instalasi Lengkap", "Uji Tekanan"],
    whyCards: [
      { icon: ShieldCheck, title: "Proteksi Aset & Nyawa", desc: "Sistem hydrant yang siap sedia adalah garis pertahanan pertama saat terjadi kebakaran di pabrik atau gedung tinggi." },
      { icon: Cog, title: "Kepatuhan Regulasi", desc: "Instalasi dan pengadaan pompa pemadam kami merujuk pada standar NFPA 20 untuk menjamin kelayakan fungsi." },
      { icon: ClipboardCheck, title: "Sistem Terintegrasi", desc: "Kami mensuplai Diesel Pump, Electric Pump, dan Jockey Pump beserta panel kontrolnya sebagai satu kesatuan sistem." }
    ],
    timeline: [
      "Survey Lapangan & Analisa Risiko",
      "Perhitungan Head & Kapasitas Air Hydrant",
      "Pengadaan Set Fire Pump (Diesel, Electric, Jockey)",
      "Pekerjaan Instalasi Pipa (Plumbing) & Header",
      "Hydrotest, Commissioning, & Training Operator"
    ],
    faqs: [
      { question: "Apakah bisa membeli satu set fire pump utuh?", answer: "Tentu. Kami menyediakan solusi paket Fire Pump Set lengkap yang terdiri dari Electric Pump, Diesel Pump, dan Jockey Pump yang sudah dirakit pada baseplate dan terhubung ke header pipa." },
      { question: "Standar apa yang digunakan untuk instalasi hydrant?", answer: "Pekerjaan sistem fire hydrant kami mengacu pada standar nasional (SNI) dan pedoman NFPA 20 (Standard for the Installation of Stationary Pumps for Fire Protection)." },
      { question: "Apakah menyediakan jasa perbaikan (overhaul) fire pump?", answer: "Ya, selain instalasi baru, kami juga melayani jasa maintenance rutin, perbaikan engine diesel, dan overhaul pompa hydrant." }
    ]
  }
};

const defaultContent = {
  chips: ["Profesional", "Handal", "Terpercaya"],
  whyCards: [
    { icon: Cog, title: "Solusi Tepat", desc: "Pendekatan teknis yang presisi untuk kebutuhan operasional perusahaan Anda." },
    { icon: ShieldCheck, title: "Dukungan Purna Jual", desc: "Kami hadir tidak hanya saat instalasi, tapi juga saat Anda membutuhkan perawatan." },
    { icon: Wrench, title: "Tim Berpengalaman", desc: "Ditangani oleh para engineer yang telah terjun ke berbagai site industri." }
  ],
  timeline: [
    "Diskusi & Analisa Kebutuhan Awal",
    "Penyusunan Proposal & Spesifikasi Teknis",
    "Persiapan & Eksekusi Proyek",
    "Testing & Serah Terima"
  ],
  faqs: [
    { question: "Bagaimana cara mendapatkan penawaran harga?", answer: "Silakan hubungi kami via WhatsApp atau gunakan form Request for Quotation (RFQ) di website kami." },
    { question: "Dimana area cakupan layanan PT Mandiri Delta Teknik?", answer: "Kami berkantor di Cibitung, Bekasi, dan melayani klien di area Jabodetabek, Cikarang, Karawang, hingga seluruh Indonesia." }
  ]
};

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) notFound();

  const content = richContentMap[slug] || defaultContent;

  // Create FAQ Schema (JSON-LD) for Services
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.title,
    "description": service.excerpt,
    "provider": {
      "@type": "LocalBusiness",
      "name": "PT Mandiri Delta Teknik",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Ruko Central Selang Blok A.18 RT.009/RW.028 Wanasari",
        "addressLocality": "Cibitung",
        "addressRegion": "Jawa Barat"
      }
    }
  };

  return (
    <main className="bg-bms-bg min-h-screen pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* Hero Banner Section */}
      <div className="relative bg-[#0d2a45] overflow-hidden pt-24 pb-20 lg:pt-32 lg:pb-28">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-primary/40 to-transparent"></div>
          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/50 to-transparent"></div>
        </div>
        <Shell className="relative z-10">
          <div className="max-w-3xl space-y-6">
            <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              <Link href="/services" className="hover:text-cta transition-colors">Layanan</Link>
              <span>/</span>
              <span className="text-white/60">Detail</span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl uppercase tracking-[0.04em] text-white leading-tight">
              {service.title}
            </h1>
            <p className="text-lg text-white/80 leading-relaxed max-w-2xl">
              {service.excerpt}
            </p>
            <div className="flex flex-wrap gap-3 pt-4">
              {content.chips.map((chip: string, i: number) => (
                <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-white/10 border border-white/20 text-xs font-bold text-white tracking-wider">
                  <CheckCircle2 className="h-3.5 w-3.5 text-cta" /> {chip}
                </span>
              ))}
            </div>
          </div>
        </Shell>
      </div>

      <Shell className="mt-[-40px] relative z-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_350px]">
          {/* Main Content Area */}
          <div className="space-y-12">
            
            {/* Primary Description Card */}
            <Card className="p-8 md:p-10 overflow-hidden bg-white border-bms-divider shadow-xl">
              <div 
                className="prose prose-slate prose-lg max-w-none 
                prose-headings:font-display prose-headings:uppercase prose-headings:tracking-[0.08em] prose-headings:text-bms-primary
                prose-p:text-bms-secondary prose-p:leading-8
                prose-li:text-bms-secondary prose-li:leading-7
                prose-strong:text-bms-primary
                [&_.lead]:text-xl [&_.lead]:text-bms-primary [&_.lead]:font-medium [&_.lead]:mb-8"
                dangerouslySetInnerHTML={{ __html: service.description }} 
              />
            </Card>

            {/* Kenapa Butuh Layanan Ini */}
            <div className="space-y-6 pt-4">
              <h2 className="font-display text-3xl uppercase tracking-[0.08em] text-bms-primary">
                Kenapa Butuh Layanan Ini?
              </h2>
              <div className="grid sm:grid-cols-3 gap-4">
                {content.whyCards.map((card: any, i: number) => (
                  <Card key={i} className="p-6 bg-white border-bms-divider hover:border-primary/30 transition-colors">
                    <card.icon className="h-10 w-10 text-primary mb-4" strokeWidth={1.5} />
                    <h3 className="font-bold text-bms-primary mb-2 text-sm uppercase tracking-wide">{card.title}</h3>
                    <p className="text-sm text-bms-secondary leading-relaxed">{card.desc}</p>
                  </Card>
                ))}
              </div>
            </div>

            {/* Proses Kerja */}
            <div className="space-y-6 pt-4">
              <h2 className="font-display text-3xl uppercase tracking-[0.08em] text-bms-primary">
                Proses Kerja Kami
              </h2>
              <Card className="p-8 bg-slate-50 border-bms-divider">
                <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-bms-divider before:to-transparent">
                  {content.timeline.map((step: string, i: number) => (
                    <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-primary text-white font-bold text-sm shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                        {i + 1}
                      </div>
                      <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded border border-bms-divider bg-white shadow-sm">
                        <span className="font-semibold text-sm text-bms-primary">{step}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* FAQ */}
            <div className="pt-4">
              <ServiceFaqAccordion faqs={content.faqs} />
            </div>

          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            <div className="sticky top-28 space-y-6">
              <Card className="p-6 border-cta/30 bg-cta/5">
                <h3 className="font-display text-xl uppercase tracking-[0.08em] text-bms-primary mb-4">
                  Konsultasikan Kebutuhan Anda
                </h3>
                <p className="text-sm text-bms-secondary mb-6 leading-6">
                  Tim teknis kami siap berdiskusi langsung mengenai proyek pengadaan, permasalahan sistem, atau penjadwalan survey lapangan (on-site).
                </p>
                <div className="space-y-3">
                  <a
                    href={`https://wa.me/6289652480933?text=Halo%20PT%20Mandiri%20Delta%20Teknik,%20saya%20ingin%20konsultasi%20mengenai%20layanan:%20${encodeURIComponent(service.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-full items-center justify-center rounded-lg bg-[#25D366] px-4 text-sm font-bold uppercase tracking-[0.08em] text-white transition hover:bg-[#20bd5a]"
                  >
                    Chat via WhatsApp
                  </a>
                  <Link
                    href="/request-quotation"
                    className="flex h-12 w-full items-center justify-center rounded-lg bg-primary px-4 text-sm font-bold uppercase tracking-[0.08em] text-white transition hover:bg-primary/90"
                  >
                    Jadwalkan Survey
                  </Link>
                </div>
              </Card>

              <Card className="p-6 border-bms-divider">
                <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-primary mb-4">Jam Operasional</h3>
                <ul className="space-y-2 text-sm text-bms-secondary">
                  <li className="flex justify-between border-b border-bms-divider pb-2">
                    <span>Senin - Jumat</span>
                    <span className="font-medium text-bms-primary">08:00 - 17:00</span>
                  </li>
                  <li className="flex justify-between pt-2">
                    <span>Sabtu & Minggu</span>
                    <span className="font-medium text-bms-primary">Tutup</span>
                  </li>
                </ul>
              </Card>
            </div>
          </aside>
        </div>
      </Shell>
    </main>
  );
}
