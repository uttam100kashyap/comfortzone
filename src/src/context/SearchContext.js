import React, { createContext, useContext, useState } from 'react';

const SearchContext = createContext();

export const SearchProvider = ({ children }) => {
  const [searchParams, setSearchParams] = useState({
    city: '',
    checkIn: null,
    checkOut: null,
    guests: 2,
    rooms: 1
  });

  const updateSearch = (params) => {
    setSearchParams(prev => ({ ...prev, ...params }));
  };

  return (
    <SearchContext.Provider value={{ searchParams, updateSearch }}>
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = () => useContext(SearchContext);
