import "./globals.css";

export const metadata = {
  title: "Random Number Cannon",
  description: "A minimal Stitch practice app built from the first verified screen."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
