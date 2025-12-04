import React from 'react';
import { Routes, Route } from 'react-router-dom';
import JobList from '../components/jobs/JobList';
import RunDetail from '../components/jobs/RunDetail';

const Jobs = () => {
    return (
        <Routes>
            <Route index element={<JobList />} />
            <Route path=":id" element={<RunDetail />} />
        </Routes>
    );
};

export default Jobs;
