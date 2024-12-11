import type { Metadata } from "next";
import Favicon from "@/app/logo.png";

import "animate.css";
import "./app.css";
import "./globals.css";
import "./slick/slick.css";
import "./slick/slick-theme.css";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import Subscribe from "./components/subscriptionBox/Subscribe";

import { ReactQueryProvider } from "./utils/queryProvider";
import { IndicatorContextProvider } from "./context/IndicatorContext";

export const metadata: Metadata = {
  title: "ADFI Portal",
  description: "Africa Digital Financial Inclusion Facility",
  icons: [{ rel: "icon", url: Favicon.src }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <ReactQueryProvider>
        <IndicatorContextProvider>
          <body>
            <Header />
            {children}
            <Subscribe />
            <Footer />
          </body>
        </IndicatorContextProvider>
      </ReactQueryProvider>
    </html>
  );
}
