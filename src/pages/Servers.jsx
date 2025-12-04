import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ServerList from '../components/servers/ServerList';
import ServerDetail from '../components/servers/ServerDetail';

const Servers = () => {
    return (
        <Routes>
            <Route index element={<ServerList />} />
            <Route path=":id" element={<ServerDetail />} />
        </Routes>
    );
};

export default Servers;
