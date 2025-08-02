import React from "react";
import { useNavigate } from "react-router-dom";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';

const Navbar = () => {
  const navigate = useNavigate();
  const token = sessionStorage.getItem("token");

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="bg-transparent text-white p-8 flex items-center justify-between h-20">
      {/* Logo */}
      <button onClick={() => navigate(token ? "/main" : "/")} className="text-3xl font-bold text-white hover:opacity-80 mr-8">TotalFootball</button>
      
      {/* Features */}
      <div className="flex justify-center flex-grow gap-16 text-xl">
        <button onClick={() => navigate("/live-match")} className="text-off-white hover:text-gray-300 transform hover:scale-110 transition duration-200">Live Match</button>
        <button onClick={() => navigate("/nutrients")} className="text-off-white hover:text-gray-300 transform hover:scale-110 transition duration-200">Nutrients</button>
        <button onClick={() => navigate("/training")} className="text-off-white hover:text-gray-300 transform hover:scale-110 transition duration-200">Training</button>
        <button onClick={() => navigate("/injury")} className="text-off-white hover:text-gray-300 transform hover:scale-110 transition duration-200">Injury</button>
      </div>
      
      {/* Authentication/Profile */}
      <div className="ml-8">
        {token ? (
         <div className="relative">
         {/* Dropdown Menu from Shadcn UI */}
         <DropdownMenu>
           <DropdownMenuTrigger asChild>
             <button
               style={{
                 padding: "8px 16px",
                 borderRadius: "8px",
                 backgroundColor: "transparent",
                 color: "white",
                 transition: "background-color 0.2s ease-in-out",
               }}
               onMouseEnter={(e) => (e.target.style.backgroundColor = "#DC143C")}
               onMouseLeave={(e) => (e.target.style.backgroundColor = "transparent")}
             >
               My Account
             </button>
           </DropdownMenuTrigger>
       
           <DropdownMenuContent>
             <DropdownMenuItem onClick={() => navigate("/playerdetails")}>
               Edit Profile
             </DropdownMenuItem>
             <DropdownMenuItem onClick={() => navigate("/resume")}>
               View Resume
             </DropdownMenuItem>
             <DropdownMenuItem onClick={handleLogout} style={{ color: "#DC143C" }}>
               Log Out
             </DropdownMenuItem>
           </DropdownMenuContent>
         </DropdownMenu>
       </div>
       
        ) : (
          <div className="flex gap-6">
            <button onClick={() => navigate("/register")} style={{
                 padding: "8px 16px",
                 borderRadius: "8px",
                 backgroundColor: "transparent",
                 color: "white",
                 transition: "background-color 0.2s ease-in-out",
               }}
               onMouseEnter={(e) => (e.target.style.backgroundColor = "#DC143C")}
               onMouseLeave={(e) => (e.target.style.backgroundColor = "transparent")}>Sign Up</button>
            <button onClick={() => navigate("/login")} style={{
                 padding: "8px 16px",
                 borderRadius: "8px",
                 backgroundColor: "transparent",
                 color: "white",
                 transition: "background-color 0.2s ease-in-out",
               }}
               onMouseEnter={(e) => (e.target.style.backgroundColor = "#DC143C")}
               onMouseLeave={(e) => (e.target.style.backgroundColor = "transparent")}>Log In</button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
