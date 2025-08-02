import React, { useState, useEffect } from "react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { FaArrowLeft } from 'react-icons/fa';

const InjuryPage = () => {
  const [isOpen, setIsOpen] = useState(false);
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false); // Close dropdown
  };
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  
  const tips = [
    "1. Always perform proper warm-ups before training or playing.",
    "2. Incorporate activation exercises for your major muscle groups (hip flexors, quads, hamstrings, etc.).",
    "3. Stay hydrated throughout the day and during exercise.",
    "4. Pay attention to recovery – rest, stretching, and foam rolling are essential after intense sessions.",
    "5. Wear proper footwear suited for the surface you're playing on.",
    "6. Don't neglect strengthening exercises for injury-prone areas like ankles, knees, and hamstrings.",
    "7. Take regular rest days and avoid overtraining.",
    "8. Always listen to your body – if you feel pain or discomfort, don't push through it."
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % tips.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);


  return (
    <div className="relative bg-[#181717]">
      {/* Back Button */}
      <div
        style={{
          position: 'fixed',
          top: '16px',
          left: '16px',
          zIndex: 10,
          padding: '10px',
          borderRadius: '50%',
        }}
      >
        <button
          onClick={() => {
            const token = sessionStorage.getItem("token"); // Get token from session storage
            if (token) {
              window.location.href = '/main'; // Redirect to '/main' if token exists
            } else {
              window.location.href = '/'; // Redirect to '/' if no token exists
            }
          }}
          style={{
            backgroundColor: 'transparent',
            border: '2px solid transparent',
            padding: '10px',
            borderRadius: '50%',
            transition: 'all 0.3s ease',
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
          <FaArrowLeft style={{ color: 'white' }} />
        </button>
      </div>
      
      {/* Header Section */}
      <div className="w-full p-10 text-left text-white font-bold shadow-none ml-10 bg-transparent">
        <h1 style={{
             fontSize: "50px", // Increase the font size manually
             fontWeight: "bold",
             color: "white",
             textAlign: "center",
             fontFamily: "'Georgia', serif", // Apply Georgia font
        }}>Injury Prevention & Recovery</h1>
        <p style={{
             fontSize: "20px", // Increase the font size manually
             color: "white",
             textAlign: "center",
          }}>Cause?  Prevent!  Strengthen🏋️</p>
      </div>

      
        {/* Left Part: Image */}
        <div className="flex-3">
          <img src="/src/images/injury/ronaldo.png" className="w-full h-auto" alt="Injury Prevention" />
        </div>

        {/* Right Part: Dropdown Menu */}
        <div className="flex-1 pl-8 z-20">
          <DropdownMenu>
            <DropdownMenuTrigger>
              <button
                onClick={toggleDropdown}
                className="w-full font-semibold text-black p-6 bg-[#DC143C] border-2 rounded-lg shadow-lg hover:bg-red-100 transition duration-300"
                style={{
                  fontSize: "18px",
                  fontWeight: "bold",
                  border: "#dc143c"
                }}
              >
                Choose Injury to Learn More
              </button>
            </DropdownMenuTrigger>

            {isOpen && (
              <DropdownMenuContent className="mt-4 bg-black p-4 rounded-lg shadow-md">
                {[
                  { id: "ankle", label: "Ankle Sprains" },
                  { id: "hamstring", label: "Hamstring Strain" },
                  { id: "acl", label: "ACL Injuries" },
                  { id: "groin", label: "Groin Strain" },
                  { id: "shin", label: "Shin Splints" },
                  { id: "knee", label: "Knee Injuries" },
                  { id: "calf", label: "Calf Strain" },
                  { id: "quad", label: "Quadriceps Strain" },
                  { id: "hip", label: "Hip Flexor Injury" },
                  { id: "shoulder", label: "Shoulder Injury" }
                ].map((item) => (
                  <DropdownMenuItem
                    key={item.id}
                    onSelect={() => scrollToSection(item.id)}
                    className="cursor-pointer"
                  >
                    <span
                      className="hover:text-blue-300"
                      style={{
                        color: "#dc143c",
                        fontSize: "20px",
                        textDecoration: "none"
                      }}
                    >
                      {item.label}
                    </span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            )}
          </DropdownMenu>
        </div>

     
      
      <div className="pt-24">
        {/* Ankle Sprains Section */}
        <div id="ankle" className="mb-10 p-8 border border-black rounded-lg bg-black shadow-md">
              <h2 style={{
                  fontSize: "40px", // Increase the font size manually
                  fontWeight: "bold",
                  color: "#D3D3D3",
                  textAlign: "left",
                  fontFamily: "'Georgia', serif", // Apply Georgia font
                }}> Ankle Sprains</h2>
              <p className="mt-4 text-white" style={{fontSize: "25px"}}>
                <strong>Cause:</strong> Sudden changes in direction, twisting movements, or stepping on another player's foot.
              </p>
              <p className="mt-2 text-white"  style={{fontSize: "25px"}}>
                <strong>Prevention:</strong> Strengthening the muscles around the ankle joint and improving balance.
              </p>
              <h3 className="text-xl font-semibold mt-4 " style={{color: "#7393B3"}}>Strengthening Exercises</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-1">
                {/* Video 1 */}
                <a href="https://youtu.be/w5PUa6QYpe0" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
                  <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                    <img
                      src="https://img.youtube.com/vi/w5PUa6QYpe0/0.jpg"
                      alt="Single-Leg Box Jumps"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                  <p  style={{
                  fontSize: "15px", // Increase the font size manually
                  color: "white",
                  textAlign: "center",
                }}>Single-Leg Box Jumps</p>
                </a>

                {/* Video 2 */}
                <a href="https://youtu.be/50YDq8_OA_w" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
                  <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                    <img
                      src="https://img.youtube.com/vi/50YDq8_OA_w/0.jpg"
                      alt="Resistance Band Ankle Inversion/Eversion"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                  <p style={{
                  fontSize: "15px", // Increase the font size manually
                  color: "white",
                  textAlign: "center",
                }}>Resistance Band Ankle Inversion/Eversion</p>
                </a>

            {/* Video 3 */}
            <a href="https://youtu.be/jy7SSbxcQnw" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/jy7SSbxcQnw/0.jpg"
                  alt="Ankle Dorsiflexion with Weight"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                  fontSize: "15px", // Increase the font size manually
                  color: "white",
                  textAlign: "center",
                }}>Ankle Dorsiflexion with Weight</p>
            </a>
          </div>
        </div>


        {/* Hamstring Strain Section */}
        <div id="hamstring" className="mb-10 p-8 border border-black rounded-lg bg-black shadow-md">
          <h2 style={{
              fontSize: "40px", // Increase the font size manually
              fontWeight: "bold",
              color: "#D3D3D3",
              textAlign: "left",
              fontFamily: "'Georgia', serif", // Apply Georgia font
            }}>Hamstring Strain</h2>

          <p className="mt-4 text-white" style={{ fontSize: "25px" }}>
            <strong>Cause:</strong> Sudden acceleration or deceleration, overstretching, or improper warm-up.
          </p>
          <p className="mt-2 text-white" style={{ fontSize: "25px" }}>
            <strong>Prevention:</strong> Stretching and strengthening exercises targeting the hamstrings and glutes.
          </p>

          <h3 className="text-xl font-semibold mt-4" style={{ color: "#7393B3" }}>Strengthening Exercises</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-1">
            {/* Video 1: Nordic Hamstring Curls */}
            <a href="https://youtu.be/3-4pKUhkzoQ?si=xCK9SiYF2CpDBzUo" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/3-4pKUhkzoQ/0.jpg"  // Replace with the correct thumbnail URL
                  alt="Nordic Hamstring Curls"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                fontSize: "15px",
                color: "white",
                textAlign: "center",
              }}>Nordic Hamstring Curls</p>
            </a>

            {/* Video 2: Single-Leg Deadlifts */}
            <a href="https://youtu.be/FAFYkQCQJYo?si=hkzE4TjPaTzur7Yh" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/FAFYkQCQJYo/0.jpg"  // Replace with the correct thumbnail URL
                  alt="Single-Leg Deadlifts"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                fontSize: "15px",
                color: "white",
                textAlign: "center",
              }}>Single-Leg Deadlifts</p>
            </a>

            {/* Video 3: Kettlebell Swings */}
            <a href="https://youtu.be/1cVT3ee9mgU?si=MUOhWa7JH8RaRY8x" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/1cVT3ee9mgU/0.jpg"  // Replace with the correct thumbnail URL
                  alt="Kettlebell Swings"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                fontSize: "15px",
                color: "white",
                textAlign: "center",
              }}>Kettlebell Swings</p>
            </a>
          </div>
        </div>


        {/* ACL Injuries Section */}
        <div id="acl" className="mb-10 p-8 border border-black rounded-lg bg-black shadow-md">
          <h2 style={{
              fontSize: "40px", // Increase the font size manually
              fontWeight: "bold",
              color: "#D3D3D3",
              textAlign: "left",
              fontFamily: "'Georgia', serif", // Apply Georgia font
            }}>ACL Injuries</h2>

          <p className="mt-4 text-white" style={{ fontSize: "25px" }}>
            <strong>Cause:</strong> Sudden twisting or direct impact, often from a tackle or jumping with a landing.
          </p>
          <p className="mt-2 text-white" style={{ fontSize: "25px" }}>
            <strong>Prevention:</strong> Exercises focused on strengthening the quads, hamstrings, and hip muscles.
          </p>

          <h3 className="text-xl font-semibold mt-4" style={{ color: "#7393B3" }}>Strengthening Exercises</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-1">
            {/* Video 1: Single-Leg Box Jumps */}
            <a href="https://youtu.be/w5PUa6QYpe0?si=0h7bgfuMIJf6wsRA" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/w5PUa6QYpe0/0.jpg"  // Replace with the correct thumbnail URL
                  alt="Single-Leg Box Jumps"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                fontSize: "15px",
                color: "white",
                textAlign: "center",
              }}>Single-Leg Box Jumps</p>
            </a>

            {/* Video 2: Bulgarian Split Squats */}
            <a href="https://youtu.be/Fmjj7wFJWRE?si=yOzPDCl9k-WAvzec" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/Fmjj7wFJWRE/0.jpg"  // Replace with the correct thumbnail URL
                  alt="Bulgarian Split Squats"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                fontSize: "15px",
                color: "white",
                textAlign: "center",
              }}>Bulgarian Split Squats</p>
            </a>

            {/* Video 3: Step-Ups with Dumbbells */}
            <a href="https://youtu.be/9ZknEYboBOQ?si=aKOrNnZyjz4Bh4TL" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/9ZknEYboBOQ/0.jpg"  // Replace with the correct thumbnail URL
                  alt="Step-Ups with Dumbbells"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                fontSize: "15px",
                color: "white",
                textAlign: "center",
              }}>Step-Ups with Dumbbells</p>
            </a>
          </div>
        </div>


        {/* Groin Strain Section */}
        <div id="groin" className="mb-10 p-8 border border-black rounded-lg bg-black shadow-md">
          <h2 style={{
              fontSize: "40px", // Increase the font size manually
              fontWeight: "bold",
              color: "#D3D3D3",
              textAlign: "left",
              fontFamily: "'Georgia', serif", // Apply Georgia font
            }}>Groin Strain</h2>

          <p className="mt-4 text-white" style={{ fontSize: "25px" }}>
            <strong>Cause:</strong> Sudden movements involving the adductor muscles of the groin.
          </p>
          <p className="mt-2 text-white" style={{ fontSize: "25px" }}>
            <strong>Prevention:</strong> Stretching and strengthening the hip flexors and adductors.
          </p>

          <h3 className="text-xl font-semibold mt-4" style={{ color: "#7393B3" }}>Strengthening Exercises</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-1">
            {/* Video 1: Adductor Squeeze */}
            <a href="https://youtu.be/rTHyMtaG5A4?si=fRRqkDlg2Jq5E3GK" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/rTHyMtaG5A4/0.jpg"  // Replace with the correct thumbnail URL
                  alt="Adductor Squeeze"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                fontSize: "15px",
                color: "white",
                textAlign: "center",
              }}>Adductor Squeeze</p>
            </a>

            {/* Video 2: Side Lunges */}
            <a href="https://youtu.be/zejTuBTEkfY?si=FljAdcJXUHzkaPW0" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/zejTuBTEkfY/0.jpg"  // Replace with the correct thumbnail URL
                  alt="Side Lunges"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                fontSize: "15px",
                color: "white",
                textAlign: "center",
              }}>Side Lunges</p>
            </a>

            {/* Video 3: Copenhagen Adductor Plank */}
            <a href="https://youtu.be/omcxYSiUg5M?si=zI4ja6Gua07SY00r" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/omcxYSiUg5M/0.jpg"  // Replace with the correct thumbnail URL
                  alt="Copenhagen Adductor Plank"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                fontSize: "15px",
                color: "white",
                textAlign: "center",
              }}>Copenhagen Adductor Plank</p>
            </a>
          </div>
        </div>


        {/* Shin Splints Section */}
        <div id="shin" className="mb-10 p-8 border border-black rounded-lg bg-black shadow-md">
          <h2 style={{
              fontSize: "40px", // Increase the font size manually
              fontWeight: "bold",
              color: "#D3D3D3",
              textAlign: "left",
              fontFamily: "'Georgia', serif", // Apply Georgia font
            }}>Shin Splints</h2>

          <p className="mt-4 text-white" style={{ fontSize: "25px" }}>
            <strong>Cause:</strong> Overuse, poor footwear, or running on hard surfaces.
          </p>
          <p className="mt-2 text-white" style={{ fontSize: "25px" }}>
            <strong>Prevention:</strong> Strengthening the shin muscles and improving running technique.
          </p>

          <h3 className="text-xl font-semibold mt-4" style={{ color: "#7393B3" }}>Strengthening Exercises</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-1">
            {/* Video 1: Toe Raises with Weight */}
            <a href="https://youtu.be/enJ6yYJerVw?si=kUiDUkIxG2eHlo5a" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/enJ6yYJerVw/0.jpg"  // Replace with the correct thumbnail URL
                  alt="Toe Raises with Weight"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                fontSize: "15px",
                color: "white",
                textAlign: "center",
              }}>Toe Raises with Weight</p>
            </a>

            {/* Video 2: Eccentric Heel Drops */}
            <a href="https://youtu.be/3tc0lN_bW5o?si=QCg6iAgjuXnBtS7w" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/3tc0lN_bW5o/0.jpg"  // Replace with the correct thumbnail URL
                  alt="Eccentric Heel Drops"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                fontSize: "15px",
                color: "white",
                textAlign: "center",
              }}>Eccentric Heel Drops</p>
            </a>

            {/* Video 3: Reverse Lunges */}
            <a href="https://youtu.be/Ry-wqegeKlE?si=WJiphiuYJp5E4B50" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/Ry-wqegeKlE/0.jpg"  // Replace with the correct thumbnail URL
                  alt="Reverse Lunges"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                fontSize: "15px",
                color: "white",
                textAlign: "center",
              }}>Reverse Lunges</p>
            </a>
          </div>
        </div>


        {/* Knee Injuries Section */}
        <div id="knee" className="mb-10 p-8 border border-black rounded-lg bg-black shadow-md">
          <h2 style={{
              fontSize: "40px", // Increase the font size manually
              fontWeight: "bold",
              color: "#D3D3D3",
              textAlign: "left",
              fontFamily: "'Georgia', serif", // Apply Georgia font
            }}>Knee Injuries</h2>

          <p className="mt-4 text-white" style={{ fontSize: "25px" }}>
            <strong>Cause:</strong> Twisting motions, direct contact, or overuse of the knee joint.
          </p>
          <p className="mt-2 text-white" style={{ fontSize: "25px" }}>
            <strong>Prevention:</strong> Strengthening the quadriceps, hamstrings, and calf muscles while increasing flexibility.
          </p>

          <h3 className="text-xl font-semibold mt-4" style={{ color: "#7393B3" }}>Strengthening Exercises</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-1">
            {/* Video 1: Bulgarian Split Squats */}
            <a href="https://youtu.be/Fmjj7wFJWRE?si=yOzPDCl9k-WAvzec" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/Fmjj7wFJWRE/0.jpg"  // Replace with the correct thumbnail URL
                  alt="Bulgarian Split Squats"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                fontSize: "15px",
                color: "white",
                textAlign: "center",
              }}>Bulgarian Split Squats</p>
            </a>

            {/* Video 2: Barbell Squats */}
            <a href="https://youtu.be/1oed-UmAxFs?si=aa8sCYkPYI8sLhKP" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/1oed-UmAxFs/0.jpg"  // Replace with the correct thumbnail URL
                  alt="Barbell Squats"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                fontSize: "15px",
                color: "white",
                textAlign: "center",
              }}>Barbell Squats</p>
            </a>

            {/* Video 3: Leg Curls */}
            <a href="https://youtu.be/_e9vFU9-tkc?si=DwaLSZwsnWyg5OQk" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/_e9vFU9-tkc/0.jpg"  // Replace with the correct thumbnail URL
                  alt="Leg Curls"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                fontSize: "15px",
                color: "white",
                textAlign: "center",
              }}>Leg Curls</p>
            </a>
          </div>
        </div>


       {/* Calf Strain Section */}
        <div id="calf" className="mb-10 p-8 border border-black rounded-lg bg-black shadow-md">
          <h2 style={{
              fontSize: "40px", // Increase the font size manually
              fontWeight: "bold",
              color: "#D3D3D3",
              textAlign: "left",
              fontFamily: "'Georgia', serif", // Apply Georgia font
            }}>Calf Strain</h2>

          <p className="mt-4 text-white" style={{fontSize: "25px"}}>
            <strong>Cause:</strong> Sudden bursts of speed, overexertion, or improper stretching.
          </p>
          <p className="mt-2 text-white" style={{fontSize: "25px"}}>
            <strong>Prevention:</strong> Regular calf stretches and strengthening exercises.
          </p>

          <h3 className="text-xl font-semibold mt-4" style={{color: "#7393B3"}}>Strengthening Exercises</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-1">
            {/* Video 1: Seated Calf Raises */}
            <a href="https://youtu.be/3ZRe_QpvRPg?si=sd7z1MkqEAVO00vM" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/3ZRe_QpvRPg/0.jpg" // Replace with the correct thumbnail URL
                  alt="Seated Calf Raises"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                fontSize: "15px", // Increase the font size manually
                color: "white",
                textAlign: "center",
              }}>Seated Calf Raises</p>
            </a>

            {/* Video 2: Standing Calf Raises with Barbell */}
            <a href="https://youtu.be/3UWi44yN-wM?si=H3Xd2TKsh6BxHkXO" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/3UWi44yN-wM/0.jpg" // Replace with the correct thumbnail URL
                  alt="Standing Calf Raises with Barbell"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                fontSize: "15px", // Increase the font size manually
                color: "white",
                textAlign: "center",
              }}>Standing Calf Raises with Barbell</p>
            </a>

            {/* Video 3: Jump Rope */}
            <a href="https://youtu.be/kDOGb9C5kp0?si=zXAtHINzCxDDx_QP" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/kDOGb9C5kp0/0.jpg" // Replace with the correct thumbnail URL
                  alt="Jump Rope"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                fontSize: "15px", // Increase the font size manually
                color: "white",
                textAlign: "center",
              }}>Jump Rope</p>
            </a>
          </div>
        </div>


        {/* Quadriceps Strain Section */}
        <div id="quad" className="mb-12 p-8 border border-black rounded-lg bg-black shadow-md">
          <h2 style={{
              fontSize: "40px", // Increase the font size manually
              fontWeight: "bold",
              color: "#D3D3D3",
              textAlign: "left",
              fontFamily: "'Georgia', serif", // Apply Georgia font
            }}>Quadriceps Strain</h2>
          
          <p className="mt-4 text-white" style={{fontSize: "25px"}}>
            <strong>Cause:</strong> Overstretching or sudden forceful movements.
          </p>
          <p className="mt-2 text-white" style={{fontSize: "25px"}}>
            <strong>Prevention:</strong> Stretching and strengthening the quadriceps muscles.
          </p>

          <h3 className="text-xl font-semibold mt-4" style={{color: "#7393B3"}}>Strengthening Exercises</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-1">
            {/* Video 1: Barbell Squats */}
            <a href="https://youtu.be/1oed-UmAxFs?si=aa8sCYkPYI8sLhKP" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/1oed-UmAxFs/0.jpg"  // Replace with the correct thumbnail URL
                  alt="Barbell Squats"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                fontSize: "15px",
                color: "white",
                textAlign: "center",
              }}>Barbell Squats</p>
            </a>

            {/* Video 2: Walking Lunges */}
            <a href="https://youtu.be/whJex6mhaM4?si=i4-72AznlK5LHhgY" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/whJex6mhaM4/0.jpg"  // Replace with the correct thumbnail URL
                  alt="Walking Lunges"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                fontSize: "15px",
                color: "white",
                textAlign: "center",
              }}>Walking Lunges</p>
            </a>

            {/* Video 3: Leg Extensions (Machine) */}
            <a href="https://youtu.be/MpEydcQ1oDw?si=D5JJimfmFLd5Lh8S" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/MpEydcQ1oDw/0.jpg"  // Replace with the correct thumbnail URL
                  alt="Leg Extensions (Machine)"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                fontSize: "15px",
                color: "white",
                textAlign: "center",
              }}>Leg Extensions (Machine)</p>
            </a>
          </div>
        </div>


        {/* Hip Flexor Injury Section */}
        <div id="hip" className="mb-10 p-8 border border-black rounded-lg bg-black shadow-md">
          <h2 style={{
            fontSize: "40px", // Increase the font size manually
            fontWeight: "bold",
            color: "#D3D3D3",
            textAlign: "left",
            fontFamily: "'Georgia', serif", // Apply Georgia font
          }}>Hip Flexor Injury</h2>

          <p className="mt-4 text-white" style={{fontSize: "25px"}}>
            <strong>Cause:</strong> Overuse, poor posture, or sudden movements.
          </p>
          <p className="mt-2 text-white" style={{fontSize: "25px"}}>
            <strong>Prevention:</strong> Strengthening and stretching the hip flexors and surrounding muscles.
          </p>
          
          <h3 className="text-xl font-semibold mt-4" style={{color: "#7393B3"}}>Strengthening Exercises</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-1">
            {/* Video 1: Hip Flexor Stretch with Resistance Band */}
            <a href="https://youtu.be/g1sOD9TYrLY?si=TyjLlfaCIZxh7ejf" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/g1sOD9TYrLY/0.jpg" // Replace with the correct thumbnail URL
                  alt="Hip Flexor Stretch with Resistance Band"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                fontSize: "15px", // Increase the font size manually
                color: "white",
                textAlign: "center",
              }}>Hip Flexor Stretch with Resistance Band</p>
            </a>

            {/* Video 2: Leg Raises with Ankle Weights */}
            <a href="https://youtu.be/Z4xiD1XbGn0?si=cx3hKkejnVCk35ol" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/Z4xiD1XbGn0/0.jpg" // Replace with the correct thumbnail URL
                  alt="Leg Raises with Ankle Weights"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                fontSize: "15px", // Increase the font size manually
                color: "white",
                textAlign: "center",
              }}>Leg Raises with Ankle Weights</p>
            </a>

            {/* Video 3: Lunge with Knee Drive */}
            <a href="https://youtu.be/4_1V0NRv7Ww?si=xuRqCK44I-w0el01" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/4_1V0NRv7Ww/0.jpg" // Replace with the correct thumbnail URL
                  alt="Lunge with Knee Drive"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                fontSize: "15px", // Increase the font size manually
                color: "white",
                textAlign: "center",
              }}>Lunge with Knee Drive</p>
            </a>
          </div>
        </div>


        {/* Shoulder Injury Section */}
        <div id="shoulder" className="mb-12 p-8 border border-black rounded-lg bg-black shadow-md">
          <h2 style={{
              fontSize: "40px", // Increase the font size manually
              fontWeight: "bold",
              color: "#D3D3D3",
              textAlign: "left",
              fontFamily: "'Georgia', serif", // Apply Georgia font
            }}> Shoulder Injury</h2>

          <p className="mt-4 text-white" style={{fontSize: "25px"}}>
            <strong>Cause:</strong> Overhead movements, poor posture, or impact during contact sports.
          </p>
          <p className="mt-2 text-white" style={{fontSize: "25px"}}>
            <strong>Prevention:</strong> Strengthening the rotator cuff muscles and proper warm-ups.
          </p>
          <h3 className="text-xl font-semibold mt-4" style={{color: "#7393B3"}}>Strengthening Exercises</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-1">
            {/* Video 1: Dumbbell Shoulder Press */}
            <a href="https://youtu.be/Did01dFR3Lk?si=EV7iAKxadUR1Q5Xy" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/Did01dFR3Lk/0.jpg"  // Replace with the correct thumbnail URL
                  alt="Dumbbell Shoulder Press"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                fontSize: "15px",
                color: "white",
                textAlign: "center",
              }}>Dumbbell Shoulder Press</p>
            </a>

            {/* Video 2: Lateral Raises */}
            <a href="https://youtu.be/WJm9zA2NY8E?si=7IoTwK-zNE3-KcjJ" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/WJm9zA2NY8E/0.jpg"  // Replace with the correct thumbnail URL
                  alt="Lateral Raises"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                fontSize: "15px",
                color: "white",
                textAlign: "center",
              }}>Lateral Raises</p>
            </a>

            {/* Video 3: Face Pulls */}
            <a href="https://youtu.be/0Po47vvj9g4?si=D74vawlbQahCrYkl" target="_blank" rel="noopener noreferrer" className="block" style={{ textDecoration: "none" }}>
              <div className="relative w-full overflow-hidden rounded-lg shadow-md hover:opacity-80 transition duration-300">
                <img
                  src="https://img.youtube.com/vi/0Po47vvj9g4/0.jpg"  // Replace with the correct thumbnail URL
                  alt="Face Pulls"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p style={{
                fontSize: "15px",
                color: "white",
                textAlign: "center",
              }}>Face Pulls</p>
            </a>
          </div>
        </div>
      </div>
      

      <div className="w-full max-w-4xl mx-auto text-center p-6">
        <h2 className="text-2xl font-extrabold mb-6" style={{color: "#DC143C"}}>Important Tips to Remember</h2>
        <div className="relative w-full h-40 bg-black flex items-center justify-center rounded-lg p-4">
          <p className="text-2xl font-bold text-violet text-center max-w-2xl" style={{color: "#B2BEB5"}}>{tips[currentIndex]}</p>
        </div>
      </div>
    </div>
  );
};

export default InjuryPage;
