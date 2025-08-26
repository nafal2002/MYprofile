
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Github, Loader2, Sparkles, Wand2, FileAudio, Image as ImageIcon, FileText } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { explainProject, ProjectExplainerOutput } from '../actions';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { ThemeToggle } from '@/components/theme-toggle';

export default function ProjectExplainerPage() {
  const [githubUrl, setGithubUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ProjectExplainerOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!githubUrl) {
      toast({
        variant: 'destructive',
        title: 'URL Kosong',
        description: 'Harap masukkan URL repositori GitHub.',
      });
      return;
    }

    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const res = await explainProject({ githubUrl });
      if (res.success && res.data) {
        setResult(res.data);
        toast({
          title: 'Analisis Selesai!',
          description: 'Proyek Anda telah berhasil dianalisis oleh AI.',
        });
      } else {
        throw new Error(res.error || 'Gagal menganalisis proyek.');
      }
    } catch (err: any) {
      setError(err.message || 'Terjadi kesalahan yang tidak diketahui.');
      toast({
        variant: 'destructive',
        title: 'Oops! Terjadi Kesalahan',
        description: err.message || 'Gagal menganalisis proyek. Silakan coba lagi.',
      });
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="bg-background text-foreground min-h-screen flex flex-col">
       <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
          <Button variant="ghost" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Kembali ke Portofolio
            </Link>
          </Button>
          <ThemeToggle />
        </div>
      </header>
      <main className="flex-grow container mx-auto py-12 md:py-20">
        <div className="max-w-4xl mx-auto">
            <div className="flex flex-col items-center text-center gap-4 mb-12 animate-fade-in-up">
              <div className="inline-flex items-center rounded-full bg-primary/10 p-3 animate-pulse">
                <Wand2 className="h-10 w-10 text-primary" />
              </div>
              <h1 className="font-headline text-4xl font-bold tracking-tighter md:text-5xl">AI Project Explainer</h1>
              <p className="max-w-2xl text-muted-foreground">
                Masukkan URL repositori GitHub publik dan biarkan AI canggih kami menganalisis, menjelaskan, membuatkan gambar, dan bahkan memberikan ringkasan audio untuk proyek Anda.
              </p>
            </div>

            <Card className="mb-8">
                <CardContent className="p-6">
                     <form onSubmit={handleSubmit} className="flex flex-col md:flex-row items-center gap-4">
                        <Github className="h-6 w-6 text-muted-foreground hidden md:block" />
                        <Input
                            type="url"
                            placeholder="https://github.com/username/repository"
                            value={githubUrl}
                            onChange={(e) => setGithubUrl(e.target.value)}
                            disabled={loading}
                            className="flex-grow"
                        />
                        <Button type="submit" disabled={loading} className="w-full md:w-auto">
                            {loading ? (
                                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Menganalisis...</>
                            ) : (
                                <><Wand2 className="mr-2 h-4 w-4" /> Jelaskan Proyek</>
                            )}
                        </Button>
                    </form>
                </CardContent>
            </Card>

            {loading && (
                <div className="mt-12 flex flex-col items-center justify-center gap-4 rounded-lg border border-dashed p-12 text-center">
                    <Loader2 className="h-16 w-16 animate-spin text-primary" />
                    <p className="text-xl font-semibold">AI sedang meracik keajaiban...</p>
                    <p className="text-muted-foreground">Ini mungkin butuh waktu hingga satu menit. Proses ini melibatkan analisis, pembuatan gambar, dan sintesis audio.</p>
                </div>
            )}

            {error && !loading && (
                 <Card className="mt-12 border-destructive">
                    <CardHeader>
                        <CardTitle className="text-destructive">Analisis Gagal</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>{error}</p>
                    </CardContent>
                 </Card>
            )}

            {result && !loading && (
                <Card className="mt-12 animate-fade-in-up">
                    <CardHeader className="text-center">
                        <CardTitle className="font-headline text-3xl">{result.title}</CardTitle>
                        <CardDescription className="text-base">{result.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-6">
                           <Card>
                               <CardHeader>
                                    <CardTitle className="flex items-center gap-2"><ImageIcon className="h-5 w-5 text-primary" /> Gambar Buatan AI</CardTitle>
                               </CardHeader>
                               <CardContent>
                                    <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                                        <Image src={result.imageUrl} alt={result.title} layout="fill" objectFit="cover" />
                                    </div>
                               </CardContent>
                           </Card>
                           <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2"><FileAudio className="h-5 w-5 text-primary" /> Ringkasan Audio</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <audio controls src={result.audioDataUri} className="w-full">
                                        Browser Anda tidak mendukung elemen audio.
                                    </audio>
                                </CardContent>
                           </Card>
                        </div>
                        <div className="space-y-6">
                             <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2"><FileText className="h-5 w-5 text-primary" /> Penjelasan Proyek</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {result.technologies.map(tech => <Badge key={tech} variant="secondary">{tech}</Badge>)}
                                    </div>
                                    <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap font-body">
                                        {result.walkthrough}
                                    </div>
                                </CardContent>
                           </Card>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
      </main>
      <footer className="w-full border-t mt-12">
        <div className="container flex items-center justify-center py-8">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Nafal Mumtaz Fuadi, S.Kom. All Rights Reserved.
            </p>
        </div>
      </footer>
    </div>
  );
}
