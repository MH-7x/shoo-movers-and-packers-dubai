import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>

      <Footer />
    </>
  );
}
