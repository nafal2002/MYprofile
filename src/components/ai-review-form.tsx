"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { getPortfolioReview } from "@/app/actions";
import { Bot, Loader2, Sparkles } from "lucide-react";

const formSchema = z.object({
  portfolioDetails: z.string().min(100, {
    message: "Harap berikan setidaknya 100 karakter untuk mendapatkan ulasan yang bermakna.",
  }),
});

type FormData = z.infer<typeof formSchema>;

export function AiReviewForm() {
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      portfolioDetails: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setFeedback(null);
    const result = await getPortfolioReview(data);
    setLoading(false);

    if (result.success && result.feedback) {
      setFeedback(result.feedback);
      toast({
        title: "Ulasan Selesai!",
        description: "AI telah selesai menganalisis portofolio Anda.",
      });
    } else {
      toast({
        variant: "destructive",
        title: "Oops! Terjadi Kesalahan",
        description: result.error || "Gagal mendapatkan ulasan dari AI. Silakan coba lagi.",
      });
    }
  };

  return (
    <Card className="max-w-3xl mx-auto shadow-lg">
      <CardContent className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="portfolioDetails"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-lg font-semibold">Detail Portofolio Anda</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Contoh: Saya seorang mahasiswa tingkat akhir dengan fokus pada pengembangan backend menggunakan Node.js dan PostgreSQL. Proyek utama saya adalah sistem e-commerce dengan fitur X, Y, Z..."
                      className="min-h-[150px] resize-y"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={loading} className="w-full md:w-auto">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Menganalisis...
                </>
              ) : (
                <>
                  <Bot className="mr-2 h-4 w-4" />
                  Dapatkan Ulasan AI
                </>
              )}
            </Button>
          </form>
        </Form>
        
        {loading && (
            <div className="mt-6 flex flex-col items-center justify-center gap-4 rounded-lg border border-dashed p-8 text-center">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="font-semibold">AI sedang bekerja...</p>
                <p className="text-sm text-muted-foreground">Ini mungkin memakan waktu beberapa saat.</p>
            </div>
        )}

        {feedback && !loading && (
          <Card className="mt-6 bg-secondary">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline">
                <Sparkles className="h-6 w-6 text-accent" />
                Saran dari AI
              </CardTitle>
              <CardDescription>Berikut adalah beberapa saran untuk meningkatkan portofolio Anda.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap font-body">
                {feedback}
              </div>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}
