import React from 'react';
import EditableSection from '../components/EditableSection';

const Home = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">My Portfolio</h1>
      <EditableSection section="hero" />
    </div>
  );
};

export default Home;

