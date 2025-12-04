import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Database, HardDrive, ArrowRight, Eye, LayoutDashboard, FolderOpen, Plus, Cloud } from 'lucide-react';
import AddDatabaseInstanceForm from '../forms/AddDatabaseInstanceForm';
import AddCloudStorageForm from '../forms/AddCloudStorageForm';
import DestinationDataflow from './DestinationDataflow';

const MOCK_DESTINATIONS = [
    { id: 1, name: 'db_main.products', type: 'Collection', scrapers: 3, scraperNames: ['Amazon Products', 'eBay Listings', 'Walmart API'], lastInsert: '5m ago', rec24h: '8,432', total: '120k', techDate: 'OK', dup: '2.4%', dq: '97%', size: '450 MB', status: 'Healthy', category: 'database' },
    { id: 2, name: 'db_main.orders', type: 'Collection', scrapers: 1, scraperNames: ['eBay Listings'], lastInsert: '3h ago', rec24h: '2,100', total: '45k', techDate: 'OK', dup: '0.5%', dq: '99%', size: '120 MB', status: 'Healthy', category: 'database' },
    { id: 3, name: 's3://archive/cases', type: 'Cloud Storage', scrapers: 1, scraperNames: ['Court Cases MX'], lastInsert: '2d ago', rec24h: '0', total: '1.2M', techDate: 'Stale 5d', dup: '12%', dq: '85%', size: '2.3 GB', status: 'Warning', category: 'storage' },
    { id: 4, name: 'db_analytics.stats', type: 'Collection', scrapers: 2, scraperNames: ['Walmart API', 'Twitter Sentiment'], lastInsert: '1m ago', rec24h: '500', total: '10k', techDate: 'OK', dup: '0%', dq: '100%', size: '50 MB', status: 'Healthy', category: 'database' },
    { id: 5, name: 's3://raw-data/images', type: 'Cloud Storage', scrapers: 4, scraperNames: ['Amazon Products', 'eBay Listings', 'Walmart API', 'Target Products'], lastInsert: '10m ago', rec24h: '50k', total: '5.6M', techDate: 'OK', dup: '0%', dq: '100%', size: '1.5 TB', status: 'Healthy', category: 'storage' },
];

const StatusBadge = ({ status }) => {
    const styles = {
        Healthy: 'badge-success',
        Warning: 'badge-warning',
        Critical: 'badge-danger',
    };
    return <span className={`badge ${styles[status]}`}>{status}</span>;
};

const DataflowList = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('destinations'); // 'destinations', 'database', or 'storage'
    const [showDatabaseForm, setShowDatabaseForm] = useState(false);
    const [showCloudStorageForm, setShowCloudStorageForm] = useState(false);

    const filteredDestinations = MOCK_DESTINATIONS.filter(dest => dest.category === activeTab);

    return (
        <>
            <div className="flex flex-col gap-6">
                {/* Header & Filters */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-main">Dataflow</h1>
                        <div className="text-sm text-secondary">Monitor destinations and data quality</div>
                    </div>
                    {activeTab !== 'destinations' && (
                        <div className="flex gap-2">
                            {activeTab === 'database' && (
                                <button 
                                    onClick={() => setShowDatabaseForm(true)}
                                    className="btn btn-secondary gap-2"
                                >
                                    <Plus size={16} />
                                    Add Database
                                </button>
                            )}
                            {activeTab === 'storage' && (
                                <button 
                                    onClick={() => setShowCloudStorageForm(true)}
                                    className="btn btn-secondary gap-2"
                                >
                                    <Cloud size={16} />
                                    Add Cloud Storage
                                </button>
                            )}
                        </div>
                    )}
                </div>

                {/* Tabs */}
                <div className="flex gap-2 border-b border-[var(--border)]">
                    <button
                        onClick={() => setActiveTab('destinations')}
                        className={`px-4 py-2 font-medium text-sm transition-colors border-b-2 ${
                            activeTab === 'destinations'
                                ? 'border-[var(--primary)] text-[var(--primary)]'
                                : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                        }`}
                    >
                        <span className="flex items-center gap-2">
                            <ArrowRight size={16} />
                            Destinations
                        </span>
                    </button>
                    <button
                        onClick={() => setActiveTab('database')}
                        className={`px-4 py-2 font-medium text-sm transition-colors border-b-2 ${
                            activeTab === 'database'
                                ? 'border-[var(--primary)] text-[var(--primary)]'
                                : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                        }`}
                    >
                        <span className="flex items-center gap-2">
                            <Database size={16} />
                            Databases
                        </span>
                    </button>
                    <button
                        onClick={() => setActiveTab('storage')}
                        className={`px-4 py-2 font-medium text-sm transition-colors border-b-2 ${
                            activeTab === 'storage'
                                ? 'border-[var(--primary)] text-[var(--primary)]'
                                : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                        }`}
                    >
                        <span className="flex items-center gap-2">
                            <HardDrive size={16} />
                            Cloud Storage
                        </span>
                    </button>
                </div>

                {/* Conditional Rendering Based on Active Tab */}
                {activeTab === 'destinations' ? (
                    <DestinationDataflow />
                ) : (
                    // Existing database/storage table
                    <>
                        <div className="flex items-center gap-3">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={18} />
                                <input
                                    type="text"
                                    placeholder={`Search ${activeTab === 'database' ? 'databases' : 'storage buckets'}...`}
                                    className="pl-10 pr-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 w-full"
                                />
                            </div>
                        </div>

                        {/* Table */}
                        <div className="card p-0 overflow-hidden">
                            <div className="table-container border border-[var(--border)]">
                                <table className="w-full">
                                    <thead className="bg-slate-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider border-b border-[var(--border)]">{activeTab === 'database' ? 'Database / Collection' : 'Bucket Name'}</th>
                                            <th className="px-6 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider border-b border-[var(--border)]">Used By</th>
                                            {activeTab === 'database' && <th className="px-6 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider border-b border-[var(--border)]">Documents</th>}
                                            <th className="px-6 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider border-b border-[var(--border)]">{activeTab === 'database' ? 'Total Records' : 'Total Files'}</th>
                                            {activeTab === 'database' && <th className="px-6 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider border-b border-[var(--border)]">Tech Date</th>}
                                            <th className="px-6 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider border-b border-[var(--border)]">Size</th>
                                            <th className="px-6 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider border-b border-[var(--border)]">Status</th>
                                            <th className="px-6 py-3 text-center text-xs font-bold text-[var(--text-main)] uppercase tracking-wider border-b border-[var(--border)]">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[var(--border)]">
                                        {filteredDestinations.map(dest => (
                                            <tr
                                                key={dest.id}
                                                className="group transition-colors hover:bg-orange-50/30"
                                            >
                                                <td className="px-6 py-4">
                                                    <div className="font-medium text-[var(--text-main)]">{dest.name}</div>
                                                    <div className="text-xs text-[var(--text-muted)] mt-0.5">{dest.type}</div>
                                                </td>
                                                <td className="px-6 py-4 text-[var(--text-secondary)]">
                                                    <span 
                                                        title={dest.scraperNames.join(', ')}
                                                        style={{ cursor: 'help', borderBottom: '1px dotted var(--text-secondary)' }}
                                                    >
                                                        {dest.scrapers} scrapers
                                                    </span>
                                                </td>
                                                {activeTab === 'database' && <td className="px-6 py-4 font-medium font-['Outfit']">{dest.rec24h}</td>}
                                                <td className="px-6 py-4 text-[var(--text-secondary)]">{dest.total}</td>
                                                {activeTab === 'database' && (
                                                    <td className="px-6 py-4">
                                                        <span className={dest.techDate.includes('Stale') ? 'text-amber-600 font-medium flex items-center gap-1' : 'text-emerald-600 font-medium'}>
                                                            {dest.techDate.includes('Stale') ? '⚠️' : '✅'} {dest.techDate}
                                                        </span>
                                                    </td>
                                                )}
                                                <td className="px-6 py-4 text-[var(--text-secondary)]">{dest.size}</td>
                                                <td className="px-6 py-4"><StatusBadge status={dest.status} /></td>
                                                <td className="px-6 py-4 text-center">
                                                    <div className="flex items-center justify-center gap-2">
                                                        {activeTab === 'database' ? (
                                                            <>
                                                                <button
                                                                    onClick={(e) => { e.stopPropagation(); navigate(`/dataflow/database/${dest.id}/documents`); }}
                                                                    className="btn btn-sm btn-secondary flex items-center gap-1.5"
                                                                >
                                                                    <Eye size={14} />
                                                                    Documents
                                                                </button>
                                                                <button
                                                                    onClick={(e) => { e.stopPropagation(); navigate(`/dataflow/database/${dest.id}`); }}
                                                                    className="btn btn-sm btn-primary flex items-center gap-1.5"
                                                                >
                                                                    <LayoutDashboard size={14} />
                                                                    Database
                                                                </button>
                                                            </>
                                                        ) : (
                                                            <button
                                                                onClick={(e) => { e.stopPropagation(); navigate(`/dataflow/storage/${dest.id}`); }}
                                                                className="btn btn-sm btn-primary flex items-center gap-1.5"
                                                            >
                                                                <FolderOpen size={14} />
                                                                Browse Files
                                                            </button>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                )}
            </div>

            {/* Forms */}
            <AddDatabaseInstanceForm 
                isOpen={showDatabaseForm} 
                onClose={() => setShowDatabaseForm(false)} 
            />
            <AddCloudStorageForm 
                isOpen={showCloudStorageForm} 
                onClose={() => setShowCloudStorageForm(false)} 
            />
        </>
    );
};

export default DataflowList;
