import React from "react";
import Navbar from "@/components/constant/Navbar";
import Footer from "@/components/constant/Footer";
import bgimg from "@/images/bgimg.jpg"; // Replace with your image path
import { useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import Scroll from "@/components/design/Steps";
import News from "@/components/features/News";
import Train from "@/components/features/TainingIntro"; // Correctly import the video page
import NutrientsIntro from "@/components/features/NutrientsIntro";
import '@google/model-viewer';

const Homepage = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-black">
      <div className="w-full h-screen">
        {/* Navbar included within Homepage so it shares the background */}
        <div className="absolute top-0 left-0 right-0 z-50 pointer-events-auto">
          <Navbar />
        </div>

        {/* Background Image */}
        <div
          className="absolute inset-0 w-full h-full z-10"
          style={{ pointerEvents: "none" }}
        >
          {/* Background Image with reduced opacity */}
          <img
            src={bgimg}
            alt="Background"
            className="w-full h-screen object-cover"
            style={{ opacity: 0.95 }} // Reduced opacity for the image
          />
        </div>

        {/* Text and Button */}
        <div className="absolute inset-0 flex justify-center items-center z-20 flex-col mt-20">
          <h1
            style={{
              fontSize: "100px", // Increase the font size manually
              fontWeight: "bold",
              color: "white",
              textAlign: "center",
              fontFamily: "'Georgia', serif", // Apply Georgia font
            }}
          >
            Ready to Elevate Your Game?
          </h1>

          {/* Button Below the Text */}
          <button
            onClick={() => navigate("/register")}
            style={{
              fontFamily: "'Times', 'Times New Roman', serif",
              fontSize: "40px", // Increase the font size manually
              fontWeight: "bold",
              color: "white", // White text color
              border: "2px solid transparent", // Transparent border initially
              padding: "12px 40px", // Button padding
              borderRadius: "8px", // Rounded corners
              cursor: "pointer", // Pointer cursor on hover
              transition: "all 0.3s ease-in-out", // Smooth transition for hover effect
              backgroundColor: "transparent", // Transparent background initially
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "crimson"; // Background becomes crimson on hover
              e.target.style.borderColor = "crimson"; // Border becomes crimson on hover
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "transparent"; // Background reverts to transparent
              e.target.style.borderColor = "transparent"; // Border reverts to transparent
            }}
          >
            Join Now
          </button>
        </div>
      </div>
      <div className="bg-[#181717]">
        <br />
        <br />
        {/* New Text Below the Image Section */}
        
        <div
          className="w-full flex flex-col justify-center bg-[#181717] items-center text-center"
          style={{
            fontFamily: "'Times', 'Times New Roman', serif",
            fontSize: "70px",
            fontWeight: "bold",
            color: "white",
            letterSpacing: "2px",
          }}
        >
          <span>
            Scout <span style={{ color: "crimson" }}>ELITE</span> players near
            you
          </span>

          {/* Wrapping "build your dream team" and the search icon in a flex container */}
          <div className="flex items-center gap-4 mb-10">
            <span>build your dream team</span>
            <button
              onClick={() => navigate("/register")}
              style={{
                fontSize: "30px",
                color: "white",
                backgroundColor: "transparent",
                padding: "10px",
                borderRadius: "8px",
                cursor: "pointer",
                transition: "all 0.3s ease-in-out",
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = "crimson";
                e.target.style.borderColor = "transparent";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "transparent";
                e.target.style.borderColor = "transparent";
              }}
            >
              <FaSearch />
            </button>
          </div>
        </div>
        <Scroll />
      </div>

      {/* Train Component (BackgroundVideoPage) */}
      <div className="relative z-30"> {/* Ensure the video is above the background */}
        <NutrientsIntro />
      </div>
      <div className="relative z-30"> {/* Ensure the video is above the background */}
        <Train />
      </div>
      <div style={{
      display: 'flex',
      backgroundColor: "black",
      width: '100%',
      height: '500px'
    }}>
      {/* Left: 3D Model */}
      <div style={{ flex: 1, position: 'relative' }}>
        <model-viewer
          src="/models/knee.glb"  // Ensure the file exists in public/models/
          alt="3D Knee Model"
          auto-rotate
          camera-controls
          style={{ width: '100%', height: '100%' }}
        ></model-viewer>
      </div>

      {/* Right: Text */}
      <div
      className='' 
      style={{
          fontFamily: "'Georgia', serif",
          fontWeight:"bolder",
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',  // To stack the text and button vertically
          color: 'white',
          fontSize: '80px',
          textAlign: 'center'
      }}>
        Conquer your injury

        {/* Try Now Button */}
        <button
        className="rounded-full"
        onClick={() => navigate("/injury")}
        style={{
            fontFamily: 'monospace',
            fontSize: '24px',
            color: 'white',
            backgroundColor: 'transparent',
            border: '2px solid white',
            padding: '10px 20px',
            marginTop: '20px',
            cursor: 'pointer',
            transition: 'color 0.3s, border-color 0.3s',
            borderRadius: '25px',  // Added custom rounded corners
        }}
        onMouseEnter={(e) => {
            e.target.style.backgroundColor = 'crimson';
            e.target.style.borderColor = 'crimson';
        }}
        onMouseLeave={(e) => {
            e.target.style.backgroundColor = 'transparent';
            e.target.style.borderColor = 'transparent';
        }}
        >
        Try Now
        </button>
      </div>
    </div>
      <News />
      <Footer />
    </div>
  );
};

export default Homepage;
