export type SiteConfig = {
  whatsapp: string
  contactName?: string
  contactRole?: string
  address?: string
  mapsUrl?: string
  mapsEmbedUrl?: string
  hours?: string
  instagram?: string
  tiktok?: string
  email?: string
}

const address =
  'Jl. Cakrawala No.5, Sumbersari, Kec. Lowokwaru, Kota Malang, Jawa Timur 65145'
const encodedAddress = encodeURIComponent(address)

export const siteConfig: SiteConfig = {
  whatsapp: '6287824962012',
  contactName: 'Putri',
  contactRole: 'Customer Service',
  address,
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`,
  mapsEmbedUrl: `https://www.google.com/maps?q=${encodedAddress}&output=embed`,
  hours: '', // diisi saat data client tersedia
  instagram: 'https://www.instagram.com/socia.lgroww/',
  tiktok: '', // diisi saat data client tersedia
  email: '', // diisi saat data client tersedia
}
