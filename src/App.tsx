import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Preloader } from "@/components/Preloader";
import { Recognition } from "@/components/Recognition";
import { Stack } from "@/components/Stack";
import { Statement } from "@/components/Statement";
import { Work } from "@/components/Work";
import { Cursor, ScrollProgress } from "@/components/primitives";

export default function App() {
  return (
    <div className="grain relative min-h-screen bg-ink">
      <Preloader />
      <ScrollProgress />
      <Cursor />
      <Nav />

      <main>
        <Hero />
        <Statement />
        <Work />
        <Recognition />
        <Stack />
        <About />
        <Gallery />
        <Contact />
      </main>
    </div>
  );
}
