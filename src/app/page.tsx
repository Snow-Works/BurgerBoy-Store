import About from "@/components/sections/About";
import Hero from "@/components/sections/Hero";
import JoinClub from "@/components/sections/JoinClub";
import Marquee from "@/components/sections/Marquee";
import Menu from "@/components/sections/Menu";

export default function HomePage() {
  return (
    // tabIndex={-1}: can be focused by code (the skip link), but is not in the Tab order
    <main id="main" tabIndex={-1}>
      <Hero />
      <Marquee />
      <Menu />
      <About />
      <JoinClub />
    </main>
  );
}