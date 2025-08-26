
'use server';

import { getPostData, getAllPostSlugs } from '@/lib/posts';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Calendar, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

type BlogPostPageProps = {
  params: {
    slug: string;
  };
};

export async function generateMetadata({ params }: BlogPostPageProps) {
  try {
    const post = await getPostData(params.slug);
    return {
      title: `${post.title} | Nafal`,
      description: post.description,
    };
  } catch (error) {
    return {
      title: 'Artikel Tidak Ditemukan',
    };
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  let post;
  try {
    post = await getPostData(params.slug);
  } catch (error) {
    notFound();
  }

  return (
    <div className="bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
          <Button variant="ghost" asChild>
            <Link href="/#blog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Kembali ke Semua Artikel
            </Link>
          </Button>
        </div>
      </header>
      <main className="container max-w-4xl mx-auto py-12 md:py-20">
        <article>
          <div className="space-y-4 text-center mb-12">
            <h1 className="font-headline text-4xl font-bold tracking-tighter md:text-5xl">
              {post.title}
            </h1>
            <div className="flex items-center justify-center gap-4 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{post.date}</span>
              </div>
            </div>
          </div>
          <div className="relative w-full h-auto aspect-video mb-12 rounded-lg overflow-hidden shadow-lg">
            <Image
              src={post.image}
              alt={post.title}
              layout="fill"
              objectFit="cover"
              className="transition-transform duration-500 group-hover:scale-105"
              data-ai-hint={post.hint}
            />
          </div>
          <div
            className="prose prose-lg dark:prose-invert max-w-none mx-auto"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          ></div>
        </article>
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

export async function generateStaticParams() {
  const paths = getAllPostSlugs();
  return paths.map(p => ({ slug: p.params.slug }));
}
