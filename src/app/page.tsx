import About from "@/components/sections/About";
import Hero from "@/components/sections/Hero";
import JoinClub from "@/components/sections/JoinClub";
import Marquee from "@/components/sections/Marquee";
import Menu from "@/components/sections/Menu";

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <Marquee />
      <Menu />
      <About />
      <JoinClub />
    </main>
  );
}