import React from 'react';
import { Routes, Route } from 'react-router-dom';
import IncidentList from '../components/incidents/IncidentList';
import IncidentDetail from '../components/incidents/IncidentDetail';

const Incidents = () => {
    return (
        <Routes>
            <Route index element={<IncidentList />} />
            <Route path=":id" element={<IncidentDetail />} />
        </Routes>
    );
};

export default Incidents;
