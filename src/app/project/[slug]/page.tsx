
'use server';

import { projects } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Github, Link as LinkIcon } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';

type ProjectPageProps = {
  params: {
    slug: string;
  };
};

export async function generateMetadata({ params }: ProjectPageProps) {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    return {
      title: 'Proyek Tidak Ditemukan',
    };
  }

  return {
    title: `${project.title} | DevFolio`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
          <Button variant="ghost" asChild>
            <Link href="/#projects">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Kembali ke Semua Proyek
            </Link>
          </Button>
        </div>
      </header>
      <main className="container max-w-4xl mx-auto py-12 md:py-20">
        <article>
          <div className="space-y-4 text-center mb-12">
            <h1 className="font-headline text-4xl font-bold tracking-tighter md:text-5xl">
              {project.title}
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-2">
                {project.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
            </div>
          </div>
          <div className="relative w-full h-auto aspect-video mb-12 rounded-lg overflow-hidden shadow-lg">
            <Image
              src={project.image}
              alt={project.title}
              layout="fill"
              objectFit="cover"
              className="transition-transform duration-500 group-hover:scale-105"
              data-ai-hint={project.hint}
            />
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="md:col-span-2">
                <div
                    className="prose prose-lg dark:prose-invert max-w-none mx-auto"
                    dangerouslySetInnerHTML={{ __html: project.content }}
                ></div>
            </div>
            <aside className="md:col-span-1 space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Tautan Proyek</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                         <Button variant="default" asChild className="w-full">
                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                                <LinkIcon className="mr-2 h-4 w-4" /> Live Demo
                            </a>
                        </Button>
                        <Button variant="outline" asChild className="w-full">
                            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                            <Github className="mr-2 h-4 w-4" /> Kode Sumber
                            </a>
                        </Button>
                    </CardContent>
                </Card>
            </aside>
          </div>

        </article>
      </main>
      <footer className="w-full border-t mt-12">
        <div className="container flex items-center justify-center py-8">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Nafal Mumtaz Fuadi. All Rights Reserved.
            </p>
        </div>
      </footer>
    </div>
  );
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

    