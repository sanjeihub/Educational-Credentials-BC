import { HashRouter, Routes, Route } from "react-router-dom";
import HeroSection from "./components/HeroSection";
import IssuerPortal from "./pages/IssuerPortal";
import StudentPortal from "./pages/StudentPortal";
import VerifierPortal from "./pages/VerifierPortal";
import AboutPage from "./pages/AboutPage";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HeroSection />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/issuer" element={<IssuerPortal />} />
        <Route path="/student" element={<StudentPortal />} />
        <Route path="/verifier" element={<VerifierPortal />} />
        <Route path="*" element={<HeroSection />} />
      </Routes>
    </HashRouter>
  );
}


