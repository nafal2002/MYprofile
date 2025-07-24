import { Skeleton } from '@/components/ui/skeleton';

export default function Loading() {
  return (
    <div className="flex flex-col min-h-screen">
       <header className="sticky top-0 z-50 w-full border-b">
        <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
          <div className="flex items-center space-x-2">
            <Skeleton className="h-6 w-6" />
            <Skeleton className="h-6 w-24" />
          </div>
          <Skeleton className="h-10 w-36" />
        </div>
      </header>

      <main className="flex-grow">
        <section className="container grid grid-cols-1 items-center gap-8 py-20 md:grid-cols-2 md:py-32">
          <div className="flex flex-col items-start gap-6">
            <Skeleton className="h-7 w-48" />
            <Skeleton className="h-16 w-full max-w-md" />
            <Skeleton className="h-6 w-full max-w-lg" />
            <Skeleton className="h-6 w-4/5 max-w-md" />
            <div className="flex items-center gap-4">
              <Skeleton className="h-12 w-40" />
              <div className="flex items-center gap-4">
                <Skeleton className="h-10 w-10 rounded-full" />
                <Skeleton className="h-10 w-10 rounded-full" />
                <Skeleton className="h-10 w-10 rounded-full" />
              </div>
            </div>
          </div>
          <div className="hidden items-center justify-center md:flex">
            <Skeleton className="h-96 w-96 rounded-full" />
          </div>
        </section>

        <section className="w-full bg-secondary py-20 md:py-24">
          <div className="container">
            <div className="flex flex-col items-center gap-4 mb-12">
              <Skeleton className="h-10 w-72" />
              <Skeleton className="h-6 w-full max-w-xl" />
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="h-40 rounded-lg" />
              ))}
            </div>
          </div>
        </section>

        <section className="w-full py-20 md:py-24">
          <div className="container">
            <div className="flex flex-col items-center gap-4 mb-12">
              <Skeleton className="h-10 w-64" />
              <Skeleton className="h-6 w-full max-w-xl" />
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[...Array(3)].map((_, i) => (
                <Skeleton key={i} className="h-96 rounded-lg" />
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full border-t">
        <div className="container flex items-center justify-between gap-4 py-8">
           <Skeleton className="h-8 w-48" />
           <div className="flex items-center gap-4">
            <Skeleton className="h-8 w-8" />
            <Skeleton className="h-8 w-8" />
            <Skeleton className="h-8 w-8" />
           </div>
        </div>
      </footer>
    </div>
  );
}
