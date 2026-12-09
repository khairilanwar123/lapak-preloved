import './globals.css';

export const metadata = {
  title: 'Lapak Preloved - Katalog Thrift Store',
  description: 'Tugas Cloud Computing: deploy aplikasi web di PaaS Vercel',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
