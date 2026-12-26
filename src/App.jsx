import "./App.css";
import Hero from "./components/Hero";
import Cards from "./components/Cards";
import About from "./components/About";
import Cta from "./components/Cta";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      {/* <div className="fixed z-10 bg-bg -left-3 flex w-screen h-min overflow-hidden">
        <img src="/lines.svg" alt="" />
        <img src="/lines.svg" alt="" />
      </div>
      <div className="fixed z-10 bg-bg flex w-screen h-min bottom-0 -left-3 overflow-hidden">
        <img src="/lines.svg" alt="" className="-scale-y-100 -scale-x-100" />
        <img src="/lines.svg" alt="" className="-scale-y-100 -scale-x-100" />
      </div> */}
      <Hero />
      <Cards />
      <About />
      <Cta />
      <Footer />
    </div>
  );
}

export default App;
