import type { Metadata } from "next";
import { Ubuntu } from "next/font/google";
import "./globals.css";
import { Toaster } from 'sonner';
import PageTransition from "./components/providers/PageTransition";
import BottomNav from "./components/navigation/BottomNav";

const ubuntu = Ubuntu({ 
  weight: ['400', '700'], 
  subsets: ['latin'],
  variable: '--font-ubuntu' 
});

export const metadata = {
  title: "SWAP DIY",
  description: "Do it yourself",
  icons: {
    icon: '/safaricom.ico', 
    shortcut: '/safaricom.png',
    apple: '/safaricom.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`light ${ubuntu.variable}`}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght@100..700,0..1"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background-light font-display">
        <PageTransition>{children}</PageTransition>
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
