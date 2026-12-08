import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Molecular Nutrition Quiz | امتحان التغذية الجزيئية',
  description: 'Molecular Nutrition Question Bank - 246 Questions | بنك أسئلة التغذية الجزيئية',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased">{children}</body>
    </html>
  )
}
