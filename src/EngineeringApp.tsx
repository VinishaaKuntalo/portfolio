import { Footer } from "./components/layout/Footer";
import { EngineeringBackground } from "./components/sections/EngineeringBackground";
import { EngineeringCapabilities } from "./components/sections/EngineeringCapabilities";
import { EngineeringContact } from "./components/sections/EngineeringContact";
import { EngineeringHero } from "./components/sections/EngineeringHero";
import { EngineeringNav } from "./components/sections/EngineeringNav";
import { EngineeringPhilosophy } from "./components/sections/EngineeringPhilosophy";
import { EngineeringRelatedWork } from "./components/sections/EngineeringRelatedWork";

function EngineeringApp() {
  return (
    <div className="font-sans">
      <EngineeringNav />
      <EngineeringHero />
      <EngineeringBackground />
      <EngineeringCapabilities />
      <EngineeringRelatedWork />
      <EngineeringPhilosophy />
      <EngineeringContact />
      <Footer />
    </div>
  );
}

export default EngineeringApp;
