export type Product = {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  description: string;
  applications: string[];
  features: string[];
  image_path: string | null;
  seo_title: string;
  seo_description: string;
};

export const productsData: Product[] = [
  {
    id: "prod-ebara",
    title: "Pompa Ebara",
    slug: "pompa-ebara",
    category: "Pompa Industri",
    excerpt: "Pompa centrifugal berkualitas tinggi untuk transfer air bersih, booster, dan kebutuhan industri.",
    description: "<p>Ebara adalah salah satu pemimpin global dalam industri pompa yang dikenal karena ketahanannya dan efisiensi operasional yang tinggi. Cocok digunakan pada aplikasi gedung bertingkat, pabrik, hingga infrastruktur perairan massal.</p>",
    applications: ["Transfer air bersih", "Sistem booster gedung", "Sistem pendingin (Chiller)", "Dewatering"],
    features: ["Efisiensi tinggi", "Tahan lama", "Mudah dalam perawatan", "Varian cast iron dan stainless steel"],
    image_path: null,
    seo_title: "Pompa Ebara Industri Ready Stock | PT Mandiri Delta Teknik",
    seo_description: "Supplier pompa Ebara untuk kebutuhan industri, gedung, dan utilitas. Ready stock untuk berbagai kapasitas."
  },
  {
    id: "prod-grundfos",
    title: "Pompa Grundfos",
    slug: "pompa-grundfos",
    category: "Pompa Industri",
    excerpt: "Solusi pompa hemat energi dan cerdas untuk sirkulasi air, booster, dan industri.",
    description: "<p>Grundfos memberikan solusi pompa inovatif dengan tingkat efisiensi energi tertinggi. Dilengkapi dengan teknologi pintar untuk memastikan pasokan air yang konsisten untuk aplikasi komersial maupun industrial plant.</p>",
    applications: ["Sirkulasi air panas/dingin", "Booster system", "Water treatment", "Proses industri"],
    features: ["Hemat energi", "Integrasi smart control", "Desain ringkas", "Performa presisi"],
    image_path: null,
    seo_title: "Pompa Grundfos Asli | PT Mandiri Delta Teknik",
    seo_description: "Jual Pompa Grundfos bergaransi untuk sirkulasi, booster, dan utilitas industri."
  },
  {
    id: "prod-cnp",
    title: "Pompa CNP",
    slug: "pompa-cnp",
    category: "Pompa Industri",
    excerpt: "Vertical multistage centrifugal pump handal untuk sistem RO dan boiler feed.",
    description: "<p>CNP sangat diandalkan untuk kebutuhan tekanan tinggi seperti boiler feed pump dan sistem Reverse Osmosis (RO). Tersedia dalam material stainless steel penuh yang aman untuk air minum dan cairan korosif ringan.</p>",
    applications: ["Sistem RO (Reverse Osmosis)", "Boiler feed", "High pressure wash", "Water supply"],
    features: ["Tekanan sangat tinggi", "Full stainless steel options", "Suara halus", "Instalasi vertikal hemat ruang"],
    image_path: null,
    seo_title: "Pompa CNP Multistage | PT Mandiri Delta Teknik",
    seo_description: "Distributor pompa CNP vertikal multistage untuk kebutuhan RO, boiler, dan industri."
  },
  {
    id: "prod-torishima",
    title: "Pompa Torishima",
    slug: "pompa-torishima",
    category: "Pompa Industri",
    excerpt: "Pompa sentrifugal kapasitas besar untuk irigasi, cooling tower, dan municipal water.",
    description: "<p>Torishima adalah pilihan utama untuk kapasitas transfer air skala besar. Banyak digunakan pada plant industri berat, irigasi skala besar, dan suplai air perkotaan.</p>",
    applications: ["Municipal water supply", "Irigasi", "Cooling tower besar", "Power plant"],
    features: ["Kapasitas sangat besar", "Konstruksi heavy duty", "Desain hidrolik optimal", "Sangat handal"],
    image_path: null,
    seo_title: "Pompa Torishima Kapasitas Besar | PT Mandiri Delta Teknik",
    seo_description: "Supplier pompa Torishima untuk cooling tower, irigasi, dan utilitas pabrik."
  },
  {
    id: "prod-ksb",
    title: "Pompa KSB",
    slug: "pompa-ksb",
    category: "Pompa Industri",
    excerpt: "Pompa dan valve Jerman berstandar global untuk kimia, air limbah, dan building services.",
    description: "<p>Dengan standar engineering Jerman, KSB menawarkan ketahanan ekstra untuk aplikasi berat seperti pengolahan air limbah, proses kimia, hingga sirkulasi termal ekstrim.</p>",
    applications: ["Air limbah (Wastewater)", "Chemical process", "Building services", "Thermal oil"],
    features: ["Material tahan kimia", "Performa sangat stabil", "Sertifikasi industri global", "Life cycle cost rendah"],
    image_path: null,
    seo_title: "Pompa KSB Asli | PT Mandiri Delta Teknik",
    seo_description: "Supplier Pompa KSB untuk aplikasi limbah, kimia, dan sistem utilitas."
  },
  {
    id: "prod-tsurumi",
    title: "Pompa Tsurumi",
    slug: "pompa-tsurumi",
    category: "Pompa Industri",
    excerpt: "Submersible pump terkuat untuk dewatering, air kotor, dan limbah.",
    description: "<p>Tsurumi adalah legenda dalam hal pompa celup (submersible). Sangat tangguh menghadapi kondisi ekstrim di lapangan seperti air berlumpur, proyek konstruksi, dan IPAL.</p>",
    applications: ["Dewatering konstruksi", "Pengolahan limbah (IPAL)", "Banjir & drainase", "Pertambangan"],
    features: ["Anti-wicking cable entry", "Dual inside mechanical seal", "Desain heavy duty", "Tahan abrasi"],
    image_path: null,
    seo_title: "Pompa Submersible Tsurumi | PT Mandiri Delta Teknik",
    seo_description: "Jual Pompa Tsurumi untuk limbah, IPAL, dan dewatering proyek konstruksi."
  },
  {
    id: "prod-diesel-fire",
    title: "Diesel Fire Pump",
    slug: "diesel-fire-pump",
    category: "Fire Hydrant",
    excerpt: "Pompa pemadam kebakaran bertenaga diesel sebagai back-up saat listrik padam.",
    description: "<p>Komponen paling krusial dalam sistem pemadam kebakaran. Diesel Fire Pump memastikan sistem hydrant dan sprinkler tetap mendapatkan tekanan air yang dibutuhkan meskipun sumber listrik utama gedung terputus.</p>",
    applications: ["Gedung bertingkat", "Pabrik / Warehouse", "Fasilitas Minyak & Gas", "Rumah Sakit"],
    features: ["Standar NFPA 20 (opsional)", "Panel kontrol otomatis (AMF/ATS)", "Kapasitas tangki besar", "Sistem pendingin heat exchanger"],
    image_path: null,
    seo_title: "Diesel Fire Pump NFPA | PT Mandiri Delta Teknik",
    seo_description: "Supplier Diesel Fire Pump berkualitas untuk sistem hydrant gedung dan industri."
  },
  {
    id: "prod-electric-fire",
    title: "Electric Fire Pump",
    slug: "electric-fire-pump",
    category: "Fire Hydrant",
    excerpt: "Pompa utama sistem pemadam kebakaran dengan motor listrik berkapasitas besar.",
    description: "<p>Electric Fire Pump bekerja sebagai penyuplai tekanan utama saat terjadi penurunan tekanan drastis pada sistem hydrant akibat pilar atau sprinkler yang aktif. Merupakan garis pertahanan utama dalam Fire Fighting System.</p>",
    applications: ["Gedung bertingkat", "Pabrik komersial", "Hotel & Apartemen", "Kawasan Industri"],
    features: ["End suction / Horizontal split case", "Motor listrik efisiensi tinggi", "Standar proteksi IP55+", "Integrasi dengan Fire Alarm System"],
    image_path: null,
    seo_title: "Electric Fire Pump | PT Mandiri Delta Teknik",
    seo_description: "Distributor Electric Fire Pump terpercaya untuk instalasi hydrant dan sprinkler."
  },
  {
    id: "prod-jockey-pump",
    title: "Jockey Fire Pump",
    slug: "jockey-fire-pump",
    category: "Fire Hydrant",
    excerpt: "Pompa penstabil tekanan otomatis untuk mencegah electric fire pump menyala tiba-tiba.",
    description: "<p>Jockey pump bertugas menjaga agar tekanan air di dalam pipa hydrant tetap stabil dari kebocoran kecil, sehingga pompa utama (Electric/Diesel) tidak cepat rusak akibat sering menyala mati secara tiba-tiba.</p>",
    applications: ["Sistem Hydrant", "Sistem Sprinkler", "Sistem perpipaan bertekanan"],
    features: ["Vertical multistage type", "Start/stop otomatis via pressure switch", "Tekanan tinggi, kapasitas kecil", "Hemat listrik"],
    image_path: null,
    seo_title: "Jockey Fire Pump | PT Mandiri Delta Teknik",
    seo_description: "Jockey Fire Pump untuk penstabil tekanan sistem pemadam kebakaran."
  },
  {
    id: "prod-panel-hydrant",
    title: "Panel Fire Hydrant",
    slug: "panel-fire-hydrant",
    category: "Fire Hydrant",
    excerpt: "Pusat komando kelistrikan dan kontrol logika untuk sistem pompa pemadam kebakaran.",
    description: "<p>Panel kontrol khusus yang mengatur sekuens menyalanya Jockey, Electric, dan Diesel Pump berdasarkan pembacaan pressure switch, serta memberikan alarm indikasi ke ruang kontrol utama.</p>",
    applications: ["Ruang pompa hydrant", "Integrasi MCFA gedung", "Monitoring jarak jauh"],
    features: ["Sistem Wye-Delta / Soft Starter", "Battery charger terintegrasi", "Lampu indikasi lengkap", "Standar keamanan kelistrikan industri"],
    image_path: null,
    seo_title: "Panel Kontrol Fire Hydrant | PT Mandiri Delta Teknik",
    seo_description: "Pembuatan dan perakitan Panel Fire Hydrant (Jockey, Electric, Diesel) sesuai standar."
  },
  {
    id: "prod-dinamo-teco",
    title: "Dinamo Motor TECO",
    slug: "dinamo-motor-teco",
    category: "Dinamo Motor",
    excerpt: "Motor induksi listrik standar industri yang tangguh dan mudah dirawat.",
    description: "<p>TECO menyediakan jajaran electric motor 3-phase yang sangat diandalkan untuk menggerakkan pompa, kompresor, fan, dan mesin konveyor dengan tingkat efisiensi yang teruji.</p>",
    applications: ["Penggerak pompa industri", "Blower & Fan", "Conveyor belt", "Mesin kompresor"],
    features: ["Standard IE1/IE2/IE3", "Casing cast iron kokoh", "Proteksi IP55", "Insulation class F/H"],
    image_path: null,
    seo_title: "Dinamo Motor TECO 3 Phase | PT Mandiri Delta Teknik",
    seo_description: "Distributor Dinamo Motor TECO / Electric Motor untuk penggerak pompa dan mesin industri."
  },
  {
    id: "prod-cri",
    title: "Pompa CRI",
    slug: "pompa-cri",
    category: "Pompa Industri",
    excerpt: "Pompa efisien dengan berbagai aplikasi industri dan utilitas.",
    description: "<p>CRI menawarkan produk pompa komprehensif mulai dari kebutuhan irigasi hingga aplikasi industri kompleks, dikenal dengan efisiensi energi dan desain kompak.</p>",
    applications: ["Sirkulasi air", "Irigasi", "Pengolahan limbah", "Aplikasi pabrik"],
    features: ["Efisiensi optimal", "Perawatan mudah", "Desain ringkas", "Rentang kapasitas luas"],
    image_path: null,
    seo_title: "Pompa CRI | PT Mandiri Delta Teknik",
    seo_description: "Pompa CRI untuk kebutuhan sirkulasi, irigasi, dan utilitas industri dengan efisiensi tinggi."
  },
  {
    id: "prod-box-hydrant",
    title: "Box Hydrant",
    slug: "box-hydrant",
    category: "Fire Hydrant System",
    excerpt: "Kotak penyimpanan peralatan pemadam kebakaran seperti selang dan nozzle.",
    description: "<p>Hydrant Box adalah tempat penyimpanan perangkat pemadam kebakaran seperti Fire Hose, Nozzle, dan Valve agar terlindungi dan mudah diakses saat kondisi darurat. Tersedia untuk instalasi indoor maupun outdoor.</p>",
    applications: ["Area koridor gedung", "Kawasan pabrik", "Area parkir", "Fasilitas umum"],
    features: ["Material plat baja anti karat", "Kaca transparan pengaman", "Desain standar safety", "Kunci pengaman"],
    image_path: null,
    seo_title: "Box Hydrant Indoor & Outdoor | PT Mandiri Delta Teknik",
    seo_description: "Penyedia Box Hydrant lengkap dengan fire hose dan nozzle untuk kebutuhan indoor maupun outdoor."
  },
  {
    id: "prod-pillar-hydrant",
    title: "Pillar Hydrant",
    slug: "pillar-hydrant",
    category: "Fire Hydrant System",
    excerpt: "Titik sambungan pasokan air bertekanan untuk jaringan pemadam kebakaran luar ruangan.",
    description: "<p>Hydrant Pillar dipasang di luar bangunan (outdoor) sebagai terminal sambungan air bertekanan tinggi dari jaringan instalasi pompa hydrant, digunakan oleh petugas pemadam untuk menyambung selang.</p>",
    applications: ["Kawasan industri", "Halaman gedung", "Fasilitas umum outdoor", "Area pelabuhan"],
    features: ["Tersedia tipe One Way & Two Way", "Material kokoh standar SNI", "Cat tahan cuaca", "Koneksi Machino standar"],
    image_path: null,
    seo_title: "Pillar Hydrant One Way & Two Way | PT Mandiri Delta Teknik",
    seo_description: "Jual Pillar Hydrant standar pemadam kebakaran untuk instalasi luar ruangan."
  },
  {
    id: "prod-dinamo-siemens",
    title: "Dinamo Motor Siemens",
    slug: "dinamo-motor-siemens",
    category: "Electrical Panel & Motor",
    excerpt: "Motor listrik berkinerja tinggi dari brand global terkemuka Jerman.",
    description: "<p>Siemens Electric Motor menawarkan keandalan dan efisiensi tingkat tertinggi di kelasnya. Sangat direkomendasikan untuk aplikasi kritis di plant industri yang menuntut durabilitas panjang tanpa henti.</p>",
    applications: ["Penggerak utama pompa sentrifugal", "Kompresor industri berat", "Kipas exhaust pabrik", "Aplikasi beban berat"],
    features: ["Efisiensi IE3/IE4", "Standar IEC global", "Pendinginan optimal", "Vibrasi sangat rendah"],
    image_path: null,
    seo_title: "Dinamo Motor Siemens | PT Mandiri Delta Teknik",
    seo_description: "Distributor motor induksi Siemens untuk kebutuhan penggerak mesin dan pompa industri kritis."
  },
  {
    id: "prod-dinamo-abb",
    title: "Dinamo Motor ABB",
    slug: "dinamo-motor-abb",
    category: "Electrical Panel & Motor",
    excerpt: "Motor induksi industri yang andal dan hemat energi.",
    description: "<p>Motor ABB didesain khusus untuk mendukung penghematan energi pada sektor industri. Konstruksi kokoh dan kemampuan menghadapi lingkungan ekstrem membuatnya jadi pilihan utama di sektor manufaktur.</p>",
    applications: ["Penggerak pompa hidrolik", "Industri kertas & pulp", "Pertambangan", "Sistem HVAC"],
    features: ["Hemat energi", "Konstruksi heavy duty", "Kompatibel dengan VSD", "Tahan cuaca ekstrem"],
    image_path: null,
    seo_title: "Dinamo Motor ABB | PT Mandiri Delta Teknik",
    seo_description: "Jual dinamo motor ABB dengan efisiensi terjamin untuk penggerak sistem fluida dan pabrik."
  },
  {
    id: "prod-panel-star-delta",
    title: "Panel Star-Delta",
    slug: "panel-star-delta",
    category: "Electrical Panel & Motor",
    excerpt: "Panel kontrol starter motor untuk mengurangi lonjakan arus awal.",
    description: "<p>Panel Star-Delta digunakan untuk memulai putaran motor listrik 3-phase kapasitas sedang hingga besar. Berguna untuk meminimalisir lonjakan arus listrik (starting current) yang bisa membebani trafo pabrik.</p>",
    applications: ["Pompa industri besar", "Kompresor sekrup", "Kipas blower", "Mesin produksi"],
    features: ["Komponen kontaktor ori", "Timer presisi", "Proteksi thermal overload", "Indikator tegangan & arus"],
    image_path: null,
    seo_title: "Panel Kontrol Star-Delta Pompa | PT Mandiri Delta Teknik",
    seo_description: "Pembuatan panel Star-Delta untuk motor pompa dan mesin industri dengan komponen original."
  },
  {
    id: "prod-panel-inverter",
    title: "Panel Inverter (VSD)",
    slug: "panel-inverter-vsd",
    category: "Electrical Panel & Motor",
    excerpt: "Sistem kontrol putaran motor variabel untuk penghematan energi maksimal.",
    description: "<p>Panel Inverter atau Variable Speed Drive (VSD) mengatur kecepatan putaran motor secara elektronis berdasarkan kebutuhan nyata. Sangat efektif menurunkan tagihan listrik terutama pada sistem pompa dan fan.</p>",
    applications: ["Pompa sirkulasi", "Pompa booster presisi", "Sistem HVAC", "Mesin dengan beban dinamis"],
    features: ["Penghematan energi hingga 40%", "Soft start & soft stop", "Menghilangkan water hammer", "Proteksi kelistrikan canggih"],
    image_path: null,
    seo_title: "Panel Inverter VSD | PT Mandiri Delta Teknik",
    seo_description: "Perakitan panel VSD / Inverter untuk mengoptimalkan efisiensi energi pompa industri Anda."
  },
  {
    id: "prod-panel-booster",
    title: "Panel Booster",
    slug: "panel-booster",
    category: "Electrical Panel & Motor",
    excerpt: "Panel kontrol otomatis cerdas untuk menstabilkan tekanan air.",
    description: "<p>Dirancang khusus untuk sistem booster pump (biasanya 2 pompa atau lebih) yang bekerja secara bergantian (alternate) dan paralel, bergantung pada besarnya fluktuasi tekanan air di dalam gedung atau pabrik.</p>",
    applications: ["Distribusi air gedung bertingkat", "Suplai air pabrik", "Jaringan irigasi otomatis", "Sistem RO"],
    features: ["Operasi Alternate/Parallel", "Sensor pressure switch / transmitter", "Proteksi Dry Run", "Mode Auto/Manual"],
    image_path: null,
    seo_title: "Panel Kontrol Booster Pump | PT Mandiri Delta Teknik",
    seo_description: "Panel otomatisasi untuk sistem pompa booster, menjaga tekanan air selalu stabil."
  }
];

export function getAllProducts(): Product[] {
  return productsData;
}

export function getProductBySlug(slug: string): Product | null {
  return productsData.find((p) => p.slug === slug) ?? null;
}

export function getProductsByCategory(category: string): Product[] {
  return productsData.filter((p) => p.category === category);
}
