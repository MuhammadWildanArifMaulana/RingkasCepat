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
      'Tempel teks, unggah PDF, atau masukkan URL. Kami mendukung semua format utama untuk kemudahan Anda.',
  },
  {
    step: 2,
    title: 'Pilih & Proses AI',
    description:
      'Pilih jenis output (ringkasan, poin kunci, T&J) dan bahasa. Teknologi AI kami akan menganalisis kontennya.',
  },
  {
    step: 3,
    title: 'Dapatkan Hasil Instan',
    description:
      'Lihat hasil ringkasan yang terstruktur rapi. Siap disalin, diunduh, atau dibagikan dengan mudah.',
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
          className="container mx-auto px-4 py-20 text-center sm:py-24 md:py-32"
        >
          <div className="mb-4">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
              Senjata Rahasia Pejuang Skripsi
            </span>
          </div>
          <h1 className="mb-6 font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Ringkas Jurnal Ilmiah
            <br />
            <span className="text-primary">dari Jam ke Detik.</span>
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground md:text-xl">
            Tinggalkan stres membaca jurnal panjang. RingkasCepat adalah asisten riset AI Anda untuk literature review tanpa begadang.
          </p>
          <Button asChild size="lg" className="font-bold transition-transform duration-200 hover:scale-105">
            <Link href="/summarize">
              Coba Gratis Sekarang <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:mt-24">
            <Card className="transform overflow-hidden text-left shadow-lg transition-transform duration-300 hover:-translate-y-2">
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
                    className="w-full rounded-md border-2 border-dashed border-border"
                    data-ai-hint={heroDocImage.imageHint}
                  />
                )}
              </CardContent>
            </Card>
            <Card className="transform overflow-hidden text-left shadow-lg transition-transform duration-300 hover:-translate-y-2">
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
                    className="w-full rounded-md border-2 border-border"
                    data-ai-hint={heroSummaryImage.imageHint}
                  />
                )}
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="features" className="bg-muted py-20 sm:py-24">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
                Asisten AI untuk Literature Review Sempurna
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                Fitur canggih kami dirancang khusus untuk mempercepat alur kerja
                akademik Anda.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {features.map((feature, index) => (
                <Card key={index} className="text-center transition-shadow duration-300 hover:shadow-xl">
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

        <section id="workflow" className="py-20 sm:py-24">
          <div className="container mx-auto px-4">
            <div className="mb-16 text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
                Hanya dalam 3 Langkah Mudah
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                Mulai meringkas dalam waktu kurang dari satu menit.
              </p>
            </div>
            <div className="relative">
              <div
                className="absolute top-8 left-1/2 -ml-px h-[calc(100%-4rem)] w-px bg-border md:left-1/4 md:ml-0 md:h-px md:w-1/2 md:top-8"
                aria-hidden="true"
              ></div>
              <div className="relative grid grid-cols-1 gap-y-12 md:grid-cols-3 md:gap-x-8">
                {workflowSteps.map((step) => (
                  <div key={step.step} className="text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-primary bg-background font-headline text-2xl font-bold text-primary">
                      {step.step}
                    </div>
                    <h3 className="mb-2 font-headline text-xl font-semibold">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground max-w-xs mx-auto">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="support" className="bg-muted py-20 sm:py-24">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
                Dukung RingkasCepat
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                Jika Anda merasa terbantu, dukung pengembangan RingkasCepat agar tetap gratis dan terus berkembang.
              </p>
            </div>
            <div className="flex justify-center">
                <a href="https://trakteer.id/jzs8sebcgqzptjnnwsvm" target="_blank" rel="noopener noreferrer">
                    <img 
                        id="wse-buttons-preview" 
                        src="https://edge-cdn.trakteer.id/images/embed/trbtn-red-1.png?v=14-05-2025" 
                        height="40" 
                        style={{ border: '0px', height: '40px' }} 
                        alt="Trakteer Saya" 
                    />
                </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
