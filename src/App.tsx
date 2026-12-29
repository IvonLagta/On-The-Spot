import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Feedback from "./components/Feedback";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Feedback />
      </main>
      <Footer />
    </>
  );
}
