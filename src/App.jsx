import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./views/Home";
import Navigation from "./components/Navigation";
import PhoneSticky from "./components/PhoneSticky";

function App() {
  return (
    <BrowserRouter basename="/strandbergs">
      <Navigation />
      <PhoneSticky />

      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
