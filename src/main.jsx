import { StrictMode, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Navbar from "./components/Navbar.jsx";
import Lottie from "lottie-react";
import lottielottie from "./components/lottie/Sandy_Loading.json";

function RootApp() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false); 
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="w-64 h-64">
          <Lottie animationData={lottielottie} loop={true} autoplay={true} />
          <h1>Hello Jamie, Welcome back</h1>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <App />
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RootApp />
  </StrictMode>
);
