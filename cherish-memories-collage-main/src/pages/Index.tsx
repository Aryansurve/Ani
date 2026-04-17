import { useState, useCallback } from "react";
import WelcomeIntro from "@/components/WelcomeIntro";
import HeroSection from "@/components/HeroSection";
import FeaturedCouple from "@/components/FeaturedCouple";
import InvitationMessage from "@/components/InvitationMessage";
import EventDetails from "@/components/EventDetails";
import CountdownTimer from "@/components/CountdownTimer";
import PhotoGallery from "@/components/PhotoGallery";
import MapSection from "@/components/MapSection";
import RSVPSection from "@/components/RSVPSection";
import Footer from "@/components/Footer";
import FloatingHearts from "@/components/FloatingHearts";
import MusicToggle from "@/components/MusicToggle";

const Index = () => {
  const [introComplete, setIntroComplete] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  return (
    <>
      <WelcomeIntro onComplete={handleIntroComplete} />
      {introComplete && (
        <>
          <FloatingHearts />
          <MusicToggle />
        </>
      )}
      <main>
        <HeroSection />
        <FeaturedCouple />
        <InvitationMessage />
        <EventDetails />
        <CountdownTimer />
        <PhotoGallery />
        <MapSection />
        <RSVPSection />
        <Footer />
      </main>
    </>
  );
};

export default Index;
