import { useState } from "react";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { ConstructForge } from "./components/ConstructForge";
import { SuitForge } from "./components/SuitForge";
import { Bases } from "./components/Bases";
import { RingBearers } from "./components/RingBearers";
import { Invasion } from "./components/Invasion";
import { Miraculous } from "./components/Miraculous";
import { InstallGuide } from "./components/InstallGuide";
import { FilePackage } from "./components/FilePackage";
import { Changelog } from "./components/Changelog";
import { Faq } from "./components/Faq";
import { Footer } from "./components/Footer";
import { DownloadModal } from "./components/DownloadModal";

export default function App() {
  const [downloadOpen, setDownloadOpen] = useState(false);
  const openDownload = () => setDownloadOpen(true);

  return (
    <div className="min-h-screen bg-void text-white">
      <Nav onDownload={openDownload} />
      <main>
        <Hero onDownload={openDownload} />
        <Features />
        <ConstructForge />
        <SuitForge />
        <Bases />
        <RingBearers />
        <Invasion />
        <Miraculous />
        <InstallGuide onDownload={openDownload} />
        <FilePackage />
        <Changelog />
        <Faq />
      </main>
      <Footer onDownload={openDownload} />
      <DownloadModal open={downloadOpen} onClose={() => setDownloadOpen(false)} />
    </div>
  );
}
