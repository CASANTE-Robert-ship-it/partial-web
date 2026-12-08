
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Categories from "@/components/Categories";
import Products from "@/components/Products";

import "@/components/Hero.css";
import "@/components/Features.css";
import "@/components/Categories.css";
import "@/components/Products.css";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Features />
        <Categories />
        <Products />
      </main>
    </>
  );
}
