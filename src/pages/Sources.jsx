import React from 'react';
import { Routes, Route } from 'react-router-dom';
import SourceList from '../components/sources/SourceList';
import SourceDetail from '../components/sources/SourceDetail';

const Sources = () => {
    return (
        <Routes>
            <Route index element={<SourceList />} />
            <Route path=":id" element={<SourceDetail />} />
        </Routes>
    );
};

export default Sources;
