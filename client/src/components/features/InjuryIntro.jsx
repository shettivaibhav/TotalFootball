import React from 'react';
import '@google/model-viewer';

const KneeModelViewer = () => {
  return (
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
  );
};

export default KneeModelViewer;
