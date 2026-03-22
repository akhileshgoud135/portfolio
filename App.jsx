import { Route, Routes } from "react-router-dom";
import About from "./components/About";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Home from "./components/Home";
import Nav from "./components/nav";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import RoutesPage from "./routes/RoutesPage";
import "./App.css";

function App() {
  console.log("hii");

  return (
    <div className="">
      {/* <RoutesPage/> */}
      {/* <RoutesPage/> */}
      <Nav />
      <Home />
      {/* <Routes>
        <Route path="/" element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="skills" element={<Skills />} />
        <Route path="projects" element={<Projects />} />
        <Route path="certificates" element={<Certificates />} />
        <Route path="contact" element={<Contact />} />
    </Routes> */}
      <About />
      <Skills />
      <Projects />
      <Certificates />
      <Contact />
    </div>
  );
}

export default App;
