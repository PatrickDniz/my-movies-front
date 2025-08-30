import dynamic from "next/dynamic";

const D = {
  Navbar: dynamic(() =>
    import("@/components/navbar").then(({ Navbar }) => Navbar)
  ),
};

export function Header() {
  return (
    <header>
      <D.Navbar />
    </header>
  );
}
