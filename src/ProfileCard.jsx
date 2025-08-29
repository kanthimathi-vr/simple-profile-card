import React from 'react';

function ProfileCard({ name, age, location }) {
  // Inline style example: for border and shadow
  const cardStyle = {
    border: '2px solid #4f46e5', // Indigo-600 color
    boxShadow: '0 8px 20px rgba(79, 70, 229, 0.3)',
  };

  return (
    <div
      style={cardStyle}
      className="max-w-sm bg-white rounded-xl p-6 m-4 mx-auto"
    >
      <h2 className="text-3xl font-bold text-indigo-600 mb-2">{name}</h2>
      <p className="text-gray-700 mb-1">Age: {age}</p>
      <p className="text-gray-700">Location: {location}</p>
    </div>
  );
}

export default ProfileCard;
