import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "../../globals.css";
import StyledComponentsRegistry from "@/lib/resgistry";
import { Providers } from "../../providers";
import dynamic from "next/dynamic";

const roboto = Roboto({ subsets: ["latin"] });
const D = {
  Footer: dynamic(() =>
    import("@/components/footer").then(({ Footer }) => Footer)
  ),
};

export const metadata: Metadata = {
  title: "My movies",
  description: "Seu app de gestão de filmes",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={roboto.className}>
        <Providers>
          <StyledComponentsRegistry>
            <main>{children}</main>
            <D.Footer />
          </StyledComponentsRegistry>
        </Providers>
      </body>
    </html>
  );
}
