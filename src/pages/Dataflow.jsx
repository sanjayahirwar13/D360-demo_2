import React from 'react';
import { Routes, Route } from 'react-router-dom';
import DataflowList from '../components/dataflow/DataflowList';
import DestinationDetail from '../components/dataflow/DestinationDetail';
import DatabaseDashboard from '../components/dataflow/DatabaseDashboard';
import DatabaseDocuments from '../components/dataflow/DatabaseDocuments';
import StorageBucketContent from '../components/dataflow/StorageBucketContent';
import RecordValidation from '../components/dataflow/RecordValidation';

const Dataflow = () => {
    return (
        <Routes>
            <Route index element={<DataflowList />} />
            <Route path=":id" element={<DestinationDetail />} />
            <Route path="database/:id" element={<DatabaseDashboard />} />
            <Route path="database/:id/documents" element={<DatabaseDocuments />} />
            <Route path="storage/:id" element={<StorageBucketContent />} />
            <Route path="destination/:id/validate" element={<RecordValidation />} />
        </Routes>
    );
};

export default Dataflow;
