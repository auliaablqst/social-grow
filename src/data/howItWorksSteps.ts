export type HowItWorksStep = {
  title: string
  description: string
}

export const howItWorksSteps = [
  {
    title: 'Consultation',
    description: 'Memahami kebutuhan, karakter, dan tujuan bisnis klien.',
  },
  {
    title: 'Planning',
    description: 'Menyusun konsep, strategi, dan perencanaan konten.',
  },
  {
    title: 'Creation',
    description: 'Membuat desain dan konten sesuai identitas brand.',
  },
  {
    title: 'Evaluation',
    description: 'Melakukan revisi, publikasi, dan evaluasi hasil.',
  },
] satisfies HowItWorksStep[]
