import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Home from "./components/home";
import Contact from "./components/contact";
import Price from "./components/price";
import Program from "./components/program";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path ="/price" element ={<Price/>}/>
        <Route path ="/program" element ={<Program/>}/>
      </Routes>
    </>
  );
}

export default App;
