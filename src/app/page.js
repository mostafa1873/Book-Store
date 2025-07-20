import Faq from "@/components/Faq";
import Filter from "@/components/Filter";
import Hero from "@/components/Hero";
import Mobile from "@/components/Mobile";

import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Hero />
      <Mobile />
      <Filter />
      <Faq />
    </div>
  );
}
