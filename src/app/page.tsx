import { FileText, Github, Linkedin, Briefcase, Mail, ArrowRight, Bot, Code, Link as LinkIcon, Server, Database, Send, Quote, School, Calendar, User, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import Link from 'next/link';
import { AiReviewForm } from '@/components/ai-review-form';
import { ContactForm } from '@/components/contact-form';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { ThemeToggle } from '@/components/theme-toggle';
import { BackToTopButton } from '@/components/back-to-top-button';

const navLinks = [
    { name: 'Keahlian', href: '#skills' },
    { name: 'Proyek', href: '#projects' },
    { name: 'Pengalaman', href: '#experience' },
    { name: 'Blog', href: '#blog' },
    { name: 'Kontak', href: '#contact' },
];

const socialLinks = [
  { name: 'GitHub', icon: Github, url: 'https://github.com/nafal2002' },
  { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com' },
  { name: 'Email', icon: Mail, url: 'mailto:email@example.com' },
];

const skills = {
  frontend: ["React", "Next.js", "Tailwind CSS", "TypeScript", "HTML5", "CSS3"],
  backend: ["Node.js", "Express.js", "Python", "Django", "PHP"],
  database: ["MySQL", "PostgreSQL", "MongoDB", "Firebase"],
  others: ["Docker", "Git", "CI/CD", "REST API", "Linux", "IOT"]
}

const projects = [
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

const experiences = [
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

const testimonials = [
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

const blogPosts = [
    {
        title: "Memahami Peran GenAI dalam Pengembangan Web Modern",
        description: "Sebuah pengantar tentang bagaimana kecerdasan buatan generatif mengubah cara kita membangun aplikasi web.",
        image: "https://placehold.co/600x400.png",
        hint: "ai web",
        date: "15 Juli 2024",
        url: "#"
    },
    {
        title: "Panduan Memulai Proyek IOT dengan Raspberry Pi",
        description: "Langkah-langkah praktis untuk membangun proyek Internet of Things pertama Anda menggunakan Raspberry Pi dan Python.",
        image: "https://placehold.co/600x400.png",
        hint: "iot raspberrypi",
        date: "28 Juni 2024",
        url: "#"
    }
];


export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 animate-fade-in-down">
        <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Briefcase className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline text-xl">DevFolio</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} className="text-foreground/60 transition-colors hover:text-foreground/80">{link.name}</Link>
            ))}
          </nav>
          <div className="hidden md:flex items-center space-x-2">
            <ThemeToggle />
            <Button asChild className="transition-transform duration-300 hover:scale-105">
              <a href="/cv.pdf" download="CV-Nafal-Mumtaz-Fuadi.pdf">
                <FileText className="mr-2 h-4 w-4" />
                Download CV
              </a>
            </Button>
          </div>
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Buka Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between p-4 border-b">
                    <Link href="/" className="flex items-center space-x-2">
                      <Briefcase className="h-6 w-6 text-primary" />
                      <span className="font-bold font-headline text-xl">DevFolio</span>
                    </Link>
                    <ThemeToggle />
                  </div>
                  <nav className="flex flex-col items-start space-y-4 p-4">
                    {navLinks.map((link) => (
                      <Link key={link.name} href={link.href} className="text-lg text-foreground/80 transition-colors hover:text-foreground">{link.name}</Link>
                    ))}
                  </nav>
                  <div className="mt-auto p-4">
                    <Button asChild className="w-full">
                      <a href="/cv.pdf" download="CV-Nafal-Mumtaz-Fuadi.pdf">
                        <FileText className="mr-2 h-4 w-4" />
                        Download CV
                      </a>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        <section id="hero" className="container grid grid-cols-1 items-center gap-8 py-20 md:grid-cols-2 md:py-32">
          <div className="flex flex-col items-start gap-6 animate-slide-in-from-left">
            <Badge variant="outline" className="border-accent text-accent py-1 px-3 animate-fade-in">Mahasiswa Teknik Informatika</Badge>
            <h1 className="font-headline text-4xl font-bold tracking-tighter md:text-5xl lg:text-6xl animate-fade-in animation-delay-200">
              Nafal Mumtaz Fuadi
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground animate-fade-in animation-delay-400">
              Seorang profesional IT yang bersemangat dengan keahlian dalam pengembangan web modern dan solusi perangkat lunak. Siap untuk menciptakan aplikasi yang inovatif dan efisien.
            </p>
            <div className="flex flex-wrap items-center gap-4 animate-fade-in animation-delay-600">
              <Button size="lg" asChild className="group transition-transform duration-300 hover:scale-105">
                <Link href="#projects">
                  Lihat Proyek Saya <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
              <div className="flex items-center gap-4">
                {socialLinks.map((link) => (
                  <Button key={link.name} variant="outline" size="icon" asChild className="transition-transform duration-300 hover:scale-110 hover:bg-accent/20">
                    <a href={link.url} target="_blank" rel="noopener noreferrer" aria-label={link.name}>
                      <link.icon className="h-5 w-5" />
                    </a>
                  </Button>
                ))}
              </div>
            </div>
          </div>
          <div className="relative hidden h-full min-h-[300px] w-full items-center justify-center md:flex animate-slide-in-from-right">
             <Image src="https://avatars.githubusercontent.com/u/92731254?v=4" alt="Nafal Mumtaz Fuadi" width={500} height={500} className="rounded-full shadow-2xl object-cover aspect-square animate-zoom-in" />
             <div className="absolute -bottom-4 -right-4 rounded-full bg-card p-4 shadow-lg animate-bounce-slow">
                <div className="flex items-center gap-3">
                    <div className="bg-primary/10 p-2 rounded-full"><Bot className="h-6 w-6 text-primary" /></div>
                    <p className="font-semibold text-sm">AI Review Ready!</p>
                </div>
             </div>
          </div>
        </section>

        <section id="skills" className="w-full bg-secondary py-20 md:py-24 scroll-mt-20">
          <div className="container">
            <div className="flex flex-col items-center text-center gap-4 mb-12 animate-fade-in-up">
              <h2 className="font-headline text-3xl font-bold tracking-tighter md:text-4xl">Keahlian Profesional</h2>
              <p className="max-w-2xl text-muted-foreground">
                Kumpulan teknologi dan alat yang saya kuasai untuk membangun aplikasi modern.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {[
                {icon: Code, title: "Frontend", skills: skills.frontend},
                {icon: Server, title: "Backend", skills: skills.backend},
                {icon: Database, title: "Database", skills: skills.database},
                {icon: Briefcase, title: "Lainnya", skills: skills.others}
              ].map((skillCategory, i) => (
                <Card key={skillCategory.title} className="animate-fade-in-up transition-all duration-300 hover:shadow-xl hover:-translate-y-2" style={{animationDelay: `${i * 150}ms`}}>
                  <CardHeader className="flex flex-row items-center gap-4"><skillCategory.icon className="h-8 w-8 text-primary"/> <CardTitle className="font-headline">{skillCategory.title}</CardTitle></CardHeader>
                  <CardContent className="flex flex-wrap gap-2">{skillCategory.skills.map(s => <Badge key={s} variant="secondary">{s}</Badge>)}</CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="w-full py-20 md:py-24 scroll-mt-20">
          <div className="container">
            <div className="flex flex-col items-center text-center gap-4 mb-12 animate-fade-in-up">
              <h2 className="font-headline text-3xl font-bold tracking-tighter md:text-4xl">Proyek Unggulan</h2>
              <p className="max-w-2xl text-muted-foreground">
                Beberapa proyek yang telah saya kerjakan, menampilkan kemampuan saya dalam praktek.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, i) => (
                <Card key={project.title} className="flex flex-col overflow-hidden transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2 group animate-fade-in-up" style={{animationDelay: `${i * 150}ms`}}>
                  <CardHeader className="p-0 overflow-hidden">
                    <Image src={project.image} alt={project.title} width={600} height={400} className="object-cover transition-transform duration-500 group-hover:scale-105" data-ai-hint={project.hint} />
                  </CardHeader>
                  <CardContent className="flex-grow p-6">
                    <CardTitle className="font-headline text-xl mb-2">{project.title}</CardTitle>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map(tag => <Badge key={tag} variant="outline" className="font-normal">{tag}</Badge>)}
                    </div>
                    <CardDescription>{project.description}</CardDescription>
                  </CardContent>
                  <CardFooter className="p-6 pt-0">
                    <div className="flex w-full justify-end gap-3">
                      <Button variant="ghost" asChild className="transition-colors duration-300 hover:bg-accent/50">
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="mr-2 h-4 w-4" /> GitHub
                        </a>
                      </Button>
                      <Button variant="default" asChild className="transition-transform duration-300 hover:scale-105">
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <LinkIcon className="mr-2 h-4 w-4" /> Live Demo
                        </a>
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        <section id="experience" className="w-full bg-secondary py-20 md:py-24 scroll-mt-20">
            <div className="container">
                <div className="flex flex-col items-center text-center gap-4 mb-12 animate-fade-in-up">
                    <h2 className="font-headline text-3xl font-bold tracking-tighter md:text-4xl">Pengalaman & Pendidikan</h2>
                    <p className="max-w-2xl text-muted-foreground">
                        Perjalanan karir dan akademis yang telah saya tempuh.
                    </p>
                </div>
                <div className="relative max-w-2xl mx-auto">
                    <div className="absolute left-1/2 top-0 h-full w-0.5 bg-border -translate-x-1/2"></div>
                    {experiences.map((exp, i) => (
                        <div key={i} className={`relative flex items-center gap-8 mb-12 animate-fade-in-up`} style={{animationDelay: `${i * 200}ms`}}>
                            <div className={`flex-1 text-right ${i % 2 !== 0 ? 'order-1 md:order-3' : 'order-1'}`}>
                                <h3 className="font-headline text-xl font-semibold">{exp.title}</h3>
                                <p className="text-primary font-medium">{exp.company}</p>
                                <p className="text-sm text-muted-foreground mb-2">{exp.description}</p>
                                <div className="inline-flex items-center gap-2 text-sm text-muted-foreground bg-secondary px-2 py-1 rounded">
                                    <Calendar className="h-4 w-4" />
                                    <span>{exp.date}</span>
                                </div>
                            </div>
                            <div className="relative z-10 order-2">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg ring-8 ring-secondary">
                                    <exp.icon className="h-6 w-6"/>
                                </div>
                            </div>
                            <div className={`flex-1 ${i % 2 !== 0 ? 'order-3 md:order-1' : 'order-3'}`}></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        <section id="testimonials" className="w-full py-20 md:py-24 scroll-mt-20">
            <div className="container">
                <div className="flex flex-col items-center text-center gap-4 mb-12 animate-fade-in-up">
                    <h2 className="font-headline text-3xl font-bold tracking-tighter md:text-4xl">Apa Kata Mereka</h2>
                    <p className="max-w-2xl text-muted-foreground">
                        Testimoni dari rekan kerja dan mentor yang pernah bekerja sama dengan saya.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {testimonials.map((testimonial, i) => (
                        <Card key={i} className="animate-fade-in-up transition-all duration-300 hover:shadow-xl hover:-translate-y-2" style={{animationDelay: `${i * 150}ms`}}>
                            <CardContent className="p-6">
                                <div className="flex gap-4">
                                    <Quote className="h-8 w-8 text-primary/50 -scale-x-100" />
                                    <blockquote className="text-muted-foreground italic">"{testimonial.quote}"</blockquote>
                                </div>
                            </CardContent>
                            <CardFooter className="p-6 pt-0 flex items-center gap-4">
                                <Avatar className="h-12 w-12">
                                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint={testimonial.hint} />
                                    <AvatarFallback><User /></AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold">{testimonial.name}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                                </div>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
        
        <section id="blog" className="w-full bg-secondary py-20 md:py-24 scroll-mt-20">
            <div className="container">
                <div className="flex flex-col items-center text-center gap-4 mb-12 animate-fade-in-up">
                    <h2 className="font-headline text-3xl font-bold tracking-tighter md:text-4xl">Blog & Artikel</h2>
                    <p className="max-w-2xl text-muted-foreground">
                       Tulisan dan pemikiran saya seputar teknologi dan pengembangan.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {blogPosts.map((post, i) => (
                         <Card key={post.title} className="flex flex-col overflow-hidden transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2 group animate-fade-in-up" style={{animationDelay: `${i * 150}ms`}}>
                            <CardHeader className="p-0 overflow-hidden">
                                <Image src={post.image} alt={post.title} width={600} height={300} className="object-cover transition-transform duration-500 group-hover:scale-105 h-48 w-full" data-ai-hint={post.hint} />
                            </CardHeader>
                            <CardContent className="flex-grow p-6">
                                <p className="text-sm text-muted-foreground mb-2">{post.date}</p>
                                <CardTitle className="font-headline text-xl mb-2">{post.title}</CardTitle>
                                <CardDescription>{post.description}</CardDescription>
                            </CardContent>
                            <CardFooter className="p-6 pt-0">
                                <Button asChild variant="outline">
                                    <Link href={post.url}>
                                        Baca Selengkapnya <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </section>

        <section id="ai-review" className="w-full py-20 md:py-24 bg-card scroll-mt-20">
          <div className="container">
            <div className="flex flex-col items-center text-center gap-4 mb-12 animate-fade-in-up">
              <div className="inline-flex items-center rounded-full bg-primary/10 p-2 animate-pulse">
                <Bot className="h-8 w-8 text-primary" />
              </div>
              <h2 className="font-headline text-3xl font-bold tracking-tighter md:text-4xl">AI Portfolio Review</h2>
              <p className="max-w-2xl text-muted-foreground">
                Dapatkan masukan instan untuk portofolio Anda. Salin dan tempel detail proyek atau deskripsi diri Anda di bawah ini untuk dianalisis oleh asisten AI kami.
              </p>
            </div>
            <AiReviewForm />
          </div>
        </section>

        <section id="contact" className="w-full bg-secondary py-20 md:py-24 scroll-mt-20">
          <div className="container">
            <div className="flex flex-col items-center text-center gap-4 mb-12 animate-fade-in-up">
              <div className="inline-flex items-center rounded-full bg-primary/10 p-2">
                <Send className="h-8 w-8 text-primary" />
              </div>
              <h2 className="font-headline text-3xl font-bold tracking-tighter md:text-4xl">Hubungi Saya</h2>
              <p className="max-w-2xl text-muted-foreground">
                Punya pertanyaan atau ingin bekerja sama? Kirimkan saya pesan di bawah ini.
              </p>
            </div>
            <ContactForm />
          </div>
        </section>

      </main>

      <footer className="w-full border-t">
        <div className="container flex flex-col items-center justify-between gap-4 py-8 md:flex-row">
          <div className="flex flex-col items-center gap-2 md:items-start">
            <Link href="/" className="flex items-center space-x-2">
              <Briefcase className="h-6 w-6 text-primary" />
              <span className="font-bold font-headline text-xl">DevFolio</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Nafal Mumtaz Fuadi. All Rights Reserved.
            </p>
          </div>
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <Button key={link.name} variant="ghost" size="icon" asChild className="transition-colors duration-300 hover:bg-accent/50">
                <a href={link.url} target="_blank" rel="noopener noreferrer" aria-label={link.name}>
                  <link.icon className="h-5 w-5" />
                </a>
              </Button>
            ))}
          </div>
        </div>
      </footer>
      <BackToTopButton />
    </div>
  );
}
