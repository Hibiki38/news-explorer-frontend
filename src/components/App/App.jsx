import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "../Header/Header";
import Main from "../Main/Main";
import SavedNews from "../SavedNews/SavedNews";
import About from "../About/About";
import Footer from "../Footer/Footer";

import LoginModal from "../LoginModal/LoginModal";
import RegisterModal from "../RegisterModal/RegisterModal";

import Preloader from "../Preloader/Preloader";

import heroImage from "../../images/main-image.jpg";

import "./App.css";

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [activeModal, setActiveModal] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="app">
      {/* Preloader */}
      {isLoading && <Preloader />}

      {/* Login Modal */}
      {activeModal === "signin" && (
        <LoginModal
          onClose={() => setActiveModal("")}
          onSwitch={() => setActiveModal("signup")}
          onLoginSuccess={() => {
            setIsLoggedIn(true);
            setActiveModal("");
          }}
        />
      )}

      {/* Register Modal */}
      {activeModal === "signup" && (
        <RegisterModal
          onClose={() => setActiveModal("")}
          onSwitch={() => setActiveModal("signin")}
          onRegisterSuccess={() => {
            setIsLoggedIn(true);
            setActiveModal("");
          }}
        />
      )}

      {/* HERO WRAPPER */}
      <div className="hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <Header
          onLoginClick={() => setActiveModal("signin")}
          isLoggedIn={isLoggedIn}
        />

        <Routes>
          <Route path="/" element={<Main setIsLoading={setIsLoading} />} />

          {isLoggedIn && <Route path="/saved-news" element={<SavedNews />} />}

          <Route path="/about" element={<About />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;
