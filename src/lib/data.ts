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
    title: "Sistem Manajemen Inventaris",
    description: "Aplikasi web untuk melacak dan mengelola inventaris barang untuk usaha kecil dan menengah. Dibangun dengan stack MERN.",
    image: "https://i.ibb.co/3k5g2fW/inventory-management.png",
    hint: "inventory management",
    tags: ["React", "Node.js", "MongoDB", "Manajemen"],
    liveUrl: "https://github.com/nafal2002",
    githubUrl: "https://github.com/nafal2002/inventory-management-system",
  },
  {
    title: "Aplikasi E-commerce",
    description: "Platform e-commerce dengan fitur lengkap, termasuk keranjang belanja, gateway pembayaran, dan dasbor admin.",
    image: "https://i.ibb.co/qNb1BqY/ecommerce-app.png",
    hint: "online store",
    tags: ["Next.js", "Tailwind CSS", "Stripe", "E-commerce"],
    liveUrl: "https://github.com/nafal2002",
    githubUrl: "https://github.com/nafal2002/ecommerce-app",
  },
  {
    title: "Website Portofolio Pribadi",
    description: "Portofolio interaktif untuk menampilkan proyek, keahlian, dan pengalaman. Terintegrasi dengan AI untuk review.",
    image: "https://i.ibb.co/L5hB1fP/personal-portfolio.png",
    hint: "developer portfolio",
    tags: ["Next.js", "GenAI", "TypeScript", "Portfolio"],
    liveUrl: "https://github.com/nafal2002",
    githubUrl: "https://github.com/nafal2002/personal-portfolio",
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
  }
];

export const testimonials = [
  {
    name: "Dr. Budi Santoso",
    title: "Dosen Pembimbing Akademik",
    quote: "Nafal adalah mahasiswa yang sangat berdedikasi dan cepat belajar. Kemampuan analisis dan pemecahan masalahnya sangat baik, ia memiliki potensi besar di industri teknologi.",
    avatar: "https://placehold.co/100x100.png",
    hint: "male professor",
  },
  {
    name: "Siti Rahayu",
    title: "Project Manager, Tech Corp",
    quote: "Selama magang, Nafal menunjukkan inisiatif yang tinggi dan mampu beradaptasi dengan cepat. Kontribusinya pada proyek sangat berarti dan kualitas kerjanya melampaui ekspektasi.",
    avatar: "https://placehold.co/100x100.png",
    hint: "female manager",
  }
];

export const blogPosts = [
    {
        slug: "memahami-peran-genai-dalam-pengembangan-web-modern",
        title: "Memahami Peran GenAI dalam Pengembangan Web Modern",
        description: "Sebuah pengantar tentang bagaimana kecerdasan buatan generatif mengubah cara kita membangun aplikasi web.",
        image: "https://placehold.co/600x400.png",
        hint: "ai web",
        date: "15 Juli 2024",
        content: `
## Pendahuluan

Kecerdasan Buatan Generatif, atau GenAI, telah menjadi kekuatan transformatif dalam berbagai industri, dan pengembangan web bukanlah pengecualian. Dari pembuatan kode hingga desain antarmuka, GenAI membuka kemungkinan baru yang sebelumnya hanya ada dalam fiksi ilmiah.

## Apa itu GenAI?

GenAI adalah cabang dari kecerdasan buatan yang berfokus pada pembuatan konten baru, seperti teks, gambar, musik, dan kode. Model seperti GPT (Generative Pre-trained Transformer) dilatih pada kumpulan data yang sangat besar untuk "mempelajari" pola dan struktur, yang memungkinkan mereka menghasilkan output yang koheren dan relevan secara kontekstual.

## GenAI dalam Pengembangan Frontend

Di sisi frontend, GenAI dapat digunakan untuk:

- **Pembuatan Komponen**: Secara otomatis menghasilkan komponen UI berdasarkan deskripsi teks atau sketsa desain.
- **Desain Responsif**: Menyesuaikan tata letak secara cerdas untuk berbagai ukuran layar.
- **Personalisasi Konten**: Menampilkan konten yang berbeda kepada pengguna berdasarkan perilaku dan preferensi mereka.

## GenAI dalam Pengembangan Backend

Di backend, GenAI dapat membantu dalam:

- **Penulisan Kode Otomatis**: Menghasilkan boilerplate code, fungsi, atau bahkan seluruh layanan API.
- **Optimisasi Query Database**: Menganalisis dan menyarankan cara yang lebih efisien untuk mengambil data.
- **Deteksi Anomali**: Memantau log server untuk mendeteksi perilaku yang tidak biasa atau ancaman keamanan.

## Kesimpulan

GenAI bukan lagi sekadar konsep masa depan; ia adalah alat yang kuat yang tersedia bagi pengembang saat ini. Dengan memanfaatkannya secara efektif, kita dapat mempercepat proses pengembangan, meningkatkan kualitas kode, dan menciptakan pengalaman pengguna yang lebih kaya dan lebih personal.
        `
    },
    {
        slug: "panduan-memulai-proyek-iot-dengan-raspberry-pi",
        title: "Panduan Memulai Proyek IOT dengan Raspberry Pi",
        description: "Langkah-langkah praktis untuk membangun proyek Internet of Things pertama Anda menggunakan Raspberry Pi dan Python.",
        image: "https://placehold.co/600x400.png",
        hint: "iot raspberrypi",
        date: "28 Juni 2024",
        content: `
## Pendahuluan

Internet of Things (IoT) adalah tentang menghubungkan perangkat sehari-hari ke internet, memungkinkan mereka untuk mengirim dan menerima data. Raspberry Pi, dengan ukurannya yang kecil dan harganya yang terjangkau, adalah platform yang sempurna untuk memulai petualangan IoT Anda.

## Apa yang Anda Butuhkan?

- Raspberry Pi (Model 3 atau 4 direkomendasikan)
- Kartu MicroSD (minimal 8GB)
- Catu Daya USB-C
- Sensor (misalnya, sensor suhu DHT11)
- Breadboard dan kabel jumper

## Langkah 1: Menyiapkan Raspberry Pi

Instal Raspberry Pi OS ke kartu MicroSD Anda menggunakan Raspberry Pi Imager. Setelah terpasang, masukkan kartu ke Raspberry Pi, hubungkan ke monitor dan keyboard, dan ikuti petunjuk penyiapan awal.

## Langkah 2: Menghubungkan Sensor

Hubungkan sensor suhu DHT11 ke pin GPIO Raspberry Pi menggunakan breadboard. Biasanya, Anda akan menghubungkan pin VCC ke 3.3V, GND ke Ground, dan Data ke salah satu pin GPIO (misalnya, GPIO 4).

## Langkah 3: Membaca Data Sensor dengan Python

Instal pustaka yang diperlukan:
\`\`\`bash
pip install Adafruit_DHT
\`\`\`

Buat skrip Python untuk membaca data dari sensor:
\`\`\`python
import Adafruit_DHT
import time

sensor = Adafruit_DHT.DHT11
pin = 4

while True:
    humidity, temperature = Adafruit_DHT.read_retry(sensor, pin)
    if humidity is not None and temperature is not None:
        print(f'Suhu={temperature:.1f}°C Kelembaban={humidity:.1f}%')
    else:
        print('Gagal membaca data dari sensor')
    time.sleep(2)
\`\`\`

## Langkah 4: Mengirim Data ke Cloud

Selanjutnya, Anda dapat mengirim data ini ke platform IoT seperti Firebase, AWS IoT, atau Thingspeak untuk visualisasi dan analisis lebih lanjut.

Selamat! Anda telah membuat proyek IoT pertama Anda.
        `
    }
];
