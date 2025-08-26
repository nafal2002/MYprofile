
"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FileText, Github, Linkedin, Mail, ArrowRight, Bot } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CopyButton } from '@/components/copy-button';
import { socialLinks } from '@/lib/data';

export function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMounted, setIsMounted] = useState(false);
  const email = 'nafalmumtaz93@gmail.com';

  useEffect(() => {
    setIsMounted(true);
    const handleMouseMove = (event: MouseEvent) => {
      setMousePosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const parallax = (factor: number) => {
    if (!isMounted) {
        return {};
    }
    const x = (mousePosition.x - window.innerWidth / 2) * factor;
    const y = (mousePosition.y - window.innerHeight / 2) * factor;
    return { transform: `translate(${x}px, ${y}px)` };
  };

  return (
    <section id="hero" className="relative container grid grid-cols-1 items-center gap-8 py-20 md:grid-cols-2 md:py-32 overflow-hidden">
        <div style={parallax(-0.01)} className="absolute inset-0">
            <div className="stars"></div>
        </div>
        <div style={parallax(-0.02)} className="absolute inset-0">
            <div className="stars2"></div>
        </div>
        <div style={parallax(-0.03)} className="absolute inset-0">
            <div className="stars3"></div>
        </div>

      <div className="relative z-10 flex flex-col items-start gap-6 animate-slide-in-from-left">
        <Badge variant="outline" className="border-accent text-accent py-1 px-3 animate-fade-in">Mahasiswa Teknik Informatika</Badge>
        <h1 className="font-headline text-4xl font-bold tracking-tighter md:text-5xl lg:text-6xl animate-fade-in animation-delay-200">
          Nafal Mumtaz Fuadi, S.Kom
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
              link.name === 'Email' ? (
                <CopyButton key={link.name} textToCopy={email} />
              ) : (
                <Button key={link.name} variant="outline" size="icon" asChild className="transition-transform duration-300 hover:scale-110 hover:bg-accent/20">
                  <a href={link.url} target="_blank" rel="noopener noreferrer" aria-label={link.name}>
                    <link.icon className="h-5 w-5" />
                  </a>
                </Button>
              )
            ))}
          </div>
        </div>
      </div>
      <div className="relative hidden h-full min-h-[300px] w-full items-center justify-center md:flex animate-slide-in-from-right z-10">
         <Image src="https://avatars.githubusercontent.com/u/92731254?v=4" alt="Nafal Mumtaz Fuadi" width={500} height={500} className="rounded-full shadow-2xl object-cover aspect-square animate-zoom-in" />
         <div className="absolute -bottom-4 -right-4 rounded-full bg-card p-4 shadow-lg animate-bounce-slow">
            <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-full"><Bot className="h-6 w-6 text-primary" /></div>
                <p className="font-semibold text-sm">AI Review Ready!</p>
            </div>
         </div>
      </div>
    </section>
  );
}
