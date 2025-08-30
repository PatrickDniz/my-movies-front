import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import dynamic from "next/dynamic";
import "../globals.css";
import StyledComponentsRegistry from "@/lib/resgistry";
import { Providers } from "../providers";

const D = {
  Header: dynamic(() =>
    import("@/components/header").then(({ Header }) => Header)
  ),
  Footer: dynamic(() =>
    import("@/components/footer").then(({ Footer }) => Footer)
  ),
};

const roboto = Roboto({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "My movies",
  description: "Seu app de gestão de filmes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={roboto.className}>
        <Providers>
          <StyledComponentsRegistry>
            <D.Header />
            <main>{children}</main>
            <D.Footer />
          </StyledComponentsRegistry>
        </Providers>
      </body>
    </html>
  );
}
