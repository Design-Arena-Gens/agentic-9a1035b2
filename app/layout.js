import './globals.css';

export const metadata = {
  title: '100 Online Business Ideas',
  description: 'Curated list of 100 online business ideas plus a downloadable PDF.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
