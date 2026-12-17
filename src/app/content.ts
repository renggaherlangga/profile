/**
 * Semua teks portofolio ada di file ini. Ubah di sini, tidak perlu menyentuh HTML.
 */
export type Lang = "id" | "en";
export type Text = Record<Lang, string>;

export interface CaseStudy {
  id: string;
  name: string;
  stack: string[];
  title: Text;
  /** Penjelasan aplikasinya untuk orang yang belum pernah mendengarnya. */
  about: Text;
  problem: Text;
  role: Text;
  /** Diagram alur. Kosongkan kalau alurnya tidak boleh dipublikasikan. */
  flow?: { name: Text; note: Text }[];
  work: Text[];
  challenge: Text;
  link?: { url: string; label: Text };
  /**
   * Gambar overview, satu atau lebih, dari folder public/proyek/. Lebih dari satu otomatis
   * menjadi slider, dengan urutan seperti di daftar ini. Yang sekarang masih ilustrasi:
   * untuk menggantinya, taruh gambar Anda di folder itu lalu ubah nama filenya di sini.
   */
  images: string[];
}

export const profile = {
  name: "Rengga Herlangga",
  job: "Software Engineer",
  place: "Tangerang Selatan",
  email: "renggaherlangga10@gmail.com",
  photo: "rengga.jpg",
  // Nomor WhatsApp: kode negara tanpa tanda tambah. Nomor ini bisa dilihat semua pengunjung.
  // Isi null untuk menyembunyikan ikonnya.
  whatsapp: "6281210115161" as string | null,
  // Isi alamat lengkapnya, misalnya 'https://github.com/nama-anda'. Selama null, ikonnya tidak
  // muncul di hasil build.
  github: "https://github.com/renggaherlangga" as string | null,
  linkedin: "https://www.linkedin.com/in/renggaherlangga" as string | null,
  // File PDF di folder public/, satu per bahasa. Isi null untuk menyembunyikan tombolnya.
  // Pakai versi tanpa nomor telepon, karena siapa pun bisa mengunduhnya.
  cv: {
    id: "cv-rengga-herlangga-id.pdf",
    en: "cv-rengga-herlangga-en.pdf",
  } as Text | null,
};

export const ui = {
  skip: { id: "Langsung ke proyek", en: "Skip to projects" },
  toTop: { id: "Kembali ke atas", en: "Back to top" },
  navCases: { id: "Proyek", en: "Projects" },
  casesTitle: { id: "Proyek pilihan", en: "Selected projects" },
  navExperience: { id: "Pengalaman", en: "Experience" },
  navContact: { id: "Kontak", en: "Contact" },
  headline: {
    id: "Halo, saya Rengga. Saya membangun aplikasi web, mobile, dan backend.",
    en: "Hi, I’m Rengga. I build web, mobile, and backend applications.",
  },
  intro: {
    id: "Saya sudah sekitar 8 tahun bekerja di bidang teknologi informasi. Awalnya di perusahaan pengembang perangkat lunak dan konsultan IT, membuat aplikasi sesuai kebutuhan klien. Sekarang saya mengembangkan aplikasi kasir (POS) untuk UMKM di ESB. Saya menyukai tantangan dan hal baru, dan terbuka untuk peluang baru.",
    en: "I have worked in information technology for about 8 years. I started at a software development and IT consulting company, building custom applications for clients. Now I develop point-of-sale (POS) apps for small businesses at ESB. I enjoy challenges and learning new things, and I am open to new opportunities.",
  },
  ctaCases: { id: "Lihat proyek", en: "See projects" },
  ctaCv: { id: "Unduh CV", en: "Download CV" },
  receiptTotal: { id: "Total", en: "Total" },
  receiptCount: { id: "proyek", en: "projects" },
  receiptThanks: {
    id: "Terima kasih sudah mampir",
    en: "Thank you for stopping by",
  },
  casesNote: {
    id: "Semua proyek ini hasil kerja tim. Yang saya ceritakan di sini adalah bagian saya.",
    en: "All of these are team projects. Here I describe my part.",
  },
  zoom: { id: "Perbesar gambar", en: "Enlarge picture" },
  close: { id: "Tutup", en: "Close" },
  picture: { id: "Gambar", en: "Picture" },
  previous: { id: "Gambar sebelumnya", en: "Previous picture" },
  next: { id: "Gambar berikutnya", en: "Next picture" },
  about: { id: "Tentang aplikasinya", en: "About the app" },
  problem: { id: "Kebutuhan", en: "The need" },
  role: { id: "Peran saya", en: "My role" },
  flow: { id: "Alur kerjanya", en: "How it works" },
  work: { id: "Yang saya kerjakan", en: "What I worked on" },
  challenge: { id: "Tantangan", en: "The challenge" },
  otherTitle: { id: "Proyek lain di ESB", en: "Other projects at ESB" },
  educationTitle: { id: "Pendidikan", en: "Education" },
  skillsTitle: { id: "Keahlian", en: "Skills" },
  contactTitle: { id: "Mari mengobrol.", en: "Let’s talk." },
  contactText: {
    id: "Ada peluang kerja atau ide yang ingin dibahas? Kirim saja pesan, saya senang mendengarnya.",
    en: "Have a job opportunity or an idea to discuss? Send me a message, I would be glad to hear from you.",
  },
} satisfies Record<string, Text>;

export const cases: CaseStudy[] = [
  {
    id: "dashboard",
    images: [
      "proyek/SS PLD 1.png",
      "proyek/SS PLD 2.png",
      "proyek/SS PLD 4.png",
    ],
    name: "ESB POS Lite Dashboard",
    stack: ["Angular", "PHP (Yii2)", "MySQL"],
    title: {
      id: "Pusat pengaturan dan laporan untuk aplikasi kasir POS Lite",
      en: "The control and reporting center behind the POS Lite cashier app",
    },
    about: {
      id: "POS Lite adalah aplikasi kasir untuk UMKM F&B. Lewat dashboard ini, pemilik mengatur menu, harga, promo, meja, karyawan, dan stok bahan, lalu melihat laporan penjualan dan keuangan.",
      en: "POS Lite is a cashier app for small F&B businesses. In this dashboard, owners set up menus, prices, promotions, tables, staff, and ingredient stock, then view sales and financial reports.",
    },
    problem: {
      id: "Pemilik tidak selalu ada di outlet. Mereka perlu mengubah menu atau harga dari mana saja, memastikan kasir memakai data yang sama, dan melihat hasil penjualan tanpa merekap manual.",
      en: "Owners are not always at the outlet. They need to change menus or prices from anywhere, know that cashiers use the same data, and see sales without compiling them by hand.",
    },
    role: {
      id: "Full-stack: dari struktur database dan API PHP sampai halaman Angular. Porsi terbesar saya di integrasi pesanan online, pengelolaan menu, dan paket langganan.",
      en: "Full-stack: from database structure and the PHP API to the Angular pages. Most of my work was on online order integration, menu management, and subscription plans.",
    },
    flow: [
      {
        name: { id: "Dashboard", en: "Dashboard" },
        note: {
          id: "Pemilik mengatur menu, harga, dan promo",
          en: "Owner sets menus, prices, and promotions",
        },
      },
      {
        name: { id: "API", en: "API" },
        note: {
          id: "Menyimpan dan membagikan pengaturan",
          en: "Stores and shares the settings",
        },
      },
      {
        name: { id: "Aplikasi kasir", en: "Cashier app" },
        note: {
          id: "Memakai menu itu, lalu mengirim data penjualan",
          en: "Uses that menu, then sends sales data back",
        },
      },
      {
        name: { id: "Laporan", en: "Reports" },
        note: {
          id: "Pemilik melihat hasilnya di dashboard",
          en: "Owner sees the results in the dashboard",
        },
      },
    ],
    work: [
      {
        id: "Integrasi GoFood dari awal, dan alur baru GrabFood",
        en: "GoFood integration from the start, and a new GrabFood flow",
      },
      {
        id: "Paket langganan, add-on, dan perpanjangan otomatis",
        en: "Subscription plans, add-ons, and automatic renewal",
      },
      {
        id: "Status menu habis dari kasir diteruskan ke GoFood dan GrabFood",
        en: "Sold-out status passed from the cashier to GoFood and GrabFood",
      },
      {
        id: "Pengelolaan menu: hapus banyak sekaligus, dan panduan untuk merchant baru",
        en: "Menu management: bulk delete, and guidance for new merchants",
      },
    ],
    challenge: {
      id: "Integrasi pesanan online berubah menjadi add-on langganan, padahal banyak merchant sudah memakainya. Saya menulis program yang memindahkan merchant lama ke skema baru secara bertahap, supaya jualan mereka tidak terganggu.",
      en: "Online order integration became a subscription add-on, while many merchants were already using it. I wrote the program that moves existing merchants to the new scheme step by step, so their sales are not disrupted.",
    },
  },
  {
    id: "mobile",
    images: ["proyek/PL 1.jpg", "proyek/PL 2.jpg", "proyek/PL 3.jpg"],
    name: "ESB POS Lite",
    stack: ["Flutter", "Dart", "SQLite"],
    title: {
      id: "Dari pesanan sampai struk, dalam satu aplikasi",
      en: "From order to receipt, in one app",
    },
    about: {
      id: "Aplikasi yang dipakai kasir di HP dan tablet untuk mencatat pesanan, menerima pembayaran, mencetak struk, dan membuka atau menutup shift. Transaksi disimpan di perangkat dulu, lalu dikirim ke server.",
      en: "The app cashiers use on phones and tablets to take orders, accept payments, print receipts, and open or close shifts. Sales are stored on the device first, then sent to the server.",
    },
    problem: {
      id: "Saat outlet ramai, kasir butuh aplikasi yang cepat, mudah dipakai, dan tetap bisa diandalkan tanpa internet.",
      en: "When the outlet is busy, cashiers need an app that is fast, easy to use, and dependable without internet.",
    },
    role: {
      id: "Mobile: fitur kasir, integrasi perangkat keras, perbaikan masalah production, dan unit test.",
      en: "Mobile: cashier features, hardware integration, production fixes, and unit tests.",
    },
    work: [
      {
        id: "Integrasi program loyalty pihak ketiga dan pembayaran dengan koin member",
        en: "Third-party loyalty integration and payment with member coins",
      },
      {
        id: "Deposit dan pencarian member",
        en: "Member deposits and member search",
      },
      {
        id: "Cetak stiker dan dukungan barcode scanner USB",
        en: "Sticker printing and USB barcode scanner support",
      },
      {
        id: "Struk yang bisa disesuaikan: gambar di bagian bawah dan catatan menu",
        en: "Customizable receipts: footer image and menu notes",
      },
    ],
    challenge: {
      id: "Aplikasi ini dipakai di HP dan tablet, dengan berbagai jenis printer. Tantangannya membuat fitur yang sama tetap nyaman di layar kecil dan besar, dengan hasil cetak yang konsisten.",
      en: "The app runs on phones and tablets, with many kinds of printers. The challenge is keeping the same feature comfortable on small and large screens, with consistent printouts.",
    },
  },
  {
    id: "edc",
    images: ["proyek/edc-1.svg", "proyek/edc-2.svg"],
    name: "ESB Payment Service",
    stack: ["Go (Gin)", "MySQL", "PHP (Yii2)"],
    title: {
      id: "Menghubungkan aplikasi kasir ke mesin EDC bank",
      en: "Connecting the cashier app to bank card terminals",
    },
    about: {
      id: "Layanan backend yang menghubungkan produk ESB dengan penyedia pembayaran, supaya kasir bisa menerima berbagai cara bayar dari satu aplikasi.",
      en: "The backend service that connects ESB products to payment providers, so cashiers can accept different payment methods from one app.",
    },
    problem: {
      id: "Pembayaran kartu dan QRIS di mesin EDC perlu dimulai dari aplikasi kasir, dan hasilnya kembali ke transaksi yang sama.",
      en: "Card and QRIS payments on the terminal need to start from the cashier app, with the result returned to the same sale.",
    },
    role: {
      id: "Backend: rilis pertama integrasinya, di sisi Go dan PHP. Pengembangan selanjutnya dikerjakan bersama tim.",
      en: "Backend: the first release of the integration, on the Go and PHP sides. Later development was done with the team.",
    },
    work: [
      {
        id: "Pembayaran, cek status, dan pembatalan dari aplikasi kasir",
        en: "Payment, status check, and void from the cashier app",
      },
      {
        id: "Dokumen teknis dan daftar pengujian sebelum rilis",
        en: "Technical document and test checklist before release",
      },
    ],
    challenge: {
      id: "Fitur ini menyangkut uang pelanggan, jadi ruang untuk salah sangat kecil. Saya memulainya dari dokumen teknis dan daftar pengujian, supaya tiap kondisi dibahas bersama tim sebelum kodenya ditulis.",
      en: "This feature handles customers’ money, so there is little room for error. I started with a technical document and a test checklist, so the team could discuss each condition before the code was written.",
    },
  },
  {
    id: "migration",
    images: ["proyek/migration-1.svg", "proyek/migration-2.svg"],
    name: "ESB Order API",
    stack: ["Go", "PHP (Yii2)"],
    title: {
      id: "Memindahkan API dari PHP ke Go, endpoint demi endpoint",
      en: "Moving an API from PHP to Go, one endpoint at a time",
    },
    about: {
      id: "ESB Order adalah layanan pemesanan online untuk restoran. API ini menyediakan data cabang, menu, profil pengguna, dan pembayaran untuk aplikasi pemesannya.",
      en: "ESB Order is an online ordering service for restaurants. This API provides branch data, menus, user profiles, and payments to the ordering apps.",
    },
    problem: {
      id: "API perlu pindah ke Go, sementara aplikasi yang memakainya harus tetap berjalan.",
      en: "The API had to move to Go while the apps using it kept running.",
    },
    role: {
      id: "Backend: menulis endpoint baru di Go dan penghubungnya di API lama.",
      en: "Backend: writing new Go endpoints and their hand-off in the old API.",
    },
    flow: [
      {
        name: { id: "Aplikasi", en: "App" },
        note: {
          id: "Tetap memanggil alamat lama",
          en: "Still calls the old address",
        },
      },
      {
        name: { id: "API PHP", en: "PHP API" },
        note: {
          id: "Cek konfigurasi endpoint",
          en: "Checks the endpoint config",
        },
      },
      {
        name: { id: "API Go", en: "Go API" },
        note: {
          id: "Menjawab jika sudah dipindah",
          en: "Answers if already moved",
        },
      },
      {
        name: { id: "Kode PHP lama", en: "Old PHP code" },
        note: {
          id: "Menjawab jika belum dipindah",
          en: "Answers if not moved yet",
        },
      },
    ],
    work: [
      {
        id: "Data cabang, brand, dan peta lokasi",
        en: "Branch, brand, and map data",
      },
      {
        id: "Profil dan notifikasi pengguna",
        en: "User profile and notifications",
      },
      {
        id: "Waktu reservasi dan validasi pembayaran",
        en: "Reservation times and payment validation",
      },
      { id: "Penghapusan keanggotaan", en: "Membership removal" },
    ],
    challenge: {
      id: "Memindahkan semuanya sekaligus terlalu berisiko. Dengan pola ini, tiap endpoint bisa dialihkan ke Go, atau dikembalikan ke PHP, lewat konfigurasi. Aplikasi pemanggil tetap memakai alamat yang sama.",
      en: "Moving everything at once was too risky. With this pattern, each endpoint can be switched to Go, or back to PHP, through configuration. The calling apps keep using the same address.",
    },
  },
  {
    id: "website",
    images: ["proyek/web 1.png", "proyek/web 2.png", "proyek/web 3.png"],
    name: "ESB Website",
    stack: ["Angular", "Go (Gin)", "MySQL"],
    title: {
      id: "Website perusahaan yang isinya bisa diubah tanpa developer",
      en: "A company website the team can edit without a developer",
    },
    about: {
      id: "Website resmi ESB dalam bahasa Indonesia dan Inggris, beserta CMS untuk mengelola isinya: artikel, berita, testimoni, FAQ, solusi, dan halaman per daerah.",
      en: "ESB’s official website in Indonesian and English, with a CMS to manage its content: articles, news, testimonials, FAQ, solutions, and area pages.",
    },
    problem: {
      id: "Tim konten perlu memperbarui halaman tanpa menunggu rilis kode.",
      en: "The content team needs to update pages without waiting for a code release.",
    },
    role: {
      id: "Full-stack: website, CMS, dan terutama API serta struktur databasenya.",
      en: "Full-stack: the website, the CMS, and above all the API and its database structure.",
    },
    flow: [
      {
        name: { id: "Tim konten", en: "Content team" },
        note: { id: "Menulis artikel", en: "Writes an article" },
      },
      {
        name: { id: "CMS", en: "CMS" },
        note: { id: "Dibuat dengan Angular", en: "Built with Angular" },
      },
      {
        name: { id: "API", en: "API" },
        note: { id: "Dibuat dengan Go", en: "Built with Go" },
      },
      {
        name: { id: "Website", en: "Website" },
        note: { id: "Tampil ke pengunjung", en: "Shown to visitors" },
      },
    ],
    work: [
      {
        id: "Struktur database untuk konten CMS dalam dua bahasa",
        en: "Database structure for CMS content in two languages",
      },
      {
        id: "Halaman solusi bertingkat: fitur, poin, gambar, dan artikel terkait",
        en: "Layered solution pages: features, points, images, and related articles",
      },
      {
        id: "Halaman khusus per daerah, dari database sampai API",
        en: "Area-specific pages, from database to API",
      },
    ],
    challenge: {
      id: "Halaman solusi punya isi bertingkat: fitur, poin, gambar, dan artikel terkait, dalam dua bahasa. Tantangannya menyusun data itu supaya tim konten mudah mengisinya dan hasilnya tetap rapi di website.",
      en: "Solution pages have layered content: features, points, images, and related articles, in two languages. The challenge is structuring that data so the content team can fill it in easily and the website still looks tidy.",
    },
    link: {
      url: "https://www.esb.id",
      label: { id: "Buka esb.id", en: "Open esb.id" },
    },
  },
];

export const others: { name: Text; text: Text }[] = [
  {
    name: { id: "Pengadaan barang", en: "Procurement" },
    text: {
      id: "Purchase order, penerimaan barang, dan quotation yang terhubung ke ERP.",
      en: "Purchase orders, goods receipts, and quotations connected to the ERP.",
    },
  },
  {
    name: { id: "Agen komisi", en: "Commission agents" },
    text: {
      id: "Halaman Angular untuk mengelola data agen dan komisinya.",
      en: "Angular pages for managing agents and their commission.",
    },
  },
  {
    name: { id: "CRM internal", en: "Internal CRM" },
    text: {
      id: "Kontrak, invoice, dan pencairan dana.",
      en: "Contracts, invoices, and disbursement.",
    },
  },
  {
    name: { id: "Ticketing support", en: "Support ticketing" },
    text: {
      id: "Tiket, jadwal kunjungan, dan laporan tim support.",
      en: "Tickets, visit schedules, and support team reports.",
    },
  },
  {
    name: { id: "Portal pembayaran", en: "Payment portal" },
    text: {
      id: "Pelanggan melihat dan membayar tagihan.",
      en: "Customers view and pay their bills.",
    },
  },
  {
    name: { id: "Aplikasi tim sales", en: "Sales team app" },
    text: {
      id: "Aplikasi Flutter untuk lead dan kunjungan.",
      en: "A Flutter app for leads and visits.",
    },
  },
];

export const experience: {
  company: string;
  job: string;
  period: Text;
  points: Text[];
}[] = [
  {
    company: "PT. Esensi Solusi Buana (ESB)",
    job: "Software Engineer",
    period: { id: "Jan 2021 – sekarang", en: "Jan 2021 – present" },
    points: [
      {
        id: "Sejak 2024: POS Lite dan dashboardnya, API pemesanan online, layanan pembayaran, pengadaan barang, dan website perusahaan.",
        en: "Since 2024: POS Lite and its dashboard, online ordering API, payment service, procurement, and the company website.",
      },
      {
        id: "2021–2024: sistem internal untuk CRM, ticketing, portal pembayaran, dan aplikasi tim sales.",
        en: "2021–2024: internal systems for CRM, ticketing, the payment portal, and the sales team app.",
      },
      {
        id: "Rutin menelusuri masalah production sampai ke penyebabnya, lalu menulis test supaya tidak terulang.",
        en: "Regularly trace production issues to their cause, then write tests so they do not return.",
      },
    ],
  },
  {
    company: "PT. Karya Digital",
    job: "Senior Programmer",
    period: { id: "Agu 2020 – Des 2020", en: "Aug 2020 – Dec 2020" },
    points: [
      {
        id: "Pengembangan fitur dan pemeliharaan perangkat lunak.",
        en: "Feature development and software maintenance.",
      },
    ],
  },
  {
    company: "PT. Karya Digital",
    job: "Junior Programmer",
    period: { id: "Agu 2018 – Jul 2020", en: "Aug 2018 – Jul 2020" },
    points: [
      {
        id: "Perbaikan bug dan dukungan teknis.",
        en: "Bug fixing and technical support.",
      },
    ],
  },
];

export const education: { school: string; degree: Text; period: string }[] = [
  {
    school: "Institut Teknologi Indonesia",
    degree: {
      id: "S1 Teknik Informatika",
      en: "Bachelor Degree, Informatics Engineering",
    },
    period: "2013 – 2017",
  },
];

export const skills: { name: Text; items: string[] }[] = [
  {
    name: { id: "Mobile", en: "Mobile" },
    items: ["Flutter", "Dart", "RxDart", "SQLite"],
  },
  {
    name: { id: "Web", en: "Web" },
    items: ["Angular", "TypeScript", "RxJS", "Vue", "jQuery", "HTML", "CSS"],
  },
  {
    name: { id: "Backend", en: "Backend" },
    items: ["Go (Gin)", "PHP (Yii2)", "REST API"],
  },
  { name: { id: "Data", en: "Data" }, items: ["MySQL", "SQL Server"] },
  {
    name: { id: "Kualitas", en: "Quality" },
    items: ["Unit test", "GitLab CI"],
  },
];
