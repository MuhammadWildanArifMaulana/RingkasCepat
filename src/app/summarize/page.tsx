'use client';

import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import {
  AlertCircle,
  Book,
  Copy,
  Download,
  FileText,
  Loader2,
  Sparkles,
  Layers,
} from 'lucide-react';
import { segmentedSummary, SegmentedSummaryOutput } from '@/ai/flows/segmented-summary';
import { extractKeyPoints, ExtractKeyPointsOutput } from '@/ai/flows/extract-key-points';
import AppHeader from '@/components/app-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const FormSchema = z.object({
  documentText: z
    .string()
    .min(200, {
      message: 'Teks dokumen harus memiliki setidaknya 200 karakter.',
    })
    .max(50000, {
      message: 'Teks dokumen tidak boleh lebih dari 50.000 karakter.',
    }),
});

type SummaryResult = SegmentedSummaryOutput;
type KeyPointsResult = string[];

function SummaryResults({
  summary,
  keyPoints,
}: {
  summary: SummaryResult;
  keyPoints: KeyPointsResult;
}) {
  const { toast } = useToast();
  const [viewMode, setViewMode] = React.useState<'summary' | 'flashcards'>('summary');

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Disalin!',
      description: `${label} telah disalin ke clipboard.`,
    });
  };

  const downloadSummary = () => {
    let content = `Ringkasan Dokumen\n\n`;
    content += `==== Ringkasan Tersegmentasi ====\n\n`;
    content += `Abstrak:\n${summary.abstractSummary}\n\n`;
    content += `Pendahuluan:\n${summary.introductionSummary}\n\n`;
    content += `Metode:\n${summary.methodsSummary}\n\n`;
    content += `Hasil:\n${summary.resultsSummary}\n\n`;
    content += `Kesimpulan:\n${summary.conclusionSummary}\n\n`;
    content += `==== Poin-Poin Kunci ====\n`;
    keyPoints.forEach((point) => (content += `- ${point}\n`));

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rangkuman-ringkascepat.txt';
    a.click();
    URL.revokeObjectURL(url);
    toast({
      title: 'Diunduh!',
      description: 'Rangkuman telah diunduh sebagai file teks.',
    });
  };

  const summarySections = [
    { value: 'abstract', title: 'Abstrak', content: summary.abstractSummary },
    { value: 'introduction', title: 'Pendahuluan', content: summary.introductionSummary },
    { value: 'methods', title: 'Metode', content: summary.methodsSummary },
    { value: 'results', title: 'Hasil', content: summary.resultsSummary },
    { value: 'conclusion', title: 'Kesimpulan', content: summary.conclusionSummary },
  ];

  if (viewMode === 'flashcards') {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="font-headline flex items-center gap-2">
              <Layers className="h-6 w-6" /> Flashcards
            </CardTitle>
            <Button variant="outline" onClick={() => setViewMode('summary')}>
              Kembali ke Rangkuman
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Carousel
            opts={{
              align: 'start',
            }}
            className="w-full"
          >
            <CarouselContent>
              {keyPoints.map((point, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="h-56">
                      <CardContent className="flex h-full items-center justify-center p-6 text-center">
                        <span className="text-lg font-medium">{point}</span>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-end gap-2">
        <Button variant="outline" onClick={() => setViewMode('flashcards')}>
          <Layers className="mr-2 h-4 w-4" /> Ubah ke Flashcard
        </Button>
        <Button variant="secondary" onClick={downloadSummary}>
          <Download className="mr-2 h-4 w-4" /> Unduh Semua
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <FileText className="h-6 w-6" /> Ringkasan Tersegmentasi
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="abstract" className="w-full">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
              {summarySections.map((sec) => (
                <TabsTrigger key={sec.value} value={sec.value}>
                  {sec.title}
                </TabsTrigger>
              ))}
            </TabsList>
            {summarySections.map((sec) => (
              <TabsContent key={sec.value} value={sec.value}>
                <Card className="bg-muted/50">
                  <CardContent className="p-6 relative">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-2 right-2 h-7 w-7"
                      onClick={() => copyToClipboard(sec.content, sec.title)}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                    <p className="text-foreground/90 leading-relaxed">{sec.content}</p>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Sparkles className="h-6 w-6" /> Poin-Poin Kunci
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {keyPoints.map((point, index) => (
              <li key={index} className="flex items-start gap-3">
                <Sparkles className="h-4 w-4 mt-1 flex-shrink-0 text-primary" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

export default function SummarizePage() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [summary, setSummary] = React.useState<SummaryResult | null>(null);
  const [keyPoints, setKeyPoints] = React.useState<KeyPointsResult | null>(null);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      documentText: '',
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsLoading(true);
    setError(null);
    setSummary(null);
    setKeyPoints(null);

    try {
      const [summaryResult, keyPointsResult] = await Promise.all([
        segmentedSummary({ documentText: data.documentText }),
        extractKeyPoints({ documentContent: data.documentText }),
      ]);

      setSummary(summaryResult);
      setKeyPoints(keyPointsResult.keyPoints);
    } catch (e: any) {
      console.error(e);
      setError('Gagal menghasilkan rangkuman. Silakan coba lagi.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="space-y-2">
              <h1 className="font-headline text-3xl font-bold tracking-tight">
                AI Summarizer
              </h1>
              <p className="text-muted-foreground">
                Tempelkan konten dokumen Anda di bawah ini untuk memulai.
              </p>
            </div>
            <Alert variant="default" className="bg-primary/5 border-primary/20">
              <AlertCircle className="h-4 w-4 !text-primary" />
              <AlertTitle>Fungsi Unggah Dokumen</AlertTitle>
              <AlertDescription>
                Fitur unggah file PDF/DOCX sedang dalam pengembangan. Untuk saat
                ini, silakan salin dan tempel teks dari dokumen Anda.
              </AlertDescription>
            </Alert>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="documentText"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg font-semibold">
                        Teks Dokumen
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Salin dan tempel teks jurnal atau makalah Anda di sini..."
                          className="min-h-[400px] resize-y"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Pastikan teks yang dimasukkan bersih dan terstruktur
                        dengan baik untuk hasil terbaik.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Meringkas...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" />
                      Hasilkan Rangkuman
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </div>
          <div className="space-y-6">
            {isLoading && (
              <div className="flex h-full min-h-[500px] flex-col items-center justify-center rounded-lg border-2 border-dashed bg-muted/50 p-8 text-center">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="mt-4 text-lg font-semibold">
                  AI sedang bekerja...
                </p>
                <p className="text-muted-foreground">
                  Harap tunggu sejenak.
                </p>
              </div>
            )}
            {error && (
              <div className="flex h-full min-h-[500px] flex-col items-center justify-center rounded-lg border-2 border-dashed border-destructive bg-destructive/10 p-8 text-center">
                <AlertCircle className="h-12 w-12 text-destructive" />
                <p className="mt-4 text-lg font-semibold text-destructive">
                  Oops! Terjadi Kesalahan
                </p>
                <p className="text-destructive/80">{error}</p>
              </div>
            )}
            {!isLoading && !summary && !error && (
              <div className="flex h-full min-h-[500px] flex-col items-center justify-center rounded-lg border-2 border-dashed bg-muted/50 p-8 text-center">
                <Book className="h-12 w-12 text-muted-foreground" />
                <p className="mt-4 text-lg font-semibold">
                  Hasil Rangkuman Akan Muncul di Sini
                </p>
                <p className="text-muted-foreground">
                  Isi formulir di samping untuk memulai.
                </p>
              </div>
            )}
            {summary && keyPoints && (
              <SummaryResults summary={summary} keyPoints={keyPoints} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
