import React from "react";
import { FaInstagram, FaFacebook } from "react-icons/fa"; // If using react-icons for Facebook/Instagram icons

const Footer = () => {
  return (
    <footer className="bg-black text-white py-6">
      <div className="text-center">
        <p className="mb-4 text-sm text-gray-400">
          TotalFootball is a sports resume platform built to connect footballers and coaches, track achievements, and grow in the game.
        </p>
        <p className="mb-2">Contact Us: vaibhavgshetti@gmail.com</p>
        <p className="mb-4">Park Avenue, Mumbai-400080, Maharashtra, India</p>

        <div className="flex justify-center space-x-6 mb-4">
          <a href="https://www.instagram.com/shetti_vaibhav" target="_blank" rel="noopener noreferrer">
            <FaInstagram className="text-white w-6 h-6 hover:text-gray-400" />
          </a>
          <a href="https://www.facebook.com/vaibhav.shetti.948" target="_blank" rel="noopener noreferrer">
            <FaFacebook className="text-white w-6 h-6 hover:text-gray-400" />
          </a>
        </div>

        <div className="mb-4">
          <a href="/about" className="text-sm hover:underline mr-4">About</a>
          <a href="/terms" className="text-sm hover:underline mr-4">Terms</a>
          <a href="/privacy" className="text-sm hover:underline">Privacy</a>
        </div>

        <p className="text-xs text-gray-500">Designed & Developed by Vaibhav Shetti</p>
        <p className="text-xs text-gray-500">&copy; {new Date().getFullYear()} TotalFootball. All rights reserved.</p>
      </div>

    </footer>
  );
};

export default Footer;
