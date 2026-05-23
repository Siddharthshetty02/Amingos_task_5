/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect } from 'react';

export const StoreContext = createContext();

const initialCampaigns = [
  { id: 1, title: 'Education Drive', category: 'Education', target: 50000, raised: 32000, description: 'Sponsoring school kits for underprivileged children.' },
  { id: 2, title: 'Food Donation', category: 'Food', target: 20000, raised: 15000, description: 'Providing meals for the homeless.' },
  { id: 3, title: 'Women Empowerment', category: 'Social', target: 100000, raised: 45000, description: 'Vocational training for rural women.' },
  { id: 4, title: 'Rural Development', category: 'Infrastructure', target: 75000, raised: 20000, description: 'Building clean water facilities.' }
];

export const StoreProvider = ({ children }) => {
  // Try to load from local storage
  const loadState = (key, defaultValue) => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultValue;
  };

  const [donations, setDonations] = useState(() => loadState('donations', { total: 2500000, count: 450 }));
  const [volunteers, setVolunteers] = useState(() => loadState('volunteers', { total: 8500, list: [] }));
  const [campaigns, setCampaigns] = useState(() => loadState('campaigns', initialCampaigns));
  const [mealsDistributed, setMealsDistributed] = useState(() => loadState('meals', 500000));
  const [studentsSupported, setStudentsSupported] = useState(() => loadState('students', 15000));

  // Save to local storage on change
  useEffect(() => {
    localStorage.setItem('donations', JSON.stringify(donations));
    localStorage.setItem('volunteers', JSON.stringify(volunteers));
    localStorage.setItem('campaigns', JSON.stringify(campaigns));
    localStorage.setItem('meals', JSON.stringify(mealsDistributed));
    localStorage.setItem('students', JSON.stringify(studentsSupported));
  }, [donations, volunteers, campaigns, mealsDistributed, studentsSupported]);

  const addDonation = (amount) => {
    setDonations(prev => ({
      total: prev.total + amount,
      count: prev.count + 1
    }));
    // Randomly increase meals and students based on donation
    if (Math.random() > 0.5) {
        setMealsDistributed(prev => prev + Math.floor(amount / 50));
    } else {
        setStudentsSupported(prev => prev + Math.floor(amount / 500));
    }
  };

  const addVolunteer = (volunteerData) => {
    setVolunteers(prev => ({
      total: prev.total + 1,
      list: [...prev.list, { ...volunteerData, id: Date.now() }]
    }));
  };

  const createCampaign = (campaignData) => {
    setCampaigns(prev => [...prev, { ...campaignData, id: Date.now(), raised: 0 }]);
  };

  const editCampaign = (id, updatedData) => {
    setCampaigns(prev => prev.map(c => c.id === id ? { ...c, ...updatedData } : c));
  };

  return (
    <StoreContext.Provider value={{
      donations,
      volunteers,
      campaigns,
      mealsDistributed,
      studentsSupported,
      addDonation,
      addVolunteer,
      createCampaign,
      editCampaign
    }}>
      {children}
    </StoreContext.Provider>
  );
};
