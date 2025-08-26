
"use client";

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { experiences, projects, skills, socialLinks } from '@/lib/data';
import { Briefcase, Calendar, Code, Database, Download, Github, Globe, Linkedin, Mail, Phone, School, Server, User } from 'lucide-react';
import Link from 'next/link';

export default function CVPage() {
    const email = 'nafalmumtaz93@gmail.com';
    const phone = '+62 89604563179'; // Ganti dengan nomor telepon Anda

    return (
        <div className="bg-background text-foreground font-body">
            <main className="container max-w-4xl mx-auto p-4 sm:p-8 md:p-12">
                <div className="p-8 sm:p-12 rounded-lg shadow-2xl bg-card border">
                    {/* Header */}
                    <header className="flex flex-col sm:flex-row items-center gap-8 mb-12">
                        <Avatar className="h-32 w-32 border-4 border-primary">
                            <AvatarImage src="https://avatars.githubusercontent.com/u/92731254?v=4" alt="Nafal Mumtaz Fuadi" />
                            <AvatarFallback>NMF</AvatarFallback>
                        </Avatar>
                        <div className="text-center sm:text-left">
                            <h1 className="font-headline text-4xl sm:text-5xl font-bold text-primary">Nafal Mumtaz Fuadi, S.Kom</h1>
                            <h2 className="text-xl sm:text-2xl text-muted-foreground mt-1">Mahasiswa Teknik Informatika & Profesional IT</h2>
                            <p className="mt-4 text-muted-foreground max-w-xl">
                                Profesional IT yang bersemangat dengan keahlian dalam pengembangan web modern dan solusi perangkat lunak, siap untuk menciptakan aplikasi yang inovatif dan efisien.
                            </p>
                        </div>
                        <Button onClick={() => typeof window !== 'undefined' && window.print()} className="fixed top-4 right-4 print:hidden">
                            <Download className="mr-2 h-4 w-4" />
                            Simpan ke PDF
                        </Button>
                    </header>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {/* Kolom Kiri */}
                        <aside className="md:col-span-1 space-y-8">
                            {/* Kontak */}
                            <section>
                                <h3 className="font-headline text-2xl font-semibold border-b-2 border-primary pb-2 mb-4">Kontak</h3>
                                <div className="space-y-3 text-sm">
                                    <a href={`mailto:${email}`} className="flex items-center gap-3 hover:text-primary transition-colors">
                                        <Mail className="h-4 w-4 text-primary" />
                                        <span>{email}</span>
                                    </a>
                                    <div className="flex items-center gap-3">
                                        <Phone className="h-4 w-4 text-primary" />
                                        <span>{phone}</span>
                                    </div>
                                    {socialLinks.filter(l => l.name !== 'Email').map(link => (
                                        <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-primary transition-colors">
                                            <link.icon className="h-4 w-4 text-primary" />
                                            <span>{link.url.replace('https://', '')}</span>
                                        </a>
                                    ))}
                                </div>
                            </section>

                            {/* Keahlian */}
                            <section>
                                <h3 className="font-headline text-2xl font-semibold border-b-2 border-primary pb-2 mb-4">Keahlian</h3>
                                <div className="space-y-4">
                                    <div>
                                        <h4 className="font-bold mb-2 flex items-center gap-2"><Code className="h-5 w-5 text-primary"/>Frontend</h4>
                                        <div className="flex flex-wrap gap-1.5">
                                            {skills.frontend.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                                        </div>
                                    </div>
                                     <div>
                                        <h4 className="font-bold mb-2 flex items-center gap-2"><Server className="h-5 w-5 text-primary"/>Backend</h4>
                                        <div className="flex flex-wrap gap-1.5">
                                            {skills.backend.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                                        </div>
                                    </div>
                                     <div>
                                        <h4 className="font-bold mb-2 flex items-center gap-2"><Database className="h-5 w-5 text-primary"/>Database</h4>
                                        <div className="flex flex-wrap gap-1.5">
                                            {skills.database.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                                        </div>
                                    </div>
                                     <div>
                                        <h4 className="font-bold mb-2 flex items-center gap-2"><Briefcase className="h-5 w-5 text-primary"/>Lainnya</h4>
                                        <div className="flex flex-wrap gap-1.5">
                                            {skills.others.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                                        </div>
                                    </div>
                                </div>
                            </section>
                        </aside>

                        {/* Kolom Kanan */}
                        <div className="md:col-span-2 space-y-12">
                            {/* Pengalaman */}
                            <section>
                                <h3 className="font-headline text-2xl font-semibold border-b-2 border-primary pb-2 mb-6">Pengalaman & Pendidikan</h3>
                                <div className="relative space-y-8">
                                    {experiences.map((exp, i) => (
                                        <div key={i} className="pl-8 relative">
                                            <div className="absolute left-0 top-1.5 h-full w-0.5 bg-border"></div>
                                            <div className="absolute left-[-9px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                                <exp.icon className="h-3 w-3" />
                                            </div>
                                            <p className="text-sm text-muted-foreground">{exp.date}</p>
                                            <h4 className="font-bold text-lg">{exp.title}</h4>
                                            <p className="font-medium text-primary">{exp.company}</p>
                                            <p className="text-sm mt-1">{exp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Proyek */}
                             <section>
                                <h3 className="font-headline text-2xl font-semibold border-b-2 border-primary pb-2 mb-6">Proyek Unggulan</h3>
                                <div className="space-y-8">
                                    {projects.map(project => (
                                        <div key={project.slug}>
                                            <div className="flex justify-between items-baseline">
                                                <h4 className="font-bold text-lg">{project.title}</h4>
                                                <div className="flex items-center gap-2">
                                                    <Button variant="ghost" size="icon" asChild className="h-7 w-7">
                                                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label="Live Demo"><Globe className="h-4 w-4" /></a>
                                                    </Button>
                                                    <Button variant="ghost" size="icon" asChild className="h-7 w-7">
                                                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="Kode Sumber"><Github className="h-4 w-4" /></a>
                                                    </Button>
                                                </div>
                                            </div>
                                            <p className="text-sm mt-1 mb-2">{project.description}</p>
                                            <div className="flex flex-wrap gap-1.5">
                                                {project.tags.map(tag => <Badge key={tag}>{tag}</Badge>)}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </div>
                    </div>
                </div>
            </main>
            <style jsx global>{`
                @media print {
                    body {
                        -webkit-print-color-adjust: exact;
                        print-color-adjust: exact;
                    }
                    main {
                        padding: 0;
                    }
                    .shadow-2xl {
                        box-shadow: none;
                    }
                    .border {
                        border: none;
                    }
                    .print\\:hidden {
                        display: none;
                    }
                }
            `}</style>
        </div>
    );
}
