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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import {
  AlertCircle,
  Book,
  Copy,
  Download,
  FileText,
  Globe,
  Languages,
  Link as LinkIcon,
  Loader2,
  Sparkles,
  UploadCloud,
} from 'lucide-react';
import { processContent } from '@/ai/flows/process-content';
import AppHeader from '@/components/app-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import * as pdfjsLib from 'pdfjs-dist';

// Required for pdfjs-dist
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

const FormSchema = z.object({
  inputType: z.enum(['text', 'pdf', 'url']),
  documentText: z.string().optional(),
  documentUrl: z.string().url({ message: 'URL tidak valid.' }).optional(),
  documentFile: z.any().optional(),
  outputType: z.enum(['summary', 'keyPoints', 'contentIdeas']),
  language: z.enum(['Indonesian', 'English', 'Arabic']),
}).refine(
  (data) => {
    if (data.inputType === 'text') return !!data.documentText && data.documentText.length >= 50;
    if (data.inputType === 'url') return !!data.documentUrl;
    if (data.inputType === 'pdf') return !!data.documentFile;
    return false;
  },
  {
    message: 'Harap sediakan input yang sesuai.',
    path: ['documentText'], 
  }
).refine(
    (data) => {
        if (data.inputType === 'url' || data.inputType === 'pdf') {
            return !!data.documentText;
        }
        return true;
    },
    {
        message: 'Konten belum diekstrak. Harap tunggu proses selesai.',
        path: ['documentText'],
    }
);

function ResultsDisplay({ result }: { result: string }) {
  const { toast } = useToast();

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    toast({
      title: 'Disalin!',
      description: 'Hasil telah disalin ke clipboard.',
    });
  };

  const downloadResult = () => {
    const blob = new Blob([result], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rangkuman-ringkascepat.txt';
    a.click();
    URL.revokeObjectURL(url);
    toast({
      title: 'Diunduh!',
      description: 'Hasil rangkuman telah diunduh sebagai file teks.',
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-headline flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-primary" /> Hasil Proses AI
        </CardTitle>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={copyToClipboard} className="transition-colors duration-200 hover:bg-secondary">
            <Copy className="mr-2 h-4 w-4" /> Salin
          </Button>
          <Button variant="secondary" size="sm" onClick={downloadResult} className="transition-colors duration-200 hover:bg-primary hover:text-primary-foreground">
            <Download className="mr-2 h-4 w-4" /> Unduh
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="prose prose-sm max-w-none rounded-md border bg-muted/30 p-4 h-full min-h-[400px] overflow-auto whitespace-pre-wrap">
          {result}
        </div>
      </CardContent>
    </Card>
  );
}

export default function SummarizePage() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [isExtracting, setIsExtracting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [result, setResult] = React.useState<string | null>(null);
  const [inputType, setInputType] = React.useState<'text' | 'pdf' | 'url'>('text');
  const [fileName, setFileName] = React.useState<string>('');
  const { toast } = useToast();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      inputType: 'text',
      outputType: 'summary',
      language: 'Indonesian',
      documentText: '',
      documentUrl: '',
    },
  });

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      toast({
        variant: 'destructive',
        title: 'File tidak valid',
        description: 'Harap unggah file dengan format PDF.',
      });
      return;
    }
    
    form.setValue('documentFile', file);
    setFileName(file.name);
    setIsExtracting(true);
    setError(null);
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
      let fullText = '';
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        fullText += textContent.items.map((item: any) => item.str).join(' ');
      }
      form.setValue('documentText', fullText, { shouldValidate: true });
       toast({
        title: 'PDF Berhasil Diproses',
        description: 'Teks dari PDF telah diekstrak.',
      });
    } catch (err) {
      console.error(err);
      setError('Gagal memproses file PDF. Pastikan file tidak rusak.');
      setFileName('');
      form.setValue('documentFile', null);
    } finally {
      setIsExtracting(false);
    }
  };
  
  const handleUrlBlur = async () => {
    const url = form.getValues('documentUrl');
    if (!url) return;
    
    form.trigger('documentUrl');
    const isUrlValid = await form.trigger('documentUrl');
    if(!isUrlValid) return;


    setIsExtracting(true);
    setError(null);

    // This is a placeholder for a backend call to fetch URL content.
    // In a real app, you would make an API call to a server-side function
    // that can fetch and parse the URL content to bypass CORS issues.
    setTimeout(() => {
        const fakeContent = `Konten dari URL: ${url}. Fitur ini memerlukan backend untuk mengambil data secara nyata untuk melewati batasan CORS. Ini adalah contoh teks yang diekstrak.`;
        form.setValue('documentText', fakeContent, { shouldValidate: true });
        toast({
            title: 'Konten URL Dimuat',
            description: 'Konten dari URL telah berhasil disimulasikan.',
        });
        setIsExtracting(false);
    }, 1500);
  };

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const result = await processContent({
        documentContent: data.documentText!,
        outputType: data.outputType,
        language: data.language,
      });
      setResult(result.processedContent);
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
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="space-y-2">
              <h1 className="font-headline text-3xl font-bold tracking-tight">
                AI Summarizer
              </h1>
              <p className="text-muted-foreground">
                Dapatkan inti dari dokumen apapun dalam sekejap.
              </p>
            </div>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <Tabs value={inputType} onValueChange={(v) => {
                    const newType = v as 'text' | 'pdf' | 'url';
                    setInputType(newType);
                    form.reset();
                    form.setValue('inputType', newType);
                    form.setValue('outputType', 'summary');
                    form.setValue('language', 'Indonesian');
                    setError(null);
                    setResult(null);
                    setFileName('');
                }} className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="text" className="transition-colors duration-200"><FileText className="mr-2 h-4 w-4" />Teks</TabsTrigger>
                    <TabsTrigger value="pdf" className="transition-colors duration-200"><UploadCloud className="mr-2 h-4 w-4"/>PDF</TabsTrigger>
                    <TabsTrigger value="url" className="transition-colors duration-200"><LinkIcon className="mr-2 h-4 w-4"/>URL</TabsTrigger>
                  </TabsList>
                  <TabsContent value="text" className="mt-4">
                    <FormField
                      control={form.control}
                      name="documentText"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Textarea
                              placeholder="Salin dan tempel teks jurnal atau makalah Anda di sini..."
                              className="min-h-[250px] resize-y"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </TabsContent>
                  <TabsContent value="pdf" className="mt-4">
                     <FormField
                        control={form.control}
                        name="documentFile"
                        render={() => (
                        <FormItem>
                            <FormControl>
                                <label className={cn("flex w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/50 p-8 text-center transition-colors duration-200 hover:bg-muted", isExtracting && "cursor-not-allowed")}>
                                    {isExtracting ? <Loader2 className="h-10 w-10 animate-spin text-primary" /> : <UploadCloud className="h-10 w-10 text-muted-foreground" />}
                                    <p className="mt-2 font-semibold text-foreground">
                                        {isExtracting ? 'Mengekstrak teks...' : (fileName || 'Klik untuk mengunggah file PDF')}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        Maks. 10MB
                                    </p>
                                    <Input
                                        type="file"
                                        className="hidden"
                                        accept=".pdf"
                                        onChange={handleFileChange}
                                        disabled={isExtracting}
                                    />
                                </label>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                  </TabsContent>
                  <TabsContent value="url" className="mt-4">
                     <FormField
                        control={form.control}
                        name="documentUrl"
                        render={({ field }) => (
                        <FormItem>
                            <FormControl>
                                <div className="relative">
                                     <Input
                                        placeholder="https://example.com/artikel-ilmiah"
                                        className="text-base pr-12"
                                        {...field}
                                        onBlur={handleUrlBlur}
                                        disabled={isExtracting}
                                    />
                                    {isExtracting && <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 animate-spin text-primary" />}
                                </div>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                  </TabsContent>
                </Tabs>
                
                <div className="grid gap-4 md:grid-cols-2">
                    <FormField
                    control={form.control}
                    name="outputType"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Jenis Output</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger className="transition-colors duration-200 hover:border-primary">
                                <SelectValue placeholder="Pilih jenis output..." />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            <SelectItem value="summary">Ringkasan Umum</SelectItem>
                            <SelectItem value="keyPoints">Poin-Poin Kunci</SelectItem>
                            <SelectItem value="contentIdeas">Ide Konten</SelectItem>
                            </SelectContent>
                        </Select>
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="language"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Bahasa Output</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger className="transition-colors duration-200 hover:border-primary">
                                <SelectValue placeholder="Pilih bahasa..." />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            <SelectItem value="Indonesian">Indonesia</SelectItem>
                            <SelectItem value="English">Inggris</SelectItem>
                            <SelectItem value="Arabic">Arab</SelectItem>
                            </SelectContent>
                        </Select>
                        </FormItem>
                    )}
                    />
                </div>

                <Button type="submit" disabled={isLoading || isExtracting || !form.formState.isValid} className="w-full text-lg font-semibold py-6 transition-transform duration-200 hover:scale-[1.02]">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Memproses...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-5 w-5" />
                      Hasilkan Sekarang
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </div>
          <div className="space-y-6">
            {(isLoading || isExtracting) && !result && (
              <div className="flex h-full min-h-[500px] flex-col items-center justify-center rounded-lg border-2 border-dashed bg-muted/50 p-8 text-center">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="mt-4 text-lg font-semibold">
                  {isLoading ? 'AI sedang menganalisis dokumen Anda...' : 'Mengekstrak konten...'}
                </p>
                <p className="text-muted-foreground">
                  Harap tunggu sejenak, ini mungkin memakan waktu beberapa detik.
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
            {!isLoading && !isExtracting && !result && !error && (
              <div className="flex h-full min-h-[500px] flex-col items-center justify-center rounded-lg border-2 border-dashed bg-muted/50 p-8 text-center">
                <Book className="h-12 w-12 text-muted-foreground" />
                <p className="mt-4 text-lg font-semibold">
                  Hasil Akan Muncul di Sini
                </p>
                <p className="text-muted-foreground">
                  Isi formulir di samping untuk memulai.
                </p>
              </div>
            )}
            {result && <ResultsDisplay result={result} />}
          </div>
        </div>
      </main>
    </div>
  );
}
