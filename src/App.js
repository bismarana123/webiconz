import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Header from "./Components/Header";
import Navbar from "./Components/Navbar";

import Home from './Components/Homepage/Home';
// import Services from './Services';
// import Portfolio from './Portfolio';
// import About from './About';
// import Blog from './Blog';
// import Contact from './Contact';

const App = () => {
  return (
    <Router >
      <Header />
      <Navbar />
      <div>
        {" "}
        {/* Adjust as necessary */}
        <Routes>
          <Route path="/home" element={<Home />} />
          {/* <Route path="/services" element={<Services />} /> */}
          {/* <Route path="/portfolio" element={<Portfolio />} /> */}
          {/* <Route path="/about" element={<About />} /> */}
          {/* <Route path="/blog" element={<Blog />} /> */}
          {/* <Route path="/contact" element={<Contact />} /> */}
        </Routes>
      </div>
    </Router>
  );
};

export default App;
