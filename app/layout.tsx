import "./globals.css";
 
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <h1 className="w-full flex justify-center"> jiijiji</h1>
        {children}
      </body>
    </html>
  );
}