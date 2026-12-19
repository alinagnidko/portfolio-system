// The admin has its own root layout: no site header, footer or background, only Keystatic on the whole screen.
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
