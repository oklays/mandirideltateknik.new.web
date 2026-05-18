import { getSiteSettings } from "@mdt/lib";
import { Card, SectionHeading, Shell } from "@mdt/ui";
import { CheckCircle2, ShieldCheck, MapPin, Users } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tentang Kami | PT Mandiri Delta Teknik",
  description: "Profil PT Mandiri Delta Teknik, supplier pompa industri, servis pompa, dan kontraktor fire hydrant berpengalaman sejak 2009."
};

const values = [
  {
    title: "Respons teknis",
    description: "Tim kami bergerak cepat untuk memahami kondisi lapangan dan urgensi operasional."
  },
  {
    title: "Presisi solusi",
    description: "Rekomendasi disusun berdasarkan kebutuhan sistem, bukan sekadar daftar produk."
  },
  {
    title: "Kemitraan jangka panjang",
    description: "Kami menjaga hubungan purna jual, servis, dan dukungan maintenance setelah proyek berjalan."
  }
];

const sectors = [
  "Pabrik Manufaktur",
  "Gedung Komersial & Perkantoran",
  "Hotel & Apartemen",
  "Pusat Perbelanjaan (Mall)",
  "Rumah Sakit",
  "Kawasan Industri",
  "Warehouse & Logistik",
  "Fasilitas Utilitas (Water Treatment)"
];

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <main className="py-20 md:py-24 bg-bms-bg min-h-screen">
      <Shell className="space-y-16">
        <SectionHeading
          description={`${settings.company_name} hadir untuk membantu perusahaan, gedung, dan fasilitas industri mendapatkan solusi pompa air dan sistem fire hydrant yang lebih andal sejak tahun 2009.`}
          eyebrow="Tentang Kami"
          title="Mitra Teknis Terpercaya untuk Sistem Pompa & Fluida Industri"
        />

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-y border-bms-divider">
          <div className="text-center space-y-2">
            <p className="text-4xl md:text-5xl font-display font-bold text-primary">17+</p>
            <p className="text-xs uppercase tracking-[0.2em] text-bms-secondary">Tahun Pengalaman</p>
          </div>
          <div className="text-center space-y-2">
            <p className="text-4xl md:text-5xl font-display font-bold text-primary">250+</p>
            <p className="text-xs uppercase tracking-[0.2em] text-bms-secondary">Proyek Selesai</p>
          </div>
          <div className="text-center space-y-2">
            <p className="text-4xl md:text-5xl font-display font-bold text-primary">10+</p>
            <p className="text-xs uppercase tracking-[0.2em] text-bms-secondary">Brand Mitra</p>
          </div>
          <div className="text-center space-y-2">
            <p className="text-4xl md:text-5xl font-display font-bold text-primary">25+</p>
            <p className="text-xs uppercase tracking-[0.2em] text-bms-secondary">Teknisi Ahli</p>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <Card className="space-y-5 p-8">
              <p className="text-xs uppercase tracking-[0.28em] text-primary">
                Profil Perusahaan
              </p>
              <h2 className="font-display text-4xl uppercase tracking-[0.08em] text-bms-primary">
                Kesiapan teknis di lapangan adalah komitmen kami.
              </h2>
              <p className="text-sm leading-8 text-bms-secondary">
                Fokus utama kami adalah membantu klien mendapatkan sistem yang stabil dan mudah
                dirawat. Mulai dari pengadaan pompa industri multi-brand, perbaikan unit existing, sampai instalasi
                sistem fire hydrant, setiap layanan dirancang dengan pendekatan yang praktis dan terukur.
              </p>
              <p className="text-sm leading-8 text-bms-secondary">
                Sebagai entitas resmi, PT Mandiri Delta Teknik memiliki legalitas lengkap (NIB, NPWP) untuk mendukung proses procurement dan registrasi vendor di perusahaan Anda.
              </p>
            </Card>

            <Card className="space-y-5 p-8 border-cta/30 bg-cta/5">
              <p className="text-xs uppercase tracking-[0.28em] text-cta">
                Visi & Misi
              </p>
              <h3 className="font-display text-2xl uppercase tracking-[0.08em] text-bms-primary">Visi</h3>
              <p className="text-sm leading-7 text-bms-secondary mb-4">
                Menjadi penyedia solusi sistem fluida dan pemadam kebakaran yang paling diandalkan oleh industri di Indonesia berkat keunggulan teknis dan kecepatan respons.
              </p>
              <h3 className="font-display text-2xl uppercase tracking-[0.08em] text-bms-primary pt-2">Misi</h3>
              <ul className="space-y-2 text-sm leading-7 text-bms-secondary">
                <li className="flex gap-2"><CheckCircle2 className="h-5 w-5 text-primary shrink-0" /> Menyediakan unit dengan standar kualitas tinggi (multi-brand).</li>
                <li className="flex gap-2"><CheckCircle2 className="h-5 w-5 text-primary shrink-0" /> Memberikan dukungan purna jual dan servis yang responsif.</li>
                <li className="flex gap-2"><CheckCircle2 className="h-5 w-5 text-primary shrink-0" /> Membantu klien menekan angka downtime operasional.</li>
              </ul>
            </Card>

            {/* Timeline */}
            <Card className="p-8 border-bms-divider">
              <h3 className="font-display text-2xl uppercase tracking-[0.08em] text-bms-primary mb-8">Perjalanan Kami</h3>
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-bms-divider before:to-transparent">
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-slate-100 text-bms-primary font-bold text-xs shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                    2009
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded border border-bms-divider bg-white shadow-sm">
                    <span className="font-bold text-primary block mb-1 text-sm">Berdiri</span>
                    <span className="text-sm text-bms-secondary">Memulai layanan perbaikan pompa, electrical panel dan gulung dinamo motor industri.</span>
                  </div>
                </div>
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-slate-100 text-bms-primary font-bold text-xs shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                    2015
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded border border-bms-divider bg-white shadow-sm">
                    <span className="font-bold text-primary block mb-1 text-sm">Ekspansi Supplier</span>
                    <span className="text-sm text-bms-secondary">Menjadi supplier pompa industri multi-brand terpercaya.</span>
                  </div>
                </div>
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-slate-100 text-bms-primary font-bold text-xs shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                    2020
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded border border-bms-divider bg-white shadow-sm">
                    <span className="font-bold text-primary block mb-1 text-sm">Fire Hydrant</span>
                    <span className="text-sm text-bms-secondary">Membuka divisi instalasi dan pengadaan Fire Hydrant System.</span>
                  </div>
                </div>
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-primary text-white font-bold text-xs shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                    2024
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded border border-bms-divider bg-white shadow-sm">
                    <span className="font-bold text-primary block mb-1 text-sm">Transformasi Digital</span>
                    <span className="text-sm text-bms-secondary">Memperluas jangkauan layanan secara online untuk klien B2B.</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="grid gap-6">
            {values.map((value) => (
              <Card className="space-y-3 p-6" key={value.title}>
                <p className="text-xs uppercase tracking-[0.28em] text-primary">Nilai Perusahaan</p>
                <h3 className="font-display text-2xl uppercase tracking-[0.08em] text-bms-primary">{value.title}</h3>
                <p className="text-sm leading-7 text-bms-secondary">
                  {value.description}
                </p>
              </Card>
            ))}

            <Card className="space-y-4 p-6 border-bms-divider">
              <div className="flex items-center gap-3 mb-2">
                <Users className="h-6 w-6 text-primary" />
                <h3 className="font-display text-xl uppercase tracking-[0.08em] text-bms-primary">Tim Sales Engineering</h3>
              </div>
              <p className="text-sm leading-7 text-bms-secondary">
                Didukung oleh tim engineer yang berpengalaman di lapangan. Kami bukan sekadar tim sales yang membagikan katalog, melainkan partner teknis yang akan membantu menghitung kebutuhan kapasitas (head & flow) dan memberikan rekomendasi tepat guna.
              </p>
            </Card>

            {/* Legal Badge */}
            <Card className="space-y-4 p-6 bg-[#0d2a45] text-white">
              <div className="flex items-center gap-3 mb-2">
                <ShieldCheck className="h-6 w-6 text-cta" />
                <h3 className="font-display text-lg uppercase tracking-[0.08em]">Legalitas Perusahaan</h3>
              </div>
              <p className="text-sm leading-7 text-white/80">
                PT Mandiri Delta Teknik adalah entitas bisnis resmi yang terdaftar secara legal, memudahkan proses vendor registration dan procurement perusahaan Anda.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                <div>
                  <p className="text-xs text-white/50 uppercase tracking-wider mb-1">Badan Usaha</p>
                  <p className="font-semibold text-sm">PT (Perseroan Terbatas)</p>
                </div>
                <div>
                  <p className="text-xs text-white/50 uppercase tracking-wider mb-1">Status</p>
                  <p className="font-semibold text-sm text-cta">Aktif & Terdaftar</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Sectors & Area Layer */}
        <div className="grid gap-8 md:grid-cols-2 pt-8">
          <Card className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <ShieldCheck className="h-6 w-6 text-cta" />
              <h3 className="font-display text-2xl uppercase tracking-[0.08em] text-bms-primary">Sektor Yang Dilayani</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {sectors.map((sector, i) => (
                <div key={i} className="flex items-center gap-2 text-sm font-medium text-bms-secondary">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {sector}
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <MapPin className="h-6 w-6 text-cta" />
              <h3 className="font-display text-2xl uppercase tracking-[0.08em] text-bms-primary">Area Layanan</h3>
            </div>
            <p className="text-sm leading-7 text-bms-secondary mb-4">
              Kantor pusat dan workshop kami berlokasi strategis di Cibitung, Bekasi. Memungkinkan kami untuk merespons kebutuhan klien dengan cepat, khususnya di area kawasan industri:
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full border border-bms-divider bg-slate-50 text-xs font-bold text-bms-primary">Bekasi</span>
              <span className="px-3 py-1 rounded-full border border-bms-divider bg-slate-50 text-xs font-bold text-bms-primary">Cikarang</span>
              <span className="px-3 py-1 rounded-full border border-bms-divider bg-slate-50 text-xs font-bold text-bms-primary">Karawang</span>
              <span className="px-3 py-1 rounded-full border border-bms-divider bg-slate-50 text-xs font-bold text-bms-primary">Cibitung</span>
              <span className="px-3 py-1 rounded-full border border-bms-divider bg-slate-50 text-xs font-bold text-bms-primary">Jakarta Raya</span>
              <span className="px-3 py-1 rounded-full border border-bms-divider bg-slate-50 text-xs font-bold text-bms-primary">Bogor & Depok</span>
            </div>
          </Card>
        </div>

        {/* Brand Logos Strip */}
        <div className="py-12 border-t border-bms-divider">
          <p className="text-center text-sm font-semibold uppercase tracking-widest text-bms-secondary mb-8">Brand Tersedia & Didukung</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="font-display text-3xl font-extrabold tracking-wider text-bms-primary">EBARA</span>
            <span className="font-display text-3xl font-bold tracking-widest text-bms-primary">GRUNDFOS</span>
            <span className="font-display text-4xl font-black italic tracking-tighter text-bms-primary">CNP</span>
            <span className="font-display text-3xl font-extrabold tracking-widest text-bms-primary">KSB</span>
            <span className="font-display text-3xl font-bold tracking-wider text-bms-primary">TSURUMI</span>
            <span className="font-display text-3xl font-bold tracking-widest text-bms-primary">LEO</span>
          </div>
        </div>
      </Shell>
    </main>
  );
}
