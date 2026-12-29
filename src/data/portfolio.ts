export interface Work {
  /** Address of the detail page: /work/<slug> */
  slug: string;
  name: string;
  /** One sentence: what it is. */
  text: string;
  /** Why it was made. */
  problem: string;
  /** How it was built, and why that way. */
  solution: string;
  /** What Fauzan did on it. The first item is also shown on the home page. */
  did: string[];
  role: string;
  stack: string[];
  /** Files in public/images/projects; the first is the cover. */
  images: string[];
  portrait?: boolean;
  links: [label: string, url: string][];
}

export const work: Work[] = [
  {
    slug: "super-sport",
    name: "Super Sport",
    text: "Website booking lapangan badminton, dari cari arena sampai bayar.",
    problem: "Tim saya ditantang membangun aplikasi booking lapangan badminton dalam program Project-Based Learning, lengkap dari perencanaan sampai bisa dipakai.",
    solution: "Tampilannya dibuat dengan HTML dan Tailwind CSS supaya ringan dibuka. Logikanya dipisah dari tampilan dengan pola Model-View-Presenter, jadi satu bagian bisa diubah tanpa merusak yang lain.",
    did: [
      "Memimpin tim dengan Scrum: menyusun sprint, membagi tugas, dan menjaga target selesai.",
      "Merancang seluruh alur dan tampilan di Figma, dari sketsa sampai prototipe.",
      "Membangun tampilan yang mengikuti ukuran layar dengan Tailwind CSS.",
    ],
    role: "Manajer proyek, desainer UI/UX, dan frontend developer",
    stack: ["HTML", "Tailwind CSS", "Figma"],
    images: ["sport-3.png", "sport-1.png", "sport-2.png"],
    links: [
      ["Buka websitenya", "https://super-sport-app-badminton.vercel.app/index.html"],
      ["Lihat kodenya", "https://github.com/fznhakiim/Project-2-Super-Sport-Responsive.git"],
    ],
  },
  {
    slug: "delisa",
    name: "DELISA",
    text: "Sistem skrining dini pre-eklampsia bersama Dinas Kesehatan Kota Depok.",
    problem: "Dinas Kesehatan Kota Depok butuh sistem berbasis web untuk mendeteksi risiko pre-eklampsia pada ibu hamil lebih awal.",
    solution: "Backend-nya memakai Laravel karena login dan hak akses tiap peran tenaga kesehatan sudah kuat sejak awal, dan REST API-nya mudah disambungkan ke sistem lain.",
    did: [
      "Mengumpulkan kebutuhan langsung bersama Product Owner dan perwakilan dinas.",
      "Menulis dokumentasi lengkap: SRS, SDD, rencana proyek, buku panduan, dan rencana pengujian.",
      "Menjaga semua diagram dan dokumen tetap cocok satu sama lain di setiap revisi.",
      "Menjalankan uji penerimaan (UAT) bersama calon pengguna.",
    ],
    role: "Manajer proyek dan penulis dokumentasi teknis",
    stack: ["Laravel", "REST API"],
    images: ["delisa-1.png", "delisa-2.png", "delisa-3.png"],
    links: [],
  },
  {
    slug: "sign-buddy",
    name: "Sign Buddy",
    text: "Belajar bahasa isyarat Indonesia dengan kamera yang mengenali gerakan tangan.",
    problem: "Belajar Bisindo sendirian susah, karena nggak ada yang memberi tahu apakah gerakan tangan kita sudah benar.",
    solution: "Kamera menangkap titik-titik tangan dengan MediaPipe, lalu model TensorFlow mengenali isyaratnya saat itu juga. Tampilannya memakai Next.js.",
    did: [
      "Membangun dan melatih model yang mengenali gerakan tangan.",
      "Menyambungkan kamera ke latihan, jadi pengguna langsung tahu gerakannya benar atau belum.",
      "Membuat API yang mengirim hasil pengenalan ke aplikasi.",
    ],
    role: "Developer",
    stack: ["Next.js", "Python", "MediaPipe", "TensorFlow"],
    images: ["signbuddy-1.jpeg", "signbuddy-2.jpeg", "signbuddy-3.jpeg"],
    links: [],
  },
  {
    slug: "healthygym",
    name: "HealthyGym",
    text: "Sistem pendukung keputusan yang mengurutkan makanan sehat dari beberapa kriteria.",
    problem: "Memilih makanan sehat itu membandingkan banyak angka sekaligus. Sistem ini yang menghitung, pengguna tinggal lihat urutannya.",
    solution: "Perhitungannya jalan di FastAPI supaya cepat, dan hasilnya tampil di dashboard Vue.js yang langsung berubah saat datanya berubah.",
    did: [
      "Merancang dan menulis algoritma penilaian multi-kriteria di backend.",
      "Membuat dashboard Vue.js untuk laporan dan grafik nutrisi.",
      "Menyusun struktur database MySQL dan query-nya.",
    ],
    role: "Full-stack developer",
    stack: ["FastAPI", "Vue.js", "MySQL"],
    images: ["spk-gym-1.jpg", "spk-gym-2.jpg"],
    links: [["Lihat kodenya", "https://github.com/gojo1180/SPK_Projeck.git"]],
  },
  {
    slug: "tereliye-book-store",
    name: "TereLiye Book Store",
    text: "Toko buku online dengan keranjang, checkout, dan status pembayaran.",
    problem: "Simulasi toko buku yang harus terasa seperti toko sungguhan, dari pilih buku sampai status pembayarannya berubah.",
    solution: "Dibangun dengan Java JSP dan pola MVC, jadi data, logika transaksi, dan tampilan punya tempat masing-masing.",
    did: [
      "Membangun seluruh alur transaksi: keranjang, checkout, dan status pembayaran.",
      "Mengatur sesi belanja di server supaya checkout berurutan dan aman.",
      "Menyusun query stok buku di MySQL.",
    ],
    role: "Full-stack developer",
    stack: ["Java JSP", "MVC", "MySQL"],
    images: ["tereliye-3.png", "tereliye-2.png", "tereliye-1.png"],
    links: [["Lihat kodenya", "https://github.com/MawanRequiem/DynamicBookstore-JSP.git"]],
  },
  {
    slug: "super-sport-mobile",
    name: "Super Sport Mobile",
    text: "Desain versi mobile Super Sport: pilih jadwal, cek pesanan, lalu bayar.",
    problem: "Booking lapangan sering dilakukan sambil jalan, jadi alurnya harus enak dipakai dengan satu tangan.",
    solution: "Prototipenya dibuat di Figma dengan komponen yang bisa dipakai ulang, dan tombol penting ditaruh di area yang gampang dijangkau jempol.",
    did: [
      "Menyusun alur pengguna, sketsa, dan prototipe interaktif.",
      "Memastikan area sentuh lebih besar dari 48 piksel.",
      "Menyiapkan grid dan komponen supaya mudah diteruskan ke developer.",
    ],
    role: "Desainer UI/UX",
    stack: ["Figma"],
    images: ["sportmobile-2.jpg", "sportmobile-3.jpg", "sportmobile-1.jpg"],
    portrait: true,
    links: [[
      "Coba prototipenya",
      "https://www.figma.com/proto/6oXStVYNKvCpTf4K9phnPo/PROJECT-1-HCI?node-id=150-666&p=f&t=hQQS3jNeTnPRHgRA-1&scaling=scale-down&content-scaling=fixed&page-id=150%3A357&starting-point-node-id=302%3A1016",
    ]],
  },
];

export const email = "zanziah@gmail.com";

export const toolkit = [
  { title: "Frontend", items: ["React", "Next.js", "JavaScript", "Tailwind CSS", "Vue.js", "HTML5"] },
  { title: "Backend", items: ["Python", "FastAPI", "Laravel", "Firebase", "MySQL", "Postman"] },
  { title: "Desain dan proyek", items: ["Figma", "Prototipe", "Scrum", "Dokumentasi teknis", "UAT"] },
];

export const socials = [
  { name: "GitHub", url: "https://github.com/fznhakiim" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/fauzan-hakiim-594922365" },
  { name: "Instagram", url: "https://instagram.com/fznhakiim" },
];

export const pages = [
  { name: "Home", href: "/" },
  { name: "Work", href: "/work" },
  { name: "About", href: "/about" },
];
