import React from 'react';
import HeroFlight from './components/HeroFlight';
import PolaroidGallery from './components/PolaroidGallery';
import OceanVideo from './components/OceanVideo';

function App() {
  return (
    <div className="min-h-screen bg-romance-dark antialiased">
      <HeroFlight />
      <PolaroidGallery />
      <OceanVideo />
    </div>
  );
}

export default App;
