# Portofolio Pribadi Nafal Mumtaz Fuadi

Selamat datang di repositori portofolio pribadi saya! Ini adalah aplikasi web modern dan interaktif yang dibangun untuk menampilkan proyek, keahlian, dan pengalaman saya sebagai seorang profesional IT. Proyek ini dibuat dengan Next.js, Tailwind CSS, dan diintegrasikan dengan fitur-fitur AI canggih menggunakan Google Genkit.

## ✨ Fitur Utama

- **Desain Modern & Responsif**: Dibangun dengan ShadCN/UI dan Tailwind CSS untuk tampilan yang bersih dan berfungsi baik di semua perangkat.
- **AI Portfolio Review**: Pengunjung dapat memasukkan detail portofolio mereka dan mendapatkan umpan balik instan yang dihasilkan oleh AI.
- **AI Project Explainer**: Menganalisis repositori GitHub publik dan secara otomatis menghasilkan judul, deskripsi, gambar, dan ringkasan audio.
- **Blog Terintegrasi**: Bagian blog untuk berbagi artikel dan pemikiran tentang teknologi, ditenagai oleh file Markdown.
- **Halaman CV Siap Cetak**: Halaman CV terpisah yang dioptimalkan untuk dicetak atau disimpan sebagai PDF.
- **Formulir Kontak**: Formulir kontak fungsional yang terintegrasi dengan Resend untuk pengiriman email.
- **Mode Terang & Gelap**: Pilihan tema untuk kenyamanan visual pengguna.

## 🚀 Tumpukan Teknologi

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Bahasa**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [ShadCN/UI](https://ui.shadcn.com/)
- **Kecerdasan Buatan (AI)**: [Google Genkit](https://firebase.google.com/docs/genkit) (menggunakan model Gemini)
- **Pengiriman Email**: [Resend](https://resend.com/)
- **Deployment**: Firebase App Hosting

## 🛠️ Menjalankan Proyek Secara Lokal

Untuk menjalankan proyek ini di lingkungan pengembangan lokal Anda, ikuti langkah-langkah berikut:

1.  **Clone Repositori**
    ```bash
    git clone https://github.com/nafal2002/personal-portfolio.git
    cd personal-portfolio
    ```

2.  **Instal Dependensi**
    ```bash
    npm install
    ```

3.  **Konfigurasi Variabel Lingkungan**
    Buat file `.env` di root proyek dan tambahkan variabel berikut. Anda perlu mendapatkan kunci API dari layanan masing-masing.

    ```env
    # Diperlukan untuk Google Genkit (Gemini API)
    GEMINI_API_KEY=AIzaSy...

    # Diperlukan untuk formulir kontak
    RESEND_API_KEY=re_...
    ```

4.  **Jalankan Server Pengembangan**
    ```bash
    npm run dev
    ```

    Aplikasi akan berjalan di `http://localhost:9002`.

---

Terima kasih telah mengunjungi repositori saya! Jangan ragu untuk menjelajahi kode atau menghubungi saya.
