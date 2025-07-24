import { Briefcase, Code, Database, Github, Linkedin, Mail, School, Server } from "lucide-react";

export const navLinks = [
    { name: 'Keahlian', href: '#skills' },
    { name: 'Proyek', href: '#projects' },
    { name: 'Pengalaman', href: '#experience' },
    { name: 'Blog', href: '#blog' },
    { name: 'Kontak', href: '#contact' },
];

export const socialLinks = [
  { name: 'GitHub', icon: Github, url: 'https://github.com/nafal2002' },
  { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com' },
  { name: 'Email', icon: Mail, url: 'mailto:nafalmumtaz93@gmail.com' },
];

export const skills = {
  frontend: ["React", "Next.js", "Tailwind CSS", "TypeScript", "HTML5", "CSS3"],
  backend: ["Node.js", "Express.js", "Python", "Django", "PHP"],
  database: ["MySQL", "PostgreSQL", "MongoDB", "Firebase"],
  others: ["Docker", "Git", "CI/CD", "REST API", "Linux", "IOT"]
}

export const projects = [
  {
    slug: "sistem-manajemen-inventaris",
    title: "Sistem Manajemen Inventaris",
    description: "Aplikasi web untuk melacak dan mengelola inventaris barang untuk usaha kecil dan menengah. Dibangun dengan stack MERN.",
    image: "https://i.ibb.co/3k5g2fW/inventory-management.png",
    hint: "inventory management",
    tags: ["React", "Node.js", "MongoDB", "Manajemen"],
    liveUrl: "https://github.com/nafal2002",
    githubUrl: "https://github.com/nafal2002/inventory-management-system",
    content: `
      <h2>Tujuan Proyek</h2>
      <p>Tujuan utama dari proyek ini adalah untuk menyediakan solusi digital yang efisien bagi usaha kecil dan menengah (UKM) untuk mengelola stok barang mereka. Banyak UKM masih menggunakan metode manual seperti spreadsheet, yang rentan terhadap kesalahan dan tidak efisien. Aplikasi ini dirancang untuk mengatasi masalah tersebut dengan menyediakan antarmuka yang ramah pengguna dan fitur yang kuat.</p>
      
      <h2>Fitur Utama</h2>
      <ul>
        <li><strong>Dasbor Analitik:</strong> Menampilkan ringkasan data inventaris, seperti barang yang paling banyak terjual, barang yang akan habis, dan total nilai inventaris.</li>
        <li><strong>Manajemen Produk:</strong> Fungsionalitas CRUD (Create, Read, Update, Delete) penuh untuk produk, termasuk detail seperti SKU, pemasok, harga beli, dan harga jual.</li>
        <li><strong>Pelacakan Stok:</strong> Pembaruan stok secara real-time saat terjadi penjualan atau penambahan barang.</li>
        <li><strong>Laporan:</strong> Kemampuan untuk menghasilkan laporan penjualan, laporan stok, dan laporan keuntungan.</li>
        <li><strong>Manajemen Pengguna:</strong> Sistem otentikasi dan otorisasi dengan peran pengguna yang berbeda (misalnya, admin dan staf).</li>
      </ul>

      <h2>Teknologi yang Digunakan</h2>
      <p>Proyek ini dibangun menggunakan stack MERN, sebuah pilihan populer untuk aplikasi web modern:</p>
      <ul>
        <li><strong>MongoDB:</strong> Sebagai database NoSQL untuk fleksibilitas skema data.</li>
        <li><strong>Express.js:</strong> Sebagai kerangka kerja backend di atas Node.js untuk membangun API RESTful.</li>
        <li><strong>React:</strong> Sebagai pustaka frontend untuk membangun antarmuka pengguna yang interaktif dan dinamis.</li>
        <li><strong>Node.js:</strong> Sebagai lingkungan runtime JavaScript di sisi server.</li>
      </ul>

      <h2>Tantangan dan Pembelajaran</h2>
      <p>Salah satu tantangan utama adalah merancang skema database yang efisien untuk menangani hubungan antar produk, penjualan, dan pemasok. Selain itu, mengimplementasikan pembaruan stok secara real-time dengan cara yang andal juga merupakan pelajaran berharga. Proyek ini secara signifikan meningkatkan pemahaman saya tentang arsitektur full-stack dan siklus hidup pengembangan perangkat lunak.</p>
    `
  },
  {
    slug: "aplikasi-e-commerce",
    title: "Aplikasi E-commerce",
    description: "Platform e-commerce dengan fitur lengkap, termasuk keranjang belanja, gateway pembayaran, dan dasbor admin.",
    image: "https://i.ibb.co/qNb1BqY/ecommerce-app.png",
    hint: "online store",
    tags: ["Next.js", "Tailwind CSS", "Stripe", "E-commerce"],
    liveUrl: "https://github.com/nafal2002",
    githubUrl: "https://github.com/nafal2002/ecommerce-app",
    content: `
      <h2>Latar Belakang Proyek</h2>
      <p>Proyek ini adalah upaya untuk membangun platform e-commerce yang modern, cepat, dan kaya fitur dari awal. Tujuannya adalah untuk memahami seluk-beluk arsitektur e-commerce, mulai dari tampilan produk hingga proses checkout yang aman.</p>
      
      <h2>Fitur Utama</h2>
      <ul>
        <li><strong>Penjelajahan Produk:</strong> Pengguna dapat mencari, memfilter, dan mengurutkan produk berdasarkan kategori, harga, dan popularitas.</li>
        <li><strong>Halaman Detail Produk:</strong> Tampilan galeri gambar produk, deskripsi, ulasan pengguna, dan produk terkait.</li>
        <li><strong>Keranjang Belanja:</strong> Fungsionalitas keranjang belanja yang persisten menggunakan state management di sisi klien.</li>
        <li><strong>Integrasi Pembayaran:</strong> Proses checkout yang aman diintegrasikan dengan Stripe untuk memproses pembayaran kartu kredit.</li>
        <li><strong>Dasbor Admin:</strong> Antarmuka terpisah bagi admin untuk mengelola produk, pesanan, pelanggan, dan melihat analitik penjualan.</li>
        <li><strong>Otentikasi Pengguna:</strong> Pengguna dapat mendaftar, masuk, dan mengelola profil serta riwayat pesanan mereka.</li>
      </ul>

      <h2>Pilihan Teknologi</h2>
      <p>Stack teknologi dipilih untuk memaksimalkan kinerja dan pengalaman pengembang:</p>
      <ul>
        <li><strong>Next.js:</strong> Digunakan untuk Server-Side Rendering (SSR) dan Static Site Generation (SSG), yang menghasilkan waktu muat halaman yang sangat cepat dan baik untuk SEO.</li>
        <li><strong>Tailwind CSS:</strong> Untuk styling yang cepat dan konsisten dengan pendekatan utility-first.</li>
        <li><strong>Stripe API:</strong> Sebagai gateway pembayaran pilihan karena dokumentasinya yang lengkap dan kemudahan integrasinya.</li>
        <li><strong>NextAuth.js:</strong> Untuk menangani otentikasi pengguna dengan mudah.</li>
      </ul>

      <h2>Tantangan dan Pembelajaran</h2>
      <p>Tantangan terbesar adalah mengelola state global aplikasi, terutama untuk keranjang belanja dan status otentikasi pengguna. Mengintegrasikan Stripe dengan aman di sisi server untuk membuat 'payment intents' adalah kurva belajar yang curam namun sangat bermanfaat. Proyek ini memberikan wawasan mendalam tentang pengembangan aplikasi e-commerce full-stack dan pentingnya keamanan dalam transaksi online.</p>
    `
  },
  {
    slug: "website-portofolio-pribadi",
    title: "Website Portofolio Pribadi",
    description: "Portofolio interaktif untuk menampilkan proyek, keahlian, dan pengalaman. Terintegrasi dengan AI untuk review.",
    image: "https://i.ibb.co/L5hB1fP/personal-portfolio.png",
    hint: "developer portfolio",
    tags: ["Next.js", "GenAI", "TypeScript", "Portfolio"],
    liveUrl: "https://github.com/nafal2002",
    githubUrl: "https://github.com/nafal2002/personal-portfolio",
    content: `
      <h2>Konsep Proyek</h2>
      <p>Ini adalah proyek yang sedang Anda lihat sekarang! Tujuannya bukan hanya untuk menjadi CV online statis, tetapi sebuah showcase dinamis dari kemampuan pengembangan saya. Saya ingin membangun sesuatu yang lebih dari sekadar daftar proyek, yaitu sebuah platform yang interaktif dan menunjukkan keahlian saya secara praktis.</p>
      
      <h2>Fitur Unggulan</h2>
      <ul>
        <li><strong>Desain Modern & Responsif:</strong> Dibangun dengan Tailwind CSS dan ShadCN/UI untuk tampilan yang bersih, modern, dan berfungsi dengan baik di semua perangkat.</li>
        <li><strong>Mode Terang & Gelap:</strong> Memberikan pilihan kepada pengguna untuk beralih antara tema terang dan gelap untuk kenyamanan visual.</li>
        <li><strong>AI Portfolio Review:</strong> Fitur inovatif di mana pengunjung dapat memasukkan deskripsi portofolio mereka dan mendapatkan umpan balik instan yang dihasilkan oleh model AI (menggunakan Genkit dan Google Gemini).</li>
        <li><strong>Animasi Halus:</strong> Penggunaan transisi dan animasi halus untuk meningkatkan pengalaman pengguna.</li>
        <li><strong>Struktur Kode yang Bersih:</strong> Ditulis dengan TypeScript untuk keamanan tipe dan mengikuti praktik terbaik Next.js App Router.</li>
      </ul>

      <h2>Teknologi Inti</h2>
      <ul>
        <li><strong>Next.js (App Router):</strong> Memanfaatkan fitur-fitur terbaru React, seperti Server Components, untuk kinerja optimal.</li>
        <li><strong>TypeScript:</strong> Untuk memastikan kode yang kuat dan mudah dipelihara.</li>
        <li><strong>Genkit (Google AI):</strong> Kerangka kerja AI yang digunakan untuk mengintegrasikan kemampuan generatif dari model Gemini.</li>
        <li><strong>ShadCN/UI & Tailwind CSS:</strong> Untuk membangun sistem desain yang dapat digunakan kembali dan efisien.</li>
        <li><strong>Resend:</strong> Untuk menangani pengiriman email dari formulir kontak.</li>
      </ul>

      <h2>Tantangan dan Pembelajaran</h2>
      <p>Mengintegrasikan Genkit untuk fitur AI review adalah bagian yang paling menantang sekaligus paling menarik. Ini melibatkan pemahaman tentang cara membuat prompt yang efektif, mendefinisikan skema output, dan menanganinya di sisi server. Proyek ini adalah bukti nyata dari kemampuan saya untuk mempelajari dan menerapkan teknologi baru dengan cepat untuk menciptakan fitur yang fungsional dan inovatif.</p>
    `
  }
];

export const experiences = [
  {
    icon: Briefcase,
    title: "Software Engineer Intern",
    company: "Tech Corp",
    date: "Jun 2023 - Ags 2023",
    description: "Mengembangkan dan memelihara fitur untuk aplikasi web utama menggunakan React dan Node.js. Berkolaborasi dengan tim produk untuk memberikan solusi teknis.",
  },
  {
    icon: School,
    title: "Sarjana Teknik Informatika",
    company: "Universitas Pelita Bangsa",
    date: "2021 - 2025",
    description: "Fokus pada pengembangan perangkat lunak, kecerdasan buatan, dan struktur data. Aktif dalam himpunan mahasiswa dan beberapa proyek akademik.",
  },
  {
    icon: School,
    title: "SMK Negeri 1 Cikarang Utara",
    company: "Teknik Komputer dan Jaringan",
    date: "2018 - 2021",
    description: "Lulus dengan fokus pada dasar-dasar jaringan komputer, perakitan perangkat keras, dan administrasi sistem.",
  },
  {
    icon: School,
    title: "MTs Al-Mujahidin",
    company: "Pendidikan Dasar Menengah",
    date: "2015 - 2018",
    description: "Menyelesaikan pendidikan tingkat menengah pertama.",
  },
  {
    icon: School,
    title: "SDN Karang Asih 12",
    company: "Pendidikan Dasar",
    date: "2009 - 2015",
    description: "Menyelesaikan pendidikan tingkat dasar.",
  }
];

export const testimonials = [
  {
    name: "Dr. Ir. Ananto Tri Sasongko, M.Sc.",
    title: "Dosen Pembimbing I",
    quote: "Nafal menunjukkan ketekunan dan kemandirian yang luar biasa selama proses bimbingan. Ia proaktif dalam mencari solusi dan selalu terbuka terhadap masukan.",
    avatar: "https://placehold.co/100x100.png",
    hint: "male professor",
  },
  {
    name: "Annisa Maulana Majid, S.Kom., M.Kom",
    title: "Dosen Pembimbing II",
    quote: "Kemampuan teknis Nafal sangat mumpuni. Ia berhasil menerapkan konsep-konsep kompleks ke dalam proyeknya dengan sangat baik dan rapi.",
    avatar: "https://placehold.co/100x100.png",
    hint: "female professor",
  },
  {
    name: "Arif Susilo, S.Kom., M.Kom.",
    title: "Dosen Penguji I",
    quote: "Presentasi Nafal saat sidang sangat jelas dan terstruktur. Ia mampu menjawab pertanyaan-pertanyaan penguji dengan percaya diri dan menunjukkan pemahaman mendalam tentang proyeknya.",
    avatar: "https://placehold.co/100x100.png",
    hint: "male professor",
  },
  {
    name: "Muhammad Najamuddin Dwi Miharja, S.Kom., M.Kom.",
    title: "Dosen Penguji II",
    quote: "Proyek yang dikerjakan Nafal sangat relevan dengan kebutuhan industri saat ini. Metodologi penelitian dan implementasi teknisnya sangat baik.",
    avatar: "https://placehold.co/100x100.png",
    hint: "male professor",
  }
];
