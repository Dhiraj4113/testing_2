import React from 'react';
import { ChecklistCards, BudgetSummary, GuestListTable, VenueGallery, TimelineSection, NotesPanel } from './components';

const WeddingDashboard = () => {
  return (
    <div>
      <header>Wedding Planning Dashboard</header>
      <ChecklistCards />
      <BudgetSummary />
      <GuestListTable />
      <VenueGallery />
      <TimelineSection />
      <NotesPanel />
    </div>
  );
};

export default WeddingDashboard;
