import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function Shell({ children, hero = false }: { children: ReactNode; hero?: boolean }) {
  return (
    <div className={hero ? "min-h-screen gradient-hero" : "min-h-screen"}>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
