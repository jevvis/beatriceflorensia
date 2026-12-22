import type { Metadata } from 'next'
import { Anton, Manrope } from 'next/font/google'
import './globals.css'

const judul = Anton({ subsets: ['latin'], weight: '400', variable: '--judul' })
const huruf = Manrope({ subsets: ['latin'], weight: ['400', '500', '700', '800'], variable: '--huruf' })

export const metadata: Metadata = {
  title: 'Beatrice Florensia Layen | Portofolio Perawat 2026',
  description: 'Portofolio Beatrice Florensia Layen, perawat lulusan Profesi Ners ITKES Wiyata Husada Samarinda: praktik klinis di rumah sakit, klinik, dan puskesmas.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className={`${judul.variable} ${huruf.variable}`}>{children}</body>
    </html>
  )
}
