import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ScraperList from '../components/scrapers/ScraperList';
import ScraperDetail from '../components/scrapers/ScraperDetail';

const Scrapers = () => {
    return (
        <Routes>
            <Route index element={<ScraperList />} />
            <Route path=":id" element={<ScraperDetail />} />
        </Routes>
    );
};

export default Scrapers;
