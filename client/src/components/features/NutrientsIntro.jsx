import React from "react";
import { useNavigate } from "react-router-dom";
import nutrientsintro from '@/images/nutrientsintro.png';

const NutrientsIntro = () => {
  const navigate = useNavigate();

  return (
    <div className="relative text-center bg-black py-0">
      {/* Wrapper for image and button, automatically adjusts size based on the image */}
      <div className="relative inline-block">
        
        {/* Image without transition effect */}
        <img
          src={nutrientsintro}
          alt="Fuel Smart"
          className="mx-auto w-full max-w-4xl"
          style={{
            maxWidth: "100%",   // Image takes up 100% width of its container
            display: "block",   // Ensures image is inline and behaves as block-level
            transform: "scale(1)",  // Ensure this is the base scale
          }}
        />

        {/* Button placed on top of the image with curved edges */}
        <button
          onClick={() => navigate("/nutrients")}
          className="absolute bg-[#dc143c] text-white text-lg px-6 py-3 rounded-full transition-all duration-300 hover:scale-110 hover:bg-[#b31232]"
          style={{
            fontWeight: "bold",
            fontSize: "30px",
            top: "70%",               // Adjust this to place the button vertically
            left: "39%",              // Adjust this to place the button horizontally
            transform: "translate(-50%, -50%)",  // Center the button perfectly
            zIndex: 10,              // Ensure the button stays above the image
            borderRadius: "25px",    // Curved effect with more control
            padding: "10px 20px",
          }}
        >
          Plan Your Diet
        </button>
      </div>
    </div>
  );
};

export default NutrientsIntro;
