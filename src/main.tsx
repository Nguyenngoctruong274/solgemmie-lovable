import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { FeaturedCollection } from "@/components/FeaturedCollection";
import { JadeLookbook } from "@/components/JadeLookbook";
import { StoryBanner } from "@/components/StoryBanner";
import { PolicySection } from "@/components/PolicySection";
import "./styles.css";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main>
        <Hero />
        <FeaturedCollection />
        <JadeLookbook />
        <StoryBanner />
        <PolicySection />
      </main>
      <Footer />
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
