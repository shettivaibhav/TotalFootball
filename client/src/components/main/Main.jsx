import React, { useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import SearchPlayers from "../pages/SearchPlayers";
import Stats from '../pages/Stats';
import Navbar from '@/components/constant/Navbar';
import Footer from '@/components/constant/Footer';
import News from '@/components/features/News';
import Reminder from '@/components/features/ReminderCalendar';

import adv1 from '@/images/adv1.jpg';
import adv2 from '@/images/adv2.jpeg';
import adv3 from '@/images/adv3.jpeg';
import adv4 from '@/images/adv4.jpg';
import adv5 from '@/images/adv5.jpg';

const ads = [
  { id: 1, image: adv1, alt: 'adv 1', link: 'https://kenkresports.com/' },
  { id: 2, image: adv2, alt: 'adv 2', link: 'https://www.instagram.com/dsouza_footballacademy/' },
  { id: 3, image: adv3, alt: 'adv 3', link: 'https://www.stepout.ai/' },
  { id: 4, image: adv4, alt: 'adv 4', link: 'https://www.instagram.com/mumbaisoccerprodigies/' },
  { id: 5, image: adv5, alt: 'adv 5', link: 'https://www.instagram.com/theoranjefc/' }
];

export default function Main() {
  const [currentAd, setCurrentAd] = useState(0);

  const nextAd = () => {
    setCurrentAd((prev) => (prev + 1) % ads.length);
  };

  const prevAd = () => {
    setCurrentAd((prev) => (prev - 1 + ads.length) % ads.length);
  };

  // Auto-change every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextAd();
    }, 3000);

    return () => clearInterval(interval); // cleanup
  }, []);

  return (
    <div className='bg-[#101010]'>
      <Navbar />

      <main className="flex-1 overflow-y-auto p-4">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white shadow-lg rounded-lg overflow-hidden mb-20 max-w-2xl mx-auto">
            <div className="relative">
              <a href={ads[currentAd].link} target="_blank" rel="noopener noreferrer">
                <img
                  src={ads[currentAd].image}
                  alt={ads[currentAd].alt}
                  className="w-full h-auto object-cover"
                />
              </a>
              <FaChevronLeft
                onClick={prevAd}
                className="absolute top-1/2 left-4 transform -translate-y-1/2 h-10 w-10 cursor-pointer text-black hover:scale-110 transition-transform"
              />
              <FaChevronRight
                onClick={nextAd}
                className="absolute top-1/2 right-4 transform -translate-y-1/2 h-10 w-10 cursor-pointer text-black hover:scale-110 transition-transform"
              />
            </div>
          </div>
          <Stats />
          <br />
          <br />
          <Reminder />
          <SearchPlayers />
        </div>
      </main>
      
      <News />
      <Footer />
    </div>
  );
}
