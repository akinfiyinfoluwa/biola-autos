import { Footer, Navbar } from "@/components";
import CustomThemeProvider from "@/components/theme/CustomThemeProvider";
//@ts-ignore
import "@/styles/globals.css";
import { ReactNode } from "react";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "Biola Autos",
  description: "Buy your best and reliable cars here",
   images: [
      {
        url: '/badge.jpg',
        width: 1200,
        height: 630,
        alt: 'Badge of Biola Autos',
      },]
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="app bg-black text-white">
        <CustomThemeProvider>
          <main>
            <Navbar />
            {children}
          </main>
          <Footer />
          <Toaster position="top-left" reverseOrder={false} />
        </CustomThemeProvider>
      </body>
    </html>
  );
}

