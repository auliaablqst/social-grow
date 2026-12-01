import socialMediaManagementImage from '../assets/services/social-media-management.png'
import contentCreationImage from '../assets/services/content-creation.png'
import socialMediaStrategyImage from '../assets/services/social-media-strategy.png'

export type Service = {
  title: string
  description: string
  included: string[]
  image: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
}

export const services: Service[] = [
  {
    title: '01. Social Media Management',
    description:
      'Kelola kehadiran media sosial brand secara konsisten agar tetap terhubung dengan audiens.',
    included: [
      'Perencanaan kalender konten',
      'Penjadwalan dan publikasi konten',
      'Pengelolaan interaksi audiens',
      'Laporan performa bulanan',
    ],
    image: socialMediaManagementImage,
    imageAlt: 'Ilustrasi layanan Social Media Management',
    imageWidth: 1221,
    imageHeight: 1288,
  },
  {
    title: '02. Content Creation',
    description:
      'Konten kreatif yang selaras dengan karakter brand dan kebutuhan audiens.',
    included: [
      'Ide dan konsep konten',
      'Desain visual untuk media sosial',
      'Caption dan copywriting',
      'Penyesuaian format per platform',
    ],
    image: contentCreationImage,
    imageAlt: 'Ilustrasi layanan Content Creation',
    imageWidth: 1237,
    imageHeight: 1272,
  },
  {
    title: '03. Social Media Strategy',
    description:
      'Strategi berbasis tujuan brand untuk memperkuat jangkauan dan pertumbuhan digital.',
    included: [
      'Basic: Analisis Akun dan Identifikasi Target Audiens',
      'Standard: Analisis Akun, Riset Kompetitor, Target Audiens',
      'Premium: Analisis Akun, Riset Kompetitor, Target Audiens, dan Content Pillar',
    ],
    image: socialMediaStrategyImage,
    imageAlt: 'Ilustrasi layanan Social Media Strategy',
    imageWidth: 1221,
    imageHeight: 1289,
  },
]
