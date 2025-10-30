import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ArrowRight,
  CheckCircle,
  Feather,
  FileText,
  Lightbulb,
  Zap,
} from 'lucide-react';
import MarketingHeader from '@/components/marketing-header';
import Footer from '@/components/footer';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const features = [
  {
    icon: <Zap className="h-8 w-8 text-primary" />,
    title: 'Hemat Waktu, Bukan Pemahaman',
    description:
      'Dapatkan inti dari jurnal atau makalah dalam hitungan detik, bukan jam. Hemat hingga 80% waktu riset skripsi Anda.',
  },
  {
    icon: <Lightbulb className="h-8 w-8 text-primary" />,
    title: 'Akurasi AI Khusus Akademik',
    description:
      'AI kami dilatih untuk mengidentifikasi hipotesis, metodologi, dan temuan kunci, memastikan Anda tidak kehilangan informasi vital.',
  },
  {
    icon: <Feather className="h-8 w-8 text-primary" />,
    title: 'Dari PDF Padat ke Poin Kunci',
    description:
      'Ekstrak poin-poin penting dalam bentuk bullet point yang mudah dicerna. Ideal untuk membuat catatan dan literature review.',
  },
];

const workflowSteps = [
  {
    step: 1,
    title: 'Unggah Dokumen',
    description:
      'Salin dan tempel konten dokumen Anda ke dalam editor kami. Mendukung teks dari PDF, DOCX, dan lainnya.',
  },
  {
    step: 2,
    title: 'Proses AI',
    description:
      'Teknologi AI canggih kami menganalisis dan membedah struktur teks untuk menemukan informasi paling relevan.',
  },
  {
    step: 3,
    title: 'Dapatkan Rangkuman',
    description:
      'Lihat hasil ringkasan tersegmentasi dan poin-poin kunci. Siap disalin, diunduh, atau diubah menjadi flashcard.',
  },
];

export default function Home() {
  const heroDocImage = PlaceHolderImages.find((img) => img.id === 'hero-doc');
  const heroSummaryImage = PlaceHolderImages.find(
    (img) => img.id === 'hero-summary'
  );

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <MarketingHeader />
      <main className="flex-1">
        <section
          id="hero"
          className="container mx-auto px-4 py-20 text-center"
        >
          <div className="mb-4">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">
              Senjata Rahasia Pejuang Skripsi
            </span>
          </div>
          <h1 className="mb-6 font-headline text-5xl font-bold tracking-tight md:text-6xl lg:text-7xl">
            Ringkas Jurnal Ilmiah
            <br />
            <span className="text-primary">dari Jam ke Detik.</span>
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground md:text-xl">
            Tinggalkan stres membaca jurnal panjang. RingkasCepat adalah asisten riset AI Anda untuk literature review tanpa begadang.
          </p>
          <Button asChild size="lg" className="font-bold">
            <Link href="/summarize">
              Coba Gratis Sekarang <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:mt-24">
            <Card className="overflow-hidden text-left">
              <CardHeader>
                <CardTitle className="font-headline">Dokumen Asli</CardTitle>
                <CardDescription>
                  Teks padat dan butuh waktu lama untuk dibaca.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {heroDocImage && (
                  <Image
                    src={heroDocImage.imageUrl}
                    alt="Original dense document"
                    width={600}
                    height={400}
                    className="rounded-md border-2 border-dashed border-border"
                    data-ai-hint={heroDocImage.imageHint}
                  />
                )}
              </CardContent>
            </Card>
            <Card className="overflow-hidden text-left">
              <CardHeader>
                <CardTitle className="font-headline">
                  Rangkuman RingkasCepat
                </CardTitle>
                <CardDescription>
                  Singkat, terstruktur, dan langsung ke intinya.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {heroSummaryImage && (
                  <Image
                    src={heroSummaryImage.imageUrl}
                    alt="Structured summary"
                    width={600}
                    height={400}
                    className="rounded-md border-2 border-border"
                    data-ai-hint={heroSummaryImage.imageHint}
                  />
                )}
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="features" className="bg-muted py-20">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <h2 className="font-headline text-4xl font-bold tracking-tight">
                Asisten AI untuk Literature Review Sempurna
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                Fitur canggih kami dirancang khusus untuk mempercepat alur kerja
                akademik Anda.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {features.map((feature, index) => (
                <Card key={index} className="text-center">
                  <CardHeader>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                      {feature.icon}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <h3 className="mb-2 font-headline text-xl font-semibold">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="workflow" className="py-20">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <h2 className="font-headline text-4xl font-bold tracking-tight">
                Hanya dalam 3 Langkah Mudah
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                Mulai meringkas dalam waktu kurang dari satu menit.
              </p>
            </div>
            <div className="relative grid grid-cols-1 gap-8 md:grid-cols-3">
              <div className="absolute top-1/2 left-0 hidden w-full -translate-y-1/2 md:block">
                <svg
                  width="100%"
                  height="2"
                  viewBox="0 0 100 2"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="stroke-current text-border"
                >
                  <line
                    x1="0"
                    y1="1"
                    x2="100"
                    y2="1"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                </svg>
              </div>
              {workflowSteps.map((step) => (
                <div key={step.step} className="relative z-10 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-primary bg-background font-headline text-2xl font-bold text-primary">
                    {step.step}
                  </div>
                  <h3 className="mb-2 font-headline text-xl font-semibold">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="bg-muted py-20">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <h2 className="font-headline text-4xl font-bold tracking-tight">
                Pilih Paket yang Tepat untuk Anda
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                Mulai gratis, lalu upgrade saat Anda butuh lebih banyak.
              </p>
            </div>
            <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2">
              <Card className="flex flex-col">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">
                    Gratis
                  </CardTitle>
                  <CardDescription>
                    Untuk mencoba dan penggunaan sesekali.
                  </CardDescription>
                  <p className="pt-4 font-headline text-4xl font-bold">
                    Rp 0<span className="text-lg font-normal">/bulan</span>
                  </p>
                </CardHeader>
                <CardContent className="flex-1">
                  <ul className="space-y-3">
                    <li className="flex items-center">
                      <CheckCircle className="mr-2 h-5 w-5 text-accent" />5
                      Unggahan Dokumen/Bulan
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="mr-2 h-5 w-5 text-accent" />
                      Ringkasan Tersegmentasi
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="mr-2 h-5 w-5 text-accent" />
                      Ekstraksi Poin Kunci
                    </li>
                  </ul>
                </CardContent>
                <div className="p-6 pt-0">
                  <Button asChild className="w-full">
                    <Link href="/signup">Mulai Gratis</Link>
                  </Button>
                </div>
              </Card>
              <Card className="relative flex flex-col border-2 border-primary">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 transform rounded-full bg-primary px-4 py-1 text-sm font-semibold text-primary-foreground">
                  Paling Populer
                </div>
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">
                    Premium
                  </CardTitle>
                  <CardDescription>
                    Untuk mahasiswa dan peneliti aktif.
                  </CardDescription>
                  <p className="pt-4 font-headline text-4xl font-bold">
                    Rp 49k<span className="text-lg font-normal">/bulan</span>
                  </p>
                </CardHeader>
                <CardContent className="flex-1">
                  <ul className="space-y-3">
                    <li className="flex items-center font-semibold">
                      <CheckCircle className="mr-2 h-5 w-5 text-accent" />
                      Unggahan Tanpa Batas
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="mr-2 h-5 w-5 text-accent" />
                      Ringkasan Tersegmentasi
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="mr-2 h-5 w-5 text-accent" />
                      Ekstraksi Poin Kunci
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="mr-2 h-5 w-5 text-accent" />
                      Flashcard Otomatis
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="mr-2 h-5 w-5 text-accent" />
                      Riwayat Rangkuman
                    </li>
                  </ul>
                </CardContent>
                <div className="p-6 pt-0">
                  <Button asChild className="w-full" variant="default">
                    <Link href="/signup">Pilih Premium</Link>
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
