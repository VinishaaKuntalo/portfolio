import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { About } from "./components/sections/About";
import { Contact } from "./components/sections/Contact";
import { Hero } from "./components/sections/Hero";
import { Process } from "./components/sections/Process";
import { Services } from "./components/sections/Services";
import { Work } from "./components/sections/Work";

function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <Work />
      <Process />
      <Services />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
