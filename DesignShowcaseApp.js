import React from 'react';
import { ProjectGalleries, RoomInspirationCards, DesignerProfiles, BeforeAfterSections, TestimonialsSection, BookingCTA } from './components';

const DesignShowcaseApp = () => {
  return (
    <div>
      <header>Interior Design Showcase</header>
      <ProjectGalleries />
      <RoomInspirationCards />
      <DesignerProfiles />
      <BeforeAfterSections />
      <TestimonialsSection />
      <BookingCTA />
    </div>
  );
};

export default DesignShowcaseApp;
