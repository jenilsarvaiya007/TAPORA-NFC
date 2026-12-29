import { Navbar } from "@/components/tapora/Navbar";
import { Footer } from "@/components/tapora/Footer";

export default function Site({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#060709] text-[#F7F6F2]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
