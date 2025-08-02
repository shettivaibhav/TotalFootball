import React from 'react';
import train from '@/images/train1.mp4';
import { useNavigate } from "react-router-dom";

const BackgroundVideoPage = () => {
  const navigate = useNavigate();
  return (
    <div style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      {/* Background Video */}
      <video
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: -1, // Ensures it stays behind the overlay
        }}
        autoPlay
        loop
        muted
      >
        <source src={train} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Black Overlay with Low Opacity */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.5)', // Adjust opacity as needed
          zIndex: -1, // Ensures it’s above the video but below other content
        }}
      ></div>

      {/* Centered Text and Button */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
          color: 'white',
        }}
      >
        <h1
          style={{
            fontSize: '5rem',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            letterSpacing: '3px',
            marginBottom: '20px',
          }}
        >
          Train to Conquer
        </h1>

        {/* Step In Button */}
        <button
          style={{
            padding: '15px 40px',
            fontSize: '1.5rem',
            fontWeight: 'bold',
            backgroundColor: 'transparent',
            color: 'white',
            border: '2px solid white',
            borderRadius: '5px',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = 'white', e.target.style.color = 'black')}
          onMouseOut={(e) => (e.target.style.backgroundColor = 'transparent', e.target.style.color = 'white')}
          onClick={() => navigate("/training")}
        >
          Step In
        </button>
      </div>
    </div>
  );
};

export default BackgroundVideoPage;
