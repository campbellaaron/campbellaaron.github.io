import "./App.scss";
import Navbar from "./components/NavBar/navbar";
import Intro from "./components/Intro/intro";
import About from "./components/About/about";
import Portfolio from "./components/Portfolio/portfolio";
import Contact from "./components/Contact/contact";
import Experience from "./components/Experience/experience";
import Footer from "./components/Footer/footer";

import { getPortfolioView } from "./portfolioViews";

export default function App() {
  const view = getPortfolioView(window.location.search);
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar view={view} />
      <main id="main-content" tabIndex={-1}>
        <Intro view={view} />
        <Portfolio view={view} />
        <About />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
