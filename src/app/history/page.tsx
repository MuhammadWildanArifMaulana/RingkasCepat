import AppHeader from '@/components/app-header';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal } from 'lucide-react';
import Link from 'next/link';

const summaries = [
  {
    id: 1,
    title:
      'The Impact of Artificial Intelligence on Academic Research: A Comprehensive Review',
    date: '2024-05-10',
    tags: ['AI', 'Review'],
  },
  {
    id: 2,
    title: 'Quantum Computing and Its Potential for Cryptography',
    date: '2024-05-08',
    tags: ['Quantum', 'Crypto'],
  },
  {
    id: 3,
    title: 'A Study on the Efficacy of Flipped Classroom Models in Higher Education',
    date: '2024-05-05',
    tags: ['Education', 'Pedagogy'],
  },
  {
    id: 4,
    title: 'Metabolic Pathways in extremophilic Archaea',
    date: '2024-05-02',
    tags: ['Biology', 'Microbiology'],
  },
  {
    id: 5,
    title:
      'Generative Adversarial Networks: A Survey of Recent Architectures and Applications',
    date: '2024-04-28',
    tags: ['GANs', 'Deep Learning'],
  },
];

export default function HistoryPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="font-headline text-3xl font-bold tracking-tight">
              Riwayat Rangkuman
            </h1>
            <p className="text-muted-foreground">
              Akses kembali semua dokumen yang pernah Anda proses.
            </p>
          </div>
          <Button asChild>
            <Link href="/summarize">Buat Rangkuman Baru</Link>
          </Button>
        </div>

        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Judul Dokumen</TableHead>
                <TableHead className="hidden md:table-cell">Tanggal</TableHead>
                <TableHead className="hidden lg:table-cell">Tags</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {summaries.map((summary) => (
                <TableRow key={summary.id}>
                  <TableCell className="font-medium max-w-sm truncate">
                    {summary.title}
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">
                    {summary.date}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    <div className="flex gap-1">
                      {summary.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          aria-haspopup="true"
                          size="icon"
                          variant="ghost"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Lihat</DropdownMenuItem>
                        <DropdownMenuItem>Unduh</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          Hapus
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </main>
    </div>
  );
}
