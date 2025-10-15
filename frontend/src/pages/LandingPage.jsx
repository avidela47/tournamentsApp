import React, { useEffect } from "react";
import logo from "../assets/logo.png";
import bienvenidaImg from "../assets/bienvenida.png";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const navigate = useNavigate();
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);
  const imgRef = useRef(null);

  return (
  <div className="fixed inset-0 w-full h-full flex items-center justify-center m-0 p-0" style={{background: 'radial-gradient(circle at 50% 40%, #2a1847 60%, #1a0f29 100%)', minHeight: '100vh'}}>
      <img
        src={bienvenidaImg}
        alt="Super League7 logo"
        className="w-full h-full max-w-screen-sm max-h-screen object-contain cursor-pointer drop-shadow-xl"
        onClick={() => navigate('/login')}
      />
    </div>
  );
};

export default LandingPage;
