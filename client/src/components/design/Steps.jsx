import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'; // Assuming you're using Shadcn's UI library
import img1 from '@/images/registernow.png'; // Corrected image imports
import img2 from '@/images/editurprofile.png';
import img3 from '@/images/search.png';

const Steps = () => {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      gap: '30px',
      padding: '50px',
      backgroundColor: '#181717'
    }}>
      {/* Card 1: Sign Up */}
      <Card style={{ width: '300px' }}>
        <CardHeader>
          <img src={img1} alt="Sign Up" style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '10px' }} />
        </CardHeader>
        <CardContent>
          <CardTitle style={{ color: 'crimson', textAlign: 'center', fontSize: '28px' }}> Sign Up</CardTitle>
          <p style={{ color: 'white', textAlign: 'center' }}>Create an account to get started.</p>
        </CardContent>
      </Card>

      {/* Card 2: Edit Your Profile */}
      <Card style={{ width: '300px' }}>
        <CardHeader>
          <img src={img2} alt="Edit Profile" style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '10px' }} />
        </CardHeader>
        <CardContent>
          <CardTitle style={{ color: 'crimson', textAlign: 'center', fontSize: '28px' }}> Edit Your Profile</CardTitle>
          <p style={{ color: 'White', textAlign: 'center' }}>Update your profile details to make it complete.</p>
        </CardContent>
      </Card>

      {/* Card 3: Search for Players */}
      <Card style={{ width: '300px' }}>
        <CardHeader>
          <img 
            src={img3} 
            alt="Search Players" 
            style={{ 
              width: '100%', 
              height: '200px',  // Ensuring all images are the same height
              objectFit: 'cover', // Ensures images fit the container without distorting their aspect ratio
              transform: 'scale(1.1)', // Slight zoom effect
              transition: 'transform 0.3s ease-in-out', // Smooth zoom on hover
              borderRadius: '10px' 
            }} 
          />
        </CardHeader>
        <CardContent>
          <CardTitle style={{ color: 'crimson', textAlign: 'center', fontSize: '28px' }}> Search for Players</CardTitle>
          <p style={{ color: 'white', textAlign: 'center' }}>Find players based on various filters.</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Steps;
