import React from 'react';
import ProfileCard from './ProfileCard';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-green-300 via-pink-300 to-blue-200 flex items-center justify-center">
      <ProfileCard name="Kanthimathi" age={30} location="Chennai, India" />
    </div>
  );
}

export default App;
