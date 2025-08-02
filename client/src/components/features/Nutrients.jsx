import { useState } from "react";
import { FaArrowLeft } from "react-icons/fa";
import Meals from "./Meals.jsx";

const Nutrients = () => {
  const [weight, setWeight] = useState("");
  const [trainingTime, setTrainingTime] = useState("");
  const [trainingType, setTrainingType] = useState("endurance");
  const [intake, setIntake] = useState(null);

  const calculateIntake = () => {
    const weightKg = parseFloat(weight);
    const timeHours = parseFloat(trainingTime);

    if (isNaN(weightKg) || isNaN(timeHours) || weightKg <= 0 || timeHours <= 0) {
      alert("Please enter valid values for weight and training time.");
      return;
    }

    let carbs = weightKg * 5.5 * timeHours;
    let protein = trainingType === "endurance" ? weightKg * 1.2 : trainingType === "strength-gain" ? weightKg * 1.6 : weightKg * 1.2;
    let fat = (weightKg * 18 * 0.25) / 9;

    setIntake({
      carbs: carbs.toFixed(2),
      protein: protein.toFixed(2),
      fat: fat.toFixed(2),
    });
  };

  return (
    <div  className=" bg-black">
    <div className="min-h-screen bg-black text-white p-6">
      {/* Back Button */}
      <div
        style={{
          position: 'fixed',
          top: '16px',
          left: '16px',
          zIndex: 10,
          backgroundColor: "black", // Ensures consistency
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

      {/* Page Header */}
      <h1
        style={{
          fontSize: "60px",
          fontWeight: "bold",
          color: "white",
          textAlign: "center",
          fontFamily: "'Georgia', serif",
          marginBottom: "20px",
        }}
      >
        Nutrient Intake
      </h1>

      <div className="max-w-5xl mx-auto">
        <div className="p-6 bg-black ">
          {/* <h2 className="text-4xl font-bold text-gray-300 mb-6">Introduction:</h2> */}
          <p className="text-lg text-gray-400 mb-6" style={{fontSize:"25px"}}>
            In Football, success is not just about training but also the fuel you provide your body. 
            <strong className="text-gray-300"> "Practice makes you good, but the right nutrients make you faster, stronger, and more resilient." </strong>
            Carbohydrates, proteins, and fats play essential roles in supporting endurance, strength, and recovery.
          </p>
          <br/>
          <br/>
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-300 mb-2">Carbohydrates🍚: The Quick Energy Boost</h3>
            <p className="text-lg text-gray-400 mb-4">
              Carbs are the primary energy source, fueling muscles during intense moments.
            </p>
          </div>
          <br/>
        
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-300 mb-2">Proteins🧀: Building and Repairing Muscles</h3>
            <p className="text-lg text-gray-400 mb-4">
              Protein supports muscle repair and prevents injury after intense exertion.
            </p>
          </div>
          <br/>
          
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-300 mb-2">Fats🧈: Endurance and Long-Term Energy</h3>
            <p className="text-lg text-gray-400 mb-6">
              Fats provide steady energy, supporting joint health and reducing injury risk.
            </p>
          </div>
          <br/>

          <p className="text-lg text-gray-400">
            Now that you understand the importance of these nutrients, <strong className="text-gray-300">calculate your daily nutrient intake</strong> to make sure you're fueling your body optimally for performance and recovery.
          </p>
        </div>


        {/* Calculator Section */}
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-bold text-gray-300 mb-4">Nutrient Intake Calculator</h2>
          <label className="block mb-2">Weight (kgs):</label>
          <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} className="w-full p-2 border rounded mb-4 bg-gray-900 text-white" />

          <label className="block mb-2">Training Time (hours):</label>
          <input type="number" value={trainingTime} onChange={(e) => setTrainingTime(e.target.value)} className="w-full p-2 border rounded mb-4 bg-gray-900 text-white" />

          <label className="block mb-2">Training Type:</label>
          <select value={trainingType} onChange={(e) => setTrainingType(e.target.value)} className="w-full p-2 border rounded mb-4 bg-gray-900 text-white">
            <option value="endurance">Endurance Training</option>
            <option value="strength-gain">Strength Training (Gain Muscle)</option>
            <option value="strength-maintain">Strength Training (Maintain Weight)</option>
          </select>

          <button onClick={calculateIntake} className="w-full bg-[#dc143c] text-white py-2 rounded-lg hover:bg-red-700">
            Calculate Intake
          </button>

          {intake && (
            <div className="mt-4 p-4 bg-gray-900 rounded-lg">
              <h3 className="font-bold text-gray-300">Recommended Intake:</h3>
              <table className="w-full border border-gray-700 mt-2">
                <thead>
                  <tr className="bg-gray-700">
                    <th className="p-2 border border-gray-600">Nutrient</th>
                    <th className="p-2 border border-gray-600">Amount (g/day)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-2 border border-gray-600">Carbohydrates</td>
                    <td className="p-2 border border-gray-600">{intake.carbs}</td>
                  </tr>
                  <tr>
                    <td className="p-2 border border-gray-600">Protein</td>
                    <td className="p-2 border border-gray-600">{intake.protein}</td>
                  </tr>
                  <tr>
                    <td className="p-2 border border-gray-600">Fat</td>
                    <td className="p-2 border border-gray-600">{intake.fat}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

    </div>
      {/* Meals Section */}
      <div className="max-w-5xl mx-auto mt-30">
        <h1 className="text-3xl font-bold  mt-6" 
        style={{
              fontSize: "40px", // Increase the font size manually
              fontWeight: "bold",
              color: "#b8b8b8",
              textAlign: "center",
              fontFamily: "'Georgia', serif", // Apply Georgia font
            }}>Meal Information</h1>
        <Meals />
      </div>
    </div>
  );
};

export default Nutrients;
